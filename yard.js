// Out the back: the pit, the bench and the road. Everything that finds what cannot be mixed.
// Words and tables are in finds.js, rules in engine.js.
{
const G = window.__game, { $, app, calm, tone, snd, buzz, next } = G, PX = 24, near = i => icon(i), money = () => $('purse').querySelector('svg,.money').outerHTML;
const dry = S => PIT.end[(GROUND.find(z => !S.got[z.need]) || {}).need] || PIT.empty; // nothing more to dig for: with this spade, or at all
const face = p => `<span class="face2">${head(p, 1)}</span>`, person = p => PEOPLE.find(q => q.id === p);

/* ---------- the sign beside the families ---------- */
const floor = G.on.floor, alone = G.on.alone, worn = S => { const u = HELPER.under(S); return !!u && !u.open; }; // worn: somebody has been digging out here before
G.on.floor = () => {
  floor(); const S = G.S, a = $('alone'); if (!home(S)) { a.classList.remove('yard'); return; }
  const on = yard(S), t = S.trip, ready = t && t.left <= 0, up = HELPER.nextUp(S), tool = HELPER.deep(S) ? '*drill' : worn(S) ? 'Spade' : S.got['Spade with a twist'] ? 'Spade with a twist' : S.got.Spade || HELPER.under(S) ? 'Spade' : S.got.Museum ? 'Museum' : 'Map', k = `yard${ready}${tool}`;
  a.hidden = !on; if (on && a.dataset.k !== k) { a.dataset.k = k; a.className = 'yard' + (ready ? ' ready' : ''); a.innerHTML = ready ? face(t.who) : tool === '*drill' ? bulb('drill') : icon(tool); a.setAttribute('aria-label', ready ? `${person(t.who).name} is back` : 'Out the back'); }
  if (on) a.classList.toggle('dot', !!up && !!up.dot && ['pit', 'spade'].includes(up.id) || !ready && outBack(S));
};
G.on.alone = () => { if (!home(G.S)) return alone(); const id = G.sel; if (id) G.drop(); G.show(id && BENCH[id] && G.S.got.Museum && G.S.bench[id] !== 1 ? 'bench' : 'yard', id); };

/* ---------- the village grows ---------- */
const hills = () => {
  const S = G.S, h = $('hills'), l = home(S) ? GROWN.map((q, n) => q.hill && q.when(S) ? n : -1).filter(n => n >= 0) : [], k = 'k' + l; if (h.dataset.k === k) return; const had = h.dataset.k; h.dataset.k = k;
  h.innerHTML = l.map(n => { const [x, y, s] = GROWN[n].hill, at = v => `calc(${v}px*var(--k))`; return `<b class="${had && !had.slice(1).split(',').includes('' + n) ? 'up' : ''}" style="right:${at(2400 - x - s / 2)};bottom:${at(800 - y)};width:${at(s)};height:${at(s)}">${grownPic(n)}</b>`; }).join('');
};
const floor2 = G.on.floor; G.on.floor = () => { floor2(); hills(); if (home(G.S) && G.S.trip && G.S.trip.who === 'ragnar') fetchFirst(SCENES.ruins); };
const early = {}; const fetchFirst = (...l) => l.forEach(u => { if (!early[u]) { early[u] = 1; new Image().src = u; } }); // so that nothing pops in empty

/* ---------- the page behind the shop ---------- */
let lay = null, put = [], who = null; // what lies on the bench, what is put beside it, who is asking to go
const row = (pic, h, p, b) => `<div class="row"><span>${pic}</span><div><b>${h}</b><small>${p}</small></div>${b || ''}</div>`;
G.pages.yard = () => {
  fetchFirst(SCENES.bench, SCENES.ground); if (!G.S.seen.door) { G.S.seen.door = 1; G.save(); } const S = G.S, g = nextGround(S), t = S.trip, on = onBench(S), go = goers(S), u = HELPER.under(S), deep = HELPER.deep(S); let h = '';
  if (u) h += `<div class="row"><span>${u.open ? fig('shop') : icon('Spade')}</span><div>${u.open ? HELP.UNDER.nod : u.text}</div><button class="btn red" data-under>${u.open ? u.button : 'Dig'}</button></div>`;
  if (S.got.Spade || deep) h += row(deep ? bulb('drill') : icon(S.got['Spade with a twist'] ? 'Spade with a twist' : 'Spade'), 'The hole', g ? digging(S) && S.pit.at && !(deep && S.pit.at === deep.from) ? `${Math.floor(S.pit.at)} spades deep so far. It gets dearer the further down you go.` : g.from ? `You know the way down to ${g.from} spades. From there it costs ${g.cost} a spade.` : `You start from the grass, at ${g.cost} a spade.` : dry(S), g ? '<button class="btn red" data-pit>Dig</button>' : '');
  if (S.got.Museum) h += '<h3>The bench</h3>' + (on.length ? `<p>Put something on it and try to work out what it was for.</p><div class="lie">${on.map(x => `<button data-lay="${x}" class="${knows(S, x) ? '' : 'no'}" aria-label="${x}">${icon(x)}</button>`).join('')}</div>` : "<p>There's nothing on it you don't understand, which is a bit worrying.</p>");
  if (S.got.Map) h += `<h3>${ROAD.name}</h3>` + (t ? row(face(t.who), person(t.who).name, t.left > 0 ? next('away', ROAD.away) : 'Is home again and waiting in the doorway.', t.left > 0 ? '' : '<button class="btn red" data-back>Listen</button>') : go.length ? go.map(p => row(face(p), person(p).name, S.trips[p] ? TRIPS[p].no : TRIPS[p].want || 'Would like to go and look at the empty houses.', `<button class="btn" data-send="${p}" ${S.coins < TRIPS[p].cost ? 'disabled' : ''}>${money() + TRIPS[p].cost}</button>`)).join('') : `<p>${ROAD.none}</p>`);
  return ['Out the back', h];
};
// What has been found out about x is seen on every page with holes in it: what it could be stands first with a yellow edge, and what has been tried and was wrong comes last and is pale
G.tried = (l, attr, on, x) => { const S = G.S, K = x ? known(S, x) : {}, L = x ? thinks(S, x).lit : [], rank = i => L.includes(i.id) ? 0 : K[i.id] === 0 ? 2 : 1; return `<div class="bk">${l.map((i, n) => [rank(i), n, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([r, , i]) => `<button data-${attr}="${i.id}" class="${on.includes(i.id) ? 'on' : ''}${r ? r > 1 ? ' had' : '' : ' maybe'}" aria-label="${i.id}${r ? r > 1 ? ', tried already' : '' : thinks(S, x).fam ? ', could be it' : ', will do'}">${icon(i.id)}</button>`).join('')}</div>`; };
G.thought = (x, r) => { const f = r ? r.fam : thinks(G.S, x).fam; return !f ? '' : r && r.short ? ` You'd want something ${FAM[f][1]} for it.` : ` It makes you think of something ${FAM[f][1]}.`; };
G.legend = x => { const S = G.S, t = thinks(S, x), n = t.lit.length, k = Object.values(known(S, x)).includes(0); return (n ? t.fam ? `It could be ${n > 1 ? 'one of those' : 'the one'} with a yellow edge.` : n > 1 ? 'The ones with a yellow edge will do.' : 'The one with a yellow edge will do.' : '') + (k ? ' The pale ones are the ones you\'ve tried.' : ''); };
G.asks = (S, x) => { const T = settled(S, x); return topics(S)[x].groups.length ? `<ol>${topics(S)[x].ask.map((t, n) => `<li class="${T[n] ? 'ok' : ''}">${t}</li>`).join('')}</ol>` : ''; }; // what is needed, and which of it has been found
// everything on the shelf, to choose from. skip: what is no use here
const choose = (attr, on, skip, x) => G.tried(shelf(G.S).filter(i => i.fam !== 'lost' && i.at === G.S.place && !skip(i.id)), attr, on, x);
G.pages.bench = x => {
  const S = G.S; if (x && x !== lay) { lay = x; put = stays(S, x).slice(0, 3); } const B = BENCH[lay], ok = knows(S, lay); if (ok && !S.seen['book ' + lay]) { S.seen['book ' + lay] = 1; G.save(); G.on.floor(); }
  const cloth = `<div class="cloth"><span>${icon(lay)}</span>${ok ? `<div class="slots">${[0, 1, 2].map(n => put[n] ? `<button data-put="${put[n]}" class="${known(S, lay)[put[n]] ? 'ok' : ''}" aria-label="Take ${put[n]} away">${icon(put[n])}</button>` : '<i></i>').join('')}</div>` : ''}</div>`;
  if (!ok) return [lay, `<div class="bench">${cloth}<p id="bsay" aria-live="polite">${next('notyet', NOTYET)}</p><p class="sheetrow" style="justify-content:center"><button class="btn" data-yard>Put it back</button></p></div>`];
  return [lay, `<div class="bench asks"><p>${B.tell}</p>${G.asks(S, lay)}<p id="bsay" aria-live="polite"></p></div><div class="bench holds">${cloth}<button class="btn red" data-study ${put.length < 3 || S.coins < B.cost ? 'disabled' : ''}>${money()}${B.cost} to try it</button></div><p style="margin:14px 0 8px">${G.legend(lay) || (B.groups.length ? 'Pick one thing of your own for each of them.' : 'Pick any three things of your own.')}</p>${choose('put', put, i => i === lay, lay)}`]; // what is asked scrolls away, the cloth and the button stay
};
G.pages.road = p => { who = p || who; const T = TRIPS[who]; return [person(who).name, `<div class="bench"><span>${head(who, 1)}</span><p id="bsay" aria-live="polite">${G.S.trips[who] ? T.no : `${T.want ? T.want + ' ' : ''}What goes in the bag? There's only room for one thing.`}</p></div><p style="margin:14px 0 8px">They walk faster with something they love in the bag. That may not be what they'll need out there.</p>${choose('bag', [], () => false)}`]; };
const say2 = t => { const e = $('bsay'); if (e) { e.textContent = t; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'sw .25s'; } };
const redraw = p => { const y = $('body').scrollTop; $('body').innerHTML = G.pages[p]()[1]; $('body').scrollTop = y; };
const brought = r => { G.drawFams(); G.drawShelf(r.item); G.drawPurse(); G.reveal({ id: r.item, title: `${person(r.who).name} is back`, name: r.item, line: r.text, then: () => G.drawShelf(r.item) }); };
// the first look at what is out there. It hangs in the book afterwards
const ruins = done => G.scene([
  { photo: 'ruins', cam: [.5, .6, 2.3], text: 'Ragnar went past the last field and just kept on walking.', hold: 1400, cls: 'low' }, { photo: 'ruins', cam: [.15, .2, 2.6], text: '"There was the same writing on every wall," he says. "I can\'t read, but I can see that much."', hold: 1600, cls: 'low' },
  { photo: 'ruins', cam: [.13, .42, 2.6], text: '"They\'d laid the table, and there was dust on the plates. I wiped one of them. I don\'t know why."', hold: 1600, cls: 'low' }, { photo: 'ruins', cam: null, text: "He didn't notice until he was home again that he'd taken his helmet off.", hold: 1600, cls: 'low' }], done);
const hung = G.on.pictures; G.on.pictures = S => (home(S) && S.got['Broken door'] ? `<h3>Past the last field</h3><button class="hung" data-hung="ruins" aria-label="An empty street with grass in it. Ragnar stands there with his helmet in his hand" style="background-image:url(${SCENES.ruins})"></button>` : '') + (hung ? hung(S) || '' : '');
$('body').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const q = b.dataset, S = G.S;
  if ('pit' in q) { G.hide(); down(); } else if ('under' in q) { G.hide(); G.cord.under(); }
  else if ('yard' in q) G.show('yard');
  else if (q.lay) { snd.pick('old'); G.show('bench', q.lay); }
  else if (q.put) { const n = put.indexOf(q.put); if (n >= 0) put.splice(n, 1); else if (put.length < 3) put.push(q.put); else return snd.no(); snd.pick(BY[q.put].fam); redraw('bench'); }
  else if ('study' in q) {
    const x = lay, r = study(S, x, put); G.drawPurse(); if (r.type === 'poor') return snd.no(); G.save();
    if (r.type === 'new') { lay = null; put = []; G.hide(); G.drawFams(); G.drawShelf(r.item); G.reveal({ id: r.item, title: r.text, name: r.item, line: BY[r.item].line, then: () => { G.on.floor(); G.drawShelf(r.item); } }); return; }
    if (r.type === 'settled') { lay = null; put = []; G.hide(); G.reveal({ id: x, title: "That's settled, then", name: x, line: r.text }); return; }
    if (r.type === 'belief') { put = stays(S, x).slice(0, 3); redraw('bench'); say2(r.text + (r.c ? ' So many people come to look at it that it pays for the table.' : '')); r.c ? (snd.coin(), G.drawPurse()) : snd.no(); return; }
    put = stays(S, x).slice(0, 3); r.hits && !r.old ? G.bar3(r.hits, 0, .2) : snd.miss(); redraw('bench'); $('body').scrollTop = 0; say2(r.text + G.thought(x, r)); // what belongs with it stays, and what it could be stands first
  }
  else if (q.send) { snd.pick('folk'); G.show('road', q.send); }
  else if (q.bag) {
    const r = send(S, who, q.bag); if (r.type === 'hate') { snd.no(); G.save(); return say2(r.text); } if (r.type !== 'gone') return snd.no(); G.save(); snd.coin(); G.draw(); G.hide(); G.on.floor(); G.msg(person(who).name, `${r.text} ${say('The {x} is in the bag.', q.bag)}`);
  }
  else if ('back' in q) {
    const r = back(S); if (!r) return; G.save(); G.hide(); G.on.floor(); if (r.type === 'new' && r.who === 'ragnar') return ruins(() => brought({ ...r, text: "He's brought the half of a door that would come loose." })); if (r.type === 'none') { snd.miss(); return G.reveal({ face: r.who, title: person(r.who).name, name: 'Came home with nothing', line: r.text }); }
    brought(r);
  }
});

/* ---------- the pit ---------- */
const P = $('pit'); let day = '', held = 0, raf = 0, last = 0, v = 0, rung = 0, chop = 0, busy = 0;
const psay = t => { const e = $('psay'); e.innerHTML = '<span></span>'; e.firstChild.textContent = t; if (owes) { e.insertAdjacentHTML('beforeend', '<small></small>'); e.lastChild.textContent = owes; } };
const bottom = () => Math.max(...openGround(G.S).map(g => g.to)), far = () => !!G.S.pit.deep, ground = () => HELPER.layers(G.S); // far: this is the drill's own hole, and it goes on under the rock
// one painted band at the top of a layer, and further down the same stones again, fainter and the other way round
const strata = (n, high) => { n = Math.min(4, n); const w = P.parentNode.clientWidth * .3, e = []; for (let y = w * .95, k = 0; y < high - w; y += w * (1.15 + k % 3 * .2), k++) e.push(`<i class="gp e${n < 2 ? ' lo' : ''}" style="top:${y.toFixed()}px;background-position:0 ${n * 25}%;transform:scaleX(${k % 2 ? 1 : -1})"></i>`); return `<i class="gp${n ? '' : ' grass'}" style="background-position:0 ${n * 25}%"></i>${e.join('')}`; };
function down(again) {
  const S = G.S, virgin = () => far() && S.pit.at === ground().at(-2).from, fresh = again === true || !digging(S) || virgin(); if (!digging(S) && !hole(S)) return; G.save();
  const L = ground(), deep = L[L.length - 1].to; stuck = heard = 0; told = ''; falling = null; P.classList.toggle('far', far()); P.innerHTML = `<div id="ground"><div class="top"></div>${L.map((g, n) => `<div class="lay" style="top:${g.from * PX}px;height:${(g.to - g.from) * PX}px;background:${g.col}">${strata(n, (g.to - g.from) * PX)}<b>${S.got[g.need] || g.from <= bottom() ? g.name : ''}</b></div>`).join('')}<div class="lay" style="top:${deep * PX}px;height:900px;background:linear-gradient(${far() ? L.at(-1).col : '#2d415c'},#0d1420 340px)"></div>${Array.from({ length: Math.floor(deep / 5) }, (_, i) => `<div class="m" style="top:${(i + 1) * 5 * PX}px"><s>${(i + 1) * 5}</s></div>`).join('')}${S.pit.hole.filter(h => h.x !== '@' && S.pit.known[h.x] && !h.gone).map(h => `<div class="chalk" style="top:${h.d * PX - 2}px"></div>`).join('')}<div id="shaft"></div></div><div id="glow"></div><div id="tool">${far() ? bulb('drill') : icon(S.got['Spade with a twist'] ? 'Spade with a twist' : 'Spade')}</div><h2 id="deep"></h2><div id="pcoin"></div><div id="pbox"><p id="psay" aria-live="polite"></p><button id="phold">Hold to dig</button><button id="pup">Go up</button></div>`;
  day = getComputedStyle(P).getPropertyValue('--sky').trim(); G.backs?.(up); P.hidden = false; void P.offsetWidth; P.classList.add('on'); tone(98, 0, .9, 'triangle', .14, 70); draw(); if (far() && fresh) fall(); else psay(far() && HELPER.wall(S) || (S.seen.pit ? fresh ? next('pits', PIT.start) : "You're back where you left off." : PIT.first)); S.seen.pit = 1; G.save();
  const b = $('phold'); b.addEventListener('contextmenu', e => e.preventDefault()); $('pup').addEventListener('click', up);
}
function up() { stop(); G.backs?.(); G.sky('pit', ''); P.classList.remove('on'); tone(140, 0, .4, 'sine', .1, 260); setTimeout(() => { P.hidden = true; P.innerHTML = ''; }, calm ? 0 : 300); G.save(); G.draw(); }
function draw() {
  const S = G.S, at = falling === null ? S.pit.at : falling, r = ring(S); $('ground').style.transform = `translate3d(0,${P.clientHeight * .44 - at * PX}px,0)`; $('shaft').style.height = Math.max(0, at * PX) + 'px'; $('deep').innerHTML = `${Math.floor(at)}<small>spades down, ${costAt(Math.max(at, S.pit.at), S)} a spade</small>`; $('pcoin').innerHTML = money() + S.coins; P.style.setProperty('--ring', r * .85); P.classList.toggle('rings', !!held && r > 0);
  const top = at - P.clientHeight * .44 / PX; P.classList.toggle('warm', at > hot()); G.sky('pit', top < 0 ? day : (ground().find(g => top < g.to) || { col: '#0d1420' }).col); // the bar over the page is what the screen begins with
}
const hot = () => far() ? ground().at(-1).from : 1e9; // from here on the wall is warm
// The way down through your own old hole goes by itself, past everything you have dug through before
let thumb = 0, falling = null, stuck = 0, owes = '', heard = 0, told = ''; // thumb: it is down already while the spade falls, and then it digs as soon as it is there. owes: whose till it has been in, which stays to be read until the next touch. stuck: it has stopped by itself against something, and the thumb is still down. heard, told: what has been said on the way
function fall() {
  const to = G.S.pit.at, t0 = performance.now(); if (calm) return; busy = 1; falling = 0; psay(HELP.STONE.fall); tone(180, 0, 3.8, 'sine', .06, 60);
  const go = t => { if (P.hidden || falling === null) return; const q = Math.min(1, Math.max(0, t - t0) / 4000), m = Math.floor(falling); falling = to * (q < .5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q)); if (Math.floor(falling / 6) !== Math.floor(m / 6)) tone(150 - falling * .6, 0, .05, 'triangle', .07); if (q >= 1) { falling = null; busy = 0; tone(64, 0, .4, 'triangle', .24, 46); draw(); psay(''); if (thumb) press(); return; } draw(); requestAnimationFrame(go); }; requestAnimationFrame(go);
}
const speed = () => far() ? 2.5 : !G.S.got['Spade with a twist'] ? 4.2 : G.S.got['Steam engine'] ? 11 : 7.5; // metres a second, when it has got going
function press() { const S = G.S; if (P.hidden) return; thumb = falling === null ? 0 : 1; if (held || busy) return; if (owes) { owes = ''; psay(HELPER.wall(S)); } if (stuck) return release(); if (!digging(S)) return again(); held = 1; v = far() ? 2.5 : 1.5; last = performance.now(); chop = rung = 0; P.classList.add('digging'); raf = requestAnimationFrame(run); }
function run(t) {
  if (!held) return; const S = G.S, dt = Math.min(.05, (t - last) / 1000), m = Math.floor(S.pit.at); last = t; v = Math.min(speed(), v + dt * speed() * .42); const e = dig(S, v * dt), r = ring(S);
  if (Math.floor(S.pit.at) !== m) { tone(120 - Math.min(60, S.pit.at * .6), 0, .07, far() ? 'triangle' : 'square', far() ? .16 : .07); buzz([6]); }
  if (far()) { const w = HELPER.wall(S); if (w && w !== told) { told = w; psay(w); if (w === HELP.STONE.faint && !heard) { heard = 1; G.cord.hello(.2, 0, .035); } } if (e && e.type === 'lent') { owes = e.text; psay(told); G.save(); draw(); raf = requestAnimationFrame(run); return; } }
  if (r > 0 && t - rung > 150 - r * 80) { rung = t; tone(740 + r * 520, 0, .16, 'sine', .03 + r * .12); if (r > .7) buzz([10]); }
  draw(); if (e) return happened(e); raf = requestAnimationFrame(run);
}
function stop() { held = 0; cancelAnimationFrame(raf); P.classList.remove('digging', 'rings'); }
function happened(e) {
  const S = G.S; stop(); G.save(); if (e.type === 'stone') { stuck = e.n; tone(58, 0, .5, 'triangle', .34, 44); tone(240, 0, .06, 'square', .05); buzz([90]); psay(HELP.STONE.stop); return; } if (e.type === 'poor') { snd.no(); return psay(PIT.poor); }
  if (e.type === 'through') { busy = 1; tone(70, 0, .3, 'sawtooth', .16, 40); tone(1900, .02, .25, 'triangle', .08, 500); buzz([60, 30, 90]); P.classList.remove('crack'); void P.offsetWidth; P.classList.add('crack'); psay(next('through', PIT.through).replace('{m}', e.m)); setTimeout(() => { busy = 0; }, 450); return ends(); }
  tone(60, 0, .5, 'triangle', .2, 45); psay(PIT.end[e.need] || PIT.end['']); ends();
}
// nothing more in this hole: the button offers the next one, or goes grey
function ends() { if (digging(G.S)) return; const b = $('phold'); if (nextGround(G.S)) b.textContent = 'Start another hole'; else { b.textContent = GROUND.some(z => !G.S.got[z.need]) ? 'Not with this one' : 'Nothing more down here'; b.disabled = true; } }
function again() { if (hole(G.S)) { G.save(); P.classList.remove('on'); setTimeout(down, calm ? 0 : 260, true); } }
function release() {
  thumb = 0; if (stuck) { const n = stuck; stuck = 0; letGo(G.S); G.save(); draw(); return setTimeout(() => G.cord.play('stone' + n, () => { if (P.hidden) return; draw(); psay(HELPER.wall(G.S) || ''); if (n > 1) ends(); }), calm ? 0 : 320); }
  if (!held) return; stop(); const S = G.S, r0 = ring(S), r = letGo(S); G.save(); draw();
  if (r.type === 'new') { busy = 1; G.drawPurse(); buzz([20, 30, 60]); return setTimeout(() => { busy = 0; G.reveal({ id: r.item, title: PIT.got, name: r.item, line: BY[r.item].line, then: () => { if (P.hidden) return G.drawShelf(r.item); draw(); psay(digging(S) ? 'It carries on further down.' : nextGround(S) ? "That's all there was in this one." : dry(S)); ends(); } }); }, calm ? 0 : 260); }
  if (far()) return; psay(r0 > 0 ? next('near', PIT.near) : next('stop', PIT.stop));
}
P.addEventListener('pointerdown', e => { if (held && G.holds && G.holds() && !e.target.closest('#pup')) { e.preventDefault(); return release(); } if (e.target.closest('#pup') || (e.target.closest('#pbox') && !e.target.closest('#phold'))) return; e.preventDefault(); press(); });
for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, () => G.holds && G.holds() && x !== 'blur' ? 0 : release()); document.addEventListener('visibilitychange', () => { if (document.hidden) release(); });
addEventListener('keydown', e => { if (P.hidden || $('reveal').className) return; if (e.key === 'Escape') up(); else if (e.key === ' ' || e.key === 'Enter') { if (e.target.id === 'pup') return; e.preventDefault(); if (!e.repeat) G.holds && G.holds() && held ? release() : press(); } }); addEventListener('keyup', e => { if ((e.key === ' ' || e.key === 'Enter') && !(G.holds && G.holds())) release(); });

G.pit = { down, up, press, release }; G.on.floor();
}
