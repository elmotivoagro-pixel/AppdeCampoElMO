self.addEventListener('install', (e) => {
  e.waitUntil(caches.open('em-app-shell-v2').then(cache => cache.addAll([
    './','./index.html','./manifest.webmanifest','./icon-256.png',
    'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
    'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
    'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
    'https://alcdn.msauth.net/browser/2.38.1/js/msal-browser.min.js'
  ])));
});
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)));
    return;
  }
  if (/unpkg|cdn.jsdelivr|alcdn\.msauth\.net/.test(url.host)) {
    e.respondWith(fetch(e.request).then(resp => {
      const clone = resp.clone();
      caches.open('em-cdn-v2').then(c => c.put(e.request, clone));
      return resp;
    }).catch(() => caches.match(e.request)));
    return;
  }
});