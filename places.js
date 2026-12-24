// How the four places hang together: what belongs to a place, travel, the trunk and the ways to make things out of one thing.
// The village itself is in data.js and below.js. Each other place is one file that calls grow().
if (typeof module !== 'undefined') Object.assign(globalThis, require('./below.js'));

// Everything that has its own version in every place. here(S) gives the one the shop is in
const PLACE = {}, ONE = {}, EVEN = {}; // ONE: thing -> what one thing alone can turn into. EVEN: mixes that need a machine, but not that it works
// What you have invented yourself comes along wherever the shop goes, and takes up no room in the trunk
const INVENT = ['Steam engine', 'Electricity', 'Telephone', 'Engine', 'Wireless', 'Sonar', 'Calculating machine'];
const here = S => PLACE[S.place] || PLACE.home, home = S => here(S) === PLACE.home;
PEOPLE.forEach(p => p.at = p.id === 'stranger' ? '*' : 'home');
PLACE.home = { id: 'home', name: 'The village', short: 'Village', to: 'the village', from: 'the village', road: 'Back where you started.', BACK: ['The captain ties you up where you used to be, on the one square of the quay that\'s stayed dry the whole time.', 'They\'ve all been standing outside looking at the place where the shop used to be. When you get in, they make out that they were just passing.', 'You\'re home! And look, there\'s a pear on the step for you.', 'It smells of rain and bread like it always did. It\'s a little longer than you remember.'], START, CRATES, WANTS, AFTER, AFTER2, ALSO, EVENTS, SAY, DEEP, DOWN, HATCH, KEY: 'Key', FIRST: ['anton', 'build'], WIN: "Philosopher's stone" };

function grow(id, d) {
  const last = FAMS.pop(); Object.assign(FAM, d.FAM); FAMS.push(...Object.keys(d.FAM), last); // the lost ones stay last
  d.THINGS = plant(d.RAW, id); delete d.RAW; d.THINGS.forEach(i => { if (i.fam === 'lost') i.depth = 10; }); Object.assign(ONE, d.ONE); const made = [...Object.values(d.BENCH || {}), ...d.CALLS || [], ...d.EAR || [], ...(d.PAPERS || []).map(x => ({ make: x }))].map(x => x.make).filter(Boolean); deepen(d.START, [...d.CRATES, ...made.map(x => [x])], d.ONE); // what nobody can mix: it comes off the bench or out of a talk
  for (const w in d.DEAD) for (const x in d.DEAD[w]) BY[x].wakes = w; if (d.EVEN) d.EVEN.split(/[,\n]/).filter(Boolean).forEach(k => { const q = key(...k.split('+')); if (!R[q]) throw Error('Not a recipe: ' + k); EVEN[q] = 1; });
  d.PEOPLE.forEach(p => { p.at = id; }); PEOPLE.push(...d.PEOPLE); Object.assign(STORIES, d.STORIES); Object.assign(RIDDLES, d.RIDDLES); Object.assign(LOST, d.LOST); Object.assign(LINES, d.LINES); Object.assign(TAGNAME, d.TAGNAME);
  for (const T of [d.DEAD, d.BEFORE]) for (const w in T) for (const x in T[w]) LINES[x] = [[S => !S.got[w] && !((S.at[id] || {}).got || {})[w], T[w][x]], ...LINES[x] || []];
  for (const x in d.TWINS) { const [r, , l] = d.TWINS[x]; LINES[r] = [[S => S.seen['twin ' + x], l], ...LINES[r] || []]; }
  for (const p in d.QUIP) QUIP[p] = Object.assign(QUIP[p] || {}, d.QUIP[p]);
  for (const k in d.PAIR) { PAIR[k] = d.PAIR[k]; const [a, b] = k.split('+'), q = key(a, b); if (!R[q]) PAIRS[q] = d.PAIR[k]; }
  DEEDS.push(...d.DEEDS.map(q => [q[0], q[1], q[2], q[3] || id]));
  d.ACROSS = ACROSS[id]; (d.LEAVE || []).forEach((a, n) => { const s = d.ACROSS.steps[n]; if (a && a.not) { s.not = a.not; Object.defineProperty(s, 'any', { get: () => [...d.THINGS, ...ITEMS.filter(i => i.at !== id)].filter(i => i.fam !== 'lost' && !a.not.includes(i.id)).map(i => i.id) }); } else if (a) s.any = a; }); // what will do on the doorstep of the closed shop: a list, or { not } for everything but that, also what comes in the trunk from places that are loaded later
  d.SAY = Object.assign({}, SAY, d.SAY); d.DOWN = Object.assign({}, DOWN, d.DOWN); d.id = id; PLACE[id] = d;
  while (SHEETS.length < ITEMS.length / 32) SHEETS.push(sheetPrompt(SHEETS.length));
}

// What stays behind when the shop is towed away, and is there again when it comes back
// A place is only for sale when its pictures are painted. ?everywhere in the address opens them all, for trying things out
const READY = ['home', 'city', 'sea', 'night'], openTo = p => READY.includes(p) || READY.all;
if (typeof location !== 'undefined' ? /everywhere/.test(location.search) : true) READY.all = 1; // and so does Node, for the bot
const LOCAL = ['coins', 'got', 'mixes', 'tried', 'clue', 'hint', 'warm', 'sold', 'fresh', 'rep', 'vis', 'news', 'good', 'sales', 'lost', 'misses', 'turn', 'won', 'ev', 'evNext', 'evLast', 'last', 'low', 'back', 'asked', 'was', 'net', 'rare', 'pit', 'bench', 'trip', 'trips', 'works', 'paper', 'rum', 'told'];
const TRUNK = 4;
if (typeof module !== 'undefined') module.exports = { READY, openTo, PLACE, ONE, EVEN, INVENT, here, home, grow, LOCAL, TRUNK };
