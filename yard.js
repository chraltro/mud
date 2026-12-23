// Out the back: the pit, the bench and the road. Everything that finds what cannot be mixed.
// Words and tables are in finds.js, rules in engine.js.
{
const G = window.__game, { $, app, calm, tone, snd, buzz, next } = G, PX = 24, near = i => icon(i), money = () => $('purse').querySelector('svg,.money').outerHTML;
const face = p => `<span class="face2">${head(p, 1)}</span>`, person = p => PEOPLE.find(q => q.id === p);

/* ---------- the sign beside the families ---------- */
const floor = G.on.floor, alone = G.on.alone;
G.on.floor = () => {
  floor(); const S = G.S, a = $('alone'); if (!home(S)) { a.classList.remove('yard'); return; }
  const on = yard(S), t = S.trip, ready = t && t.left <= 0, tool = S.got['Spade with a twist'] ? 'Spade with a twist' : S.got.Spade ? 'Spade' : S.got.Museum ? 'Museum' : 'Map', k = `yard${ready}${tool}`;
  a.hidden = !on; if (on && a.dataset.k !== k) { a.dataset.k = k; a.className = 'yard' + (ready ? ' ready' : ''); a.innerHTML = ready ? face(t.who) : icon(tool); a.setAttribute('aria-label', ready ? `${person(t.who).name} is back` : 'Out the back'); }
};
G.on.alone = () => { if (!home(G.S)) return alone(); const id = G.sel; if (id) G.drop(); G.show(id && BENCH[id] && G.S.got.Museum && G.S.bench[id] !== 1 ? 'bench' : 'yard', id); };

/* ---------- the village grows ---------- */
const hills = () => {
  const S = G.S, h = $('hills'), l = home(S) ? GROWN.map((q, n) => q.hill && q.when(S) ? n : -1).filter(n => n >= 0) : [], k = 'k' + l; if (h.dataset.k === k) return; const had = h.dataset.k; h.dataset.k = k;
  h.innerHTML = l.map(n => { const [x, y, s] = GROWN[n].hill, w = s * .18; return `<b class="${had && !had.slice(1).split(',').includes('' + n) ? 'up' : ''}" style="right:${(432 - x * .18 - w / 2).toFixed(1)}px;bottom:${((800 - y) * .18).toFixed(1)}px;width:${w.toFixed(1)}px;height:${w.toFixed(1)}px">${grownPic(n)}</b>`; }).join('');
};
const floor2 = G.on.floor; G.on.floor = () => { floor2(); hills(); };
let wait = 0; const early = {}; const fetchFirst = (...l) => l.forEach(u => { if (!early[u]) { early[u] = 1; new Image().src = u; } }); // so that nothing pops in empty

/* ---------- the page behind the shop ---------- */
let lay = null, put = [], who = null; // what lies on the bench, what is put beside it, who is asking to go
const row = (pic, h, p, b) => `<div class="row"><span>${pic}</span><div><b>${h}</b><small>${p}</small></div>${b || ''}</div>`;
G.pages.yard = () => {
  fetchFirst(SCENES.bench, SCENES.ground); const S = G.S, g = nextGround(S), t = S.trip, on = onBench(S), go = goers(S); let h = '';
  if (S.got.Spade) h += row(icon(S.got['Spade with a twist'] ? 'Spade with a twist' : 'Spade'), 'The hole', g ? digging(S) && S.pit.at ? `${Math.floor(S.pit.at)} spades deep so far. It gets dearer further down.` : g.from ? `Down to ${g.from} spades you know the way. From there it costs ${g.cost} a spade.` : `It starts at the grass and costs ${g.cost} a spade.` : PIT.empty, g ? '<button class="btn red" data-pit>Dig</button>' : '');
  if (S.got.Museum) h += '<h3>The bench</h3>' + (on.length ? `<p>Put something on it and ask what it was for.</p><div class="lie">${on.map(x => `<button data-lay="${x}" class="${knows(S, x) ? '' : 'no'}" aria-label="${x}">${icon(x)}</button>`).join('')}</div>` : '<p>There is nothing on it that you do not understand. That worries you a little.</p>');
  if (S.got.Map) h += `<h3>${ROAD.name}</h3>` + (t ? row(face(t.who), person(t.who).name, t.left > 0 ? next('away', ROAD.away) : 'Is back, and is standing in the doorway.', t.left > 0 ? '' : '<button class="btn red" data-back>Listen</button>') : go.length ? go.map(p => row(face(p), person(p).name, S.trips[p] ? TRIPS[p].no : 'Wants to go and look at the empty houses.', `<button class="btn" data-send="${p}" ${S.coins < TRIPS[p].cost ? 'disabled' : ''}>${money() + TRIPS[p].cost}</button>`)).join('') : `<p>${ROAD.none}</p>`);
  return ['Out the back', h];
};
// everything on the shelf, to choose from. skip: what is no use here
const choose = (attr, on, skip) => `<div class="bk">${shelf(G.S).filter(i => i.fam !== 'lost' && i.at === G.S.place && !skip(i.id)).map(i => `<button data-${attr}="${i.id}" class="${on.includes(i.id) ? 'on' : ''}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`;
G.pages.bench = x => {
  const S = G.S; if (x && x !== lay) { lay = x; put = []; } const B = BENCH[lay], ok = knows(S, lay);
  return [lay, `<div class="bench"><div class="cloth"><span>${icon(lay)}</span>${ok ? `<div class="slots">${[0, 1, 2].map(n => put[n] ? `<button data-put="${put[n]}" aria-label="Take ${put[n]} away">${icon(put[n])}</button>` : '<i></i>').join('')}</div>` : ''}</div><p id="bsay" aria-live="polite">${ok ? B.ask : next('notyet', NOTYET)}</p>${ok ? `<button class="btn red" data-study ${put.length < 3 || S.coins < B.cost ? 'disabled' : ''}>${money()}${B.cost} to try it</button>` : '<p class="sheetrow" style="justify-content:center"><button class="btn" data-yard>Put it back</button></p>'}</div>${ok ? `<p style="margin:14px 0 8px">Three things of your own that belong with it.</p>` + choose('put', put, i => i === lay) : ''}`];
};
G.pages.road = p => { who = p || who; const T = TRIPS[who]; return [person(who).name, `<div class="bench"><span>${head(who, 1)}</span><p id="bsay" aria-live="polite">${G.S.trips[who] ? T.no : 'What goes in the bag? There is room for one thing.'}</p></div><p style="margin:14px 0 8px">You know what people love by now, and what they cannot stand.</p>${choose('bag', [], () => false)}`]; };
const say2 = t => { const e = $('bsay'); if (e) { e.textContent = t; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'sw .25s'; } };
const redraw = p => { const y = $('body').scrollTop; $('body').innerHTML = G.pages[p]()[1]; $('body').scrollTop = y; };
const brought = r => { G.drawFams(); G.drawShelf(r.item); G.drawPurse(); G.reveal({ id: r.item, title: `${person(r.who).name} is back`, name: r.item, line: r.text, then: () => G.drawShelf(r.item) }); };
// the first look at what is out there. It hangs in the book afterwards
const ruins = done => G.scene([
  { photo: 'ruins', cam: [.5, .6, 2.3], text: 'Ragnar went past the last field and kept walking.', hold: 1400, cls: 'low' }, { photo: 'ruins', cam: [.15, .2, 2.6], text: '"There was writing on every wall," he says. "The same on all of them. I cannot read, but I can see that."', hold: 1600, cls: 'low' },
  { photo: 'ruins', cam: [.13, .42, 2.6], text: '"They had laid the table. There was dust on the plates. I wiped one of them. I do not know why."', hold: 1600, cls: 'low' }, { photo: 'ruins', cam: null, text: 'He had taken his helmet off. He only noticed when he was home again.', hold: 1600, cls: 'low' }], done);
const hung = G.on.pictures; G.on.pictures = S => (home(S) && S.got['Broken door'] ? `<h3>Past the last field</h3><div class="hung" role="img" aria-label="An empty street with grass in it. Ragnar stands there with his helmet in his hand" style="background-image:url(${SCENES.ruins})"></div>` : '') + (hung ? hung(S) || '' : '');
$('body').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const q = b.dataset, S = G.S;
  if ('pit' in q) { G.hide(); down(); }
  else if ('yard' in q) G.show('yard');
  else if (q.lay) { snd.pick('old'); G.show('bench', q.lay); }
  else if (q.put) { const n = put.indexOf(q.put); if (n >= 0) put.splice(n, 1); else if (put.length < 3) put.push(q.put); else return snd.no(); snd.pick(BY[q.put].fam); redraw('bench'); }
  else if ('study' in q) {
    const x = lay, r = study(S, x, put); G.drawPurse(); if (r.type === 'poor') return snd.no(); G.save();
    if (r.type === 'new') { lay = null; put = []; G.hide(); G.drawFams(); G.drawShelf(r.item); G.reveal({ id: r.item, title: r.text, name: r.item, line: BY[r.item].line, then: () => { G.on.floor(); G.drawShelf(r.item); } }); return; }
    if (r.type === 'settled') { lay = null; put = []; G.hide(); G.reveal({ id: x, title: 'That is settled, then', name: x, line: r.text }); return; }
    if (r.type === 'belief') { put = []; redraw('bench'); say2(r.text + (r.c ? ' People pay to come and see it.' : '')); r.c ? (snd.coin(), G.drawPurse()) : snd.no(); return; }
    snd.miss(); redraw('bench'); say2(r.text + (r.fam ? ` You think of something ${FAM[r.fam][1]}.` : ''));
  }
  else if (q.send) { snd.pick('folk'); G.show('road', q.send); }
  else if (q.bag) {
    const r = send(S, who, q.bag); if (r.type === 'hate') { snd.no(); G.save(); return say2(r.text); } if (r.type !== 'gone') return snd.no(); G.save(); snd.coin(); G.drawPurse(); G.hide(); G.on.floor(); G.msg(person(who).name, `${r.text} ${say('The {x} is in the bag.', q.bag)}`);
  }
  else if ('back' in q) {
    const r = back(S); if (!r) return; G.save(); G.hide(); G.on.floor(); if (r.type === 'new' && r.who === 'ragnar') return ruins(() => brought({ ...r, text: 'He brought half a door. The other half would not come.' })); if (r.type === 'none') { snd.miss(); return G.reveal({ face: r.who, title: person(r.who).name, name: 'Came home with nothing', line: r.text }); }
    brought(r);
  }
});

/* ---------- the pit ---------- */
const P = $('pit'); let held = 0, raf = 0, last = 0, v = 0, rung = 0, chop = 0, busy = 0;
const psay = t => { $('psay').innerHTML = '<span></span>'; $('psay').firstChild.textContent = t; };
const bottom = () => Math.max(...openGround(G.S).map(g => g.to));
// one painted band at the top of a layer, and further down the same stones again, fainter and the other way round
const strata = (n, high) => { const w = Math.min(540, P.parentNode.clientWidth) * .3, e = []; for (let y = w * .95, k = 0; y < high - w; y += w * (1.15 + k % 3 * .2), k++) e.push(`<i class="gp e${n < 2 ? ' lo' : ''}" style="top:${y.toFixed()}px;background-position:0 ${n * 25}%;transform:scaleX(${k % 2 ? 1 : -1})"></i>`); return `<i class="gp${n ? '' : ' grass'}" style="background-position:0 ${n * 25}%"></i>${e.join('')}`; };
function down(again) {
  const S = G.S, fresh = again === true || !digging(S); if (!digging(S) && !hole(S)) return; G.save();
  const deep = GROUND[GROUND.length - 1].to; P.innerHTML = `<div id="ground"><div class="top"></div>${GROUND.map((g, n) => `<div class="lay" style="top:${g.from * PX}px;height:${(g.to - g.from) * PX}px;background:${g.col}">${strata(n, (g.to - g.from) * PX)}<b>${S.got[g.need] || g.from <= bottom() ? g.name : ''}</b></div>`).join('')}<div class="lay" style="top:${deep * PX}px;height:900px;background:linear-gradient(#2d415c,#0d1420 340px)"></div>${Array.from({ length: Math.floor(deep / 5) }, (_, i) => `<div class="m" style="top:${(i + 1) * 5 * PX}px"><s>${(i + 1) * 5}</s></div>`).join('')}${S.pit.hole.filter(h => S.pit.known[h.x] && !h.gone).map(h => `<div class="chalk" style="top:${h.d * PX - 2}px"></div>`).join('')}<div id="shaft"></div></div><div id="glow"></div><div id="tool">${icon(S.got['Spade with a twist'] ? 'Spade with a twist' : 'Spade')}</div><h2 id="deep"></h2><div id="pcoin"></div><div id="pbox"><p id="psay" aria-live="polite"></p><button id="phold">Hold to dig</button><button id="pup">Go up</button></div>`;
  P.hidden = false; void P.offsetWidth; P.classList.add('on'); tone(98, 0, .9, 'triangle', .14, 70); draw(); psay(S.seen.pit ? fresh ? next('pits', PIT.start) : 'You are where you left it.' : PIT.first); S.seen.pit = 1; G.save();
  const b = $('phold'); b.addEventListener('contextmenu', e => e.preventDefault()); $('pup').addEventListener('click', up);
}
function up() { stop(); P.classList.remove('on'); tone(140, 0, .4, 'sine', .1, 260); setTimeout(() => { P.hidden = true; P.innerHTML = ''; }, calm ? 0 : 300); G.save(); G.draw(); }
function draw() {
  const S = G.S, at = S.pit.at, r = ring(S); $('ground').style.transform = `translate3d(0,${P.clientHeight * .44 - at * PX}px,0)`; $('shaft').style.height = Math.max(0, at * PX) + 'px'; $('deep').innerHTML = `${Math.floor(at)}<small>spades down, ${costAt(at)} a spade</small>`; $('pcoin').innerHTML = money() + S.coins; P.style.setProperty('--ring', r * .85); P.classList.toggle('rings', !!held && r > 0);
}
const speed = () => G.S.got['Steam engine'] ? 11 : G.S.got['Spade with a twist'] ? 7.5 : 4.2; // metres a second, when it has got going
function press() { const S = G.S; if (held || busy || P.hidden) return; if (!digging(S)) return again(); held = 1; v = 1.5; last = performance.now(); chop = rung = 0; P.classList.add('digging'); raf = requestAnimationFrame(run); }
function run(t) {
  if (!held) return; const S = G.S, dt = Math.min(.05, (t - last) / 1000), m = Math.floor(S.pit.at); last = t; v = Math.min(speed(), v + dt * speed() * .42); const e = dig(S, v * dt), r = ring(S);
  if (Math.floor(S.pit.at) !== m) { tone(120 - Math.min(60, S.pit.at * .6), 0, .07, 'square', .07); buzz([6]); }
  if (r > 0 && t - rung > 150 - r * 80) { rung = t; tone(740 + r * 520, 0, .16, 'sine', .03 + r * .12); if (r > .7) buzz([10]); }
  draw(); if (e) return happened(e); raf = requestAnimationFrame(run);
}
function stop() { held = 0; cancelAnimationFrame(raf); P.classList.remove('digging', 'rings'); }
function happened(e) {
  const S = G.S; stop(); G.save(); if (e.type === 'poor') { snd.no(); return psay(PIT.poor); }
  if (e.type === 'through') { busy = 1; tone(70, 0, .3, 'sawtooth', .16, 40); tone(1900, .02, .25, 'triangle', .08, 500); buzz([60, 30, 90]); P.classList.remove('crack'); void P.offsetWidth; P.classList.add('crack'); psay(next('through', PIT.through).replace('{m}', e.m)); setTimeout(() => { busy = 0; }, 450); return ends(); }
  tone(60, 0, .5, 'triangle', .2, 45); psay(PIT.end[e.need] || PIT.end['']); ends();
}
// nothing more in this hole: the button offers the next one, or goes grey
function ends() { if (digging(G.S)) return; const b = $('phold'); if (nextGround(G.S)) b.textContent = 'Start another hole'; else { b.textContent = 'Nothing more down here'; b.disabled = true; } }
function again() { if (hole(G.S)) { G.save(); P.classList.remove('on'); setTimeout(down, calm ? 0 : 260, true); } }
function release() {
  if (!held) return; stop(); const S = G.S, r0 = ring(S), r = letGo(S); G.save(); draw();
  if (r.type === 'new') { busy = 1; G.drawPurse(); buzz([20, 30, 60]); return setTimeout(() => { busy = 0; G.reveal({ id: r.item, title: PIT.got, name: r.item, line: BY[r.item].line, then: () => { draw(); psay(digging(S) ? 'It goes on further down.' : nextGround(S) ? 'That was all there was in this one.' : PIT.empty); ends(); } }); }, calm ? 0 : 260); }
  psay(r0 > 0 ? next('near', PIT.near) : next('stop', PIT.stop));
}
P.addEventListener('pointerdown', e => { if (e.target.closest('#pup') || (e.target.closest('#pbox') && !e.target.closest('#phold'))) return; e.preventDefault(); press(); });
for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, release); document.addEventListener('visibilitychange', () => { if (document.hidden) release(); });
addEventListener('keydown', e => { if (P.hidden || $('reveal').className) return; if (e.key === 'Escape') up(); else if (e.key === ' ' || e.key === 'Enter') { if (e.target.id === 'pup') return; e.preventDefault(); if (!e.repeat) press(); } }); addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') release(); });

/* ---------- said once ---------- */
setInterval(() => { const S = G.S; if (!P.hidden || !G.free() || G.locked) return; if (home(S) && S.trip && S.trip.who === 'ragnar') fetchFirst(SCENES.ruins); if (performance.now() < wait) return; if (yard(S) && !S.seen.door) { S.seen.door = 1; G.save(); wait = performance.now() + 20000; return G.msg('', 'There is a door behind the shop. You have never had a reason to open it. It is the dark sign beside the shelves.'); }
  const q = home(S) && GROWN.find(q => q.when(S) && !S.seen['up ' + q.id]); if (q) { S.seen['up ' + q.id] = 1; wait = performance.now() + 40000; G.save(); return G.msg('', q.news); }
  const a = aside(S); if (!a) return; wait = performance.now() + 40000; S.seen[a[0]] = 1; G.save(); G.reveal({ face: a[2], title: person(a[2]).name, name: a[3], line: a[4] }); }, 5000);
G.pit = { down, up, press, release }; G.on.floor();
}
