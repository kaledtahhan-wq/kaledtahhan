'use strict';
const { Redis } = require('@upstash/redis');
const { sendJson, noStore, clientIp, rateLimit, fingerprint, requireAdmin } = require('./lib');

const redis = new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN });
const SCAN_ROUNDS = 20;

async function scanAll(pattern) {
  var found = [];
  var cursor = '0';
  for (var round = 0; round < SCAN_ROUNDS; round++) {
    var res = await redis.scan(cursor, { match: pattern, count: 250 });
    if (Array.isArray(res.result)) found = found.concat(res.result);
    cursor = res.cursor || '0';
    if (cursor === '0') break;
  }
  return found.filter(Boolean);
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://altahhan.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,x-admin-token');
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'GET') { sendJson(res, 405, { error: 'method' }); return; }
  if (!(await requireAdmin(req, res, 'backup'))) { return; }
  noStore(res);
  if (await rateLimit('backup:' + fingerprint(clientIp(req)), 4, 60)) {
    sendJson(res, 429, { error: 'rate limit exceeded' }); return;
  }
  try {
    var list = await scanAll('content:*');
    var content = {};
    for (var i = 0; i < list.length; i++) {
      var kv = await redis.get(list[i]);
      var val = null;
      if (kv) { try { val = JSON.parse(kv); } catch (e) { val = null; } }
      content[list[i].replace(/^content:/, '')] = val || {};
    }
    var anns = await redis.lrange('announcements', '0', '-1');
    var announcements = (anns || []).map(function (s) { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
    sendJson(res, 200, { ok: true, generatedAt: new Date().toISOString(), content: content, announcements: announcements });
  } catch (e) {
    console.error('backup failed:', e && e.message);
    sendJson(res, 500, { error: 'backup failed' });
  }
};
