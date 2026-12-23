// Rules only, no drawing. Every action changes the save and returns what happened.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./data.js'));
const pick = a => a[Math.floor(Math.random() * a.length)];
const say = (s, x) => s.replace(/\{x\}/g, x.toLowerCase()).replace(/\{X\}/g, x);
const FULL = 7; // failed mixes a visitor will sit through

// Brings an older save up to date with content added since
function fix(S) {
  S.folk = S.folk || {}; ['hint', 'warm', 'asked', 'deeds', 'good', 'rep'].forEach(k => S[k] = S[k] || {}); S.riddles = S.riddles || 0; S.evNext = S.evNext || S.sales + 6;
  PEOPLE.forEach(p => { const f = S.folk[p.id] = S.folk[p.id] || { bag: [], love: 0, hate: 0, next: null }; if (f.bag.length || S.vis.some(v => v && v.p === p.id)) f.met = 1; f.step = f.step || 0; f.rest = f.rest || 0; });
  for (const k in S.tried) if (R[k]) delete S.tried[k]; // a mix that failed then may work now
  return S;
}
function newGame() {
  const S = { v: 1, t: 0, made: Date.now(), coins: 0, got: {}, mixes: {}, tried: {}, clue: {}, sold: {}, fresh: {}, folk: {}, vis: [], streak: 0, best: 0, news: {}, sales: 0, lost: 0, misses: 0, turn: 0, won: 0 };
  START.forEach(x => S.got[x] = 1);
  fix(S);
  S.vis = [visitor(S, 'anton', 'build'), null, null];
  S.vis[1] = visitor(S); S.vis[2] = visitor(S);
  return S;
}
const count = S => Object.keys(S.got).length;
// Mixes still to be found with this thing: [with what is on the shelf now, in total]
function left(S, id) {
  let now = 0, all = 0;
  BY[id].uses.forEach(([o, r]) => { if (!S.got[r]) { all++; if (S.got[o]) now++; } });
  return [now, all];
}
function openMixes(S) { return Object.keys(R).filter(k => { const [a, b] = k.split('+'); return S.got[a] && S.got[b] && !S.got[R[k]]; }); }
// Tags that can be served with the shelf as it is, plus those one or two mixes away
function reach(S) {
  const own = {}, near = {}, have = { ...S.got };
  for (const x in S.got) BY[x].tags.forEach(t => own[t] = 1);
  for (let n = 0; n < 2; n++) {
    const add = [];
    for (const k in R) { const [a, b] = k.split('+'); if (have[a] && have[b] && !have[R[k]]) add.push(R[k]); }
    add.forEach(x => { have[x] = 1; BY[x].tags.forEach(t => near[t] = 1); });
  }
  return { own, near, have };
}
function visitor(S, who, tag) {
  const here = S.vis.filter(Boolean), { own, near, have } = reach(S);
  const ok = t => WANTS[t] && (own[t] || near[t]);
  const free = PEOPLE.filter(p => (p.from || 0) <= S.sales && !here.some(v => v.p === p.id) && S.last !== p.id);
  let text, back;
  // now and then the stranger, with a riddle about something on the shelf or one mix away
  if (!who && S.sales >= 9 && S.last !== 'stranger' && !here.some(v => v.want) && Math.random() < .16) {
    const one = {}; openMixes(S).forEach(k => one[R[k]] = 1);
    const q = Object.keys(RIDDLES).filter(x => !S.asked[x] && (S.got[x] || one[x]));
    if (q.length) { const x = pick(q); S.asked[x] = 1; S.folk.stranger.met = 1; return { p: 'stranger', tag: '', want: x, text: RIDDLES[x], back: '', left: FULL + 5 }; }
  }
  // the next part of somebody's story, once the shelf can answer it
  if (!who && S.sales >= 4 && !here.some(v => v.any) && Math.random() < .22) {
    const p = pick(free.filter(q => { const f = S.folk[q.id], s = STORIES[q.id].steps[f.step]; return s && f.bag.length && f.rest <= S.turn && s[1].some(x => have[x]); }));
    if (p) { const s = STORIES[p.id].steps[S.folk[p.id].step]; return { p: p.id, tag: '', any: s[1], text: s[0], back: '', left: FULL + 5 }; }
  }
  if (!who) { // someone with a complaint comes first
    const b = free.filter(p => { const n = S.folk[p.id].next; return n && n.turn <= S.turn && ok(n.tag); });
    if (b.length && Math.random() < .75) { const p = pick(b), n = S.folk[p.id].next; who = p.id; tag = n.tag; text = n.text; back = n.item; S.folk[p.id].next = null; }
    else who = pick(free).id;
  }
  // while something is going on in the village, that is mostly what they come for
  if (!tag && S.ev) { const t = EVENTS[S.ev.i][1]; if (ok(t) && !here.some(v => v.tag === t) && Math.random() < .6) tag = t; }
  if (!tag) {
    const used = here.map(v => v.tag), all = Object.keys(WANTS).filter(t => !used.includes(t));
    // at least one of the three can always be served from the shelf
    const safe = here.some(v => own[v.tag]);
    const a = all.filter(t => own[t]), n = all.filter(t => near[t] && !own[t]);
    tag = pick((!safe || !n.length || Math.random() < .5) && a.length ? a : n.length ? n : a);
  }
  S.folk[who].met = 1;
  return { p: who, tag, text: text || pick(WANTS[tag]), back: back || '', left: FULL };
}
function price(S, id, pid) {
  const it = BY[id], p = PEOPLE.find(q => q.id === pid), n = S.sold[id] || 0;
  let c = 4 + it.depth * 3, why = 'ok';
  if (!n) { c *= 2; why = 'first'; } else if (n > 1) c /= Math.min(n, 4);
  if (it.tags.includes(p.love)) { c *= 2; why = 'love'; }
  if (it.tags.includes(p.hate)) { c /= 2; why = 'hate'; }
  if (S.ev && it.tags.includes(EVENTS[S.ev.i][1])) c *= 2;
  return { c: Math.max(1, Math.round(c)), why };
}
function clueFor(S, id) {
  const o = BY[id].uses.filter(([x, r]) => S.got[x] && !S.got[r]);
  if (!o.length) return null;
  if (S.clue[id] && o.some(([x]) => BY[x].fam === S.clue[id])) return S.clue[id];
  return BY[o[0][0]].fam;
}
function mix(S, a, b) {
  const k = key(a, b), r = R[k]; S.t = Date.now(); delete S.fresh[a]; delete S.fresh[b];
  if (S.mixes[k]) return { type: 'known', item: r };
  if (S.tried[k]) return { type: 'again', clue: S.clue[a] ? [a, S.clue[a]] : S.clue[b] ? [b, S.clue[b]] : null };
  if (r) {
    S.mixes[k] = 1;
    if (S.got[r]) { S.coins += 1; return { type: 'other', item: r }; }
    S.got[r] = 1; S.fresh[r] = 1; S.streak++; S.best = Math.max(S.best, S.streak);
    const bonus = Math.min(S.streak, 6); S.coins += bonus;
    Object.keys(S.clue).forEach(x => { if (clueFor(S, x) !== S.clue[x]) { delete S.clue[x]; delete S.hint[x]; delete S.warm[x]; } else if (S.hint[x] && S.got[R[key(x, S.hint[x])]]) { delete S.hint[x]; S.warm[x] = 0; } });
    const first = ITEMS.filter(i => i.fam === BY[r].fam && S.got[i.id]).length === 1;
    const won = r === "Philosopher's stone"; if (won && !S.won) S.won = Date.now();
    return { type: 'new', item: r, bonus, streak: S.streak, won, first };
  }
  S.tried[k] = 1; S.streak = 0; S.misses++;
  // twice in the right family and still wrong: the clue gives up its first letter
  let sharper = null;
  for (const [x, y] of [[a, b], [b, a]]) if (!sharper && S.clue[x] === BY[y].fam && !S.hint[x] && (S.warm[x] = (S.warm[x] || 0) + 1) >= 2) {
    const o = BY[x].uses.find(([p, r]) => S.got[p] && !S.got[r] && BY[p].fam === S.clue[x]); if (o) { S.hint[x] = o[0]; sharper = [x, S.clue[x]]; }
  }
  // the thing without a clue speaks first, so every miss adds something
  const order = S.clue[a] && !S.clue[b] ? [b, a] : [a, b]; let clue = null;
  if (sharper) clue = sharper; else for (const x of order) { const c = clueFor(S, x); if (c) { S.clue[x] = c; clue = [x, c]; break; } }
  const gone = [];
  S.vis.forEach((v, i) => { if (--v.left <= 0) gone.push(i); });
  return { type: 'miss', text: pick(SAY.miss), clue, gone };
}
function leave(S, i) { S.lost++; if (S.vis[i].any) S.folk[S.vis[i].p].rest = S.turn + 5; S.last = S.vis[i].p; S.vis[i] = null; S.vis[i] = visitor(S); S.t = Date.now(); }
function offer(S, i, id) {
  const v = S.vis[i], it = BY[id], f = S.folk[v.p]; S.t = Date.now();
  if (v.want) {
    if (id !== v.want) { v.left--; return { type: 'no', text: say(pick(SAY.wrong), id), gone: v.left <= 0 }; }
    const c = 40 + it.depth * 12; S.coins += c; S.sales++; S.turn++; S.riddles++; S.last = 'stranger'; f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = `The answer was ${id.toLowerCase()}.`; S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'riddle', text: say(pick(SAY.riddle), id) };
  }
  if (v.any) {
    if (!v.any.includes(id)) { v.left--; return { type: 'no', text: say(pick(SAY.notit), id), gone: v.left <= 0 }; }
    f.step++; const end = f.step >= 3, c = 30 + it.depth * 9 + (end ? 200 : 0);
    S.coins += c; S.sales++; S.turn++; S.last = v.p; f.rest = S.turn + 4; f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = end ? STORIES[v.p].end : `Got ${id.toLowerCase()}. Will be back about it.`; tick(S); S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'story', end, text: say(pick(SAY.story), id) };
  }
  if (!it.tags.includes(v.tag)) { v.left--; return { type: 'no', text: say(pick(SAY.no), id), gone: v.left <= 0 }; }
  const { c, why } = price(S, id, v.p);
  S.coins += c; S.sales++; S.turn++; S.sold[id] = (S.sold[id] || 0) + 1; delete S.fresh[id]; (S.good[v.tag] = S.good[v.tag] || {})[id] = 1;
  const p = PEOPLE.find(q => q.id === v.p);
  if (it.tags.includes(p.love)) f.love = 1; if (it.tags.includes(p.hate)) f.hate = 1;
  f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
  const t = ['hot', 'booze'].find(q => it.tags.includes(q)) || v.tag, af = Math.random() < .5 ? AFTER2[t] : AFTER[t];
  if (af === AFTER.hot) f.home = 'burnt'; else if (f.home === 'burnt' && it.tags.includes('shelter')) f.home = 'new';
  f.news = `The ${id.toLowerCase()} ${af[2]}.`; S.news[t] = (S.news[t] || 0) + 1;
  f.next = Math.random() < .8 ? { tag: af[0], text: say(af[1], id), item: id, turn: S.turn + 1 } : null;
  S.last = v.p;
  const text = say(pick(SAY[why]), id); tick(S);
  S.vis[i] = null; S.vis[i] = visitor(S);
  return { type: 'sold', c, why, text };
}
// one sale further on: does something start or stop in the village?
function tick(S) {
  if (S.ev) { if (--S.ev.left <= 0) { S.ev = null; S.evNext = S.sales + 9; } return; }
  if (S.sales < S.evNext || S.sales < 12) return;
  const { own } = reach(S), o = EVENTS.map((e, i) => i).filter(i => own[EVENTS[i][1]] && i !== S.evLast);
  if (o.length) { S.ev = { i: pick(o), left: 7 }; S.evLast = S.ev.i; }
}
function buy(S, id) { const c = CRATES.find(x => x[0] === id)[1]; if (S.got[id] || S.coins < c) return false; S.coins -= c; S.got[id] = 1; S.fresh[id] = 1; S.t = Date.now(); return true; }
const rumourCost = S => 6 + Math.floor(count(S) / 4);
function rumour(S) {
  const o = openMixes(S), c = rumourCost(S); if (!o.length || S.coins < c) return null;
  S.coins -= c; S.t = Date.now(); return pick(o).split('+');
}
if (typeof module !== 'undefined') module.exports = { fix, newGame, count, left, openMixes, mix, offer, leave, buy, rumour, rumourCost, reach, price };
