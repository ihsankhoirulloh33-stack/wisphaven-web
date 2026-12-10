// Service worker minimal: hanya untuk menampilkan notifikasi lokal dan membuka app saat diklik.
// Tidak ada cache, jadi tidak akan menyajikan versi lama app.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    e.waitUntil((async () => {
        const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
        for (const c of cs) { if ('focus' in c) return c.focus(); }
        if (self.clients.openWindow) return self.clients.openWindow('./');
    })());
});
