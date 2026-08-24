const CACHE_NAME = 'calc-pwa-v3';
const ASSETS = [
  '/scientific-calculator/',
  '/scientific-calculator/index.html',
  '/scientific-calculator/style.css',
  '/scientific-calculator/script.js',
  '/scientific-calculator/manifest.json'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});