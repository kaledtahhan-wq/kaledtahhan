'use strict';
const crypto = require('crypto');
const { Redis } = require('@upstash/redis');
const { readBody, bodyTooLarge, sendJson, allowOrigin, clientIp, rateLimit, noStore, fingerprint, requestToken, requireAdmin } = require('./lib');

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
const redis = new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });
const MAX_BODY = 200000;
const ALLOWED_SECTIONS = new Set([
  'institutes', 'bachelors', 'upgrades', 'masters', 'centersInside', 'centersOutside',
  'specializations', 'universities', 'faq', 'courses', 'items', 'updates', 'notifications'
]);

module.exports = async function handler(req, res) {
  allowOrigin(res, req.headers.origin, 'GET,POST,OPTIONS', 'Content-Type,Authorization,x-admin-token');
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method === 'POST' && !(await requireAdmin(req, res, 'content'))) { return; }

  const { page, section, action } = req.query || {};
  const key = 'content:' + page;

  if (!page || typeof page !== 'string' || !/^[a-z0-9_-]{1,40}$/i.test(page)) {
    sendJson(res, 400, { error: 'page required' });
    return;
  }
  if (!ADMIN_TOKEN) { sendJson(res, 503, { error: 'service unavailable' }); return; }

  try {
    if (req.method === 'GET' && action === 'admin') {
      if (!(await requireAdmin(req, res, 'content'))) { return; }
      noStore(res);
      const data = await redis.get(key);
      sendJson(res, 200, { page, data: data || {} });
      return;
    }

    if (req.method === 'GET') {
      if (await rateLimit('contentread:' + clientIp(req), 120, 60)) {
        sendJson(res, 429, { error: 'rate limit exceeded' });
        return;
      }
      const data = await redis.get(key);
      res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
      sendJson(res, 200, { page, data: data || {} });
      return;
    }

    if (req.method === 'POST') {
      noStore(res);
      if (await rateLimit('content:' + fingerprint(requestToken(req)) + ':' + clientIp(req), 30, 60)) {
        sendJson(res, 429, { error: 'rate limit exceeded' });
        return;
      }
      if (bodyTooLarge(req, MAX_BODY)) { sendJson(res, 413, { error: 'payload too large' }); return; }
      const body = await readBody(req, MAX_BODY) || {};
      const existing = (await redis.get(key)) || {};
      const sec = body.section;
      const id = body.id;

      if (body.action === 'add' && sec) {
        if (!ALLOWED_SECTIONS.has(sec)) { sendJson(res, 400, { error: 'invalid section' }); return; }
        const arr = Array.isArray(existing[sec]) ? existing[sec] : [];
        const item = Object.assign({}, body.item);
        delete item.id;
        item.id = crypto.randomUUID();
        arr.push(item);
        existing[sec] = arr;
      } else if (body.action === 'update' && sec && id) {
        if (!ALLOWED_SECTIONS.has(sec)) { sendJson(res, 400, { error: 'invalid section' }); return; }
        const arr = Array.isArray(existing[sec]) ? existing[sec] : [];
        const idx = arr.findIndex(i => String(i.id) === String(id));
        if (idx === -1) { sendJson(res, 404, { error: 'not found' }); return; }
        const item = Object.assign({}, body.item);
        delete item.id;
        arr[idx] = Object.assign({}, arr[idx], item, { id: arr[idx].id });
        existing[sec] = arr;
      } else if (body.action === 'delete' && sec && id) {
        if (!ALLOWED_SECTIONS.has(sec)) { sendJson(res, 400, { error: 'invalid section' }); return; }
        const arr = Array.isArray(existing[sec]) ? existing[sec] : [];
        existing[sec] = arr.filter(i => String(i.id) !== String(id));
      } else {
        sendJson(res, 400, { error: 'invalid action' }); return;
      }

      await redis.set(key, existing);
      sendJson(res, 200, { ok: true, page, data: existing });
      return;
    }

    sendJson(res, 405, { error: 'method not allowed' });
  } catch (e) {
    console.error('content error:', e && e.message);
    sendJson(res, 500, { error: 'request failed' });
  }
};
