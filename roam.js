// The shop on the move: the rope, the machine, the net and the lamp, and the closed shops.
// Words are in kin.js and in the file of each place, rules in engine.js.
{
const G = window.__game, { $, app, calm, msg, tone, snd, box, scene, bar3: bar, hz, next, buzz, fx } = G, wait = ms => new Promise(r => setTimeout(r, ms));
const pic2 = fig2, has2 = n => !!fig2(n); // left out until it is painted

/* ---------- one thing alone: a small sign beside the families ---------- */
const NAMES = { city: 'Take apart', sea: 'Net', night: 'Lamp' };
let working = 0, dim = 0, dimT = 0;
G.on.floor = () => {
  const S = G.S, a = $('alone'), x = $('across'), P = here(S), w = NAMES[S.place], net = S.net, state = net ? net.left > 0 ? 'out' : 'ready' : '';
  a.hidden = !w || (S.place === 'sea' && !BOATS.open(S)); if (w && a.dataset.k !== S.place + state) { a.dataset.k = S.place + state; a.className = state; a.innerHTML = (pic2('alone-' + S.place + (state && has2('alone-' + S.place + '-' + state) ? '-' + state : '')) || `<b>${state === 'ready' ? 'Haul in' : w}</b>`); a.setAttribute('aria-label', w); }
  x.hidden = !P.ACROSS; if (P.ACROSS) { const n = kin(S).includes(S.place), k = S.place + n; if (x.dataset.k !== k) { x.dataset.k = k; x.className = (pic2('across-' + S.place + (n ? '-open' : '')) ? 'pic ' : 'plain ') + S.place + (n ? ' open' : ''); x.innerHTML = pic2('across-' + S.place + (n ? '-open' : '')) || `<b><s>${n ? P.ACROSS.name : ''}</s> &amp; Sundry</b><i></i>`; } }
  x.classList.toggle('dot', !x.hidden && doorNews(S)); if (P.ACROSS) x.setAttribute('aria-label', up2(kin(S).includes(S.place) ? P.ACROSS.name : P.ACROSS.sign));
  const T = $('shopsign'), all = S.table ? '1' : ''; if ((T.dataset.all || '') !== all) { if (all) T.dataset.all = 1; else delete T.dataset.all; T.innerHTML = `<span id="nMud">Mud</span>${all ? '<em>, Soot, Salt, Dust</em>' : ''}&nbsp;&amp;&nbsp;<span id="nSun">Sundry</span>`; } // the captain had it repainted
};
const up2 = t => t[0].toUpperCase() + t.slice(1);
const clunk = () => { for (let i = 0; i < 5; i++) tone(120 - i * 9, i * .11, .08, 'square', .09); tone(60, .6, .4, 'triangle', .28, 40); buzz([30, 40, 30, 40, 80]); };
G.on.alone = async () => {
  const S = G.S, id = G.sel, A = here(S).ALONE; if (working) return;
  if (S.place === 'night') return lamp();
  if (S.place === 'sea') {
    if (S.net && S.net.left > 0) return msg('The net', A.wait[Math.min(2, Math.floor((9 - S.net.left) / 3))]);
    if (S.net) { const r = haul(S); working = 1; $('alone').classList.add('busy'); for (let i = 0; i < 6; i++) tone(150 + i * 26, i * .09, .06, 'triangle', .14); await wait(calm ? 100 : 700); working = 0; $('alone').classList.remove('busy'); G.save(); G.on.floor(); if (r.type === 'new') return G.gained(r.from, r); snd.miss(); return msg(r.from, r.text); }
    if (!id) return msg('The net', A.how);
    if (BY[id].at !== S.place) return msg('', pick(A.abroad)); if (S.was[id] && !itches(S, id)) return msg('', pick(A.again));
    cast(S, id); G.save(); G.fly($('w0'), $('alone'), icon(id), 40, 320, () => { fx('rain'); tone(300, 0, .3, 'sine', .14, 90); }); G.drop(); G.on.floor(); return msg('Over the side', A.cast);
  }
  if (!id) return msg('The machine', `${A.what} It costs ${aloneCost(S)}.`);
  const r = alone(S, id); if (r.type === 'poor' || r.type === 'no') { snd.no(); return msg('The machine', r.text); }
  working = 1; G.save(); G.fly($('w0'), $('alone'), icon(id), 40, 260); G.drop(); G.drawPurse(); clunk(); $('alone').classList.add('busy'); msg('', A.working); await wait(calm ? 200 : 1050); $('alone').classList.remove('busy'); working = 0;
  if (r.type === 'new') return G.gained(id, r); snd.miss(); msg(id, r.text);
};
$('alone').addEventListener('click', () => G.on.alone());

/* ---------- the lamp: the shelf in the dark, where some things look like something else ---------- */
function lampUp(quiet) { if (!dim) return; dim = 0; clearTimeout(dimT); delete G.S.dim; app.classList.remove('dim'); G.dimWheel(0); $('grid').querySelector('.extra')?.remove(); G.breath(0); if (!quiet) { tone(500, 0, .12, 'sine', .08, 900); msg('', next('lampup', here(G.S).ALONE.up)); } G.drawShelf(); }
function lamp() {
  const S = G.S, A = here(S).ALONE, c = lampCost(S); if (dim) return lampUp(); if (S.coins < c) return msg('The lamp', A.poor);
  G.drop(); S.coins -= c; dim = 1; Object.defineProperty(S, 'dim', { value: 1, configurable: true, enumerable: false }); G.save(); G.drawPurse(); G.drawShelf(); app.classList.add('dim'); G.dimWheel(1); $('shelf').scrollTop = 0; msg('', next('lampturn', A.turn));
  if (Math.random() < .12 && count(S) > 30) setTimeout(() => { if (!dim) return; const e = document.createElement('button'), g = $('grid'); e.className = 't extra'; e.innerHTML = `<span>${G.pix('eyes2') || ''}</span><span></span>`; g.insertBefore(e, g.children[Math.min(g.children.length, 6 + Math.random() * 9 | 0)] || null); }, 2600);
  G.lampLow = () => { if (!dim) return; if (!quiet_) { quiet_ = 1; G.breath(1); tone(420, 0, .5, 'sine', .1, 70); msg('', next('lamp', A.what2)); } burn(); }; let quiet_ = 0; burn();
}
const burn = () => { clearTimeout(dimT); dimT = setTimeout(() => lampUp(), 15000); }; // it burns for a quarter of a minute after you have let go of it
G.on.dark = async (id, el) => {
  const S = G.S, A = here(S).ALONE; if (working) return; if (el.classList.contains('extra')) { S.seen.extra = 1; tone(58, 0, 1.6, 'triangle', .3, 38); buzz([80, 40, 200]); el.classList.add('gone'); working = 1; await wait(500); working = 0; lampUp(1); G.save(); return msg('', A.extra); }
  if (G.street.D && G.street.D.h >= .5) return msg('', next('lampturn', A.turn));
  const r = alone(S, id); if (r.type !== 'new') { tone(130, 0, .2, 'triangle', .12, 100); el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); return msg('', say(r.text, id)); }
  working = 1; clearTimeout(dimT); G.save(); el.classList.add('turning'); tone(70, 0, 1.2, 'triangle', .26, 52); buzz([50, 60, 120]); setTimeout(() => { el.firstChild.innerHTML = icon(r.items[0]); }, calm ? 0 : 520); await wait(calm ? 300 : 1300); el.classList.remove('turning'); el.firstChild.innerHTML = icon(id); working = 0; lampUp(1); G.gained(id, r);
};
$('grid').addEventListener('click', e => { const t = e.target.closest('.extra'); if (t) { e.stopPropagation(); G.on.dark('', t); } }, true);

/* ---------- the rope ---------- */
const placeTune = (p, n = 8, beat = .34, o = {}) => { let at = .2; for (let i = 0; i < n; i++) at = bar(i, at, beat, { tune: p, vol: .1, ...o }); };
G.on.go = (to, then) => { // then: what comes when the shop has got there
  const S = G.S, P = PLACE[to], first = !S.at[to]; lampUp(1); const sea = SCENES.tow ? { photo: 'tow', cls: 'low' } : { pic: icon('Boat'), move: 'sail' };
  const look = (x, y, z) => SCENES.tow ? { cam: [x, y, z] } : {}; // never a camera without its own picture: without one it shows the last picture of the village
  const box = first && P.BOX && S.tow.length === 2 ? P.BOX.map(dressUp) : [];
  const list = first ? [
    { ...sea, ...look(.3, .5, 1.6), text: S.tow.length === 2 ? 'The captain ties a rope round the shop. You hold on to the shelves while two of the things on them hold on to you.' : 'You know where to hold by now when the captain ties on the rope.', hold: 900, go: () => { tone(98, 0, 1.8, 'sawtooth', .1); tone(74, .1, 1.8, 'sawtooth', .1); } }, ...box,
    { ...sea, ...look(.68, .36, 1.45), text: P.CROSSING, hold: 1200, go: () => placeTune(to) }, { title: P.name, text: P.ARRIVE, cls: 'at-' + to, hold: 1200 }
  ] : [{ ...sea, ...look(.5, .5, 1.3), title: P.name, text: next('back' + to, P.BACK), cls: SCENES.tow ? 'low' : 'at-' + to, hold: 500, go: () => placeTune(to, 4) }];
  scene(list, () => { G.reset(); $('grid').textContent = ''; travel(S, to); document.documentElement.classList.add('moved'); G.save(); G.draw(); $('shelf').scrollTop = 0; G.fetchArt(); app.classList.remove('arrive'); void app.offsetWidth; app.classList.add('arrive'); if (first) msg(P.name, P.FIRSTTIP || 'There are four new things on the shelf.'); then && then(); });
};

/* ---------- the closed shop ---------- */
const D = $('door'); let leaving = null, stop = null;
function door() {
  const S = G.S, A = here(S).ACROSS, id = G.sel; leaving = id && BY[id].fam !== 'lost' ? id : null; if (G.sel) G.drop();
  const was = S.seen['door' + S.place], r = across(S, null), open = r.type === 'done', bg = SCENES[(open ? 'kin_' : 'door_') + S.place];
  D.dataset.place = S.place; D.className = (bg ? 'painted ' : 'bare ') + (open ? 'open' : ''); D.innerHTML = `<div class="front2" ${bg ? `style="background-image:url(${bg})"` : ''}><b class="sign2"><s>${open ? A.name : ''}</s> &amp; Sundry</b><div id="pane"></div>${open ? '' : `<span class="note hand">Back in<br>5 minutes</span>`}</div><p id="dsay" aria-live="polite"></p><div id="dbtn"></div>`;
  D.hidden = false; void D.offsetWidth; D.classList.add('on'); tone(66, 0, 1.4, 'triangle', .16, 50); if (!open) G.breath(1);
  if (!was) { S.seen['door' + S.place] = 1; G.save(); let i = 0; const go = () => { dsay(A.first[i++], i < A.first.length ? '<button class="btn" data-more>Go on</button>' : null); D.onmore = go; }; return go(); }
  if (open) return dsay(next('open' + S.place, A.open)); if (r.type === 'wait') return dsay(next('idle' + S.place, A.idle));
  if (['ask', 'touch'].includes(r.type)) { S.seen['step ' + S.place] = S.sib[S.place] || 0; G.save(); }
  if (r.type === 'ask') return dsay(r.step.say, null, leaving ? '' : A.bare || ACROSS.city.bare); dsay(r.step.say, `<button class="btn" data-touch>${{ wipe: 'Wipe the glass', signal: 'Take the lamp', still: 'Stand still' }[r.step.touch]}</button>`);
}
function dsay(t, b, more) { const p = $('pane'), w = D.classList.contains('painted') && !D.classList.contains('open') && (t.match(/\b[A-Z][A-Z' ,.?]{7,}(?![a-z])/g) || []).map(x => x.replace(/([.?]) [AI] *$/, '$1').replace(/[, ]+$/, '')).join(' '); p.innerHTML = w ? `<span class="under says hand">${w}</span>` : ''; p.classList.toggle('live', !!w); // what is written on the glass is on the glass
  $('dsay').textContent = t; if (more) { const m = document.createElement('small'); m.textContent = more; $('dsay').append(m); } $('dsay').style.animation = 'none'; void $('dsay').offsetWidth; $('dsay').style.animation = ''; $('dbtn').innerHTML = (b ?? (leaving ? `<button class="btn red" data-leave><span>${icon(leaving)}</span>Leave it here</button>` : '')) + '<button class="btn" data-home>Back to the shop</button>'; }
function doorShut(then) { stop && stop(); stop = null; G.breath(0); D.classList.remove('on'); setTimeout(() => { D.hidden = true; D.innerHTML = ''; }, calm ? 0 : 350); G.draw(); then && then(); }
G.on.across = door; $('across').addEventListener('click', door);
D.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const S = G.S, A = here(S).ACROSS;
  if ('home' in b.dataset) return doorShut(); if ('more' in b.dataset) return D.onmore();
  if ('touch' in b.dataset) return play(across(S, null).step);
  if ('leave' in b.dataset) {
    const id = leaving, r = across(S, id); leaving = null; G.save(); tone(200, 0, .1, 'triangle', .2, 120); if (r.type === 'wait' || r.type === 'touch') return dsay(A.nobody);
    if (r.type === 'no') { snd.no(); return dsay(r.step.no); } if (r.step.pays) { S.coins += r.step.pays; G.drawPurse(); G.save(); snd.coin(); } if (S.sib[S.place] >= A.steps.length) return out(r.step.yes); dsay(r.step.yes); bar(S.sib[S.place], .3, .3, { dark: 1, vol: .1 });
  }
});
// somebody comes out
function out(before) {
  const S = G.S, A = here(S).ACROSS, p = S.place, list = (before ? [{ text: before }] : []).concat(A.scene(S)); if (S.folk[A.who]) S.folk[A.who].met = 1; G.save();
  doorShut(() => scene(list.map(dressUp), () => { G.save(); G.draw(); msg(A.name, pick(A.open)); }));
}
const note = t => `<span class="note2 hand">${t}</span>`;
function dressUp(s) {
  const o = { ...s }; if (s.photo && !SCENES[s.photo]) { delete o.cam; delete o.photo; o.cls = s.cam === null ? 'warm' : ''; } else if (s.photo && !/low/.test(s.cls || '')) o.cls = (s.cls || '') + ' low'; if (s.big) o.pic = `<b class="bright">${s.big}</b>`; if (s.fig) o.pic = pic2(s.fig) || (FIGS.includes(s.fig) ? fig(s.fig) : G.kinface(s.fig)); if (s.nobody) o.pic = G.S.body ? icon(G.S.body) : fig('hood'); if (s.note) o.pic = note(s.note);
  o.go = () => { if (s.low) { tone(58, 0, 1.8, 'triangle', .24, 40); buzz([40, 60, 90]); } if (s.tune) placeTune(G.S.place, 4, .34, { chords: 1 }); if (s.quartet) quartet(s.quartet); if (s.steps) for (let i = 0; i < 12; i++) tone(70 + i * 5, i * .16, .09, 'triangle', .2); s.go && s.go(); };
  return o;
}
G.kinface = f => { const who = f.replace('smile', ''); return `<span class="kin ${who}">${PEOPLE.find(p => p.id === who) ? head(who, f.endsWith('smile') ? 1 : 0) : ''}</span>`; };
G.dressUp = dressUp;
// the four tunes on top of each other, one more for every line
let q0 = 0, voices = 0;
function quartet(n) {
  const T = ['home', 'city', 'sea', 'night'], beat = .4, len = 3 * beat, ac = G.ac; if (!ac) return; if (n === 1) { q0 = ac.currentTime + .1; voices = 0; }
  while (voices < n) { const v = T[voices++], now = ac.currentTime - q0, from = Math.max(0, Math.ceil(now / len)); for (let i = from; i < 48; i++) bar(i, q0 + i * len - ac.currentTime, beat, { tune: v, whole: 1, chords: v === 'home', vol: { home: .1, city: .12, sea: .1, night: .055 }[v] }); }
}

/* ---------- three ways of touching somebody ---------- */
function play(step) { stop && stop(); $('dbtn').innerHTML = '<button class="btn" data-home>Back to the shop</button>'; ({ wipe, signal, still })[step.touch](step); }
function done(step) { stop && stop(); stop = null; const S = G.S; stepOver(S); G.save(); if (S.sib[S.place] >= here(S).ACROSS.steps.length) return setTimeout(() => out(), 500); dsay(step.after); if (step.wrote) { $('pane').innerHTML = `<span class="under says hand">${step.wrote}</span>`; $('pane').classList.add('live'); } bar(S.sib[S.place], .3, .3, { dark: 1, vol: .1 }); }
function wipe(step) {
  const p = $('pane'), c = document.createElement('canvas'), W = c.width = p.clientWidth * 2, H = c.height = p.clientHeight * 2, x = c.getContext('2d', { willReadFrequently: true }); $('dsay').textContent = 'Use your finger.';
  p.innerHTML = `<span class="under hand">${step.under}</span><span class="palm">${pic2('blackhand') || icon('A small clay hand')}</span>`; p.append(c); p.classList.add('live'); x.fillStyle = '#0b0b0e'; x.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${60 + i % 40},${58 + i % 30},${64},.16)`; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, 6 + Math.random() * 30, 0, 7); x.fill(); }
  x.globalCompositeOperation = 'destination-out'; x.lineCap = 'round'; x.lineWidth = W * .16; let last = null, n = 0, over = 0;
  const at = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) * 2, (e.clientY - b.top) * 2]; };
  const move = e => { if (!last || over) return; const q = at(e); x.beginPath(); x.moveTo(...last); x.lineTo(...q); x.stroke(); last = q; if (++n % 6 === 0) { tone(700 + Math.random() * 500, 0, .05, 'sine', .03); const d = x.getImageData(0, 0, W, H).data; let k = 0, t = 0; for (let i = 3; i < d.length; i += 4 * 97) { t++; if (d[i] < 60) k++; } if (k / t > .55) { over = 1; c.style.opacity = 0; hold(step); } } };
  c.addEventListener('pointerdown', e => { last = at(e); c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', move); c.addEventListener('pointerup', () => { last = null; });
  stop = () => { p.innerHTML = ''; p.classList.remove('live'); };
}
function hold(step) { // put your hand where the other one is, and leave it there
  const p = $('pane'), palm = p.querySelector('.palm'); let t = 0, down = 0, raf; $('dsay').textContent = step.hold; p.classList.add('hand'); setTimeout(() => p.querySelector('canvas')?.remove(), 500);
  const tick = () => { if (!down) return; const q = Math.min(1, (performance.now() - t) / 3200); palm.style.setProperty('--q', q); if (q >= 1) { down = 0; buzz([60, 40, 160]); $('dsay').textContent = ''; return done(step); } if (Math.random() < .06) buzz(12); raf = requestAnimationFrame(tick); };
  const start = e => { e.preventDefault(); if (down) return; down = 1; t = performance.now(); tone(98, 0, 3.2, 'sine', .16); tick(); }, end = () => { if (!down) return; down = 0; cancelAnimationFrame(raf); palm.style.setProperty('--q', 0); $('dsay').textContent = 'Stay a little longer.'; };
  palm.addEventListener('pointerdown', start); palm.addEventListener('contextmenu', e => e.preventDefault()); for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) palm.addEventListener(ev, end);
}
function signal(step) { // short and long, the way the light does it
  const p = $('pane'); let round = 0, slow = 1, mine = [], live = 0, t0 = 0, dead = 0; p.classList.add('live'); p.innerHTML = '<span class="beam2"></span>'; $('dbtn').innerHTML = '<button class="lampkey" aria-label="Your lamp"><i></i></button><button class="btn" data-home>Back to the shop</button>';
  const b = p.firstChild, k = $('dbtn').firstChild, flash = async (el, long) => { el.classList.add('lit'); tone(long ? 392 : 523, 0, long ? .6 : .18, 'sine', .14); await wait((long ? 700 : 220) * slow); el.classList.remove('lit'); await wait(260 * slow); };
  const show = async () => { live = 0; k.disabled = true; await wait(700); for (const x of step.rounds[round]) { if (dead) return; await flash(b, x); } if (dead) return; mine = []; live = 1; k.disabled = false; $('dsay').textContent = 'Your turn now. Tap for short and hold for long.'; };
  const down = e => { e.preventDefault(); if (!live || t0) return; t0 = e.timeStamp; k.classList.add('lit'); }, up = e => { // the time of the finger, not of a busy phone
    if (!t0) return; const long = e.timeStamp - t0 > 330 ? 1 : 0; t0 = 0; k.classList.remove('lit'); tone(long ? 392 : 523, 0, long ? .3 : .14, 'sine', .12); mine.push(long); const want = step.rounds[round];
    if (mine[mine.length - 1] !== want[mine.length - 1]) { live = 0; k.disabled = true; slow = Math.min(1.8, slow + .3); $('dsay').textContent = 'The light waits a bit and then says it again, slower.'; return setTimeout(show, 900); }
    if (mine.length === want.length) { live = 0; k.disabled = true; slow = 1; if (++round >= step.rounds.length) { b.classList.add('lit', 'glad'); return setTimeout(() => done(step), 900); } $('dsay').textContent = "Yes! There's more."; setTimeout(show, 700); }
  };
  k.addEventListener('pointerdown', down); addEventListener('pointerup', up); k.addEventListener('contextmenu', e => e.preventDefault()); $('dsay').textContent = 'Watch the light.'; show(); stop = () => { dead = 1; removeEventListener('pointerup', up); p.innerHTML = ''; p.classList.remove('live'); };
}
function still(step) { // hands off
  const p = $('pane'); let t = performance.now(), raf, said = 0; p.classList.add('live'); p.innerHTML = `<div class="motes">${Array.from({ length: 70 }, (_, i) => `<i style="--x:${Math.random() * 100}%;--y:${Math.random() * 100}%;--tx:${50 + Math.sin(i * 2.4) * 17 * Math.sqrt(i / 70)}%;--ty:${58 + Math.cos(i * 2.4) * 34 * Math.sqrt(i / 70)}%;--k:${i / 70}"></i>`).join('')}</div><span class="grown">${step.ms > 15000 ? G.kinface('dust') : ''}</span>${step.wrote ? `<span class="under says hand wrote">${step.wrote}</span>` : ''}`; $('dbtn').style.visibility = 'hidden'; const LINES = ["Don't touch anything.", 'Good.', "Something's settling.", 'Try not to breathe on it.'];
  const el = p.firstChild, tick = () => { const q = Math.min(1, (performance.now() - t) / step.ms); p.style.setProperty('--q', q); const n = Math.min(3, Math.floor(q * 4)); if (n !== said) { said = n; $('dsay').textContent = LINES[n]; tone(196 + n * 40, 0, 1.4, 'sine', .05); } if (q >= 1) return done(step); raf = requestAnimationFrame(tick); };
  const moved = e => { if (performance.now() - t < 700) return; t = performance.now(); said = 0; p.style.setProperty('--q', 0); tone(900, 0, .3, 'sine', .05, 200); $('dsay').textContent = "It's all over the floor again because you moved."; el.classList.remove('blown'); void el.offsetWidth; el.classList.add('blown'); };
  $('dsay').textContent = LINES[0]; for (const ev of ['pointerdown', 'pointermove', 'keydown']) addEventListener(ev, moved, true); tick();
  stop = () => { cancelAnimationFrame(raf); for (const ev of ['pointerdown', 'pointermove', 'keydown']) removeEventListener(ev, moved, true); $('dbtn') && ($('dbtn').style.visibility = ''); p.innerHTML = ''; p.classList.remove('live'); };
}

/* ---------- pictures in the book ---------- */
const again = { kin_city: 'The black shop', kin_sea: 'The white shop', kin_night: 'The open shop', quay: 'The quay', table: 'The table' };
G.on.pictures = S => { const l = Object.keys(again).filter(k => SCENES[k] && (k.startsWith('kin_') ? kin(S).includes(k.slice(4)) : S.table)); return l.map(k => `<h3>${again[k]}</h3><button class="hung" data-hung="${k}" aria-label="${again[k]}" style="background-image:url(${SCENES[k]})">${k.startsWith('kin_') ? `<b class="onsign ${k}"><span>${PLACE[k.slice(4)].ACROSS.name}</span> &amp; Sundry</b>` : ''}</button>`).join(''); };

G.draw(); G.on.begin(); G.fetchArt();
}
