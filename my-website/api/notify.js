'use strict';
const webpush = require('web-push');
const { readBody, bodyTooLarge, sendJson, noStore, clientIp, rateLimit, fingerprint, requestToken, requireAdmin } = require('./lib');

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'push_subscriptions';
const MAX_MSG = 500;
const MAX_URL = 500;
const MAX_BODY = 20000;
const SITE = 'https://altahhan.vercel.app';
const SEND_CHUNK = 20;
const ANNOUNCEMENT_TTL_SEC = 2592000;

function allowedUrl(raw) {
  var input = String(raw || '/');
  var resolved;
  try { resolved = new URL(input, SITE + '/'); } catch (e) { return '/'; }
  if (resolved.origin !== SITE) return '/';
  var path = resolved.pathname + resolved.search + resolved.hash;
  return path || '/';
}

function allowedImage(raw) {
  var input = String(raw || '');
  if (!input) return '';
  var resolved;
  try { resolved = new URL(input, SITE + '/'); } catch (e) { return ''; }
  return resolved.origin === SITE ? resolved.href : '';
}

webpush.setVapidDetails(
  process.env.VAPID_SUBJECT || 'mailto:info@altahhan.com',
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

function redis(command, args) {
  return fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + REDIS_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify([command].concat(args || []))
  }).then(function (r) { return r.json(); });
}

function gone(err) {
  return !!err && (err.statusCode === 404 || err.statusCode === 410);
}

async function sendBroadcast(deps, payload) {
  var r = deps.redis;
  var push = deps.webpush;
  var json = JSON.stringify(payload);
  await r('SET', ['last_announcement', json, 'EX', String(ANNOUNCEMENT_TTL_SEC)]);
  await r('LPUSH', ['announcements', json]);
  await r('LTRIM', ['announcements', '0', '19']);

  var listRes = await r('HVALS', [KEY]);
  var subs = (listRes.result || []).map(function (s) { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);

  var sent = 0, failed = 0, expired = [];
  for (var i = 0; i < subs.length; i += SEND_CHUNK) {
    var chunk = subs.slice(i, i + SEND_CHUNK);
    var results = await Promise.all(chunk.map(async function (sub) {
      try {
        await push.sendNotification(sub, json);
        return null;
      } catch (err) {
        return { endpoint: sub && sub.endpoint, gone: gone(err) };
      }
    }));
    for (var k = 0; k < results.length; k++) {
      if (results[k] === null) { sent++; continue; }
      failed++;
      if (results[k].gone && results[k].endpoint) expired.push(results[k].endpoint);
    }
  }

  var removed = 0;
  for (var j = 0; j < expired.length; j++) {
    try {
      await r('HDEL', [KEY, expired[j]]);
      removed++;
    } catch (e) {
      console.error('notify cleanup failed:', e && e.message);
    }
  }

  return { sent: sent, failed: failed, total: subs.length, removed: removed, expired: expired.length };
}

module.exports = async function (req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://altahhan.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'POST,GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,x-admin-token');
  var m = (req.method || '').toUpperCase();
  if (m === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (m !== 'POST' && m !== 'GET') { sendJson(res, 405, { error: 'method' }); return; }

  var provided = requestToken(req);
  if (!(await requireAdmin(req, res, 'notify', 'PUSH_ADMIN_TOKEN'))) { return; }
  if (!REDIS_URL || !REDIS_TOKEN) { sendJson(res, 500, { error: 'redis not configured' }); return; }

  noStore(res);

  if (await rateLimit('notify:' + fingerprint(provided) + ':' + clientIp(req), 6, 60)) {
    sendJson(res, 429, { error: 'rate limit exceeded' }); return;
  }

  if (m === 'GET') {
    try {
      var cnt = await redis('HLEN', [KEY]);
      sendJson(res, 200, { ok: true, total: Number(cnt.result) || 0 });
    } catch (e) {
      sendJson(res, 500, { error: 'stats failed' });
    }
    return;
  }

  if (bodyTooLarge(req, MAX_BODY)) { sendJson(res, 413, { error: 'too large' }); return; }
  var body = await readBody(req, MAX_BODY) || {};
  var payload = {
    title: String(body.title || 'مركز الطحان').slice(0, MAX_MSG),
    body: String(body.message || body.body || '').slice(0, MAX_MSG),
    url: allowedUrl(String(body.url || '/')).slice(0, MAX_URL),
    image: allowedImage(String(body.image || '')).slice(0, MAX_URL)
  };

  try {
    var out = await sendBroadcast({ redis: redis, webpush: webpush }, payload);
    sendJson(res, 200, { ok: true, sent: out.sent, failed: out.failed, total: out.total, removed: out.removed });
  } catch (e) {
    console.error('notify failed:', e && e.message);
    sendJson(res, 500, { error: 'notification failed' });
  }
};

module.exports.allowedUrl = allowedUrl;
module.exports.allowedImage = allowedImage;
module.exports.sendBroadcast = sendBroadcast;
