// A bot plays full games. node tools/sim.js [place] [how many games] [blind]    place: home (the village), city, sea, night
const E = require('../engine.js'), PL = process.argv.find(x => PLACE[x]) || 'home', HOME = PL === 'home', N = +process.argv.find(x => /^\d+$/.test(x)) || 12;
const MAIN = ITEMS.filter(i => i.at === PL && i.fam !== 'lost' && !i.own), P = PLACE[PL], CR = P.CRATES, p = a => a[Math.floor(Math.random() * a.length)], cnt = S => MAIN.filter(i => S.got[i.id]).length;
// what cannot be mixed: a hole now and then, somebody on the road, and the bench. It stops in time three times out of four
const BY_TAG = (S, t, no) => Object.keys(S.got).filter(x => BY[x].tags.includes(t) && !BY[x].tags.includes(no) && !S.back[x]);
function out(S, L, acts) {
  if (S.got.Spade && !L.spade) L.spade = acts; if (!E.yard(S)) return; const seen = x => { L.finds[x] = [acts, S.coins]; };
  const b = E.back(S); if (b) { L.trips++; if (b.type === 'new') seen(b.item); else L.backEmpty++; }
  const go = E.goers(S); if (S.got.Map && !S.trip && go.length) { const w = go[0], T = TRIPS[w], hate = PEOPLE.find(q => q.id === w).hate, c = BY_TAG(S, S.trips[w] ? T.tag : p(Object.keys(PLACE.home.WANTS)), hate); if (c.length && S.coins > T.cost * 2) { const c0 = S.coins; E.send(S, w, p(c)); L.paid.road += c0 - S.coins; } }
  if (S.got.Museum) for (const x of E.onBench(S)) if (E.knows(S, x) && S.coins > BENCH[x].cost * 2) { const right = BENCH[x].right.filter(y => S.got[y]), all = Object.keys(S.got); L.tries[x] = (L.tries[x] || 0) + 1; const m = L.tries[x], c0 = S.coins, r = E.study(S, x, [0, 1, 2].map(i => right.length > 2 && i < m - 1 ? right[i] : p(all))); L.paid.bench += c0 - S.coins; if (r.type === 'new') seen(r.item); break; }
  if (S.got.Spade && E.nextGround(S)) {
    const g = E.nextGround(S), one = (g.to - g.from) * g.cost; if (S.coins < one * 1.3) return; if (!E.digging(S)) E.hole(S); let left = 400; const c0 = S.coins;
    while (E.digging(S) && left--) { const e = E.dig(S, .5); if (e && e.type !== 'through') break; if (e) L.through++; const h = S.pit.hole.find(h => !h.gone && Math.abs(h.d - S.pit.at) < .6); if (h && Math.random() < .75) { const r = E.letGo(S); if (r.type === 'new') seen(r.item); } else if (h) { const q = E.dig(S, 2.4); if (q && q.type === 'through') L.through++; } if (c0 - S.coins > c0 * .6) break; }
    L.paid.pit += c0 - S.coins; L.holes++;
  }
}
// the works of a place: the page out of the manual, the wire, the letters and the exchange. It guesses the page the way a player does: what fitted stays in its hole
function works(S, L, acts) {
  if (!E.works(S)) return; const W = S.works, all = Object.keys(S.got), T = E.topics(S), note = (k, c0) => { L.paid[k] = (L.paid[k] || 0) + c0 - S.coins; };
  for (const x of E.onBench(S)) if (E.knows(S, x) && S.coins > T[x].cost * 1.5) { if (T[x].groups.some(g => !g.some(y => S.got[y] || E.along(S, y)))) continue; const m = L.tries[x] = (L.tries[x] || 0) + 1, c0 = S.coins, r = E.study(S, x, T[x].groups.map((g, i) => m > 1 + i * 2 ? g.find(y => S.got[y] || E.along(S, y)) : p(all))); note('bench', c0); if (r.type === 'new') { L.finds[r.item] = [acts, S.coins]; L.woke[r.item] = (r.woke || []).length; } return; }
  if (E.pull(S)) { E.darken(S, S.coins > 4000 ? 'wheel' : p(Object.keys(W.q))); L.pull = acts; }
  const q = E.nextWire(S); if (q && S.coins > q.cost * 1.6) { const c0 = S.coins; E.layWire(S); note('wire', c0); L.wire[q.id] = [acts]; }
  for (const id in W.q) { const st = E.state(S, id), Q = E.quarter(S, id), want = st === 'open' ? Q.want : st === 'trouble' ? E.bad(S, id)[0] : ''; if (!want) continue; const c = all.filter(x => BY[x].tags.includes(want) && !E.asleep(S, x)); if (!c.length) { L.wait++; continue; } const r = E.supply(S, id, p(c)); if (r.type === 'no') throw Error('refused ' + id); L.earned += r.c; if (E.state(S, id) === 'well') L.wire[id].push(acts); return; }
  if (E.canHome(S) && S.coins > 1500) { const c0 = S.coins; E.wireHome(S); note('wire', c0); L.home = acts; }
  const c = E.calling(S); if (c && c[0] === '@') { W[c.slice(1)] = 1; E.hangUp(S); L.calls[c] = acts; } else if (c) { const C = CALLSOF.find(z => z.id === c), good = Object.keys(C.ok), l = [...E.lamps(S), 'nobody'].filter(z => z !== C.from), r = E.putThrough(S, Math.random() < .4 ? p(l) : p(good.map(g => g === 'any' ? p(l) : g).filter(g => l.includes(g)))); if (r && r.type === 'yes') { L.calls[c] = acts; L.earned += r.c; if (r.item) L.finds[r.item] = [acts, S.coins]; } }
  if (E.meetable(S)) { W.met = 1; L.met = acts; }
}
const CALLSOF = P.CALLS || [], LOSTN = ITEMS.filter(i => i.at === PL && i.fam === 'lost').length;
// smart: follows the clues. blind: random pairs that have not been tried
function play(smart) {
  let S = E.newGame(); if (!HOME) { S.end = 1; PEOPLE.forEach(q => { if (S.folk[q.id] && q.at === 'home') S.folk[q.id].met = 1; }); INVENT.forEach(x => { if (BY[x] && (BY[x].at === 'home' || PL !== 'city')) (BY[x].at === 'home' ? S.got : ((S.at[BY[x].at] = S.at[BY[x].at] || { got: {} }).got))[x] = 1; }); S.tow.push(PL); S = E.travel(S, PL); }
  const log = {}, L = {}, Y = { finds: {}, tries: {}, paid: { pit: 0, bench: 0, road: 0 }, trips: 0, backEmpty: 0, through: 0, holes: 0, wire: {}, calls: {}, woke: {}, wait: 0, earned: 0 }, bucket = {}; let acts = 0, stuck = 0, hit = 0, miss = 0, rum = 0, one = 0, dry = 0, maxdry = 0, full = 0, ropes = 0, rdry = 0, rmax = 0;
  const got = q => { hit++; maxdry = Math.max(maxdry, dry); dry = 0; bucket[q][0]++; };
  const over = () => HOME ? S.end : Object.keys(LOST).filter(x => BY[x].at === PL && S.got[x]).length >= LOSTN;
  while ((cnt(S) < MAIN.length || !over() || (P.QUARTERS && !Y.met)) && acts < 9000 && (!full || acts < full + 900)) {
    acts++; if (process.env.WATCH) process.env.WATCH.split(',').forEach(w => { if (S.got[w] && !Y.finds[w]) Y.finds[w] = [acts, S.coins]; }); if (!full && cnt(S) === MAIN.length) full = acts;
    // the cellar: opened as soon as there is a key, visited now and then when the next crate can wait
    if (S.got[P.KEY] && !S.low.open) { S.low.open = 1; L.open = acts; }
    if (S.low.open && !(HOME && S.end) && acts % 3 === 0 && S.coins > E.ropeCost(S) * (cnt(S) < MAIN.length ? 6 : 1)) {
      const a = E.asks(S); let q = E.shelf(S).map(i => i.id).filter(x => !S.low.tried[x] && BY[x].fam !== 'lost' && x !== 'Mud'); const c = a.find(x => S.low.clue[x]);
      if (E.ready(S)) { E.lower(S, 'Mud'); E.ending(S); L.end = acts; } else if (a.length) { if (c) q = q.filter(x => BY[x].fam === S.low.clue[c] && (!S.low.hint[c] || x[0] === S.low.hint[c])); if (q.length) { const m = E.lower(S, p(q)); ropes++; if (m.type === 'up') { rmax = Math.max(rmax, rdry); rdry = 0; } else rdry++; } }
    }
    for (let i = 0; i < 3; i++) { const v = S.vis[i]; if (v.want === '@nothing' && Math.random() < .3) { E.nothing(S, i); L.nob = acts; break; } const w = Object.keys(LOST).find(x => S.got[x] && !S.back[x] && LOST[x][2] === v.p); if (w) { E.offer(S, i, w); break; } }
    if (S.body && !L.body) L.body = acts;
    if (HOME && acts % 4 === 0) out(S, Y, acts); if (!HOME && acts % 3 === 0) works(S, Y, acts);
    // sell if any visitor can be served
    let did = 0; for (const i of [0, 1, 2].sort(() => Math.random() - .5)) { const v = S.vis[i], o = v.any ? v.any.filter(x => S.got[x]) : v.want ? (S.got[v.want] && Math.random() < .5 ? [v.want] : []) : Object.keys(S.got).filter(x => BY[x].tags.includes(v.tag) && (!v.also || BY[x].tags.includes(v.also)) && !S.back[x]); if (o.length) { o.sort((a, b) => E.price(S, b, v.p).c - E.price(S, a, v.p).c); E.offer(S, i, o[0]); did = 1; break; } }
    const c = CR.find(c => !S.got[c[0]]); if (c && S.coins >= c[1] && !E.crateWaits(S, c)) { E.buy(S, c[0]); log[c[0]] = [acts, cnt(S)]; }
    const q = Math.floor(cnt(S) / 32); bucket[q] = bucket[q] || [0, 0]; const ones = E.openOnes(S), open = E.openMixes(S);
    if (ones.length && S.coins >= E.aloneCost(S) && (Math.random() < .12 || !open.length)) { const r = E.alone(S, p(ones)); if (r.type === 'new') { one++; got(q); continue; } }
    { const v = S.vis.find(v => v.errand !== undefined && !S.got[v.any[0]]), w = v && E.toward(S, v.any[0]), k = w && w.length > 1 && open.find(k => k === key(...w)); if (k && Math.random() < .12) { E.mix(S, ...k.split('+')); got(q); continue; } const o1 = w && w.length === 1 && ones.includes(w[0]) && w[0]; if (o1 && Math.random() < .12 && S.coins >= E.aloneCost(S)) { E.alone(S, o1); one++; got(q); continue; } } // somebody asks for a thing, and a player goes looking for it
    if (!open.length) { stuck++; continue; }
    const held = c && E.crateWaits(S, c) && S.coins >= c[1] && E.lacking(S).length && Math.random() < .2; // the crate is within reach and he will not bring it: ask him
    if ((dry >= 8 || held) && S.coins > E.rumourCost(S)) { const r = E.rumour(S); if (!r) throw Error('paid for a rumour and got none'); { rum++; r[1] ? E.mix(S, r[0], r[1]) : E.alone(S, r[0]); dry = 0; continue; } }
    E.reps(S); const own = Object.keys(S.got).filter(x => E.left(S, x)[1]); let a, b, n = 0;
    do { if (smart && Object.keys(S.clue).length && Math.random() < .85) { a = p(Object.keys(S.clue)); const c = Object.keys(S.got).filter(x => E.could(S, a, x)); b = c.length ? p(c) : p(own); } else { a = p(own); b = p(own); } n++; } while ((S.tried[key(a, b)] || S.mixes[key(a, b)]) && n < 200);
    const m = E.mix(S, a, b); if (m.type === 'new') { got(q); } else if (m.type === 'miss') { miss++; dry++; bucket[q][1]++; m.gone.forEach(i => E.leave(S, i)); }
  }
  newDeeds(S); const F = Object.keys(S.folk).filter(k => { const z = PEOPLE.find(z => z.id === k); return z && z.at === PL; }).map(k => S.folk[k]);
  return { n: cnt(S), acts: full || acts, below: { ...L, ropes, rmax, found: found(S), given: given(S), total: acts }, stuck, hit, miss, rum, one, maxdry, coins: S.coins, sales: S.sales, lost: S.lost, rid: S.riddles, sto: F.filter(f => f.step >= 3).length, burnt: F.filter(f => f.home).length, deeds: Object.keys(S.deeds).length, log, bucket, Y };
}
for (const s of process.argv.includes('blind') ? [1, 0] : [1]) {
  const a = [...Array(N)].map(() => play(s)), av = f => (a.reduce((x, y) => x + f(y), 0) / N).toFixed(1);
  console.log(`${P.name}, ${s ? 'with clues' : 'blind'}: ` + ['n', 'acts', 'miss', 'hit', 'one', 'rum', 'maxdry', 'sales', 'lost', 'rid', 'sto', 'burnt', 'deeds', 'stuck', 'coins'].map(k => `${k} ${av(x => x[k])}`).join(', '));
  console.log('  cellar ' + ['open', 'nob', 'body', 'end', 'total', 'ropes', 'rmax', 'found', 'given'].map(k => k + ' ' + av(x => x.below[k] || 0)).join(', ') + (HOME ? `, finished ${a.filter(x => x.below.end).length}/${N}` : `, emptied ${a.filter(x => x.below.found >= LOSTN).length}/${N}`));
  console.log('  crates (mixes, things): ' + CR.map(([c]) => `${c} ${av(x => (x.log[c] || [0])[0])} ${av(x => (x.log[c] || [0, 0])[1])}`).join(', '));
  if (HOME) { const n = f => (a.reduce((x, y) => x + f(y.Y), 0) / N).toFixed(1); console.log(`  yard: spade after ${n(y => y.spade || 0)}, holes ${n(y => y.holes)}, went through ${n(y => y.through)}, trips ${n(y => y.trips)} of which empty ${n(y => y.backEmpty)}, tries at the bench ${n(y => Object.values(y.tries).reduce((q, z) => q + z, 0))}, paid pit ${n(y => y.paid.pit)} bench ${n(y => y.paid.bench)} road ${n(y => y.paid.road)}\n  found (mixes): ` + FINDS.map(i => { const h = a.filter(x => x.Y.finds[i.id]); return i.rec.length ? '' : `${i.id} ${h.length ? (h.reduce((x, y) => x + y.Y.finds[i.id][0], 0) / h.length).toFixed(0) : 'never'}${h.length < N ? ` (${h.length}/${N})` : ''}`; }).filter(Boolean).join(', ')); }
  if (P.QUARTERS) { const m = f => { const h = a.map(x => f(x.Y)).filter(x => x !== undefined); return h.length ? (h.reduce((x, y) => x + y, 0) / h.length).toFixed(0) + (h.length < N ? ` (${h.length}/${N})` : '') : 'never'; };
    console.log('  invented: ' + Object.values(P.BENCH).map(b => `${b.make} ${m(y => (y.finds[b.make] || [])[0])} woke ${m(y => y.woke[b.make])}`).join(', ') + `, tries ${m(y => Object.values(y.tries).reduce((q, z) => q + z, 0))}\n  wire laid and well: ` + P.QUARTERS.map(q => `${q.id} ${m(y => (y.wire[q.id] || [])[0])} ${m(y => (y.wire[q.id] || [])[1])}`).join(', ') + `, blinks ${m(y => y.pull)}, home ${m(y => y.home)}, meeting ${m(y => y.met)}, had nothing to give ${m(y => y.wait)}\n  paid bench ${m(y => y.paid.bench)} wire ${m(y => y.paid.wire)}, earned ${m(y => y.earned)}\n  calls ` + [...P.CALLS.map(c => c.id), '@first', '@last'].map(c => `${c} ${m(y => y.calls[c])}`).join(', ')); }
  if (process.env.WATCH) console.log('  ' + process.env.WATCH.split(',').map(w => { const h = a.map(x => (x.Y.finds[w] || [])[0]).filter(Boolean); return `${w} ${h.length ? (h.reduce((x, y) => x + y, 0) / h.length).toFixed(0) : 'never'} (${h.length})`; }).join(', '));
  console.log('  hit rate by stage ' + [0, 1, 2, 3, 4, 5, 6].map(q => { const h = a.reduce((x, y) => x + (y.bucket[q] || [0, 0])[0], 0), m = a.reduce((x, y) => x + (y.bucket[q] || [0, 0])[1], 0); return (h / (h + m) * 100).toFixed(0) + '%'; }).join(' '));
}
const un = MAIN.filter(i => i.depth > 90), tags = {}; MAIN.forEach(i => i.tags.forEach(t => tags[t] = (tags[t] || 0) + 1));
console.log(`  ${MAIN.length} things, ${MAIN.reduce((a, i) => a + i.rec.length, 0)} recipes, cannot be reached: ${un.map(i => i.id).join(', ') || 'none'}\n  tags ${Object.entries(tags).sort((a, b) => b[1] - a[1]).map(t => t.join(' ')).join(', ')}`);
