const https = require('https');
const { sendJson, clientIp, rateLimit } = require('./lib');

const KEYWORDS = ['مفاضلة', 'معدلات', 'الحدود', 'الدنيا', 'علمي', 'ادبي', 'أدبي', 'مهني', 'تجاري', 'صناعي', 'فنون', 'نسوية', 'نتيجة', 'نتائج', 'امتحان', 'امتحانات', 'شهادة', 'ثانوية'];

const TIMEOUT_MS = 10000;
const MAX_RESPONSE = 2000000;
const MAX_REDIRECTS = 3;
const ALLOWED_HOSTS = new Set(['moed.gov.sy', 'www.moed.gov.sy']);

function assertAllowedUrl(raw) {
  let u;
  try { u = new URL(raw); } catch (e) { throw new Error('blocked url'); }
  if (u.protocol !== 'https:' || !ALLOWED_HOSTS.has(u.hostname)) throw new Error('blocked host');
  return u;
}

function fetchPage(url, depth) {
  const target = assertAllowedUrl(url);
  if (depth > MAX_REDIRECTS) return Promise.reject(new Error('too many redirects'));
  return new Promise((resolve, reject) => {
    const req = https.get(target, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        let next;
        try { next = new URL(res.headers.location, target).href; } catch (e) { reject(new Error('bad redirect')); return; }
        return fetchPage(next, depth + 1).then(resolve, reject);
      }
      const chunks = [];
      let size = 0;
      res.on('data', (c) => {
        size += c.length;
        if (size > MAX_RESPONSE) { req.destroy(new Error('response too large')); return; }
        chunks.push(c);
      });
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    });
    req.setTimeout(TIMEOUT_MS, () => req.destroy(new Error('fetch timed out')));
    req.on('error', reject);
  });
}

function extractNews(html) {
  const idx = html.indexOf('initialNews');
  if (idx < 0) return [];

  const arrStart = html.indexOf('[', idx);
  if (arrStart < 0) return [];

  let depth = 0;
  let arrEnd = -1;
  for (let i = arrStart; i < html.length && i < arrStart + 500000; i++) {
    if (html[i] === '[') depth++;
    if (html[i] === ']') depth--;
    if (depth === 0) { arrEnd = i; break; }
  }
  if (arrEnd < 0) return [];

  let jsonStr = html.substring(arrStart, arrEnd + 1);
  jsonStr = jsonStr.replace(/\\"/g, '"').replace(/\\\\/g, '\\');

  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    return [];
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'GET') { sendJson(res, 405, { error: 'method not allowed' }); return; }

  if (await rateLimit('news:' + clientIp(req), 6, 60)) {
    res.setHeader('Cache-Control', 'no-store');
    sendJson(res, 429, { error: 'rate limit exceeded' });
    return;
  }

  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');

  try {
    const html = await fetchPage('https://moed.gov.sy/', 0);
    const allNews = extractNews(html);

    const filtered = allNews.filter((n) => {
      const text = ((n.title || '') + ' ' + (n.news_topic || '')).toLowerCase();
      return KEYWORDS.some((k) => text.includes(k.toLowerCase()));
    }).slice(0, 10);

    const result = filtered.map((n) => ({
      id: n.id,
      date: n.date,
      title: n.title,
      type: n.type_name,
      summary: (n.news_topic || '').substring(0, 200).replace(/[🔹📌]/g, '').trim(),
      url: 'https://moed.gov.sy'
    }));

    res.status(200).json({ count: result.length, news: result, source: 'moed.gov.sy' });
  } catch (e) {
    console.error('news fetch failed:', e && e.message);
    res.status(500).json({ error: 'news unavailable' });
  }
};
