// The view: a wide strip of land on the Village page. Whatever has been discovered stands in it.
// viewHTML(S, now) draws it, viewStart(el) after it is in the page, viewTap(target, S) on a click.
const VW = 1440, VSHOP = 720, VDRY = 992; // width in px, middle of the shop, where the land stops as long as there is no Sea
// Empty space under the painting inside an icon's 176 px cell, where it is more than a sliver
const VPAD = { Desert: 18, Mountain: 20, Volcano: 25, Rainbow: 33, Stone: 14, Bridge: 44, Swamp: 7, Farm: 12, Forest: 15, Sheep: 11, Pig: 22, Cow: 7, Snail: 26, Hedgehog: 19, Crab: 14, Whale: 9, Shark: 25, Fish: 29, Treasure: 5, Harbour: 8, Island: 8, City: 6, Garden: 14, Butterfly: 23, Beehive: 13, Band: 22, Family: 20, Troll: 13, Golem: 10, Frog: 10, Mud: 18, Train: 19, Fog: 36, Kraken: 12, Grass: 18, Dinosaur: 8 };
const VLEFT = 'Cow Horse Pig Sheep Chicken Duck Wolf Fox Snail Hedgehog Dinosaur Shark Whale Fish Unicorn Train Goat Comet'.split(' '); // painted looking left
/* id, x of the middle, bottom, size, motion, what a tap says, extras.
   Lower means nearer. Extras: d how far it walks, t seconds, g layer (sky, far), at night|day, sea needs the sea, wet stands in water, z, more places [x, bottom, size] */
const VIEW = [
  ['Cloud', 330, 178, 62, 'drift', 'It follows the washing around.', { g: 'sky', more: [[790, 188, 48], [1090, 172, 70]] }],
  ['Rain', 480, 170, 48, 'drift', 'It only rains there. Somebody must have asked for it.', { g: 'sky' }],
  ['Storm', 1370, 166, 62, 'drift', 'It is having a word with somebody out there.', { g: 'sky' }],
  ['Rainbow', 610, 128, 138, '', 'One end is in a field. The farmer charges to look at it.', { g: 'sky', at: 'day' }],
  ['Northern lights', 560, 120, 230, 'glow', 'Somebody left the sky on.', { g: 'sky', at: 'night' }],
  ['Star', 930, 190, 22, 'glow', 'It has been winking at you for some time. Nothing has come of it.', { g: 'sky', at: 'night' }],
  ['Comet', 1180, 184, 50, '', 'It looks like it knows where it is going.', { g: 'sky', at: 'night' }],
  ['Astronaut', 1010, 188, 30, 'float', 'He is waving. Or he is drifting. From here it is the same.', { g: 'sky' }],
  ['Rocket', 868, 176, 40, 'float', 'It has been leaving since Tuesday.', { g: 'sky' }],
  ['Kite', 1064, 150, 38, 'sway', 'Nobody is holding the other end.', { at: 'day' }],
  ['Bird', 520, 172, 24, 'fly', 'It has flown past four times. It forgot something.', { d: 420, t: 34, z: 290 }],
  ['Bat', 330, 160, 26, 'fly', 'It steers by shouting.', { d: 130, t: 13, z: 290, at: 'night' }],
  ['Dragon', 190, 166, 50, 'fly', 'It circles twice, then goes home to count things.', { d: 170, t: 26, z: 290 }],
  ['Phoenix', 118, 186, 38, 'float', 'If it goes out, wait.', { g: 'sky' }],
  ['Flying carpet', 40, 158, 40, 'fly', 'No passengers today. It goes anyway.', { d: 200, t: 30, z: 290 }],

  ['Desert', 66, 80, 150, '', 'It was smaller yesterday.', { g: 'far' }],
  ['Volcano', 150, 88, 104, '', 'It has been about to say something for a while.', { g: 'far' }],
  ['Mountain', 252, 84, 164, '', 'It turned up one morning. People pretend it was always there.', { g: 'far' }],
  ['Haunted house', 382, 110, 62, '', 'There is a light on in the room without a door.', { g: 'far' }],
  ['Castle', 560, 114, 72, '', 'Nobody has found the way up. There are people living in it.', { g: 'far' }],
  ['City', 888, 112, 70, '', 'You can hear it from here. It is arguing with itself.', { g: 'far' }],
  ['Tornado', 1012, 104, 62, 'sway', 'It is looking for something it put down somewhere.', { g: 'far' }],

  ['Cactus', 24, 62, 44, '', 'It has been standing with its hands up for years. Nobody has told it.', { more: [[108, 88, 26]] }],
  ['Ruin', 68, 82, 42, '', 'Two columns left. They are not on speaking terms.'],
  ['Mummy', 44, 42, 36, 'walk', 'Out for a walk. First time in four thousand years.', { d: 50, t: 40 }],
  ['Snake', 30, 20, 28, 'sway', 'It is measuring something.'],
  ['Dinosaur', 112, 44, 54, 'walk', 'It cannot reach the top shelf. Nobody mentions it.', { d: 34, t: 22 }],
  ['Geyser', 168, 88, 38, '', 'Every eleven minutes. People set their lunch by it.'],
  ['Stone', 146, 22, 26, '', 'It has seen you.'],
  ['Snowman', 138, 92, 26, '', 'He moves when it is dark. A little closer each time.'],
  ['Golem', 190, 64, 40, 'walk', 'Somebody asked him to wait here.', { d: 30, t: 46 }],
  ['Bear', 200, 20, 38, 'sway', 'He is sitting down. This is the good version.'],
  ['Forest', 268, 88, 68, '', 'You can walk in from any side. Out is harder.', { more: [[318, 95, 56]] }],
  ['Tree', 320, 58, 78, '', 'Somebody has carved two names in it. One is crossed out.', { more: [[246, 66, 44]] }],
  ['Monkey', 288, 88, 30, 'sway', 'It has worked out how the branch works.', { z: 246 }],
  ['Owl', 334, 92, 22, '', 'It turned its head all the way round to avoid you.', { z: 246 }],
  ['Unicorn', 418, 100, 30, 'walk', 'It only comes out when nobody is taking notes.', { d: 24, t: 30 }],
  ['Wolf', 270, 52, 34, '', 'It has been sitting there looking innocent since noon.'],
  ['Witch', 234, 36, 36, 'walk', 'She nodded. You have agreed to something.', { d: 26, t: 28 }],
  ['Mushroom', 300, 50, 18, '', 'It was not there before lunch.', { more: [[346, 54, 14]] }],
  ['Swamp', 286, 17, 50, '', 'Something in there says good evening.'],
  ['Frog', 318, 18, 20, 'hop', 'Every jump is a surprise to it as well.'],
  ['Fog', 276, 30, 92, 'mist', 'There is something behind it. More of it, hopefully.', { z: 270 }],
  ['Hedgehog', 230, 17, 20, 'walk', 'It is crossing. Give it until Thursday.', { d: 24, t: 60 }],
  ['Ghost', 392, 82, 22, 'float', 'It goes to the gate and back. The gate is gone.', { at: 'night' }],
  ['Bridge', 360, 34, 62, '', 'It goes across. That was the whole idea.'],
  ['Troll', 398, 18, 38, 'sway', 'He lives underneath. He says it is quieter.'],

  ['Farm', 470, 74, 86, '', 'Everything here gets up at four. Nobody knows who started it.'],
  ['Wheat', 434, 68, 24, 'sway', 'It bows to everyone. It means nothing by it.', { more: [[452, 66, 24], [470, 68, 24], [488, 66, 24], [506, 68, 24]] }],
  ['Scarecrow', 412, 62, 36, '', 'He has been offered a better job. He is thinking about it.'],
  ['Farmer', 512, 62, 34, '', 'He is looking at the sky. The sky is looking back.'],
  ['Cow', 446, 42, 40, 'walk', 'She has been chewing that since spring.', { d: 34, t: 36 }],
  ['Sheep', 500, 18, 30, 'walk', 'It is following another one. There is no other one.', { d: 26, t: 24 }],
  ['Pig', 430, 19, 28, '', 'It found something in the ground. It is not sharing.'],
  ['Chicken', 456, 17, 24, 'walk', 'She crossed over. She will not be taking questions.', { d: 22, t: 12 }],
  ['Goat', 516, 40, 32, '', 'It is eating the fence. It was a good fence.'],
  ['Horse', 524, 96, 32, '', 'It is asleep standing up. In there, it is running.'],
  ['Beehive', 388, 58, 22, '', 'They hold a meeting every morning. It is about you.'],
  ['Bee', 376, 78, 14, 'fly', 'It is working. Do not ask it to sit.', { d: 40, t: 7, z: 262 }],
  ['Fox', 398, 40, 30, 'walk', 'It is only passing. It has been only passing for an hour.', { d: 30, t: 18 }],
  ['Alien', 996, 18, 28, 'sway', 'It has been here a week. It still greets the letterbox first.'],
  ['Garden', 558, 44, 36, '', 'Something is coming up that nobody planted.'],
  ['Flower', 640, 36, 18, 'sway', 'It grew by itself. It would like you to know that.', { more: [[752, 40, 15], [534, 82, 14]] }],
  ['Butterfly', 556, 58, 18, 'fly', 'It crossed the whole valley and forgot why.', { d: 60, t: 15, z: 262 }],

  ['Train', 420, 97, 34, 'walk', 'It does not stop here. It slows down to look.', { d: 560, t: 44 }],
  ['Statue', 594, 20, 42, '', 'It was facing the other way yesterday.'],
  ['Well', 788, 28, 42, '', 'You said hello into it. It said it first.'],
  ['Mud', 722, 22, 34, 'flat', 'A puddle the size of somebody lying down.'],
  ['Cat', 692, 40, 22, '', 'It is sitting where you were going to walk.'],
  ['Goose', 630, 17, 32, 'walk', 'It is on patrol. You are on the list.', { d: 136, t: 21 }],
  ['Dog', 736, 20, 28, 'walk', 'He has seen you before and it is still wonderful.', { d: 38, t: 9 }],
  ['Person', 598, 46, 34, 'walk', 'He is out for some air. He does not seem to be from anywhere.', { d: 36, t: 30 }],
  ['Toddler', 824, 17, 24, '', 'Who is looking after this one?'],
  ['Grandmother', 832, 40, 34, '', 'She has seen you. Dinner is no longer up to you.'],
  ['King', 862, 24, 38, 'walk', 'He is inspecting things. He has inspected that one twice.', { d: 30, t: 33 }],
  ['Family', 926, 20, 44, '', 'They are going for a walk. One of them did not want to.'],
  ['Thief', 740, 50, 32, 'walk', 'He is jogging. The sack is for his health.', { d: 130, t: 13 }],
  ['Robot', 900, 46, 32, 'walk', 'It says good morning to every door.', { d: 44, t: 38 }],
  ['Band', 978, 40, 48, '', 'They are practising outside. The inside has complained.'],
  ['Snail', 546, 17, 18, 'walk', 'It left the shop this morning. It is making good time.', { d: 24, t: 120 }],
  ['Vampire', 760, 36, 34, '', 'He only asked what time you close.', { at: 'night' }],

  ['Viking', 1024, 52, 36, 'walk', 'He came back for the view.', { d: 34, t: 31 }],
  ['Umbrella', 1084, 58, 38, '', 'Someone reserved this spot in 1962.'],
  ['Crab', 1064, 22, 24, 'walk', 'It is going to the left. It will deny it.', { d: 60, t: 17 }],
  ['Treasure', 1030, 22, 28, '', 'Buried badly. Somebody was in a hurry.'],
  ['Lighthouse', 1144, 84, 84, '', 'It looks for something all night, every night.'],
  ['Penguin', 1150, 50, 28, 'sway', 'It is waiting for a connection.'],
  ['Bottle', 1156, 22, 20, 'tilt', 'There is a note in it. It says: wrong beach.'],
  ['Harbour', 1214, 64, 72, '', 'Everything here is tied to something else.', { sea: 1, wet: 1 }],
  ['Island', 1296, 92, 58, '', 'One tree, one beach, one towel. Somebody got there first.', { sea: 1, wet: 1 }],
  ['Ship', 1374, 82, 58, 'bob', 'The man at the top of the mast is reading.', { sea: 1, wet: 1 }],
  ['Whale', 1312, 60, 42, 'bob', 'It comes up to see if you are done yet.', { sea: 1, wet: 1 }],
  ['Kraken', 1394, 38, 58, 'bob', 'It is waving. Leave it at that.', { sea: 1, wet: 1 }],
  ['Boat', 1264, 40, 40, 'bob', 'It is tied up. It keeps trying.', { sea: 1, wet: 1 }],
  ['Fish', 1348, 44, 20, 'hop', 'It jumped to see what the fuss was about.', { sea: 1 }],
  ['Mermaid', 1226, 20, 40, 'bob', 'She waved at a captain once. It is still being investigated.', { sea: 1, wet: 1 }],
  ['Duck', 1278, 20, 24, 'bob', 'It has been to the other side. It did not say much about it.', { sea: 1, wet: 1 }],
  ['Shark', 1318, 22, 36, 'swim', 'It swims in circles. It thinks of it as a career.', { sea: 1, wet: 1, d: 40, t: 19 }],
  ['Pirate', 1376, 18, 28, 'bob', 'They left without him. He is telling people it was his idea.', { sea: 1, wet: 1 }]
];
/* What the village has built because of you, icons/grown.webp in this order. when it is there, what the first tap says, what the next ones say.
   hill: middle, foot and size on the hills behind the customers, in the painting's own 2400 by 800. land: x, bottom, size on the Village page, where there is more in the way */
const GROWN = [
  { id: 'workshop', when: S => S.got['Printing press'], news: 'Solveig has built a workshop on the hill. It has a chimney. She says it is for thinking.', tap: 'There is always light in there. She says she is nearly done.', hill: [501, 494, 197], land: [112, 70, 58] },
  { id: 'mill', when: S => S.got.Flour && S.got.Wind, news: 'There is a mill on the hill. It was not there yesterday. Anton has already complained about it.', tap: 'It goes round. Nobody has told it that it can stop.', hill: [903, 493, 153], land: [226, 78, 48] },
  { id: 'derrick', when: S => S.got['Spade with a twist'], news: 'There is a tower over the hole now. The goat has been moved.', tap: 'It goes further down than the village goes up.', hill: [1834, 497, 164], land: [528, 80, 50] },
  { id: 'museum', when: S => S.got.Museum, news: 'The museum is open. The mayor is standing in the doorway, so people have to go round.', tap: 'Everything in it has a label. Somebody was very sure.', hill: [1500, 500, 154], land: [1000, 84, 58] },
  { id: 'houses', when: S => S.sales >= 150, news: 'There are two new houses at the end of the road. Nobody remembers building them.', tap: 'Two houses, side by side. The paint is still wet.', land: [330, 74, 62] },
  { id: 'rail', when: S => S.got.Train, news: 'The village has a railway. It is as long as the village could afford.', tap: 'It goes from here to just over there.', land: [420, 92, 56] }
];
const grownPic = n => cell('icons/grown.webp', n);
const VLINE = Object.fromEntries(VIEW.map(v => [v[0], v[5]]));
// Houses fill the street from the shop outwards, in the order of PEOPLE: x, bottom, size
const VPLOTS = [[798, 62, 54], [644, 62, 54], [848, 62, 54], [620, 92, 42], [823, 92, 42], [594, 62, 54], [898, 62, 54], [873, 92, 42], [544, 62, 54], [774, 92, 42], [570, 92, 42], [948, 62, 54], [923, 92, 42], [972, 92, 42]];
const VGRAVES = [[392, 88], [412, 85], [433, 88], [402, 74], [424, 73]];

const vFig = (name, fall) => typeof fig === 'function' && fig(name, fall) || (fall ? icon(fall) : '');
const vPhase = (S, now) => { const h = now.getHours() + now.getMinutes() / 60; return S.ev && S.ev.i === 5 || h < 5.5 || h >= 21.5 ? 'night' : h < 8 ? 'dawn' : h < 18.5 ? 'day' : 'dusk'; };
// One sprite. pic is html, o: { v id, x, b, s, m motion, pad, d, t, z, f which way it is painted, cls, n for the rhythm }
const vPut = (pic, o) => `<b class="vw-s${o.m ? ' vw-' + o.m : ''}${o.cls ? ' ' + o.cls : ''}" ${o.v ? `data-v="${o.v}"` : ''} style="left:${o.x - o.s / 2}px;bottom:${(o.b - (o.pad || 5) * o.s / 176).toFixed(1)}px;width:${o.s}px;height:${o.s}px;z-index:${o.z || 300 - Math.round(o.b)}${o.d ? `;--d:${o.d}px` : ''}${o.t ? `;--t:${o.t}s` : ''};--w:-${(o.n || 0) * 3.7 % (o.t || 9)}s;--f:${o.f || 1};--p:${((o.pad || 5) / 1.76).toFixed(1)}%"><span><u>${pic}</u></span></b>`;

function vStars(moon, mx, my) { // plain dots. Where the moon should hang there are none
  let r = 9; const R = () => { r = r + 0x6D2B79F5 | 0; let t = Math.imul(r ^ r >>> 15, 1 | r); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }, o = [[], [], []], q = 23;
  const add = (x, y) => { if (moon || Math.abs(x - mx) > q || Math.abs(y - my) > q) o[Math.floor(R() * 3)].push([Math.round(x), Math.round(y)]); };
  for (let i = 0; i < 230; i++) add(R() * (VW + 120) - 60, 4 + R() * 128);
  if (!moon) for (let a = -58; a <= 58; a += 8) for (let c = -52; c <= 60; c += 8) if (R() < .95) add(mx + a + R() * 6 - 3, my + c + R() * 6 - 3);
  return o.map((l, i) => `<i class="vw-dots${i ? '' : ' vw-tw'}" style="box-shadow:${l.map(p => `${p[0]}px ${p[1]}px 0 ${i > 1 ? .5 : 0}px rgba(255,255,255,${[.95, .55, .8][i]})`).join()}"></i>`).join('');
}

// The land of the other places: always the whole of it, two strips, in its own weather. Same rows as in VIEW
function awayHTML(S) {
  const P = here(S), g = S.got, sc = SCENES, a = sc['land_' + S.place], b = sc['shore_' + S.place]; let near = '', sky = '';
  if (!a) return '';
  (P.VIEW || []).forEach(([id, x, y, s, m, , e = {}], n) => {
    if (!g[id]) return; [[x, y, s], ...e.more || []].forEach((p, k) => { const h = vPut(icon(id), { v: id, x: p[0], b: p[1], s: p[2], m, n: n + k * 2, d: e.d, t: e.t, z: e.z, f: e.left ? -1 : 1, cls: (e.wet ? 'vw-wet' : '') + (e.sky || e.flat || /fly|float|hop|flat|mist|tilt/.test(m) ? ' vw-noshade' : '') }); if (e.sky) sky += h; else near += h; });
  });
  P.PEOPLE.filter(p => STORIES[p.id]).forEach((p, i) => { const f = S.folk[p.id], q = (P.PLOTS || [])[i]; if (f && f.met && q) near += vPut(house(PEOPLE.indexOf(p), f.home), { v: '@' + p.id, x: q[0], b: q[1], s: q[2], pad: 8, cls: 'vw-house' }); });
  near += vPut(fig('shop'), { v: '*shop', x: P.SHOPAT ? P.SHOPAT[0] : VSHOP, b: P.SHOPAT ? P.SHOPAT[1] : 46, s: 112, pad: 16, cls: 'vw-shop' });
  if (S.end) near += vPut(fig('mudwalk'), { v: '*you', x: 60, b: 18, s: 46, m: 'walk', d: VW - 120, t: 150, z: 299, pad: 12, cls: 'vw-you' });
  const strip = (k, u) => `<div class="vw-strip vw-is-${k} vw-pic" style="width:720px;--pic:url(${u})"></div>`;
  return `<div class="view vw-at-${S.place}${S.end ? ' vw-out' : ''}">${S.end ? '' : '<div class="vw-frame"><i></i><i></i></div>'}<div class="vw-land" style="width:${VW}px"><div class="vw-l vw-sky">${sky}</div>${strip('land', a)}${strip('shore', b)}<div class="vw-l">${near}</div></div></div>`;
}

function viewHTML(S, now = new Date()) {
  if (!home(S)) return awayHTML(S);
  const g = S.got, sea = !!g.Sea, ph = vPhase(S, now), night = ph === 'night', h = now.getHours() + now.getMinutes() / 60, ev = S.ev ? S.ev.i : -1;
  const L = { sky: '', far: '', near: '' }, W = sea ? VW : VDRY;
  if (night) {
    const t = ((h - 21.5 + 24) % 24) / 8, mt = Math.min(1, Math.max(0, t)), mx = Math.round(650 + mt * 200), my = Math.round(62 - Math.sin(mt * Math.PI) * 18), big = ev === 13;
    L.sky += vStars(g.Moon, mx, my) + (g.Moon ? vPut(icon('Moon'), { v: 'Moon', x: mx, b: 240 - my - (big ? 38 : 22), s: big ? 76 : 44, z: 2 }) : `<b class="vw-s" data-v="*square" style="left:${mx - 23}px;top:${my - 23}px;width:46px;height:46px;z-index:2"><span></span></b>`);
  } else if (g.Sun) {
    const t = (h - 5.5) / 16;
    L.sky += vPut(icon('Sun'), { v: 'Sun', x: Math.round(150 + t * 1140), b: Math.round(96 + Math.sin(t * Math.PI) * 86), s: 46, z: 2, cls: g.Ragnarok ? 'vw-bite' : '' });
  }
  VIEW.forEach(([id, x, b, s, m, , e = {}], n) => {
    if (!g[id] || id === S.body || (e.sea || x > VDRY - 20) && !sea || e.at && (e.at === 'night') !== night) return;
    [[x, b, s], ...e.more || []].forEach((p, k) => {
      L[e.g || 'near'] += vPut(icon(id), { v: id, x: p[0], b: Math.max(p[1], 21), s: p[2], m, n: n + k * 2, pad: VPAD[id], d: e.d, t: e.t, z: e.z, f: VLEFT.includes(id) ? -1 : 1, cls: (e.wet ? 'vw-wet' : '') + (e.g || /fly|float|hop|flat|mist|tilt/.test(m) || /Bridge|Swamp|Owl|Monkey|Kite|Farm/.test(id) ? ' vw-noshade' : '') });
    });
  });
  PEOPLE.filter(p => STORIES[p.id] && p.at === 'home').forEach((p, i) => {
    const f = S.folk[p.id], q = VPLOTS[i]; if (!f || !f.met || !q) return;
    L.near += vPut(house(PEOPLE.indexOf(p), f.home) + (night && f.home !== 'burnt' ? '<em></em><em></em>' : ''), { v: '@' + p.id, x: q[0], b: q[1], s: q[2], pad: 13, cls: 'vw-house' });
  });
  if (along(S, 'Wireless')) L.far += vPut(icon('Mast'), { v: '*mast', x: 700, b: 112, s: 58, pad: 4, cls: 'vw-noshade' }); // what the other places have sent home
  if (night && ((S.at.night || {}).got || {}).Satellite) L.sky += `<b class="vw-s vw-over" data-v="*over"><span></span></b>`;
  GROWN.forEach((q, n) => { if (q.when(S)) L.near += vPut(grownPic(n), { v: '#' + q.id, x: q.land[0], b: q.land[1], s: q.land[2], pad: 4, cls: 'vw-noshade' }); });
  const gr = S.folk.birte && S.folk.birte.step || 0;
  if (gr) VGRAVES.slice(0, gr > 2 ? 5 : 4).forEach(q => L.near += vPut(vFig('grave', 'Stone'), { v: '*graves', x: q[0], b: q[1], s: 20, pad: 12 }));
  L.near += vPut(vFig('shop', 'Village'), { v: '*shop', x: VSHOP, b: 46, s: 112, pad: 16, cls: 'vw-shop' });
  if (S.end) { const c = vFig('chair'); if (c) L.near += vPut(c, { v: '*shop', x: 768, b: 42, s: 28, pad: 14 }); }
  if ([0, 2, 3, 15].includes(ev)) { const c = vFig('bunting'); if (c) [618, 822, 910].forEach(x => L.near += vPut(c, { x, b: 108, s: 74, z: 262, cls: 'vw-noshade' })); }
  if (S.body && BY[S.body]) L.near += vPut(icon(S.body), { v: '*body', x: 652, b: 46, s: 42, m: 'wave', pad: VPAD[S.body] });
  if (S.end) L.near += vPut(vFig('mudwalk', 'Mud'), { v: '*you', x: 60, b: 18, s: 46, m: 'walk', d: W - 120, t: 150, z: 299, pad: 12, cls: 'vw-you' });
  const sc = typeof SCENES !== 'undefined' && SCENES || {}, strip = (k, w) => `<div class="vw-strip vw-is-${k}${sc[k] ? ' vw-pic' : ''}" style="width:${w}px${sc[k] ? `;--pic:url(${sc[k]})` : ''}"></div>`;
  return `<div class="view vw-${ph}${S.end ? ' vw-out' : ''}${ev === 1 ? ' vw-cold' : ev === 10 ? ' vw-dry' : ''}">${S.end ? '' : '<div class="vw-frame"><i></i><i></i></div>'}<div class="vw-land" style="width:${W}px"><div class="vw-l vw-sky">${L.sky}</div><div class="vw-l vw-far">${L.far}</div>${strip('land', 720)}${strip('shore', W - 720)}<div class="vw-l">${L.near}</div></div></div>`;
}

function viewTap(target, S) {
  const el = target && target.closest && target.closest('.view [data-v]'); if (!el) return null;
  const v = el.dataset.v;
  if (v[0] === '@') return { person: v.slice(1) }; if (v[0] === '#') { const q = GROWN.find(q => q.id === v.slice(1)), k = 'up ' + q.id; if (S.seen[k]) return q.tap; S.seen[k] = 1; return q.news; }
  return {
    '*shop': S.end ? 'Your shop. Somebody has put a chair outside.' : 'Your shop. From out here it looks as if there is nobody in it.',
    '*mast': S.seen.word ? 'It is quiet up there. They have gone home.' : 'Somebody is talking up there. It is about the weather.', '*over': S.seen.queue === 3 ? 'It says that we are number three.' : 'It goes over us as well.',
    '*square': 'A square with no stars in it. About the size of a crate.', '*body': 'Nobody. He waves.', '*you': 'You. In boots.',
    '*graves': S.folk.birte && S.folk.birte.step > 5 ? 'Five. There was a hole for a sixth. She has filled it in and planted parsley.' : S.folk.birte && S.folk.birte.step > 2 ? 'Five. There is room for one more. She had it measured.' : 'Four. They all liked her cooking.',
    Sun: S.got.Ragnarok ? 'Somebody has taken a bite out of it.' : 'It goes down over there every evening. Nobody has gone to look.', Moon: 'You put that up there. It is a little crooked.'
  }[v] || VLINE[v] || (here(S).VIEW || []).filter(q => q[0] === v).map(q => q[5])[0] || null;
}

function viewStart(el) {
  const v = el && (el.matches('.view') ? el : el.querySelector('.view')); if (!v) return;
  v.scrollLeft = VSHOP - v.clientWidth / 2;
  if (window.IntersectionObserver) new IntersectionObserver(e => v.classList.toggle('vw-off', !e[e.length - 1].isIntersecting)).observe(v); // nothing moves while nobody is looking
}
