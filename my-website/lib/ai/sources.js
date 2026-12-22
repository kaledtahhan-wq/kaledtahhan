'use strict';

function makeSource(label, url, kind, updatedAt) {
  return {
    label: label,
    url: url || null,
    kind: kind || 'data',
    updatedAt: updatedAt || null
  };
}

function attachFooter(reply, sources) {
  if (!sources || !sources.length) return reply;
  var lines = ['', '- - -', 'المصادر: ' + sources.map(function (s) { return s.label; }).join('، ')];
  return reply + '\n' + lines.join('\n');
}

function noDataStatement(topic) {
  return 'لما أكون صريح معك: ما عندي بيانات مؤكدة حالياً عن "' + topic + '". لحتى ما أعميلك تخمين، ما رح أعطيك أرقام أو مواعيد من عندي. الأفضل تتحقق من المصادر الرسمية (موقع التوجيه/وزارة التعليم) أو من قسم النشرات في الموقع، وأنت شو سؤالك بالضبط؟ يمكن ساعدك بطريقة ثانية.';
}

module.exports = { makeSource: makeSource, attachFooter: attachFooter, noDataStatement: noDataStatement };