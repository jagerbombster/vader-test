/* Cache the complete application shell. Never touch the lookup's localStorage. */
const PREFIX = 'controller-fault-lookup-pwa-' + self.registration.scope + '-';
const CACHE = PREFIX + '0d313e5c54ea8f5b';
const ASSETS = [
  './index.html', './app.css', './pwa.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png'
].map(path => new URL(path, self.registration.scope).href);
const INDEX = ASSETS[0];
const ROOT = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const canonical = new URL(url.pathname, url.origin).href;
  const navigation = event.request.mode === 'navigate' && (canonical === ROOT || canonical === INDEX);
  const asset = navigation ? INDEX : ASSETS.includes(canonical) ? canonical : null;
  if (!asset) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // A consistent version of the shell is used online and offline.
    const cached = await cache.match(asset);
    if (cached) return cached;
    // Recover if a browser evicted one entry; don't cache error pages.
    const response = await fetch(asset);
    if (response.ok) await cache.put(asset, response.clone());
    return response;
  })());
});
