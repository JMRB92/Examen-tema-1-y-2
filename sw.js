/* Caché únicamente de recursos públicos; no se guardan aquí datos de alumnos. */
const CACHE = 'examen-tema12-public-v106-scope';
const APP_SCOPE = new URL(self.registration.scope);
const RESOURCES = ['./index.html', './data/questions.json'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(RESOURCES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
  const request = event.request;
  if(request.method !== 'GET' || new URL(request.url).origin !== APP_SCOPE.origin || !new URL(request.url).pathname.startsWith(APP_SCOPE.pathname))return;
  event.respondWith(fetch(request).then(response => {
    if(response.ok && response.type === 'basic'){
      const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache => cache.put(request,copy)));
    }
    return response;
  }).catch(() => caches.open(CACHE).then(cache => cache.match(request)).then(cached => cached || (request.mode === 'navigate' ? caches.open(CACHE).then(cache => cache.match(new URL('./index.html', APP_SCOPE).href)) : Response.error()))));
});
