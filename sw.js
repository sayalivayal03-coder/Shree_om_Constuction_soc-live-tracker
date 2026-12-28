self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // Network-first strategy for live GPS tracking
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
