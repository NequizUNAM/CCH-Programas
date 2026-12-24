/* Service worker del anexo «Swing en tu celular» (CIB2-AX01): permite instalarlo como app y abrirlo sin conexión.
   Alcance: solo anexo-01-swing-en-tu-celular.html. Archivos propios: primero la red y, si no hay, la copia guardada.
   Bibliotecas del CDN (Bootstrap, íconos, KaTeX, jsrender): primero la copia guardada. Al cambiar algo, sube VERSION. */
var VERSION = 'swing-v7';
var BASE = new URL('../../', self.location).href;
var PROPIOS = ['materias/cib2/anexo-01-swing-en-tu-celular.html', 'materias/cib2/swing-en-tu-celular.webmanifest',
  'css/main.css', 'css/3d.css', 'css/anexo-swing.css', 'data/catalogo.json',
  'js/config.js', 'js/model/data.js', 'js/views/header.js', 'js/views/footer.js', 'js/views/util.js', 'js/views/asignatura-view.js',
  'js/views/tema-view.js', 'js/controllers/app.js', 'js/labs/motor-mat.js', 'js/labs/motor-cib.js', 'js/3d/motor3d.js', 'js/labs/swing-movil.js', 'js/labs/swing-eventos.js',
  'assets/pwa/swing-192.png', 'assets/pwa/swing-512.png', 'assets/pwa/swing-maskable-512.png', 'assets/pwa/swing-apple-180.png'
].map(function (p) { return BASE + p; });
var CDN = ['https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css',
  'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css',
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js',
  'https://cdn.jsdelivr.net/npm/jsrender@1.0.13/jsrender.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    /* uno por uno: si un archivo falla, los demás sí se guardan */
    return Promise.all(PROPIOS.concat(CDN).map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('swing-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin === self.location.origin) {
    /* red primero (siempre la versión más reciente); sin conexión, la copia. La página abre aunque traiga ?app=1 */
    e.respondWith(fetch(r).then(function (res) {
      if (res.ok) { var c = res.clone(); caches.open(VERSION).then(function (k) { k.put(r, c); }); }
      return res;
    }).catch(function () { return caches.match(r, { ignoreSearch: true }); }));
  } else if (u.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.match(r).then(function (hit) {
      return hit || fetch(r).then(function (res) { if (res.ok || res.type === 'opaque') { var c = res.clone(); caches.open(VERSION).then(function (k) { k.put(r, c); }); } return res; });
    }));
  }
});
