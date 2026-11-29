const CACHE_NAME = 'cny2027-bazi-cache-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css', // (We will create this later)
  './app.js',     // (We will create this later)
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

// Fetch Event: Serve from cache first, fallback to network
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
