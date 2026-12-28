'use strict';
const { Redis } = require('@upstash/redis');
const { readBody, bodyTooLarge, sendJson, allowOrigin, noStore, requireAdminHash } = require('./lib');
const redis = new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });
const THEMES = new Set(['normal','christmas','newyear','ramadan','mothers','valentine','spring','summer','autumn','winter']);
/* كلمة سر إدارة الثيمات مخزنة خادمياً كتجزئة scrypt بملح فقط، لا قيمة مكشوفة. */
const THEME_ADMIN_SALT = '76bc44385bbf44065df7a7d4616debb6';
const THEME_ADMIN_HASH = '55ec7d927961fc0ad717464cf92365e62b7259935beebb0211d99e2a8428e4d8';
module.exports = async function handler(req, res) {
  allowOrigin(res, req.headers.origin, 'GET,POST,OPTIONS', 'Content-Type,x-admin-token', { preview: true });
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  try {
    if (req.method === 'GET') {
      const theme = await redis.get('site:theme');
      res.setHeader('Cache-Control', 'public, max-age=60');
      sendJson(res, 200, { theme: THEMES.has(theme) ? theme : 'normal' });
      return;
    }
    if (req.method === 'POST') {
      if (!(await requireAdminHash(req, res, 'theme', THEME_ADMIN_SALT, THEME_ADMIN_HASH))) return;
      if (bodyTooLarge(req, 2000)) { sendJson(res, 413, { error: 'too large' }); return; }
      const data = await readBody(req, 2000);
      if (!data || typeof data !== 'object') { sendJson(res, 400, { error: 'bad json' }); return; }
      if (!THEMES.has(data.theme)) { sendJson(res, 400, { error: 'bad theme' }); return; }
      await redis.set('site:theme', data.theme);
      noStore(res);
      sendJson(res, 200, { ok: true, theme: data.theme });
      return;
    }
    sendJson(res, 405, { error: 'method not allowed' });
  } catch (e) { sendJson(res, 500, { error: 'server error' }); }
};
