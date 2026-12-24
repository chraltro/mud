// Stand-in art until the painted sheets exist: one shape per family, two colours per thing, and heads for the villagers.
const eye = (x, y, r = 3.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#14284f"/><circle cx="${x - 1}" cy="${y - 1.2}" r="1" fill="#fff"/>`;
const SH = {
  earth: ['M9 45c0-9 7-11 9-19 2-9 9-14 17-12 6 1 8 6 13 9 7 4 9 12 8 20-1 9-9 11-24 11S9 54 9 45z', '<path d="M22 54c12-1 25-5 34-15 0 10-3 15-24 15z" fill="var(--b)"/><path d="M20 27c2-5 6-8 11-8" />'],
  water: ['M32 6c7 11 19 20 19 33a19 19 0 0 1-38 0C13 26 25 17 32 6z', '<path d="M51 38a19 19 0 0 1-33 14c14 4 27-3 30-22 2 3 3 5 3 8z" fill="var(--b)"/><path d="M20 40c0-6 3-10 6-14"/>'],
  fire: ['M34 5c2 10 18 17 18 34a20 20 0 0 1-40 1c0-9 5-13 7-20 4 3 5 6 6 9 5-6 9-13 9-24z', '<path d="M33 30c1 7 9 10 9 18a10 10 0 0 1-20 0c0-6 4-7 5-11 2 1 3 3 3 4 2-3 3-7 3-11z" fill="var(--b)"/><path d="M17 41c0-5 2-8 4-11"/>'],
  air: ['M16 50a12 12 0 0 1-2-24 15 15 0 0 1 28-6 13 13 0 0 1 9 23c-1 5-5 7-10 7z', '<path d="M16 50c14 1 28-4 38-17 1 9-5 17-13 17z" fill="var(--b)"/><path d="M19 29c1-5 5-9 10-9"/>'],
  sky: ['M32 5l7 11 12-4-2 13 11 7-11 7 2 13-12-4-7 11-7-11-12 4 2-13-11-7 11-7-2-13 12 4z', '<circle cx="32" cy="32" r="13" fill="var(--b)"/><path d="M24 30c1-4 4-6 7-6"/>'],
  plant: ['M32 58c-15-7-22-20-19-36C23 21 30 25 32 33c2-9 9-15 20-15 1 19-7 32-20 40z', '<path d="M32 58c-1-9 4-24 20-40 1 19-7 32-20 40z" fill="var(--b)"/><path d="M18 27c4 1 7 3 9 6"/>'],
  beast: ['M12 20l3-11 11 6c4-1 8-1 12 0l11-6 3 11c3 4 4 9 4 14 0 13-10 22-24 22S8 47 8 34c0-5 1-10 4-14z', '<path d="M56 34c0 13-10 22-24 22-5 0-10-1-14-4 17 1 31-7 35-28 2 3 3 6 3 10z" fill="var(--b)"/><path d="M15 29c1-3 3-6 6-7"/>' + eye(24, 34) + eye(40, 34) + '<path d="M29 42h6l-3 4z" fill="#14284f" stroke="none"/>'],
  folk: ['M10 58c0-12 7-18 14-20a14 14 0 1 1 16 0c7 2 14 8 14 20z', '<path d="M10 58c0-12 7-18 14-20 5 4 11 4 16 0 7 2 14 8 14 20z" fill="var(--b)"/><path d="M22 23c1-4 4-6 7-7"/>' + eye(27, 27, 2.6) + eye(37, 27, 2.6)],
  food: ['M8 31h48c0 14-8 24-24 24S8 45 8 31z', '<path d="M56 31c0 14-8 24-24 24-4 0-8-1-11-2 15 0 25-8 27-22z" fill="rgba(20,40,79,.22)"/><path d="M12 31c1-12 9-19 20-19s19 7 20 19z" fill="var(--b)"/><path d="M19 25c2-5 6-7 10-7"/>'],
  craft: ['M10 20l22-11 22 11v24L32 55 10 44z', '<path d="M32 31l22-11v24L32 55z" fill="var(--b)"/><path d="M10 20l22 11 22-11M32 31v24" stroke="#14284f" stroke-width="2.5"/><path d="M15 27v8"/>'],
  metal: ['M17 17h30l9 27-6 8H14l-6-8z', '<path d="M8 44h48l-6 8H14z" fill="var(--b)"/><path d="M8 44h48" stroke="#14284f" stroke-width="2.5"/><path d="M22 23l-4 13"/>'],
  spirit: ['M11 56V29a21 21 0 0 1 42 0v27l-7-6-7 6-7-6-7 6-7-6z', '<path d="M53 29v27l-7-6-7 6c6-12 9-26 5-43 5 4 9 9 9 16z" fill="var(--b)"/><path d="M18 29c0-5 3-9 7-11"/>' + eye(25, 31, 3.8) + eye(39, 31, 3.8)]
};
const like = f => FAM[f] && FAM[f][2] || f; // families of the other places borrow a shape
const shape = (f, a, b, off, fam = like(f)) => `<svg viewBox="0 0 64 64" aria-hidden="true" style="--a:${a};--b:${b}"><path d="${SH[fam][0]}" fill="var(--a)"/>${off ? '' : `<g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3.5" stroke-linecap="round">${SH[fam][1].replace(/(fill="[^"]+")(?=\/>)/g, '$1 stroke="none"')}</g>`}<path d="${SH[fam][0]}" fill="none" stroke="#14284f" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
const FCOL = { earth: ['#8a5a34', '#5f3a1f'], water: ['#3f9fe0', '#1f6fb5'], fire: ['#f4772a', '#ffc93c'], air: ['#cfe6f2', '#8fb9d1'], sky: ['#ffc928', '#f28c1a'], plant: ['#62b34a', '#3a7f2e'], beast: ['#c98a4a', '#9a6331'], folk: ['#e9b48f', '#3b6fb0'], food: ['#f6ead6', '#d98f3e'], craft: ['#d8463a', '#a42f25'], metal: ['#c3ced8', '#8b98a5'], spirit: ['#b78fe0', '#8a63b8'], lost: ['#cfd8e0', '#8b98a5'], old: ['#c3ced8', '#5c6773'] };
SH.lost = SH.spirit;
// Painted sheets and scenes. Set a name to its file once it exists; until then something already painted stands in.
const SCENES = { shutter: 'scenes/shutter.webp?v=c1c0143e', land: 'scenes/land.webp?v=246b9c7c', shore: 'scenes/shore.webp?v=f1209fc6', cellar: 'scenes/cellar.webp?v=0bf3632c', finale: 'scenes/finale.webp?v=843fd569', bench: 'scenes/bench.webp?v=e4eb34ad', ground: 'scenes/ground.webp?v=36e77e73', ruins: 'scenes/ruins.webp?v=c18b1d68',
  land_city: 'scenes/land_city.webp?v=25aed1ca', shore_city: 'scenes/shore_city.webp?v=f77c5b04', door_city: 'scenes/door_city.webp?v=3592301f', cellar_city: 'scenes/cellar_city.webp?v=fb8011c0', kin_city: 'scenes/kin_city.webp?v=a67970a7',
  chart: 'scenes/chart.webp?v=80679cbd', laid: 'scenes/laid.webp?v=6ff10740', lamps: 'scenes/lamps.webp?v=58173c19', fleet: 'scenes/fleet.webp?v=1921dc48', kin_sea: 'scenes/kin_sea.webp?v=1e4f7ff4',
  door_night: 'scenes/door_night.webp?v=d1e4b635', cellar_night: 'scenes/cellar_night.webp?v=915cb90f', street_night: 'scenes/street_night.webp?v=4cb9cdbb', window_night: 'scenes/window_night.webp?v=96446eb7',
  tow: 'scenes/tow.webp?v=dc2e5eb7', land_sea: 'scenes/land_sea.webp?v=6983802d', shore_sea: 'scenes/shore_sea.webp?v=4ae57a10', door_sea: 'scenes/door_sea.webp?v=1c3bfea0', cellar_sea: 'scenes/cellar_sea.webp?v=1f5f3e62',
  lit: 'scenes/lit.webp?v=262feaa6', earrings: 'scenes/earrings.webp?v=a3009695', box: 'scenes/box.webp?v=55a0634b', poster: 'scenes/poster.webp?v=b843bed5', meeting: 'scenes/meeting.webp?v=4d634524' }, FIGSHEET = 'icons/figures.webp?v=e956a943', FACESHEET = 'icons/faces.webp?v=1167950d';
const FIGS = ['mud', 'mudwave', 'mudwalk', 'mudback', 'sundry', 'sundrylamp', 'sundrysit', 'nisse', 'hood0', 'hood', 'hoodhappy', 'cloak', 'hatch', 'hatchopen', 'parcel', 'parceltied', 'boots', 'rope', 'lamp', 'lampout', 'eyes0', 'eyes1', 'eyes2', 'eyes3', 'shop', 'grave', 'bunting', 'chair', 'postcard', 'note', 'string', 'hole'];
const FACESOF = { home: FACESHEET, city: 'icons/faces-city.webp?v=591040df', sea: 'icons/faces-sea.webp?v=a28f4b09', night: 'icons/faces-night.webp?v=6b1628d9' }; // one sheet of faces for each place, 16 calm and the same 16 cross, in the order of its PEOPLE
const BOATSHEET = 'icons/boats.webp?v=c558c35a'; // the boats on the paper at sea, seen from above, and the dial: the first row of an ordinary sheet
const FIGSHEET2 = 'icons/figures2.webp?v=f0768d34', FIGS2 = ['money-city', 'money-sea', 'money-night', 'soot', 'sootsmile', 'salt', 'saltsmile', 'dust', 'dustsmile', 'across-city', 'across-city-open', 'across-sea', 'across-sea-open', 'across-night', 'across-night-open', 'blackhand', 'alone-city', 'alone-sea', 'alone-sea-out', 'alone-sea-ready', 'alone-night', 'trunk', 'hatch-city', 'hatchopen-city', 'hatch-sea', 'hatchopen-sea', 'hatch-night', 'hatchopen-night', 'house-city', 'house-sea', 'house-night', 'towrope'];
const fig2 = n => FIGSHEET2 && FIGS2.includes(n) ? cell(FIGSHEET2, FIGS2.indexOf(n)) : '';
const FACES = ['gudrun', 'anton', 'ida', 'magnus', 'birte', 'agnes', 'viggo', 'old', 'holm', 'solveig', 'ragnar', 'lund', 'jonas', 'kaja', 'captain', 'stranger'];
const cell = (url, c) => `<i class="ic" data-u="${url}" data-c="${c}" style="background-image:url(${url});background-position:${c % 8 / 7 * 100}% ${(c >> 3) / 3 * 100}%"></i>`;
const fig = (name, instead) => FIGSHEET ? cell(FIGSHEET, FIGS.indexOf(name)) : instead ? icon(instead) : '';
const LOOK = { nob: 0, body: null, end: 0 }; // how the stranger is drawn; kept up to date by the screen
// The one on the cord, by the names of its cells in HELP.CELL. Until its own sheet is painted something that is painted already stands in for it
const STANDIN = { on: 'Glass pear', off: 'Glass pear', city: 'Glass pear', rsi: 'Glass pear', stone: 'Hollow stone', stones: 'Hollow stone', drill: 'Spade with a twist', thumb: 'Mud' };
const bulb = n => SHEETOF.last ? cell(SHEETOF.last, HELP.CELL[n]) : STANDIN[n] ? `<span class="bulb ${n}">${icon(STANDIN[n]).repeat(n === 'rsi' ? 3 : 1)}</span>` : '';
const PIC = {}; // pictures loaded by hand on the Settings page, by number; they win over the built-in sheets
const PAINTED = Object.fromEntries(['icons/sheet1.webp?v=22eeff2f', 'icons/sheet2.webp?v=d5603441', 'icons/sheet3.webp?v=b6c783ea', 'icons/sheet4.webp?v=7a62cf2a', 'icons/sheet5.webp?v=c6fa2f8b', 'icons/sheet6.webp?v=8cf5b908', 'icons/sheet7.webp?v=8c931c56', 'icons/sheet8.webp?v=83cf756c', 'icons/sheet9.webp?v=9b701b42', 'icons/sheet10.webp?v=efcd40fe', 'icons/sheet11.webp?v=762ded9f', 'icons/sheet12.webp?v=440a1128', 'icons/sheet13.webp?v=dd25cdd6', 'icons/sheet14.webp?v=3f441238', 'icons/sheet15.webp?v=de7f5614', 'icons/sheet16.webp?v=79b21dc8', 'icons/sheet17.webp?v=394c64af', 'icons/sheet18.webp?v=38042f86', 'icons/sheet19.webp?v=a6b394e8', 'icons/sheet20.webp?v=317bca8c'].map(u => [u.match(/\d+/)[0], u])), painted = n => !!PAINTED[n + 1], atlas = n => PAINTED[n + 1]; // 8 by 4 icons each, in the order of the list in data.js. The marks behind the names come from tools/stamp.js
const icon = id => {
  const t = BY[id]; if (t.own === 'last') return bulb(t.c ? 'rsi' : 'on'); if (t.own) return SHEETOF[t.own] ? cell(SHEETOF[t.own], t.c) : shape(t.fam, t.a, t.b); if (PIC[t.i]) return `<img src="${PIC[t.i]}" alt="" draggable="false">`;
  const s = t.i >> 5, c = t.i % 32; if (!painted(s)) return shape(t.fam, t.a, t.b);
  return cell(atlas(s), c);
};
// A family is shown by the first thing you found in it, so its button never gives anything away.
let repOf = () => null;
const famIcon = f => { const r = repOf(f); return r ? icon(r) : shape(f, ...FCOL[like(f)]); };

function head(pid, mood = 0) { // mood: 1 pleased, 0 waiting, -1 cross
  if (pid === 'nisse') return fig('nisse', 'Snowman');
  if (pid === 'stranger' && LOOK.body) return icon(LOOK.body);
  if (pid === 'stranger' && LOOK.nob && FIGSHEET) return fig(mood > 0 ? 'hoodhappy' : 'hood');
  if (FACESHEET && pid === 'stranger' && LOOK.nob) return `<span class="void">${cell(FACESHEET, 15)}</span>`; // nobody in there
  const q = PEOPLE.find(q => q.id === pid), at = q.at === '*' ? 'home' : q.at; if (FACESOF[at]) return cell(FACESOF[at], (at === 'home' ? FACES : PLACE[at].PEOPLE.map(x => x.id)).indexOf(pid) + (mood < 0 ? 16 : 0));
  const p = pid === 'stranger' && LOOK.nob ? { ...q, skin: '#0c1430' } : q, h = p.hair, O = 'stroke="#14284f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const back = {
    bun: `<circle cx="50" cy="12" r="10" fill="${h}" ${O}/>`, plaits: `<path d="M22 46c-10 6-8 20-4 28M78 46c10 6 8 20 4 28" fill="none" stroke="#14284f" stroke-width="13" stroke-linecap="round"/><path d="M22 46c-10 6-8 20-4 28M78 46c10 6 8 20 4 28" fill="none" stroke="${h}" stroke-width="8" stroke-linecap="round"/>`,
    doctor: '', smith: `<path d="M24 40c-4 14-4 22-1 30h54c3-8 3-16-1-30z" fill="${h}" ${O}/>`, viking: '', fringe: '', hood: `<path d="M14 104c-2-24 0-44 6-62C25 22 36 8 50 6c14 2 25 16 30 36 6 18 8 38 6 62z" fill="${h}" ${O}/>`,
    curls: `<g fill="${h}" ${O}><circle cx="24" cy="44" r="11"/><circle cx="76" cy="44" r="11"/><circle cx="25" cy="62" r="9"/><circle cx="75" cy="62" r="9"/></g>`, goggles: `<g fill="${h}" ${O}><circle cx="24" cy="36" r="15"/><circle cx="76" cy="36" r="15"/></g>`,
    long: `<path d="M22 40c-6 20-4 32 0 40h56c4-8 6-20 0-40z" fill="${h}" ${O}/>`, nun: `<path d="M18 40c0-24 12-32 32-32s32 8 32 32c0 18 4 30 8 40H10c4-10 8-22 8-40z" fill="#1f2430" ${O}/>`, scarf: '', baker: '', tophat: '', beard: ''
  }[p.style];
  const front = {
    bun: `<path d="M24 42c0-18 10-25 26-25s26 7 26 25c-9-3-14-8-17-13-6 7-20 12-35 13z" fill="${h}" ${O}/>`,
    plaits: `<path d="M24 42c-1-18 10-26 26-26s27 8 26 26c-7-2-10-6-12-11H36c-2 5-5 9-12 11z" fill="${h}" ${O}/>`,
    long: `<path d="M24 46c-2-20 9-29 27-29s26 9 25 27c-14 0-24-5-28-12-4 7-12 12-24 14z" fill="${h}" ${O}/>`,
    nun: `<path d="M25 44c0-18 9-25 25-25s25 7 25 25c-4-9-12-13-25-13s-21 4-25 13z" fill="#f7f9fb" ${O}/>`,
    scarf: `<path d="M21 48c-2-22 10-33 29-33s31 11 29 33c-5-11-14-17-29-17s-24 6-29 17z" fill="#c9252d" ${O}/><g fill="#fff"><circle cx="38" cy="24" r="2.5"/><circle cx="51" cy="21" r="2.5"/><circle cx="64" cy="25" r="2.5"/></g><path d="M31 42c5-7 11-9 19-9" fill="none" stroke="${h}" stroke-width="5" stroke-linecap="round"/>`,
    baker: `<path d="M27 34c-14-3-12-20 1-19 2-12 20-14 25-5 9-7 23 0 19 11 7 5 3 13-4 13z" fill="#fff" ${O}/><path d="M28 33h43v9H28z" fill="#f7f9fb" ${O}/><path d="M34 63c6-5 10-3 16 0 6-3 10-5 16 0-5 6-11 6-16 2-5 4-11 4-16-2z" fill="${h}" ${O}/>`,
    doctor: `<path d="M25 48c-5-6-4-16 1-20 1 8 1 13 0 20zM75 48c5-6 4-16-1-20-1 8-1 13 0 20z" fill="${h}" ${O}/><g fill="#fff" fill-opacity=".45" ${O}><circle cx="39" cy="51" r="9"/><circle cx="61" cy="51" r="9"/></g><path d="M48 51h4" ${O}/>`,
    smith: `<path d="M24 44c-1-18 10-26 26-26s27 8 26 26c-8-8-16-11-26-11s-18 3-26 11z" fill="${h}" ${O}/><path d="M24 38c8-6 16-8 26-8s18 2 26 8v7c-8-6-16-8-26-8s-18 2-26 8z" fill="#c9252d" ${O}/>`,
    viking: `<path d="M27 58c0 22 8 34 23 34s23-12 23-34c-5 5-12 6-23 6s-18-1-23-6z" fill="${h}" ${O}/><path d="M22 40c0-20 12-29 28-29s28 9 28 29z" fill="#9aa7b4" ${O}/><path d="M20 34h60v8H20z" fill="#d9a02e" ${O}/><path d="M46 12h8v26h-8z" fill="#d9a02e" ${O}/>`,
    curls: `<g fill="${h}" ${O}><circle cx="32" cy="26" r="11"/><circle cx="68" cy="26" r="11"/><circle cx="50" cy="20" r="13"/></g><path d="M31 58q8 5 16 0M53 58q8 5 16 0" fill="none" stroke="#d9a02e" stroke-width="3"/>`,
    fringe: `<path d="M23 50c-3-24 9-33 27-33s31 9 27 32c-4-3-5-6-6-9-12 8-26 9-41 5-3 1-5 3-7 5z" fill="${h}" ${O}/><path d="M34 57q5 3 9 0M57 57q5 3 9 0" fill="none" stroke="#14284f" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/>`,
    goggles: `<path d="M24 42c0-16 10-24 26-24s26 8 26 24c-8-5-16-7-26-7s-18 2-26 7z" fill="${h}" ${O}/><path d="M22 28h56v7H22z" fill="#5c6773" ${O}/><g fill="#bfe6ea" ${O}><circle cx="38" cy="30" r="9"/><circle cx="62" cy="30" r="9"/></g>`,
    hood: `<path d="M25 56c-3-24 8-35 25-35s28 11 25 35c6-24-2-44-25-44S19 32 25 56z" fill="#1b2a5c" ${O}/><path d="M26 44c4-14 12-20 24-20s20 6 24 20c-6-5-14-7-24-7s-18 2-24 7z" fill="#14284f" opacity=".55"/>`,
    tophat: `<path d="M34 6h32l3 26H31z" fill="#2b2f55" ${O}/><path d="M32 24h36l1 8H31z" fill="#c9252d"/><path d="M18 33h64v7H18z" fill="#2b2f55" ${O}/>`,
    beard: `<path d="M24 50c0 26 10 38 26 38s26-12 26-38c-5 8-12 10-26 10s-21-2-26-10z" fill="${h}" ${O}/><path d="M25 38c0-14 10-21 25-21s25 7 25 21c-8-5-15-7-25-7s-17 2-25 7z" fill="#8a5a34" ${O}/>`
  }[p.style];
  const m = ['beard', 'viking'].includes(p.style) ? (mood > 0 ? 'M42 66q8 7 16 0' : mood < 0 ? 'M42 71q8-6 16 0' : 'M43 68h14') : p.style === 'baker' ? (mood > 0 ? 'M43 70q7 6 14 0' : mood < 0 ? 'M44 74q6-5 12 0' : 'M45 72h10') : (mood > 0 ? 'M40 62q10 11 20 0' : mood < 0 ? 'M41 68q9-8 18 0' : 'M43 65h14');
  const br = mood < 0 ? 'M34 42l10 4M66 42l-10 4' : mood > 0 ? 'M34 41q5-4 10 0M56 41q5-4 10 0' : 'M35 42h8M57 42h8';
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${back}<path d="M12 104c0-18 14-26 38-26s38 8 38 26z" fill="${p.top}" ${O}/><path d="M25 46c0-19 10-27 25-27s25 8 25 27c0 21-10 36-25 36S25 67 25 46z" fill="${p.skin}" ${O}/><path d="M75 46c0 21-10 36-25 36-4 0-8-1-11-3 18-1 28-16 30-46 4 3 6 7 6 13z" fill="#14284f" opacity=".12"/>${front}<path d="${br}" fill="none" ${O}/><g class="blink">${eye(39, 51, 3.4)}${eye(61, 51, 3.4)}</g><path d="${m}" fill="none" ${O}/></svg>`;
}
const CRATE = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 14h48v42H8z" fill="#c98a4a"/><path d="M46 14h10v42H8v-7h38z" fill="#9a6331"/><path d="M8 28h48M8 42h48" stroke="#14284f" stroke-width="2.5"/><path d="M14 14v42M50 14v42" stroke="#14284f" stroke-width="2.5"/><path d="M8 14h48v42H8z" fill="none" stroke="#14284f" stroke-width="3.5" stroke-linejoin="round"/><circle cx="32" cy="35" r="11" fill="#f7f9fb" stroke="#14284f" stroke-width="3"/><path d="M28.500 32c0-5 7-5 7-.5 0 3-3.500 2.500-3.500 5.500M32 40.500v.2" fill="none" stroke="#14284f" stroke-width="3" stroke-linecap="round"/></svg>';
const BRASS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffc928" stroke="#14284f" stroke-width="2"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#b97d10" stroke-width="2"/></svg>';

let COIN = BRASS;

// A villager's house. state: '' as it was, 'burnt', 'new'
function house(n, state) {
  const at = PEOPLE[n] && PEOPLE[n].at; if (at && at !== 'home' && fig2('house-' + at)) return state === 'burnt' ? `<span class="charred">${fig2('house-' + at)}</span>` : fig2('house-' + at);
  const O = 'stroke="#14284f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', w = ['#d8463a', '#f7f9fb', '#ffc93c', '#5d9fd0', '#e9b48f', '#c3ced8', '#b78fe0'][n % 7], r = ['#55637f', '#c9252d', '#8c2c1c', '#2b2f55'][n % 4];
  if (state === 'burnt') return `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="smoke" fill="#79838f" opacity=".6"><circle cx="40" cy="38" r="8"/><circle cx="50" cy="24" r="10"/><circle cx="63" cy="10" r="8"/></g><path d="M16 92V62l10 8 6-22 9 16 12-24 7 26 10-9 6 14 8-8v29z" fill="#3a3f48" ${O}/><path d="M28 92l14-34M70 92L54 52M20 78h60" stroke="#1b1f27" stroke-width="5" fill="none"/><path d="M24 92c2-7 6-8 8-13 4 5 6 7 6 13zM60 92c1-6 5-7 6-11 4 4 6 6 6 11z" fill="#f4772a"/></svg>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M66 20h11v22H66z" fill="#8c5a44" ${O}/><path d="M16 48h68v44H16z" fill="${state ? '#fff' : w}" ${O}/><path d="M70 48h14v44H70z" fill="#14284f" opacity=".13"/><path d="M8 50L50 14l42 36z" fill="${state ? '#1e4aa8' : r}" ${O}/><path d="M43 92V66h16v26z" fill="${w === '#f7f9fb' || state ? '#c9252d' : '#f7f9fb'}" ${O}/><path d="M23 60h12v12H23zM67 60h11v12H67z" fill="#ffe08a" ${O}/>${state ? '<path d="M50 14V2l14 4-14 5" fill="#ffc928" stroke="#14284f" stroke-width="2.5" stroke-linejoin="round"/>' : ''}</svg>`;
}

// Each place has its own money and its own colours. Until its money is painted it is the same coin in another metal
const MONEY = { home: ['#ffc928', '#b97d10'], city: ['#c9d3dc', '#6d7a88'], sea: ['#f6e3cf', '#c98f6a'], night: ['#f7f9fb', '#8b98a5'] }; let dressed = '';
const PLACE_SHEETS = p => [...new Set(ITEMS.filter(i => i.at === p && !i.own).map(i => i.i >> 5))];
function dress(p) {
  if (dressed === p) return; dressed = p; document.getElementById('app').dataset.place = document.documentElement.dataset.place = p;
  COIN = fig2('money-' + p) ? `<span class="money">${fig2('money-' + p)}</span>` : BRASS.replace(/(fill=")#\w+(" stroke="#14284f")/, `$1${MONEY[p][0]}$2`).replace(/(fill="none" stroke=")#\w+/, `$1${MONEY[p][1]}`);
  for (const k of ['land', 'shore']) document.documentElement.style[p !== 'home' && SCENES[k + '_' + p] ? 'setProperty' : 'removeProperty']('--' + k, `url(${SCENES[k + '_' + p]})`); // what lies behind the customers
  const n = document.querySelector('#nPlace span'); if (n) n.textContent = PLACE[p].short || 'Village'; const u = document.getElementById('purse'); if (u) u.textContent = '';
}
