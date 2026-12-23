// Screen, touch, sound and saving. The rules are in engine.js.
{
const $ = id => document.getElementById(id), app = $('app'), SAVE = 'mud-and-sundry';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let S, sel = null, fam = null, famByClue = false, result = null, run = 0, open = null, sure = 0, busy = [0, 0, 0], shownCoins = -1, pending = null;
const G = window.__game = { on: {} }; // what stage.js needs from here, and what it hooks into
let mute = false; try { mute = localStorage.getItem(SAVE + '-mute') === '1'; } catch (e) {}

/* ---------- saving: this browser at once, the account a little later ---------- */
let cloud = null, cloudT = 0;
// iPhones throw away what a page has saved when it has not been used for a week, unless it is on the home screen
const onHome = matchMedia('(display-mode: standalone)').matches || navigator.standalone, iphone = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
addEventListener('click', () => { try { navigator.storage?.persist?.().catch(() => {}); } catch (e) {} }, { once: true });
// A new version never touches a shop before a copy of it lies safely beside it. Two copies, the newest first
const COPY = [SAVE + '-copy1', SAVE + '-copy2'], WONT = SAVE + '-wont'; let locked = null; // locked: a shop that would not open. Nothing is written while it is set
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, bin = k => { try { localStorage.removeItem(k); } catch (e) {} };
const put = (k, t) => { try { localStorage.setItem(k, t); return true; } catch (e) { return false; } };
function spare(raw) { const a = read(COPY[0]); if (!raw || raw === a) return; if (a) { bin(COPY[1]); put(COPY[1], a); } if (!put(COPY[0], raw)) { bin(COPY[1]); put(COPY[0], raw); } }
function load() {
  const raw = read(SAVE); if (!raw) return null;
  try { const s = JSON.parse(raw); if (s.v !== 1) throw 0; if (s.ed !== EDITION) spare(raw); return fix(s); } catch (e) { locked = raw; return null; }
}
const code = raw => 'MUD' + btoa(unescape(encodeURIComponent(raw)));
let warned = 0;
let toasts = [], toasting = 0; // only for what cannot wait: that nothing is being saved
function toast() {
  if (toasting || !toasts.length) return; toasting = 1; const [h, p] = toasts.shift(), t = $('toast');
  t.innerHTML = `<b>${h}</b> <span>${p}</span>`; t.classList.add('on'); tone(660, 0, .1); tone(990, .1, .22);
  setTimeout(() => { t.classList.remove('on'); setTimeout(() => { toasting = 0; toast(); }, 350); }, 3400);
}
function save() {
  if (newDeeds(S).length) setTimeout(drawPurse, 1100); // the book gets a dot, and says the rest when it is opened
  if (locked) return; const t = JSON.stringify(S);
  if (!put(SAVE, t)) { COPY.forEach(bin); if (!put(SAVE, t) && !warned) { warned = 1; setTimeout(() => cloud || G.toast('Nothing is being written down', 'This browser has no room, or will not let the shop use it.'), 9000); } }
  if (cloud && !cloudT) cloudT = setTimeout(push, 4000);
}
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
}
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
// something out of the ground that still has something to say, or that the bench has not settled
const puzzle = x => { const b = yard(S) && S.got.Museum && BENCH[x] && S.bench[x] !== 1; return stirs(S, x) ? 'Something on this shelf knows it.' + (b ? ' So might the bench out the back.' : '') : b ? 'Nobody knows what it was for. The bench is out the back.' : ''; };
const tiles = {}, rule = document.createElement('p'); rule.className = 'rule'; rule.textContent = 'Nothing new left in these. Still good to sell.';
function tile(id) {
  if (tiles[id]) return tiles[id];
  const b = document.createElement('button'); b.className = 't'; b.dataset.id = id;
  b.innerHTML = span(id) + `<span>${id}</span>`; return tiles[id] = b;
}
function drawShelf(fresh) {
  const g = $('grid'), own = shelf(S).filter(i => !(pending && pending.includes(i.id)) && (!fam || (fam[0] === '@' ? (S.good[fam.slice(1)] || {})[i.id] : i.fam === fam))).sort((a, b) => FAMS.indexOf(a.fam) - FAMS.indexOf(b.fam) || a.i - b.i);
  // things with something left to give come first, the finished ones wait below a line, still for sale
  const on = [], off = []; own.forEach(i => (((left(S, i.id)[1] || puzzle(i.id)) && !(seen && seen.has(i.id))) || i.at !== S.place ? on : i.fam === 'lost' && LOST[i.id][2] ? on : off).push(i)); const all = off.length && on.length ? [...on, null, ...off] : own;
  rule.textContent = kept ? `Already tried with ${kept}, or nothing new left.` : 'Nothing new left in these. Still good to sell.';
  all.forEach((it, n) => {
    if (!it) { if (g.children[n] !== rule) g.insertBefore(rule, g.children[n] || null); return; }
    const b = tile(it.id), c = S.clue[it.id], no = c && S.hint[it.id] !== it.id && wrong(S, it.id), mark = c ? c + (no || '') : '';
    if (g.children[n] !== b) g.insertBefore(b, g.children[n] || null);
    b.classList.toggle('on', sel === it.id);
    b.classList.toggle('was', !!sel && (!!S.tried[key(sel, it.id)] || !!S.mixes[key(sel, it.id)]));
    b.classList.toggle('done', it.fam !== 'lost' && it.at === S.place && !left(S, it.id)[1] && !puzzle(it.id));
    b.classList.toggle('far', it.at !== S.place && !INVENT.includes(it.id)); b.classList.toggle('off', asleep(S, it.id)); b.classList.toggle('itch', S.place === 'night' && itches(S, it.id));
    b.classList.toggle('fresh', !!S.fresh[it.id]);
    b.classList.toggle('may', !!sel && could(S, sel, it.id));
    if ((b._c || '') !== mark) { b._c = mark; b.querySelector('.clue')?.remove(); if (c) b.insertAdjacentHTML('beforeend', `<span class="clue${no ? ' no' : ''}">${famIcon(c)}</span>`); }
    if (fresh === it.id) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  });
  while (g.children.length > all.length) g.lastChild.remove();
  $('floor').hidden = !!fam; foldKnob();
}
let famKey;
repOf = f => S && (S.rep[f] || S.trunk.find(x => BY[x].fam === f));
function drawFams() {
  reps(S);
  const have = FAMS.filter(f => shelf(S).some(i => i.fam === f)), k = have.join();
  if (k !== famKey) { famKey = k; $('fams').innerHTML = `<button data-f="">All</button>` + have.map(f => `<button data-f="${f}" aria-label="${FAM[f][0]}"><span>${famIcon(f)}</span></button>`).join(''); }
  for (const b of $('fams').children) b.classList.toggle('on', (b.dataset.f || null) === fam);
}
function drawVisitor(i, come) {
  const v = S.vis[i], el = $('folk').children[i], mood = v.left <= 2 ? -1 : 0;
  el.className = 'v' + (come ? ' come' : '') + (v.any || v.want ? ' special' : ''); el.dataset.p = v.p + v.tag;
  el.innerHTML = `<div class="say${v.text.length + (v.back ? 14 : 0) > 84 ? ' much' : ''}">${v.back ? `<span class="back">${icon(v.back)}</span>` : ''}${v.text}</div><div class="face">${head(v.p, mood)}</div>`;
  el.setAttribute('aria-label', PEOPLE.find(p => p.id === v.p).name + ': ' + v.text); drawPips(i); unread(i);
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
function drawPurse() {
  G.on.dots?.();
  if (shownCoins === S.coins) return;
  const from = shownCoins < 0 ? S.coins : shownCoins, to = S.coins, t0 = performance.now(); shownCoins = to;
  const p = $('purse'); if (!p.firstChild) p.innerHTML = COIN + '<span></span>';
  const step = t => { if (shownCoins !== to) return; const q = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / 420)); p.lastChild.textContent = Math.round(from + (to - from) * q); if (q < 1) requestAnimationFrame(step); };
  step(from === to ? t0 + 999 : t0); if (to > from) { p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
  $('nBook').classList.toggle('dot', Object.keys(S.deeds).length > S.seen.deeds); $('nBoat').classList.toggle('dot', (c => !!c && S.coins >= costOf(S, c) && !crateWaits(S, c))(nextCrate(S)) || (t => !!t && !t[3] && S.coins >= t[1])(nextTow(S)) || !!BOATS.captain(S).coat);
}
function msg(h, p, tip) {
  const m = $('msg'); m.innerHTML = (h ? `<h2>${h}</h2>` : '') + (p ? `<p>${p}</p>` : '') + (tip || '');
  m.className = ''; const room = $('tray').clientHeight - 14; if (m.offsetHeight > room) { m.classList.add('tight'); if (tip && m.offsetHeight > room) m.classList.add('bare'); } // long clues get smaller letters, and the clue goes first
  void m.offsetWidth; m.classList.add('sw');
}
// a thing that goes with itself says so; a first letter would send people looking for something they do not have
const tipFor = ([x, f, y], short) => {
  const h = S.hint[x], w = short ? 'Wants' : x + ' wants', no = wrong(S, x), out = [...new Set([no, y])].filter(o => o && !fits(S, x, o) && (!h || o[0] === h[0]));
  if (h === x) return `<button class="tip" data-clue="${x}"><span>${icon(x)}</span>${w} another one just like it</button>`;
  return `<button class="tip" data-clue="${x}"><span class="${no ? 'no' : ''}">${famIcon(f)}</span><em>${w} something ${FAM[f][1]}${h ? `, starting with ${h[0]}` : ''}.${out.length ? ` ${out.join(' and ')} will not do.` : ''}</em></button>`;
};
function wells(a, b, g) { [a, b].forEach((x, n) => { const w = $('w' + n); w.innerHTML = x ? span(x) : ''; w.classList.toggle('on', !!x && !g); }); ghost = g ? [a, b] : null; $('wells').classList.toggle('ghost', !!g); hand(); }
/* ---------- less scrolling ----------
   Keep: the thing in the tray stays there, and every tap on the shelf tries another one with it.
   ghost: what was just mixed for nothing stays visible for as long as the tray is empty, and can be picked up again there.
   Fold: the shop goes away and the shelf gets the screen. The customers look in at the top and can still be served. */
let kept = null, seen = null, ghost = null, folded = 0; const FOLD = SAVE + '-fold'; try { folded = +localStorage.getItem(FOLD) || 0; } catch (e) {}
function hand() { // the small button under what you are holding
  if (kept && kept !== sel) { kept = seen = null; drawShelf(); } const k = $('keep'), can = sel && !S.dim && BY[sel].at === S.place && BY[sel].fam !== 'lost' && (left(S, sel)[1] || stirs(S, sel));
  k.hidden = !can; k.textContent = kept ? 'Kept' : 'Keep'; k.setAttribute('aria-pressed', !!kept); $('wells').classList.toggle('kept', !!kept);
}
function keep() {
  if (!sel) return; snd.pick(BY[sel].fam);
  if (kept) { kept = seen = null; msg(sel, 'Only for the next mix.'); }
  else { kept = sel; seen = new Set(shelf(S).filter(i => S.tried[key(sel, i.id)] || S.mixes[key(sel, i.id)]).map(i => i.id)); msg(sel, 'Stays in the tray. Whatever you tap is tried with it.'); $('shelf').scrollTop = 0; }
  hand(); drawShelf();
}
const heard = new Set(); // requests that have been read, so that the folded shop can show who has a new one
function fold(on) {
  folded = on ? 1 : 0; try { localStorage.setItem(FOLD, folded); } catch (e) {} app.classList.toggle('fold', !!folded); foldKnob(); if (!folded) [0, 1, 2].forEach(unread);
}
const unread = i => { const v = S.vis[i], el = $('folk').children[i]; if (!v || !el) return; if (!folded) heard.add(v.p + v.text); el.classList.toggle('unread', !!folded && !heard.has(v.p + v.text)); };
function foldKnob() {
  const n = shelf(S).length, k = $('fold'); k.hidden = n < 16 && !folded; k.setAttribute('aria-pressed', !!folded); k.setAttribute('aria-label', folded ? 'Show the whole shop' : 'More shelf');
}
function showOut(id) { const o = $('out'); o.hidden = !id; if (id) { o.innerHTML = span(id); o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop'); } }
function idle() {
  if (S.sales === 0 && count(S) > 4) return msg('', 'Your customers have problems. Pick up a thing, then tap whoever should get it.');
  if (count(S) === 4) return msg(home(S) ? 'Your shop' : here(S).name, home(S) ? 'Four things on the shelf. Tap two of them to mix.' : here(S).HELLO);
  if (!openMixes(S).length && !openOnes(S).length && here(S).CRATES.every(([x]) => S.got[x])) return msg('', 'There is nothing left to mix. There are still people with problems.');
  if (!openMixes(S).length) return msg('', openOnes(S).length ? here(S).ALONE.nudge : 'You have mixed everything you can from this shelf. The boat has crates.');
  if (yard(S) && !S.seen.door) return msg('', 'There is a door behind the shop. You have never had a reason to open it. It is the dark sign beside the shelves.');
  msg('', 'Tap two things to mix them. Or one thing, then a customer.');
}
function draw() {
  LOOK.nob = S.nob; LOOK.body = S.body; LOOK.end = S.end; dress(S.place); G.on.draw?.();
  app.classList.toggle('held', !!sel); app.classList.toggle('fold', !!folded); hand(); drawFams(); drawShelf(); [0, 1, 2].forEach(i => drawVisitor(i)); drawPurse(); drawEvent();
  wells(sel); showOut(result); if (!sel && !result) idle();
}

/* ---------- motion ---------- */
function fly(from, to, html, size, ms, then) {
  if (calm || !from || !to) return then && then();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), e = document.createElement('div');
  e.className = 'fly'; e.style.width = e.style.height = size + 'px'; e.innerHTML = html; document.body.append(e);
  const at = r => `translate(${r.left + r.width / 2 - size / 2}px,${r.top + r.height / 2 - size / 2}px)`;
  const an = e.animate([{ transform: at(a) }, { transform: at(b) }], { duration: ms, easing: 'cubic-bezier(.3,.7,.3,1)' });
  an.onfinish = an.oncancel = () => { e.remove(); then && then(); };
}
function sparks(id, n) {
  if (calm) return; const it = BY[id];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = i / n * 6.28, d = 48 + Math.random() * 34; s.className = 'spark';
    s.style.cssText = `left:${66 + 6}px;top:52px;background:${[it.a, it.b, '#ffc928', '#1e4aa8'][i % 4]}`; $('tray').append(s);
    s.animate([{ transform: 'translate(0,0) scale(1.2)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(200deg) scale(.4)`, opacity: 0 }], { duration: 460 + Math.random() * 200, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => s.remove();
  }
}

/* ---------- the big moment: a crate, a new family, the end of a story ---------- */
let after = null;
function reveal(o) {
  const pic = o.face ? head(o.face, 1) : icon(o.id); after = o.then || null;
  $('reveal').innerHTML = `<div class="rays"></div>${o.crate ? `<div class="crate">${CRATE}</div>` : ''}<div class="pic">${pic}</div><p>${o.title}</p><h2>${o.name}</h2><p class="ln">${o.line}</p>${o.mem ? `<p class="mem">${o.mem}</p>` : ''}`;
  $('reveal').className = o.crate ? 'on box' : 'on'; if (o.crate) { [0, .16, .32].forEach(t => tone(140, t, .09, 'square', .07)); setTimeout(() => snd.hit(4), 620); } else if (!o.face) snd.hit(3);
}
$('reveal').addEventListener('click', () => { $('reveal').className = ''; const f = after; after = null; f && f(); });

/* ---------- playing ---------- */
function describe(id) {
  const [now, all] = left(S, id), c = S.clue[id], P = here(S);
  if (along(S, id)) return msg(id, P.ALONG || lineOf(S, id)); if (asleep(S, id)) return msg(id, lineOf(S, id), c && now ? tipFor([id, c], 1) : now ? `<p class="dim">${now} new ${now === 1 ? 'mix' : 'mixes'} all the same.</p>` : '');
  if (BY[id].at !== S.place) return msg(id, `From ${PLACE[BY[id].at].from}. It does not mix with anything here, but nobody has seen one before.`);
  if (S.dim) return msg(id, 'Tap it again in the dark.');
  if (BY[id].fam === 'lost') return msg(id, lineOf(S, id) + (!LOST[id][2] ? '' : S.vis.some(v => v && v.p === LOST[id][2]) ? ' Somebody in here is missing this.' : ' Somebody is missing this. They will come in and ask.'));
  if (id === 'Crystal ball') return msg(id, 'It is cloudy. It clears if you ask nicely.', '<button class="tip" data-ask>Ask it</button>');
  if (id === 'Mirror' && S.low.open) return msg(id, lineOf(S, id));
  const itch = itches(S, id) && !S.was[id] ? ` ${P.ALONE.itch}` : '', n = itch && !openMixes(S).some(k => k.split('+').includes(id)) ? itch : now ? `${now} new ${now === 1 ? 'mix' : 'mixes'} right now.${itch}` : puzzle(id) || (all ? 'Nothing new with this shelf. Later.' : 'It has given all it has.');
  msg(id, n, c ? tipFor([id, c], 1) : '');
}
// a quick next tap must not swallow a discovery
function flush() { drawPurse(); if (!pending) return; const p = pending; pending = null; snd.hit(S.streak); drawFams(); drawShelf(p[0]); drawPurse(); }
const itchy = id => app.classList.toggle('itchy', S.place !== 'night' && BY[id].at === S.place && itches(S, id));
function grab(id, el) {
  flush();
  run++; result = null; showOut(null); sel = id; snd.pick(BY[id].fam); app.classList.add('held'); itchy(id);
  wells(null); const r = run; fly(el, $('w0'), icon(id), 44, 130, () => { if (r === run) wells(id); });
  describe(id); drawShelf();
}
function drop() { run++; sel = null; app.classList.remove('held'); wells(); drawShelf(); }
function tap(id, el) {
  if (!sel) return grab(id, el);
  flush(); if (result) { result = null; showOut(null); }
  const a = sel, res = mix(S, a, id), r = ++run; if (kept !== a || !(left(S, a)[1] || stirs(S, a))) { sel = null; app.classList.remove('held'); } save(); snd.pick(BY[id].fam);
  if (res.type === 'new') { pending = [res.item]; if (res.won) setTimeout(() => show('win'), 2100); }
  wells(a); fly(el, $('w1'), icon(id), 44, 120, () => { if (r === run) { wells(a, id); setTimeout(() => finish(r, a, id, res), calm ? 0 : 90); } });
  // patience always counts, even if the next tap comes before the animation is over
  if (res.type === 'miss') { [0, 1, 2].forEach(i => { if (S.vis[i].left > 0) { drawPips(i); if (S.vis[i].left === 2 && !busy[i]) drawVisitor(i); } }); res.gone.forEach(i => busy[i] ? (leave(S, i), save()) : walkOff(i)); }
  drawShelf();
}
function finish(r, a, b, res) {
  if (r !== run) return;
  if (res.type === 'new') {
    pending = null;
    if (famByClue) { fam = null; famByClue = false; }
    result = res.item; showOut(res.item); snd[res.won ? 'big' : 'hit'](res.streak); sparks(res.item, res.won ? 40 : 14);
    G.on.made?.(res.item); msg(res.item, lineOf(S, res.item), `<p class="dim">+${res.bonus}${res.streak > 1 ? `, ${res.streak} in a row` : ''}${res.first ? `. ${firstOf(res.item)}` : ''}</p>` + aha(res.item));
    drawFams(); drawShelf(res.item); drawPurse();
    if (S.sales === 0 && count(S) === 6) setTimeout(() => r === run && msg('', 'Your customers have problems. Pick up a thing, then tap whoever should get it.'), 2600);
  } else if (res.type === 'other') { result = res.item; showOut(res.item); snd.coin(); msg(res.item, `${res.text || 'Another way to make it.'} +1`); drawPurse(); drawShelf(); }
  else if (res.type === 'known') { result = res.item; showOut(res.item); msg(res.item, lineOf(S, res.item)); }
  else if (res.type === 'wonder') { tone(392, 0, .5, 'sine', .1); tone(523, .16, .7, 'sine', .08); msg('', res.text); drawShelf(); setTimeout(() => { if (r === run) sel ? wells(sel) : wells(a, b, 1); }, 1400); }
  else if (res.type === 'lost') { snd.no(); msg('', res.text || 'You leave it alone. It belongs to somebody.'); setTimeout(() => { if (r === run) sel ? wells(sel) : wells(a, b, 1); }, 700); }
  else {
    snd.miss(); const w = $('wells'); w.classList.remove('miss'); void w.offsetWidth; w.classList.add('miss');
    msg('', res.type === 'again' ? 'You tried that. It has not changed its mind.' : res.text, res.clue ? tipFor(res.clue) : `<p class="dim">Neither of them has anything new with this shelf.</p>`);
    drawShelf(); setTimeout(() => { if (r === run) sel ? wells(sel) : wells(a, b, 1); }, 700);
  }
  if (result && sel) setTimeout(() => { if (r === run) { result = null; showOut(null); wells(sel); } }, 1500); // what is kept comes back when you have seen what it made
}
const aha = id => { const t = twin(S, id); return t ? `<p class="aha">${t}</p>` : ''; };
const firstOf = id => `New button above the shelf: ${FAM[BY[id].fam][0]}`;
// What came out of one thing alone. from: the thing that went in
function gained(from, res) {
  flush(); const r = ++run, [a, b] = res.items; sel = null; app.classList.remove('held'); result = a; wells(); showOut(a); snd[res.won ? 'big' : 'hit'](res.streak); sparks(a, res.won ? 40 : 14); G.on.made?.(a);
  msg(b ? `${a} and ${small(b)}` : a, b ? lineOf(S, a) + ' ' + lineOf(S, b) : lineOf(S, a), `<p class="dim">${from} ${here(S).ALONE.did}. +${res.bonus}${res.first ? `. ${firstOf(res.items.find(x => ITEMS.filter(i => i.fam === BY[x].fam && S.got[i.id]).length === 1) || a)}` : ''}</p>` + res.items.map(aha).join('')); drawFams(); drawShelf(a); drawPurse(); save();
  if (res.won) setTimeout(() => show('win'), 2100);
}
function bubble(i, text, mood) {
  const el = $('folk').children[i]; el.classList.add('talk'); el.querySelector('.say').textContent = text; el.querySelector('.face').innerHTML = head(el._p, mood);
}
function swap(i) {
  const el = $('folk').children[i]; el.classList.remove('talk', 'come'); el.classList.add('go');
  setTimeout(() => { busy[i] = 0; drawVisitor(i, true); }, calm ? 0 : 280);
}
function walkOff(i) { const el = $('folk').children[i]; el._p = S.vis[i].p; leave(S, i); save(); busy[i] = 1; bubble(i, pick(here(S).SAY.bye), -1); snd.bye(); setTimeout(() => swap(i), 1500); }
let asked = null;
function ask(i) {
  const v = S.vis[i], p = PEOPLE.find(q => q.id === v.p); if (v.want === '@nothing') return G.on.nothing(i);
  const fits = x => !v.also || BY[x].tags.includes(v.also), known = Object.keys(S.good[v.tag] || {}).filter(fits).length; snd.pick();
  if (folded && asked !== v.text) { asked = v.text; heard.add(v.p + v.text); unread(i); return msg(p.name, v.text); } asked = null; // the bubbles are folded away, so the first tap reads it out
  if (v.nisse) return msg(p.name, 'He has a bowl. He is looking at it, and then at you.');
  if (v.odd) return msg(p.name, here(S).RARE.wait);
  if (v.nob) return msg('Nobody', 'He is waiting. He is very good at it. The word nobody stands in your book, next to what he wants.');
  if (v.miss) { fam = 'lost'; famByClue = true; drawFams(); drawShelf(); $('shelf').scrollTop = 0; return msg(p.name, `You have ${say('the {x}', v.any[0])}. It came up out of the cellar. Tap it, and then ${p.name}.`, '<button class="tip" data-all>Show the whole shelf</button>'); }
  if (v.want) return msg(p.name, 'One thing is the answer. Pick it up and give it to him.');
  if (v.job) return msg(p.name, v.no && jobOf(S, v)[2] || 'One of a few things will do. You may have it already.');
  if (v.any) return msg(p.name, 'This is about something bigger than usual. Only the right thing will do.');
  if (v.also) return msg(p.name, `Two things at once: ${TAGNAME[v.tag]} and ${TAGNAME[v.also]}. Pays double.`);
  if (!known) return msg(p.name, 'You have not solved this one before. New things pay double.');
  fam = '@' + v.tag; famByClue = true; drawFams(); drawShelf(); $('shelf').scrollTop = 0;
  msg(p.name, 'These worked before. New things pay double.', '<button class="tip" data-all>Show the whole shelf</button>');
}
function give(i) {
  if (busy[i]) return;
  flush();
  const id = result || sel, el = $('folk').children[i];
  if (!id) return ask(i);
  const from = result ? $('out') : $('w0'), who = S.vis[i].p; el._p = who;
  const res = offer(S, i, id); save(); run++;
  if (res.type === 'no') {
    snd.no(); el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); drawPips(i);
    result = null; showOut(null); drop(); // what they did not want is put back, so that the next thing you pick up is a new try and not a mix
    msg(PEOPLE.find(p => p.id === who).name, res.text); if (res.gone) return walkOff(i);
    busy[i] = 1; bubble(i, res.text, -1); setTimeout(() => { busy[i] = 0; drawVisitor(i); }, 1500); return;
  }
  busy[i] = 1; result = null; showOut(null); if (famByClue) { fam = null; famByClue = false; drawFams(); } drop(); drawEvent();
  fly(from, el.querySelector('.face'), icon(id), 44, 230, () => {
    bubble(i, res.text, res.why === 'hate' ? -1 : 1); snd.coin();
    for (let n = 0; n < Math.min(6, 2 + res.c / 12); n++) setTimeout(() => fly(el.querySelector('.face'), $('purse'), COIN, 20, 420), n * 55);
    setTimeout(drawPurse, 380);
  });
  if (res.why === 'back') { msg('Given back', S.folk[who].news); setTimeout(() => reveal({ face: who, title: res.item, name: PEOPLE.find(p => p.id === who).name, line: res.text, mem: res.mem }), 1500); }
  else if (res.why === 'nobody') { msg('Nobody', res.line); setTimeout(() => G.on.nobody(res), 1300); }
  else if (res.leaf) msg(PEOPLE.find(p => p.id === who).name, here(S).HANDED);
  else if (aside(S, who)) { const a = aside(S, who); S.seen[a[0]] = 1; save(); msg(PEOPLE.find(p => p.id === who).name, a[4]); }
  else msg('Sold for ' + res.c, folded && S.sales > 1 ? res.text : S.sales === 1 ? 'Things sell best the first time. Word gets around, and so do consequences.' : S.folk[who].news);
  if (res.end) { snd.big(); setTimeout(() => reveal({ face: who, title: 'The end of the story', name: PEOPLE.find(p => p.id === who).name, line: res.line }), 1500); }
  setTimeout(() => swap(i), 1700);
}

/* ---------- the pull-up pages ---------- */
const passage = () => S.cards >= POSTCARDS.length ? '<p>He has been everywhere with you. He asks if you would like to steer.</p>' : `<div class="row"><span>${icon('Ship')}</span><div><b>One passage, anywhere</b><small>${S.end ? 'He looks at your boots. Any time, he says.' : 'He says he cannot take you. He looks at your hands when he says it.'}</small></div><button class="btn" data-passage ${!S.end || S.coins < PASSAGE ? 'disabled' : ''}>${COIN}${PASSAGE}</button></div>`;
const pages = {
  boat() {
    const o = openMixes(S).length, rc = rumourCost(S), ones = openOnes(S).length, CR = here(S).CRATES, next = nextCrate(S), had = CR.filter(([x]) => S.got[x]), tow = nextTow(S), far = S.tow.filter(x => x !== S.place), sea = BOATS.captain(S);
    return ['The boat', `<div class="cap"><span>${FACESHEET ? cell(FACESHEET, 14) : icon('Boat')}</span><p>${sea.cap || 'The captain sells sealed crates. You find out what you bought when it is yours.'}</p></div>${(sea.lines || []).map(l => `<p>${l}</p>`).join('')}` + (sea.coat ? `<p>${sea.coat[0]}</p><p class="sheetrow"><button class="btn red" data-coat>${sea.coat[1]}</button></p>` : '') +
      (next ? `<div class="row"><span>${CRATE}</span><div><b>Sealed crate</b><small>${crateSays(S, next)}</small></div><button class="btn" data-buy="${next[0]}" ${S.coins < costOf(S, next) || crateWaits(S, next) ? 'disabled' : ''}>${COIN}${costOf(S, next)}</button></div>` : '<p class="sheetrow">The hold is empty. He is only here for the company now.</p>' + (home(S) ? passage() : '')) +
      (home(S) && S.end && !S.table && kin(S).length === 3 ? `<h3>One more thing</h3><p>${TOWALL}</p><p class="sheetrow"><button class="btn red" data-table>Let him</button></p>` : '') +
      (tow || far.length ? '<h3>The rope</h3><p>He can tow the whole shop. You stay inside and keep dry.</p>' : '') + far.map(x => `<div class="row"><span>${placeIcon(x)}</span><div><b>${PLACE[x].name}</b><small>${PLACE[x].road}</small></div><button class="btn" data-pack="${x}">Go there</button></div>`).join('') +
      (tow ? `<div class="row"><span>${CRATE_ROPE()}</span><div><b>Somewhere else</b><small>${tow[2]}</small></div><button class="btn" data-tow ${S.coins < tow[1] || tow[3] ? 'disabled' : ''}>${COIN}${tow[1]}</button></div>` : '') +
      (sea.cans ? `<p class="sheetrow"><button class="btn" data-cans ${S.coins < sea.cans[1] ? 'disabled' : ''}>${COIN}${sea.cans[1]} ${sea.cans[0].toLowerCase()}</button></p>` : '') +
      (had.length ? `<h3>Already yours</h3><div class="bk">${had.map(([x]) => `<button data-book="${x}" aria-label="${x}">${icon(x)}</button>`).join('')}</div>` : '') +
      `<h3>Rumours</h3><p>The captain has seen a mix work in another harbour. Everything it takes is already on your shelf.</p><p class="sheetrow">` +
      (o || ones ? `<button class="btn red" data-rumour ${S.coins < rc ? 'disabled' : ''}>${COIN}${rc} for a rumour</button>` : 'He has nothing new to tell you until you buy a crate.') + '</p>'];
  },
  // what comes along when the shop is towed away
  pack(to) {
    const all = shelf(S).filter(i => i.fam !== 'lost' && !INVENT.includes(i.id)), t = S.trunk; // what you have invented comes along by itself
    return [`To ${PLACE[to].to}`, `<p>The trunk takes four things. The rest stays here on the shelf until you are back. Over there nobody has seen them, and people pay well for that.</p><div id="trunk">${Array.from({ length: TRUNK }, (_, n) => t[n] ? `<button data-take="${t[n]}" aria-label="Leave ${t[n]} here">${icon(t[n])}</button>` : '<i></i>').join('')}</div>
      <p class="sheetrow"><button class="btn red" data-go="${to}">Cast off</button></p><div class="bk">${all.map(i => `<button data-take="${i.id}" class="${t.includes(i.id) ? 'on' : ''}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`];
  },
  book(id) {
    newDeeds(S); const n = count(S), deed = d => `<p class="deed"><b>${d[0]}</b><br>${d[1]}</p>`, fresh = Object.keys(S.deeds).slice(S.seen.deeds).map(x => DEEDS.find(d => d[0] === x)).filter(Boolean); let top = '';
    if (id) {
      const it = BY[id], made = it.rec.filter(k => S.mixes[k]), more = it.rec.length - made.length;
      top = `<div id="card">${span(id)}<div><h3>${id}</h3><p>${lineOf(S, id)}</p><p class="dim">${it.fam === 'lost' ? (S.back[id] ? `Given back to ${PEOPLE.find(p => p.id === S.back[id]).name}.` : 'It came up from below.') : made.length ? made.map(k => k.replace('+', ' + ')).join(', ') + (more ? `${''}. There are other ways.` : '.') : ONE_FROM(id) ? ONE_FROM(id) : it.own ? { d: 'It came out of the ground.', r: 'It came off the bench.', x: 'Somebody carried it home.' }[(S.how[id] || '')[0]] || '' : PLACE[it.at].START.includes(id) ? 'It was here when you got here.' : PLACE[it.at].CRATES.some(c => c[0] === id) ? 'Came on the boat.' : 'Made a long time ago. Nobody wrote down how.'}${S.sold[id] ? ` Sold ${S.sold[id]}.` : ''}</p></div></div>`;
    }
    if (fresh.length) { S.seen.deeds = Object.keys(S.deeds).length; save(); drawPurse(); top += `<h3>Just written down</h3>${fresh.map(deed).join('')}<p class="dim">${fresh.length * 25} coins went in the till for it.</p>`; }
    return ['The book', top + `<p style="margin-top:8px">${n} things written down so far.</p>` + FAMS.map(f => { const l = ITEMS.filter(i => i.fam === f && S.got[i.id]); return l.length ? `<h3>${FAM[f][0]}</h3><div class="bk">` + l.map(i => `<button data-book="${i.id}" class="${i.id === id ? 'on' : ''}" aria-label="${i.id}">${icon(i.id)}</button>`).join('') + '</div>' : ''; }).join('') + (S.end && home(S) && SCENES.finale ? `<h3>Outside</h3><div class="hung" role="img" aria-label="The village in the rain, in front of your shop" style="background-image:url(${SCENES.finale})"><b class="onsign"><span>Mud</span> &amp; Sundry</b></div>` : '') + (S.cards && home(S) ? `<h3>Postcards</h3>${POSTCARDS.slice(0, S.cards).map(c => `<p class="hand card">${c}</p>`).join('')}` : '') + (G.on.pictures?.(S) || '') + (Object.keys(S.deeds).length ? '<h3>Deeds</h3>' + DEEDS.filter(d => S.deeds[d[0]]).map(deed).join('') : '')];
  },
  village() {
    const met = PEOPLE.filter(p => S.folk[p.id].met && (p.at === S.place || p.at === '*')), done = met.filter(p => S.folk[p.id].step >= 3).length;
    return [here(S).name, (G.nightLand && S.place === 'night' ? G.nightLand(S) : viewHTML(S)) + `<p id="viewsay" class="dim" aria-live="polite"></p><p>Everyone who has come by, and what your things did to them.${done ? ` ${done} ${done === 1 ? 'story' : 'stories'} told to the end.` : ''}</p>` + met.map((p, n) => {
      const f = S.folk[p.id], st = STORIES[p.id];
      const mine = Object.keys(S.back).find(x => S.back[x] === p.id), nm = p.id === 'stranger' && S.nob ? (S.body ? 'Somebody' : 'Nobody') : p.name;
      return `<div class="home" id="home-${p.id}"><div class="plot">${!st ? '' : `<div class="hs">${house(PEOPLE.indexOf(p), f.home)}</div>`}<div class="who">${head(p.id, f.home === 'burnt' ? -1 : f.bag.length ? 1 : 0)}</div>${f.bag.map((x, k) => `<span style="left:${42 + k % 6 * 9.4}%;bottom:${k < 6 ? 6 : 40}px;z-index:${k < 6 ? 2 : 1}">${icon(x)}</span>`).join('')}</div>
        <b>${nm}</b><p class="dim">${p.id === 'stranger' && S.nob ? 'made first' : p.job}${f.love ? `. Loves ${TAGNAME[p.love]}, pays double` : ''}${f.hate ? `. Hates ${TAGNAME[p.hate]}, pays half` : ''}.</p><p>${toldOf(p.id, f) || f.news || 'Has not bought anything yet.'}</p>${mine ? `<p class="mem">${LOST[mine][4]}</p>` : ''}</div>`;
    }).join('')];
  },
  // the shop could not be read. Nothing has been written over it, and nothing will be
  stuck() { return ['The door is stuck', `<p>Your shop is in there, and nothing is lost. This version of the game could not open it. Close the page and try again later, or copy the shop and keep the text somewhere safe.</p><div class="sheetrow"><button class="btn" data-wont>Copy my shop</button><button class="btn red" data-fresh>${sure ? 'Tap again for a new shop' : 'Open a new shop'}</button></div><p id="movesay" class="dim" aria-live="polite">If you open a new one, the old one is kept in Settings.</p>`]; },
  more() {
    return ['Settings', `<h3>Sound</h3><button class="btn" data-mute>${mute ? 'Turn sound on' : 'Turn sound off'}</button>
      <h3>Good to know</h3><p>Tap two things to mix them, or hold one and drag it onto another. A thing can also be mixed with itself: tap it twice. Tap a customer with empty hands to see what has worked for that problem before. A blue frame round what they say means only the right thing will do.</p><p>When the shelf gets long, the arrow beside it folds the shop away. A yellow dot at the bottom means there is something new behind that button.</p>
      ${iphone && !onHome && !cloud ? '<h3>Keep your shop</h3><p>An iPhone clears out pages that have not been opened for about a week, and your shop goes with it. On the home screen it is safe. Copy your shop below, tap Share, then Add to Home Screen, open the game from there and paste.</p>' : ''}<h3>Move your shop</h3><p>Your shop lives in ${onHome ? 'this app' : 'this browser'}. Copy it here, paste it on another phone.</p><div class="sheetrow"><button class="btn" data-export>Copy my shop</button><button class="btn" data-import>Paste a shop</button>${read(WONT) ? '<button class="btn" data-wont>Copy the shop that is stuck</button>' : ''}</div><p id="movesay" class="dim" aria-live="polite"></p>
      <h3>Start over</h3><button class="btn red" data-reset>${sure ? 'Tap again to empty the shop' : 'Empty the shop'}</button>
      ${READY.all ? `<details ${painting ? 'open' : ''}><summary>Repaint the icons</summary><p>Every icon is in a painted sheet. Copy a prompt into ChatGPT, load the picture it makes, and the game cuts it up. A sheet shows everything on it, found or not.</p>` +
      SHEETS.map((_, n) => { const at = ITEMS[n * 32].at; return !S.tow.includes(at) || (ITEMS[n * 32].fam === 'lost' && !(at === S.place ? S.low : (S.at[at] || {}).low || {}).open) ? '' : `<h3>Sheet ${n + 1}</h3><div class="sheetrow"><button class="btn" data-copy="${n}">Copy prompt</button><button class="btn" data-file="${n}">Load picture</button>${mine[n] ? `<button class="btn red" data-clear="${n}">Back to the original</button>` : ''}</div>`; }).join('') +
      `<p id="note" class="dim" aria-live="polite" style="margin-top:8px">Loaded pictures stay in this browser.</p><input type="file" id="file" accept="image/*" hidden><div id="prebox"></div></details>` : ''}`];
  },
  win() {
    const N = { hot: 'Houses burned down', pet: 'Pantries emptied', scary: 'Guests scared off', booze: 'Headaches caused', travel: 'People sent abroad', pretty: 'Engagements started', loud: 'Nights ruined', excuse: 'Excuses found out', money: 'Fortunes lost', official: 'Forms filled in', luck: 'Luck used up', wake: 'People woken', quiet: 'Silences broken' };
    const P = here(S), all = ITEMS.filter(i => i.at === S.place && (!i.own || yardOpen())).length;
    return [P.WIN, `<div id="win"><span>${icon(P.WIN)}</span><p style="margin:auto">${home(S) ? `It turns anything into gold. The village will never need a shop again. ${S.end ? 'You did this, Mud.' : 'You did this with mud.'}` : P.WON}</p></div>` +
      [['Things in the book', count(S)], ['Things sold', S.sales], ...Object.keys(N).filter(k => S.news[k]).map(k => [N[k], S.news[k]]), ['Riddles solved', S.riddles], ['Customers who gave up', S.lost], ['Mixes that did nothing', S.misses], ['Most hits in a row', S.best]].map(([a, b]) => `<div class="stat">${a}<b>${b}</b></div>`).join('') +
      `<p style="margin-top:14px">The shop stays open. ${count(S) < all ? 'There are still things nobody has written down.' : 'And the book of this place is full. That is everything there is here.'}</p>`];
  }
};
const placeIcon = x => icon(PLACE[x].START[0]), CRATE_ROPE = () => icon('Boat');
const ONE_FROM = id => { const a = Object.keys(here(S).ONE || {}).find(a => S.was[a] && ONE[a].includes(id)); return a && `${a} ${here(S).ALONE.did}.`; };
let backTo;
function show(p, arg) { if (!open) backTo = document.activeElement; const same = open === p, y = $('body').scrollTop; open = p; const [h, b] = pages[p](arg); $('st').textContent = h; $('body').innerHTML = b; $('body').scrollTop = same ? y : 0; app.classList.add('open'); if (p === 'village') viewStart($('body').querySelector('.view')); if (!same) $('x').focus({ preventScroll: true }); }
function hide() { if (locked) return; open = null; sure = 0; painting = false; app.classList.remove('open'); backTo?.focus?.({ preventScroll: true }); }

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
  img.onerror = () => say('That file did not open as a picture. PNG, JPEG and WebP work.'); img.src = u;
}

/* ---------- touch ---------- */
$('grid').addEventListener('click', e => { const t = e.target.closest('.t'); if (t) S.dim ? G.on.dark(t.dataset.id, t) : tap(t.dataset.id, t.firstChild); });
// Hold a thing to lift it, then drop it on another thing or on a customer. A plain swipe still scrolls.
{
  let id, el, t0, x0, y0, up = null, over = null, timer, raf;
  const mark = o => { if (o !== over) { over && over.classList.remove('over'); over = o; over && over.classList.add('over'); } };
  const place = (x, y) => { up.style.transform = `translate(${x - 38}px,${y - 88}px)`; const h = document.elementFromPoint(x, y); mark(h && (h.closest('.t') || h.closest('.v') || h.closest('#tray') || h.closest('#hatch') || h.closest('#alone') || h.closest('#across'))); };
  const end = () => { clearTimeout(timer); cancelAnimationFrame(raf); if (up) { up.remove(); up = null; el.classList.remove('lifted'); app.classList.toggle('held', !!sel); } mark(null); };
  let lx, ly; const edge = () => { if (!up) return; const s = $('shelf'), b = s.getBoundingClientRect(); if (ly > b.bottom - 40) s.scrollTop += 7; else if (ly > b.top - 10 && ly < b.top + 34) s.scrollTop -= 7; place(lx, ly); raf = requestAnimationFrame(edge); };
  $('grid').addEventListener('touchstart', e => {
    end(); const t = e.target.closest('.t'); if (!t || S.dim || e.touches.length > 1) return; id = t.dataset.id; el = t; [x0, y0] = [lx, ly] = [e.touches[0].clientX, e.touches[0].clientY];
    timer = setTimeout(() => { flush(); up = document.createElement('div'); up.className = 'fly lift'; up.innerHTML = icon(id); document.body.append(up); el.classList.add('lifted'); app.classList.add('held'); itchy(id); snd.pick(BY[id].fam); try { navigator.vibrate?.(12); } catch (_) {} place(lx, ly); edge(); }, 210);
  }, { passive: true });
  $('grid').addEventListener('touchmove', e => { const c = e.touches[0]; lx = c.clientX; ly = c.clientY; if (up) { e.preventDefault(); return; } if (Math.hypot(lx - x0, ly - y0) > 9) clearTimeout(timer); }, { passive: false });
  $('grid').addEventListener('touchcancel', end);
  $('grid').addEventListener('touchend', e => {
    if (!up) return clearTimeout(timer); e.preventDefault(); const o = over, a = id; end();
    if (!o || (o === el)) return o ? grab(a, el) : undefined;
    if (o.id === 'hatch') { grab(a, el); return G.on.hatch(); }
    if (o.id === 'alone') { grab(a, el); return G.on.alone(); }
    if (o.id === 'across') { grab(a, el); return G.on.across(); }
    if (o.id === 'tray') return sel ? tap(a, el) : grab(a, el);
    run++; result = null; showOut(null); sel = a; app.classList.add('held'); wells(a);
    if (o.classList.contains('t')) tap(o.dataset.id, o.firstChild); else { drawShelf(); describe(a); give([...$('folk').children].indexOf(o)); }
  });
  $('grid').addEventListener('contextmenu', e => e.preventDefault());
}
$('w0').addEventListener('click', () => { if (sel) { drop(); idle(); } else if (ghost) grab(ghost[0], $('w0')); });
$('w1').addEventListener('click', () => { if (ghost && !sel) grab(ghost[1], $('w1')); });
$('keep').addEventListener('click', keep); $('fold').addEventListener('click', () => { snd.pick(); fold(!folded); });
{ let y = null; $('stall').addEventListener('touchstart', e => { y = e.touches.length === 1 ? e.touches[0].clientY : null; }, { passive: true }); $('stall').addEventListener('touchend', e => { const d = y === null ? 0 : e.changedTouches[0].clientY - y; y = null; if (Math.abs(d) > 34 && !$('fold').hidden && (d < 0) !== !!folded) fold(d < 0); }, { passive: true }); }
$('out').addEventListener('click', () => { if (result) grab(result, $('out')); });
$('folk').addEventListener('click', e => { const v = e.target.closest('.v'); if (v) give([...$('folk').children].indexOf(v)); });
$('fams').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { fam = b.dataset.f || null; famByClue = false; drawFams(); drawShelf(); $('shelf').scrollTop = 0; } });
$('msg').addEventListener('click', e => { if (e.target.closest('[data-ask]')) { snd.pick('spirit'); G.asked = (G.asked || 0) + 1; return msg('Crystal ball', G.asked % 5 === 0 ? 'It says it told you that you would ask again.' : fortune(S), '<button class="tip" data-ask>Ask it again</button>'); }
  if (e.target.closest('[data-all]')) { fam = null; famByClue = false; drawFams(); drawShelf(); return; } const b = e.target.closest('[data-clue]'); if (!b) return; const id = b.dataset.clue; if (!S.clue[id]) return; fam = S.clue[id]; famByClue = true; drawFams(); { const f = $('fams'), o = f.querySelector('.on'); if (o) f.scrollTo({ left: o.offsetLeft - f.clientWidth / 2 + 22, behavior: calm ? 'auto' : 'smooth' }); } if (sel !== id) grab(id, b.firstChild); else drawShelf(); $('shelf').scrollTop = 0; });
document.querySelector('nav').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) show(b.dataset.open); });
$('x').addEventListener('click', hide); $('veil').addEventListener('click', hide);
addEventListener('keydown', e => { if (e.key === 'Escape') $('reveal').className ? $('reveal').click() : open ? hide() : sel && (drop(), idle()); });
$('body').addEventListener('change', e => { if (e.target.id === 'file' && e.target.files[0]) readSheet(e.target.files[0]); });
$('body').addEventListener('click', async e => {
  if (open === 'village') { const v = viewTap(e.target, S); if (v) { if (v.person) { $('home-' + v.person)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); } else { $('viewsay').textContent = v; snd.pick(); G.on.tapped?.(e.target.closest('[data-v]').dataset.v); } return; } }
  const b = e.target.closest('button'); if (!b) return; const q = b.dataset;
  if ('coat' in q) { hide(); return G.paper.coat(); } if ('cans' in q) { if (!BOATS.cans(S)) return snd.no(); save(); snd.coin(); hide(); draw(); return; }
  if (q.buy) { const how = buy(S, q.buy); if (how === 'sea') { save(); snd.coin(); hide(); result = null; sel = null; draw(); G.paper.come(here(S).OUT); } else if (how) { save(); snd.coin(); const x = q.buy; hide(); result = null; sel = null; draw(); result = x; showOut(x); msg(x, BY[x].line); reveal({ id: x, crate: 1, title: 'In the crate', name: x, line: BY[x].line, then: () => { drawShelf(x); sparks(x, 16); } }); } }
  else if ('tow' in q) { const n = nextTow(S); if (n && payTow(S)) { save(); snd.coin(); drawPurse(); show('pack', n[0]); } }
  else if (q.pack) show('pack', q.pack);
  else if (q.take) { const y = $('body').scrollTop, x = q.take, n = S.trunk.indexOf(x); if (n >= 0) S.trunk.splice(n, 1); else if (S.trunk.length < TRUNK) S.trunk.push(x); else return snd.no(); snd.pick(BY[x].fam); save(); const to = $('body').querySelector('[data-go]').dataset.go; $('body').innerHTML = pages.pack(to)[1]; $('body').scrollTop = y; }
  else if (q.go) { hide(); G.on.go(q.go); }
  else if ('table' in q) { hide(); G.on.table(); }
  else if ('rumour' in q) { const r = rumour(S); if (r) { save(); snd.coin(); drawPurse(); hide(); fam = null; sel = result = null; showOut(null); run++; wells(...r); drawFams(); drawShelf(); msg('The captain says', !r[1] ? `${r[0]}, all by itself. ${here(S).ALONE.rumour}` : `${r[0]} and ${r[1] === r[0] ? 'another one' : small(r[1])}. He would not say what comes out.`); } }
  else if (q.book) show('book', q.book), $('body').scrollTop = 0;
  else if (q.copy) { let ok = 1; try { await navigator.clipboard.writeText(SHEETS[q.copy]); } catch (_) { ok = 0; } $('note').textContent = ok ? `Prompt ${+q.copy + 1} copied.` : 'Copying is blocked here. Select the text below.'; if (!ok) { $('prebox').innerHTML = '<pre id="pre"></pre>'; $('pre').textContent = SHEETS[q.copy]; } else b.textContent = 'Copied'; }
  else if (q.file) { painting = true; fileFor = +q.file; $('file').value = ''; $('file').click(); }
  else if (q.clear) { store('readwrite', s => s.delete(+q.clear)).catch(() => {}); useSheet(+q.clear, null); show('more'); }
  else if ('passage' in q) { if (S.end && S.coins >= PASSAGE) { S.coins -= PASSAGE; save(); hide(); drawPurse(); G.on.passage(); } }
  else if ('fresh' in q) { if (!sure) { sure = 1; show('stuck'); } else if (!put(WONT, locked) && (COPY.forEach(bin), !put(WONT, locked))) $('movesay').textContent = 'There is no room here to keep the old one. Copy it first, and paste it somewhere safe.'; else { locked = null; hide(); $('x').hidden = false; save(); draw(); connect(); G.on.begin?.(); } }
  else if ('export' in q || 'wont' in q) { const t = code('wont' in q ? locked || read(WONT) : JSON.stringify(S)); try { await navigator.clipboard.writeText(t); $('movesay').textContent = 'Copied. It is long. Paste it in one piece.'; } catch (_) { $('movesay').innerHTML = '<textarea id="pre" readonly></textarea>'; $('pre').value = t; } }
  else if ('import' in q) { $('movesay').innerHTML = '<textarea id="pre" aria-label="Paste your shop here"></textarea><br><button class="btn red" data-load>Replace this shop with it</button>'; $('pre').focus(); }
  else if ('load' in q) { try { const t = $('pre').value.trim(), s = JSON.parse(decodeURIComponent(escape(atob(t.slice(3))))); if (t.slice(0, 3) !== 'MUD' || s.v !== 1 || !s.got || !s.vis) throw 0; const was = JSON.stringify(S); fix(s); spare(was); S = s; S.t = Date.now(); sel = result = fam = null; save(); hide(); draw(); msg('', 'Your shop has moved in.'); } catch (_) { $('movesay').insertAdjacentHTML('beforeend', '<p>That is not a shop. Copy all of it and try again.</p>'); } }
  else if ('mute' in q) { mute = !mute; try { localStorage.setItem(SAVE + '-mute', mute ? '1' : '0'); } catch (_) {} snd.pick(); show('more'); }
  else if ('reset' in q) { if (!sure) { sure = 1; show('more'); } else { G.on.reset?.(S); [...COPY, WONT].forEach(bin); S = newGame(); S.t = Date.now(); sel = result = fam = null; $('grid').textContent = ''; save(); hide(); draw(); G.on.begin?.(); } }
});

/* ---------- start ---------- */
$('folk').innerHTML = '<button class="v"></button>'.repeat(3);
$('sill').innerHTML = `<div class="pips">${'<i></i>'.repeat(FULL)}<b>Give</b></div>`.repeat(3);
function start() {
  S = load() || newGame(); try { draw(); } catch (e) { if (locked || !read(SAVE)) throw e; locked = read(SAVE); S = newGame(); try { draw(); } catch (_) {} } // whatever is wrong, the page that says that nothing is lost has to come
  if (locked) { show('stuck'); $('x').hidden = true; } connect();
  SHEETS.forEach((_, n) => store('readonly', s => s.get(n)).then(r => r && useSheet(n, r)).catch(() => {}));
}
const fetched = {}; function fetchArt() { PLACE_SHEETS(S.place).forEach((n, k) => { if (!fetched[n] && painted(n)) { fetched[n] = 1; setTimeout(() => { new Image().src = atlas(n); }, k * 150); } }); } // so a discovery never pops in empty
Object.defineProperty(G, 'S', { get: () => S });
Object.defineProperties(G, Object.getOwnPropertyDescriptors({ reveal, cut, load(s) { S = fix(s); sel = result = fam = pending = null; draw(); }, show, hide, $, app, calm, save, draw, msg, tone, box, snd, fly, drawPurse, drawShelf, drawFams, tiles, drop, flush, span,
  gained, fetchArt, pages, set result(x) { result = x; }, get result() { return result; }, reset() { sel = result = fam = pending = null; famByClue = false; famKey = null; shownCoins = -1; run++; }, wells, showOut, get sel() { return sel; }, get open() { return open; }, get mute() { return mute; }, get locked() { return !!locked; }, get ac() { return ac; }, wake() { tone(1, 0, .01, 'sine', .0001); }, toast(h, p) { toasts.push([h, p, 1]); toast(); } }));
start();
}
