// Offline support. Online you always get the newest files; offline you get the last ones seen.
const CACHE = 'mud-v5';
const CODE = ['view.css?v=59ea33f9', 'stage.css?v=1d470e7a', 'places.css?v=97926008', 'yard.css?v=b679baf0', 'works.css?v=ac65f068', 'street.css?v=7b0aba1a', 'paper.css?v=388690ce', 'data.js?v=a9f26777', 'below.js?v=5cf15569', 'places.js?v=97686137', 'kin.js?v=92675c79', 'finds.js?v=70f1d073', 'engine.js?v=8f3b5c62', 'art.js?v=d74df140', 'view.js?v=6ebfc467', 'game.js?v=e4b10569', 'stage.js?v=9dd28d78', 'roam.js?v=b29e2705', 'yard.js?v=ea2f334e', 'works.js?v=f2b58d9b', 'street.js?v=bd4f3f03', 'paper.js?v=ffaeed87']; // written by tools/stamp.js
const FILES = ['manifest.webmanifest',
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => `icons/sheet${n}.webp`),
  'icons/faces.webp', 'icons/figures.webp', 'icons/finds.webp', 'icons/grown.webp', 'scenes/bench.webp', 'scenes/ground.webp', 'scenes/ruins.webp', 'scenes/shutter.webp', 'scenes/cellar.webp', 'scenes/finale.webp', 'scenes/land.webp', 'scenes/shore.webp', 'icons/app-192.png', 'icons/apple-touch-icon.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const WAIT = 3000; // ms before a slow network gives way to the cache

self.addEventListener('install', e => {
  self.skipWaiting();
  // The code first, all of it, and then the page that asks for it, so that the copy kept for offline always fits together. If a file is missing the old worker stays and this one tries again.
  // A mark in the address says which version a file is, so what is there already is not fetched again. Pictures one at a time: a missing one does not matter.
  e.waitUntil(caches.open(CACHE).then(async c => {
    const have = async f => !!(await c.match(f)), put = f => c.add(new Request(f, { cache: 'reload' }));
    await Promise.all(CODE.map(async f => (await have(f)) || put(f)));
    await Promise.all(['./', 'index.html'].map(put));
    await Promise.allSettled(FILES.map(async f => (await have(f)) || put(f)));
  }));
});

const lapsed = req => { const u = new URL(req.url); return u.origin === location.origin && /\.(js|css)$/.test(u.pathname) && !CODE.some(f => u.pathname + u.search === new URL(f, location.href).pathname + new URL(f, location.href).search); };
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('mud-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => caches.open(CACHE)).then(c => c.keys().then(l => Promise.all(l.filter(lapsed).map(r => c.delete(r)))))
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
  if (url.searchParams.has('v')) { // a script or a stylesheet: the mark changes when the file does, so a copy is always the right one
    e.respondWith(saved(req).then(async hit => {
      if (hit) return hit;
      for (let n = 0; n < 2; n++) { const res = await fresh(req, { cache: 'no-cache' }).catch(() => null); if (res && res.status < 500) return res; await new Promise(done => setTimeout(done, 700)); }
      return fresh(req, { cache: 'no-cache' });
    }));
    return;
  }
  // 'no-cache' makes the browser ask the server, not trust its own HTTP cache.
  const net = fresh(req, { cache: 'no-cache' });
  e.waitUntil(net.catch(() => {}));

  if (req.destination === 'image') { // cache first, refreshed in the background
    e.respondWith(saved(req).then(hit => hit || net));
    return;
  }
  // The page and the rest: network first, cache when offline, slow or broken.
  e.respondWith((async () => {
    const slow = new Promise(done => setTimeout(done, WAIT));
    const res = await Promise.race([net.catch(() => null), slow]);
    if (res && res.status < 500) return res;
    return (await saved(req)) || net;
  })());
});
