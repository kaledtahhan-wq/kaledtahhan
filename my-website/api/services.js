'use strict';
const { Redis } = require('@upstash/redis');
const { readBody, bodyTooLarge, sendJson, allowOrigin, noStore, requireAdminHash, rateLimit, clientIp } = require('./lib');
const redis = new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });
/* نفس كلمة سر الإدارة الحالية، مخزنة خادمياً كتجزئة scrypt بملح فقط. */
const ADMIN_SALT = '76bc44385bbf44065df7a7d4616debb6';
const ADMIN_HASH = '55ec7d927961fc0ad717464cf92365e62b7259935beebb0211d99e2a8428e4d8';
const KEY = 'site:services';
const MAX_SERVICES = 50;

function cleanText(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}
function cleanIcon(v) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 8);
}
function cleanWhatsapp(v) {
  if (typeof v !== 'string') return '';
  let d = v.replace(/[^0-9]/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('0')) d = '963' + d.slice(1);
  return /^\d{9,15}$/.test(d) ? d : '';
}
async function loadServices() {
  const raw = await redis.get(KEY);
  if (!raw) return [];
  const list = typeof raw === 'string' ? JSON.parse(raw) : raw;
  return Array.isArray(list) ? list.filter(s => s && typeof s === 'object' && s.id && s.title) : [];
}


/* ===== إحصائيات النقرات (مدمجة هنا لأن خطة Hobby عند حد 12 دالة) =====
   عدّ مجمّع مجهول: اسم الزر وعدد فقط، بلا أي معرّف شخصي.
   عدّاد يومي بتوقيت دمشق: clicks:YYYY-MM-DD (Hash). */
function damascusDay() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Damascus', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
function validDay(v) {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(v + 'T12:00:00Z');
  return !isNaN(d) && d.toISOString().slice(0, 10) === v;
}
function damascusHour() {
  const h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Damascus', hour: '2-digit', hourCycle: 'h23' }).format(new Date());
  return Math.min(23, Math.max(0, parseInt(h, 10) || 0));
}
function geoOf(req) {
  const h = req.headers || {};
  const clean = (v, max) => cleanText(typeof v === 'string' ? v : '', max).replace(/[\u0001|]/g, ' ');
  let city = '';
  try { city = decodeURIComponent(h['x-vercel-ip-city'] || ''); } catch (e) { city = h['x-vercel-ip-city'] || ''; }
  return {
    country: clean(h['x-vercel-ip-country'], 8).toUpperCase(),
    region: clean(h['x-vercel-ip-country-region'], 40),
    city: clean(city, 60),
  };
}
const SEP = '\u0001';
/* تصنيف الحدث: page=مشاهدة صفحة، internal=نقرة داخلية (أسئلة/التالي/فلاتر)، main=أداة/خدمة مهمة.
   البيانات القديمة بلا بادئة: تُصنَّف داخلية إن طابقت أنماط الضوضاء المعروفة. */
function categoryOf(name) {
  if (name.startsWith('📄 صفحة:')) return 'page';
  if (name.startsWith('⚙️ داخلي:')) return 'internal';
  if (/^(التالي|السابق|إعادة المحاولة|حاول مجدداً|إنهاء|تخطي|التالي ←|→ التالي)$/.test(name)) return 'internal';
  if (/^[A-Za-z0-9 ,.'?!:;()\/-]+$/.test(name) && name.includes(' ')) return 'internal'; // خيارات أسئلة إنجليزية قديمة
  return 'main';
}
function deviceOf(req) {
  const ua = String((req.headers || {})['user-agent'] || '');
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return 'tablet';
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) return 'mobile';
  return 'desktop';
}
async function handleClicks(req, res, url) {
  if (req.method === 'POST') {
    if (await rateLimit('clicks:' + clientIp(req), 120, 60)) { sendJson(res, 429, { error: 'too many' }); return; }
    if (bodyTooLarge(req, 8000)) { sendJson(res, 413, { error: 'too large' }); return; }
    const data = await readBody(req, 8000);
    const items = data && typeof data === 'object' ? data.items : null;
    if (!items || typeof items !== 'object' || Array.isArray(items)) { sendJson(res, 400, { error: 'bad json' }); return; }
    const entries = Object.entries(items).slice(0, 50)
      .map(([n, c]) => [cleanText(n, 80), Math.max(0, Math.min(100, Math.floor(Number(c) || 0)))])
      .filter(([n, c]) => n && c > 0 && !/^(إغلاق|إلغاء|✕|×|x|close|cancel)(\s|$)/i.test(n));
    if (!entries.length) { sendJson(res, 200, { ok: true, ignored: true }); return; }
    /* عدّ إجمالي فقط: دولة/محافظة/مدينة تقريبية وساعة دمشق، بلا IP ولا أي معرّف شخصي */
    const day = damascusDay(), hour = damascusHour(), geo = geoOf(req);
    const kMain = 'clicks:' + day, kGeo = 'clicks-geo:' + day, kHour = 'clicks-hour:' + day, kDev = 'clicks-dev:' + day;
    const device = deviceOf(req);
    const totalCount = entries.reduce((a, [, c]) => a + c, 0);
    const pipe = redis.pipeline();
    entries.forEach(([n, c]) => {
      pipe.hincrby(kMain, n, c);
      pipe.hincrby(kGeo, [n, geo.country, geo.region, geo.city].join(SEP), c);
      pipe.hincrby(kHour, n + SEP + hour, c);
    });
    pipe.hincrby(kDev, device, totalCount);
    [kMain, kGeo, kHour, kDev].forEach((k) => pipe.expire(k, 370 * 24 * 3600));
    await pipe.exec();
    noStore(res);
    sendJson(res, 200, { ok: true });
    return;
  }
  if (req.method === 'GET') {
    if (!(await requireAdminHash(req, res, 'clicks', ADMIN_SALT, ADMIN_HASH))) return;
    const today = damascusDay();
    let from = url.searchParams.get('from') || today;
    let to = url.searchParams.get('to') || today;
    if (!validDay(from) || !validDay(to)) { sendJson(res, 400, { error: 'bad date' }); return; }
    if (from > to) { const t = from; from = to; to = t; }
    const days = [];
    for (let d = new Date(from + 'T12:00:00Z'); ; d.setUTCDate(d.getUTCDate() + 1)) {
      days.push(d.toISOString().slice(0, 10));
      if (days[days.length - 1] >= to || days.length > 92) break;
    }
    if (days.length > 92) { sendJson(res, 400, { error: 'range too large' }); return; }
    const prevDays = days.map((d) => {
      const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - days.length);
      return t.toISOString().slice(0, 10);
    });
    const [mainH, geoH, hourH, devH, prevH] = await Promise.all([
      Promise.all(days.map((d) => redis.hgetall('clicks:' + d).catch(() => null))),
      Promise.all(days.map((d) => redis.hgetall('clicks-geo:' + d).catch(() => null))),
      Promise.all(days.map((d) => redis.hgetall('clicks-hour:' + d).catch(() => null))),
      Promise.all(days.map((d) => redis.hgetall('clicks-dev:' + d).catch(() => null))),
      Promise.all(prevDays.map((d) => redis.hgetall('clicks:' + d).catch(() => null))),
    ]);
    const devices = {};
    devH.forEach((h) => { if (h) Object.entries(h).forEach(([k, c]) => { devices[k] = (devices[k] || 0) + (Number(c) || 0); }); });
    const prevByName = {};
    prevH.forEach((h) => { if (h) Object.entries(h).forEach(([n, c]) => { prevByName[n] = (prevByName[n] || 0) + (Number(c) || 0); }); });
    const byName = {};
    const rowOf = (name) => byName[name] || (byName[name] = {
      name, count: 0, geo: {}, hours: new Array(24).fill(0), knownGeo: 0, knownHour: 0,
    });
    mainH.forEach((h) => { if (h) Object.entries(h).forEach(([n, c]) => { rowOf(n).count += Number(c) || 0; }); });
    geoH.forEach((h) => {
      if (!h) return;
      Object.entries(h).forEach(([field, c]) => {
        const parts = field.split(SEP);
        const name = parts[0], country = parts[1] || '', region = parts[2] || '', city = parts[3] || '';
        const n = Number(c) || 0; if (!name || !n) return;
        const r = rowOf(name);
        const key = [country, region, city].join(SEP);
        if (!r.geo[key]) r.geo[key] = { country, region, city, count: 0 };
        r.geo[key].count += n; r.knownGeo += n;
      });
    });
    hourH.forEach((h) => {
      if (!h) return;
      Object.entries(h).forEach(([field, c]) => {
        const idx = field.lastIndexOf(SEP);
        const name = field.slice(0, idx), hour = parseInt(field.slice(idx + 1), 10);
        const n = Number(c) || 0;
        if (!name || !n || !(hour >= 0 && hour <= 23)) return;
        const r = rowOf(name);
        r.hours[hour] += n; r.knownHour += n;
      });
    });
    const rows = Object.values(byName)
      .map((r) => ({
        name: r.name, count: r.count, hours: r.hours,
        category: categoryOf(r.name), prevCount: prevByName[r.name] || 0,
        knownGeo: r.knownGeo, knownHour: r.knownHour,
        geo: Object.values(r.geo).sort((a, b) => b.count - a.count),
      }))
      .sort((a, b) => b.count - a.count);
    const hours = new Array(24).fill(0);
    const geoTotals = {};
    rows.forEach((r) => {
      r.hours.forEach((c, i) => { hours[i] += c; });
      r.geo.forEach((g) => {
        const key = [g.country, g.region, g.city].join(SEP);
        if (!geoTotals[key]) geoTotals[key] = { country: g.country, region: g.region, city: g.city, count: 0 };
        geoTotals[key].count += g.count;
      });
    });
    noStore(res);
    const mainRows = rows.filter((r) => r.category !== 'internal');
    sendJson(res, 200, {
      from, to,
      total: mainRows.reduce((sum, r) => sum + r.count, 0),
      internalTotal: rows.filter((r) => r.category === 'internal').reduce((sum, r) => sum + r.count, 0),
      pageviews: rows.filter((r) => r.category === 'page').reduce((sum, r) => sum + r.count, 0),
      prevTotal: Object.entries(prevByName)
        .filter(([n]) => categoryOf(n) !== 'internal')
        .reduce((sum, [, c]) => sum + c, 0),
      devices,
      rows, hours,
      geo: Object.values(geoTotals).sort((a, b) => b.count - a.count),
    });
    return;
  }
  sendJson(res, 405, { error: 'method not allowed' });
}

module.exports = async function handler(req, res) {
  allowOrigin(res, req.headers.origin, 'GET,POST,OPTIONS', 'Content-Type,x-admin-token', { preview: true });
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  try {
    const url = new URL(req.url, 'https://altahhan.vercel.app');
    if (url.searchParams.get('clicks') === '1') { await handleClicks(req, res, url); return; }
    if (req.method === 'GET') {
      const services = await loadServices();
      noStore(res);
      sendJson(res, 200, { services });
      return;
    }
    if (req.method === 'POST') {
      if (!(await requireAdminHash(req, res, 'services', ADMIN_SALT, ADMIN_HASH))) return;
      if (bodyTooLarge(req, 4000)) { sendJson(res, 413, { error: 'too large' }); return; }
      const data = await readBody(req, 4000);
      if (!data || typeof data !== 'object') { sendJson(res, 400, { error: 'bad json' }); return; }
      const services = await loadServices();
      if (data.action === 'add') {
        const s = data.service || {};
        const title = cleanText(s.title, 80);
        const details = cleanText(s.details, 160);
        const icon = cleanIcon(s.icon) || '🤝';
        const whatsapp = cleanWhatsapp(s.whatsapp);
        if (!title) { sendJson(res, 400, { error: 'title required' }); return; }
        if (!whatsapp) { sendJson(res, 400, { error: 'whatsapp invalid' }); return; }
        if (services.length >= MAX_SERVICES) { sendJson(res, 400, { error: 'too many services' }); return; }
        const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), icon, title, details, whatsapp };
        services.push(item);
        await redis.set(KEY, JSON.stringify(services));
        noStore(res);
        sendJson(res, 200, { ok: true, services });
        return;
      }
      if (data.action === 'delete') {
        const id = cleanText(data.id, 40);
        const next = services.filter(s => s.id !== id);
        if (next.length === services.length) { sendJson(res, 404, { error: 'not found' }); return; }
        await redis.set(KEY, JSON.stringify(next));
        noStore(res);
        sendJson(res, 200, { ok: true, services: next });
        return;
      }
      sendJson(res, 400, { error: 'bad action' });
      return;
    }
    sendJson(res, 405, { error: 'method not allowed' });
  } catch (e) { sendJson(res, 500, { error: 'server error' }); }
};
