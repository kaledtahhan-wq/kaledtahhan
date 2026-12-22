'use strict';
const prompts = require('./prompts');
const intentLib = require('./intent');
const profileLib = require('./profile');
const kb = require('./kb');
const sourcesLib = require('./sources');

const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY || '';
const TOGETHER_KEY = process.env.TOGETHER_API_KEY || '';
const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || 'deepseek/deepseek-chat';
const TOGETHER_MODEL = process.env.TOGETHER_MODEL || 'meta-llama/Llama-3-8b-instruct';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash';

const LINK_SITES = [
  { name: 'اختبار البوصلة', url: 'https://altahhan.vercel.app/quiz.html', intent: 'GUIDE_QUIZ' },
  { name: 'حاسبة المفاضلة', url: 'https://altahhan.vercel.app/calculator.html', intent: 'CALCULATOR' },
  { name: 'الدورات المجانية', url: 'https://altahhan.vercel.app/free-courses.html', intent: 'FREE_COURSES' },
  { name: 'الأسئلة الشائعة', url: 'https://altahhan.vercel.app/faq.html', intent: 'FAQ' },
  { name: 'الجامعة الافتراضية', url: 'https://altahhan.vercel.app/virtual-u.html', intent: 'VIRTUAL_U' },
  { name: 'التعليم المفتوح', url: 'https://altahhan.vercel.app/open-education.html', intent: 'OPEN_EDU' },
  { name: 'اللغة الإنجليزية', url: 'https://altahhan.vercel.app/english.html', intent: 'ENGLISH' },
  { name: 'موسوعة الاختصاصات', url: 'https://altahhan.vercel.app/calculator.html#guide', intent: 'ATLAS' }
];

function pickSite(intent) {
  return LINK_SITES.filter(function (s) { return s.intent === intent; })[0] || null;
}

async function callOpenRouter(messages) {
  var res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + OPENROUTER_KEY,
      'HTTP-Referer': 'https://altahhan.vercel.app',
      'X-Title': 'Tahan Assistant'
    },
    body: JSON.stringify({ model: OPENROUTER_MODEL, messages: messages, max_tokens: 1024, temperature: 0.7 })
  });
  if (!res.ok) throw new Error('OpenRouter error ' + res.status + ': ' + (await res.text()).slice(0, 300));
  var data = await res.json();
  if (data.choices && data.choices[0]) return data.choices[0].message.content;
  throw new Error('No response from OpenRouter');
}

async function callTogether(messages) {
  var res = await fetch('https://api.together.xyz/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + TOGETHER_KEY },
    body: JSON.stringify({ model: TOGETHER_MODEL, messages: messages, max_tokens: 1024, temperature: 0.7 })
  });
  if (!res.ok) throw new Error('Together error ' + res.status + ': ' + (await res.text()).slice(0, 300));
  var data = await res.json();
  if (data.choices && data.choices[0]) return data.choices[0].message.content;
  throw new Error('No response from Together');
}

async function callGemini(messages) {
  var contents = [];
  var system = null;
  messages.forEach(function (m) {
    if (m.role === 'system') { system = (system ? system + '\n' : '') + m.content; return; }
    contents.push({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] });
  });
  var res = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODEL + ':generateContent?key=' + GEMINI_KEY,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ system_instruction: { parts: [{ text: system || '' }] }, contents: contents, generationConfig: { maxOutputTokens: 4096, temperature: 0.8 } })
    }
  );
  if (!res.ok) throw new Error('Gemini error ' + res.status + ': ' + (await res.text()).slice(0, 300));
  var data = await res.json();
  if (data.candidates && data.candidates[0] && data.candidates[0].content) return data.candidates[0].content.parts[0].text;
  throw new Error('No response from Gemini');
}

function availableProviders() {
  var arr = [];
  if (OPENROUTER_KEY) arr.push({ id: 'openrouter', fn: callOpenRouter });
  if (TOGETHER_KEY) arr.push({ id: 'together', fn: callTogether });
  if (GEMINI_KEY) arr.push({ id: 'gemini', fn: callGemini });
  return arr;
}

var _noProviderWarned = false;

function buildFallbackReply(intent, kbData, profile, message) {
  var parts = [];
  parts.push('المساعد الذكي مشغول الآن، هذه المعلومات من قاعدة بيانات الموقع.');
  if (profile && profile.certType) {
    var certNames = { science: 'العلمي', literary: 'الأدبي', commercial: 'التجاري', religious: 'الشرعي' };
    parts.push('تم تسجيل ملفك: ' + (certNames[profile.certType] || profile.certType) + (profile.stage ? ' (' + profile.stage + ')' : '') + '.');
  }
  if (kbData && kbData.kb) {
    parts.push(kbData.kb.trim().slice(0, 1500));
  }
  parts.push('الخطوات التالية:');
  parts.push('- حاسبة المفاضلة: https://altahhan.vercel.app/calculator.html#mufadala');
  parts.push('- الجامعة الافتراضية: https://altahhan.vercel.app/virtual-u.html');
  parts.push('- مستكشف مسارات SVU: https://altahhan.vercel.app/svu-explorer.html?level=secondary&cert=sci');
  parts.push('- موسوعة الاختصاصات: https://altahhan.vercel.app/atlas.html');
  return parts.join('\n\n');
}

async function callWithFallback(messages, intent, kbData, profile, message) {
  var providers = availableProviders();
  if (!providers.length) {
    if (!_noProviderWarned) {
      _noProviderWarned = true;
      console.warn('AI: no provider configured');
    }
    return { reply: buildFallbackReply(intent, kbData, profile, message), provider: 'fallback' };
  }
  var lastErr = null;
  for (var i = 0; i < providers.length; i++) {
    try {
      return { reply: await providers[i].fn(messages), provider: providers[i].id };
    } catch (e) {
      lastErr = e;
      var statusMatch = (e.message || '').match(/error (\d+)/);
      var code = statusMatch ? statusMatch[1] : 'unknown';
      console.error('Provider ' + providers[i].id + ' failed: status=' + code + ' ' + (e.message || '').slice(0, 200));
    }
  }
  return { reply: buildFallbackReply(intent, kbData, profile, message), provider: 'fallback' };
}

function buildContextMessage(intent, kbData, site) {
  var parts = [];
  if (kbData && kbData.kb) parts.push('البيانات المرجعية المتاحة:' + '\n' + kbData.kb.trim());
  if (site) parts.push('في حال كان السؤال ذا صلة، أشر للمستخدم أن هذه الأداة متوفرة في قسم "' + site.name + '" في الموقع.');
  parts.push('أجب فقط في حدود البيانات والمعلومات العامة الموثوقة، وكن صريحاً عند غياب بيانات مؤكدة.');
  return parts.join('\n\n');
}

function freeRegistrationReply(message) {
  var t = String(message || '');
  var isTaseh = t.indexOf('تاسع') !== -1;
  var isBac = t.indexOf('بكالوريا') !== -1;
  var parts = [];
  if (isTaseh && !isBac) {
    parts.push('أهلاً فيك، تسجيل التاسع حرة بيبدأ 3/1.');
    parts.push('• لحجز اسمك على لائحة الانتظار ابعت كلمة «تاسع حرة» واتساب، ومنخبرك عند صدور قرار بدء التسجيل وبالورقيات المطلوبة.');
    parts.push('[💬 ابعت «تاسع حرة» واتساب 0999278956](https://wa.me/963999278956?text=%D8%AA%D8%A7%D8%B3%D8%B9%20%D8%AD%D8%B1%D8%A9)');
  } else if (isBac && !isTaseh) {
    parts.push('أهلاً فيك، فيك تحجز اسمك من هلأ على لائحة انتظار البكالوريا الحرة.');
    parts.push('• ابعت كلمة «بكالوريا حرة» واتساب، ومنخبرك عند صدور قرار بدء التسجيل وبالورقيات المطلوبة.');
    parts.push('[💬 ابعت «بكالوريا حرة» واتساب 0999278956](https://wa.me/963999278956?text=%D8%A8%D9%83%D8%A7%D9%84%D9%88%D8%B1%D9%8A%D8%A7%20%D8%AD%D8%B1%D8%A9)');
  } else {
    parts.push('عنا خدمة التسجيل الحر بمركز الطحان، ولائحة انتظار للتاسع والبكالوريا.');
    parts.push('• التاسع حرة: التسجيل بيبدأ 3/1، ابعت كلمة «تاسع حرة» واتساب لحجز اسمك.');
    parts.push('[💬 ابعت «تاسع حرة» واتساب 0999278956](https://wa.me/963999278956?text=%D8%AA%D8%A7%D8%B3%D8%B9%20%D8%AD%D8%B1%D8%A9)');
    parts.push('• البكالوريا الحرة: ابعت كلمة «بكالوريا حرة» واتساب لحجز اسمك على لائحة الانتظار.');
    parts.push('[💬 ابعت «بكالوريا حرة» واتساب 0999278956](https://wa.me/963999278956?text=%D8%A8%D9%83%D8%A7%D9%84%D9%88%D8%B1%D9%8A%D8%A7%20%D8%AD%D8%B1%D8%A9)');
  }
  parts.push('• لتفاصيل التسجيل والورقيات تواصل معنا مباشرة، ومنخبرك أول ما يصدر قرار بدء التسجيل.');
  parts.push('[📞 اتصال 0947627404](tel:+963947627404)');
  return parts.join('\n');
}

async function run(input) {
  var message = input.message;
  var history = input.history || [];
  var profile = input.profile || {};
  var intent = input.intent || intentLib.detect(message);

  var proposed = profileLib.propose(message);
  var mergedRes = profileLib.merge(profile, proposed.fields);
  var profileAfter = mergedRes.profile;
  var changed = mergedRes.changed;

  if (intent === 'PROFILE' && Object.keys(proposed.fields).length) intent = 'PROFILE'; else if (intent === 'PROFILE') intent = 'UNKNOWN';

  var site = pickSite(intent);
  var kbData = await kb.knowledge(intent, { message: message, profile: profileAfter });

  if (intent === 'FREE_REGISTRATION') {
    return {
      reply: freeRegistrationReply(message),
      provider: 'kb',
      intent: intent,
      sources: kbData && kbData.sources ? kbData.sources : [],
      profileAfter: changed.length ? profileAfter : null,
      changedFields: changed
    };
  }

  var system = prompts.buildSystem(profileAfter);
  var context = buildContextMessage(intent, kbData, site);

  var messages = [{ role: 'system', content: system + '\n\n' + context }];
  (history || []).slice(0, 10).forEach(function (h) {
    messages.push({ role: h.role === 'user' ? 'user' : 'assistant', content: (h.text || '').slice(0, 1000) });
  });
  messages.push({ role: 'user', content: message });

  var out = await callWithFallback(messages, intent, kbData, profileAfter, message);

  var sources = kbData && kbData.sources ? kbData.sources : [];
  if (site) sources.push(sourcesLib.makeSource('قسم ' + site.name + ' في الموقع', site.url, 'page', null));

  return {
    reply: out.reply,
    provider: out.provider,
    intent: intent,
    sources: sources,
    profileAfter: changed.length ? profileAfter : null,
    changedFields: changed
  };
}

module.exports = { run: run, availableProviders: availableProviders };