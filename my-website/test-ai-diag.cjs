const { run } = require('./lib/ai/run');
const inputs = [
  'حصلة 75% تجاري',
  'حصلت على 75% تجاري',
  '٧٥ تجاري',
  'كيف أحسب معدل المفاضلة؟',
  'انا حاصل على شهادة علمي',
  'a',
  '😀😀😀 test !!!',
];
(async () => {
  for (const msg of inputs) {
    try {
      const out = await run({ message: msg, history: [], profile: {} });
      console.log('INPUT:', JSON.stringify(msg));
      console.log('  provider:', out.provider);
      console.log('  reply (first 120):', out.reply.slice(0, 120).replace(/\n/g, ' | '));
      console.log('  changedFields:', out.changedFields);
      console.log('  profileAfter:', JSON.stringify(out.profileAfter));
    } catch (e) {
      console.log('INPUT:', JSON.stringify(msg));
      console.log('  ERROR:', e && e.message);
      console.log('  STACK:', e && e.stack);
    }
    console.log('');
  }
})().catch(e => { console.error('FATAL:', e.message, e.stack); process.exit(1); });
