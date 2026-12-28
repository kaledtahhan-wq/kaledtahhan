'use strict';
const crypto = require('crypto');

const DEFAULT_MAX_BODY = 30000;

function readBody(req, maxBytes) {
  var cap = typeof maxBytes === 'number' && maxBytes > 0 ? maxBytes : DEFAULT_MAX_BODY;
  return new Promise(function (resolve) {
    if (req.body !== undefined) {
      if (typeof req.body === 'string') {
        try { resolve(JSON.parse(req.body)); } catch (e) { resolve(null); }
      } else { resolve(req.body); }
      return;
    }
    var chunks = [];
    var size = 0;
    var done = false;
    function finish(value) {
      if (done) return;
      done = true;
      resolve(value);
    }
    req.on('data', function (c) {
      if (done) return;
      size += c.length;
      if (size > cap) {
        finish(null);
        try { req.destroy(); } catch (e) { /* ignore */ }
        return;
      }
      chunks.push(c);
    });
    req.on('end', function () {
      if (done) return;
      var data = Buffer.concat(chunks).toString('utf8');
      try { resolve(JSON.parse(data)); } catch (e) { resolve(null); }
    });
    req.on('error', function () { finish(null); });
  });
}

function bodyTooLarge(req, maxBytes) {
  var raw = req.headers['content-length'];
  if (typeof raw !== 'string') return false;
  var n = Number(raw);
  return isFinite(n) && n > (typeof maxBytes === 'number' ? maxBytes : DEFAULT_MAX_BODY);
}

function redis(url, token) {
  return function (command, args) {
    return fetch(url, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify([command].concat(args || []))
    }).then(function (r) { return r.json(); });
  };
}

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a.length || !b.length) return false;
  var ha = crypto.createHash('sha256').update(a, 'utf8').digest();
  var hb = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(ha, hb);
}

function requestToken(req) {
  var headers = (req && req.headers) || {};
  var raw = headers['x-admin-token'];
  if (Array.isArray(raw)) raw = raw[0];
  if (typeof raw === 'string' && raw.length) return raw;
  var auth = headers.authorization;
  if (Array.isArray(auth)) auth = auth[0];
  if (typeof auth === 'string' && auth.length) return auth.replace(/^Bearer\s+/i, '');
  return '';
}

function adminTokenProvided(provided, expected) {
  return !!expected && safeEqual(provided || '', expected);
}

var AUTH_FAIL_LIMIT = 5;
var AUTH_FAIL_WINDOW_SEC = 600;

/* عدّ محاولات الدخول الفاشلة دون زيادتها، حتى يُخنق التخمين قبل مقارنة الرمز. */
async function authFailCount(key) {
  var clean = String(key).replace(/[^a-zA-Z0-9:._-]/g, '').slice(0, 120);
  var url = process.env.UPSTASH_REDIS_REST_URL;
  var token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || !looksSafeUpstashEnv(url, token)) {
    var now = Date.now();
    return (buckets.get(clean) || []).filter(function (t) { return now - t < AUTH_FAIL_WINDOW_SEC * 1000; }).length;
  }
  try {
    var r = await redis(url, token)('GET', ['rl:' + clean]);
    var n = r && r.result != null ? Number(r.result) : 0;
    return isFinite(n) ? n : 0;
  } catch (e) { return 0; }
}

async function requireAdmin(req, res, scope, envName) {
  var expected = (envName && process.env[envName]) || process.env.ADMIN_TOKEN;
  if (!expected) { sendJson(res, 503, { error: 'service unavailable' }); return false; }
  var failKey = 'authfail:' + scope + ':' + clientIp(req);
  /* الخنق قبل المقارنة: بعد بلوغ الحد يُرفض الطلب ولو كان الرمز صحيحاً،
     فلا يبقى التخمين بلا سقف. */
  if (await authFailCount(failKey) >= AUTH_FAIL_LIMIT) {
    sendJson(res, 429, { error: 'too many attempts' });
    return false;
  }
  if (adminTokenProvided(requestToken(req), expected)) return true;
  await rateLimit(failKey, Number.MAX_SAFE_INTEGER, AUTH_FAIL_WINDOW_SEC);
  sendJson(res, 401, { error: 'unauthorized' });
  return false;
}

/* تحقق من كلمة سر مخزنة كتجزئة scrypt بملح، مع خنق التخمين نفسه قبل المقارنة. */
async function requireAdminHash(req, res, scope, saltHex, hashHex) {
  var failKey = 'authfail:' + scope + ':' + clientIp(req);
  if (await authFailCount(failKey) >= AUTH_FAIL_LIMIT) {
    sendJson(res, 429, { error: 'too many attempts' });
    return false;
  }
  var provided = requestToken(req);
  var ok = false;
  if (provided) {
    try {
      var derived = crypto.scryptSync(provided, Buffer.from(saltHex, 'hex'), 32, { N: 16384, r: 8, p: 1 });
      ok = crypto.timingSafeEqual(derived, Buffer.from(hashHex, 'hex'));
    } catch (e) { ok = false; }
  }
  if (ok) return true;
  await rateLimit(failKey, Number.MAX_SAFE_INTEGER, AUTH_FAIL_WINDOW_SEC);
  sendJson(res, 401, { error: 'unauthorized' });
  return false;
}

function fingerprint(value) {
  if (typeof value !== 'string' || !value.length) return 'anon';
  return crypto.createHash('sha256').update(value).digest('hex').slice(0, 12);
}

function clientIp(req) {
  var xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length) {
    var parts = xff.split(',');
    var ip = (parts[parts.length - 1] || '').trim();
    if (ip) return ip.slice(0, 64);
  }
  var real = req.headers['x-real-ip'];
  if (typeof real === 'string' && real.trim()) return real.trim().slice(0, 64);
  return (req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : 'unknown').slice(0, 64);
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function noStore(res) {
  res.setHeader('Cache-Control', 'no-store');
}

var ALLOWED_ORIGIN = 'https://altahhan.vercel.app';
var LOCAL_ORIGIN = /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/;
var PREVIEW_HOST = /^altahhan-[a-z0-9]{8,}(?:-kaledtahhan-2701s-projects)?\.vercel\.app$/;

function isPreviewOrigin(origin) {
  if (typeof origin !== 'string') return false;
  var m = /^https:\/\/([^/]+)$/.exec(origin);
  return !!m && PREVIEW_HOST.test(m[1].toLowerCase());
}

function isAllowedOrigin(origin, opts) {
  if (typeof origin !== 'string' || !origin.length) return false;
  if (origin === ALLOWED_ORIGIN) return true;
  if (opts === true) return LOCAL_ORIGIN.test(origin);
  if (opts && typeof opts === 'object') {
    if (opts.local && LOCAL_ORIGIN.test(origin)) return true;
    if (opts.preview && isPreviewOrigin(origin)) return true;
  }
  return false;
}

function allowOrigin(res, origin, methods, headers, opts) {
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Origin', isAllowedOrigin(origin, opts) ? origin : '');
  res.setHeader('Access-Control-Allow-Methods', methods || 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', headers || 'Content-Type');
}

var buckets = new Map();
var lastSweep = 0;
var _memoryWarned = false;

function _warnMemoryOnce() {
  if (_memoryWarned) return;
  _memoryWarned = true;
  if (process.env.VERCEL_ENV === 'production') {
    console.warn('rateLimit: Redis غير مضبوط، العدّادات في الذاكرة');
  }
}

function looksSafeUpstashEnv(url, token) {
  if (typeof url !== 'string' || typeof token !== 'string') return false;
  if (url.includes('\n') || url.includes('\r') || token.includes('\n') || token.includes('\r')) return false;
  if (url.indexOf('UPSTASH_') !== -1 || token.indexOf('UPSTASH_') !== -1) return false;
  if (!/^https?:\/\//.test(url)) return false;
  return true;
}

function memoryLimit(key, limit, windowMs) {
  _warnMemoryOnce();
  var now = Date.now();
  if (now - lastSweep >= windowMs) {
    lastSweep = now;
    buckets.forEach(function (hits, k) {
      var kept = hits.filter(function (t) { return now - t < windowMs; });
      if (kept.length) buckets.set(k, kept); else buckets.delete(k);
    });
  }
  var recent = (buckets.get(key) || []).filter(function (t) { return now - t < windowMs; });
  if (recent.length >= limit) { buckets.set(key, recent); return true; }
  recent.push(now);
  buckets.set(key, recent);
  return false;
}

function rateLimit(key, limit, windowSec) {
  var clean = String(key).replace(/[^a-zA-Z0-9:._-]/g, '').slice(0, 120);
  var url = process.env.UPSTASH_REDIS_REST_URL;
  var token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || !looksSafeUpstashEnv(url, token)) {
    return Promise.resolve(memoryLimit(clean, limit, windowSec * 1000));
  }
  var call;
  try {
    call = redis(url, token);
  } catch (e) {
    return Promise.resolve(memoryLimit(clean, limit, windowSec * 1000));
  }
  return call('INCR', ['rl:' + clean]).then(function (n) {
    var count = n && typeof n.result === 'number' ? n.result : 0;
    if (count <= 1) {
      return call('EXPIRE', ['rl:' + clean, String(windowSec)]).then(function () { return count > limit; });
    }
    return count > limit;
  }).catch(function () {
    return memoryLimit(clean, limit, windowSec * 1000);
  });
}

module.exports = {
  readBody: readBody,
  bodyTooLarge: bodyTooLarge,
  redis: redis,
  safeEqual: safeEqual,
  requestToken: requestToken,
  adminTokenProvided: adminTokenProvided,
  requireAdmin: requireAdmin,
  requireAdminHash: requireAdminHash,
  fingerprint: fingerprint,
  clientIp: clientIp,
  sendJson: sendJson,
  noStore: noStore,
  allowOrigin: allowOrigin,
  isAllowedOrigin: isAllowedOrigin,
  isPreviewOrigin: isPreviewOrigin,
  rateLimit: rateLimit,
  ALLOWED_ORIGIN: ALLOWED_ORIGIN
};
