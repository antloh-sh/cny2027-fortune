const CACHE_NAME = 'cny2027-bazi-cache-v4';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './lib/lunar.min.js',
  './data/forecasts.js',
  './data/cities.js',
  './assets/icon.svg'
];

// Install Event: Fetch and cache files
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Clean up old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    })
  );
});

// Fetch Event: Network-First, falling back to Cache
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        // If network is successful, clone the response and update the cache
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, responseClone);
        });
        return response;
      })
      .catch(() => {
        // If network fails (offline), serve from cache
        return caches.match(e.request);
      })
  );
});
