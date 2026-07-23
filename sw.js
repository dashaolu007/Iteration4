const CACHE_NAME = 'medivo-enterprise-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './solutions.html',
  './clinics.html',
  './investors.html',
  './partners.html',
  './company.html',
  './insights.html',
  './contact.html',
  './security.html',
  './privacy-policy.html',
  './terms-of-use.html',
  './assets/css/styles.css',
  './assets/js/app.js',
  './assets/img/medivo-logo.webp',
  './assets/img/hero-consultation-800.webp',
  './assets/img/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached || caches.match('./404.html'));
      return cached || network;
    })
  );
});
