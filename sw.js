// Offline support. Online you always get the newest files; offline you get the last ones seen.
const CACHE = 'mud-v5';
const CODE = ['view.css?v=ed96dbe9', 'stage.css?v=74ab4884', 'places.css?v=624b653b', 'yard.css?v=0d338b3b', 'works.css?v=96695a32', 'street.css?v=ed90ef71', 'paper.css?v=5afb5251', 'cord.css?v=6a16b5ea', 'wide.css?v=0b925b74', 'data.js?v=e0e75cd7', 'below.js?v=5cdca990', 'places.js?v=6b679ae1', 'kin.js?v=4dae7588', 'city.js?v=ef4aa2e8', 'sea.js?v=d5b64e26', 'night.js?v=4ed451e6', 'finds.js?v=1e7129e3', 'asks.js?v=64645c95', 'city-asks.js?v=56804878', 'sea-asks.js?v=b516a08c', 'night-asks.js?v=7c93d9a0', 'helper.js?v=846ba6f1', 'engine.js?v=2d0f3c03', 'art.js?v=391d7969', 'view.js?v=cc860aa5', 'game.js?v=a8428710', 'stage.js?v=e8b7beeb', 'roam.js?v=9e06b258', 'yard.js?v=6d153170', 'works.js?v=9604b3c2', 'street.js?v=608ee6f2', 'paper.js?v=204dc0c8', 'cord.js?v=0d11e22f']; // written by tools/stamp.js
const FILES = ['manifest.webmanifest',
  'icons/sheet1.webp?v=22eeff2f', 'icons/sheet2.webp?v=d5603441', 'icons/sheet3.webp?v=df62640d', 'icons/sheet4.webp?v=5babe648', 'icons/sheet5.webp?v=c6fa2f8b', 'icons/sheet6.webp?v=467c2a45', 'icons/sheet7.webp?v=b064c297', 'icons/sheet8.webp?v=83cf756c',
  'icons/faces.webp?v=1167950d', 'icons/figures.webp?v=e956a943', 'icons/again.webp?v=31039761', 'icons/finds.webp?v=066ff9eb', 'icons/more.webp?v=83648a2a', 'icons/grown.webp?v=6864d5b8', 'scenes/bench.webp?v=e4eb34ad', 'scenes/ground.webp?v=36e77e73', 'scenes/ruins.webp?v=c18b1d68', 'scenes/shutter.webp?v=c1c0143e', 'scenes/cellar.webp?v=0bf3632c', 'scenes/finale.webp?v=843fd569', 'scenes/land.webp?v=246b9c7c', 'scenes/shore.webp?v=f1209fc6', 'icons/app-192.png', 'icons/apple-touch-icon.png',
  'scenes/tow.webp?v=dc2e5eb7', 'icons/figures2.webp?v=f0768d34', 'icons/faces-city.webp?v=591040df', 'scenes/land_city.webp?v=25aed1ca', 'scenes/shore_city.webp?v=f77c5b04', 'scenes/door_city.webp?v=3592301f', 'scenes/cellar_city.webp?v=fb8011c0', 'icons/sheet9.webp?v=7d6dc6fc', 'icons/sheet10.webp?v=10912d53', 'icons/sheet11.webp?v=4842fccf', 'icons/sheet12.webp?v=ac4edd24', 'icons/sheet13.webp?v=beef1b5a', 'icons/sheet14.webp?v=3af69177', 'icons/sheet15.webp?v=b7612646', 'icons/sheet16.webp?v=0f1f7b2f', 'scenes/kin_city.webp?v=a67970a7', 'scenes/lit.webp?v=262feaa6', 'scenes/earrings.webp?v=a3009695', 'scenes/box.webp?v=55a0634b', 'scenes/poster.webp?v=b843bed5', 'scenes/meeting.webp?v=4d634524',
  'icons/faces-sea.webp?v=be2363d9', 'icons/boats.webp?v=c558c35a', 'scenes/land_sea.webp?v=6983802d', 'scenes/shore_sea.webp?v=4ae57a10', 'scenes/door_sea.webp?v=1c3bfea0', 'scenes/cellar_sea.webp?v=1f5f3e62', 'scenes/chart.webp?v=80679cbd', 'icons/sheet17.webp?v=a1328d23', 'icons/sheet18.webp?v=9048e4b4', 'icons/sheet19.webp?v=b03e0932', 'icons/sheet20.webp?v=bdb31d60', 'icons/sheet21.webp?v=4392fa15', 'icons/sheet22.webp?v=492c7e4f', 'icons/sheet23.webp?v=fbad06f4', 'icons/sheet24.webp?v=d9ee0a55', 'scenes/kin_sea.webp?v=1e4f7ff4', 'scenes/laid.webp?v=6ff10740', 'scenes/lamps.webp?v=58173c19', 'scenes/fleet.webp?v=1921dc48',
  'icons/faces-night.webp?v=22b4eef0', 'scenes/street_night.webp?v=4cb9cdbb', 'scenes/window_night.webp?v=96446eb7', 'scenes/lying_night.webp?v=e1583bde', 'scenes/above_night.webp?v=e7473737', 'scenes/door_night.webp?v=d1e4b635', 'scenes/cellar_night.webp?v=915cb90f', 'icons/sheet25.webp?v=305474d2', 'icons/sheet26.webp?v=845a701f', 'icons/sheet27.webp?v=f76b7ab4', 'icons/sheet28.webp?v=76288103', 'icons/sheet29.webp?v=3d1bc44f', 'icons/sheet30.webp?v=45312802', 'icons/sheet31.webp?v=0b3fe20c', 'icons/sheet32.webp?v=a52033cb', 'scenes/kin_night.webp?v=01617bce', 'scenes/quay.webp?v=05521358', 'scenes/table.webp?v=79059109', 'icons/last.webp?v=33b6d2ee', 'scenes/stone.webp?v=558c46d5', 'scenes/seat.webp?v=887586be', 'scenes/lid.webp?v=d46f5cae', 'scenes/thirteenth.webp?v=8383006d', 'scenes/crate.webp?v=2bd59db1']; // the places in the order they are met, and the last hours at the end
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
