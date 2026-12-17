const CACHE_NAME = 'cny2027-bazi-cache-v44';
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
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) {
    return;
  }

  e.respondWith((async () => {
    let response;
    try {
      response = await fetch(req);
    } catch (_) {
      const cached = await caches.match(req);
      if (cached) {
        return cached;
      }
      if (req.mode === 'navigate') {
        const fallback = await caches.match('./index.html');
        if (fallback) {
          return fallback;
        }
      }
      return new Response('Service Unavailable', {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }

    if (response && response.ok) {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(req, response.clone());
      } catch (_) {
        // Ignore cache write errors so a successful network response is still returned.
      }
    }
    return response;
  })());
});
