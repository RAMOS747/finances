// Service worker de Finances: hace la app instalable y le da un respaldo sin conexión.
// NUNCA toca las llamadas a la API ni peticiones que no sean GET del mismo sitio.
const VERSION = 'finances-v1';
const SHELL = ['/', '/manifest.webmanifest', '/icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api')) return;

  // Páginas: primero red (siempre la versión nueva); sin internet, la copia guardada
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((r) => {
        const copia = r.clone();
        caches.open(VERSION).then((c) => c.put('/', copia));
        return r;
      }).catch(() => caches.match('/'))
    );
    return;
  }

  // Archivos estáticos (JS, CSS, imágenes): los de /assets llevan hash, así que se pueden guardar
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((r) => {
      if (r.ok && (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icons/'))) {
        const copia = r.clone();
        caches.open(VERSION).then((c) => c.put(req, copia));
      }
      return r;
    }))
  );
});
