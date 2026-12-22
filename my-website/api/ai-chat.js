'use strict';
const { readBody, bodyTooLarge, sendJson, allowOrigin, isAllowedOrigin, clientIp, rateLimit, fingerprint } = require('./lib');
const { run } = require('../lib/ai/run');
const { validateProfile } = require('../lib/ai/profile');

const MAX_BODY = 30000;
const MAX_MESSAGE = 2000;
const MAX_HISTORY = 10;
const MAX_HISTORY_ITEM = 1000;
const ORIGIN_POLICY = { local: true, preview: true };
const RATE_LIMIT = 15;
const RATE_WINDOW_SEC = 60;
const RATE_IP_LIMIT = 30;
const RATE_IP_DAILY_LIMIT = 200;
const RATE_IP_DAILY_WINDOW_SEC = 86400;
const RATE_GLOBAL_DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT || 3000);
const DEVICE_ID = /^[A-Za-z0-9_-]{8,64}$/;

module.exports = async function (req, res) {
  allowOrigin(res, req.headers.origin, 'POST,OPTIONS', 'Content-Type', ORIGIN_POLICY);
  if (req.method === 'OPTIONS') {
    if (!isAllowedOrigin(req.headers.origin, ORIGIN_POLICY)) { sendJson(res, 403, { error: 'Origin not allowed' }); return; }
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== 'POST') { sendJson(res, 405, { error: 'Method not allowed' }); return; }

  if (!isAllowedOrigin(req.headers.origin, ORIGIN_POLICY)) { sendJson(res, 403, { error: 'Origin not allowed' }); return; }

  if (bodyTooLarge(req, MAX_BODY)) { sendJson(res, 413, { error: 'Payload too large' }); return; }

  var body = await readBody(req, MAX_BODY);
  if (!body || !body.message || typeof body.message !== 'string') {
    sendJson(res, 400, { error: 'Missing message' });
    return;
  }

  var message = body.message.trim();
  if (!message.length || message.length > MAX_MESSAGE) {
    sendJson(res, 400, { error: 'Message must be between 1 and ' + MAX_MESSAGE + ' characters' });
    return;
  }

  var rawHistory = Array.isArray(body.history) ? body.history.slice(0, MAX_HISTORY) : [];
  var history = [];
  for (var i = 0; i < rawHistory.length; i++) {
    var h = rawHistory[i];
    if (!h || typeof h.text !== 'string') continue;
    if (h.text.length > MAX_HISTORY_ITEM) { sendJson(res, 400, { error: 'History item too large' }); return; }
    history.push({ role: h.role === 'assistant' ? 'assistant' : 'user', text: h.text.slice(0, MAX_HISTORY_ITEM) });
  }

  var profile = validateProfile(body.profile || null);
  var device = typeof body.device === 'string' && DEVICE_ID.test(body.device) ? body.device : '';

  var ip = clientIp(req);
  if (await rateLimit('ai:device:' + (device ? fingerprint(device) : 'none'), device ? RATE_LIMIT : RATE_IP_LIMIT, RATE_WINDOW_SEC)) {
    sendJson(res, 429, { error: 'Rate limit exceeded. Try again shortly.' });
    return;
  }
  if (await rateLimit('ai:ip:' + ip, RATE_IP_LIMIT, RATE_WINDOW_SEC)) {
    sendJson(res, 429, { error: 'Rate limit exceeded. Try again shortly.' });
    return;
  }
  if (await rateLimit('ai:ipdaily:' + ip, RATE_IP_DAILY_LIMIT, RATE_IP_DAILY_WINDOW_SEC)) {
    sendJson(res, 429, { error: 'Daily limit exceeded. Try again tomorrow.' });
    return;
  }

  if (await rateLimit('ai:globaldaily', RATE_GLOBAL_DAILY_LIMIT, RATE_IP_DAILY_WINDOW_SEC)) {
    sendJson(res, 429, { error: 'Daily limit exceeded. Try again tomorrow.' });
    return;
  }

  try {
    var out = await run({ message: message, history: history, profile: profile, device: device });
    sendJson(res, 200, {
      reply: out.reply,
      provider: out.provider,
      intent: out.intent,
      sources: out.sources || [],
      profileProposal: out.changedFields && out.changedFields.length ? out.changedFields : [],
      profile: out.profileAfter && out.changedFields.length ? out.profileAfter : null
    });
  } catch (e) {
    console.error('AI Chat error:', e && e.message);
    sendJson(res, 500, { error: 'Service temporarily unavailable' });
  }
};
