const CACHE_NAME = 'cny2027-bazi-cache-v36';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './app.js',
  './birth-details.js',
  './fortune-engine.js',
  './fortune-ceremony.js',
  './lib/lunar.min.js',
  './lib/bazi-core.js',
  './lib/bazi-app-helpers.js',
  './lib/html2canvas.min.js',
  './data/forecasts.js',
  './data/cities.js',
  './assets/master-idle.webp',
  './assets/master-divining.webp',
  './assets/firegoat2027.webp',
  './assets/icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key.startsWith('cny2027-bazi-cache-') && key !== CACHE_NAME) return caches.delete(key);
        })
      );
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, responseClone);
        });
        return response;
      })
      .catch(() => {
        return caches.match(e.request);
      })
  );
});