// The works: the page behind the sign in the city. The manual with its holes, the wire, the exchange and the minutes.
// Words and tables are in city.js, rules in engine.js.
{
const G = window.__game, { $, app, calm, tone, box, snd, buzz, next, scene } = G, money = () => $('purse').querySelector('svg,.money').outerHTML;
const person = p => PEOPLE.find(q => q.id === p), row = (pic, h, p, b) => `<div class="row"><span>${pic}</span><div><b>${h}</b><small>${p}</small></div>${b || ''}</div>`, face = (p, m = 0) => `<span class="face2">${head(p, m)}</span>`;
const price = c => `${money()}${c}`, off = c => G.S.coins < c ? 'disabled' : '';
let topic = null, put = [], where = null, through = null, told = ''; // what lies on the page, which part of the city you are giving to, who was just put through, what was just said about the wire

/* ---------- the sign beside the families: with something in your hand it takes it apart, with nothing it opens this page ---------- */
const floor = G.on.floor, alone = G.on.alone, dark = S => !!here(S).QUARTERS && !S.got[Object.keys(here(S).DEAD)[0]];
G.on.dots = () => { if (here(G.S).POSTS || here(G.S).CHART || home(G.S)) return; const S = G.S, on = works(S), a = $('alone'); a.classList.toggle('dot', on && (waiting(S) || !S.seen.works)); if (on) a.setAttribute('aria-label', G.sel ? 'Take it apart' : 'The works'); };
G.on.floor = () => { floor(); app.classList.toggle('unlit', dark(G.S)); G.on.dots(); };
G.on.alone = () => {
  const S = G.S, id = G.sel; if (!works(S)) return alone();
  if (id && onBench(S).includes(id) && (!ONE[id] || S.was[id])) { G.drop(); return G.show('page', id); }
  if (id) return alone(); snd.pick(); told = ''; G.show('works');
};

/* ---------- the wire over the city: a dark strip, and a pool of light for every part that has one ---------- */
const strip = S => { const u = SCENES['land_' + S.place], v = SCENES['shore_' + S.place]; return `<div class="wstrip" role="img" aria-label="The city${lit(S) ? ', partly lit' : ', dark'}"><div${u ? ` style="--u:url(${u});--v:url(${v})"` : ''}><i></i>${here(S).QUARTERS.map(q => `<b data-q="${q.id}" class="${S.works.q[q.id] && S.works.dark !== q.id ? 'on' : ''}" style="--x:${(q.at[0] / 14.4).toFixed(1)}%"></b>`).join('')}</div></div>`; };
const pan = (id, quick) => { const e = $('body').querySelector('.wstrip'), q = id && quarter(G.S, id); if (e && q) e.scrollTo({ left: q.at[0] / 1440 * e.scrollWidth - e.clientWidth / 2, behavior: quick || calm ? 'auto' : 'smooth' }); };
const wants = (q, t) => `${q} ${TAGNAME[t] ? `<em>${TAGNAME[t][0].toUpperCase() + TAGNAME[t].slice(1)}.</em>` : ''}`;
function quarterRow(S, q) {
  const w = S.works.q[q.id], st = state(S, q.id), b = st === 'trouble' && bad(S, q.id);
  if (st === 'open') return row(icon('Wire'), q.name, wants(q.ask, q.want), `<button class="btn red" data-wgive="${q.id}">Choose</button>`);
  if (st === 'trouble') return row(icon(w.id), q.name, wants(say(b[1], w.id), b[0]), `<button class="btn red" data-wgive="${q.id}">Help</button>`);
  if (st === 'given') return row(icon(w.id), q.name, q.took); return row(icon(w.ok), q.name, w.end ? q.bad[w.end][2] : q.took);
}
G.pages.works = () => {
  const S = G.S, P = here(S), W = S.works, B = P.BENCH, left = Object.keys(B).filter(x => S.bench[x] !== 1), pages = left.filter((x, n) => !n || S.got[x]); let h = '';
  if (!S.seen.works) { S.seen.works = 1; G.save(); }
  if (exchange(S)) { const c = calling(S), call = c && c[0] !== '@' && P.CALLS.find(x => x.id === c); h += '<h3>The exchange</h3>' + row(call ? face(call.from) : icon('Switchboard'), c ? 'A lamp is lit' : 'No lamps lit', call ? `${person(call.from).name} would like a word with somebody.` : c ? 'It says Home on it.' : next('quiet', P.QUIET), `<button class="btn ${c ? 'red' : ''}" data-wboard>${c ? 'Answer' : 'Listen'}</button>`); }
  if (meetable(S)) h += '<h3>The town hall</h3>' + row(icon('Basement'), P.DOOR[0], P.DOOR[1], '<button class="btn red" data-wdoor>Go down</button>');
  if (S.got[Object.keys(P.DEAD)[0]]) {
    const n = nextWire(S), act = P.QUARTERS.filter(q => ['open', 'trouble'].includes(state(S, q.id))), rest = P.QUARTERS.filter(q => ['given', 'well'].includes(state(S, q.id)));
    h += `<h3>The wire</h3>${strip(S)}<p id="wsay" aria-live="polite">${told || (!S.got.Wire ? P.NOWIRE : lit(S) ? '' : P.FIRSTWIRE)}</p>`;
    if (pull(S)) h += `<div class="bench wblink"><b>${P.PULL.title}</b><p>${P.PULL.text}</p><div class="picks">${P.QUARTERS.filter(q => W.q[q.id]).map(q => `<button class="btn" data-wdark="${q.id}">${q.name}</button>`).join('')}<button class="btn red" data-wdark="wheel" ${off(P.PULL.wheel)}>${price(P.PULL.wheel)} for a bigger wheel</button></div></div>`;
    h += act.map(q => quarterRow(S, q)).join('');
    if (n) h += row(icon('Wire'), n.name, n.dark, `<button class="btn ${act.length ? '' : 'red'}" data-wlay ${off(n.cost)}>${price(n.cost)}</button>`);
    if (canHome(S)) h += row(icon('Boat'), P.HOME.title, P.HOME.text, `<button class="btn" data-whome ${off(P.HOME.cost)}>${price(P.HOME.cost)}</button>`);
    h += rest.map(q => quarterRow(S, q)).join(''); if (W.dark && !W.wheel) h += row(icon('Power cut'), 'Between six and seven', P.PULL.off[W.dark], `<button class="btn" data-wdark="wheel" ${off(P.PULL.wheel)}>${price(P.PULL.wheel)}</button>`);
  }
  if (pages.length) h += '<h3>The manual</h3>' + pages.map(x => row(S.got[x] ? icon(x) : icon('Manual'), B[x].title, !S.got[x] ? B[x].first : knows(S, x) ? `${B[x].page}, with three holes burnt in it.` : next('notyet', unread(S)), S.got[x] && knows(S, x) ? `<button class="btn ${dark(S) ? 'red' : ''}" data-wpage="${x}">Read</button>` : '')).join('');
  if (W.min) h += '<h3>The minutes</h3>' + row(face('inspector'), W.min >= P.MINUTES.length ? 'All there is of them' : 'A few sheets of them', W.unread ? "There's one you haven't read." : 'The meeting itself is still going on.', `<button class="btn ${W.unread ? 'red' : ''}" data-wleaf>Read</button>`);
  h += '<h3>The machine</h3>' + row(fig2('alone-' + S.place) || icon('Drill'), 'Take apart', `${P.ALONE.what} It costs ${aloneCost(S)}.`); return ['The works', h];
};
const show = p => { G.show(p); const q = p === 'works' && works(G.S) && (nextWire(G.S) || here(G.S).QUARTERS[0]); if (q) pan(q.id, 1); };
const again = p => { const y = $('body').scrollTop, x = $('body').querySelector('.wstrip')?.scrollLeft; $('body').innerHTML = G.pages[p]()[1]; $('body').scrollTop = y; if (x !== undefined && $('body').querySelector('.wstrip')) $('body').querySelector('.wstrip').scrollLeft = x; };
const unread = S => here(S).NOTYET.filter((_, i) => i !== 1 || dark(S)); // the second one sends you to page twelve
const speak = (t, id = 'wsay') => { const e = $(id); if (!e) return; e.textContent = t; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'sw .25s'; };

/* ---------- a page out of the manual, and something for ninety families ---------- */
const choose = (attr, on, skip) => `<div class="bk">${shelf(G.S).filter(i => i.fam !== 'lost' && !skip(i)).map(i => `<button data-${attr}="${i.id}" class="${on.includes(i.id) ? 'on' : ''}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`;
G.pages.page = x => {
  const S = G.S; if (x && x !== topic) { topic = x; put = []; } const B = here(S).BENCH[topic], ok = knows(S, topic); if (ok && !S.seen['page ' + topic]) { S.seen['page ' + topic] = 1; G.save(); }
  const own = !!here(S).QUARTERS; return [own ? B.page : B.title || 'A question', `<div class="bench leafy${own ? '' : ' asked'}"><b>${own ? B.title : B.page}</b>${ok ? `<ol>${B.ask.map((t, n) => `<li class="${(S.bench['ok' + topic] || []).includes(n) ? 'ok' : ''}">${t}</li>`).join('')}</ol></div><div class="bench leafy try"><div class="trow"><div class="slots">${[0, 1, 2].map(n => put[n] ? `<button data-wput="${put[n]}" aria-label="Take ${put[n]} away">${icon(put[n])}</button>` : '<i></i>').join('')}</div><button class="btn red" data-wtry aria-label="Try it for ${B.cost}" ${put.length < 3 ? 'disabled' : off(B.cost)}>${price(B.cost)}<span class="wide"> ${here(S).LAMP && here(S).LAMP.build ? here(S).LAMP.build.toLowerCase() : 'to try it'}</span></button></div>` : ''}<p id="wsay" aria-live="polite">${ok ? own ? 'The names are burnt away, so try three things of your own, in any order.' : 'Put in three things of your own, in any order.' : next('notyet', unread(S))}</p></div>${ok ? choose('wput', put, i => i.id === topic || (i.at !== S.place && !INVENT.includes(i.id))) : ''}`];
};
G.pages.give = id => {
  const S = G.S; where = id || where; const q = quarter(S, where), st = state(S, where), b = st === 'trouble' && bad(S, where), want = b ? b[0] : q.want, good = S.good[want] || {};
  const own = shelf(S).filter(i => i.fam !== 'lost' && i.at === S.place && !asleep(S, i.id)), first = own.filter(i => good[i.id]), rest = own.filter(i => !good[i.id]), bk = l => `<div class="bk">${l.map(i => `<button data-wthis="${i.id}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`;
  return [q.name, `<div class="bench">${b ? `<span>${icon(S.works.q[where].id)}</span>` : ''}<p id="wsay" aria-live="polite">${wants(b ? say(b[1], S.works.q[where].id) : q.ask, want)}</p></div>${first.length ? `<p class="lead">These have worked for that before.</p>${bk(first)}` : ''}${rest.length ? `<p class="lead">${first.length ? "And here's the rest of the shelf." : here(S).GIVE}</p>${bk(rest)}` : ''}`];
};

/* ---------- the exchange ---------- */
const lamp = (p, on) => p === 'nobody' ? '<button data-wto="nobody" class="lamp lit" aria-label="A lamp without a name"><i></i><span></span><small></small></button>' : `<button data-wto="${p}" class="lamp${on ? ' lit' : ''}"><i></i><span>${head(p, 0)}</span><small>${person(p).name}</small></button>`;
G.pages.board = () => {
  const S = G.S, P = here(S), c = through || calling(S), call = c && P.CALLS.find(x => x.id === c), l = lamps(S), far = l.filter(p => person(p).at === 'home'), near = l.filter(p => person(p).at !== 'home');
  return ['The exchange', `<div class="bench"><span>${call ? head(call.from, through ? 1 : 0) : icon('Switchboard')}</span><p id="wsay" aria-live="polite">${call ? call.say : next('quiet', P.QUIET)}</p>${through ? '<button class="btn red" data-wcord>Pull out the cord</button>' : ''}</div>${through ? '' : `<p class="lead">${call ? 'Who do you put them through to?' : 'You can put yourself through and just say nothing.'}</p><div class="lamps">${near.map(p => lamp(p, call && call.from === p)).join('')}${lamp('nobody')}</div>${far.length ? `<h3>${PLACE.home.name}</h3><div class="lamps">${far.map(p => lamp(p, call && call.from === p)).join('')}</div>` : ''}`}`];
};
let given = null; // what came out of a talk
function plug(who, el) {
  const S = G.S, P = here(S), c = calling(S); tone(180, 0, .05, 'square', .1); tone(240, .05, .05, 'square', .08);
  if (!c) { if (who === 'nobody') { S.works.none = 1; G.save(); tone(58, 0, 2.4, 'sine', .16, 52); return speak(P.NOLAMP); } return speak(`${person(who).name}: ${S.folk[who].news || "There's no answer."}`); }
  const r = putThrough(S, who); if (r.type === 'self') return speak(P.SELF); G.save();
  if (r.type === 'no') { if (who === 'nobody') tone(58, 0, 2, 'sine', .16, 52); else { el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); snd.miss(); } return speak(r.text + (r.hint ? ` ${r.hint}` : '')); }
  through = c; given = r; snd.coin(); G.drawPurse(); again('board'); $('body').scrollTop = 0; $('body').querySelector('.bench>span').insertAdjacentHTML('afterend', `<span>${who === 'nobody' ? '' : head(who, 1)}</span>`); $('body').querySelector('.bench').classList.add('two'); speak(r.text); [0, 4, 7].forEach((n, i) => box(392 * 2 ** (n / 12), i * .14, .8, .08));
}
const ring = (l, done) => scene(l.map((t, n) => ({ text: t, cls: 'black', hold: n ? 1300 : 700, go: () => { if (!n) for (let i = 0; i < 6; i++) tone(i % 2 ? 780 : 660, i * .09, .08, 'sine', .1); } })), done);

/* ---------- the minutes ---------- */
G.pages.leaves = () => {
  const S = G.S, P = here(S); delete S.works.unread; G.save(); G.on.dots();
  return ['The minutes', P.MINUTES.slice(0, S.works.min).map(([h, l, k]) => `<div class="leaf ${k || ''}"><b>${h}</b>${l.map((t, n) => k === 'ring' && n === 1 ? `<p>${t}<i class="stain"></i>` : k === 'ring' && n === 2 ? ` ${t}</p>` : k === 'hands' && n === l.length - 1 ? [...Array(7)].map((_, i) => `<p class="h h${i}">${t}</p>`).join('') : `<p>${t}</p>`).join('')}</div>`).join('') + (S.help && S.help.leaf ? `<div class="leaf"><b>${HELP.MEETING[0]}</b>${HELP.MEETING[1].map(t => `<p>${t}</p>`).join('')}<p class="hw">${HELP.MEETING[2]}</p></div>` : '') + (S.works.min < P.MINUTES.length ? `<p class="dim">${P.MORELEAVES}</p>` : '')]; // the last one comes when all of them have gone up the stairs
};

/* ---------- when something has been invented ---------- */
// The machines that waited for it start one after the other
function wake(l) {
  G.on.floor(); G.drawShelf(); $('shelf').scrollTop = 0; if (!l || !l.length) return; const e = [...$('grid').children].filter(b => l.includes(b.dataset.id)), at = calm ? 0 : .17; $('shelf').scrollTop = 0;
  e.forEach((b, n) => { b.style.setProperty('--n', n * at + 's'); b.classList.add('wake'); tone(196 * 2 ** ([0, 2, 4, 7, 9][n % 5] / 12 + Math.floor(n / 5)), n * at, .3, 'triangle', .12); tone(70, n * at, .1, 'square', .04); }); if (e.length) buzz([20, 40, 20]);
  setTimeout(() => e.forEach(b => b.classList.remove('wake')), (e.length * at + 1.2) * 1000);
}
// the picture it sends down: first one light, then all four, then the fifth, and the whole of it at last
const PAID = 'People paid to come and look at it, so it didn\'t cost you anything.';
const aboveScene = l => { const u = SCENES.above_night, cam = [0, [.5, .5, 1.5], [.2, .76, 2.4], [.68, .5, 2.4], [.68, .5, 3.4], null, null, null]; return l.map((t, n) => ({ text: t, ...(u && n ? { photo: 'above_night', cam: cam[n], cls: 'low above' } : {}), hold: 800 })); };
function invented(r) {
  const S = G.S, P = here(S), x = r.item, woke = r.woke; G.hide(); G.drawFams(); G.drawPurse();
  const show = () => G.reveal({ id: x, title: P.MADEIT || 'It works', name: x, line: x === 'Electricity' ? lineOf(S, x) : r.text, then: () => { const go = () => { if (!$('paper').hidden) G.paper.away(); G.draw(); G.msg(x, lineOf(S, x)); wake(woke); if (!$('street').hidden) G.street.look(); }; if (x === 'Telephone' && !S.seen.poster) { S.seen.poster = 1; G.save(); return scene(P.STONE.map(G.dressUp), go); } go(); } });
  if (x === 'Electricity') scene(P.LIGHT.map(G.dressUp), show); else if (x === 'Satellite') G.reveal({ id: x, title: P.MADEIT || 'It works', name: x, line: r.text, then: () => scene(aboveScene(P.ABOVE), () => { G.draw(); G.msg(x, lineOf(S, x)); if (!$('street').hidden) G.street.look(); }) }); else show();
}

$('body').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || home(G.S) || !here(G.S).BENCH) return; const q = b.dataset, S = G.S, P = here(S);
  if (q.wpage) { snd.pick('old'); G.show('page', q.wpage); }
  else if (q.wput) { const n = put.indexOf(q.wput); if (n >= 0) put.splice(n, 1); else if (put.length < 3) put.push(q.wput); else return snd.no(); snd.pick(BY[q.wput].fam); again('page'); if (put.length) speak(put.join(', ') + '.'); }
  else if ('wtry' in q) {
    const was = put, r = study(S, topic, put); if (r.type === 'poor') return snd.no(); if (r.ok) S.bench['ok' + topic] = [...new Set([...(S.bench['ok' + topic] || []), ...r.ok.map((n, i) => n >= 0 ? i : -1).filter(i => i >= 0)])]; G.save(); G.drawPurse();
    if (r.type === 'new') { topic = null; put = []; return invented(r); }
    put = r.ok ? was.filter((_, i) => r.ok.includes(i)) : []; again('page'); // what belongs there stays
    if (r.type === 'belief') { r.c ? snd.coin() : snd.no(); return speak(r.text + (r.c ? ` ${P.PAID || PAID}` : '')); } snd.miss(); speak(r.text + (r.fam ? ` It makes you think of something ${FAM[r.fam][1]}.` : ''));
  }
  else if ('wlay' in q) {
    const r = layWire(S); if (!r || r.type === 'poor') return snd.no(); G.save(); G.drawPurse(); G.on.dots(); told = r.q.lit; again('works'); const el = $('body').querySelector(`[data-q=${r.q.id}]`); el.classList.remove('on'); $('body').scrollTop = 0; $('body').querySelector('.wstrip').scrollIntoView({ block: 'center' }); pan(r.q.id); void el.offsetWidth; setTimeout(() => el.classList.add('on'), calm ? 0 : 350);
    for (let i = 0; i < 9; i++) box(262 * 2 ** ([0, 4, 7, 12, 16, 19, 24, 28, 31][i] / 12), .35 + i * .13, .9, .07); told = '';
  }
  else if (q.wgive) { snd.pick(); G.show('give', q.wgive); }
  else if (q.wthis) {
    const r = supply(S, where, q.wthis); G.save(); if (!r) return; if (r.type === 'no') { snd.no(); $('body').scrollTop = 0; return speak(r.text); } snd.coin(); G.drawPurse(); G.on.dots(); told = `${r.type === 'well' ? r.text : quarter(S, where).took} +${r.c}`; show('works'); pan(where, 1); told = '';
  }
  else if (q.wdark) { const r = darken(S, q.wdark); if (r.type === 'poor') return snd.no(); G.save(); G.drawPurse(); G.on.dots(); tone(130, 0, .6, 'triangle', .16, r.type === 'dark' ? 60 : 260); told = r.text; again('works'); $('wsay').scrollIntoView({ block: 'center' }); told = ''; }
  else if ('whome' in q) { if (!wireHome(S)) return snd.no(); G.save(); G.drawPurse(); snd.coin(); G.hide(); scene([{ text: P.HOME.done }, ...P.EARRINGS].map(G.dressUp), () => { G.save(); G.draw(); G.msg('Home', P.HOME.after); }); }
  else if ('wboard' in q) { const c = calling(S); G.save(); through = null; if (c && c[0] === '@') { G.hide(); return ring(P[c === '@first' ? 'FIRSTCALL' : 'LASTCALL'], () => { S.works[c.slice(1)] = 1; hangUp(S); G.save(); G.draw(); G.on.dots(); G.msg('', P.HUNGUP); }); } snd.pick(); G.show('board'); }
  else if (q.wto) plug(q.wto, b);
  else if ('wcord' in q) { const r = given; through = given = null; tone(240, 0, .05, 'square', .1); tone(150, .06, .1, 'square', .08); G.on.dots(); if (r && r.item) { G.hide(); G.drawFams(); return G.reveal({ id: r.item, title: P.TALKED, name: r.item, line: lineOf(S, r.item), then: () => G.drawShelf(r.item) }); } show('works'); }
  else if ('wleaf' in q) { snd.pick('old'); G.show('leaves'); $('body').scrollTop = $('body').scrollHeight; }
  else if ('wdoor' in q) { G.hide(); scene(P.MEETING.map(G.dressUp), () => { S.works.met = 1; G.save(); G.draw(); G.on.dots(); G.msg('', P.CARRIED); }); }
});

// the pictures hang in the book afterwards
const hung = G.on.pictures; G.on.pictures = S => { const P = here(S), l = works(S) ? [['lit', S.got.Electricity, 'The first evening', 'A street where every window has just been lit'], ['earrings', S.works.home, 'The same evening, at home', 'The village at dusk. Everybody has a small light in each ear'], ['meeting', S.works.met, 'Under the town hall', 'A long table with twelve chairs. One of them is empty'], ['poster', S.seen.poster, 'At the bottom of the crate', 'A faded poster with a knight on it']] : []; return l.filter(x => x[1] && SCENES[x[0]]).map(x => `<h3>${x[2]}</h3><button class="hung" data-hung="${x[0]}" aria-label="${x[3]}" style="background-image:url(${SCENES[x[0]]})"></button>`).join('') + (hung ? hung(S) || '' : ''); };
G.works = { wake, invented, plug, show }; G.on.floor();
}
