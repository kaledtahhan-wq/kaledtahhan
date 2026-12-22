'use strict';
const { redis: redisClient, rateLimit, clientIp } = require('./lib');

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = redisClient(REDIS_URL, REDIS_TOKEN);

module.exports = async function (req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  res.setHeader('Access-Control-Allow-Origin', 'https://altahhan.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  var m = (req.method || '').toUpperCase();
  if (m === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (m !== 'GET') { res.statusCode = 405; res.end('{"error":"method"}'); return; }
  if (await rateLimit('annread:' + clientIp(req), 120, 60)) {
    res.statusCode = 429; res.end('{"error":"rate limit exceeded"}'); return;
  }
  if (!REDIS_URL || !REDIS_TOKEN) { res.statusCode = 200; res.end('{"ok":true,"announcement":null}'); return; }
  try {
    var r = await redis('LRANGE', ['announcements', '0', '0']);
    var announcement = null;
    if (r && r.result && r.result.length) {
      try { announcement = JSON.parse(r.result[0]); } catch (e) { announcement = null; }
    } else {
      var old = await redis('GET', ['last_announcement']);
      if (old && old.result) {
        try { announcement = JSON.parse(old.result); } catch (e) { announcement = null; }
      }
    }
    res.statusCode = 200;
    res.end(JSON.stringify({ ok: true, announcement: announcement }));
  } catch (e) {
    res.statusCode = 200;
    res.end('{"ok":true,"announcement":null}');
  }
};
