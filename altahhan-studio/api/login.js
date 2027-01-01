import crypto from 'node:crypto';
const attempts = globalThis.__tahhanAttempts || (globalThis.__tahhanAttempts = new Map());
const MAX_FAILS = 5, BLOCK_MS = 15 * 60 * 1000;
function token() {
  return crypto.createHash('sha256').update((process.env.STUDIO_PASSWORD || '') + '|' + (process.env.STUDIO_SECRET || '')).digest('hex');
}
export default async function handler(req, res) {
  if (req.method !== 'POST') { res.status(405).end(); return; }
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const now = Date.now(); const rec = attempts.get(ip);
  if (rec && rec.blockedUntil > now) { res.status(429).setHeader('content-type','text/html; charset=utf-8').end('<!doctype html><html lang="ar" dir="rtl"><body style="font-family:system-ui;text-align:center;padding:60px"><h2>محاولات كثيرة، انتظر قليلاً ثم حاول مجدداً</h2></body></html>'); return; }
  let body = req.body;
  if (typeof body === 'string') body = Object.fromEntries(new URLSearchParams(body));
  const given = String((body && body.password) || '');
  const expected = process.env.STUDIO_PASSWORD || '';
  const ok = expected.length > 0 && given.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  if (!ok) {
    const fails = rec && now - rec.first < BLOCK_MS ? rec.fails + 1 : 1;
    attempts.set(ip, { fails, first: rec && now - rec.first < BLOCK_MS ? rec.first : now, blockedUntil: fails >= MAX_FAILS ? now + BLOCK_MS : 0 });
    res.status(401).setHeader('content-type','text/html; charset=utf-8').end('<!doctype html><html lang="ar" dir="rtl"><body style="font-family:system-ui;text-align:center;padding:60px"><h2>كلمة المرور غير صحيحة</h2><p><a href="/">عودة</a></p></body></html>');
    return;
  }
  attempts.delete(ip);
  res.setHeader('Set-Cookie', `tahhan_studio_auth=${token()}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${7*24*3600}`);
  res.writeHead(302, { Location: '/' }); res.end();
}
