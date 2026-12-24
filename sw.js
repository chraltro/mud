// Offline support. Online you always get the newest files; offline you get the last ones seen.
const CACHE = 'mud-v5';
const CODE = ['view.css?v=b10d6df5', 'stage.css?v=43c211fc', 'places.css?v=65c50584', 'yard.css?v=baa7d219', 'works.css?v=b5fac217', 'street.css?v=f1039d0a', 'paper.css?v=337e769a', 'wide.css?v=e8aba61b', 'data.js?v=1390f7e0', 'below.js?v=bbdf4a78', 'places.js?v=c206415e', 'kin.js?v=7ee64ee6', 'finds.js?v=838a6b31', 'asks.js?v=85351bec', 'engine.js?v=76ae8b9a', 'art.js?v=2510a90f', 'view.js?v=ba5a4a17', 'game.js?v=7a4c8285', 'stage.js?v=8caf2bda', 'roam.js?v=2adfc528', 'yard.js?v=ce749bd6', 'works.js?v=a18f87b5', 'street.js?v=0cf9cb2b', 'paper.js?v=5c4a643c']; // written by tools/stamp.js
const FILES = ['manifest.webmanifest',
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => `icons/sheet${n}.webp`),
  'icons/faces.webp', 'icons/figures.webp', 'icons/finds.webp', 'icons/grown.webp', 'scenes/bench.webp', 'scenes/ground.webp', 'scenes/ruins.webp', 'scenes/shutter.webp', 'scenes/cellar.webp', 'scenes/finale.webp', 'scenes/land.webp', 'scenes/shore.webp', 'icons/app-192.png', 'icons/apple-touch-icon.png'];
const FONTS = ['bowlby-one', 'familjen-grotesk-500', 'familjen-grotesk-700', 'familjen-grotesk-ext-500', 'familjen-grotesk-ext-700', 'reenie-beanie'].map(n => `fonts/${n}.woff2`);
const WAIT = 3000; // ms before a slow network gives way to the cache

self.addEventListener('install', e => {
  self.skipWaiting();
  // The code first, all of it, and then the page that asks for it, so that the copy kept for offline always fits together. If a file is missing the old worker stays and this one tries again.
  // A mark in the address says which version a file is, so what is there already is not fetched again. Then the letters, and then the pictures one at a time, so that the page that is open gets there first. A missing one does not matter.
  e.waitUntil(caches.open(CACHE).then(async c => {
    const have = async f => !!(await c.match(f)), put = f => c.add(new Request(f, { cache: 'no-cache' }));
    await Promise.all(CODE.map(async f => (await have(f)) || put(f)));
    await Promise.all(['./', 'index.html'].map(put));
    await Promise.allSettled(FONTS.map(async f => (await have(f)) || put(f)));
    for (const f of FILES) if (!(await have(f))) await put(f).catch(() => {});
  }));
});

const lapsed = req => { const u = new URL(req.url); return u.origin !== location.origin || /\.(js|css)$/.test(u.pathname) && !CODE.some(f => u.pathname + u.search === new URL(f, location.href).pathname + new URL(f, location.href).search); };
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('mud-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => caches.open(CACHE)).then(c => c.keys().then(l => Promise.all(l.filter(lapsed).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});

// Fetch, and keep a copy of what worked.
async function fresh(req, init) {
  const res = await fetch(req, init);
  if (res.status === 200) {
    const copy = res.clone();
    const c = await caches.open(CACHE);
    await c.put(req, copy).catch(() => {}); // a full disk must not break the page
  }
  return res;
}

// The page is only kept, and only given out, when every script and stylesheet it asks for is here too. If the line goes halfway the old page is used, with its own scripts, and the new one comes next time
async function page(req) {
  const res = await fetch(req, { cache: 'no-cache' }); if (res.status !== 200) return res;
  const need = [...(await res.clone().text()).matchAll(/"([\w-]+\.(?:js|css)\?v=\w+)"/g)].map(m => m[1]); if (!need.length) return res; // somebody else's page, the kind that asks for a password to the network
  const c = await caches.open(CACHE); await Promise.all(need.map(async f => (await c.match(f)) || c.add(f)));
  await Promise.all(['./', 'index.html'].map(f => c.put(f, res.clone()))).catch(() => {}); return res;
}

const saved = req => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: req.mode === 'navigate' }));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  if (url.pathname.endsWith('.woff2')) { // the letters never change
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
  const net = req.mode === 'navigate' ? page(req) : fresh(req, { cache: 'no-cache' });
  e.waitUntil(net.catch(() => {}));

  if (req.destination === 'image') { // cache first, refreshed in the background
    e.respondWith(saved(req).then(hit => hit || net));
    return;
  }
  // The page and the rest: network first, cache when offline, slow or broken.
  e.respondWith((async () => {
    const slow = new Promise(done => setTimeout(done, WAIT));
    const res = await Promise.race([net.catch(() => null), slow]);
    if (res && (res.ok || res.type === 'opaqueredirect')) return res; // a server that is just being changed answers 404 for a moment
    return (await saved(req)) || net;
  })());
});
