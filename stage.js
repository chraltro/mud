// What happens on top of the shop: the shutters, the music, weather, the cellar, the scenes. Words are in below.js, rules in engine.js.
{
const G = window.__game, { $, app, calm, msg, box, tone, snd } = G, rnd = (a, b) => a + Math.random() * (b - a), wait = ms => new Promise(r => setTimeout(r, ms));
// pictures that are not painted yet are left out, the words carry the scene alone
const pix = (n, alt) => FIGSHEET ? fig(n) : alt && (BY[alt].fam !== 'lost' || painted(7)) ? icon(alt) : '';
const buzz = p => { try { navigator.vibrate?.(p); } catch (e) {} };

/* ---------- the tunes: eight bars in three four, all over the same chords, so that they can be played on top of each other.
   In the village one note is missing until somebody gets a piano key back ---------- */
const TUNES = { home: [[[0, 1], [4, 1], [7, 1]], [[9, 1.5], [7, .5], [4, 1]], [[5, 1], [4, 1], [2, 1]], [[0, 3]], [[7, 1], [12, 1], [11, 1]], [[9, 1.5], [7, .5], [5, 1]], [[4, 1], [7, 1], [2, 1]], [[0, 3]]],
  city: [[[-12, .5], [-5, .5], [0, .5], [-5, .5], [4, .5], [0, .5]], [[-7, .5], [0, .5], [5, .5], [0, .5], [9, 1]], [[-5, .5], [2, .5], [7, .5], [2, .5], [11, 1]], [[-12, .5], [-5, .5], [0, 2]], [[-8, .5], [-1, .5], [4, .5], [-1, .5], [7, 1]], [[-7, .5], [0, .5], [5, .5], [9, .5], [5, 1]], [[-5, .5], [2, .5], [5, .5], [11, .5], [7, 1]], [[-12, .5], [-5, .5], [0, 2]]],
  sea: [[[12, 2], [7, 1]], [[9, 2], [12, 1]], [[14, 1.5], [12, .5], [11, 1]], [[7, 3]], [[16, 2], [14, 1]], [[12, 2], [9, 1]], [[11, 1], [9, 1], [7, 1]], [[12, 3]]],
  night: [[[24, .5], [23, .5], [19, 2]], [[21, 1], [17, 2]], [[19, .5], [21, .5], [23, 2]], [[24, 3]], [[23, .5], [19, .5], [16, 2]], [[21, 1], [24, 2]], [[23, 1], [26, 1], [19, 1]], [[24, 1], [16, 2]]] };
const CHORDS = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7], [4, 7, 12], [5, 9, 12], [7, 11, 14], [0, 7, 12]], HOLE = 12, hz = n => 587.33 * 2 ** (n / 12), dark = n => ({ 4: 3, 9: 8, 11: 10 }[n] ?? n);
function bar(i, at = 0, beat = .13, o = {}) {
  let t = at; i %= 8; const at0 = o.tune || G.S.place, BARS = TUNES[at0]; if (at0 === 'city' && !o.len) o = { ...o, len: .28 };
  for (const [n, d] of BARS[i]) { if (n !== HOLE || at0 !== 'home' || G.S.back['A piano key'] || o.whole) box(hz((o.dark ? dark(n) : n) + (o.shift || 0)), t, o.len || Math.max(.7, d * beat * 1.6), o.vol || .13); t += d * beat; }
  if (o.chords || BARS[i].length === 1) CHORDS[i].forEach((n, k) => box(hz((o.dark ? dark(n) : n) - 12 + (o.shift || 0)), at + (o.chords ? k * beat : k * .05), o.chords ? beat * 3 : .8, (o.vol || .13) * .55));
  return t;
}
// Whoever has come out hums along, very softly, wherever the shop is. The village joins in once there is somebody to hum with
G.bar = n => { bar(n); const S = G.S, k = kin(S); if (k.length) ['home', ...k].forEach(p => p !== S.place && bar(n, 0, .13, { tune: p, vol: .03 })); };
const melody = (beat, o = {}, at = 0) => { for (let i = 0; i < 8; i++) at = bar(i, at, beat, o); return at; };

/* ---------- weather and other consequences, behind the customers ---------- */
const MADE = { Rain: 'rain', Storm: 'rain flash', Lightning: 'flash', Snow: 'snow', Avalanche: 'quake snow', Fog: 'fog', Night: 'night', Sun: 'glow', Volcano: 'quake sparks', Tornado: 'wind quake', Wind: 'wind', Firework: 'fireworks', 'Northern lights': 'night aurora', Comet: 'night comet', Party: 'confetti', Ghost: 'flicker', Dragon: 'quake sparks', Ragnarok: 'end', Rocket: 'quake sparks', Geyser: 'rain', Phoenix: 'sparks glow', Candyfloss: 'confetti', Dinosaur: 'quake', Kraken: 'quake rain', Unicorn: 'confetti', Desert: 'glow wind' };
const bits = { rain: 34, snow: 30, sparks: 22, confetti: 30, wind: 12 };
function fx(kinds) {
  for (const k of kinds.split(' ')) {
    if (k === 'quake') { if (!calm) { app.classList.remove('quake'); void app.offsetWidth; app.classList.add('quake'); setTimeout(() => app.classList.remove('quake'), 900); } tone(52, 0, .9, 'triangle', .3, 34); buzz([40, 30, 80]); continue; }
    if (k === 'flicker') { app.classList.add('flicker'); setTimeout(() => app.classList.remove('flicker'), calm ? 300 : 900); continue; }
    if (k === 'end') { app.classList.add('eclipse'); tone(70, 0, 2.4, 'triangle', .3, 38); buzz([200, 80, 200]); setTimeout(() => { app.classList.remove('eclipse'); msg('Wednesday', 'It is still Wednesday.'); }, 3200); continue; }
    if (calm) continue;
    const d = document.createElement('div'); d.className = 'f-' + k;
    if (bits[k]) d.innerHTML = Array.from({ length: bits[k] }, (_, i) => `<i style="left:${rnd(-4, 100)}%;top:${k === 'wind' ? rnd(10, 85) + '%' : ''};animation-delay:${-rnd(0, 3)}s;--d:${rnd(.7, 1.4)};--c:${['#ffc928', '#f7f9fb', '#c9252d', '#1e4aa8'][i % 4]}"></i>`).join('');
    if (k === 'night') d.innerHTML = Array.from({ length: 26 }, () => `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 60)}%;animation-delay:${-rnd(0, 4)}s"></i>`).join('');
    if (k === 'fireworks') { for (let n = 0; n < 5; n++) setTimeout(() => { if (!d.isConnected) return; const x = rnd(15, 85), y = rnd(15, 50), c = ['#ffc928', '#f7f9fb', '#f4772a', '#5d9fd0'][n % 4]; tone(180, 0, .3, 'triangle', .14, 60); for (let i = 0; i < 16; i++) { const e = document.createElement('i'), a = i / 16 * 6.28, r = rnd(30, 52); e.style.cssText = `left:${x}%;top:${y}%;background:${c}`; d.append(e); e.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 14}px) scale(.3)`, opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => e.remove(); } }, n * 620); }
    $('fx').append(d); setTimeout(() => d.classList.add('off'), 6500); setTimeout(() => d.remove(), 7600);
  }
}
G.fx = fx; G.on.made = id => { const m = MADE[id] || (here(G.S).MADE || {})[id]; if (m) fx(m); };

/* ---------- scenes: one thing at a time, tap to go on ---------- */
// the last picture, and a camera over it. at: where to look, in parts of the picture, and how close. Without at, all of it
function camera(at, pic = 'finale') {
  const p = $('scene').firstChild.firstChild, W = $('scene').clientWidth, H = $('scene').clientHeight, all = Math.min(1, H / (W * 1.2));
  if (p.dataset.pic !== pic) { p.dataset.pic = pic; p.style.backgroundImage = `url(${SCENES[pic]})`; p.classList.toggle('other', pic !== 'finale'); }
  const [x, y, z] = at || [.5, 0, all], w = W * z, h = w * 1.5, edge = (v, room) => room > 0 ? room / 2 : Math.max(room, Math.min(0, v));
  p.style.transform = `translate(${edge(W / 2 - x * w, W - w)}px,${at ? edge(H * .42 - y * h, H - h) : 0}px) scale(${z})`;
}
let step = null; $('scene').innerHTML = `<div class="photo"><div><b class="onsign"><span>Mud</span> &amp; Sundry</b></div></div><div class="drops">${Array.from({ length: 60 }, () => `<i style="left:${rnd(-2, 102)}%;animation-delay:${-rnd(0, 2)}s;--d:${rnd(.75, 1.5)}"></i>`).join('')}</div><div class="say"></div>`; // the rain is its own layer, so it does not start over at every line
function scene(list, done) {
  const el = $('scene'); let i = -1, ready = 0;
  step = force => {
    if (!force && performance.now() < ready) return; const s = list[++i];
    if (!s) { step = null; el.className = ''; done && done(); return; }
    if (s.cam !== undefined && SCENES[s.photo || 'finale']) camera(s.cam, s.photo);
    el.lastChild.innerHTML = (s.pic ? `<div class="pic${s.move ? ' ' + s.move : ''}">${s.pic}</div>` : '') + (s.title ? `<h2>${s.title}</h2>` : '') + `<p class="${s.hand ? 'hand' : ''}">${s.text || ''}</p>`;
    el.className = 'on' + (s.cam !== undefined ? ' wide' : '') + (s.cls ? ' ' + s.cls : ''); ready = performance.now() + (s.hold || 450); s.go && s.go();
  };
  step(1);
}
$('scene').addEventListener('click', () => step && step());
addEventListener('keydown', e => { if (step && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) { e.preventDefault(); e.stopImmediatePropagation(); step(); } }, true);

/* ---------- the shutters ---------- */
const BEFORE = 'mud-and-sundry-before'; let before = null; try { before = JSON.parse(localStorage.getItem(BEFORE)); } catch (e) {}
G.on.reset = S => { before = { n: ((before && before.n) || 0) + 1, end: S.end || (before && before.end) || 0 }; try { localStorage.setItem(BEFORE, JSON.stringify(before)); } catch (e) {} };
G.on.begin = () => {
  const S = G.S, el = $('shut'); if (G.locked) return; if (S.seen.open) return morning();
  el.hidden = false; el.className = ''; app.classList.add('shutting');
  el.innerHTML = `<span class="front" style="background-image:url(${SCENES.shutter})"><span class="note hand">Back in<br>5 minutes<br>S.</span><span class="openup">Open up</span></span>`;
  el.onclick = () => { el.onclick = null; G.wake(); for (let i = 0; i < 9; i++) tone(rnd(90, 150), i * .07, .05, 'square', .06); bar(0, .7); el.classList.add('up'); S.seen.open = 1; G.save(); setTimeout(() => { el.hidden = true; app.classList.remove('shutting'); if (before) msg('', before.end ? 'You have done this before. So has he.' : 'You have a feeling you have done this before.'); else morning(); }, calm ? 0 : 900); };
};
function morning() {
  gone(G.S); const S = G.S, a = away(S), d = S.sales ? today(S) : null; // the first time, what to do is more important than the date
  G.save();
  if (a) { G.toast(a.text, `${a.c} coins in the till, counted twice.`); G.drawPurse(); }
  if (d) setTimeout(() => { msg('', d[1]); d[2] && fx(d[2]); }, 700);
}

/* ---------- the floor ---------- */
let said = {};
const next = (k, list) => list[(said[k] = (said[k] ?? -1) + 1) % list.length], lineFor = (k, table) => next(k + table.findIndex(([t]) => t(G.S)), table.find(([t]) => t(G.S))[1]);
G.on.draw = () => {
  const S = G.S, up = S.end && home(S), h = $('hatch'), p = $('parcel'), k = [up ? 'he' : S.low.open ? 'open' : 'shut', S.place, !!S.end].join(); G.on.floor?.(); if (h.dataset.k === k) return; h.dataset.k = k;
  h.className = up ? 'he' : FIGSHEET ? 'pic' : 'plain' + (S.low.open ? ' ajar' : ''); h.innerHTML = up ? pix('sundrysit', 'Sundry') || '<span class="hand">S.</span>' : FIGSHEET ? fig2((S.low.open ? 'hatchopen-' : 'hatch-') + S.place) || fig(S.low.open ? 'hatchopen' : 'hatch') : '';
  p.className = FIGSHEET ? 'pic' : 'plain'; p.innerHTML = FIGSHEET ? fig('parcel') : '<span class="hand">for</span>'; p.hidden = !!S.end || !home(S); app.classList.toggle('over', !!S.end);
};
const knock = (n = 3, gap = .34) => { for (let i = 0; i < n; i++) { tone(92, i * gap, .1, 'triangle', .34, 60); setTimeout(() => { const h = $('hatch'); h.classList.remove('knock'); void h.offsetWidth; h.classList.add('knock'); buzz(18); }, i * gap * 1000); } };
G.on.hatch = () => {
  const S = G.S, s = G.sel;
  if (S.end && home(S)) { snd.pick(); return msg('Sundry', next('he', SUNDRY), '<button class="tip" data-down>Go down to the cellar</button>'); }
  if (S.low.open) { if (s) G.drop(); return down(); }
  if (s === here(S).KEY) { G.drop(); return unlock(); }
  tone(110, 0, .08, 'triangle', .3, 70); $('hatch').classList.remove('knock'); void $('hatch').offsetWidth; $('hatch').classList.add('knock');
  msg('', s ? 'It does not fit the lock.' : lineFor('hatch' + S.place, here(S).HATCH));
};
$('hatch').addEventListener('click', G.on.hatch); $('parcel').addEventListener('click', () => { snd.pick(); msg('', lineFor('parcel', PARCEL)); });
$('msg').addEventListener('click', e => { if (e.target.closest('[data-down]')) down(); });
function unlock() {
  const S = G.S; S.low.open = 1;
  if (!home(S)) return scene(here(S).UNLOCK.map(([x, t, o = {}]) => ({ pic: x ? icon(x) : '', text: t, ...o, go: () => tone(o.low || 420, 0, o.low ? 1.6 : .08, 'triangle', .2, o.low ? 40 : 300) })), () => { G.save(); G.draw(); down(); });
  scene([
    { pic: icon('Key'), text: 'It fits.', go: () => { tone(900, 0, .05, 'square', .06); tone(620, .16, .07, 'square', .07); } },
    { text: 'It was locked from the other side.', go: () => tone(60, 0, 1.6, 'triangle', .22, 40) },
    { pic: pix('hatchopen'), text: 'There are steps. The air that comes up smells of wet wool and old paper. Nothing about it is unfriendly. It just knows you are there.' },
    { text: 'You count them on the way down. Twelve.', go: () => { for (let i = 0; i < 12; i++) tone(130 - i * 5, i * .16, .09, 'triangle', .2); }, hold: 1500 }
  ], () => { G.save(); G.draw(); down(); });
}

/* ---------- the cellar ---------- */
const C = $('cellar'); let bait = null, lfam = null, busy = 0, air = null, dimmed = 0;
function breath(on) { // two low notes a hair apart, and something breathing slowly
  try {
    if (air) { const a = air; air = null; a.g.gain.linearRampToValueAtTime(0, a.c.currentTime + .6); setTimeout(() => a.n.forEach(x => x.stop()), 800); }
    if (!on || G.mute) return; G.wake(); const c = G.ac; if (!c) return; const g = c.createGain(), n = []; g.gain.value = 0; g.gain.linearRampToValueAtTime(1, c.currentTime + 2.5); g.connect(c.destination);
    for (const f of [55, 55.7, 82.6]) { const o = c.createOscillator(), v = c.createGain(); o.frequency.value = f; v.gain.value = f > 80 ? .025 : .06; o.connect(v).connect(g); o.start(); n.push(o); }
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = b; s.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .8; v.gain.value = .012; l.frequency.value = .19; lg.gain.value = .011; l.connect(lg).connect(v.gain); s.connect(f).connect(v).connect(g); s.start(); l.start(); n.push(s, l); air = { g, n, c };
  } catch (e) {}
}
const light = (x, y) => { const l = $('lamp'); if (l) l.style.transform = `translate3d(${x}px,${y}px,0)`; };
const rest = () => { const h = $('hole')?.getBoundingClientRect(), b = C.getBoundingClientRect(); if (h) light(h.left - b.left + h.width / 2, h.top - b.top + h.height / 2); };
function down() {
  const S = G.S; if (!C.hidden) return; S.low.trips++; asks(S); G.save(); bait = lfam = null; busy = 0; dimmed = 0;
  C.innerHTML = `<div id="cave"><div class="bg" style="background-image:url(${SCENES['cellar_' + S.place] || SCENES.cellar})"></div><div id="eyes"><span class="stray">${fig('eyes2')}</span></div></div><div id="lamp"></div><div id="ltop"><button id="up">Up</button><p id="beam" class="hand">${here(S).DOWN.beam || "Where did you last see it?"}</p><b id="lcoin"></b></div><button id="hole" aria-label="Lower it into the hole"><span class="bait"></span></button><div id="voices"></div><div id="lsay" aria-live="polite"></div><div id="lfams"></div><div id="lgrid"></div>`;
  C.hidden = false; void C.offsetWidth; C.classList.add('on'); breath(1); voices(); shelfBelow(); rest();
  lsay(ready(S) ? 'The others have gone quiet.' : S.low.ask.length ? S.low.trips === 1 ? here(S).DOWN.first || 'There is a hole in the floor, and a rope. Lost things are down there, and they talk. Tie on what one of them was last seen with, and it will hold on.' : STEPS(S.low.trips) + ' Tie something to the rope.' : here(S).DOWN.quiet); C.dataset.place = S.place; if (S.table && home(S) && !S.step13) lsay(STEP13.ask, `<button class="btn" data-deeper>${STEP13.button}</button>`);
}
function up() { breath(0); C.classList.remove('on'); setTimeout(() => { C.hidden = true; C.innerHTML = ''; }, calm ? 0 : 350); G.draw(); if (!G.S.end && home(G.S) && G.S.low.trips === 4) msg('', 'Twelve steps up.'); }
const lsay = (t, b = '') => { $('lsay').innerHTML = `<p>${t}</p>${b}`; $('lcoin').innerHTML = COIN + G.S.coins; };
const look = {}, gaze = x => { if (look[x] === undefined) { const used = G.S.low.ask.filter(y => y !== x).map(y => look[y]); look[x] = [0, 1, 2, 3].map(n => (BY[x].i + n) % 4).find(n => !used.includes(n)); } return fig('eyes' + look[x]); }; // no two of them look alike
function voices(hit) { // what they say stands under the hole, and they sit in the niches
  const S = G.S, L = S.low, E = $('eyes'); $('voices').innerHTML = L.ask.map(x => { const f = L.clue[x]; return `<div class="voice${x === hit ? ' hit' : ''}${x === 'Sundry' ? ' last' : ''}">${x === 'Sundry' ? '' : `<span class="gaze">${gaze(x)}</span>`}<p>${LOST[x][0]}${f ? ` <small>Last seen with something ${FAM[f][1]}${L.hint[x] ? `, starting with ${L.hint[x]}` : ''}.${(r => r && !LOST[x][1].includes(r) && (!L.hint[x] || L.hint[x] === r[0]) ? ` ${r} was not there.` : '')(S.rep[f])}</small>` : ''}</p></div>`; }).join('');
  const here = L.ask.filter(x => x !== 'Sundry'); E.querySelectorAll('[data-e]').forEach(e => { if (!here.includes(e.dataset.e)) { e.classList.add('left'); e.removeAttribute('data-e'); setTimeout(() => e.remove(), 600); } });
  here.forEach((x, n) => { let e = E.querySelector(`[data-e="${x}"]`); if (!e) { e = document.createElement('span'); e.dataset.e = x; e.innerHTML = gaze(x); e.style.setProperty('--n', n); E.append(e); } e.className = `s${n}${x === hit ? ' hit' : ''}`; });
  if (ready(S)) new Image().src = SCENES.finale; // so it is there when it is needed
  if (ready(S) && !E.querySelector('.old')) E.insertAdjacentHTML('beforeend', `<span class="old">${fig('lampout')}</span>`);
}
function shelfBelow() {
  const S = G.S, own = shelf(S).filter(i => i.fam !== 'lost').sort((a, b) => FAMS.indexOf(a.fam) - FAMS.indexOf(b.fam) || a.i - b.i), have = FAMS.filter(f => own.some(i => i.fam === f));
  $('lfams').innerHTML = `<button data-f="" class="${lfam ? '' : 'on'}">All</button>` + have.map(f => `<button data-f="${f}" class="${lfam === f ? 'on' : ''}" aria-label="${FAM[f][0]}"><span>${famIcon(f)}</span></button>`).join('');
  $('lgrid').innerHTML = own.filter(i => !lfam || i.fam === lfam).map(i => `<button class="lt${S.low.tried[i.id] ? ' was' : ''}${bait === i.id ? ' on' : ''}" data-id="${i.id}"><span>${icon(i.id)}</span>${i.id}</button>`).join('');
}
function tie(id) {
  if (busy) return; if (bait === id) return go();
  bait = id; snd.pick(BY[id].fam); const h = $('hole').firstChild; h.className = 'bait'; h.innerHTML = icon(id); void h.offsetWidth; h.className = 'bait tied';
  C.querySelectorAll('.lt').forEach(t => t.classList.toggle('on', t.dataset.id === id)); $('beam').classList.toggle('bright', G.S.low.trips < 3);
  const c = ropeCost(G.S); lsay(`<b>${id}.</b> ${lineOf(G.S, id)}`, `<button class="btn" data-go ${G.S.coins < c ? 'disabled' : ''}>Lower it ${COIN}${c}</button>`);
}
async function go() {
  if (busy || !bait) return; const S = G.S, id = bait, r = lower(S, id), h = $('hole').firstChild; if (r.type === 'poor') return lsay('Rope costs money, and you have none.'); if (r.type === 'again') { snd.no(); return lsay(r.text); }
  busy = 1; bait = null; if (r.type === 'sundry') { breath(0); return last(); } G.save(); lsay('Down.'); h.className = 'bait gone'; for (let i = 0; i < 6; i++) tone(210 - i * 22, i * .13, .06, 'triangle', .13); await wait(calm ? 500 : 1500); if (C.hidden) return;
  if (r.type === 'none') { h.className = 'bait back'; tone(120, 0, .2, 'triangle', .16, 90); voices(r.hit); lsay(r.text + (r.hit ? ' One of them stopped to listen.' : '')); await wait(500); h.className = 'bait'; h.innerHTML = ''; shelfBelow(); busy = 0; maybeDark(); return; }
  $('hole').classList.add('tight'); buzz([60, 40, 120]); tone(64, 0, 1.1, 'triangle', .3, 50); lsay(r.type === 'tug' ? 'The rope goes tight.' : here(G.S).DOWN.up[0]); await wait(r.type === 'tug' ? 2600 : 1100); $('hole').classList.remove('tight'); h.className = 'bait'; h.innerHTML = ''; busy = 0; if (C.hidden) return;
  if (r.type === 'tug') { lsay(r.text); return shelfBelow(); }
  const own = LOST[r.item][2]; G.reveal({ id: r.item, title: 'Lost, and found', name: r.item, line: BY[r.item].line + (own ? ' Somebody up there is missing this.' : ''), then: () => { voices(); shelfBelow(); lsay(S.low.ask.length ? 'The rope is a little longer now.' : here(S).DOWN.quiet); } }); melodyBit();
}
const melodyBit = () => { bar(found(G.S) % 8, .5, .2, { dark: 1, vol: .1 }); };
// once in a while the light goes, and something has changed places
function maybeDark() { const L = G.S.low; if (dimmed || L.trips < 2 || L.ask.length < 2 || Math.random() > .16) return; dimmed = 1; busy = 1; setTimeout(() => { if (C.hidden) return; C.classList.add('out'); breath(0); tone(500, 0, .12, 'sine', .08, 120); lsay('The light went.'); setTimeout(() => { if (!C.hidden) { L.ask.push(L.ask.shift()); voices(); } }, 700); setTimeout(() => { if (C.hidden) return; C.classList.remove('out'); breath(1); lsay('There. Everything is where it was. Nearly.'); busy = 0; }, 2600); }, 700); }
C.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if ('deeper' in t.dataset) return G.on.deeper(); if (t.id === 'up') { if (!busy) up(); } else if (t.id === 'hole' || 'go' in t.dataset) go(); else if (t.classList.contains('lt')) tie(t.dataset.id); else if ('f' in t.dataset) { lfam = t.dataset.f || null; shelfBelow(); $('lgrid').scrollTop = 0; } });
for (const ev of ['pointermove', 'pointerdown', 'touchmove']) C.addEventListener(ev, e => { const p = e.touches ? e.touches[0] : e, b = C.getBoundingClientRect(); light(p.clientX - b.left, p.clientY - b.top); }, { passive: true });

/* ---------- Nobody ---------- */
G.on.nothing = i => {
  const S = G.S; nothing(S, i); G.save(); const hood = (e, m) => { LOOK.nob = 1; return FIGSHEET ? fig(e) : head('stranger', m); };
  scene([
    { text: 'You hold out your hands. There is nothing in them.' }, { pic: cell(FACESHEET, 15), text: 'He takes it. He turns it over. "It fits," he says.' }, { text: 'He takes down the hood.', go: () => tone(58, 0, 1.8, 'triangle', .24, 40), hold: 900 },
    { cls: 'black', text: '', hold: 1100 }, { pic: hood('hood0', 0), text: 'There is nobody under it.', go: () => buzz([30, 60, 30]) }, { pic: hood('hood', 0), text: 'Then two eyes open, about where you would expect them.', go: () => bar(0, 0, .3, { dark: 1 }) },
    { pic: hood('hood', 0), text: '"He made me first," says Nobody. "He remembered the breath. He forgot the rest."' }, { pic: hood('hoodhappy', 1), text: '"I have been to every party in this village. I am all over your book. Look me up."' }
  ], () => { G.draw(); msg('Nobody', 'He is all over your book. Look him up.'); });
};
G.on.nobody = r => {
  const S = G.S; if (S.body !== r.item) return G.reveal({ face: 'stranger', title: 'Nobody', name: r.item, line: r.line });
  scene([{ pic: icon(r.item), text: 'He climbs in. It takes a while to find the sleeves.' }, { pic: icon(r.item), move: 'wave', text: r.line, go: () => bar(1, 0, .24) }, { pic: icon(r.item), text: '"There was one before you who could not hold anything," he says. "Now there are two of us who can hold a rope."' }, { text: '"He is still down there, you know. He said five minutes. I was standing right there."' }], () => { G.draw(); msg('', 'There is one voice left in the cellar.'); });
};

/* ---------- five minutes ---------- */
const years = () => { const d = new Date(); return d.getFullYear() - 1887 - (d.getMonth() < 10 || (d.getMonth() === 10 && d.getDate() < 3) ? 1 : 0); };
function last() {
  const S = G.S, b = icon(S.body), him = pix('sundry', 'Sundry');
  scene([
    { pic: icon('Mud'), move: 'sink', text: 'You tie on the mud. It goes down for a long time.', hold: 1600 }, { text: 'The rope goes tight.', go: () => { tone(60, 0, 1.4, 'triangle', .32, 46); buzz([80, 60, 160]); }, hold: 900 }, { text: 'You pull. It is far too heavy for one.' },
    { pic: b, text: 'Nobody takes hold of the rope behind you.', hold: 900 }, { pic: b, move: 'pull', text: 'You pull.' }, { cls: 'black', text: 'Somebody is on the stairs. He stops on every step.', go: () => { for (let i = 0; i < 12; i++) tone(70 + i * 5, i * .42, .12, 'triangle', .3); }, hold: 5200 },
    { pic: pix('sundrylamp', 'Sundry'), text: '"I found the string," he says.', hold: 1200 }, { pic: him, text: 'He looks at the shelves. He looks at the awning. He looks at you for a long time.' }, { pic: him, text: '"You kept it open," he says.', hold: 1200 },
    { pic: pix('lampout', 'Candle'), text: '"I locked it behind me, so nothing down there could come up to you. Then the lamp went out again."' }, { pic: him, text: 'He asks what year it is. You show him. He sits down on the top step.' },
    { pic: pix('parcel', 'Sundry'), text: 'After a while he gets up and takes the parcel from the floor.' }, { pic: pix('parceltied', 'Sundry'), text: 'He ties the string round it. He does it properly, with a bow.', go: () => bar(2, 0, .3) }, { pic: him, text: '"It was your birthday," he says. "I only went down for the string."', hold: 1200 },
    { pic: pix('parceltied', 'Sundry'), text: '"There is a name on it. Can you read it? You used to know it. It is over your head."', go: naming, hold: 1e9 },
    { cls: 'warm', title: 'Mud', text: '"Yes," he says. "I made you on a wet Tuesday. I had nobody to talk to."', go: () => { [0, 4, 7, 12, 16].forEach((n, i) => box(hz(n - 12), i * .09, 2.4, .13)); }, hold: 1500 },
    { cls: 'warm', pic: b, text: '"You had me," says Nobody.' }, { cls: 'warm', pic: fig('boots', S.got['The other boot'] ? 'The other boot' : 'Sundry'), text: S.got['The other boot'] ? 'There is a boot in the parcel. A yellow one. You have had the other one on the shelf for a while.' : 'There are boots in the parcel. Yellow ones.' },
    { cls: 'warm', pic: him, text: '"So you can go out when it rains," he says.' }, { cls: 'warm', text: 'You made the rain. You have never stood in it.', hold: 1200 },
    { cam: [.46, .64, 2.7], cls: 'rainy', text: 'You go out.', go: () => { ending(S); G.save(); melody(.46, { chords: 1, whole: 1, vol: .14, len: 1.6 }, .4); }, hold: 2600 },
    { cam: [.46, .61, 3.3], cls: 'rainy', text: 'Nothing comes off.', hold: 2200 }, { cam: [.1, .295, 2.5], cls: 'rainy', text: '"Morning, Mud," says Gudrun.', hold: 1500 }, { cam: [.23, .285, 2.7], cls: 'rainy', text: '"Morning, Mud," says Anton, as if he had always known.', hold: 1100 },
    { cam: [.19, .65, 2.5], cls: 'rainy', text: '"Are you allowed to sit down now?" says Little Ida.', hold: 1500 }, { cam: [.76, .73, 2.5], cls: 'rainy', text: S.goose ? 'The goose goes by. It does not mention the coins.' : 'A goose goes by. Nobody has invited it.', hold: 1500 },
    { cam: [.5, .39, 2.1], cls: 'rainy', text: 'Nobody waves. He has put the cloak back on for the occasion.', hold: 1800 }, { cam: null, cls: 'rainy end', text: `Open. ${years()} years and five minutes.`, hold: 4200 }
  ], () => { up(); G.draw(); msg('', 'He has gone to find you a chair.'); });
}
let asking = 0;
function naming() { asking = 1; app.classList.add('naming'); setTimeout(() => { if (asking) $('scene').querySelector('p').textContent = '"Look up," he says. "I painted it myself."'; }, 9000); }
/* ---------- the sign and the purse ---------- */
let taps = 0;
$('shopsign').addEventListener('click', e => {
  const w = e.target.closest('span')?.id, s = $('shopsign'), S = G.S;
  if (asking) { if (w === 'nMud') { asking = 0; app.classList.remove('naming'); $('nMud').classList.add('known'); return step(1); } if (w === 'nSun') { snd.no(); $('scene').querySelector('p').textContent = '"No," he says. "That one is me."'; } return; }
  if (!$('scene').className) { tone(700, 0, .3, 'triangle', .08); s.classList.remove('swing'); void s.offsetWidth; s.classList.add('swing'); if (++taps % 6 === 5) { s.classList.add('loose'); snd.no(); S.seen.nail = 1; G.save(); msg('', S.end ? 'One nail let go. He says he will fix it in five minutes. You look at each other.' : 'One nail let go. The paint under the first word is newer than the rest. It used to say only Sundry.'); } else if (s.classList.contains('loose')) { s.classList.remove('loose'); msg('', 'You hang it straight. It has been over your head the whole time.'); } }
});
$('purse').addEventListener('click', () => { if (G.open || step) return; snd.coin(); msg('', Math.random() < .03 ? 'You flip a coin. It lands on its edge. You leave it.' : Math.random() < .5 ? 'You flip a coin. Heads.' : 'You flip a coin. Tails.'); });

/* ---------- things the shop does on its own ---------- */
let quiet = 0, since = 0, lastOdd = '';
for (const ev of ['pointerdown', 'touchstart', 'keydown', 'wheel']) addEventListener(ev, () => { quiet = 0; }, { passive: true, capture: true });
for (const ev of ['touchend', 'click']) addEventListener(ev, G.wake, { once: true, capture: true });
const free = () => !document.hidden && !G.open && !G.sel && !step && C.hidden && $('shut').hidden && !$('reveal').className.includes('on') && !app.classList.contains('held');
const visitorBit = (cls, html, ms, tapped, left) => { const e = document.createElement('button'); let done = 0; e.className = 'odd ' + cls; e.innerHTML = html; e.setAttribute('aria-label', cls); const end = f => { if (done) return; done = 1; e.classList.add('bye'); setTimeout(() => e.remove(), 400); f && f(); }; e.onclick = ev => { ev.stopPropagation(); end(tapped); }; setTimeout(() => end(left), ms); return e; };
const honk = () => { tone(330, 0, .16, 'sawtooth', .09, 240); tone(300, .2, .22, 'sawtooth', .09, 200); };
const ODDS = {
  knock: [S => !S.low.open && S.sales >= 4, 7, () => { knock(); setTimeout(() => free() && msg('', next('knock', ODD.knock)), 1100); }],
  hum: [S => S.got.Tune, 9, () => { melody(.34, { vol: .045 }); setTimeout(() => free() && msg('', next('hum', ODD.hum)), 2600); }],
  turned: [S => S.low.open && !S.end, 6, () => { const v = [...document.querySelectorAll('.t')].slice(0, 25), t = v[Math.random() * v.length | 0]; if (t) t.classList.add('turned'); }],
  goose: [S => S.got.Goose && S.coins > 5, 6, S => { honk(); $('stall').append(visitorBit('goose', icon('Goose'), calm ? 5000 : 9000, () => { honk(); S.coins += 5; G.save(); G.drawPurse(); msg('', next('goose', ODD.goose)); }, () => { S.coins -= 1; S.goose++; G.save(); G.drawPurse(); })); }],
  cat: [S => S.got.Cat, 16, () => { $('tray').append(visitorBit('cat', icon('Cat'), 12000, () => { for (let i = 0; i < 14; i++) tone(48, i * .07, .06, 'sawtooth', .07); msg('', next('cat', ODD.cat)); })); }],
  flicker: [S => S.got.Ghost && !S.end, 10, () => { fx('flicker'); tone(420, 0, .1, 'sine', .06, 90); setTimeout(() => free() && msg('', ODD.flicker[0]), 1000); }]
};
G.odd = k => ODDS[k][2](G.S);
$('grid').addEventListener('click', e => { const t = e.target.closest('.turned'); if (!t) return; t.classList.remove('turned'); e.stopPropagation(); tone(200, 0, .2, 'triangle', .14, 160); msg('', next('turned', ODD.turned)); }, true);
setInterval(() => {
  if (!free()) return; quiet++; since++; if (since < 75) return;
  const o = Object.keys(ODDS).filter(k => k !== lastOdd && ODDS[k][0](G.S) && quiet >= ODDS[k][1]); if (!o.length || Math.random() < .8) return;
  since = 0; lastOdd = pick(o); G.odd(lastOdd);
}, 1000);
document.addEventListener('visibilitychange', () => { document.title = document.hidden && G.S.low.open && !G.S.end ? 'Nobody is minding the shop' : 'Mud and Sundry'; if (!document.hidden) gone(G.S); if (document.hidden) breath(0); else if (!C.hidden) breath(1); });

/* ---------- postcards ---------- */
G.on.passage = () => { const S = G.S, t = POSTCARDS[Math.min(S.cards, POSTCARDS.length - 1)]; S.cards = Math.min(POSTCARDS.length, S.cards + 1); G.save(); scene([{ pic: icon('Ship'), move: 'sail', text: 'You go on board. The captain gives you a dry seat. You take the wet one.', go: () => bar(4, 0, .3, { chords: 1 }) }, { pic: pix('postcard', 'Island'), hand: 1, text: t }, { pic: pix('sundry', 'Sundry'), text: 'You are back. He has kept the shop open. He has also given most of it away.' }], () => G.draw()); };

Object.assign(G, { pix, buzz, next, lineFor, unlock, melody, bar3: bar, breath, free, visitorBit, camera, hz, TUNES }); G.scene = scene; G.up = up; G.finale = last; G.down = down; G.odds = ODDS;
console.log('%cBack in 5 minutes. S.', 'font:28px cursive;color:#1e4aa8'); console.log('You are looking behind the shelf. Nobody comes here.');
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
