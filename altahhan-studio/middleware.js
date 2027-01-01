export const config = { matcher: '/((?!api/login|logo\\.png).*)' };
async function token() {
  const data = new TextEncoder().encode((process.env.STUDIO_PASSWORD || '') + '|' + (process.env.STUDIO_SECRET || ''));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const LOGIN = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>الطحّان Studio</title><link rel="icon" type="image/png" href="/logo.png"><link rel="apple-touch-icon" href="/logo.png">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(1000px 560px at 50% -10%,#14532d,#052e22 55%,#02150f);font-family:system-ui,'Segoe UI',sans-serif;color:#f5efe0;padding:20px}
form{background:rgba(255,255,255,.06);backdrop-filter:blur(16px);border:1px solid rgba(233,155,12,.35);border-radius:28px;padding:44px 34px;width:min(92vw,380px);text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.mark{width:76px;height:76px;margin:0 auto 18px;border-radius:22px;object-fit:cover;display:block;box-shadow:0 18px 44px rgba(0,0,0,.35);border:1px solid rgba(233,155,12,.45)}
h1{margin:0 0 6px;font-size:30px;letter-spacing:.2px}p{margin:0 0 26px;color:#cfe3d8;font-size:14px}
input{width:100%;padding:15px;border-radius:14px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.25);color:#fff;font-size:17px;text-align:center;outline:none}
input:focus{border-color:#e99b0c}button{width:100%;margin-top:14px;padding:15px;border:0;border-radius:14px;background:linear-gradient(145deg,#f6c453,#e99b0c);color:#231600;font-size:17px;font-weight:800;cursor:pointer}</style></head>
<body><form method="POST" action="/api/login"><img class="mark" src="/logo.png" alt="شعار مركز الطحّان"><h1>الطحّان Studio</h1><p>مساحة العمل الخاصة بمركز الطحّان</p>
<input type="password" name="password" placeholder="كلمة المرور" autocomplete="current-password" autofocus required>
<button type="submit">دخول</button></form></body></html>`;
const INJECT_PAGES = new Set(['/tools.html', '/contacts.html', '/svu-checker.html', '/notifications.html']);
export default async function middleware(req) {
  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(/(?:^|;\s*)tahhan_studio_auth=([^;]+)/);
  const url = new URL(req.url);
  if (!m || m[1] !== await token()) {
    const headers = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' };
    if (req.method === 'GET' && url.pathname !== '/' && url.pathname.endsWith('.html')) {
      headers['set-cookie'] = 'tahhan_next=' + encodeURIComponent(url.pathname) + '; Path=/; Max-Age=600; SameSite=Lax; Secure; HttpOnly';
    }
    return new Response(LOGIN, { status: 401, headers });
  }
  if (req.method === 'GET' && url.pathname === '/') {
    const nm = cookie.match(/(?:^|;\s*)tahhan_next=([^;]+)/);
    if (nm) {
      let next = '';
      try { next = decodeURIComponent(nm[1]); } catch (e) { next = ''; }
      if (/^\/[a-z0-9-]+\.html$/.test(next)) {
        return new Response(null, { status: 302, headers: { Location: next, 'cache-control': 'no-store', 'set-cookie': 'tahhan_next=; Path=/; Max-Age=0; SameSite=Lax; Secure; HttpOnly' } });
      }
    }
  }
  if (req.method === 'GET' && INJECT_PAGES.has(url.pathname) && !req.headers.get('x-studio-raw')) {
    try {
      const res = await fetch(url.toString(), { headers: { cookie, 'x-studio-raw': '1' } });
      const type = res.headers.get('content-type') || '';
      if (res.ok && type.includes('text/html')) {
        let html = await res.text();
        if (!html.includes('/studio-header.js')) {
          let tag = '<script src="/studio-header.js?v=ad9270f4" defer></' + 'script>';
          if (url.pathname === '/contacts.html') tag += '<script src="/contacts-polish.js?v=f3fda5dd" defer></' + 'script>';
          if (url.pathname === '/notifications.html') tag += '<script src="/notifications-polish.js?v=12a3a129" defer></' + 'script>';
          html = html.includes('</body>') ? html.replace('</body>', tag + '</body>') : html + tag;
        }
        return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
      }
    } catch (e) { /* fall through to original page */ }
  }
  return;
}
