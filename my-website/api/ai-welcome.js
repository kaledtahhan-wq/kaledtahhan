'use strict';
const { clientIp, rateLimit } = require('./lib');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');


  // Light rate limit: 60 requests per minute per IP
  var ip = clientIp(req);
  if (await rateLimit('aiwelcome:ip:' + ip, 60, 60)) {
    res.statusCode = 429;
    res.end(JSON.stringify({ error: 'Too many requests' }));
    return;
  }

  res.end(JSON.stringify({
    ok: true,
    questions: [
      { icon: '🧭', text: 'كيف أختار تخصصي الجامعي؟', nav: 'quiz.html' },
      { icon: '🧮', text: 'حاسبة المفاضلة 2026', nav: 'calculator.html' },
      { icon: '🏛', text: 'الجامعة الافتراضية السورية', nav: 'virtual-u.html' },
      { icon: '📍', text: 'مراكز تسجيل الجامعة الافتراضية', nav: 'virtual-u.html' },
      { icon: '📖', text: 'التعليم المفتوح في سوريا', nav: 'open-education.html' },
      { icon: '🌍', text: 'اختبر لغتك الإنكليزية', nav: 'english.html' },
      { icon: '🎓', text: 'الدورات المجانية المتاحة', nav: 'free-courses.html' },
      { icon: '❓', text: 'الأسئلة الشائعة', nav: 'faq.html' }
    ]
  }));
};