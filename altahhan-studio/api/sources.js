const ALLOWED = new Set(['Syrianvirtualuniversity', 'syriaST', 'Syrea505i']);

export default async (req, res) => {
  const user = String((req.query && req.query.u) || '');
  if (!ALLOWED.has(user)) { res.status(404).end(); return; }
  try {
    const r = await fetch('https://t.me/s/' + user, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; AltahhanStudio/1.0)' }
    });
    const html = await r.text();
    res.status(r.ok ? 200 : 502);
    res.setHeader('content-type', 'text/html; charset=utf-8');
    res.setHeader('cache-control', 's-maxage=300, stale-while-revalidate=600');
    res.end(html);
  } catch (e) {
    res.status(502).end();
  }
};
