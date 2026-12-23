// Offline support. Online you always get the newest files; offline you get the last ones seen.
const CACHE = 'mud-v5';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'view.css', 'stage.css', 'places.css', 'yard.css', 'works.css', 'street.css', 'paper.css',
  'data.js', 'below.js', 'places.js', 'kin.js', 'finds.js', 'engine.js', 'art.js', 'view.js', 'game.js', 'stage.js', 'roam.js', 'yard.js', 'works.js', 'street.js', 'paper.js',
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => `icons/sheet${n}.webp`),
  'icons/faces.webp', 'icons/figures.webp', 'icons/finds.webp', 'icons/grown.webp', 'scenes/bench.webp', 'scenes/ground.webp', 'scenes/ruins.webp', 'scenes/shutter.webp', 'scenes/cellar.webp', 'scenes/finale.webp', 'scenes/land.webp', 'scenes/shore.webp', 'icons/app-192.png', 'icons/apple-touch-icon.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const WAIT = 3000; // ms before a slow network gives way to the cache

self.addEventListener('install', e => {
  self.skipWaiting();
  // One file at a time, so a missing one does not fail the install.
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.allSettled(FILES.map(f => c.add(new Request(f, { cache: 'reload' }))))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('mud-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Fetch, and keep a copy of what worked. Font CSS comes back opaque, which is fine to keep.
async function fresh(req, init) {
  const res = await fetch(req, init);
  if (res.status === 200 || res.type === 'opaque') {
    const copy = res.clone();
    const c = await caches.open(CACHE);
    await c.put(req, copy).catch(() => {}); // a full disk must not break the page
  }
  return res;
}

const saved = req => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: req.mode === 'navigate' }));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  const font = FONTS.includes(url.hostname);
  if (req.method !== 'GET' || (url.origin !== location.origin && !font)) return;

  if (font) { // cache first: these never change
    e.respondWith(saved(req).then(hit => hit || fresh(req)));
    return;
  }
  // 'no-cache' makes the browser ask the server, not trust its own HTTP cache.
  const net = fresh(req, { cache: 'no-cache' });
  e.waitUntil(net.catch(() => {}));

  if (req.destination === 'image') { // cache first, refreshed in the background
    e.respondWith(saved(req).then(hit => hit || net));
    return;
  }
  // Everything else: network first, cache when offline, slow or broken.
  e.respondWith((async () => {
    const slow = new Promise(done => setTimeout(done, WAIT));
    const res = await Promise.race([net.catch(() => null), slow]);
    if (res && res.status < 500) return res;
    return (await saved(req)) || net;
  })());
});
