// The paper: what lies behind the sign at sea. A blank chart, a rowing boat, and a finger that must not be taken away.
// Words and tables are in sea.js, rules in engine.js (BOATS).
{
const G = window.__game, { $, app, calm, tone, snd, buzz, next, scene } = G, P = $('paper'), U = BOATS;
const person = p => PEOPLE.find(q => q.id === p), first = p => person(p).name.split(' ').pop(), money = () => $('purse').querySelector('svg,.money').outerHTML, W0 = () => here(G.S);
const btn = (k, t, red, off) => `<button class="btn${red ? ' red' : ''}" data-p="${k}"${off ? ' disabled' : ''}>${t}</button>`, purse = () => { G.drawPurse(); const c = P.querySelector('.scoin'); if (c) c.innerHTML = money() + G.S.coins; };
let px = 3.6, held = null, pointing = 0, raf = 0, last = 0, sel = null, dial = null, quiet = 0, cargo = null, going = null, woke0 = null; // how big a length is, the boat under your finger, the boat on the slip, the dial, what you came in with
const LEAD = 34; // the boat lies above the finger, so that the thumb does not cover it

/* ---------- the sign beside the families ---------- */
const floor = G.on.floor, alone = G.on.alone;
G.on.floor = () => { floor(); const S = G.S, a = $('alone'), on = U.open(S); if (U.has(S)) a.classList.toggle('dot', on && !!(U.waiting(S) || !S.seen.paper)); if (on) a.setAttribute('aria-label', 'The paper'); };
G.on.alone = () => { const S = G.S; if (!U.open(S)) return alone(); cargo = G.sel; if (cargo) G.drop(); snd.pick(); if (cargo && onBench(S).includes(cargo) && U.bookOpen(S)) { const x = cargo; cargo = null; return G.show('page', x); } come(); };

/* ---------- the layer ---------- */
function come(text) {
  const S = G.S; G.hide(); P.innerHTML = `<div class="tbl"></div><div class="sheet2" style="background-image:url(${SCENES.chart})"><svg viewBox="0 0 100 170" aria-hidden="true"><g class="wash"></g><g class="shore"></g><g class="marks"></g><g class="dim"></g></svg><div class="top"></div></div><span class="scoin"></span><button class="btn goin" data-p="out">Go in</button><div class="sbox pbox"><p id="psay2" aria-live="polite"></p><div id="pgo"></div></div>`;
  P.hidden = false; fit(); void P.offsetWidth; P.classList.add('on'); sel = null; draw(); purse(); if (typeof text === 'string') psay(text + (S.seen.hepays ? '' : (S.seen.hepays = 1, ' ' + W0().HEPAYS)), btn('back', 'Yes')); else greet(); cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); S.seen.paper = 1; if (S.paper.due) (S.paper.due === 'cable' ? theCable : theWord)();
}
function away2() { let_go(); dialOff(); cancelAnimationFrame(raf); raf = 0; cargo = null; P.classList.remove('on'); setTimeout(() => { P.hidden = true; P.innerHTML = ''; }, calm ? 0 : 300); G.save(); G.draw(); }
function fit() { px = Math.min(P.clientWidth / 100, (P.clientHeight - 150) / 170); P.style.setProperty('--px', px.toFixed(3) + 'px'); P.style.setProperty('--tx', TX().toFixed(2) + 'px'); }
const TX = () => Math.max(3.1, 11 / px); // the names are never smaller than eleven on the screen
addEventListener('resize', () => { if (!P.hidden) { fit(); draw(); } });
const psay = (t, go) => { const e = $('psay2'); if (!e) return; e.textContent = t; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; if (go !== undefined) $('pgo').innerHTML = go; };

/* ---------- what is drawn on it ---------- */
const C = U.PAPER, esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function wash() { // the water somebody has been on
  const k = G.S.paper.k; let h = ''; for (const c in k) h += `<circle cx="${c % 20 * 5 + 2.5}" cy="${Math.floor(c / 20) * 5 + 2.5}" r="4.4"/>`; P.querySelector('.wash').innerHTML = h;
}
function shore() { // one pencil line, as far as somebody has seen it
  const k = G.S.paper.k; let d = '', on = 0; for (let x = 0; x <= 100; x += 2) { const y = U.coast(x), near = Object.keys(k).some(c => Math.hypot(c % 20 * 5 + 2.5 - x, Math.floor(c / 20) * 5 + 2.5 - y) < 15); d += near ? `${on ? 'L' : 'M'}${x} ${y.toFixed(1)}` : ''; on = near; } P.querySelector('.shore').innerHTML = `<path d="${d}"/>`;
}
function marks() {
  const S = G.S, Q = S.paper; let h = '';
  if (Q.c.path.length > 1) h += `<path class="cable" d="M${Q.c.path.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}"/>`; for (const i of Q.c.seen) { const l = [...C.old, ...C.inn]; if (l[i + 1] && i !== C.old.length - 1) h += `<path class="cable old" d="M${l[i].join(' ')}L${l[i + 1].join(' ')}"/>`; }
  for (const [x, y, deg] of Q.l) { const a = deg * Math.PI / 180; h += `<path class="line" d="M${x} ${y}l${(Math.cos(a) * 200).toFixed(1)} ${(Math.sin(a) * 200).toFixed(1)}"/>`; } if (Q.way) for (const w of Q.way) h += `<path class="line way" d="M${w.map(p => p.join(' ')).join('L')}"/>`;
  // a rock has a name, and it is written where there is room for it: the newest first, never on top of another one or over the edge
  const tx = TX(), full = C.harbours.filter(H => Q.h[H.id]).map(H => { const w = W0().HARBOURS[H.id].name.length * tx * .6, r = H.at[0] > 70; return [r ? H.at[0] - 4 - w : H.at[0] - 3, H.at[1] - tx, r ? H.at[0] + 3 : H.at[0] + 4 + w, H.at[1] + tx]; });
  const ends = Q.c.end && !Q.c.done && !Q.b.some(b => b.hold) ? Q.c.at || C.old.at(-1) : null; for (const q of [Q.put && Q.put.at, ends]) if (q) full.push([q[0] - 4, q[1] - 4, q[0] + 4, q[1] + 4]);
  for (const i in Q.r) { const [x, y] = C.rocks[i]; full.push([x - 1.5, y - 1.5, x + 1.5, y + 1.5]); }
  for (const i of Object.keys(Q.r).sort((a, b) => (b == Q.wet) - (a == Q.wet))) {
    const [x, y] = C.rocks[i], n = U.rockName(S, i), w = n.length * tx * .54; h += `<path class="rock${i == Q.wet ? ' new' : ''}" d="M${x - 1.5} ${y - 1.5}l3 3m0-3l-3 3"/>`;
    const at = n && [x > 60, x <= 60].map(r => [r, r ? [x - 2.4 - w, y - tx * .7, x - 2.4, y + tx * .5] : [x + 2.4, y - tx * .7, x + 2.4 + w, y + tx * .5]]).find(([, b]) => b[0] > 1 && b[2] < 99 && !full.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])); if (!at) continue;
    full.push(at[1]); h += `<text class="nm" x="${at[0] ? x - 2.4 : x + 2.4}" y="${y + tx * .33}"${at[0] ? ' text-anchor="end"' : ''}>${esc(n)}</text>`;
  }
  for (const H of C.harbours) if (Q.h[H.id]) h += `<circle class="hb" cx="${H.at[0]}" cy="${H.at[1]}" r="2.4"/><text class="hn" x="${H.at[0] > 70 ? H.at[0] - 4 : H.at[0] + 4}" y="${H.at[1] + 1.2}"${H.at[0] > 70 ? ' text-anchor="end"' : ''}>${W0().HARBOURS[H.id].name}</text>`;
  for (const [x, y, n] of Q.s) if (!full.some(q => x + tx * .35 > q[0] && x - tx * .35 < q[2] && y + tx * .4 > q[1] && y - tx * .4 < q[3])) h += `<text class="no" x="${x}" y="${y}">${['9', '5', '3', '1'][n]}</text>`;
  if (Q.put) h += `<circle class="ring" cx="${Q.put.at[0]}" cy="${Q.put.at[1]}" r="4"/>`; if (ends) h += `<circle class="ring" cx="${ends[0]}" cy="${ends[1]}" r="4"/>`; if (U.wordReady(S)) h += `<circle class="ring" cx="${C.first[0]}" cy="${C.first[1]}" r="4"/>`;
  h += `<path class="cable old" d="M${C.old[0].join(' ')}l3.4 -3.6"/><path class="jetty" d="M52 170V160M46 160H58"/>`; P.querySelector('.marks').innerHTML = h;
  // where no lamp reaches it is dark
  const l = [[...C.quay, C.reach[0]], ...(S.sib.sea || 0) >= 1 ? [[...C.salt, C.reach[1]]] : []]; P.querySelector('.dim').innerHTML = S.got.Wireless ? '' : `<defs><mask id="lit2"><rect width="100" height="170" fill="#fff"/>${l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#000"/>`).join('')}</mask></defs><rect width="100" height="170" mask="url(#lit2)"/>`;
}
const KIND = { boat: [0, 1], dinghy: [2, 3], trawler: [4, 4] }, craft = (n, instead) => BOATSHEET ? cell(BOATSHEET, n) : instead;
function boats() {
  const S = G.S, Q = S.paper; let h = Q.b.map((b, n) => Q.ship && Q.ship.n === n ? '' : `<button class="boat ${b.k}${held && held.n === n && held.led ? ' rows' : ''}${sel === n ? ' sel' : ''}" data-b="${n}" style="${at2(b)}" aria-label="${first(b.w)}"><s>${craft(held && held.n === n ? KIND[b.k][0] : KIND[b.k][1], '')}</s>${b.id || b.box ? `<i>${b.box ? fig('parcel') : icon(b.id)}</i>` : ''}${b.net ? `<i class="net">${fig2('alone-sea')}</i>` : ''}<em></em></button>`).join('');
  h += `<button class="light" data-far style="--x:${C.shore[0]};--y:${C.shore[1] - 5}" aria-label="A light"></button>`; if (Q.c.done && !S.seen.word) h += C.five.map((q, i) => `<b class="five" style="--x:${q[0]};--y:${q[1]};--a:${i * 23 - 40}deg"${(Q.five || {})[i] ? ' data-met' : ''}>${craft(6, '')}</b>`).join('');
  h += `<button class="stub" data-stub style="--x:${C.old[0][0] + 2};--y:${C.old[0][1] - 1}" aria-label="A black line"></button>`;
  h += U.letters(S).map((id, i) => { const H = C.harbours.find(q => q.id === id), [x, y] = Q.h[id] ? H.at : [H.at[0] < 50 ? 5 : 95, H.at[1]]; return `<button class="letter" data-letter="${id}" style="--x:${x};--y:${y - 5}" aria-label="A letter">${icon('Message in a bottle')}</button>`; }).join(''); const f = document.activeElement?.dataset?.b; P.querySelector('.top').innerHTML = h; if (f !== undefined) el(f)?.focus({ preventScroll: true });
}
const at2 = b => `--x:${b.x.toFixed(2)};--y:${b.y.toFixed(2)};--a:${(b.a || 0).toFixed(0)}deg`, el = n => P.querySelector(`[data-b="${n}"]`);
function draw() { wash(); shore(); marks(); boats(); }

/* ---------- the finger ---------- */
const spot2 = e => { const r = P.querySelector('.sheet2').getBoundingClientRect(); return [(e.clientX - r.left) / px, (e.clientY - r.top) / px]; };
P.addEventListener('pointerdown', e => {
  if (held || e.target.closest('.pbox') || e.target.closest('.dial')) return; const b = e.target.closest('[data-b]'); if (!b) return e.target.closest('button') || quiet ? 0 : beside(spot2(e)); e.preventDefault(); if (quiet) return; const n = +b.dataset.b;
  held = { n, id: e.pointerId, t0: performance.now(), x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, led: 0, idle: 0 };
});
addEventListener('pointermove', e => { if (held && e.pointerId === held.id) { held.x = e.clientX; held.y = e.clientY; } });
function beside(p) { // on the paper itself: something to point at, or the lead goes over the side
  const S = G.S, Q = S.paper; if (pointing) { const q = U.targets(S).map(t => [U.span(U.whereIs(S, t.id), p), t.id]).sort((a, b) => a[0] - b[0])[0]; if (q && q[0] < 9) return way(q[1]); return; }
  if (dial) return; if (sel !== null && !U.out(Q.b[sel])) { sel = null; boats(); return greet(); } if (Q.c.done && !S.seen.word && C.five.some(q => U.span(q, p) < 6)) { snd.pick(); return psay(W0().FIVEFAR); }
  const n = Q.b.findIndex((b, i) => U.out(b) && U.span([b.x, b.y], p) < 26 && (sel === i || U.span([b.x, b.y], p) < 18)); if (n < 0 || (!Q.oar && Q.crunch < 2)) return; const b = Q.b[n], s = U.sound(S, n, Math.atan2(p[1] - b.y, p[0] - b.x) * 180 / Math.PI); if (s === null) return; G.save(); tone([330, 294, 247, 196][s], .12, .2, 'triangle', .1); tone(700, 0, .03, 'square', .03); marks(); psay(W0().CALLED[b.w][s]);
}
const off = e => { const h = held; if (!h || (e.pointerId !== undefined && e.pointerId !== h.id)) return; if (h.led) return let_go(); held = null; if (h.key) return; slip(h.n); };
for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, off); document.addEventListener('visibilitychange', () => { if (document.hidden) let_go(); }); P.addEventListener('contextmenu', e => e.preventDefault());
const ARROW = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
addEventListener('keydown', e => { if (P.hidden || $('reveal').className || $('scene').className || app.classList.contains('open')) return; if (e.key === 'Escape') { e.preventDefault(); return quiet ? 0 : dial ? (dialOff(), greet()) : away2(); } const b = document.activeElement && document.activeElement.closest && document.activeElement.closest('[data-b]'), d = ARROW[e.key]; if (!b || !d || quiet) return; e.preventDefault(); if (!held) held = { n: +b.dataset.b, t0: 0, led: 0, key: d }; held.key = d; });
addEventListener('keyup', e => { if (held && held.key && ARROW[e.key]) let_go(); });

/* ---------- leading ---------- */
let knock = 0, said = 0, mute = 0; // mute: until when the box is kept for something else than the calls
function frame(t) {
  raf = requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000); last = t; if (dial) return dialTick(dt); if (!held || quiet || held.stop) return; const S = G.S, b = S.paper.b[held.n];
  if (!held.led && (held.key || Math.hypot(held.x - held.x0, held.y - held.y0) > 8 || t - held.t0 > 250)) { held.led = 1; sel = null; boats(); psay(first(b.w), ''); }
  if (!held.led) return; const to = held.key ? [b.x + held.key[0] * 12, b.y + held.key[1] * 12] : spot2({ clientX: held.x, clientY: held.y - LEAD }); if (U.span([b.x, b.y], to) < .6) return; const x = b.x, y = b.y, c0 = S.coins, r = U.row(S, held.n, to, dt), d = Math.hypot(b.x - x, b.y - y);
  if (d > .01) { b.a = turned(b.a || 0, Math.atan2(b.y - y, b.x - x) * 180 / Math.PI + 90, dt * 400); knock += d; if (knock > 2.4) { knock = 0; tone(150, 0, .05, 'triangle', .07, 90); tone(130, .11, .05, 'triangle', .05, 80); const w = el(held.n); w && w.classList.toggle('pull'); } }
  const e = el(held.n); if (e) e.style.cssText = at2(b); if (S.coins !== c0) purse(); if (r.call !== undefined) call(b, r.call); if (b.cell !== held.cell) { held.cell = b.cell; wash(); shore(); if (r.call !== undefined || U.been(S, [b.x, b.y])) marks(); } if (S.paper.all > 6 && U.wordReady(S)) follow(b.a);
  if (r.says) { psay(W0()[r.says]); mute = t + 2600; } if (r.type) happens(r, held.n);
}
const turned = (a, b, most) => { const d = ((b - a) % 360 + 540) % 360 - 180; return a + Math.max(-most, Math.min(most, d)); };
function call(b, n) { // what whoever sits in the bow shouts back
  const S = G.S, w = W0().CALLED[b.w][n], e = el(S.paper.b.indexOf(b)); if (e) { const m = e.querySelector('em'); m.textContent = w; m.className = ''; m.style.marginLeft = ''; const r = m.getBoundingClientRect(), p = P.getBoundingClientRect(); m.style.marginLeft = Math.min(0, p.right - 8 - r.right) + Math.max(0, p.left + 8 - r.left) + 'px'; m.className = 'cry n' + n; } if (held && last > mute) psay(b.last.map(c => W0().CALLED[b.w][c]).join(' '), ''); tone([330, 294, 247, 196][n], 0, .16, 'triangle', .1 + n * .03); if (n > 1) buzz([10, 30, 10]); const near = S.paper.s.some(q => Math.hypot(q[0] - b.x, q[1] - b.y) < 4); if (!near) S.paper.s.push([+b.x.toFixed(1), +b.y.toFixed(1), n]);
}
// the hand is taken away: they take in the oars, look up and wait
function let_go() {
  const h = held; if (!h) return; held = null; if (!h.led) return; const S = G.S, b = S.paper.b[h.n], r = U.lift(S, h.n); if (h.stop) { G.save(); boats(); return psay(W0().OARUP); } G.save(); if (P.hidden) return; boats(); marks(); tone(120, 0, .09, 'triangle', .12, 70); if (r.type === 'word') return theWord();
  if (r.type === 'lifted') { snd.good && snd.good(); return psay(W0().CABLE.lifted); } if (performance.now() < mute) { if (U.out(b)) b.waited = 1; return; } if (b.hold) return psay(W0().CABLE.hold); // what they have just said is still being read
  if (U.out(b)) psay(S.seen.word ? W0().FISHING : b.k === 'trawler' ? next('motor', W0().MOTOR) : b.waited ? next('put in', W0().PUTIN).replace('{P}', first(b.w)) : W0().LETGO, going || ''); if (U.out(b)) b.waited = 1;
}
const stop2 = () => { held = null; G.save(); draw(); purse(); };
function happens(r, n) {
  const S = G.S, b = S.paper.b[n], T = W0(), H = T.HARBOURS, box = r.type; if (['known', 'edge', 'dark', 'nobody', 'land', 'poor', 'poorcable'].includes(box)) { if (box === 'known' || last - said < 2600) return; said = last; if (box.startsWith('poor')) { snd.no(); mute = last + 6000; } return psay(T.STOPS[box]); }
  if (box === 'oar') { held.stop = 1; tone(240, 0, .18, 'sine', .12, 90); buzz([20, 40, 20]); boats(); return psay(T.OAR); } if (box === 'ring') return let_go();
  if (box === 'rock') {
    stop2(); quiet = 1; P.classList.add('crunch'); tone(70, 0, .5, 'sawtooth', .2, 38); tone(210, .02, .3, 'square', .08, 60); buzz([80, 40, 140]); psay(T.CRUNCH.replace('{calls}', r.calls.map(c => T.CALLED[b.w][c]).join(' ')).replace('{rock}', U.rockName(S, r.i)) + (S.paper.crunch === 2 ? ' ' + T.LEADLINE : '') + (r.box ? ' ' + T.FLOATS : '') + (r.net ? ' ' + T.CUTNET : '') + (r.cost ? ` -${r.cost}` : '')); return setTimeout(() => { quiet = 0; P.classList.remove('crunch'); if (!P.hidden) draw(); }, calm ? 100 : 700);
  }
  if (box === 'crate') { snd.coin(); boats(); marks(); mute = last + 9000; return psay(T.BOXED + (r.first && T.NOTICED[r.id] ? ' ' + T.NOTICED[r.id] : '')); } if (box === 'five') { mute = last + 9000; if (r.eat) stop2(); boats(); return psay(T.FIVE[r.n - 1], r.eat ? btn('feed', `Give them ${say('the {x}', b.id)}`, 1) : ''); }
  if (box === 'cable') { stop2(); return theCable(); }
  if (box === 'shore') { stop2(); snd.coin(); return scene(T.SHORE.map(s => G.dressUp({ ...s, text: s.text.replace('{P}', first(b.w)) })), () => { G.save(); draw(); psay(T.ASHORE); }); }
  if (box === 'quay') { stop2(); tone(200, 0, .1, 'triangle', .14); G.on.dots && G.on.dots(); const woke = r.woke; const word = () => { G.drawFams(); G.reveal({ id: r.brings, title: T.LANDED, name: r.brings, line: BY[r.brings].line, then: () => { purse(); draw(); psay(T.JOY); if (woke && woke.length) { const l = woke; going = null; $('pgo').innerHTML = btn('woke', T.WOKEN); woke0 = l; } } }); }; if (r.crate) { G.drawFams(); return G.reveal({ id: r.crate, title: T.LANDED, name: r.crate, line: BY[r.crate].line, then: r.brings ? word : () => woken(woke) }); } if (r.brings) return word(); if (woke && woke.length) return woken(woke); return r.fetched ? psay(T.FETCHED + ' +40', btn('thwart', T.SEARCH)) : psay(next('home', T.HOME)); }
  if (box === 'found') { stop2(); tone(392, 0, .5, 'sine', .1); tone(523, .16, .7, 'sine', .1); const h = H[b.at], q = U.wants(S, b.at); return psay(h.found.join(' ') + (r.rocks ? ` ${T.ROCKPAY} +${25 * r.rocks}` : '') + ' ' + (q && q.mend ? wish2(S, b.at, q) : h.ask), r.more ? btn(`hand:${n}:${b.at}`, `Give them ${say('the {x}', b.id)}`, 1) : ''); }
  if (box === 'given' || box === 'mended') return handed(r, n);
  if (box === 'there') { stop2(); return psay((r.rocks ? T.ROCKPAY + ` +${25 * r.rocks} ` : '') + there(S, b.at), harbourGo(S, b.at)); } stop2();
}
const harbourGo = (S, id) => id === 'pilots' && U.nearRock(S) && !S.got['Calculating machine'] ? btn('rock', `${money()}60 ${W0().ROCK60[0].toLowerCase()}`) : '';
const there = (S, id) => { if (id === 'shore') return W0().THERE; const q = U.wants(S, id), h = W0().HARBOURS[id], w = S.paper.h[id]; return q ? wish2(S, id, q) : w.n === 2 && w.ok ? next('well' + id, h.well) : say(h.given, w.id); };
function wish2(S, id, q) { const h = W0().HARBOURS[id]; if (!q.mend) return `${U.hState(S, id) === 'again' ? h.again : h.ask}${tagWord(q)}`; const f = W0().HARBOURS[q.mend], w = S.paper.h[q.mend]; return `${say(U.trouble(S, q.mend)[1], w.id)}${tagWord(q)}`; }
const tagWord = q => q.only ? '' : ` ${TAGNAME[q.want][0].toUpperCase() + TAGNAME[q.want].slice(1)}.`;
function handed(r, n) { const S = G.S, b = S.paper.b[n]; held = null; G.save(); draw(); snd.coin(); purse(); const t = say(r.text, r.item) + ` +${r.c}` + (r.rocks ? ` ${W0().ROCKPAY} +${25 * r.rocks}` : ''); if (!r.gift) return psay(t, ''); G.drawFams(); G.reveal({ id: r.gift, title: r.giftText, name: r.gift, line: BY[r.gift].line, then: () => psay(t, '') }); }
function woken(l) { draw(); if (l && l.length) { woke0 = l; psay('', btn('woke', W0().WOKEN)); } else psay(next('home', W0().HOME)); }

/* ---------- the slip: one boat, close up ---------- */
let opened = 0; // the box may rise under the finger that asked for it, and that finger must not press anything in it
function slip(n) {
  const S = G.S, b = S.paper.b[n], T = W0(), q = U.out(b); sel = n; boats(); snd.pick(); opened = performance.now(); if (!q) {
    if (cargo) { const r = U.load(S, n, cargo), x = cargo; if (r.type === 'ok') { cargo = null; G.save(); boats(); return psay(say(T.ABOARD, x), quayGo(S, n)); } snd.no(); return psay(say(r.type === 'hate' ? T.HATES.replace('{P}', first(b.w)) : T.NOTTHAT, x), quayGo(S, n)); }
    return psay(`${first(b.w)}. ${b.id ? say(T.HAS, b.id) : T.EMPTY}`, quayGo(S, n)); }
  if (!S.paper.oar) return psay(S.paper.lifts ? T.WAITS.short[0] + ' ' + T.FINGER : `${T.TAPBOAT} ${T.FINGER}`, '');
  if (cargo && !b.net) return psay(say(T.NETASK, cargo), btn(`net:${n}`, 'Let it down', 1) + btn('back', 'Keep it'));
  psay(waits(S, b), (b.net ? btn(`haul:${n}`, b.net.left > 0 ? "The net's still down" : 'Haul in', 1, b.net.left > 0) : '') + (S.got.Wireless ? btn(`dial:${n}`, `${money()}10 to listen`) : '') + (S.got.Sonar ? btn(`ping:${n}`, `${money()}25 to ask the bottom`) : '') + (b.at ? harbourGo(S, b.at) : ''));
}
const waits = (S, b) => { const T = W0().WAITS, n = S.paper.now - (b.since || 0); if (S.seen.word) return W0().FISHING; if (S.seen.tables && !b.plates) { b.plates = 1; return W0().PLATES; } if (b.at && b.at !== 'shore') return there(S, b.at); return n > 150 ? T.long : n > 40 ? T.own[b.w] : n > 9 ? next('mid', T.mid) : next('short', T.short); };
const abroad = (S, n) => { const b = S.paper.b[n]; return b.id && BY[b.id].at !== S.place && !S.paper.ship && S.got.Wireless ? Object.values(PLACE).filter(p => p.id !== 'sea' && S.tow.includes(p.id)) : []; };
const quayGo = (S, n) => { const b = S.paper.b[n], far = abroad(S, n).length, fit = U.fits(S).length, more = far && fit ? T_().ELSE : far ? T_().FURTHER : fit ? T_().BIGGER : ''; return btn(`load:${n}`, b.id ? 'Something else' : 'Put something on board', !b.id) + btn(`who:${n}`, "Change who's in front") + (more ? btn(`yard:${n}`, more) : '') + btn('back', 'Back'); }, T_ = () => W0().YARD;
G.pages.quay = n => { const S = G.S, T = W0(), row = (pic, name, small, k, c) => `<div class="row"><span>${icon(pic)}</span><div><b>${name}</b><small>${small}</small></div><button class="btn" data-quaydo="${k}"${S.coins < c ? ' disabled' : ''}>${money()}${c}</button></div>`; return [T.YARD.title, abroad(S, n).map(p => row(S.paper.b[n].id, up2(p.to), T.YARD.send, `ship:${n}:${p.id}`, 200)).join('') + U.fits(S).map(k => row(k === 'dinghy' ? 'Dinghy' : 'Trawler', up2(T.FIT[k].name), T.FIT[k].ask, `fit:${k}`, U.COST[k])).join('')]; }, up2 = t => t[0].toUpperCase() + t.slice(1);
G.pages.aboard = n => { const S = G.S, b = S.paper.b[n], own = shelf(S).filter(i => i.fam !== 'lost' && !asleep(S, i.id)); return [first(b.w), `<div class="bench"><span>${head(b.w)}</span><p id="wsay" aria-live="polite">${W0().LOAD}</p></div><div class="bk" style="margin-top:14px">${own.map(i => `<button data-stow="${n}|${i.id}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`]; };
G.pages.bow = n => { const S = G.S, l = U.crew(S); return ['In the bow', `<p>${W0().BOW}</p>` + l.map(p => `<div class="row"><span><span class="face2">${head(p)}</span></span><div><b>${person(p).name}</b><small>${W0().CALLED[p].join(' ')}</small></div>${S.paper.b[n].w === p ? '' : `<button class="btn" data-bow="${n}|${p}">Choose</button>`}</div>`).join('')]; };
G.pages.wanted = () => { const S = G.S, s = S.paper.ship, a = S.at[s.to] || { got: {} }; return [PLACE[s.to].name, `<p>${W0().BRING}</p><div class="bk">${ITEMS.filter(i => a.got[i.id] && i.at === s.to && i.fam !== 'lost').map(i => `<button data-want="${i.id}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`]; };

/* ---------- the dial ---------- */
function dialOn(n) {
  const S = G.S; if (!U.coin(S)) return snd.no(); G.save(); purse(); snd.coin(); const b = S.paper.b[n]; dial = { n, deg: -90, clear: 0, id: null, left: 720 }; const d = document.createElement('div'); d.className = 'dial'; d.tabIndex = 0; d.setAttribute('role', 'slider'); d.setAttribute('aria-label', 'The dial'); d.addEventListener('keydown', e => { const m = { ArrowLeft: -3, ArrowRight: 3 }[e.key]; if (!m || !dial) return; e.preventDefault(); dial.deg += m; dial.left -= 3; }); d.innerHTML = `<i>${craft(7, '')}</i>`; P.classList.add('dials'); P.append(d); psay(W0().DIAL, btn('undial', 'Take off the earphones')); let a = null;
  const ang = e => { const r = d.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  d.addEventListener('pointerdown', e => { e.preventDefault(); a = ang(e); d.setPointerCapture(e.pointerId); }); d.addEventListener('pointermove', e => { if (a === null || !dial) return; const q = ang(e), m = ((q - a) % 360 + 540) % 360 - 180; a = q; dial.deg += m; dial.left -= Math.abs(m); if (Math.floor(dial.deg / 6) !== dial.t) { dial.t = Math.floor(dial.deg / 6); tone(900, 0, .012, 'square', .01); } }); d.addEventListener('pointerup', () => { a = null; });
  hiss(1);
}
let air2 = null; function hiss(v) { try { const c = G.ac; if (!c || G.mute) return; if (!air2) { const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = .5; g.gain.value = 0; s.connect(f).connect(g).connect(c.destination); s.start(); air2 = { s, g, c }; } air2.g.gain.linearRampToValueAtTime(v * .035, air2.c.currentTime + .08); } catch (e) {} }
function dialOff() { if (!dial) return; dial = null; P.classList.remove('dials'); P.querySelector('.dial')?.remove(); if (air2) { const a = air2; air2 = null; try { a.g.gain.linearRampToValueAtTime(0, a.c.currentTime + .2); setTimeout(() => a.s.stop(), 300); } catch (e) {} } }
function dialTick(dt) {
  const S = G.S, D = dial, d = P.querySelector('.dial'); S.paper.turned = 720 - D.left; const r = U.hear(S, D.n, ((D.deg % 360) + 360) % 360), k = r ? r.clear : 0; d.firstChild.style.transform = `rotate(${D.deg.toFixed(1)}deg)`; hiss(1 - k * .85); const T = r && W0().VOICES[r.id].text;
  if (T && k > .25) { const show = [...T].map((c, i) => c === ' ' || ((i * 73 + 11) % 100) / 100 < k * 1.12 ? c : '.').join(''); if ($('psay2').textContent !== show) $('psay2').textContent = show; } else if (D.id) { psay(W0().DIAL); } D.id = T && k > .25 ? r.id : null; D.clear = k > .8 ? D.clear + dt : 0;
  if (D.clear > 1.2) { const got = U.caught(S, D.n, r.id, D.deg); dialOff(); G.save(); draw(); [0, 4, 7].forEach((n, i) => tone(392 * 2 ** (n / 12), i * .12, .5, 'sine', .08)); if (got && got.item) { G.drawFams(); psay(T, btn('heard:' + r.id, 'Take off the earphones', 1)); } else psay(T, btn(W0().VOICES[r.id].then ? 'heard:' + r.id : 'back', 'Take off the earphones')); return; }
  if (D.left <= 0) { dialOff(); psay(W0().DIALEND, ''); }
}

/* ---------- the big moments ---------- */
function theCable() { // word by word along the line your finger drew
  const S = G.S, T = W0().CABLE, p = [...S.paper.c.path].reverse().concat(...C.old.slice(0, -1).reverse().map((q, i, l) => { const a = i ? l[i - 1] : C.old.at(-1); return [0, .2, .4, .6, .8, 1].map(t => [a[0] + (q[0] - a[0]) * t, a[1] + (q[1] - a[1]) * t]); })), D = p.map((q, i) => i ? U.span(q, p[i - 1]) : 0).map((s => d => s += d)(0)), L = [...T.words], svg = P.querySelector('.marks'), len = i => p[Math.max(0, D.findIndex(d => d >= (i + .6) / (L.length + .4) * D.at(-1)))]; quiet = 1; psay('', ''); let i = 0; P.classList.add('still');
  const go = () => { if (P.hidden) { quiet = 0; return; } if (i < L.length) { const [x, y] = len(i); if (L[i] !== ' ') { svg.insertAdjacentHTML('beforeend', `<text class="wire" x="${x.toFixed(1)}" y="${(y + 1.8).toFixed(1)}">${L[i]}</text>`); tone(1400, 0, .02, 'square', .05); buzz(5); } i++; return setTimeout(go, calm ? 60 : 430); }
    tone(880, .5, .1, 'sine', .12); tone(880, .7, .1, 'sine', .12); tone(880, .9, .1, 'sine', .12); setTimeout(() => { quiet = 0; P.classList.remove('still'); scene(T.after.map(t => ({ text: t, cls: 'black', hold: 900 })), () => { S.paper.due = ''; G.save(); if (!P.hidden) { draw(); purse(); psay(T.tray.replace('{n}', Math.round((S.paper.paid || 0) / 4))); } }); }, calm ? 200 : 1700); }; setTimeout(go, 900);
}
let herd = null; function follow(a) { // from now on everybody goes where your finger goes
  if (!herd) { herd = 1; P.classList.add('all'); } P.querySelectorAll('.five').forEach(e => { e.style.setProperty('--a', a + 'deg'); const r = a * Math.PI / 180; e.dx = (e.dx || 0) + Math.sin(r) * .06; e.dy = (e.dy || 0) - Math.cos(r) * .06; e.style.translate = `${e.dx * px}px ${e.dy * px}px`; });
}
function theWord() {
  const S = G.S, T = W0().WORD; quiet = 1; G.save(); psay('', ''); P.classList.add('looks'); setTimeout(() => { if (P.hidden) { quiet = 0; return; } P.classList.remove('looks'); P.querySelector('.boat') && P.querySelector('.boat').classList.add('leads'); P.classList.add('rowhome'); let i = 0; const k = setInterval(() => { tone(150, 0, .05, 'triangle', .07, 90); tone(130, .11, .05, 'triangle', .05, 80); if (++i > 9 || P.hidden) clearInterval(k); }, 420);
    setTimeout(() => { herd = null; quiet = 0; scene(T.map(G.dressUp), () => { S.paper.due = ''; G.save(); if (!P.hidden) { P.classList.remove('rowhome', 'all'); draw(); psay(W0().EMPTYSEA); } }); }, calm ? 300 : 5900); }, calm ? 500 : 2000);
}

/* ---------- what it says when you come, and taps ---------- */
function greet() {
  const S = G.S, T = W0(), Q = S.paper, l = U.letters(S), once = (k, m) => { if (S.seen[k]) return ''; S.seen[k] = 1; return m + ' '; }; pointing = 0; P.classList.remove('points');
  if (cargo) return psay(say(T.BROUGHT, cargo), btn('back', 'Put it back')); if (Q.ship && !Q.ship.want) return psay(T.BRING, btn('want', 'Choose', 1)); if (Q.back) return psay(say(T.SHIPBACK, Q.back), btn('shipback', 'Take it in', 1)); if (!Q.oar && U.out(Q.b[0])) return psay(Q.lifts ? T.WAITS.short[0] : T.FIRSTBOAT, '');
  if (Q.oil === 1) { Q.oil = 2; G.save(); return psay(T.JAM, btn('back', 'Yes')); } const n = Q.b.findIndex(b => b.net && b.net.left <= 0);
  psay(((S.sib.sea || 0) >= 1 && !S.got.Wireless ? once('blink', T.SEEBLINK) : '') + (U.wordReady(S) ? T.CHANGE : l.length ? T.LETTER : Q.ship && Q.b.length < 2 ? say(T.AWAY, Q.ship.id) : Q.put ? T.STILLOUT : S.seen.word ? next('quiet', T.QUIET) : U.onlyDoor(S) ? T.ONLYDOOR : next('paper', T.LEAD)), (n >= 0 ? btn(`haul:${n}`, 'Haul in the net', 1) : '') + (S.got['Calculating machine'] && (Q.asked || Q.heard.forecast) ? btn('strip', Q.asked ? 'The machine' : `${money()}150 ${T.ASKFIRST}`) : '') + (U.bookOpen(S) && onBench(S).length ? btn('book', 'The notebook') : ''));
}
P.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || quiet || (e.detail && b.closest('.pbox') && performance.now() - opened < 350)) return; const S = G.S, T = W0(); if (b.dataset.b && e.detail === 0) return slip(+b.dataset.b); if (b.dataset.letter) { snd.pick('old'); const q = U.wants(S, b.dataset.letter); return psay(wish2(S, b.dataset.letter, q), btn('back', 'Fold it up')); } if ('far' in b.dataset) { if (pointing && S.paper.heard.forecast) return way('shore'); snd.pick(); return psay(next('far', T.LIGHT), btn('back', 'Yes')); } if ('stub' in b.dataset) { snd.pick(); return psay(T.CABLE.tap, btn('back', 'Yes')); }
  if (!b.dataset.p) return; const [k, a, c] = b.dataset.p.split(':');
  if (k === 'out') away2(); else if (k === 'back') { cargo = null; sel = null; boats(); greet(); } else if (k === 'load') G.show('aboard', +a); else if (k === 'who') G.show('bow', +a); else if (k === 'book') { const x = onBench(S).find(x => knows(S, x)) || onBench(S)[0]; if (x) G.show('page', x); else greet(); }
  else if (k === 'net') { const x = cargo; cargo = null; const r = U.cast(S, x, +a); G.save(); if (r === null) return snd.no(); tone(300, 0, .3, 'sine', .14, 90); boats(); psay(T.ALONE.cast, ''); }
  else if (k === 'haul') { const r = U.haul(S, +a); G.save(); if (!r) return; for (let i = 0; i < 6; i++) tone(150 + i * 26, i * .09, .06, 'triangle', .14); boats(); if (r.type === 'new') { away2(); return setTimeout(() => G.gained(r.from, r), calm ? 0 : 320); } snd.miss(); psay(r.text, ''); }
  else if (k === 'dial') dialOn(+a); else if (k === 'undial') { dialOff(); greet(); } else if (k === 'ping') ping(+a); else if (k === 'hand') handed(U.give(S, +a, c), +a);
  else if (k === 'yard') G.show('quay', +a);
  else if (k === 'want') G.show('wanted'); else if (k === 'shipback') { const x = U.unload(S), l = (T.FROM || {})[S.paper.from]; G.save(); G.draw(); psay(say(T.UNLOADED, x) + (l ? ' ' + next('from ' + S.paper.from, l) : ''), ''); } else if (k === 'strip') { if (S.paper.asked) machine(); else way('shore'); } else if (k === 'way') way(a); else if (k === 'thwart') psay(`${T.NOTEBOOK} ${T.PAYS}`, btn('back', 'Yes')); else if (k === 'feed') { S.paper.fed = 1; G.save(); snd.pick(); psay(T.FIVEEAT, ''); } else if (k === 'woke') { away2(); setTimeout(() => G.works && G.works.wake && G.works.wake(woke0 || []), calm ? 0 : 340); }
  else if (k === 'rock') { const i = U.askRock(S); if (i === null) return snd.no(); G.save(); purse(); marks(); snd.coin(); psay(T.ROCK60[1], harbourGo(S, 'pilots')); } else if (k === 'heard') { const V = T.VOICES[a]; if (!V.gives) psay(V.then, btn('back', 'Yes')); else G.reveal({ id: V.gives, title: V.title, name: V.gives, line: BY[V.gives].line, then: () => psay(V.then, btn('back', 'Yes')) }); }
});
function ping(n) { const S = G.S, b = S.paper.b[n], r = U.ping(S, n); if (!r) return snd.no(); G.save(); purse(); tone(1180, 0, 1.1, 'sine', .12, 1120); buzz(12); const o = document.createElement('i'); o.className = 'pingo'; o.style.cssText = at2(b); P.querySelector('.top').append(o); setTimeout(() => { o.remove(); if (P.hidden) return; marks(); r.found.forEach((_, i) => tone(1180, i * .09, .3, 'sine', .05)); psay(r.text, $('pgo').innerHTML); }, calm ? 50 : 1100); }
const printed = t => { const e = $('psay2'); e.innerHTML = `<span class="strip">${esc(t)}</span>`; for (let i = 0; i < 8; i++) tone(620 + i % 3 * 90, i * .06, .03, 'square', .03); };
function machine() { const S = G.S; pointing = 1; P.classList.add('points'); printed(U.strip(S)); $('psay2').append(' ' + W0().ASKMORE); $('pgo').innerHTML = [...new Map(U.targets(S).map(q => [q.name, q])).values()].map(q => btn(`way:${q.id}`, `${money()}150 ${q.name}`)).join('') + btn('back', 'Enough'); }
function way(id) { const S = G.S, r = U.ask(S, id); if (!r) return snd.no(); pointing = 0; P.classList.remove('points'); G.save(); purse(); draw(); printed(`${r.name}. ${r.bends} bend${r.bends === 'One' ? '' : 's'}.`); $('pgo').innerHTML = btn('back', 'Tear it off'); }
function coat() { if (P.hidden) { P.innerHTML = ''; P.hidden = false; P.classList.add('on', 'wickonly'); } const S = G.S, T = W0().COAT, L = W0().TABLES; scene(L.before.map(G.dressUp), () => wick0(() => scene(L.after.map(G.dressUp), () => { S.seen.tables = Date.now(); G.save(); if (P.classList.contains('wickonly')) { P.classList.remove('wickonly', 'on'); P.hidden = true; } else if (!P.hidden) { draw(); greet(); } }))); }
function wick0(done) { // the last one is not lit. Keep your finger on it until it takes
  const o = document.createElement('div'), T = W0().TABLES; o.className = 'wick0'; o.innerHTML = `<button aria-label="The wick">${fig('lampout')}<i></i></button><p aria-live="polite">${T.wick}</p>`; P.append(o); void o.offsetWidth; o.classList.add('on'); const b = o.firstChild, p = o.lastChild; let t0 = 0, r = 0;
  const go = () => { const q = Math.min(1, (performance.now() - t0) / 3200); b.style.setProperty('--q', q); if (q >= 1) { b.innerHTML = fig('lamp') + '<i></i>'; b.disabled = true; t0 = 0; tone(262, 0, 1.6, 'sine', .1); tone(330, .2, 1.6, 'sine', .08); buzz([30, 60, 120]); return setTimeout(() => { done(); setTimeout(() => o.remove(), 400); }, calm ? 200 : 1600); } r = requestAnimationFrame(go); };
  const start = e => { e.preventDefault(); if (t0 || b.disabled) return; t0 = performance.now(); go(); }, end = () => { if (!t0) return; t0 = 0; cancelAnimationFrame(r); b.style.setProperty('--q', 0); p.textContent = T.longer; }; b.addEventListener('pointerdown', start); b.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); }); b.addEventListener('keyup', end); for (const x of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(x, end);
}
$('body').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !U.has(G.S)) return; const q = b.dataset, S = G.S, T = W0();
  if (q.quaydo) { const [k, a, c] = q.quaydo.split(':'); if (k === 'fit') { if (!U.fit(S, a)) return snd.no(); G.save(); G.hide(); purse(); draw(); snd.coin(); psay(T.FIT[a].done, ''); } else { if (!U.sail(S, +a, c)) return snd.no(); G.save(); purse(); draw(); G.show('wanted'); } }
  else if (q.stow) { const [n, x] = q.stow.split('|'), r = U.load(S, +n, x); if (r.type !== 'ok') { snd.no(); $('wsay').textContent = say(r.type === 'hate' ? T.HATES.replace('{P}', first(S.paper.b[n].w)) : T.NOTTHAT, x); $('body').scrollTop = 0; return; } G.save(); snd.pick(BY[x].fam); G.hide(); boats(); psay(say(T.ABOARD, x), quayGo(S, +n)); }
  else if (q.bow) { const [n, p] = q.bow.split('|'); U.man(S, +n, p); G.save(); snd.pick(); G.hide(); boats(); psay(T.INFRONT.replace('{P}', first(p)), quayGo(S, +n)); } else if (q.want) { S.paper.ship.want = q.want; G.save(); snd.pick(); G.hide(); psay(T.SAILED, ''); }
});
// from the outside: the captain sends you here to fetch a crate
G.paper = { coat, come, away: away2, draw, get px() { return px; }, get held() { return held; }, get dial() { return dial; }, slip, theWord };
G.on.floor();
}
