'use strict';
const { requireAdmin, sendJson, clientIp, rateLimit } = require('./lib');
const { availableProviders } = require('../lib/ai/run');

module.exports = async function (req, res) {
  if (!(await requireAdmin(req, res, 'ai-health'))) return;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  var providers = availableProviders();
  var configured = {};
  providers.forEach(function (p) { configured[p.id] = true; });
  // ensure all three keys are represented
  var env = process.env;
  if (!configured.gemini) configured.gemini = false;
  if (!configured.openrouter) configured.openrouter = false;
  if (!configured.together) configured.together = false;

  // Simple test: try a minimal call per provider
  var results = {};
  for (var i = 0; i < providers.length; i++) {
    var p = providers[i];
    try {
      var out = await p.fn([{ role: 'system', content: 'hi' }, { role: 'user', content: 'hi' }]);
      results[p.id] = { ok: true, status: 200 };
    } catch (e) {
      var m = (e.message || '').match(/error (\d+)/);
      results[p.id] = { ok: false, status: m ? Number(m[1]) : 0 };
    }
  }
  // For unconfigured providers, mark as not tested
  ['gemini', 'openrouter', 'together'].forEach(function (id) {
    if (!configured[id]) results[id] = { ok: false, status: 0, configured: false };
  });

  sendJson(res, 200, { configured: configured, test: results });
};
