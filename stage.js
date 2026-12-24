// What happens on top of the shop: the shutters, the music, weather, the cellar, the scenes. Words are in below.js, rules in engine.js.
{
const G = window.__game, { $, app, calm, msg, box, tone, snd } = G, rnd = (a, b) => a + Math.random() * (b - a), wait = ms => new Promise(r => setTimeout(r, ms));
// pictures that are not painted yet are left out, the words carry the scene alone
const pix = (n, alt) => FIGSHEET ? fig(n) : alt && (BY[alt].fam !== 'lost' || painted(7)) ? icon(alt) : '';
const buzz = G.buzz || (p => { if (!G.mute) try { navigator.vibrate?.(p); } catch (e) {} });
// the colour of the bar over the page, and of what is behind it: that of whatever lies on top
const skies = {}; G.sky = (what, c) => { if (skies[what] === c) return; skies[what] = c; const on = skies.scene || skies.reveal || skies.pit || skies.cellar || ''; document.querySelector('meta[name=theme-color]').content = on || '#c9252d'; document.body.style.background = on; };
new MutationObserver(() => G.sky('reveal', $('reveal').classList.contains('on') ? '#1e4aa8' : '')).observe($('reveal'), { attributes: true, attributeFilter: ['class'] });

/* ---------- the tunes: eight bars in three four, all over the same chords, so that they can be played on top of each other.
   In the village one note is missing until somebody gets a piano key back ---------- */
const TUNES = { home: [[[0, 1], [4, 1], [7, 1]], [[9, 1.5], [7, .5], [4, 1]], [[5, 1], [4, 1], [2, 1]], [[0, 3]], [[7, 1], [12, 1], [11, 1]], [[9, 1.5], [7, .5], [5, 1]], [[4, 1], [7, 1], [2, 1]], [[0, 3]]],
  city: [[[-12, .5], [-5, .5], [0, .5], [-5, .5], [4, .5], [0, .5]], [[-7, .5], [0, .5], [5, .5], [0, .5], [9, 1]], [[-5, .5], [2, .5], [7, .5], [2, .5], [11, 1]], [[-12, .5], [-5, .5], [0, 2]], [[-8, .5], [-1, .5], [4, .5], [-1, .5], [7, 1]], [[-7, .5], [0, .5], [5, .5], [9, .5], [5, 1]], [[-5, .5], [2, .5], [5, .5], [11, .5], [7, 1]], [[-12, .5], [-5, .5], [0, 2]]],
  sea: [[[12, 2], [7, 1]], [[9, 2], [12, 1]], [[14, 1.5], [12, .5], [11, 1]], [[7, 3]], [[16, 2], [14, 1]], [[12, 2], [9, 1]], [[11, 1], [9, 1], [7, 1]], [[12, 3]]],
  night: [[[24, .5], [23, .5], [19, 2]], [[21, 1], [17, 2]], [[19, .5], [21, .5], [23, 2]], [[24, 3]], [[23, .5], [19, .5], [16, 2]], [[21, 1], [24, 2]], [[23, 1], [26, 1], [19, 1]], [[24, 1], [16, 2]]] };
const CHORDS = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7], [4, 7, 12], [5, 9, 12], [7, 11, 14], [0, 7, 12]], HOLE = 12, hz = n => 587.33 * 2 ** (n / 12), dark = n => ({ 4: 3, 9: 8, 11: 10 }[n] ?? n);
function bar(i, at = 0, beat = .13, o = {}) {
  let t = at; i = Math.max(0, i) % 8; const at0 = o.tune || G.S.place, BARS = TUNES[at0]; if (at0 === 'city' && !o.len) o = { ...o, len: .28 };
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
    if (k === 'end') { app.classList.add('eclipse'); tone(70, 0, 2.4, 'triangle', .3, 38); buzz([200, 80, 200]); setTimeout(() => { app.classList.remove('eclipse'); msg('Wednesday', "Well, it's still Wednesday."); }, 3200); continue; }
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
const signed = pic => pic.startsWith('kin_') ? PLACE[pic.slice(4)].ACROSS.name : 'Mud'; // whose name is on the sign in that picture
function camera(at, pic = 'finale') {
  const p = $('scene').firstChild.firstChild, W = p.parentNode.clientWidth, H = $('scene').clientHeight, all = Math.min(1, H / (W * 1.2));
  if (p.dataset.pic !== pic) { p.dataset.pic = pic; p.style.backgroundImage = `url(${SCENES[pic]})`; p.classList.toggle('other', pic !== 'finale'); const s = p.querySelector('.onsign'); s.className = 'onsign ' + pic; s.firstChild.textContent = signed(pic); p.querySelector('.four').className = 'four ' + pic; }
  if (['crate', 'thirteenth'].includes(pic) && G.cord) p.querySelector('.lab').innerHTML = pic === 'crate' ? G.cord.label(G.S.lid || undefined) : HELP.UNDER.note.map(l => `<i>${l}</i>`).join(''); // what was written on it, laid on the painted label or note
  const [x, y, z_] = at || [.5, 0, all], z = at ? Math.max(z_, H / (W * 1.5)) : z_, w = W * z, h = w * 1.5, edge = (v, room) => room > 0 ? room / 2 : Math.max(room, Math.min(0, v));
  p.style.transform = `translate(${edge(W / 2 - x * w, W - w)}px,${at ? edge(H * .42 - y * h, H - h) : 0}px) scale(${z})`;
}
let step = null; $('scene').innerHTML = `<div class="photo"><div><b class="onsign"><span>Mud</span> &amp; Sundry</b><b class="four">${['Mud', 'Soot', 'Salt', 'Dust'].map(n => `<i>${n} &amp; Sundry</i>`).join('')}</b><span class="lab hand"></span></div></div><div class="drops">${Array.from({ length: 60 }, () => `<i style="left:${rnd(-2, 102)}%;animation-delay:${-rnd(0, 2)}s;--d:${rnd(.75, 1.5)}"></i>`).join('')}</div><div class="say"></div>`; // the rain is its own layer, so it does not start over at every line
const LATE = [['black', '#000'], ['warm', '#8a4f1d'], ['wide', '#1b2340'], ['at-city', '#39424c'], ['at-sea', '#14596b'], ['at-night', '#1c1640'], ['whited', '#f4f1e4']];
function scene(list, done) {
  const el = $('scene'); let i = -1, ready = 0;
  step = force => {
    if (!force && performance.now() < ready) return; const s = list[++i];
    if (!s) { step = null; el.className = ''; G.sky('scene', ''); done && done(); return; }
    if (s.cam !== undefined && SCENES[s.photo || 'finale']) camera(s.cam, s.photo);
    el.lastChild.innerHTML = (s.pic ? `<div class="pic${s.move ? ' ' + s.move : ''}">${s.pic}</div>` : '') + (s.title ? `<h2>${s.title}</h2>` : '') + `<p class="${s.hand ? 'hand' : ''}">${s.text || ''}</p>`;
    el.className = 'on' + (s.cam !== undefined ? ' wide' : '') + (s.cls ? ' ' + s.cls : ''); ready = performance.now() + (s.hold || 450); G.sky('scene', (LATE.find(([k]) => el.classList.contains(k)) || [0, '#0b1022'])[1]); s.go && s.go();
  };
  step(1);
}
$('scene').addEventListener('click', () => step && step());
addEventListener('keydown', e => { if (step && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) { e.preventDefault(); e.stopImmediatePropagation(); step(); } }, true);

/* ---------- the shutters ---------- */
const BEFORE = 'mud-and-sundry-before'; let before = null; try { before = JSON.parse(localStorage.getItem(BEFORE)); } catch (e) {}
G.on.reset = S => { before = { n: ((before && before.n) || 0) + 1, end: S.end || (before && before.end) || 0 }; try { localStorage.setItem(BEFORE, JSON.stringify(before)); } catch (e) {} };
G.on.begin = () => {
  const S = G.S, el = $('shut'), first = document.documentElement.classList; if (HELPER.waiting(S) /* the note hangs there again: cord.js */) return; if (G.locked) return first.remove('first'); if (S.seen.open) { first.remove('first'); return DUE[S.seen.due] ? DUE[S.seen.due]() : morning(); }
  el.hidden = false; el.className = ''; app.classList.add('shutting'); first.remove('first');
  el.innerHTML = `<span class="front"><img src="${SCENES.shutter}" alt="" decoding="sync"><span class="note hand">Back in<br>5 minutes<br>S.</span><span class="openup">Open up</span></span>`;
  paper(el.querySelector('img')).then(n => el.classList.add(n));
  if (inApp && !before && !$('have')) { el.insertAdjacentHTML('afterend', '<button id="have" class="btn">I have a shop already</button>'); $('have').onclick = () => { snd.pick(); G.show('more'); }; } // on an iPhone the home screen has a shop of its own, and the old one is still in Safari
  el.onclick = () => { el.onclick = null; $('have')?.remove(); G.wake(); for (let i = 0; i < 9; i++) tone(rnd(90, 150), i * .07, .05, 'square', .06); bar(0, .7); el.classList.add('up'); S.seen.open = 1; G.save(); setTimeout(() => { el.hidden = true; app.classList.remove('shutting'); if (before) msg('', before.end ? "You've both done this before." : "You've got a feeling you've done this before."); else morning(); }, calm ? 0 : 900); };
};
// the note waits for the shutters it hangs on, and for the pen it is written with
const inApp = navigator.standalone && /iPhone|iPad|Mac/.test(navigator.userAgent);
const paper = img => Promise.all([img.decode().then(() => 'there', () => 'bare'), Promise.race([document.fonts.load('20px "Reenie Beanie"').catch(() => {}), wait(1500)])]).then(([n]) => n);
// what was interrupted, when the phone threw the page away in the middle of it. It is played when the shop is opened again
const DUE = { rain: () => outside(morning), hood: () => hood(morning), body: () => moved(morning) };
function morning() { const street = !$('street').hidden, msg = (h, t) => { if (street) return G.later = t; G.greet = t; G.msg(h, t); }; // greet: read by whatever comes after this and wants to say something, too
  gone(G.S); const S = G.S, a = away(S), d = S.sales ? today(S) : null; // the first time, what to do is more important than the date
  G.save();
  if (a) { msg('', a.c ? `${a.text} There are ${a.c} coins in the till, counted twice.` : a.text); G.drawPurse(); }
  if (d) { msg('', a && a.c ? `There are ${a.c} coins in the till. ${d[1]}` : d[1]); d[2] && fx(d[2]); }
}

/* ---------- the floor ---------- */
let said = {};
const next = (k, list) => list[(said[k] = (said[k] ?? -1) + 1) % list.length];
// the same, but remembered in the shop: in the order they are written, and nothing twice before everything has been said
const turn = list => { const S = G.S, first = list.find(t => !S.heard[mark(t)]), t = unsaid(S, first ? [first] : list); G.save(); return t; }, lineFor = table => turn(table.find(([t]) => t(G.S))[1]);
G.on.draw = () => {
  if (!$('shut').hidden && G.S.seen.open && !$('shut').classList.contains('up')) { $('shut').hidden = true; app.classList.remove('shutting'); $('have')?.remove(); } // somebody has moved in with a shop from somewhere else
  const S = G.S, up = S.end && home(S) && HELPER.stage(S) !== 'two', h = $('hatch'), p = $('parcel'), k = [!up && S.end && home(S) ? 'string' : up ? 'he' : S.low.open ? 'open' : 'shut', S.place, !!S.end].join(); G.on.floor?.(); if (h.dataset.k === k) return; h.dataset.k = k;
  h.className = up ? 'he' : FIGSHEET ? 'pic' : 'plain' + (S.low.open ? ' ajar' : ''); h.innerHTML = up ? pix('sundrysit', 'Sundry') || '<span class="hand">S.</span>' : FIGSHEET ? fig2((S.low.open ? 'hatchopen-' : 'hatch-') + S.place) || fig(S.low.open ? 'hatchopen' : 'hatch') : '';
  p.className = FIGSHEET ? 'pic' : 'plain'; p.innerHTML = FIGSHEET ? fig('parcel') : '<span class="hand">for</span>'; p.hidden = !!S.end || !home(S); app.classList.toggle('over', !!S.end);
};
const knock = (n = 3, gap = .34) => { for (let i = 0; i < n; i++) { tone(92, i * gap, .1, 'triangle', .34, 60); setTimeout(() => { const h = $('hatch'); h.classList.remove('knock'); void h.offsetWidth; h.classList.add('knock'); buzz(18); }, i * gap * 1000); } };
let hits = 0;
G.on.hatch = () => {
  const S = G.S, s = G.sel;
  if (S.end && home(S)) { const t = HELPER.hatch(S), out = HELPER.stage(S) === 'two'; snd.pick(); if (t) G.save(); return msg(out ? '' : 'Sundry', t || turn(S.table ? [...SUNDRY, ...QUAYSIDE] : SUNDRY), out ? '' : '<button class="tip" data-down>Go down to the cellar</button>'); }
  if (S.low.open) { if (s) G.drop(); return down(); }
  if (s === here(S).KEY) { G.drop(); return unlock(); }
  tone(110, 0, .08, 'triangle', .3, 70); $('hatch').classList.remove('knock'); void $('hatch').offsetWidth; $('hatch').classList.add('knock');
  msg('', s ? "That doesn't fit the lock." : lineFor(here(S).HATCH)); if (s || S.sales < 4 || ++hits % 3) return;
  setTimeout(() => { if (!free()) return; if (S.got.Tune && hits % 2) { melody(.34, { vol: .045 }); msg('', turn(ODD.hum)); } else { knock(); msg('', turn(ODD.knock)); } }, 900); // every third time something answers
};
$('hatch').addEventListener('click', G.on.hatch); $('parcel').addEventListener('click', () => { snd.pick(); msg('', lineFor(PARCEL)); });
$('msg').addEventListener('click', e => { if (e.target.closest('[data-down]')) down(); });
function unlock() {
  const S = G.S; S.low.open = 1;
  if (!home(S)) return scene(here(S).UNLOCK.map(([x, t, o = {}]) => ({ pic: x ? icon(x) : '', text: t, ...o, go: () => tone(o.low || 420, 0, o.low ? 1.6 : .08, 'triangle', .2, o.low ? 40 : 300) })), () => { G.save(); G.draw(); down(); });
  scene([
    { pic: icon('Key'), text: 'It fits.', go: () => { tone(900, 0, .05, 'square', .06); tone(620, .16, .07, 'square', .07); } },
    { text: 'It was locked from the other side.', go: () => tone(60, 0, 1.6, 'triangle', .22, 40) },
    { pic: pix('hatchopen'), text: "There are steps. The air that comes up them smells of wet wool and old paper and something friendly that knows you're there." },
    { text: 'You count twelve of them on the way down.', go: () => { for (let i = 0; i < 12; i++) tone(130 - i * 5, i * .16, .09, 'triangle', .2); }, hold: 1500 }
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
// nobody is talking: because everything has been found, because somebody upstairs is waiting for something, or because the shelf is too short
const still = S => { const L = lostHere(S), left = L.filter(x => !S.got[x]); return !left.length ? "For once it's quiet down here with nobody holding the other end of the rope." : L.some(x => S.got[x] && LOST[x][2] && !S.back[x]) ? `It's quiet. ${onward(S)}` : left.every(x => x === 'Sundry') ? "It's quiet, but there's still somebody on the rope who's far too heavy for one." : here(S).DOWN.quiet; };
const back = () => busy ? G.backs?.(back) : up(); // the button Back on an Android phone
function down() {
  const S = G.S; if (!C.hidden) return; G.sky('cellar', '#020a1c'); G.backs?.(back); S.low.trips++; asks(S); G.save(); bait = lfam = null; busy = 0; dimmed = 0; const on = onward(S);
  C.innerHTML = `<div id="cave"><div class="bg" style="background-image:url(${SCENES['cellar_' + S.place] || SCENES.cellar})"></div><div id="eyes"><span class="stray">${fig('eyes2')}</span></div></div><div id="lamp"></div><div id="ltop"><button id="up">Up</button><p id="beam" class="hand">${here(S).DOWN.beam || "Where did you last see it?"}</p><b id="lcoin"></b></div><button id="hole" aria-label="Lower it into the hole"><span class="bait"></span></button><div id="voices"></div><div id="lsay" aria-live="polite"></div><div id="lbox"><div id="lfams"></div><div id="lgrid"></div></div>`;
  C.hidden = false; void C.offsetWidth; C.classList.add('on'); breath(1); voices(); shelfBelow(); rest();
  lsay(ready(S) ? 'The others have all gone quiet.' : S.low.ask.length ? S.low.trips === 1 || !Object.keys(S.low.no).length && !found(S) ? here(S).DOWN.first : `${STEPS(S.low.trips)} ${on}` : still(S)); C.dataset.place = S.place;
}
function up() { G.backs?.(); G.sky('cellar', ''); breath(0); C.classList.remove('on'); setTimeout(() => { C.hidden = true; C.innerHTML = ''; }, calm ? 0 : 350); G.draw(); if (!G.S.end && home(G.S) && G.S.low.trips === 4) msg('', "It's twelve steps up too."); if (!G.S.end && G.S.low.trips % 5 === 3) { const t = [...document.querySelectorAll('.t')].slice(5, 20); t.length && t[G.S.low.trips * 7 % t.length].classList.add('turned'); } } // somebody has been at the shelf while you were down there
const lsay = (t, b = '') => { $('lsay').innerHTML = `<p>${t}</p>${b}`; $('lcoin').innerHTML = COIN + G.S.coins; };
const look = {}, gaze = x => { if (look[x] === undefined) { const used = G.S.low.ask.filter(y => y !== x).map(y => look[y]); look[x] = [0, 1, 2, 3].map(n => (BY[x].i + n) % 4).find(n => !used.includes(n)); } return fig('eyes' + look[x]); }; // no two of them look alike
function voices(hit) { // one of them is listened to, and what it says stands under the hole. The others are eyes, here and in the niches
  const S = G.S, L = S.low, E = $('eyes'), on = listening(S), old = on === 'Sundry', f = L.clue[on], here = L.ask.filter(x => x !== 'Sundry');
  C.classList.toggle('still', !on); $('voices').innerHTML = !on ? '' : `${here.length > 1 ? `<div class="who">${here.map(x => `<button class="gaze${x === on ? ' on' : ''}" data-v="${x}" aria-label="${x === on ? 'This one is talking' : 'Listen to this one'}">${gaze(x)}</button>`).join('')}</div>` : ''}<div class="says${old ? ' last' : ''}"><p class="q">${LOST[on][0]}</p><p class="w${hit === on ? ' new' : ''}">${f ? `${old ? 'It was somebody' : 'I was with something'} ${FAM[f][1]}${L.hint[on] ? `, and it starts with ${L.hint[on]}` : ''}.` : old ? 'Who did I leave up there?' : 'What was I with when I got lost?'}</p></div>`;
  E.querySelectorAll('[data-v]').forEach(e => { if (!here.includes(e.dataset.v)) { e.classList.add('left'); e.removeAttribute('data-v'); setTimeout(() => e.remove(), 600); } });
  here.forEach((x, n) => { let e = E.querySelector(`[data-v="${x}"]`); if (!e) { e = document.createElement('span'); e.dataset.v = x; e.innerHTML = gaze(x); e.style.setProperty('--n', n); E.append(e); } e.className = `s${n}${x === on ? ' on' : ''}${x === hit ? ' hit' : ''}`; });
  if (ready(S)) new Image().src = SCENES.finale; // so it is there when it is needed
  if (ready(S) && !E.querySelector('.old')) E.insertAdjacentHTML('beforeend', `<span class="old">${fig('lampout')}</span>`);
}
function listen(x) { // somebody else gets a turn
  const S = G.S; if (busy || !S.low.ask.includes(x) || listening(S) === x) return; S.low.on = x; G.save(); snd.pick(); untie(); lfam = null; voices(); shelfBelow(); $('lbox').scrollTop = 0; lsay('Tap what you think it was with.');
}
function shelfBelow() { // what it could have been comes first, with a yellow edge
  const S = G.S, on = listening(S), y = on ? guesses(S, on) : [], own = shelf(S).filter(i => i.fam !== 'lost').sort((a, b) => FAMS.indexOf(a.fam) - FAMS.indexOf(b.fam) || a.i - b.i), have = FAMS.filter(f => own.some(i => i.fam === f));
  $('lfams').innerHTML = `<button data-f="" class="${lfam ? '' : 'on'}">All</button>` + have.map(f => `<button data-f="${f}" class="${lfam === f ? 'on' : ''}" aria-label="${FAM[f][0]}"><span>${famIcon(f)}</span></button>`).join('');
  const one = i => `<button class="lt${on && wasDown(S, on, i.id) ? ' was' : ''}${y.includes(i.id) ? ' may' : ''}${bait === i.id ? ' on' : ''}" data-id="${i.id}"><span>${icon(i.id)}</span>${i.id}</button>`, l = own.filter(i => !lfam || i.fam === lfam), may = l.filter(i => y.includes(i.id)), rest = l.filter(i => !y.includes(i.id));
  $('lgrid').innerHTML = (may.length ? '<p class="lh may">It could be one of these</p>' : '') + may.map(one).join('') + (may.length && rest.length ? '<p class="lh">Everything else</p>' : '') + rest.map(one).join('');
}
const untie = () => { bait = null; const h = $('hole').firstChild; h.className = 'bait'; h.innerHTML = ''; };
function tie(id) {
  if (busy) return; if (bait === id) return go();
  bait = id; snd.pick(BY[id].fam); const h = $('hole').firstChild; h.className = 'bait'; h.innerHTML = icon(id); G.ink(h); void h.offsetWidth; h.className = 'bait tied';
  C.querySelectorAll('.lt').forEach(t => t.classList.toggle('on', t.dataset.id === id));
  const c = ropeCost(G.S); if (listening(G.S) && wasDown(G.S, listening(G.S), id)) return lsay(`<b>${id}?</b> You've already sent that one down and it wasn't right.`); lsay(`<b>${id}?</b> If you're right, it'll hold on.`, `<button class="btn" data-go ${G.S.coins < c ? 'disabled' : ''}>Send it down ${COIN}${c}</button>`);
}
// what a miss has taught, in plain words
const TOLD = r => r.near ? "It's the right kind of thing, though." : r.news === 'fam' ? 'The yellow line tells you what kind of thing it was.' : r.news === 'letter' ? "And now you've got the first letter as well." : r.text;
async function go() {
  if (busy || !bait) return; const S = G.S, id = bait, r = lower(S, id), h = $('hole').firstChild; if (r.type === 'poor') return lsay(`The rope costs ${r.c}, and you've only got ${S.coins}.`); if (r.type === 'again') { snd.no(); return lsay(r.text); }
  busy = 1; bait = null; if (r.type === 'sundry') { breath(0); return last(); } G.save(); lsay('Down it goes.'); h.className = 'bait gone'; for (let i = 0; i < 6; i++) tone(210 - i * 22, i * .13, .06, 'triangle', .13); await wait(calm ? 500 : 1500); if (C.hidden) return;
  if (r.type === 'none') { h.className = 'bait back'; tone(120, 0, .2, 'triangle', .16, 90); voices(r.hit); lsay(`<b>${say("It wasn't the {x}.", id)}</b> ${TOLD(r)}`); lfam = null; shelfBelow(); if (r.news) $('lbox').scrollTop = 0; await wait(500); h.className = 'bait'; h.innerHTML = ''; busy = 0; maybeDark(); return; }
  $('hole').classList.add('tight'); buzz([60, 40, 120]); tone(64, 0, 1.1, 'triangle', .3, 50); lsay(r.type === 'tug' ? 'The rope goes tight.' : r.other ? "It wasn't for this one, but somebody else has got hold of it." : here(G.S).DOWN.up[0]); await wait(r.type === 'tug' ? 2600 : r.other ? 1900 : 1100); $('hole').classList.remove('tight'); h.className = 'bait'; h.innerHTML = ''; busy = 0; if (C.hidden) return;
  if (r.type === 'tug') { lsay(r.text); return shelfBelow(); }
  const own = LOST[r.item][2]; lfam = null; G.reveal({ id: r.item, title: 'Lost, and found', name: r.item, line: BY[r.item].line + (own ? ' Somebody here has been missing it and will come in to ask for it.' : " There's no name on it, so it's yours to sell."), then: () => { voices(); shelfBelow(); $('lbox').scrollTop = 0; lsay(S.low.ask.length ? `The rope's a bit longer now, so it costs ${ropeCost(S)}. Tap what you think this one was with.` : still(S)); } }); melodyBit();
}
const melodyBit = () => { bar(found(G.S) % 8, .5, .2, { dark: 1, vol: .1 }); };
// once in a while the light goes, and something has changed places
// The light goes, and afterwards two of them sit in the wrong hole in the wall. In the list nobody moves, and the next tap puts them back
function maybeDark() { const L = G.S.low; if (dimmed || L.trips < 2 || L.ask.length < 2 || Math.random() > .16) return; dimmed = 1; busy = 1; setTimeout(() => { if (C.hidden) return; C.classList.add('out'); breath(0); tone(500, 0, .12, 'sine', .08, 120); lsay("The light's gone out."); setTimeout(() => { if (!C.hidden) { const o = L.ask.filter(x => x !== L.on); voices(); const [a, b] = o.map(x => $('eyes').querySelector(`[data-v="${x}"]`)); if (a && b) [a.className, b.className] = [b.className, a.className]; } }, 700); setTimeout(() => { if (C.hidden) return; C.classList.remove('out'); breath(1); lsay("There we are. Everything's more or less where it was."); busy = 0; }, 2600); }, 700); }
C.addEventListener('click', e => { const v = e.target.closest('[data-v]'); if (v) return listen(v.dataset.v); const t = e.target.closest('button'); if (!t) return; if (t.id === 'up') { if (!busy) up(); } else if (t.id === 'hole' || 'go' in t.dataset) go(); else if (t.classList.contains('lt')) tie(t.dataset.id); else if ('f' in t.dataset) { lfam = t.dataset.f || null; shelfBelow(); $('lbox').scrollTop = 0; } });
for (const ev of ['pointermove', 'pointerdown', 'touchmove']) C.addEventListener(ev, e => { const p = e.touches ? e.touches[0] : e, b = C.getBoundingClientRect(); light(p.clientX - b.left, p.clientY - b.top); }, { passive: true });

/* ---------- Nobody ---------- */
const over = (k, f) => then => { const S = G.S; S.seen.due = k; G.save(); f(S, (h, p) => { delete S.seen.due; G.save(); G.draw(); msg(h, p); then && then(); }); }; // until it is over the shop remembers that it is owed
const hood = over('hood', (S, done) => {
  const him = (e, m) => { LOOK.nob = 1; return FIGSHEET ? fig(e) : head('stranger', m); };
  scene([
    { text: 'You hold out your hands to him, with nothing in them.' }, { pic: cell(FACESHEET, 15), text: 'He takes it and turns it over. "It fits," he says.' }, { text: 'Then he takes down the hood.', go: () => tone(58, 0, 1.8, 'triangle', .24, 40), hold: 900 },
    { cls: 'black', text: '', hold: 1100 }, { pic: him('hood0', 0), text: 'There is nobody under it.', go: () => buzz([30, 60, 30]) }, { pic: him('hood', 0), text: "Then two eyes open, about where you'd expect them.", go: () => bar(0, 0, .3, { dark: 1 }) },
    { pic: him('hood', 0), text: '"He made me first," says Nobody. "He remembered the breath and forgot the rest."' }, { pic: him('hoodhappy', 1), text: '"You will find me all over your book, for I have been to every party in this village."' }
  ], () => done('Nobody', 'Try looking him up in that book of yours.'));
});
G.on.nothing = i => { nothing(G.S, i); hood(); };
const moved = over('body', (S, done) => { const b = icon(S.body); scene([{ pic: b, text: 'It takes him a while to find the sleeves when he climbs in.' }, { pic: b, move: 'wave', text: BODY[S.body], go: () => bar(1, 0, .24) }, { pic: b, text: '"There was one before you who could not hold anything," he says, "but now there are two of us who can hold a rope."' }, { text: '"He is still down there, you know. I was standing right beside him when he said five minutes."' }], () => done('', "There's one voice left in the cellar.")); });
G.on.nobody = r => G.S.body === r.item ? moved() : G.reveal({ face: 'stranger', title: 'Nobody', name: r.item, line: r.line });

/* ---------- five minutes ---------- */
const years = () => { const d = new Date(); return d.getFullYear() - 1887 - (d.getMonth() < 10 || (d.getMonth() === 10 && d.getDate() < 3) ? 1 : 0); };
function last() {
  const S = G.S, b = icon(S.body), him = pix('sundry', 'Sundry');
  scene([
    { pic: icon('Mud'), move: 'sink', text: 'You tie on the mud and let it down for a long time.', hold: 1600 }, { text: 'The rope goes tight.', go: () => { tone(60, 0, 1.4, 'triangle', .32, 46); buzz([80, 60, 160]); }, hold: 900 }, { text: "You pull, but it's far too heavy for one." },
    { pic: b, text: 'Nobody takes hold of the rope behind you.', hold: 900 }, { pic: b, move: 'pull', text: 'You pull again.' }, { cls: 'black', text: "Somebody's coming up the stairs, stopping on every step.", go: () => { for (let i = 0; i < 12; i++) tone(70 + i * 5, i * .42, .12, 'triangle', .3); }, hold: 5200 },
    { pic: pix('sundrylamp', 'Sundry'), text: '"I found the string," he says.', hold: 1200 }, { pic: him, text: 'He looks at the shelves and the awning and then for a long time at you.' }, { pic: him, text: '"You kept it open," he says.', hold: 1200 },
    { pic: pix('lampout', 'Candle'), text: '"I locked it behind me so that nothing down there could come up to you, and then the lamp went out again."' }, { pic: him, text: 'He asks what year it is. When you show him, he sits down on the top step.' },
    { pic: pix('parcel', 'Sundry'), text: 'After a while he gets up and takes the parcel from the floor.' }, { pic: pix('parceltied', 'Sundry'), text: 'He ties the string round it, properly, with a bow on top.', go: () => bar(2, 0, .3) }, { pic: him, text: '"It was your birthday," he says, "and I only went down for the string."', hold: 1200 },
    { pic: pix('parceltied', 'Sundry'), text: '"There\'s a name on it that you used to know. Can you read it? It\'s up there over your head."', go: naming, hold: 1e9 },
    { cls: 'warm', title: 'Mud', text: '"Yes," he says. "I made you one wet Tuesday because I had nobody to talk to."', go: () => { [0, 4, 7, 12, 16].forEach((n, i) => box(hz(n - 12), i * .09, 2.4, .13)); }, hold: 1500 },
    { cls: 'warm', pic: b, text: '"You had me," says Nobody.' }, { cls: 'warm', pic: fig('boots', S.got['The other boot'] ? 'The other boot' : 'Sundry'), text: S.got['The other boot'] ? "There's a yellow boot in the parcel that goes with the one you've had on the shelf for a while." : "There's a pair of yellow boots in the parcel." },
    { cls: 'warm', pic: him, text: '"So you can go out when it rains," he says.' }, { cls: 'warm', text: "You made the rain and you've never once stood in it.", hold: 1200 },
    ...rain(S)
  ], indoors());
}
// from the moment you go out the ending has happened, and the rest of it is owed
const indoors = then => () => { delete G.S.seen.due; G.save(); C.hidden ? G.draw() : up(); msg('', "He's gone to find you a chair."); then && then(); }, outside = then => scene(rain(G.S), indoors(then));
const rain = S => [
    { cam: [.46, .64, 2.7], cls: 'rainy', text: 'You go out.', go: () => { if (!S.end) ending(S); S.seen.due = 'rain'; G.save(); melody(.46, { chords: 1, whole: 1, vol: .14, len: 1.6 }, .4); }, hold: 2600 },
    { cam: [.46, .61, 3.3], cls: 'rainy', text: 'Nothing comes off.', hold: 2200 }, { cam: [.1, .295, 2.5], cls: 'rainy', text: '"Morning, Mud!" shouts Gudrun.', hold: 1500 }, { cam: [.23, .285, 2.7], cls: 'rainy', text: '"Morning, Mud," says Anton, as if he\'d known all along.', hold: 1100 },
    { cam: [.19, .65, 2.5], cls: 'rainy', text: "Little Ida asks if you're allowed to sit down now.", hold: 1500 }, { cam: [.76, .73, 2.5], cls: 'rainy', text: S.goose ? "The goose goes by and doesn't mention the coins." : "A goose goes by that wasn't even invited.", hold: 1500 },
    { cam: [.5, .39, 2.1], cls: 'rainy', text: "Nobody waves to you in the cloak he's put back on for the occasion.", hold: 1800 }, { cam: null, cls: 'rainy end', text: `Open again after ${years()} years and five minutes.`, hold: 4200 }
];
let asking = 0;
function naming() { asking = 1; app.classList.add('naming'); setTimeout(() => { if (asking) $('scene').querySelector('p').textContent = '"Look up," he says. "I painted it myself."'; }, 9000); }
/* ---------- the sign and the purse ---------- */
let taps = 0;
$('shopsign').addEventListener('click', e => {
  const w = e.target.closest('span')?.id, s = $('shopsign'), S = G.S;
  if (asking) { if (w === 'nMud') { asking = 0; app.classList.remove('naming'); $('nMud').classList.add('known'); return step(1); } if (w === 'nSun') { snd.no(); $('scene').querySelector('p').textContent = '"No," he says, "that one\'s me."'; } return; }
  if (!$('scene').className) { tone(700, 0, .3, 'triangle', .08); s.classList.remove('swing'); void s.offsetWidth; s.classList.add('swing'); if (++taps % 6 === 5) { s.classList.add('loose'); snd.no(); S.seen.nail = 1; G.save(); msg('', S.end ? "One nail has let go. He says he'll fix it in five minutes, and you look at each other." : "One nail has let go. The paint under the first word is newer than the rest, so it must've said only Sundry once."); } else if (s.classList.contains('loose')) { s.classList.remove('loose'); msg('', "You hang it straight again. It's been over your head this whole time."); } }
});
$('purse').addEventListener('click', () => { if (G.open || step) return; snd.coin(); msg('', Math.random() < .03 ? 'You flip a coin and it lands on its edge, so you leave it there.' : Math.random() < .5 ? 'You flip a coin and get heads.' : 'You flip a coin and get tails.'); });

/* ---------- small secrets. Nothing here happens by itself: it answers a tap ---------- */
for (const ev of ['touchend', 'click']) addEventListener(ev, G.wake, { once: true, capture: true });
const free = () => !document.hidden && !G.open && !G.sel && !step && C.hidden && $('shut').hidden && !$('reveal').className.includes('on') && !app.classList.contains('held');
const honk = () => { tone(330, 0, .16, 'sawtooth', .09, 240); tone(300, .2, .22, 'sawtooth', .09, 200); };
G.on.tapped = v => { // on the Village page
  const S = G.S;
  if (v === 'Goose') { honk(); if (S.coins < 6) return; S.goose++; S.coins += S.goose % 4 ? -1 : 5; G.save(); G.drawPurse(); $('viewsay').textContent = ODD.goose[(S.goose - 1) % 4]; }
  else if (v === 'Cat') { for (let i = 0; i < 14; i++) tone(48, i * .07, .06, 'sawtooth', .07); $('viewsay').textContent = next('cat', ODD.cat); }
  else if (v === 'Ghost' && !S.end) { fx('flicker'); tone(420, 0, .1, 'sine', .06, 90); $('viewsay').textContent = ODD.flicker[0]; }
};
$('grid').addEventListener('click', e => { const t = e.target.closest('.turned'); if (!t) return; t.classList.remove('turned'); e.stopPropagation(); tone(200, 0, .2, 'triangle', .14, 160); msg('', next('turned', ODD.turned)); }, true);
document.addEventListener('visibilitychange', () => { if (HELPER.waiting(G.S)) return; document.title = document.hidden && G.S.low.open && !G.S.end ? 'Nobody is minding the shop' : 'Mud and Sundry'; if (!document.hidden) { if (G.S.seen.open && $('shut').hidden && Date.now() - G.S.t > 18e6) morning(); else gone(G.S); } if (document.hidden) breath(0); else if (!C.hidden) breath(1); });

/* ---------- postcards ---------- */
const PLACES_ = ['', 'City', 'Rain', 'Desert', '', 'Mountain', '', 'Lighthouse']; // what is on the card, when it stands on the shelf
G.on.passage = () => {
  const S = G.S, n = Math.min(S.cards, POSTCARDS.length - 1), x = PLACES_[n]; S.cards = Math.min(POSTCARDS.length, S.cards + 1); G.save();
  scene([{ pic: icon('Ship'), move: 'sail', text: SETOFF[n], go: () => bar(4 + n % 4, 0, .3, { chords: 1 }) }, { pic: S.got[x] ? icon(x) : pix('postcard', 'Island'), hand: 1, text: POSTCARDS[n] }, { pic: pix('sundry', 'Sundry'), text: HOMECOMING[n] }], () => G.draw());
};
// he has been everywhere with you, and once you may hold the wheel
G.on.steer = () => { const S = G.S, ship = icon('Ship'), out = S.tow.length > 3 || Object.values(PLACE).some(p => p.TOW && openTo(p.id) && !S.tow.includes(p.id)); S.seen.steer = 1; G.save(); scene([{ pic: ship, text: STEER[0] }, { pic: ship, move: 'sail', text: STEER[1], go: () => bar(0, 0, .3, { chords: 1 }) }, { text: STEER[2], go: () => tone(90, 0, 1.6, 'triangle', .16, 60), hold: 900 }, { text: STEER[out ? 4 : 3] }], () => G.draw()); };
const fare = S => home(S) && S.end && !nextCrate(S) && S.coins >= PASSAGE && S.cards < POSTCARDS.length; // the boat has something for you, also when the hold is empty
document.addEventListener('DOMContentLoaded', () => { const dots = G.on.dots, boat = () => fare(G.S) && $('nBoat').classList.add('dot'); G.on.dots = () => { dots?.(); queueMicrotask(boat); }; boat(); });

/* ---------- what can wait until the shop stands there ---------- */
const later = f => document.readyState === 'complete' ? f() : addEventListener('load', f, { once: true }), art = G.fetchArt; G.fetchArt = () => later(art);
// the letters have come after the words: measure once more, if nobody has touched anything
if (document.fonts.status !== 'loaded') { let touched = 0; for (const ev of ['touchstart', 'pointerdown', 'keydown']) addEventListener(ev, () => { touched = 1; }, { once: true, capture: true, passive: true }); document.fonts.ready.then(() => { if (touched || step) return; const m = $('msg'), t = m.innerHTML; G.draw(); m.innerHTML = t; }); }
/* ---------- two columns: a phone on its side, a tablet and a laptop (wide.css) ---------- */
const WIDE = matchMedia('(min-width:600px),(orientation:landscape) and (min-width:560px)');
const fitSay = () => { if (app.classList.contains('fold') && !WIDE.matches) return; for (const e of $('folk').querySelectorAll('.say')) { e.classList.remove('much', 'most'); e.style.fontSize = ''; for (const c of ['much', 'most']) if (e.offsetTop < 0) e.classList.add(c); for (let z = 11; z > 9 && e.offsetTop < 0; z -= .5) e.style.fontSize = z + 'px'; } }; // smaller letters until the words stay under the awning
new MutationObserver(() => { if (WIDE.matches) fitSay(); }).observe($('folk'), { childList: true, subtree: true }); addEventListener('resize', fitSay); $('folk').addEventListener('transitionend', e => { if (e.target === $('folk') && WIDE.matches) fitSay(); });
$('stall').addEventListener('touchend', e => { if (WIDE.matches) e.stopImmediatePropagation(); }, { capture: true }); // there is nothing to fold away here, so a finger that slides over the customers does nothing

document.body.addEventListener('touchstart', () => {}, { passive: true }); // without this no button gives under the finger in Safari
$('body').addEventListener('click', e => { const h = e.target.closest('[data-hung]')?.dataset.hung; if (h && SCENES[h] && !step) { snd.pick(); scene([{ photo: h, cam: null, cls: h === 'finale' ? 'rainy end' : 'end', text: '' }]); } }); // a picture in the book can be looked at

Object.assign(G, { pix, buzz, next, lineFor, unlock, melody, bar3: bar, breath, free, camera, hz, TUNES, cues: f => step && step(f) }); G.scene = scene; Object.defineProperty(G, 'staged', { get: () => !!step }); /* staged: a story is up */ G.up = up; G.finale = last; G.down = down;
console.log('%cBack in 5 minutes. S.', 'font:28px cursive;color:#1e4aa8'); console.log("You're looking behind the shelf. Nobody ever comes here.");
if ('serviceWorker' in navigator && location.protocol === 'https:') later(() => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
