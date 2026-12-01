// Uygulamanin ana ekrana eklenebilmesi icin. Onbellek tutmaz; her acilista guncel surum gelir.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
