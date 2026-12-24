// Offline support. Online you always get the newest files; offline you get the last ones seen.
const CACHE = 'mud-v5';
const CODE = ['view.css?v=ed96dbe9', 'stage.css?v=74ab4884', 'places.css?v=8b2cdafa', 'yard.css?v=889efaca', 'works.css?v=de8ed629', 'street.css?v=f1039d0a', 'paper.css?v=5afb5251', 'wide.css?v=0b925b74', 'data.js?v=fdc93cb8', 'below.js?v=0f9c567b', 'places.js?v=aa628995', 'kin.js?v=247fe8e1', 'city.js?v=1da03cd4', 'sea.js?v=8b35abd6', 'finds.js?v=cdec2a3d', 'asks.js?v=62b27748', 'city-asks.js?v=979fa2b9', 'sea-asks.js?v=7690eca6', 'engine.js?v=2a259ced', 'art.js?v=22a57557', 'view.js?v=cc860aa5', 'game.js?v=feaac3ae', 'stage.js?v=728e1dac', 'roam.js?v=13c413d5', 'yard.js?v=52ad73f4', 'works.js?v=ca06d4c3', 'street.js?v=a6a23ccf', 'paper.js?v=6aa515a4']; // written by tools/stamp.js
const FILES = ['manifest.webmanifest',
  'icons/sheet1.webp?v=22eeff2f', 'icons/sheet2.webp?v=d5603441', 'icons/sheet3.webp?v=b6c783ea', 'icons/sheet4.webp?v=7a62cf2a', 'icons/sheet5.webp?v=c6fa2f8b', 'icons/sheet6.webp?v=8cf5b908', 'icons/sheet7.webp?v=8c931c56', 'icons/sheet8.webp?v=83cf756c',
  'icons/faces.webp?v=1167950d', 'icons/figures.webp?v=e956a943', 'icons/again.webp?v=b15f7fef', 'icons/finds.webp?v=066ff9eb', 'icons/grown.webp?v=6864d5b8', 'scenes/bench.webp?v=e4eb34ad', 'scenes/ground.webp?v=36e77e73', 'scenes/ruins.webp?v=c18b1d68', 'scenes/shutter.webp?v=c1c0143e', 'scenes/cellar.webp?v=0bf3632c', 'scenes/finale.webp?v=843fd569', 'scenes/land.webp?v=246b9c7c', 'scenes/shore.webp?v=f1209fc6', 'icons/app-192.png', 'icons/apple-touch-icon.png',
  'scenes/tow.webp?v=dc2e5eb7', 'icons/figures2.webp?v=f0768d34', 'icons/faces-city.webp?v=591040df', 'scenes/land_city.webp?v=25aed1ca', 'scenes/shore_city.webp?v=f77c5b04', 'scenes/door_city.webp?v=3592301f', 'scenes/cellar_city.webp?v=fb8011c0', 'icons/sheet9.webp?v=e0131fd1', 'icons/sheet10.webp?v=efcd40fe', 'icons/sheet11.webp?v=762ded9f', 'icons/sheet12.webp?v=440a1128', 'icons/sheet13.webp?v=e516644a', 'icons/sheet14.webp?v=5cedf21e', 'icons/sheet15.webp?v=de7f5614', 'icons/sheet16.webp?v=2ebc5bc4', 'scenes/kin_city.webp?v=a67970a7', 'scenes/lit.webp?v=262feaa6', 'scenes/earrings.webp?v=a3009695', 'scenes/box.webp?v=55a0634b', 'scenes/poster.webp?v=b843bed5', 'scenes/meeting.webp?v=4d634524',
  'icons/faces-sea.webp?v=a28f4b09', 'icons/boats.webp?v=c558c35a', 'scenes/land_sea.webp?v=6983802d', 'scenes/shore_sea.webp?v=4ae57a10', 'scenes/door_sea.webp?v=1c3bfea0', 'scenes/cellar_sea.webp?v=1f5f3e62', 'scenes/chart.webp?v=80679cbd', 'icons/sheet17.webp?v=394c64af', 'icons/sheet18.webp?v=38042f86', 'icons/sheet19.webp?v=a6b394e8', 'icons/sheet20.webp?v=317bca8c', 'icons/sheet21.webp?v=5c9c3ba7', 'icons/sheet22.webp?v=312d1b33', 'icons/sheet23.webp?v=c8f95d11', 'icons/sheet24.webp?v=eec0f88d', 'scenes/kin_sea.webp?v=1e4f7ff4', 'scenes/laid.webp?v=6ff10740', 'scenes/lamps.webp?v=58173c19', 'scenes/fleet.webp?v=1921dc48']; // the city and the sea last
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

// what is kept and no longer asked for: old code, a picture from before it was painted anew, and every picture without a mark
const lapsed = req => { const u = new URL(req.url), now = FILES.map(f => new URL(f, location.href)).find(f => f.pathname === u.pathname); if (/\.webp$/.test(u.pathname)) return !u.search || !!now && now.search !== u.search; return u.origin !== location.origin || /\.(js|css)$/.test(u.pathname) && !CODE.some(f => u.pathname + u.search === new URL(f, location.href).pathname + new URL(f, location.href).search); };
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
  if (url.searchParams.has('v')) { // a script, a stylesheet or a picture: the mark changes when the file does, so a copy is always the right one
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
