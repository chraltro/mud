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
const LOSTN = ITEMS.filter(i => i.at === PL && i.fam === 'lost').length;
// smart: follows the clues. blind: random pairs that have not been tried
function play(smart) {
  let S = E.newGame(); if (!HOME) { S.tow.push(PL); S = E.travel(S, PL); }
  const log = {}, L = {}, Y = { finds: {}, tries: {}, paid: { pit: 0, bench: 0, road: 0 }, trips: 0, backEmpty: 0, through: 0, holes: 0 }, bucket = {}; let acts = 0, stuck = 0, hit = 0, miss = 0, rum = 0, one = 0, dry = 0, maxdry = 0, full = 0, ropes = 0, rdry = 0, rmax = 0;
  const got = q => { hit++; maxdry = Math.max(maxdry, dry); dry = 0; bucket[q][0]++; };
  const over = () => HOME ? S.end : Object.keys(LOST).filter(x => BY[x].at === PL && S.got[x]).length >= LOSTN;
  while ((cnt(S) < MAIN.length || !over()) && acts < 9000 && (!full || acts < full + 900)) {
    acts++; if (!full && cnt(S) === MAIN.length) full = acts;
    // the cellar: opened as soon as there is a key, visited now and then when the next crate can wait
    if (S.got[P.KEY] && !S.low.open) { S.low.open = 1; L.open = acts; }
    if (S.low.open && !(HOME && S.end) && acts % 3 === 0 && S.coins > E.ropeCost(S) * (cnt(S) < MAIN.length ? 6 : 1)) {
      const a = E.asks(S); let q = E.shelf(S).map(i => i.id).filter(x => !S.low.tried[x] && BY[x].fam !== 'lost' && x !== 'Mud'); const c = a.find(x => S.low.clue[x]);
      if (E.ready(S)) { E.lower(S, 'Mud'); E.ending(S); L.end = acts; } else if (a.length) { if (c) q = q.filter(x => BY[x].fam === S.low.clue[c] && (!S.low.hint[c] || x[0] === S.low.hint[c])); if (q.length) { const m = E.lower(S, p(q)); ropes++; if (m.type === 'up') { rmax = Math.max(rmax, rdry); rdry = 0; } else rdry++; } }
    }
    for (let i = 0; i < 3; i++) { const v = S.vis[i]; if (v.want === '@nothing' && Math.random() < .3) { E.nothing(S, i); L.nob = acts; break; } const w = Object.keys(LOST).find(x => S.got[x] && !S.back[x] && LOST[x][2] === v.p); if (w) { E.offer(S, i, w); break; } }
    if (S.body && !L.body) L.body = acts;
    if (HOME && acts % 4 === 0) out(S, Y, acts);
    // sell if any visitor can be served
    let did = 0; for (const i of [0, 1, 2].sort(() => Math.random() - .5)) { const v = S.vis[i], o = v.any ? v.any.filter(x => S.got[x]) : v.want ? (S.got[v.want] && Math.random() < .5 ? [v.want] : []) : Object.keys(S.got).filter(x => BY[x].tags.includes(v.tag) && (!v.also || BY[x].tags.includes(v.also)) && !S.back[x]); if (o.length) { o.sort((a, b) => E.price(S, b, v.p).c - E.price(S, a, v.p).c); E.offer(S, i, o[0]); did = 1; break; } }
    const c = CR.find(c => !S.got[c[0]]); if (c && S.coins >= c[1]) { E.buy(S, c[0]); log[c[0]] = [acts, cnt(S)]; }
    const q = Math.floor(cnt(S) / 32); bucket[q] = bucket[q] || [0, 0]; const ones = E.openOnes(S), open = E.openMixes(S);
    if (ones.length && S.coins >= E.aloneCost(S) && (Math.random() < .12 || !open.length)) { const r = E.alone(S, p(ones)); if (r.type === 'new') { one++; got(q); continue; } }
    { const v = S.vis.find(v => v.errand !== undefined && !S.got[v.any[0]]), k = v && open.find(k => R[k] === v.any[0]); if (k && Math.random() < .12) { E.mix(S, ...k.split('+')); got(q); continue; } } // somebody asks for a thing, and a player goes looking for it
    if (!open.length) { stuck++; continue; }
    if (dry >= 8 && S.coins > E.rumourCost(S)) { const r = E.rumour(S); if (r) { rum++; r[1] ? E.mix(S, r[0], r[1]) : E.alone(S, r[0]); dry = 0; continue; } }
    E.reps(S); const own = Object.keys(S.got).filter(x => E.left(S, x)[1]); let a, b, n = 0;
    do { if (smart && Object.keys(S.clue).length && Math.random() < .85) { a = p(Object.keys(S.clue)); const c = Object.keys(S.got).filter(x => E.could(S, a, x)); b = c.length ? p(c) : p(own); } else { a = p(own); b = p(own); } n++; } while ((S.tried[key(a, b)] || S.mixes[key(a, b)]) && n < 200);
    const m = E.mix(S, a, b); if (m.type === 'new') got(q); else if (m.type === 'miss') { miss++; dry++; bucket[q][1]++; m.gone.forEach(i => E.leave(S, i)); }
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
  console.log('  hit rate by stage ' + [0, 1, 2, 3, 4, 5, 6].map(q => { const h = a.reduce((x, y) => x + (y.bucket[q] || [0, 0])[0], 0), m = a.reduce((x, y) => x + (y.bucket[q] || [0, 0])[1], 0); return (h / (h + m) * 100).toFixed(0) + '%'; }).join(' '));
}
const un = MAIN.filter(i => i.depth > 90), tags = {}; MAIN.forEach(i => i.tags.forEach(t => tags[t] = (tags[t] || 0) + 1));
console.log(`  ${MAIN.length} things, ${MAIN.reduce((a, i) => a + i.rec.length, 0)} recipes, cannot be reached: ${un.map(i => i.id).join(', ') || 'none'}\n  tags ${Object.entries(tags).sort((a, b) => b[1] - a[1]).map(t => t.join(' ')).join(', ')}`);
