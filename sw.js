// Kill-switch service worker.
// solomatrix.teamoranch.com used to serve the app PWA, which registered a service
// worker at /sw.js. This replacement unregisters that leftover worker and clears its
// caches so the marketing site always loads fresh from the network.
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      var clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach(function (c) { try { c.navigate(c.url); } catch (e) {} });
    } catch (e) {}
  })());
});
// No fetch handler: this worker never intercepts requests.
