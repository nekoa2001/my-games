// 由 build.py 產生。同一網域還有別的遊戲，只清自己的快取
const PRE = 'luoceng-', NAME = PRE + '99e18b178d';
const FILES = ["./", "three.min.js", "fredoka.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener('install', e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== NAME).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(NAME).then(c => c.match(page ? './' : e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
