// Screen, touch, sound and saving. The rules are in engine.js.
{
const $ = id => document.getElementById(id), app = $('app'), SAVE = 'mud-and-sundry';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let S, sel = null, fam = null, famByClue = false, result = null, run = 0, open = null, sure = 0, busy = [0, 0, 0], shownCoins = -1, pending = null;
const hold = [0, 0, 0], since = [0, 0, 0]; // busy: 1 is on the way out, 2 has just said no, 3 is changing places with the next one. hold is the clock of each, since is when it began
const dwell = t => Math.min(4600, Math.max(1700, 700 + 260 * t.split(' ').length)); // what is said stays for as long as it takes to read
const G = window.__game = { on: {} }; // what stage.js needs from here, and what it hooks into
let mute = false; try { mute = localStorage.getItem(SAVE + '-mute') === '1'; } catch (e) {}

/* ---------- saving: this browser at once, the account a little later ---------- */
let cloud = null, cloudT = 0;
// iPhones throw away what a page has saved when it has not been used for a week, unless it is on the home screen
const onHome = matchMedia('(display-mode: standalone)').matches || navigator.standalone, iphone = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), inside = iphone && /FBAN|FBAV|Instagram/.test(navigator.userAgent); // inside: a link that was opened in a message
addEventListener('click', () => { try { navigator.storage?.persist?.().catch(() => {}); } catch (e) {} }, { once: true });
// A new version never touches a shop before a copy of it lies safely beside it. Two copies, the newest first
const COPY = [SAVE + '-copy1', SAVE + '-copy2'], WONT = SAVE + '-wont'; let locked = null; // locked: a shop that would not open. Nothing is written while it is set
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, bin = k => { try { localStorage.removeItem(k); } catch (e) {} };
const put = (k, t) => { try { localStorage.setItem(k, t); return true; } catch (e) { return false; } };
function spare(raw) { const a = read(COPY[0]); if (!raw || raw === a) return; if (a) { bin(COPY[1]); put(COPY[1], a); } if (!put(COPY[0], raw)) { bin(COPY[1]); put(COPY[0], raw); } }
function load() {
  const raw = wrote = read(SAVE); if (!raw) return null;
  try { const s = JSON.parse(raw); if (s.v !== 1) throw 0; if (s.ed !== EDITION) spare(raw); return fix(s); } catch (e) { locked = raw; return null; }
}
// The same shop can be open twice: an old tab, or the app beside the browser. wrote is what this one read or wrote last. If something else lies there, somebody has played on, and theirs is the one that counts
let wrote = null;
function elsewhere() {
  const now = read(SAVE); if (locked || !S || !now || now === wrote) return false;
  try { const s = JSON.parse(now); if (s.v !== 1 || s.ed > EDITION) throw 0; S = fix(s); } catch (e) { return false; }
  wrote = now; run++; sel = result = pending = born = lately = kept = seen = null; deed = 0; fam = null; famByClue = false; if (open) hide(); draw(); msg('', 'The shop was open in another window too. This is how it was left there.'); return true;
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) elsewhere(); }); addEventListener('pageshow', elsewhere); addEventListener('storage', e => { if (e.key === SAVE) elsewhere(); });
const code = raw => 'MUD' + btoa(unescape(encodeURIComponent(raw)));
let warned = 0, unsaved = false, deed = 0; // unsaved: the browser would not keep it. deed: how many have been written down that nobody has been told about
let toasts = [], toasting = 0; // only for what cannot wait: that nothing is being saved
function toast() {
  if (toasting || !toasts.length) return; toasting = 1; const [h, p] = toasts.shift(), t = $('toast');
  t.innerHTML = `<b>${h}</b> <span>${p}</span>`; t.classList.add('on'); tone(660, 0, .1); tone(990, .1, .22);
  setTimeout(() => { t.classList.remove('on'); setTimeout(() => { toasting = 0; toast(); }, 350); }, 3400);
}
// true when the shop has been played somewhere else in the meantime: then that is the one that stands here now, and what was just done has not happened
function save() {
  if (!locked && elsewhere()) return true;
  const n = newDeeds(S).length; if (n) { deed += n; setTimeout(drawPurse, 1100); } // whatever the tray says next tells about the coins. The book gets a dot, and says the rest when it is opened
  if (locked) return; const t = JSON.stringify(S), was = unsaved; unsaved = !put(SAVE, t);
  if (unsaved) { COPY.forEach(bin); unsaved = !put(SAVE, t); if (unsaved && !warned) { warned = 1; setTimeout(() => cloud || G.toast("Your shop isn't being saved", "This browser has no room left, or won't let the game keep anything."), 9000); } }
  if (!unsaved) wrote = t; if (was !== unsaved) dots(); if (cloud && !cloudT) cloudT = setTimeout(push, 4000);
}
const more = () => { const n = deed; deed = 0; return n ? `And ${n * 25} for something in the book.` : ''; }, dim = (...l) => (t => t ? `<p class="dim"${l.slice(1).some(Boolean) ? ' data-told' : ''}>${t}</p>` : '')(l.filter(Boolean).join(' ')); // the small line under it. told: there is more in it than what was counted, so it only goes when nothing else helps
async function push() { clearTimeout(cloudT); cloudT = 0; if (!cloud) return; try { await cloud.set({ save: JSON.stringify(S), t: S.t }); } catch (e) {} }
async function connect() {
  if (locked) return;
  try {
    const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.collection('data/users/' + id).doc('save'), snap = await doc.get();
    if (snap.exists) {
      const d = JSON.parse(snap.data().save);
      if (d && d.v === 1 && (d.made === S.made ? d.t > S.t : d.t > S.made && count(d) > count(S))) { if (count(S) > 4) spare(JSON.stringify(S)); if (d.ed !== EDITION) spare(snap.data().save); S = fix(d); sel = result = null; save(); draw(); }
    } else if (snap.metadata?.fromCache) return;
    cloud = doc;
  } catch (e) {}
}
addEventListener('visibilitychange', () => { if (document.hidden && cloudT) push(); });

/* ---------- sound ---------- */
let ac;
function tone(f, at = 0, len = .12, type = 'triangle', vol = .16, to) {
  if (mute) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); // iPhones say 'interrupted' after a call or a locked screen
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02);
  } catch (e) {}
  if (f < 200 && type === 'triangle') { tone(f * 4.2, at, Math.min(.16, len * .6), 'triangle', vol * .55, f * 2.4); tone(f * 11, at, .03, 'square', vol * .12); } // the speaker of a phone cannot play what is that low, so it gets a knock on top that it can
}
setTimeout(() => (window.requestIdleCallback || setTimeout)(() => { if (!mute) try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }), 900); // set up while nobody is waiting. The first tap wakes it
const buzz = p => { if (!mute) try { navigator.vibrate?.(p); } catch (e) {} }; // and the hand feels what the ear hears
// a small music box: one bright pluck
function box(f, at = 0, len = .9, vol = .13) { tone(f, at, len, 'sine', vol); tone(f * 2, at, len * .5, 'sine', vol * .35); tone(f * 5.4, at, .07, 'sine', vol * .25); }
const semi = n => 330 * 2 ** (n / 12);
const snd = {
  pick: f => tone(f ? 330 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][FAMS.indexOf(f) % 12] / 12) : 520, 0, .09), miss: () => { tone(170, 0, .16, 'triangle', .22, 90); },
  hit: n => G.bar(n - 1), // every hit in a row plays the next bar of the tune
  coin: () => { tone(1320, 0, .07, 'square', .05); tone(1760, .07, .16, 'square', .05); },
  no: () => { tone(260, 0, .1, 'triangle', .16); tone(200, .1, .16, 'triangle', .16); }, bye: () => tone(300, 0, .3, 'triangle', .12, 140),
  big: () => [0, 4, 7, 12, 16, 19, 24].forEach((x, i) => tone(semi(x), i * .1, .5))
};

/* ---------- drawing ---------- */
const span = id => `<span>${icon(id)}</span>`;
// What you take in your hand has its picture at once. The browser throws an unpacked sheet away when it likes, and then unpacks all 32 icons again to show one of them. So the sheets of this place are kept unpacked here (fetchArt), and the one icon is drawn from there. Until they are in, the picture comes the ordinary way
const INK = {}, ink = el => { el.querySelectorAll('i.ic[data-u]').forEach(i => { const s = INK[i.dataset.u]; if (!s) return; const c = document.createElement('canvas'), n = +i.dataset.c, z = s.width / 8, w = i.closest('#msg') ? Math.min(z, Math.round(22 * devicePixelRatio)) : z, x = c.getContext('2d'); c.className = 'ic'; c.width = c.height = w; x.imageSmoothingQuality = 'high'; x.drawImage(s, n % 8 * z, (n >> 3) * z, z, z, 0, 0, w, w); i.replaceWith(c); }); return el; };
// something out of the ground that still has something to say, or that the bench has not settled
const puzzle = x => { const b = yard(S) && S.got.Museum && BENCH[x] && S.bench[x] !== 1; return stirs(S, x) ? 'Something on this shelf goes with it.' + (b ? ' You could try the bench out the back too.' : '') : b ? 'Nobody knows what it was for. Try the bench out the back.' : readable(S, x) ? "There's a page about it in the manual." : ''; };
const tiles = {}, rule = document.createElement('p'); rule.className = 'rule'; rule.textContent = 'Nothing new to make with these, but they still sell.';
function tile(id, n = 0) { // n: the second of two that are alike has a tile of its own
  if (tiles[id + (n || '')]) return tiles[id + (n || '')];
  const b = document.createElement('button'); b.className = 't' + ((innerWidth < 340 ? /\S{9}/ : /\S{11}/).test(id) ? ' long' : '') + (/\S \S+ \S|.{14}/.test(id) ? ' high' : ''); b.dataset.id = id; if (n) b.dataset.n = n;
  b.innerHTML = (n ? `<span>${bulb('city')}</span>` : span(id)) + `<span>${id}</span>`; return tiles[id + (n || '')] = b;
}
// Movement. Everything that moves by itself goes through here, and nothing does for whoever has asked for that
const EASE = 'cubic-bezier(.2,.8,.25,1)', POP = [{ transform: 'scale(.2) rotate(-14deg)' }, { transform: 'scale(1.14) rotate(4deg)', offset: .6 }, { transform: 'none' }], SHAKE = [0, -5, 5, -3, 0].map(x => ({ transform: `translateX(${x}px)` })), move = (el, how, ms, easing = EASE, more) => calm || !el ? null : el.animate(how, { duration: ms, easing, ...more });
// Where the tiles stand is worked out from the first of them. Asking for each of two hundred was what made a discovery stutter
let GRID = null; addEventListener('resize', () => { GRID = null; });
const plan = () => { if (GRID) return GRID; const g = $('grid'), t = g.querySelector('.t'); if (!t || !t.offsetHeight) return null; const c = getComputedStyle(g), gap = parseFloat(c.columnGap) || 0; return GRID = { cols: c.gridTemplateColumns.split(' ').length, h: t.offsetWidth + gap, v: t.offsetHeight + gap, line: 32 + gap, tall: $('shelf').clientHeight }; };
const spot = (n, r) => { const a = r < 0 || n < r, k = a ? n : n - r - 1; return n === r ? [0, Math.ceil(r / GRID.cols) * GRID.v] : [k % GRID.cols * GRID.h, Math.floor(k / GRID.cols) * GRID.v + (a ? 0 : Math.ceil(r / GRID.cols) * GRID.v + GRID.line)]; }; // r: where the line is
// What lies under the line is only worked out when nobody is about to tap (sift). In between the shelf stands still: a thing that jumps would give the answer away, and lie under the wrong thumb.
// mid: a mix is on its way and the tray has not said what came of it
let below = null, mid = 0, stale = 0, shown = null; const sift = () => { below = null; stale = 0; };
const spent = i => !((left(S, i.id)[1] || puzzle(i.id)) && !(seen && seen.has(i.id))) && i.at === S.place && !(i.fam === 'lost' && LOST[i.id][2]);
function drawShelf(fresh) {
  if (fam && !shelf(S).some(i => fam[0] === '@' ? (S.good[fam.slice(1)] || {})[i.id] : i.fam === fam)) { fam = null; famByClue = false; drawFams(); } // the last one in there has gone home
  if (!below) { below = new Set(shelf(S).filter(spent).map(i => i.id)); rule.textContent = kept ? `Already tried with ${kept}, or nothing new in them.` : 'Nothing new to make with these, but they still sell.'; }
  const g = $('grid'), at = fresh && !calm && shown === fam && plan() ? new Map([...g.children].map((b, n) => [b, n])) : null, was = at && (at.has(rule) ? at.get(rule) : -1), y = at && $('shelf').scrollTop, own = shelf(S).filter(i => !(pending && pending.includes(i.id)) && (!fam || (fam[0] === '@' ? (S.good[fam.slice(1)] || {})[i.id] : i.fam === fam))).sort((a, b) => FAMS.indexOf(a.fam) - FAMS.indexOf(b.fam) || a.i - b.i);
  // things with something left to give come first, the finished ones wait below a line, still for sale
  const on = [], off = []; own.forEach(i => (below.has(i.id) ? off : on).push(i)); if (HELPER.rings(S)) on.sort((a, b) => (b.id === 'Flat black stone') - (a.id === 'Flat black stone')); const all = off.length && on.length ? [...on, null, ...off] : off.length ? off : on; shown = fam;
  HELPER.shelf(S).map((id, n) => ({ ...BY[id], two: n })).reverse().forEach(t => (!fam || fam === t.fam) && all.unshift(t)); // these two stand first, whatever else is there
  all.forEach((it, n) => {
    if (!it) { if (g.children[n] !== rule) g.insertBefore(rule, g.children[n] || null); return; }
    const b = tile(it.id, it.two), c = S.clue[it.id], no = c && S.hint[it.id] !== it.id && wrong(S, it.id), mark = c ? c + (no || '') : '';
    if (g.children[n] !== b) g.insertBefore(b, g.children[n] || null);
    if (it.two !== undefined) { b.classList.toggle('on', sel === it.id && twin === it.two); b.classList.add('pair', 'may'); b.classList.toggle('asks', !!HELPER.ask(S)); return; }
    b.classList.toggle('on', sel === it.id); b.classList.toggle('lit', lit.includes(it.id)); b.classList.toggle('rings', it.id === 'Flat black stone' && HELPER.rings(S));
    b.classList.toggle('was', !!sel && (!!S.tried[key(sel, it.id)] || !!S.mixes[key(sel, it.id)]));
    if (!mid) b.classList.toggle('done', it.fam !== 'lost' && it.at === S.place && !left(S, it.id)[1] && !puzzle(it.id));
    b.classList.toggle('far', it.at !== S.place && !INVENT.includes(it.id)); b.classList.toggle('off', asleep(S, it.id)); b.classList.toggle('itch', S.place === 'night' && itches(S, it.id));
    b.classList.toggle('fresh', !!S.fresh[it.id]);
    b.classList.toggle('may', !lit.length && !!sel && could(S, sel, it.id));
    if ((b._c || '') !== mark && !mid) { b._c = mark; b.querySelector('.clue')?.remove(); if (c) b.insertAdjacentHTML('beforeend', `<span class="clue${no ? ' no' : ''}">${famIcon(c)}</span>`); }
    if (fresh === it.id) move(b, POP, 400, 'cubic-bezier(.2,.9,.3,1)');
  });
  while (g.children.length > all.length) g.lastChild.remove();
  if (at) { const r = all.indexOf(null); [...g.children].forEach((b, n) => { const o = at.get(b); if (o === undefined || o === n && was === r) return; const p = spot(o, was), q = spot(n, r); if ((p[0] !== q[0] || p[1] !== q[1]) && q[1] + 2 * GRID.v > y && q[1] < y + GRID.tall + GRID.v) move(b, [{ transform: `translate(${p[0] - q[0]}px,${p[1] - q[1]}px)` }, { transform: 'none' }], 260); }); } // the others move up for the new one
  $('floor').hidden = !!fam; foldKnob();
}
// the shelf shows one family, what has worked before (@ and what it was for), or everything. clue: it was the clue that led there
function look(f, clue) { fam = f; famByClue = !!clue; sift(); drawFams(); drawShelf(); }
let famKey;
repOf = f => S && (S.rep[f] || shelf(S).find(i => i.fam === f)?.id);
function drawFams() {
  reps(S);
  const have = FAMS.filter(f => shelf(S).some(i => i.fam === f && !(pending && pending.includes(i.id)))), k = have.join();
  if (k !== famKey) { famKey = k; $('fams').innerHTML = `<button data-f="">All</button>` + have.map(f => `<button data-f="${f}" aria-label="${FAM[f][0]}"><span>${famIcon(f)}</span></button>`).join(''); }
  for (const b of $('fams').children) b.classList.toggle('on', (b.dataset.f || null) === fam);
}
function drawVisitor(i, come) {
  const v = S.vis[i], el = $('folk').children[i], mood = v.left <= 2 ? -1 : 0;
  el.className = 'v' + (come ? ' come' : '') + (v.any || v.want ? ' special' : ''); el.dataset.p = v.p + v.tag;
  el.innerHTML = `<div class="say">${v.back ? `<span class="back">${icon(v.back)}</span>` : ''}${v.text}</div><div class="face">${head(v.p, mood)}</div>`;
  el.setAttribute('aria-label', titled(v.p).name + ': ' + v.text); snug(el); drawPips(i); unread(i);
}
// what they say gets smaller letters when there is no room for it over the head it belongs to
function snug(el, room) { // room: how high it may be, when that is known
  const s = el.querySelector('.say'), out = () => room ? s.offsetHeight > room : s.offsetTop < 0; s.classList.remove('much', 'most'); s.style.fontSize = ''; for (const c of ['much', 'most']) if (out()) s.classList.add(c); for (let z = 11; z > 9 && out(); z -= .5) s.style.fontSize = z + 'px';
}
function drawEvent() {
  const e = S.ev && here(S).EVENTS[S.ev.i]; $('stall').classList.toggle('ev', !!e);
  if (e) $('sign').innerHTML = `<b>${e[0]}</b> Double for ${TAGNAME[e[1]]}`;
}
function drawPips(i) {
  const v = S.vis[i], p = $('sill').children[i];
  p.classList.toggle('low', v.left <= 2);
  [...p.querySelectorAll('i')].forEach((d, n) => d.classList.toggle('x', n >= v.left));
}
// 1: everything is written down but the one who is still down there. 2: everything there is in this place
const full = S => { const l = ITEMS.filter(i => i.at === S.place && (!i.own || i.own !== 'last' && yardOpen()) && !S.got[i.id]); return !l.length ? 2 : home(S) && !S.end && l.every(i => i.id === 'Sundry') ? 1 : 0; }, turned = S => S.seen['full ' + S.place] || 0;
// somebody has something new to show in the village, or something new has been built there
const built = S => home(S) ? GROWN.filter(q => q.when(S)) : [], sight = S => { const p = PEOPLE.find(p => p.id === S.seen.look), l = built(S); return p && (p.at === S.place || p.at === '*') ? '@' + p.id : l.length > (S.seen.grown || 0) ? '#' + (l.filter(q => !S.seen['up ' + q.id]).pop() || l[0]).id : ''; };
function dots() { // which of the buttons at the bottom has something new behind it
  G.on.dots?.(); const dot = (b, on) => b.classList.toggle('dot', !!on), c = nextCrate(S), t = nextTow(S), up = HELPER.nextUp(S); // up: the one next thing in the last hours
  dot($('nBoat'), c && S.coins >= costOf(S, c) && !crateWaits(S, c) || t && !t[3] && S.coins >= t[1] || BOATS.captain(S).coat || up && up.dot && ['boat', 'crate', 'shelf'].includes(up.id)); dot($('nBook'), Object.keys(S.deeds).length > S.seen.deeds || full(S) > turned(S));
  if (hasWord(S)) $('nBoat').classList.add('dot');
  dot($('nPlace'), sight(S)); dot(document.querySelector('nav [data-open=more]'), unsaved && !cloud);
}
function drawPurse() {
  dots();
  if (shownCoins === S.coins && $('purse').firstChild) return;
  const from = shownCoins < 0 ? S.coins : shownCoins, to = S.coins, t0 = performance.now(); shownCoins = to;
  const p = $('purse'); if (!p.firstChild) p.innerHTML = COIN + '<span></span>';
  const step = t => { if (shownCoins !== to) return; const q = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / 420)); p.lastChild.textContent = Math.round(from + (to - from) * q); if (q < 1) requestAnimationFrame(step); };
  step(from === to ? t0 + 999 : t0); if (to > from) move(p, [{ transform: 'none' }, { transform: 'scale(1.1)', offset: .4 }, { transform: 'none' }], 320);
}
let told = '';
function msg(h, p, tip) {
  const m = $('msg'), q = G.on.still?.(p, tip) || ''; m.innerHTML = (h ? `<h2>${h}</h2>` : '') + (p ? `<p>${p}</p>` : '') + (tip || '') + q; ink(m); // q: what somebody has asked and is still waiting to hear
  m.className = ''; const room = $('tray').clientHeight - 14; if (m.offsetHeight > room) { m.classList.add('tight'); const tall = () => m.offsetHeight > room, c = m.classList; if (tall() && m.querySelector('[data-told]')) { c.add('tiny'); if (tall()) c.remove('tiny'); } if (tall()) c.add(m.querySelector('[data-clue]') ? 'bare' : m.querySelector('[data-says]') ? 'spoken' : 'terse'); if (tall()) c.add('tiny'); if (tall()) c.add('wee'); if (tall() && m.querySelector('.aha')) c.add('named'); } // what is long gets smaller letters. A clue goes before everything else, and otherwise what is said goes before what is counted. What somebody says while they hand it over goes before what is written about the thing, which is in the book as well
  if (told !== (told = (h || '') + (p || '')) || tip) move(m, [{ opacity: .15, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 220);
}
// a thing that goes with itself says so; a first letter would send people looking for something they do not have
const tipFor = ([x, f, y], short) => {
  const h = S.hint[x], w = short ? 'Wants' : x + ' wants', no = wrong(S, x), out = [...new Set([no, y])].filter(o => o && !fits(S, x, o) && (!h || o[0] === h[0])), used = out.filter(o => S.mixes[key(x, o)]), dud = out.filter(o => !S.mixes[key(x, o)]);
  if (h === x) return `<button class="tip" data-clue="${x}"><span>${icon(x)}</span>${w} another one just like it</button>`;
  return `<button class="tip" data-clue="${x}"><span class="${no ? 'no' : ''}">${famIcon(f)}</span><em>${w} something ${FAM[f][1]}${h ? `, starting with ${h[0]}` : ''}.${used.length ? ` You've already used ${used.join(' and ')}.` : ''}${dud.length ? ` ${dud.join(' and ')} won't do.` : ''}</em></button>`;
};
function wells(a, b, g) { [a, b].forEach((x, n) => { const w = $('w' + n); w.innerHTML = x ? span(x) : ''; ink(w); w.classList.toggle('on', !!x && !g); }); ghost = g ? [a, b] : null; $('wells').classList.toggle('ghost', !!g); hand(); }
/* ---------- less scrolling ----------
   Keep: the thing in the tray stays there, and every tap on the shelf tries another one with it.
   ghost: what was just mixed for nothing stays visible for as long as the tray is empty, and can be picked up again there.
   Fold: the shop goes away and the shelf gets the screen. The customers look in at the top and can still be served. */
let kept = null, seen = null, ghost = null; const FOLD = SAVE + '-fold', wide = matchMedia('(min-width:600px),(orientation:landscape) and (min-width:560px)'); let chosen = read(FOLD), folded = +chosen || 0; // wide: in two columns there is nothing to fold away, see wide.css
const tucked = () => folded && !wide.matches, cramped = () => { if (chosen === null && !folded && innerHeight < 600 && shelf(S).length >= 24) folded = 1; }; // a long shelf on a short screen starts folded, until somebody has touched the arrow
function hand() { // the small button under what you are holding
  G.on.hand?.(sel);
  if (kept && kept !== sel) { kept = seen = null; if (mid) stale = 1; else { sift(); drawShelf(); } } const k = $('keep'), can = sel && !S.dim && BY[sel].at === S.place && BY[sel].fam !== 'lost' && BY[sel].own !== 'last' && (left(S, sel)[1] || stirs(S, sel));
  k.hidden = !can; k.textContent = kept ? 'Kept' : 'Keep'; k.setAttribute('aria-pressed', !!kept); $('wells').classList.toggle('kept', !!kept);
}
function keep() {
  if (!sel) return; sift(); snd.pick(BY[sel].fam);
  if (kept) { kept = seen = null; msg(sel, "It's only in for the next mix now."); }
  else { kept = sel; seen = new Set(shelf(S).filter(i => S.tried[key(sel, i.id)] || S.mixes[key(sel, i.id)]).map(i => i.id)); msg(sel, 'This one stays in the tray while you try the others with it.'); $('shelf').scrollTop = 0; }
  hand(); drawShelf();
}
const heard = new Set(); // requests that have been read, so that the folded shop can show who has a new one
function fold(on) {
  GRID = null; folded = on ? 1 : 0; put(FOLD, chosen = '' + folded); app.classList.toggle('fold', !!folded); if (!on && !wide.matches) { const c = getComputedStyle($('stall')), f = $('folk').firstElementChild.lastElementChild, px = k => parseFloat(c.getPropertyValue(k)), room = px('--open') - px('--from') - 26 - f.offsetHeight - 5; for (const el of $('folk').children) snug(el, room); } // the letters are measured for the room there will be when it has opened
  foldKnob(); [0, 1, 2].forEach(unread);
}
wide.addEventListener('change', () => [0, 1, 2].forEach(unread));
const unread = i => { const v = S.vis[i], el = $('folk').children[i]; if (!v || !el) return; if (!tucked()) heard.add(v.p + v.text); el.classList.toggle('unread', !!tucked() && !heard.has(v.p + v.text)); };
const unfold = () => { if (folded) fold(0); chosen = null; bin(FOLD); }; // for a shop that has only just begun
function foldKnob() {
  const n = shelf(S).length, k = $('fold'); k.hidden = n < 16 && !folded; k.setAttribute('aria-pressed', !!folded); k.setAttribute('aria-label', folded ? 'Show the whole shop' : 'Show more of the shelf');
}
function showOut(id) { const o = $('out'); o.hidden = !id; o.classList.remove('late'); if (id) { o.innerHTML = span(id); ink(o); } }
// two things that go together meet in the middle, and what comes of it stands there
const meet = () => { const a = $('w0'), b = $('w1'), d = (b.offsetLeft - a.offsetLeft) / 2; $('out').classList.add('late'); [[a, d], [b, -d]].forEach(([w, x]) => move(w.firstElementChild, [{ transform: 'none' }, { transform: `translateX(${x}px) scale(.72)` }], 130, 'cubic-bezier(.5,0,.9,.5)', { fill: 'forwards' })); };
const PROBLEMS = 'Your customers have problems, so pick something up and tap whoever should get it.';
function idle() {
  if (G.on.idle?.()) return;
  if (S.sales === 0 && count(S) > 4 && S.tow.length < 2) return msg('', PROBLEMS);
  if (count(S) === 4) return msg(home(S) ? 'Your shop' : here(S).name, home(S) ? "You've got four things on the shelf. Tap two to mix them." : here(S).HELLO);
  if (S.sales >= 20) { // whoever has been here a while knows how it is done, and would rather hear what is waiting
    const c = nextCrate(S), t = S.trip; if (t && t.left <= 0) return msg('', `${PEOPLE.find(p => p.id === t.who).name} is home again, waiting in the doorway out the back.`);
    if (ready(S)) return msg('', "There's one voice left in the cellar.");
    if (lostHere(S).some(x => S.got[x] && LOST[x][2] && !S.back[x])) return msg('', "There's something on your shelf that somebody has been missing.");
    if (c && S.coins >= costOf(S, c) && !crateWaits(S, c)) return msg('', "There's something on the boat you can afford now.");
    if (home(S) && S.low.open && !S.end && S.low.ask.length) return msg('', 'You can hear them talking under the floor.');
    if (doorNews(S)) return msg('', S.seen['door' + S.place] ? `There's something new over at ${here(S).ACROSS.sign}. You'll find it at the bottom of the shelf.` : "There's a place across from yours that you've never been over to, right at the bottom of the shelf.");
  }
  if (!openMixes(S).length && !openOnes(S).length && here(S).CRATES.every(([x]) => S.got[x])) return msg('', "There are still people with problems even if there's nothing left to mix.");
  if (!openMixes(S).length) return msg('', openOnes(S).length ? here(S).ALONE.nudge : crateWaits(S, nextCrate(S)) && bookIn(S) ? `You've mixed all you can from this shelf, but there's a page in the ${bookIn(S)} you haven't finished.` : "You've mixed all you can from this shelf. Have a look at the crates on the boat.");
  if (yard(S) && !S.seen.door) return msg('', "There's a door behind the shop that you've never had a reason to open. It's the dark sign beside the shelves.");
  msg('', S.sales < 20 ? 'Tap two things to mix them, or one thing and then a customer.' : "It's quiet in the shop, for a change.");
}
function draw() {
  mid = 0; tale = null; sift(); LOOK.nob = S.nob; LOOK.body = S.body; LOOK.end = S.end; dress(S.place); G.on.draw?.();
  app.classList.toggle('held', !!sel); app.classList.toggle('fold', !!folded); hand(); drawFams(); drawShelf(); drawEvent(); [0, 1, 2].forEach(i => { clearTimeout(hold[i]); busy[i] = 0; drawVisitor(i); }); drawPurse();
  wells(sel); showOut(result); if (!sel && !result) idle();
}

/* ---------- motion ---------- */
function fly(from, to, html, size, ms, then) {
  if (calm || !from || !to) return then && then();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), e = document.createElement('div');
  e.className = 'fly'; e.style.width = e.style.height = size + 'px'; e.innerHTML = html; document.body.append(e); ink(e);
  const x = r => `${r.left + r.width / 2 - size / 2}px 0`, y = r => ({ transform: `translateY(${r.top + r.height / 2 - size / 2}px)` });
  e.animate({ translate: [x(a), x(b)] }, { duration: ms, easing: 'cubic-bezier(.35,.2,.45,1)', fill: 'forwards' }); // sideways and upwards at a different pace, which makes a throw of it
  const an = e.animate([y(a), y(b)], { duration: ms, easing: 'cubic-bezier(.2,.75,.35,1)', fill: 'forwards' });
  an.onfinish = an.oncancel = () => { e.remove(); then && then(); };
}
const where = el => { const r = el.getBoundingClientRect(); return { getBoundingClientRect: () => r }; }; // where something was, for when it is gone
// where a thing lives: its place on the shelf when that can be seen, otherwise the button of its family
function homeOf(id) {
  const t = tiles[id], s = $('shelf').getBoundingClientRect(), r = t && t.isConnected && t.getBoundingClientRect(); if (r && r.top > s.top - 30 && r.bottom < s.bottom + 30) return t.firstChild;
  const f = $('fams'), b = f.querySelector(`[data-f="${BY[id].fam}"]`) || f.firstChild, q = b.getBoundingClientRect(), w = f.getBoundingClientRect(), x = Math.min(w.right - q.width, Math.max(w.left, q.left)); return { button: b, getBoundingClientRect: () => ({ left: x, top: q.top, width: q.width, height: q.height }) };
}
// what lies finished in the tray goes home when you go on. A discovery is seen going there, so that you know where it is
function shelve() {
  if (born && born === result) { const to = homeOf(born); fly($('out'), to, icon(born), 44, 220, () => to.button && !calm && to.button.animate([{ transform: 'none' }, { transform: 'scale(1.13)' }, { transform: 'none' }], 300)); }
  born = result = gift = null; showOut(null);
}
function sparks(id, n) {
  if (calm) return; const it = BY[id];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = i / n * 6.28, d = 48 + Math.random() * 34; s.className = 'spark';
    s.style.cssText = `left:${66 + 6}px;top:52px;background:${[it.a, it.b, '#ffc928', '#1e4aa8'][i % 4]}`; $('tray').append(s);
    s.animate([{ transform: 'translate(0,0) scale(1.2)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(200deg) scale(.4)`, opacity: 0 }], { duration: 460 + Math.random() * 200, delay: 90, fill: 'backwards', easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => s.remove();
  }
}

/* ---------- the big moment: a crate, a new family, the end of a story ---------- */
let after = null, shut = 0; const line = []; // shut: until then a tap was meant for the shop, and closes nothing. line: the next ones, when two come at once
function reveal(o) {
  if ($('reveal').className) return line.push(o);
  const pic = o.face ? head(o.face, 1) : icon(o.id); after = o.then || null; shut = performance.now() + (calm ? 400 : o.crate ? 1300 : 700);
  $('reveal').innerHTML = `<div class="rays"></div>${o.crate ? `<div class="crate">${CRATE}</div>` : ''}<div class="pic">${pic}</div><p>${o.title}</p><h2>${o.name}</h2><p class="ln">${o.line}</p>${o.mem ? `<p class="mem">${o.mem}</p>` : ''}`;
  ink($('reveal')); $('reveal').className = o.crate ? 'on box' : 'on'; if (o.crate) { [0, .16, .32].forEach(t => tone(140, t, .09, 'square', .07)); setTimeout(() => snd.hit(4), 620); buzz([18, 140, 18, 140, 18, 180, 40]); } else if (!o.face) snd.hit(3);
}
const unveil = () => { $('reveal').className = ''; const f = after; after = null; f && f(); if (line.length) reveal(line.shift()); else won(); };
$('reveal').addEventListener('click', () => { const now = performance.now(); if (now < shut) shut = Math.max(shut, now + 300); else unveil(); }); // whoever is still tapping the shelf has to stop for a moment first

/* ---------- playing ---------- */
function describe(id, also) {
  const [now, all] = left(S, id), c = S.clue[id], P = here(S), tell = (h, p, tip) => msg(h, p, (tip || '') + dim('', also));
  if (G.on.tell?.(id, tell)) return;
  if (along(S, id)) return tell(id, `${lineOf(S, id)} It came along from ${PLACE[BY[id].at].from} and won't mix with anything here.`); if (asleep(S, id)) return tell(id, lineOf(S, id), c && now ? tipFor([id, c], 1) : now ? `<p class="dim">${now} new ${now === 1 ? 'mix' : 'mixes'} in it all the same.</p>` : '');
  if (BY[id].at !== S.place) return tell(id, `From ${PLACE[BY[id].at].from}. It won't mix with anything here, but nobody has seen one before.`);
  if (S.dim) return tell(id, 'Tap it again in the dark.');
  if (BY[id].fam === 'lost') return tell(id, lineOf(S, id) + (!LOST[id][2] ? '' : S.vis.some(v => v && v.p === LOST[id][2]) ? ' Somebody in here has been missing this.' : " Whoever's missing this will come in and ask for it."));
  if (id === 'Crystal ball') return tell(id, "It's cloudy until you ask it nicely.", '<button class="tip" data-ask>Ask it</button>');
  if (id === 'Mirror' && S.low.open) return tell(id, lineOf(S, id));
  const itch = itches(S, id) && !S.was[id] ? ` ${S.place === 'sea' && !S.seen.net && BOATS.lying(S).length ? P.ALONE.how : aloneWords(S, id).itch}` : '', n = itch && !openMixes(S).some(k => k.split('+').includes(id)) ? itch : now ? `${now} new ${now === 1 ? 'mix' : 'mixes'} in it right now.${itch}` : puzzle(id) || (all ? "Nothing new in it until there's more on the shelf." : "That's all you'll get out of it.");
  tell(id, n, c ? tipFor([id, c], 1) : '');
}
// a quick next tap must not swallow a discovery
const passed = () => lately && performance.now() - lately.t < 1600 ? `You made: ${lately.id}.` : ''; // the hand was quicker than the tray
let born = null, lately = null, tale = null; // born: the discovery that lies in the tray. lately: one that nobody has had time to read about. tale: what the captain said, for as long as it lies in the tray
function flush() { mid = 0; if (stale) sift(); drawPurse(); G.on.floor?.(); if (!pending) return; const p = pending; pending = null; lately = { id: p[0], t: performance.now() }; snd.hit(S.streak); sparks(p[0], 8); drawFams(); drawShelf(p[0]); }
const itchy = id => app.classList.toggle('itchy', S.place !== 'night' && BY[id].at === S.place && itches(S, id));
function grab(id, el) {
  flush(); const from = where(el), made = passed(); if (result === id) born = null; shelve(); deed = 0; tale = null;
  const t = el.closest?.('.t'); if (t) which = +t.dataset.n || 0; const k = lit.indexOf(id); lit = k < 0 ? [] : lit.filter((_, n) => n !== k);
  run++; sel = id; snd.pick(BY[id].fam); buzz(6); app.classList.add('held'); itchy(id);
  if (el === $('w0')) wells(id); else { wells(null); const r = run; fly(from, $('w0'), icon(id), 44, 130, () => { if (r === run) wells(id); }); }
  describe(id, made === `You made: ${id}.` ? '' : made); drawShelf(); if (lit.length) bring(lit[0]);
}
// The page about what there was to win comes when the hands are empty, and lies in the book afterwards
let due = 0; const won = () => { if (due && performance.now() > due && !open && G.free()) { due = 0; show('win'); } }, winning = () => { due = performance.now() + 2000; setTimeout(won, 2100); };
function drop() { setTimeout(won); run++; sel = tale = null; lit = []; app.classList.remove('held'); wells(); drawShelf(); }
function tap(id, el, at) { // at: where the finger let go of the first one
  if (G.on.take?.(id, el)) return; if (!sel) return grab(id, el);
  flush(); if (HELPER.pair(S, sel, id)) { const n = +el.closest?.('.t')?.dataset.n || 0; if (n !== which && G.on.last) return G.on.last(at || el, which); drop(); return idle(); } // the same one a second time puts it down, the other one is something else
  if (result) shelve(); lit = [];
  const a = sel, res = mix(S, a, id); if (save()) return; const r = ++run; mid = 1; tale = null; if (kept !== a || !(left(S, a)[1] || stirs(S, a))) { sel = null; app.classList.remove('held'); } snd.pick(BY[id].fam); buzz(6);
  if (res.type === 'new') { pending = [res.item]; if (res.won) winning(); }
  if (at && !calm) { wells(null); fly(at, $('w0'), icon(a), 60, 110, () => { if (r === run) wells(a); }); } else wells(a);
  const land = () => { if (r === run) { wells(a, id); setTimeout(() => finish(r, a, id, res), calm ? 0 : 90); } }; el === $('w1') ? land() : fly(el, $('w1'), icon(id), 44, 120, land);
  // patience always counts, even if the next tap comes before the animation is over
  if (res.type === 'miss') { [0, 1, 2].forEach(i => { if (S.vis[i].left > 0) { drawPips(i); if (S.vis[i].left === 2 && !busy[i]) drawVisitor(i); } }); res.gone.forEach(i => busy[i] === 1 || busy[i] === 3 ? (leave(S, i), save()) : walkOff(i)); }
  drawShelf();
}
function finish(r, a, b, res) {
  if (r !== run) return; mid = 0; if (stale) sift(); G.on.floor?.();
  const made = passed(), note = more(); lately = null;
  if (res.type === 'new') {
    const n = count(S), lost = !S.sales && S.tow.length < 2 && n > 5 && (n < 10 || n % 5 === 0); // lost: somebody who mixes and mixes, and has not seen that there are people
    pending = null; lately = { id: res.item, t: performance.now() - 1000 };
    if (famByClue) { fam = null; famByClue = false; sift(); }
    result = born = res.item; showOut(res.item); meet(); snd[res.won ? 'big' : 'hit'](res.streak); sparks(res.item, res.won ? 40 : 8 + 2 * Math.min(8, res.streak)); buzz(res.first || res.won ? [14, 40, 14] : res.streak > 3 ? 24 : 14);
    G.on.made?.(res.item); msg(res.item, lineOf(S, res.item), dim(`+${res.bonus}${res.streak > 1 ? `, ${res.streak} in a row` : ''}.`, lost ? PROBLEMS : res.first && firstOf(res.item), note) + aha(res.item)); if (lost && (n === 6 || n > 9) && $('msg').matches('.terse')) msg(res.item, PROBLEMS);
    drawFams(); drawShelf(res.item); drawPurse();
  } else if (res.type === 'other') { result = res.item; showOut(res.item); meet(); snd.coin(); buzz(10); msg(res.item, `${res.text || "That's another way to make it."} +1`, dim('', note)); drawPurse(); drawShelf(); }
  else if (res.type === 'known') { result = res.item; showOut(res.item); meet(); msg(res.item, lineOf(S, res.item), dim('', note)); drawPurse(); drawShelf(); }
  else if (res.type === 'wonder') { tone(392, 0, .5, 'sine', .1); tone(523, .16, .7, 'sine', .08); msg('', res.text, dim('', made, note)); drawPurse(); drawShelf(); setTimeout(() => { if (r === run) sel ? wells(sel) : wells(a, b, 1); }, 1400); }
  else if (res.type === 'lost') { snd.no(); msg('', res.text || "You'd better leave that alone, it belongs to somebody.", dim('', note)); drawPurse(); drawShelf(); setTimeout(() => { if (r === run) sel ? wells(sel) : wells(a, b, 1); }, 700); }
  else {
    snd.miss(); buzz([8, 50, 8]); move($('wells'), SHAKE, 340, 'linear');
    msg('', made || (res.type === 'again' ? 'You got nothing out of that last time either.' : res.text), res.clue ? tipFor(res.clue) + dim(note) : dim(res.stir ? `${res.stir[0]} is waiting for something ${FAM[res.stir[1]][1]}.` : "There's nothing new on this shelf for either of them.", note));
    drawPurse(); drawShelf(); setTimeout(() => { if (r === run) sel ? wells(sel) : wells(a, b, 1); }, 700);
  }
  G.on.after?.(); if (result && sel) setTimeout(() => { if (r === run) { shelve(); wells(sel); } }, 1500); // what is kept comes back when you have seen what it made
}
const aha = id => { const t = twin(S, id); return t ? `<p class="aha">${t}</p>` : ''; };
const firstOf = id => `New button above the shelf: ${FAM[BY[id].fam][0]}.`;
// What came out of one thing alone. from: the thing that went in
function gained(from, res) {
  flush(); if (save()) return; ++run; const [a, b] = res.items; sel = tale = null; app.classList.remove('held'); result = born = a; wells(); showOut(a); snd[res.won ? 'big' : 'hit'](res.streak); sparks(a, res.won ? 40 : 8 + 2 * Math.min(8, res.streak)); buzz(res.first ? [14, 40, 14] : 14); G.on.made?.(a);
  msg(b ? `${a} and ${small(b)}` : a, b ? lineOf(S, a) + ' ' + lineOf(S, b) : lineOf(S, a), dim(`${from} ${aloneWords(S, from).did}. +${res.bonus}.`, res.first && firstOf(res.items.find(x => ITEMS.filter(i => i.fam === BY[x].fam && S.got[i.id]).length === 1) || a), more()) + res.items.map(aha).join('')); drawFams(); drawShelf(a); drawPurse();
  if (res.won) winning();
}
function bubble(i, text, mood) {
  const el = $('folk').children[i]; el.classList.add('talk'); el.querySelector('.say').textContent = text; el.querySelector('.face').innerHTML = head(el._p, mood); snug(el);
}
function swap(i) {
  const el = $('folk').children[i]; clearTimeout(hold[i]); busy[i] = 3; el.classList.remove('talk', 'come'); el.classList.add('go');
  hold[i] = setTimeout(() => { busy[i] = 0; drawVisitor(i, true); drawEvent(); }, calm ? 0 : 280); // the sign goes with the one it was for
}
const going = (i, ms) => { busy[i] = 1; since[i] = performance.now(); clearTimeout(hold[i]); hold[i] = setTimeout(() => swap(i), ms); };
function goodbye(i) { const t = unsaid(S, here(S).SAY.bye); going(i, dwell(t)); bubble(i, t, -1); snd.bye(); buzz(30); }
function walkOff(i) { $('folk').children[i]._p = S.vis[i].p; leave(S, i); goodbye(i); save(); }
let asked = null; const titled = id => { const p = PEOPLE.find(q => q.id === id); return id === 'stranger' && S.nob ? { ...p, name: 'Nobody' } : p; }; // he has the same name everywhere once he has said it
function ask(i) {
  const v = S.vis[i], p = titled(v.p); if (v.want === '@nothing') return G.on.nothing(i); if (v.want === '@table') return G.on.cup?.(i);
  const fits = x => !v.also || BY[x].tags.includes(v.also), known = Object.keys(S.good[v.tag] || {}).filter(fits).length; snd.pick();
  if (tucked() && asked !== v.text) { asked = v.text; heard.add(v.p + v.text); unread(i); return msg(p.name, v.text); } asked = null; if (!v.miss && !v.nisse && !v.odd && !v.nob && !v.want && G.on.mind?.(i)) return; // the bubbles are folded away, so the first tap reads it out
  if (v.nisse) return msg(p.name, 'He keeps looking from his bowl to you and back again.');
  if (v.odd) return msg(p.name, here(S).RARE.wait);
  if (v.nob) return msg('Nobody', "He's very good at waiting. What he wants stands next to the word nobody in your book.");
  if (v.miss) { look('lost', 1); $('shelf').scrollTop = 0; return msg(p.name, `You've got ${say('the {x}', v.any[0])}, from down in the cellar. Tap it, and then ${p.name}.`, '<button class="tip" data-all>Show the whole shelf</button>'); }
  if (v.want) return msg(p.name, "There's one right answer. Pick it up and give it to him.");
  if (v.job) return msg(p.name, v.no && jobOf(S, v)[2] || 'There are a few things that would do. You may have one already.');
  if (v.any) return msg(p.name, 'Only the one right thing will do when it matters this much.', dim('', about(S, v)));
  if (!S.sales) return msg(p.name, `Pick something up from the shelf, and then tap ${p.name}.`);
  if (v.also) return msg(p.name, `Two things at once, ${TAGNAME[v.tag]} and ${TAGNAME[v.also]}, so it pays double.`);
  if (!known) return msg(p.name, `${about(S, v)} New things pay double.`);
  look('@' + v.tag, 1); $('shelf').scrollTop = 0;
  msg(p.name, 'These have worked before. Something new pays double.', '<button class="tip" data-all>Show the whole shelf</button>');
}
function give(i, at) { // at: where the finger let go of it
  if (busy[i] === 3 || busy[i] === 1 && performance.now() - since[i] < 700) return; // the second half of a double tap is not meant for the next one
  if (busy[i] === 1) return swap(i); // whoever is on the way out can be hurried
  if (busy[i]) { clearTimeout(hold[i]); busy[i] = 0; drawVisitor(i); } // and after a no they listen again at once
  flush();
  if (gift && result === gift && !sel) shelve(); // what the one on the cord has made was not meant for anybody
  const id = result || sel, el = $('folk').children[i];
  if (!id) return ask(i);
  const from = at || where(result ? $('out') : $('w0')), who = S.vis[i].p, name = titled(who).name, face = el.querySelector('.face'); el._p = who;
  const res = offer(S, i, id); if (save()) return; const note = more(); born = result = null; showOut(null);
  if (res.type === 'no') { // what they did not want is put back, so that the next thing you pick up is a new try and not a mix
    drop(); const n = since[i] = performance.now(), r = run; drawPips(i); busy[i] = 2; if (res.gone) { busy[i] = 1; leave(S, i); save(); }
    return fly(from, face, icon(id), 44, 170, () => {
      if (since[i] !== n || !busy[i]) return; snd.no(); move(face, SHAKE, 340, 'linear'); if (r === run) { msg(name, res.text, dim('', res.about, note)); if (res.about && $('msg').matches('.terse')) msg(name, res.about); } // the joke stands over the customer as well
      fly(face, homeOf(id), icon(id), 44, 200); if (res.gone) return goodbye(i);
      buzz([12, 40, 12]); bubble(i, res.text, -1); hold[i] = setTimeout(() => { busy[i] = 0; drawVisitor(i); }, dwell(res.text));
    });
  }
  let side = ''; going(i, res.why === 'back' || res.why === 'nobody' || res.end ? 1700 : 230 + dwell(res.text)); if (famByClue) look(null); drop();
  fly(from, face, icon(id), 44, 230, () => {
    bubble(i, res.text, res.why === 'hate' ? -1 : 1); snd.coin(); buzz(10);
    for (let n = 0; n < Math.min(6, 2 + res.c / 12); n++) setTimeout(() => fly(face, $('purse'), COIN, 20, 420), n * 55);
    setTimeout(() => { drawPurse(); G.on.floor?.(); }, 380);
  });
  if (res.why === 'back') { msg('Given back', S.folk[who].news, dim('', note)); setTimeout(() => reveal({ face: who, title: res.item, name, line: res.text, mem: res.mem }), 1500); }
  else if (res.why === 'nobody') { msg('Nobody', res.line, dim('', note)); setTimeout(() => G.on.nobody(res), 1300); }
  else if (res.leaf) msg(name, here(S).HANDED, dim('', note));
  else if (res.why !== 'errand' && (side = HELPER.side(S, who))) { save(); msg(name, side, dim('', note)); }
  else if (res.why !== 'errand' && aside(S, who)) { const a = aside(S, who); S.seen[a[0]] = 1; save(); msg(a[3], a[4], dim('', note)); }
  else msg('Sold for ' + res.c, tucked() && S.sales > 1 ? res.text : S.sales === 1 ? 'Things sell best the first time, before word gets around about what they do.' : S.folk[who].news, dim('', note));
  if (res.end) { snd.big(); setTimeout(() => reveal({ face: who, title: 'The end of the story', name, line: res.line }), 1500); } else G.on.after?.();
}
/* ---------- what the one on the cord does with the shelf. The words, and all the rest of it, are in cord.js ---------- */
let gift = null, lit = [], which = 0; // lit: what it has pointed at. gift: what it has made, for as long as that lies in the tray. twin: which of two that are alike is in the hand
function bring(id) { // up to where it can be reached
  if (fam && BY[id].fam !== fam) look(null); const t = tiles[id], s = $('shelf'); if (!t || !t.isConnected) return; const a = t.getBoundingClientRect(), b = s.getBoundingClientRect(); if (a.top < b.top + 6 || a.bottom > b.bottom - 6) s.scrollTo({ top: s.scrollTop + a.top - b.top - (b.height - a.height) / 2, behavior: calm ? 'auto' : 'smooth' });
}
const point = l => { lit = [...l]; if (l.length && fam && l.some(x => BY[x].fam !== fam)) look(null); else drawShelf(); if (l.length) bring(l[l.length > 1 && l[0] === sel ? 1 : 0]); };
// both of them are laid in the tray, and one tap puts them together. In the same way as when the captain has said something
function laid(l) { flush(); shelve(); const had = sel === l[0]; sel = null; run++; lit = []; app.classList.remove('held'); const [a, b] = l, r = run; tale = l; wells(had ? a : null); drawShelf(); if (!had) fly(homeOf(a), $('w0'), icon(a), 44, 200, () => { if (r === run) wells(a, b && calm ? b : null); }); if (b) fly(homeOf(b), $('w1'), icon(b), 44, 260, () => { if (r === run) wells(a, b); }); }
// it has made something: both of them go up to it, and the new thing lies in the tray
function made(res, text, quick) { flush(); shelve(); sel = tale = null; lit = []; const r = ++run; app.classList.remove('held'); wells(...res.pair); drawFams(); drawShelf(res.item); setTimeout(() => { if (r !== run) return; result = gift = res.item; showOut(res.item); }, quick || calm ? 0 : 340); if (text !== undefined) msg(res.item, lineOf(S, res.item), dim('', text).replace('data-told', 'data-told data-says') + (typeof quick === 'string' ? quick : '')); drawPurse(); }
// and it has served whoever could be served
function helped(to) {
  drop(); shelve(); to.forEach(({ i, p, id }, n) => setTimeout(() => { const el = $('folk').children[i], face = el.querySelector('.face'); if (busy[i] === 3) return; el._p = p; going(i, 1500); fly(homeOf(id), face, icon(id), 44, 260, () => { face.innerHTML = head(p, 1); el.classList.add('sent'); setTimeout(() => el.classList.remove('sent'), 1500); snd.coin(); for (let k = 0; k < 3; k++) setTimeout(() => fly(face, $('purse'), COIN, 20, 420), k * 55); }); }, n * 160)); setTimeout(drawPurse, 700); drawShelf();
}
// Another shop stands here now: the one under this one, or the one on top of it
function turn(s) {
  S = s; for (const x in tiles) delete tiles[x]; $('grid').textContent = ''; [0, 1, 2].forEach(i => { clearTimeout(hold[i]); busy[i] = 0; }); G.reset(); $('nMud').classList.remove('known'); app.classList.remove('held'); if (shelf(S).length < 16) unfold(); draw(); $('shelf').scrollTop = 0;
}

/* ---------- the pull-up pages ---------- */
const bookIn = S => home(S) || !onBench(S).some(x => knows(S, x)) ? '' : here(S).QUARTERS ? 'manual' : here(S).CHART ? 'notebook' : 'book'; // what the page is in that can be done and has not been
const passage = () => S.cards >= POSTCARDS.length ? S.seen.steer ? "<p>He's been everywhere with you.</p>" : `<p>He's been everywhere with you, and he asks if you'd like to steer for once.</p><p class="sheetrow"><button class="btn" data-steer>Take the wheel</button></p>` : `<div class="row"><span>${icon('Ship')}</span><div><b>One passage, anywhere</b><small>${S.end ? 'He looks at your boots and says any time you like.' : "He looks at your hands when he says he can't take you."}</small></div><button class="btn" data-passage ${!S.end || S.coins < PASSAGE ? 'disabled' : ''}>${COIN}${PASSAGE}</button></div>`;
const pages = {
  boat(sent) { // sent: what has just gone home in a sack
    const bag = sack(S); const off = afar(S); if (hasWord(S)) { if (ropeway(S)) S.seen.way = ropeway(S); if (off) S.seen['afar ' + off.id] = 1; save(); dots(); }
    const o = openMixes(S).length, rc = rumourCost(S), ones = openOnes(S).length, CR = here(S).CRATES, next = nextCrate(S), had = CR.filter(([x]) => S.got[x]), tow = nextTow(S), far = S.tow.filter(x => x !== S.place), sea = BOATS.captain(S), told = S.told && unmade(S, S.told) && S.told.split('+'), end = READY[READY.length - 1], later = !tow && !READY.all && READY.length < 4 && S.tow.includes(end) && (S.place === end ? count(S) : Object.keys((S.at[end] || {}).got || {}).length) >= 90, up = HELPER.nextUp(S); // later: the next place is not painted yet, but he knows of it
    return ['The boat', `<div class="cap"><span>${skipper()}</span><p>${HELPER.have(S) || next && sea.cap || (next ? "The captain sells sealed crates. You'll see what's in one when you've paid for it." : "He's only here for the company now that the hold is empty.")}</p></div>${(sea.lines || []).map(l => `<p>${l}</p>`).join('')}` + (G.on.crate?.(S) || '') + (sea.coat ? `<p>${sea.coat[0]}</p><p class="sheetrow"><button class="btn red" data-coat>${sea.coat[1]}</button></p>` : '') +
      (next ? `<div class="row"><span>${CRATE}</span><div><b>Sealed crate</b><small>${crateSays(S, next)}</small></div><button class="btn" data-buy="${next[0]}" ${S.coins < costOf(S, next) || crateWaits(S, next) ? 'disabled' : ''}>${COIN}${costOf(S, next)}</button></div>` : home(S) ? passage() : '') +
      (tow || far.length ? '<h3>The rope</h3><p>He can tow the whole shop, with you inside it keeping dry.</p>' : '') + far.map(x => `<div class="row"><span>${placeIcon(x)}</span><div><b>${PLACE[x].name}</b><small>${PLACE[x].road}</small></div><button class="btn${up && up.dot && (up.at === x || up.what === 'pack' && up.at === S.place && x === 'night') ? ' dot' : ''}" data-pack="${x}">Go there</button></div>`).join('') +
      (tow ? `<div class="row"><span>${CRATE_ROPE()}</span><div><b>Somewhere else</b><small>${tow[2]}</small></div><button class="btn" data-tow ${S.coins < tow[1] || tow[3] ? 'disabled' : ''}>${COIN}${tow[1]}</button></div>` : '') +
      (!tow && off ? `<div class="row"><span>${CRATE_ROPE()}</span><div><b>Somewhere else</b><small>${off.TOW.afar}</small></div></div>` : '') +
      (ahead(S).length && ropeway(S) ? `<h3>From the boat</h3><p>${wayLine(S, ropeway(S))}</p>` : '') +
      (sent || bag ? `<div class="row"><span>${skipper()}</span><div><b>${SACK.name}</b><small>${(sent ? SACK.sent : bag.full ? SACK.full : SACK.text).replace('{n}', sent || bag.c)}</small></div>${sent || bag.full ? '' : `<button class="btn" data-sack>${COIN}${bag.c * 3}</button>`}</div>` : '') +
      (later ? `<div class="row"><span>${CRATE_ROPE()}</span><div><b>Somewhere else</b><small>He's measured the rope again and it'd reach a good bit further out than this. They're still painting out there, and he won't tie up to anything that's wet.</small></div></div>` : '') +
      (sea.cans ? `<div class="row"><span>${CRATE}</span><div><b>For the quay</b><small>${sea.cans[0]}.</small></div><button class="btn" data-cans ${S.coins < sea.cans[1] ? 'disabled' : ''}>${COIN}${sea.cans[1]}</button></div>` : '') +
      '<h3>Rumours</h3>' + (o || ones ? `<p>The captain has seen a mix work in another harbour that you've got everything for on your shelf.${rc > firstCost(S) ? ' He looks into his glass and says it costs more to remember now.' : ''}</p>` : '') +
      (told ? `<p>The last thing he said was ${told[0]}${!told[1] ? ', all by itself' : ` and ${told[1] === told[0] ? 'another one' : small(told[1])}`}.</p>` : '') + '<p class="sheetrow">' +
      (o || ones ? `<button class="btn red" data-rumour ${S.coins < rc ? 'disabled' : ''}>${COIN}${rc} for a rumour</button>` : next ? crateWaits(S, next) && bookIn(S) ? `He's got nothing new to tell you until you've done something about that page in the ${bookIn(S)}.` : "He's got nothing new to tell you until you buy a crate." : "He's told you everything he's seen, true or not.") + '</p>' +
      (had.length ? `<h3>Already yours</h3><div class="bk">${had.map(([x]) => `<button data-book="${x}" aria-label="${x}">${icon(x)}</button>`).join('')}</div>` : '')];
  },
  // what comes along when the shop is towed away
  pack(to, full) {
    const t = S.trunk = S.trunk.filter(x => BY[x].at !== to), all = shelf(S).filter(i => i.fam !== 'lost' && !INVENT.includes(i.id) && i.at !== to); // what you have invented comes along by itself, and what comes from there is there already
    return [`To ${PLACE[to].to}`, `<p>${full ? "The lid won't shut on five of them, so one has to come out before the next one goes in." : "The trunk takes four things that nobody over there has seen, and people pay well for that. The rest stays here on the shelf until you're back."}</p><div id="trunk">${Array.from({ length: TRUNK }, (_, n) => t[n] ? `<button data-take="${t[n]}" aria-label="Leave ${t[n]} here">${icon(t[n])}</button>` : '<i></i>').join('')}</div><p class="dim" style="min-height:2.7em">${t.length ? t.join(', ') + '.' : ''}</p>
      <p class="sheetrow"><button class="btn red" data-go="${to}">Cast off</button></p><div class="bk">${all.map(i => `<button data-take="${i.id}" class="${t.includes(i.id) ? 'on' : ''}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`];
  },
  book(id) {
    newDeeds(S); const n = count(S), deed = d => `<p class="deed"><b>${d[0]}</b><br>${d[1]}</p>`, fresh = Object.keys(S.deeds).slice(S.seen.deeds).map(x => DEEDS.find(d => d[0] === x)).filter(Boolean); let top = '';
    if (id) {
      const it = BY[id], made = it.rec.filter(k => S.mixes[k]), more = it.rec.length - made.length;
      top = `<div id="card">${span(id)}<div><h3>${id}</h3><p>${lineOf(S, id)}</p><p class="dim">${it.fam === 'lost' ? (S.back[id] ? `Given back to ${PEOPLE.find(p => p.id === S.back[id]).name}.` : 'It came up from below.') : made.length ? made.map(k => k.replace('+', ' + ')).join(', ') + (more ? `${''}. There are other ways too.` : '.') : ONE_FROM(id) ? ONE_FROM(id) : it.own ? { d: 'Dug up out of the ground.', r: 'Worked out on the bench.', x: 'Somebody carried it home.' }[(S.how[id] || '')[0]] || '' : PLACE[it.at].START.includes(id) ? 'It was here before you were.' : PLACE[it.at].CRATES.some(c => c[0] === id) ? 'Came on the boat.' : 'Made so long ago that nobody wrote down how.'}${(S.how[id] || '')[0] === 'h' && !it.own ? ` ${HELP.CORD.rest.how}` : ''}${S.sold[id] ? ` Sold ${S.sold[id]}.` : ''}</p>${id === here(S).WIN ? '<button class="btn" data-win>See what it has led to</button>' : ''}</div></div>`;
    }
    if (fresh.length) { S.seen.deeds = Object.keys(S.deeds).length; save(); drawPurse(); top += `<h3>Just written down</h3>${fresh.map(deed).join('')}<p class="dim">That put ${fresh.length * 25} coins in the till.</p>`; }
    return ['The book', top + `<p style="margin-top:8px">${full(S) > 1 ? `${n} things written down, and the book of this place is full.` : `${n} things written down so far.`}</p>` + FAMS.map(f => { const l = ITEMS.filter(i => i.fam === f && S.got[i.id]); return l.length ? `<h3>${FAM[f][0]}</h3><div class="bk">` + l.map(i => `<button data-book="${i.id}" class="${i.id === id ? 'on' : ''}" aria-label="${i.id}">${icon(i.id)}</button>`).join('') + '</div>' : ''; }).join('') + (S.end && home(S) && SCENES.finale ? `<h3>Outside</h3><button class="hung" data-hung="finale" aria-label="The village in the rain, in front of your shop" style="background-image:url(${SCENES.finale})"><b class="onsign"><span>Mud</span> &amp; Sundry</b></button>` : '') + (S.cards && home(S) ? `<h3>Postcards</h3>${POSTCARDS.slice(0, S.cards).map(c => `<p class="hand card">${c}</p>`).join('')}` : '') + (G.on.pictures?.(S) || '') + (Object.keys(S.deeds).length ? '<h3>Deeds</h3>' + DEEDS.filter(d => S.deeds[d[0]]).map(deed).join('') : '')];
  },
  village() {
    const met = PEOPLE.filter(p => S.folk[p.id].met && (p.at === S.place || p.at === '*')).sort((a, b) => (b.id === S.seen.look) - (a.id === S.seen.look)), done = met.filter(p => S.folk[p.id].step >= 3).length;
    return [here(S).name, (G.nightLand && S.place === 'night' ? G.nightLand(S) : viewHTML(S)) + `<p id="viewsay" class="dim" aria-live="polite"></p><p>Here's everyone who's come by, and what your things did to them.${done ? ` ${done} ${done === 1 ? 'story' : 'stories'} told to the end.` : ''}</p>` + met.map((p, n) => {
      const f = S.folk[p.id], st = STORIES[p.id];
      const mine = Object.keys(S.back).find(x => S.back[x] === p.id), nm = p.id === 'stranger' && S.nob ? (S.body ? 'Somebody' : 'Nobody') : p.name;
      const own = !f.home && (here(S).HOMES || {})[p.id], pic = own && SCENES.street_night; // in the night everybody has a window of their own on the painting
      return `<div class="home" id="home-${p.id}"><div class="plot${pic ? ' own' : ''}">${pic ? `<i style="background-image:url(${pic});left:${own[0] < 5 ? own[0] * 2.5 : own[0] > 65 ? (own[0] - 60) * 2.5 : 13}%;transform:translate(-${own[0]}%,-${own[1]}%)"></i>` : !st ? '' : `<div class="hs">${house(PEOPLE.indexOf(p), f.home)}</div>`}<div class="who">${head(p.id, f.home === 'burnt' ? -1 : f.bag.length ? 1 : 0)}</div>${f.bag.map((x, k) => `<span style="left:${42 + k % 6 * 9.4}%;bottom:${k < 6 ? 6 : 40}px;z-index:${k < 6 ? 2 : 1}">${icon(x)}</span>`).join('')}</div>
        <b>${nm}</b><p class="dim">${p.id === 'stranger' && S.nob ? 'made first' : p.job}${f.love ? `. Loves ${TAGNAME[p.love]}, pays double` : ''}${f.hate ? `. Hates ${TAGNAME[p.hate]}, pays half` : ''}.</p><p>${p.id === 'stranger' && HELPER.book(S) || toldOf(p.id, f) || f.news || "Hasn't bought anything yet."}</p>${mine ? `<p class="mem">${LOST[mine][4]}</p>` : ''}</div>`;
    }).join('')];
  },
  // the shop could not be read. Nothing has been written over it, and nothing will be
  stuck() { return ['The door is stuck', `<p>Your shop is in there and nothing is lost, but this version of the game couldn't open it. Close the page and try again later, or copy the shop and keep the text somewhere safe.</p><div class="sheetrow"><button class="btn" data-wont>Copy my shop</button><button class="btn red" data-fresh>${sure ? 'Tap again for a new shop' : 'Open a new shop'}</button></div><p id="movesay" class="dim" aria-live="polite">If you open a new shop, the old one is kept in Settings.</p>`]; },
  more() {
    return ['Settings', `${iphone && onHome && S.sales < 5 ? '<h3>Played before?</h3><p>The shop you had in Safari is still there, because an iPhone keeps the two apart. Open the game in Safari, go to Settings, tap Copy my shop, and paste it here.</p><div class="sheetrow"><button class="btn" data-import>Paste a shop</button></div>' : ''}<h3>Sound</h3><button class="btn" data-mute>${mute ? 'Turn sound on' : 'Turn sound off'}</button>${iphone && !mute ? `<p class="dim" style="margin-top:8px">If you can't hear anything, check the switch on the side of the phone.</p>` : ''}
      ${G.holds ? `<h3>${HELP.HOLDS[0]}</h3><p>${HELP.HOLDS[1]}</p><div class="sheetrow"><button class="btn" data-holds aria-pressed="${!!G.holds()}">${G.holds() ? 'Turn it off' : 'Turn it on'}</button></div>` : ''}<h3>Good to know</h3><p>Tap two things to mix them, or hold one and drag it onto another. A thing can also be mixed with itself: tap it twice. If you tap a customer with empty hands, you see what's worked for that problem before. A blue frame round what they say means that only the right thing will do.</p><p style="margin-top:8px">The dots under a customer are their patience. Each of the three loses one when a mix comes to nothing.</p><p style="margin-top:8px">When the shelf gets long, the arrow beside it folds the shop away. A yellow dot at the bottom means there's something new behind that button.</p>
      ${inside && !cloud ? '<h3>Keep your shop</h3><p>This window belongs to another app, which may not keep your shop. Open the game in Safari instead.</p>' : iphone && !onHome && !cloud ? `<h3>Keep your shop</h3><p>An iPhone clears out pages that haven't been opened for about a week, and your shop would go with them. It's safe on the home screen: copy your shop below, tap Share (behind the three dots in newer versions) and then Add to Home Screen, open the game from there, and paste the shop.</p>` : ''}<h3>Move your shop</h3><p>${unsaved && !cloud ? "<b>Your shop isn't being saved.</b> This browser won't let the game keep anything, so the shop is gone when you close the page. Copy it first, or open the game in an ordinary window." : `Your shop lives in ${onHome ? 'this app' : 'this browser'}. Copy it here to paste it on another phone.`}</p><div class="sheetrow"><button class="btn" data-export>Copy my shop</button><button class="btn" data-import>Paste a shop</button>${before() ? '<button class="btn" data-old>Bring back the old shop</button>' : ''}${read(WONT) ? `<button class="btn" data-wont>Copy the shop that's stuck</button>` : ''}</div><p id="movesay" class="dim" aria-live="polite"></p>
      ${S.wait ? '' : `<h3>Start over</h3>${S.other ? `<p style="margin-bottom:8px">${HELP.EMPTY}</p>` : ''}<button class="btn red" data-reset>${sure ? 'Tap again to empty the shop' : 'Empty the shop'}</button>`}
      ${READY.all ? `<details ${painting ? 'open' : ''}><summary>Repaint the icons</summary><p>The icons are cut from painted sheets. Copy a prompt into ChatGPT, load the picture it makes, and the game cuts it up. The prompt and the picture show everything on the sheet, found or not.</p>` +
      SHEETS.map((_, n) => { const at = ITEMS[n * 32].at; return !S.tow.includes(at) || (ITEMS[n * 32].fam === 'lost' && !(at === S.place ? S.low : (S.at[at] || {}).low || {}).open) ? '' : `<h3>Sheet ${n + 1}</h3><div class="sheetrow"><button class="btn" data-copy="${n}">Copy prompt</button><button class="btn" data-file="${n}">Load picture</button>${mine[n] ? `<button class="btn red" data-clear="${n}">Back to the original</button>` : ''}</div>`; }).join('') +
      `<p id="note" class="dim" aria-live="polite" style="margin-top:8px">Loaded pictures stay in this browser.</p><input type="file" id="file" accept="image/*" hidden><div id="prebox"></div></details>` : ''}`];
  },
  win() {
    const N = { hot: 'Houses burned down', pet: 'Pantries emptied', scary: 'Guests scared off', booze: 'Headaches caused', travel: 'People sent abroad', pretty: 'Engagements started', loud: 'Nights ruined', excuse: 'Excuses found out', money: 'Fortunes lost', official: 'Forms filled in', luck: 'Luck used up', wake: 'People woken', quiet: 'Silences broken' };
    const P = here(S), all = ITEMS.filter(i => i.at === S.place && (!i.own || i.own !== 'last' && yardOpen())).length;
    return [P.WIN, `<div id="win"><span>${icon(P.WIN)}</span><p style="margin:auto">${home(S) ? `It turns anything into gold, so the village will never need a shop again. ${S.end ? 'And that was you, Mud.' : 'And you did it with mud.'}` : P.WON}</p></div>` +
      [['Things in the book', count(S)], ['Things sold', S.sales], ...Object.keys(N).filter(k => S.news[k]).map(k => [N[k], S.news[k]]), ['Riddles solved', S.riddles], ['Customers who gave up', S.lost], ['Mixes that did nothing', S.misses], ['Most hits in a row', S.best]].map(([a, b]) => `<div class="stat">${a}<b>${b}</b></div>`).join('') +
      `<p style="margin-top:14px">The shop stays open${count(S) < all ? ", because there are still things nobody has written down." : ", but the book of this place is full. That's everything there is here."}</p>`];
  }
};
const placeIcon = x => icon(PLACE[x].START[0]), CRATE_ROPE = () => MOORING;
const ONE_FROM = id => { const a = Object.keys(here(S).ONE || {}).find(a => S.was[a] && ONE[a].includes(id)); return a && `${a} ${aloneWords(S, a).did}.`; };
// The button Back on an Android phone closes what lies on top: a page, the cellar, the hole. In the bare shop it still means goodbye
let watch = null, way = null, under = null; const backs = f => { watch?.destroy(); watch = null; way = f || null; if (f) try { watch = new CloseWatcher(); watch.onclose = () => { watch = null; if ($('scene').className) return backs(f); if (!$('reveal').className) return f(); backs(f); performance.now() < shut || unveil(); }; } catch (e) {} }; // a big moment on top of it goes first, and a story is told to the end
const paper = open => [294, 392][open ? 'slice' : 'reverse']().forEach((f, n) => tone(f, n * .05, .08, 'triangle', .065)); // a page that opens, and the same two notes the other way when it is closed
let backTo, opened = 0;
function show(p, arg) { if (!open) { backTo = document.activeElement; opened = performance.now(); if (!locked) { under = way; backs(shutPage); if (p !== 'win') paper(1); } } const same = open === p, on = open, y = same ? $('body').scrollTop : 0; open = p; const [h, b] = pages[p](arg); if (!on) app.classList.toggle('tabs', !locked && OVER.every(x => !$(x) || $(x).hidden)); $('st').textContent = h; $('body').innerHTML = b; app.classList.add('open'); here_(p); $('body').scrollTop = y; if (p === 'village') lookAround(); if (!same) { $('x').focus({ preventScroll: true }); if (on) move($('body'), [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 240); } }
// The buttons at the bottom stay where they are while a page is open, and say which one it is. Only when nothing else lies over the shop
const OVER = ['shut', 'pit', 'street', 'paper', 'cellar', 'door', 'last'], here_ = p => { for (const b of document.querySelectorAll('nav [data-open]')) { b.classList.toggle('here', b.dataset.open === p); b.setAttribute('aria-current', b.dataset.open === p ? 'page' : 'false'); } };
function shutPage() { if (locked) return; paper(0); hide(); }
// The shop that was here before this one, if there is one worth having back. The two change places, so it can be done again
const before = () => { try { const s = JSON.parse(read(COPY[0])); return s && s.v === 1 && !(s.ed > EDITION) && count(s) > 4 && (s.made !== S.made || count(s) > count(S)) ? s : null; } catch (e) { return null; } };
// Another shop in place of this one. Nothing is written before it has been seen to work
function moveIn(s, word) {
  const was = S, raw = JSON.stringify(S); try { fix(s); S = s; S.t = Date.now(); sel = result = born = pending = kept = fam = null; G.reset(); draw(); } catch (e) { S = was; G.reset(); draw(); throw 0; }
  spare(raw); wrote = read(SAVE); save(); if (shelf(S).length < 16) unfold(); cramped(); hide(); draw(); msg('', word);
}
// the land opens where the shop is, or where something has happened since the last time
function lookAround() {
  const v = $('body').querySelector('.view'), to = sight(S); viewStart(v); S.seen.grown = built(S).length; if (to[0] === '@') delete S.seen.look; if (to) save(); dots();
  const e = to && v && v.querySelector(`[data-v="${to}"]`); if (e) { const a = e.getBoundingClientRect(), b = v.getBoundingClientRect(); v.scrollLeft += a.left + a.width / 2 - b.left - b.width / 2; }
}
const skipper = () => FACESHEET ? cell(FACESHEET, 14) : icon('Boat');
// The last thing there was to find in this place. Said once, by whoever is there to say it, when the book is opened
function lastPage(then) {
  const all = full(S) > 1, him = all && home(S) && G.S.end, pic = him ? G.pix('sundry', 'Sundry') : skipper(); S.seen['full ' + S.place] = full(S); save();
  G.scene([{ pic, text: `${him ? 'He' : 'The captain'} has your book open. He turns one page and then another.` }, { pic, text: him ? '"It\'s full," he says. "I never got past page four myself."' : all ? '"It\'s full," he says. "I\'ve only ever seen the front half of one of these."' : '"It\'s full," he says. "Almost. There\'s one line left at the bottom where somebody has already written five minutes."' },
    ...all ? [{ ...him ? { photo: 'finale', cam: null, cls: 'low' } : {}, text: `Everything there is here has been through your hands${home(S) ? ', most of it as mud' : ''}.` }] : []], then);
}
function hide() { if (locked) return; if (open) { sift(); drawShelf(); if (way === shutPage) backs(under); under = null; } open = null; sure = 0; painting = false; app.classList.remove('open'); here_(); backTo?.focus?.({ preventScroll: true }); if (due) setTimeout(won, 300); }

/* ---------- painted icon sheets ---------- */
const idb = () => new Promise((ok, no) => { const r = indexedDB.open(SAVE, 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => ok(r.result); r.onerror = no; });
const store = async (mode, f) => { const d = await idb(); return new Promise((ok, no) => { const q = f(d.transaction('s', mode).objectStore('s')); q.onsuccess = () => ok(q.result); q.onerror = no; }); };
let painting = false; const mine = {}; // sheets loaded by hand in this browser
function useSheet(n, urls) {
  mine[n] = !!urls; famKey = null;
  for (let i = 0; i < 32; i++) { if (urls) PIC[n * 32 + i] = urls[i]; else delete PIC[n * 32 + i]; const t = tiles[ITEMS[n * 32 + i].id]; if (t) t.firstChild.innerHTML = icon(ITEMS[n * 32 + i].id); }
  draw();
}
// Removes the flat background, finds every blob, gives it to the cell its middle is in, crops and centres it.
function cut(img) {
  const W = Math.min(1536, img.width), H = Math.round(img.height * W / img.width), c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H);
  const im = x.getImageData(0, 0, W, H), d = im.data, clear = d[3] < 20, k = [0, 0, 0], pts = [4, W >> 1, W - 5];
  let m = 0; for (const px of pts) for (const py of [4, H - 5]) { const o = (py * W + px) * 4; for (let j = 0; j < 3; j++) k[j] += d[o + j]; m++; } for (let j = 0; j < 3; j++) k[j] /= m;
  const mag = k[0] > 170 && k[2] > 150 && k[1] < 110;
  if (!clear) for (let i = 0; i < d.length; i += 4) {
    const dist = Math.hypot(d[i] - k[0], d[i + 1] - k[1], d[i + 2] - k[2]);
    const a = dist < 70 ? 0 : dist < 150 ? (dist - 70) / 80 : 1; d[i + 3] = Math.round(d[i + 3] * a);
    if (mag && a > 0 && a < 1) { const lim = d[i + 1] + 30; d[i] = Math.min(d[i], lim); d[i + 2] = Math.min(d[i + 2], lim); }
  }
  x.putImageData(im, 0, 0);
  const seen = new Uint8Array(W * H), box = Array.from({ length: 32 }, () => null), stack = new Int32Array(W * H);
  for (let s = 0; s < W * H; s++) {
    if (seen[s] || d[s * 4 + 3] < 90) continue; let top = 0, n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0; stack[top++] = s; seen[s] = 1;
    while (top) { const p = stack[--top], px = p % W, py = (p / W) | 0; n++; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
      if (px && !seen[p - 1] && d[p * 4 - 1] >= 90) { seen[p - 1] = 1; stack[top++] = p - 1; } if (px < W - 1 && !seen[p + 1] && d[p * 4 + 7] >= 90) { seen[p + 1] = 1; stack[top++] = p + 1; }
      if (py && !seen[p - W] && d[(p - W) * 4 + 3] >= 90) { seen[p - W] = 1; stack[top++] = p - W; } if (py < H - 1 && !seen[p + W] && d[(p + W) * 4 + 3] >= 90) { seen[p + W] = 1; stack[top++] = p + W; } }
    if (n < 40) continue;
    const cell = Math.min(3, ((y0 + y1) / 2 / H * 4) | 0) * 8 + Math.min(7, ((x0 + x1) / 2 / W * 8) | 0), b = box[cell];
    box[cell] = b ? [Math.min(b[0], x0), Math.min(b[1], y0), Math.max(b[2], x1), Math.max(b[3], y1)] : [x0, y0, x1, y1];
  }
  const empty = box.filter(b => !b).length; if (empty) throw Error(`${empty} of the 32 cells came out empty. Ask for exactly 8 columns by 4 rows and try again.`);
  return box.map(([a, b, e, f]) => { const w = e - a + 1, h = f - b + 1, s = Math.max(w, h) + 4, o = document.createElement('canvas'); o.width = o.height = 160; const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; const z = 160 / s; g.drawImage(c, a, b, w, h, (160 - w * z) / 2, (160 - h * z) / 2, w * z, h * z); return o.toDataURL('image/png'); });
}
let fileFor = 0;
function readSheet(file) {
  const u = URL.createObjectURL(file), img = new Image(), n = fileFor, say = t => { const e = $('note'); if (e) e.textContent = t; }; say('Cutting it up.');
  img.onload = () => setTimeout(() => { try { const r = cut(img); store('readwrite', s => s.put(r, n)).catch(() => {}); useSheet(n, r); show('more'); $('note').textContent = `Sheet ${n + 1} is in. Close this and look at the shelf.`; } catch (e) { say(e.message); } URL.revokeObjectURL(u); }, 30);
  img.onerror = () => say("That file didn't open as a picture. PNG, JPEG and WebP work."); img.src = u;
}

/* ---------- touch ---------- */
$('grid').addEventListener('click', e => { const t = e.target.closest('.t'); if (t) S.dim ? G.on.dark(t.dataset.id, t) : tap(t.dataset.id, t.firstChild); });
// Hold a thing to lift it, then drop it on another thing or on a customer. A plain swipe still scrolls.
{
  let id, el, t0, x0, y0, up = null, over = null, timer, raf;
  const mark = o => { if (o !== over) { over && over.classList.remove('over'); over = o; over && over.classList.add('over'); } };
  const place = (x, y) => { up.style.transform = `translate(${x - 38}px,${y - 88}px)`; const h = document.elementFromPoint(x, y); mark(h && (h.closest('.t') || h.closest('.v') || h.closest('#tray') || h.closest('#hatch') || h.closest('#alone') || h.closest('#across'))); };
  const end = () => { clearTimeout(timer); cancelAnimationFrame(raf); if (up) { up.remove(); up = null; el.classList.remove('lifted'); app.classList.remove('lifting'); app.classList.toggle('held', !!sel); } mark(null); };
  // at the edge of the shelf it rolls, but only when the finger stays there: it may just be on its way to a customer
  let lx, ly, dir = 0, from = 0, was = 0; const edge = t => {
    if (!up) return; const s = $('shelf'), b = s.getBoundingClientRect(), d = ly > b.bottom - 40 ? 1 : ly > b.top - 10 && ly < b.top + 34 ? -1 : 0; if (d !== dir) { dir = d; from = t; }
    if (d && t - from > 250) s.scrollTop += d * Math.min(40, t - was) * .42; was = t; place(lx, ly); raf = requestAnimationFrame(edge);
  };
  $('grid').addEventListener('touchstart', e => {
    end(); const t = e.target.closest('.t'); if (!t || S.dim || e.touches.length > 1) return; id = t.dataset.id; el = t; [x0, y0] = [lx, ly] = [e.touches[0].clientX, e.touches[0].clientY];
    timer = setTimeout(() => { flush(); which = +el.dataset.n || 0; up = document.createElement('div'); up.className = 'fly lift'; up.innerHTML = which ? bulb('city') : icon(id); document.body.append(up); ink(up); el.classList.add('lifted'); app.classList.add('held', 'lifting'); itchy(id); snd.pick(BY[id].fam); buzz(12); place(lx, ly); dir = 0; raf = requestAnimationFrame(edge); }, 210);
  }, { passive: true });
  $('grid').addEventListener('touchmove', e => { const c = e.touches[0]; lx = c.clientX; ly = c.clientY; if (up) { e.preventDefault(); return; } if (Math.hypot(lx - x0, ly - y0) > 9) clearTimeout(timer); }, { passive: false });
  $('grid').addEventListener('touchcancel', end);
  $('grid').addEventListener('touchend', e => {
    if (!up) return clearTimeout(timer); e.preventDefault(); const o = over, a = id, t = el, at = where(up); end();
    if (!o) { t.classList.add('lifted'); tone(260, 0, .06, 'triangle', .08); return fly(at, t.firstChild, icon(a), 60, 160, () => t.classList.remove('lifted')); } // let go over nothing: it goes back
    if (o === t) return grab(a, at);
    if (o.id === 'hatch') { grab(a, at); return G.on.hatch(); }
    if (o.id === 'alone') { grab(a, at); return G.on.alone(); }
    if (o.id === 'across') { grab(a, at); return G.on.across(); }
    if (o.id === 'tray') return sel ? tap(a, at) : grab(a, at);
    run++; shelve(); lately = tale = null; deed = 0; sel = a; app.classList.add('held');
    if (o.classList.contains('t')) tap(o.dataset.id, o.firstChild, at); else { wells(a); drawShelf(); describe(a); give([...$('folk').children].indexOf(o), at); }
  });
  $('grid').addEventListener('contextmenu', e => e.preventDefault());
}
// what the captain said lies in the tray as if you held it, so a tap on it does it
const obey = () => { const [a, b] = tale; if (!b) return grab(a, $('w0')); sel = a; tap(b, $('w1')); };
$('w0').addEventListener('click', () => { if (tale) obey(); else if (sel) { drop(); idle(); } else if (ghost) grab(ghost[0], $('w0')); });
$('w1').addEventListener('click', () => { if (tale) obey(); else if (ghost && !sel) grab(ghost[1], $('w1')); });
$('keep').addEventListener('click', keep); $('fold').addEventListener('click', () => { snd.pick(); fold(!folded); });
{ let y = null; $('stall').addEventListener('touchstart', e => { y = e.touches.length === 1 ? e.touches[0].clientY : null; }, { passive: true }); $('stall').addEventListener('touchend', e => { const d = y === null ? 0 : e.changedTouches[0].clientY - y; y = null; if (Math.abs(d) > 34 && !$('fold').hidden && (d < 0) !== !!folded) fold(d < 0); }, { passive: true }); }
$('out').addEventListener('click', () => { if (result) grab(result, $('out')); });
$('folk').addEventListener('click', e => { const v = e.target.closest('.v'); if (v) give([...$('folk').children].indexOf(v)); });
$('fams').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { snd.pick(b.dataset.f || undefined); look(b.dataset.f || null); $('shelf').scrollTop = 0; } });
$('msg').addEventListener('click', e => { if (e.target.closest('[data-try]')) return tale && obey(); if (e.target.closest('[data-ask]')) { snd.pick('spirit'); G.asked = (G.asked || 0) + 1; return msg('Crystal ball', G.asked % 5 === 0 ? "It says it told you you'd be asking again." : fortune(S), '<button class="tip" data-ask>Ask it again</button>'); }
  if (e.target.closest('[data-all]')) return look(null); const b = e.target.closest('[data-clue]'); if (!b) return; const id = b.dataset.clue; if (!S.clue[id]) return; look(S.clue[id], 1); { const f = $('fams'), o = f.querySelector('.on'); if (o) f.scrollTo({ left: o.offsetLeft - f.clientWidth / 2 + 22, behavior: calm ? 'auto' : 'smooth' }); } if (sel !== id) grab(id, b.firstChild); $('shelf').scrollTop = 0; });
document.querySelector('nav').addEventListener('click', e => { const b = e.target.closest('[data-open]'), p = b && b.dataset.open; if (p && p === open) return shutPage(); if (p) snd.pick(); if (p === 'book' && full(S) > turned(S)) lastPage(() => show(p)); else if (p) show(p); });
$('x').addEventListener('click', shutPage); $('veil').addEventListener('click', () => open === 'win' && performance.now() - opened < 600 || shutPage()); // the last page comes by itself, in the middle of a tap
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if ($('reveal').className || open) { e.preventDefault(); e.stopImmediatePropagation(); } $('reveal').className ? unveil() : open ? shutPage() : sel && (drop(), idle()); });
// a page can be pulled down by its head
{
  const s = $('sheet'), v = $('veil'), h = s.firstElementChild; let y0 = null, d = 0, fast = 0, y = 0, t = 0;
  const free = () => { y0 = null; for (const x of [s, v]) x.style.transition = x.style.transform = x.style.opacity = ''; };
  h.addEventListener('touchstart', e => { free(); if (locked || e.touches.length > 1) return; y0 = y = e.touches[0].clientY; t = e.timeStamp; d = fast = 0; }, { passive: true });
  h.addEventListener('touchmove', e => {
    if (y0 === null) return; e.preventDefault(); const n = e.touches[0].clientY; d = Math.max(0, n - y0); fast = (n - y) / Math.max(1, e.timeStamp - t); y = n; t = e.timeStamp;
    s.style.transition = v.style.transition = 'none'; s.style.transform = `translateY(${d}px)`; v.style.opacity = .6 * (1 - d / s.offsetHeight);
  }, { passive: false });
  h.addEventListener('touchend', () => { if (y0 === null) return; free(); if (d > 90 || d > 12 && fast > .5) shutPage(); }); h.addEventListener('touchcancel', free);
}
$('body').addEventListener('change', e => { if (e.target.id === 'file' && e.target.files[0]) readSheet(e.target.files[0]); });
$('body').addEventListener('click', async e => {
  if (open === 'village') { const v = viewTap(e.target, S); if (v) { if (v.person) { $('home-' + v.person)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); } else { $('viewsay').textContent = v; snd.pick(); G.on.tapped?.(e.target.closest('[data-v]').dataset.v); } return; } }
  const b = e.target.closest('button'); if (!b) return; const q = b.dataset;
  if ('coat' in q) { hide(); return G.paper.coat(); } if ('cans' in q) { if (!BOATS.cans(S)) return snd.no(); if (save()) return; snd.coin(); hide(); draw(); return; }
  if (q.buy) { const how = buy(S, q.buy); if (how && save()) return; if (how === 'sea') { snd.coin(); hide(); result = null; sel = null; draw(); G.paper.come(here(S).OUT); } else if (how) { snd.coin(); const x = q.buy; hide(); result = born = sel = null; pending = [x]; draw(); reveal({ id: x, crate: 1, title: 'In the crate', name: x, line: BY[x].line, then: () => { pending = null; result = born = x; showOut(x); msg(x, BY[x].line, dim('', more())); drawFams(); drawShelf(x); drawPurse(); sparks(x, 16); } }); } } // nothing in the shop knows what it is before the crate does
  else if ('tow' in q) { const n = nextTow(S); if (n && payTow(S) && !save()) { snd.coin(); drawPurse(); show('pack', n[0]); } }
  else if (q.pack) show('pack', q.pack);
  else if (q.take) { const y = $('body').scrollTop, x = q.take, n = S.trunk.indexOf(x); if (n >= 0) S.trunk.splice(n, 1); else if (S.trunk.length < TRUNK) S.trunk.push(x); const full = !S.trunk.includes(x) && n < 0; if (full) snd.no(); else snd.pick(BY[x].fam); save(); const to = $('body').querySelector('[data-go]').dataset.go; $('body').innerHTML = pages.pack(to, full)[1]; $('body').scrollTop = y; }
  else if (q.go) { hide(); G.on.go(q.go); }
  else if ('rumour' in q) { const r = rumour(S); if (r) { if (save()) return; snd.coin(); hide(); shelve(); sel = null; run++; app.classList.remove('held'); wells(...r); tale = r; look(null); drawPurse(); msg('The captain', !r[1] ? `${r[0]}, all ${aloneWords(S, r[0]) === here(S).ALONE ? 'by itself' : 'alone'}. ${aloneWords(S, r[0]).rumour}` : `${r[0]} and ${r[1] === r[0] ? 'another one' : small(r[1])}. He won't say what comes out of it, though.`, (r[1] ? '<button class="tip" data-try>Try it</button>' : '') + dim('', more())); } }
  else if (q.book) show('book', q.book), $('body').scrollTop = 0;
  else if (q.copy) { let ok = 1; try { await navigator.clipboard.writeText(SHEETS[q.copy]); } catch (_) { ok = 0; } $('note').textContent = ok ? `Prompt ${+q.copy + 1} copied.` : 'Copying is blocked here, so select the text below instead.'; if (!ok) { $('prebox').innerHTML = '<pre id="pre"></pre>'; $('pre').textContent = SHEETS[q.copy]; } else b.textContent = 'Copied'; }
  else if (q.file) { painting = true; fileFor = +q.file; $('file').value = ''; $('file').click(); }
  else if (q.clear) { store('readwrite', s => s.delete(+q.clear)).catch(() => {}); useSheet(+q.clear, null); show('more'); }
  else if ('passage' in q) { if (S.end && S.coins >= PASSAGE) { S.coins -= PASSAGE; if (save()) return; hide(); drawPurse(); G.on.passage(); } }
  else if ('sack' in q) { const c = sendSack(S); if (c && !save()) { snd.coin(); drawPurse(); show('boat', c); } }
  else if ('steer' in q) { hide(); G.on.steer(); }
  else if ('fresh' in q) { if (!sure) { sure = performance.now(); show('stuck'); } else if (performance.now() - sure < 900) return; else if (!put(WONT, locked) && (COPY.forEach(bin), !put(WONT, locked))) $('movesay').textContent = "There's no room here to keep the old shop. Copy it first and paste it somewhere safe."; else { locked = null; hide(); $('x').hidden = false; unfold(); save(); draw(); connect(); G.on.begin?.(); } }
  else if ('export' in q || 'wont' in q) { const t = code('wont' in q ? locked || read(WONT) : JSON.stringify(S)); try { await navigator.clipboard.writeText(t); $('movesay').textContent = "Copied. It's long, so make sure you paste all of it."; } catch (_) { $('movesay').innerHTML = '<textarea id="pre" readonly></textarea>'; $('pre').value = t; } }
  else if ('import' in q) { $('movesay').innerHTML = '<textarea id="pre" aria-label="Paste your shop here"></textarea><br><button class="btn red" data-load>Replace this shop with the pasted one</button>'; $('pre').focus(); }
  else if ('load' in q) { try { const t = $('pre').value.trim(), s = JSON.parse(decodeURIComponent(escape(atob(t.slice(3))))); if (t.slice(0, 3) !== 'MUD' || s.v !== 1 || !s.got || !s.vis) throw 0; if (s.ed > EDITION) throw 1; moveIn(s, 'Your shop has moved in.'); } catch (n) { $('movesay').insertAdjacentHTML('beforeend', `<p>${n === 1 ? 'That shop comes from a newer version of the game. Reload this page, and then paste it once more.' : "That isn't a whole shop. Copy all of it and try again."}</p>`); } }
  else if ('old' in q) { const s = before(); if (s) moveIn(s, 'The old shop is back.'); }
  else if ('win' in q) show('win');
  else if ('holds' in q) { G.holds(!G.holds()); snd.pick(); show('more'); }
  else if ('mute' in q) { mute = !mute; try { localStorage.setItem(SAVE + '-mute', mute ? '1' : '0'); } catch (_) {} snd.pick(); show('more'); }
  else if ('reset' in q) { if (!sure) { sure = performance.now(); show('more'); } else if (performance.now() - sure > 900) { if (!S.other) G.on.reset?.(S); spare(JSON.stringify(S)); bin(WONT); unfold(); S = HELPER.empty(S); S.t = Date.now(); sel = result = born = fam = null; wrote = read(SAVE); $('grid').textContent = ''; save(); hide(); draw(); G.on.begin?.(); } }
});

/* ---------- start ---------- */
$('folk').innerHTML = '<button class="v"></button>'.repeat(3);
$('sill').innerHTML = `<div class="pips">${'<i></i>'.repeat(FULL)}<b>Give</b></div>`.repeat(3);
function start() {
  app.classList.add('still'); requestAnimationFrame(() => requestAnimationFrame(() => app.classList.remove('still'))); // the shop stands there as it was left, and does not fold itself up in front of you
  S = load() || newGame(); try { cramped(); draw(); } catch (e) { if (locked || !read(SAVE)) throw e; locked = read(SAVE); S = newGame(); try { draw(); } catch (_) {} } // whatever is wrong, the page that says that nothing is lost has to come
  if (locked) { show('stuck'); $('x').hidden = true; } connect();
  SHEETS.forEach((_, n) => store('readonly', s => s.get(n)).then(r => r && useSheet(n, r)).catch(() => {}));
}
// so a discovery never pops in empty. One sheet at a time, and after everything that can be seen
const queue = []; let loading = 0; const nextSheet = () => {
  const u = queue.shift(); loading = !!u; if (!u) return; const i = new Image(); i.fetchPriority = 'low'; i.src = u;
  i.decode().then(() => createImageBitmap(i)).then(b => { if (u in INK) INK[u] = b; else b.close(); }, () => delete INK[u]).then(nextSheet);
};
function fetchArt() {
  const l = PLACE_SHEETS(S.place).filter(painted).map(atlas); if (home(S) && SHEETOF.finds) l.push(SHEETOF.finds, SHEETOF.more); l.push(AGAINSHEET);
  for (const u in INK) if (!l.includes(u)) { INK[u]?.close(); delete INK[u]; } // what belongs to another place is let go of when the shop leaves it
  l.forEach(u => { if (!(u in INK)) { INK[u] = null; queue.push(u); } }); if (!loading) nextSheet();
}
Object.defineProperty(G, 'S', { get: () => S });
Object.defineProperties(G, Object.getOwnPropertyDescriptors({ reveal, cut, load(s) { S = fix(s); sel = result = born = fam = pending = null; draw(); }, show, hide, $, app, calm, save, draw, msg, tone, box, snd, fly, drawPurse, drawShelf, drawFams, tiles, drop, flush, span, buzz, backs,
  gained, fetchArt, ink, INK, pages, grab, point, bring, shelve, laid, made, helped, turn, look, going, bubble, drawVisitor, where, homeOf, idle, set result(x) { result = x; }, get result() { return result; }, reset() { sel = result = born = fam = pending = null; mid = 0; famByClue = false; famKey = null; shownCoins = -1; run++; }, wells, showOut, get sel() { return sel; }, get open() { return open; }, get mute() { return mute; }, get locked() { return !!locked; }, get ac() { return ac; }, wake() { tone(1, 0, .01, 'sine', .0001); }, toast(h, p) { toasts.push([h, p, 1]); toast(); } }));
start();
}
