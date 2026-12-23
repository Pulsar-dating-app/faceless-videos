self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (ev) => ev.waitUntil(self.clients.claim()));
self.addEventListener('push', (ev) => {
  let d = {};
  try { d = ev.data.json(); } catch {}
  ev.waitUntil(self.registration.showNotification(d.titulo || 'Painel de posts', { body: d.texto || 'Toque para abrir o painel.', tag: d.marca || 'painel', icon: '/painel-icone.png', lang: 'pt-BR' }));
});
self.addEventListener('notificationclick', (ev) => {
  ev.notification.close();
  ev.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((js) => {
    const j = js.find((c) => new URL(c.url).pathname === '/painel');
    return j ? j.focus() : self.clients.openWindow('/painel');
  }));
});
