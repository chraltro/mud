// The view: a wide strip of land on the Village page. Whatever has been discovered stands in it.
// viewHTML(S, now) draws it, viewStart(el) after it is in the page, viewTap(target, S) on a click.
const VW = 1440, VSHOP = 720, VDRY = 992; // width in px, middle of the shop, where the land stops as long as there is no Sea
// Empty space under the painting inside an icon's 176 px cell, where it is more than a sliver
const VPAD = { Desert: 18, Mountain: 20, Volcano: 25, Rainbow: 33, Stone: 14, Bridge: 44, Swamp: 7, Farm: 12, Forest: 15, Sheep: 11, Pig: 22, Cow: 7, Snail: 26, Hedgehog: 19, Crab: 14, Whale: 9, Shark: 25, Fish: 29, Treasure: 5, Harbour: 8, Island: 8, City: 6, Garden: 14, Butterfly: 23, Beehive: 13, Band: 22, Family: 20, Troll: 13, Golem: 10, Frog: 10, Mud: 18, Train: 19, Fog: 36, Kraken: 12, Grass: 18, Dinosaur: 8 };
const VLEFT = 'Cow Horse Pig Sheep Chicken Duck Wolf Fox Snail Hedgehog Dinosaur Shark Whale Fish Unicorn Train Goat Comet'.split(' '); // painted looking left
/* id, x of the middle, bottom, size, motion, what a tap says, extras.
   Lower means nearer. Extras: d how far it walks, t seconds, g layer (sky, far), at night|day, sea needs the sea, wet stands in water, z, more places [x, bottom, size] */
const VIEW = [
  ['Cloud', 330, 178, 62, 'drift', 'That cloud\'s right over the washing again.', { g: 'sky', more: [[790, 188, 48], [1090, 172, 70]] }],
  ['Rain', 480, 170, 48, 'drift', 'It only ever rains in that one spot.', { g: 'sky' }],
  ['Storm', 1370, 166, 62, 'drift', 'There\'s a storm going on over there. We\'ll only get the edge of it, if we\'re lucky.', { g: 'sky' }],
  ['Rainbow', 610, 128, 138, '', 'The farmer\'s charging people to look, just because one end of it\'s in that field of his!', { g: 'sky', at: 'day' }],
  ['Northern lights', 560, 120, 230, 'glow', 'They\'ve been going green and pink since a little after dark.', { g: 'sky', at: 'night' }],
  ['Star', 930, 190, 22, 'glow', 'It keeps blinking at you, that one.', { g: 'sky', at: 'night' }],
  ['Comet', 1180, 184, 50, '', 'Look at the speed of that! I hope it\'s got somewhere to be.', { g: 'sky', at: 'night' }],
  ['Astronaut', 1010, 188, 30, 'float', 'He\'s drifted a bit since I last looked. Shouldn\'t there be somebody holding on to him?', { g: 'sky' }],
  ['Rocket', 868, 176, 40, 'float', 'Is that thing ever going to leave?', { g: 'sky' }],
  ['Kite', 1064, 150, 38, 'sway', 'I can\'t see who\'s holding the string of that kite, can you?', { at: 'day' }],
  ['Bird', 520, 172, 24, 'fly', 'That\'s the same bird again.', { d: 420, t: 34, z: 290 }],
  ['Bat', 330, 160, 26, 'fly', 'It finds its way around by shouting at things and listening.', { d: 130, t: 13, z: 290, at: 'night' }],
  ['Dragon', 190, 166, 50, 'fly', 'It does a couple of rounds up there and then goes home to lie on its gold.', { d: 170, t: 26, z: 290 }],
  ['Phoenix', 118, 186, 38, 'float', 'Don\'t worry if it goes out! You just have to give it a minute.', { g: 'sky' }],
  ['Flying carpet', 40, 158, 40, 'fly', 'It does the route even on a day like this, without a single soul on it.', { d: 200, t: 30, z: 290 }],

  ['Desert', 66, 80, 150, '', 'There\'s sand in my shoes again. I only went as far as the farm.', { g: 'far' }],
  ['Volcano', 150, 88, 104, '', 'It\'s been smoking a bit more than usual lately.', { g: 'far' }],
  ['Mountain', 252, 84, 164, '', 'That mountain wasn\'t there when I was small, whatever they tell you.', { g: 'far' }],
  ['Haunted house', 382, 110, 62, '', 'There\'s a light on in there again. It\'s in the room they never put a door on.', { g: 'far' }],
  ['Castle', 560, 114, 72, '', 'Who carries the food up to them? I\'ve never seen so much as a path.', { g: 'far' }],
  ['City', 888, 112, 70, '', 'You can hear the city from as far away as this if the wind\'s in the right direction.', { g: 'far' }],
  ['Tornado', 1012, 104, 62, 'sway', 'How many times does it need to go through that same field?', { g: 'far' }],

  ['Cactus', 24, 62, 44, '', 'You can put your hands down now, we\'re not going to rob you!', { more: [[108, 88, 26]] }],
  ['Ruin', 68, 82, 42, '', 'Most of that\'s in people\'s garden walls now.'],
  ['Mummy', 44, 42, 36, 'walk', 'Good for him! He can\'t have had much fresh air in there.', { d: 50, t: 40 }],
  ['Snake', 30, 20, 28, 'sway', 'It\'s asleep in the sun, I think. I\'m not going over to look.'],
  ['Dinosaur', 112, 44, 54, 'walk', 'It can\'t scratch its own back with those arms. I\'ve seen it use the barn.', { d: 34, t: 22 }],
  ['Geyser', 168, 88, 38, '', 'That\'ll be lunch, then. We all go by that thing here.'],
  ['Stone', 146, 22, 26, '', 'That stone\'s been lying there since before there was a road.'],
  ['Snowman', 138, 92, 26, '', 'He was over by the fence when I looked last night. He only seems to move when it\'s dark.'],
  ['Golem', 190, 64, 40, 'walk', 'He was told to wait there, I don\'t know how long ago.', { d: 30, t: 46 }],
  ['Bear', 200, 20, 38, 'sway', 'He\'s sitting down, thank goodness! I\'ve seen him when he isn\'t.'],
  ['Forest', 268, 88, 68, '', 'It\'s easy enough to get in there, but you try getting out again!', { more: [[318, 95, 56]] }],
  ['Tree', 320, 58, 78, '', 'There are names carved in it. I wonder what he did, the one they\'ve crossed out.', { more: [[246, 66, 44]] }],
  ['Monkey', 288, 88, 30, 'sway', 'It pulls the branch down and lets go. It pulls the branch down and lets go.', { z: 246 }],
  ['Owl', 334, 92, 22, '', 'It can turn its head the whole way round. I wish it wouldn\'t.', { z: 246 }],
  ['Unicorn', 418, 100, 30, 'walk', 'You only ever see it when you haven\'t got a pencil on you.', { d: 24, t: 30 }],
  ['Wolf', 270, 52, 34, '', 'He hasn\'t taken his eyes off those sheep.'],
  ['Witch', 234, 36, 36, 'walk', 'She nodded at you just now. I hope you haven\'t promised her anything.', { d: 26, t: 28 }],
  ['Mushroom', 300, 50, 18, '', 'I wouldn\'t eat that one, but Birte says they\'re perfectly fine.', { more: [[346, 54, 14]] }],
  ['Swamp', 286, 17, 50, '', 'Did you hear that? I\'m sure it said good evening.'],
  ['Frog', 318, 18, 20, 'hop', 'It got nearly all the way over the ditch that time.'],
  ['Fog', 276, 30, 92, 'mist', 'I can\'t see a thing in that! I just hope it\'s only more fog in there.', { z: 270 }],
  ['Hedgehog', 230, 17, 20, 'walk', 'It\'s only halfway across the road.', { d: 24, t: 60 }],
  ['Ghost', 392, 82, 22, 'float', 'It goes down to where the gate used to be and back again, all night long.', { at: 'night' }],
  ['Bridge', 360, 34, 62, '', 'Don\'t tell Gudrun, but I usually go over the bridge.'],
  ['Troll', 398, 18, 38, 'sway', 'He lives underneath the bridge. You get used to the noise, he says.'],

  ['Farm', 470, 74, 86, '', 'They\'re all up before it\'s light over there. I\'ve heard them.'],
  ['Wheat', 434, 68, 24, 'sway', 'It looks lovely when the wind goes through it like that.', { more: [[452, 66, 24], [470, 68, 24], [488, 66, 24], [506, 68, 24]] }],
  ['Scarecrow', 412, 62, 36, '', 'He\'s been offered work in the next field, for better straw.'],
  ['Farmer', 512, 62, 34, '', 'I asked him if it\'ll rain. He had a look and said it might.'],
  ['Cow', 446, 42, 40, 'walk', 'She\'s still chewing the same mouthful.', { d: 34, t: 36 }],
  ['Sheep', 500, 18, 30, 'walk', 'It\'s following another sheep, only I can\'t see any other sheep.', { d: 26, t: 24 }],
  ['Pig', 430, 19, 28, '', 'She\'s got half her head in the ground. There must be something good down there.'],
  ['Chicken', 456, 17, 24, 'walk', 'She got across the road in one piece. I didn\'t like to ask her why.', { d: 22, t: 12 }],
  ['Goat', 516, 40, 32, '', 'That\'s my fence it\'s eating! I\'d only just painted it.'],
  ['Horse', 524, 96, 32, '', 'It\'s asleep, even if it\'s standing up.'],
  ['Beehive', 388, 58, 22, '', 'You can put your ear to it if you like, it just sounds busy in there.'],
  ['Bee', 376, 78, 14, 'fly', 'Let it get on with its work, it hasn\'t got time for you!', { d: 40, t: 7, z: 262 }],
  ['Fox', 398, 40, 30, 'walk', 'That\'s the third time it\'s been past the hens.', { d: 30, t: 18 }],
  ['Alien', 996, 18, 28, 'sway', 'After a week here it still says hello to the letterbox before it does to anyone else.'],
  ['Garden', 558, 44, 36, '', 'There\'s something coming up in there that we never planted.'],
  ['Flower', 640, 36, 18, 'sway', 'Would you look at that, it came up all by itself!', { more: [[752, 40, 15], [534, 82, 14]] }],
  ['Butterfly', 556, 58, 18, 'fly', 'It flew all the way across the valley, sat down for a second and went back.', { d: 60, t: 15, z: 262 }],

  ['Train', 420, 97, 34, 'walk', 'It doesn\'t stop here, I\'ve stood down by the line and waved a bag at it.', { d: 560, t: 44 }],
  ['Statue', 594, 20, 42, '', 'Wasn\'t that facing the other way before?'],
  ['Well', 788, 28, 42, '', 'I said hello down there once. Whatever\'s in there had said it before I\'d finished.'],
  ['Mud', 722, 22, 34, 'flat', 'That\'s a funny shape for a puddle, it looks just like a person lying on their back!'],
  ['Cat', 692, 40, 22, '', 'It\'s sitting right where you were going to walk.'],
  ['Goose', 630, 17, 32, 'walk', 'Walk normally. Don\'t look it in the eye, and don\'t run.', { d: 136, t: 21 }],
  ['Dog', 736, 20, 28, 'walk', 'You\'ve only been gone an hour and look at him!', { d: 38, t: 9 }],
  ['Person', 598, 46, 34, 'walk', 'He\'s only out for some air, he says, but he couldn\'t tell me where he\'s from.', { d: 36, t: 30 }],
  ['Toddler', 824, 17, 24, '', 'Who\'s supposed to be looking after that one?'],
  ['Grandmother', 832, 40, 34, '', 'She\'s seen you now. You\'ll be staying for dinner.'],
  ['King', 862, 24, 38, 'walk', 'He\'s out inspecting the village. That\'s the second time he\'s done the pump.', { d: 30, t: 33 }],
  ['Family', 926, 20, 44, '', 'They\'re all out for a walk together. You can see from here which one didn\'t want to come.'],
  ['Thief', 740, 50, 32, 'walk', 'He says he\'s out for a run and the sack\'s only there to make it harder.', { d: 130, t: 13 }],
  ['Robot', 900, 46, 32, 'walk', 'It says good morning to every door and waits for an answer.', { d: 44, t: 38 }],
  ['Band', 978, 40, 48, '', 'They\'ve been sent outside to practise. You can shut the window if you like.'],
  ['Snail', 546, 17, 18, 'walk', 'It set off from your shop this morning and it\'s already got as far as that.', { d: 24, t: 120 }],
  ['Vampire', 760, 36, 34, '', 'He stood by the pump until it was dark before he asked me when you close.', { at: 'night' }],

  ['Viking', 1024, 52, 36, 'walk', 'He came back for the view this time, he says, and he\'s brought sandwiches and everything.', { d: 34, t: 31 }],
  ['Umbrella', 1084, 58, 38, '', 'People were sitting under that umbrella before I was born.'],
  ['Crab', 1064, 22, 24, 'walk', 'It\'s off to the left again, I\'ve never once seen it go right.', { d: 60, t: 17 }],
  ['Treasure', 1030, 22, 28, '', 'You can see half of it sticking up! They must\'ve been in a hurry.'],
  ['Lighthouse', 1144, 84, 84, '', 'It\'s good company when you can\'t sleep, that light going round.'],
  ['Penguin', 1150, 50, 28, 'sway', 'It stands there with its back to us, looking out to sea.'],
  ['Bottle', 1156, 22, 20, 'tilt', 'All it says on the note in there is wrong beach.'],
  ['Harbour', 1214, 64, 72, '', 'Don\'t undo any ropes down there. I did once and it was the wrong one.', { sea: 1, wet: 1 }],
  ['Island', 1296, 92, 58, '', 'There\'s a towel on the beach out there already. Whose is that, then?', { sea: 1, wet: 1 }],
  ['Ship', 1374, 82, 58, 'bob', 'There\'s a man at the top of the mast who\'s brought a book up with him.', { sea: 1, wet: 1 }],
  ['Whale', 1312, 60, 42, 'bob', 'It stays under so long that I\'ve usually gone home by the time it comes up.', { sea: 1, wet: 1 }],
  ['Kraken', 1394, 38, 58, 'bob', 'That\'s only some of its arms you can see.', { sea: 1, wet: 1 }],
  ['Boat', 1264, 40, 40, 'bob', 'Listen to it knocking against the quay.', { sea: 1, wet: 1 }],
  ['Fish', 1348, 44, 20, 'hop', 'There, did you see it jump?', { sea: 1 }],
  ['Mermaid', 1226, 20, 40, 'bob', 'Put your fingers in your ears if she sings. We lost a captain that way.', { sea: 1, wet: 1 }],
  ['Duck', 1278, 20, 24, 'bob', 'It\'s been over to the other side and back again, in this weather.', { sea: 1, wet: 1 }],
  ['Shark', 1318, 22, 36, 'swim', 'Round and round. It makes you dizzy to watch.', { sea: 1, wet: 1, d: 40, t: 19 }],
  ['Pirate', 1376, 18, 28, 'bob', 'The others sailed off without him. He says he\'d been meaning to stay ashore anyway.', { sea: 1, wet: 1 }]
];
/* What the village has built because of you, icons/grown.webp?v=6864d5b8 in this order. when it is there, what the first tap says, what the next ones say.
   hill: middle, foot and size on the hills behind the customers, in the painting's own 2400 by 800. land: x, bottom, size on the Village page, where there is more in the way */
const GROWN = [
  { id: 'workshop', when: S => S.got['Printing press'], news: 'Solveig\'s built a workshop up on the hill, the one with the chimney. She goes there when she wants to think.', tap: 'There\'s always a light on up there. She says she\'s nearly done.', hill: [501, 494, 197], land: [112, 70, 58] },
  { id: 'mill', when: S => S.got.Flour && S.got.Wind, news: 'There\'s a mill on the hill that wasn\'t there yesterday! Anton\'s already been up to complain about the flour.', tap: 'It goes round whenever there\'s any wind. They still haven\'t found out how you stop it.', hill: [903, 493, 153], land: [226, 78, 48] },
  { id: 'derrick', when: S => S.got['Spade with a twist'], news: 'The goat\'s had to move because they\'ve put a tower up over the hole you dug.', tap: 'The hole\'s deeper than the church is high, if you can believe that!', hill: [1834, 497, 164], land: [528, 80, 50] },
  { id: 'museum', when: S => S.got.Museum, news: 'The museum\'s open! You\'ll have to squeeze past the mayor to get in, he\'s standing in the doorway.', tap: 'Every single thing in there\'s got a label on it! I wish I was ever that sure.', hill: [1500, 500, 154], land: [1000, 84, 58] },
  { id: 'houses', when: S => S.sales >= 150, news: 'There are new houses at the end of the road. I\'ve asked about and it wasn\'t anyone here who built them.', tap: 'I wouldn\'t lean on either of them until the paint\'s dry.', land: [330, 74, 62] },
  { id: 'rail', when: S => S.got.Train, news: 'We\'ve got a railway in the village now. It goes as far as the money did.', tap: 'It goes from here to just over there, but you do get to sit down all the way.', land: [420, 92, 56] }
];
const grownPic = n => cell('icons/grown.webp?v=6864d5b8', n);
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

// The land of the other places: always the whole of it, two strips, in its own weather. Same rows as in VIEW, and three extras of their own:
// pad and left are what VPAD and VLEFT say in the village, off is what a tap says for as long as the machine is asleep. Until then it stands still and is grey
function awayHTML(S) {
  const P = here(S), g = S.got, sc = SCENES, a = sc['land_' + S.place], b = sc['shore_' + S.place]; const L = { sky: '', far: '', near: '' };
  if (!a) return '';
  (P.VIEW || []).forEach(([id, x, y, s, m, , e = {}], n) => {
    if (!g[id]) return; const off = asleep(S, id); if (off) m = '';
    [[x, y, s], ...e.more || []].forEach((p, k) => { L[e.g || 'near'] += vPut(icon(id), { v: id, x: p[0], b: p[1], s: p[2], m, n: n + k * 2, pad: e.pad, d: e.d, t: e.t, z: e.z, f: e.left ? -1 : 1, cls: (e.wet ? 'vw-wet' : '') + (off ? ' vw-dead' : '') + (e.g || e.flat || /fly|float|hop|flat|mist|tilt/.test(m) ? ' vw-noshade' : '') }); });
  });
  P.PEOPLE.filter(p => STORIES[p.id]).forEach((p, i) => { const f = S.folk[p.id], q = (P.PLOTS || [])[i]; if (f && f.met && q) L.near += vPut(house(PEOPLE.indexOf(p), f.home), { v: '@' + p.id, x: q[0], b: q[1], s: q[2], pad: 8, cls: 'vw-house' }); });
  L.near += vPut(fig('shop'), { v: '*shop', x: P.SHOPAT ? P.SHOPAT[0] : VSHOP, b: P.SHOPAT ? P.SHOPAT[1] : 46, s: 112, pad: 16, cls: 'vw-shop' });
  if (S.end) L.near += vPut(fig('mudwalk'), { v: '*you', x: 60, b: 18, s: 46, m: 'walk', d: VW - 120, t: 150, z: 299, pad: 12, cls: 'vw-you' });
  const strip = (k, u) => `<div class="vw-strip vw-is-${k} vw-pic" style="width:720px;--pic:url(${u})"></div>`;
  return `<div class="view vw-at-${S.place}${S.end ? ' vw-out' : ''}">${S.end ? '' : '<div class="vw-frame"><i></i><i></i></div>'}<div class="vw-land" style="width:${VW}px"><div class="vw-l vw-sky">${L.sky}</div><div class="vw-l vw-far">${L.far}</div>${strip('land', a)}${strip('shore', b)}<div class="vw-l">${L.near}</div></div></div>`;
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
    L.near += vPut(house(PEOPLE.indexOf(p), f.home), { v: '@' + p.id, x: q[0], b: q[1], s: q[2], pad: 13, cls: 'vw-house' });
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
    '*shop': S.end ? 'That\'s your shop, with a chair outside it now.' : 'That\'s your shop over there. You\'d think there was nobody in it, seen from out here.',
    '*mast': S.seen.word ? 'It\'s gone quiet up there. They must all have gone home by now.' : 'There are voices up there talking about the weather.', '*over': S.seen.queue === 3 ? 'It says that we\'re number three now.' : 'Look, it goes over us as well!',
    '*square': 'There\'s a square up there without any stars in it, about as big as a crate.', '*body': 'That\'s Nobody waving at you.', '*you': 'That\'s you, out walking in your own boots.',
    '*graves': S.folk.birte && S.folk.birte.step > 5 ? 'There are five, and parsley where she\'d had the hole dug for a sixth before she filled it in.' : S.folk.birte && S.folk.birte.step > 2 ? 'She\'s had the ground measured, and there\'s room for one more beside the five that are there.' : 'That\'s four husbands she\'s got lying there. They all said they liked her cooking.',
    Sun: S.got.Ragnarok ? 'I don\'t want to meet whatever took a bite out of that.' : 'I must go over one day and have a look at the place where it goes down every evening.', Moon: 'You put that up there yourself, you know. It\'s a little crooked.'
  }[v] || VLINE[v] || (here(S).VIEW || []).filter(q => q[0] === v).map(q => asleep(S, v) && (q[6] || {}).off || q[5])[0] || null;
}

function viewStart(el) {
  const v = el && (el.matches('.view') ? el : el.querySelector('.view')); if (!v) return;
  v.scrollLeft = VSHOP - v.clientWidth / 2;
  if (window.IntersectionObserver) setTimeout(() => v.isConnected && new IntersectionObserver(e => v.classList.toggle('vw-off', !e[e.length - 1].isIntersecting)).observe(v), 700); // nothing moves while nobody is looking. Not while the page is still on its way up: stopping and starting it all took two frames
}
