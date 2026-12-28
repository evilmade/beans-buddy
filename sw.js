// Network first, so updates show up; the cached copy is used when offline, and for page loads when the network is slow or failing.
const CACHE = 'beans-buddy-2-test';
const FILES = ['index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'fonts/sofia-sans.woff2', 'fonts/sofia-sans-extra-condensed-800.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  // reload skips the browser's own cache, which could still hold the previous version.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => /^(glass-cup|beans-buddy)-/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const net = fetch(e.request);
  // Registered now, not once the response is in, so a late response still updates the cache after the page has been served.
  e.waitUntil(net.then(r => { if (r.ok) { const copy = r.clone(); return caches.open(CACHE).then(c => c.put(e.request, copy)); } }).catch(() => {}));
  const cached = () => caches.open(CACHE).then(c => c.match(e.request).then(r => r || c.match(e.request, { ignoreSearch: true }))).catch(() => {});   // this version's copies only
  const offline = () => cached().then(r => r || caches.open(CACHE).then(c => c.match('index.html')));
  if (e.request.destination === 'font') { e.respondWith(cached().then(r => r || net)); return; }   // fonts never change, so don't wait for the network
  if (e.request.mode !== 'navigate') { e.respondWith(net.catch(offline)); return; }
  const slow = new Promise(done => setTimeout(done, 2500)).then(cached);
  e.respondWith(Promise.race([net, slow]).then(r => r || net)   // slow gives nothing when there is no copy: keep waiting
    .then(r => r.ok || r.type === 'opaqueredirect' ? r : cached().then(c => c || r))   // let redirects through, in case the site moves
    .catch(offline));
});
