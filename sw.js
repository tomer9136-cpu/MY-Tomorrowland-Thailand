// Offline-first app shell. Normalize Cloudflare redirect responses for iOS Safari.
const CACHE = 'festival-v10';
const SHELL = new URL('./__offline_shell__', self.registration.scope).href;
const ASSETS = ['./festival-collage.svg','./manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    let response;
    try {
      response = await fetch(new URL('./', self.registration.scope), {cache:'reload'});
      if (!response.ok) throw new Error('Root unavailable');
    } catch (_) {
      response = await fetch(new URL('./index.html', self.registration.scope), {cache:'reload'});
    }
    if (!response.ok) throw new Error('App shell unavailable');
    // A freshly constructed Response has redirected=false. Safari rejects redirected
    // service-worker navigation responses when the device is offline.
    const html = await response.arrayBuffer();
    await cache.put(SHELL, new Response(html, {status:200, headers:{'Content-Type':'text/html; charset=utf-8'}}));
    await Promise.all(ASSETS.map(async path => {
      try {
        const url = new URL(path, self.registration.scope);
        const asset = await fetch(url, {cache:'reload'});
        if (asset.ok) {
          const body = await asset.arrayBuffer();
          const headers = new Headers();
          headers.set('Content-Type', asset.headers.get('Content-Type') || 'application/octet-stream');
          await cache.put(url, new Response(body, {status:200, headers}));
        }
      } catch (_) { /* Shell remains installable if a decorative asset fails. */ }
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('festival-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const shell = await cache.match(SHELL);
      if (shell) return shell;
      return fetch(event.request);
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    return fetch(event.request);
  })());
});
