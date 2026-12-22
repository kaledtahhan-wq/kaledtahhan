'use strict';
const CACHE = 'altahhan-muf26-spirit1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/tahhan-shell.css',
  '/spirit.css',
  '/spirit.js',
  '/tahhan-shell.js',
  '/site-boot.js',
  '/mobile-app.css',
  '/assets/logo-icon.png',
  '/assets/logo-192.png',
  '/icons/icon-192.png'
];
const MAX_CACHE_SIZE = 50 * 1024 * 1024; // 50 MB limit
/* كود JS/CSS يجب ألّا يُؤخذ من مخبأ المتصفح: رؤوس الملف وحدها لا تكفي،
   لأن إضافة الملف للمخبأ قد تقرأ نسخة قديمة مخزّنة قبل أن يتغيّر الملف على الخادم. */
const PRECACHE = ASSETS.map((u) => (/\.(?:js|css)$/.test(u) ? new Request(u, { cache: 'reload' }) : u));
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const noCachePage = /\/(admin-dashboard|push-broadcast)\.html$/.test(url.pathname);
    e.respondWith(fetch(e.request).then((r) => {
      if (!noCachePage) {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('/'))));
    return;
  }
  if (url.pathname.startsWith('/api/')) return;
  const isCode = /\.(?:js|css)$/.test(url.pathname) || e.request.destination === 'script' || e.request.destination === 'style';
  if (isCode) {
    e.respondWith(fetch(e.request, { cache: 'reload' }).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then((cached) => {
    const network = fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => {
          c.put(e.request, copy);
          c.keys().then((keys) => {
            let total = 0;
            const entries = [];
            Promise.all(keys.map((k) => c.match(k).then((r) => r ? r.blob().then((b) => { total += b.size; entries.push({ key: k, size: b.size }); }) : null))).then(() => {
              if (total > MAX_CACHE_SIZE) {
                entries.sort((a, b) => a.size - b.size);
                let freed = 0;
                for (const e2 of entries) {
                  if (freed > total - MAX_CACHE_SIZE * 0.8) break;
                  c.delete(e2.key);
                  freed += e2.size;
                }
              }
            });
          });
        });
      }
      return res;
    }).catch(() => cached || caches.match('/'));
    return cached || network;
  }));
});

self.addEventListener('push', (e) => {
  let data = { title: 'مركز الطحان', body: 'لديك تحديث جديد', url: '/' };
  try { if (e.data) data = Object.assign(data, e.data.json()); } catch (_) {}
  e.waitUntil(self.registration.showNotification(data.title, {
    body: data.body,
    icon: '/assets/og.jpg',
    badge: '/icons/icon-192.png',
    image: data.image || undefined,
    tag: 'announcement',
    renotify: true,
    data: data.url || '/'
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  let target = e.notification.data || '/';
  if (typeof target !== 'string' || (target.indexOf('://') !== -1 && target.indexOf('altahhan.vercel.app') === -1 && target.indexOf(location.origin) === -1)) {
    target = '/';
  }
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) { if ('focus' in c) { c.navigate(target); return c.focus(); } }
    if (clients.openWindow) return clients.openWindow(target);
  }));
});
