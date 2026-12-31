/* Anfield POS demo — Service Worker */
const CACHE = 'anfield-pos-app-v4';
const PRECACHE = [
  "./",
  "./index.html",
  "./app.css?v=4",
  "./app.js?v=4",
  "./products.js",
  "./manifest.webmanifest",
  "./fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2",
  "./fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2",
  "./fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2",
  "./fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-400-normal.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-500-normal.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-600-normal.woff2",
  "./fonts/ibm-plex-sans-arabic-latin-700-normal.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/mark-128.png",
  "./products/battery.webp",
  "./products/biscuit.webp",
  "./products/cable.webp",
  "./products/charger.webp",
  "./products/cheese.webp",
  "./products/chips.webp",
  "./products/chocolate.webp",
  "./products/cleaner.webp",
  "./products/coffee.webp",
  "./products/detergent.webp",
  "./products/earbuds.webp",
  "./products/folder.webp",
  "./products/gift-wrap.webp",
  "./products/giftbox.webp",
  "./products/headset.webp",
  "./products/ink.webp",
  "./products/juice.webp",
  "./products/keyboard.webp",
  "./products/milk.webp",
  "./products/mouse.webp",
  "./products/notebook.webp",
  "./products/paper-bags.webp",
  "./products/paper.webp",
  "./products/pens.webp",
  "./products/perfume.webp",
  "./products/powerbank.webp",
  "./products/print.webp",
  "./products/soap.webp",
  "./products/tea.webp",
  "./products/tissue.webp",
  "./products/toothpaste.webp",
  "./products/water.webp"
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('anfield-pos-app-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var scope = new URL('./', self.location.href).pathname;
  if (url.pathname.indexOf(scope) !== 0) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    })
  );
});
