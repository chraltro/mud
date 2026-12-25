// The street: what lies behind the sign in the night. A lamp in every window, and a wheel for your thumb.
// Words and tables are in night.js, rules in engine.js.
{
const G = window.__game, { $, app, calm, tone, snd, buzz, next, scene } = G, T = $('street');
const person = p => PEOPLE.find(q => q.id === p), money = () => $('purse').querySelector('svg,.money').outerHTML, btn = (k, t, red, off) => `<button class="btn${red ? ' red' : ''}" data-s="${k}"${off ? ' disabled' : ''}>${t}</button>`;
const HE = { tove: ['she', 'her'], mads: ['he', 'him'], einar: ['he', 'him'], rolf: ['he', 'him'], ask: ['he', 'him'], sverre: ['he', 'him'], linnea: ['she', 'her'], arvid: ['he', 'him'] };
const trio = l => `<div class="trio${l.length > 3 ? ' n6' : ''}">${l.join('')}</div>`; // a few of them next to each other in a big scene
const purse = () => { G.drawPurse(); const c = T.querySelector('.scoin'); if (c) c.innerHTML = money() + G.S.coins; };
const up1 = t => t[0].toUpperCase() + t.slice(1), fill = (t, who, x) => { t = t.replaceAll('{P}', person(who).name.split(' ').pop()).replaceAll('{he}', HE[who][0]).replaceAll('{He}', up1(HE[who][0])); return x ? say(t, x) : t; };
let mode = '', W = null, B = null, raf = 0, last = 0; // which part of it is on the screen, the lamp in your hand, whoever breathes beside it

/* ---------- the sign beside the families ---------- */
const floor = G.on.floor, alone = G.on.alone, open = S => street(S) && (!!S.got['Night shift'] || !!S.works.came), rows = S => shiftOpen(S) ? S.gone.log.length + (S.works.flour === 2 ? 100 : 0) : 0;
const ringing = S => !!S.got.Network && all8(S) && !S.works.tied, sundry = S => !!S.lampOn && !!S.works.tied && !S.works.sundry;
const ready = S => dotted(S) || rows(S) > (S.works.read || 0);
G.on.floor = () => { floor(); const S = G.S, a = $('alone'), on = open(S); if (street(S)) { a.classList.toggle('dot', on && ready(S)); if (on) a.setAttribute('aria-label', G.sel ? 'Lamp' : here(S).STREET.sign); } hills(); };
const dots = G.on.dots; G.on.dots = () => { dots && dots(); if (street(G.S)) $('alone').classList.toggle('dot', open(G.S) && ready(G.S)); };
G.on.alone = () => {
  const S = G.S, id = G.sel; if (!open(S) || S.dim) return alone();
  if (id && onBench(S).includes(id)) { G.drop(); return G.show('page', id); } if (id === 'Shift book') { G.drop(); return G.show('shift'); } if (id) return alone();
  snd.pick(); if (S.works.came) return enter2(); scene(here(S).RELIEF.map((t, n) => ({ text: t, pic: n < 2 ? head('tove') : '', hold: 700 })), () => { S.works.came = Date.now(); G.save(); enter2(); });
};

/* ---------- the street ---------- */
const at = ([x, y]) => `left:${x}%;top:${y}%`, HAZE = [.92, .74, .56, .38, .2, .08, 0];
// The painting with what the lamps do to it: the haze over the sky, a dark patch for each window that is out, and one for each piece of the hill
const HILL = [[38, 45, 17], [69, 43, 15], [30, 54, 13], [72, 53, 14], [50, 38, 16], [14, 39, 15]], outs = S => here(S).POSTS.filter(p => p.bad && ['down', 'well'].includes(post(S, p.id)));
const missing = S => S.no === 2 && low(S) === 6 && !ringing(S), sixth = S => !!S.works.street && !ringing(S); // the hole in the sky, and the bit of the hill that went out with Arvid
const dusk = (S, l = outs(S), n = low(S)) => `<i class="paint" style="background-image:url(${SCENES.street_night || ''})"></i><i class="haze" style="opacity:${HAZE[n]}"></i>${missing(S) ? '<i class="gap"></i>' : ''}${HILL.map(([x, y, s], k) => `<i class="hill${n > k + 1 || (k === 5 && sixth(S)) ? ' out' : ''}" style="${at([x, y])};width:${s}%"></i>`).join('')}`;
const patches = S => outs(S).map(p => `<i class="hill win out" style="${at(p.at)}"></i>`).join('');
function hills() { // the same street behind the customers, with the same windows dark
  const S = G.S, h = $('hills'), k = street(S) ? `n${outs(S).map(p => p.id)}${S.no || 0}${S.works.street || 0}` : ''; if ((h.dataset.n || '') === k) return; h.dataset.n = k; if (!k) { if (h.querySelector('.sp')) h.innerHTML = ''; return; } h.innerHTML = `<div class="sp">${dusk(S)}${patches(S)}</div>`;
}
G.nightLand = S => `<button class="nightland" data-street aria-label="${here(S).STREET.sign}"><div class="sp">${dusk(S)}${patches(S)}</div></button>`;
// what stands in the street because you have made it
function things(S) {
  const P = here(S), h = new Date(), m = h.getHours() % 12 * 60 + h.getMinutes(), gone_ = S.works.tied && m >= 340 && m < 360, l = outs(S), last = l.sort((a, b) => (slot(S, b.id).when || 0) - (slot(S, a.id).when || 0))[0], lit_ = P.POSTS.filter(p => p.bad && !l.includes(p)).sort((a, b) => a.at[1] - b.at[1])[0];
  return (missing(S) && S.works.sundry ? '<button class="there" data-there="*gap" style="left:24%;top:19%;width:10%" aria-label="An empty place in the sky"></button>' : '') + (P.VIEW || []).map(([id, x, y, w]) => { let pic = id; if (id === 'Black cat' && last) [x, y] = [last.at[0] + 8, last.at[1] + 5]; if (id === 'Moth') { if (!lit_) return ''; [x, y] = [lit_.at[0] - 7, lit_.at[1] - 2]; } if (id === 'Last train' && gone_) { if (!S.got['Ghost train']) return ''; pic = 'Ghost train'; } return S.got[id] ? `<button class="there" data-there="${pic}" style="left:${x}%;top:${y}%;width:${w}%" aria-label="${pic}">${icon(pic)}</button>` : ''; }).join('');
}
function enter2() {
  const S = G.S; G.drop(); G.hide(); G.backs(back); T.innerHTML = `<div class="sp far"><div class="dusk">${dusk(S)}</div><svg class="threads" viewBox="0 0 100 150" aria-hidden="true"></svg><div class="put"></div><i class="sat"></i></div><div class="sp near" hidden></div><span class="scoin"></span><div class="sbox"><p id="ssay" aria-live="polite"></p><div id="sgo"></div></div>`;
  T.hidden = false; void T.offsetWidth; T.classList.add('on'); purse(); look(); cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frames);
}
function goIn() { stopAll(); G.backs(); cancelAnimationFrame(raf); raf = 0; T.classList.remove('on'); setTimeout(() => { T.hidden = true; T.innerHTML = ''; T.className = ''; }, calm ? 0 : 300); G.save(); G.draw(); if (G.later) { G.msg('', G.later); G.later = ''; } }
let spoke = 0; const speak = (t, go, ...more) => { spoke = performance.now(); const e = $('ssay'); e.textContent = t; for (const m of more) if (m) { const s = document.createElement('span'); s.className = m[0] === '*' ? 'more is' : 'more'; s.textContent = m.replace('*', ''); e.append(' ', s); } e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; if (go !== undefined) $('sgo').innerHTML = go; };
const far = () => T.querySelector('.far'), near = () => T.querySelector('.near');
// How the street looks now. was: how many windows were dark a moment ago, so that the sky opens while one looks at it
function paint(was) {
  const S = G.S, P = here(S), all = ringing(S), n = all ? 0 : low(S), sky = far().querySelector('.dusk'), show = k => { sky.querySelector('.haze').style.opacity = HAZE[k]; sky.querySelectorAll('.hill').forEach((e, i) => e.classList.toggle('out', k > i + 1 || (i === 5 && sixth(S)))); }, doors = asking(S), wants = S.coins;
  sky.innerHTML = dusk(S, outs(S), was === undefined ? n : was);
  far().querySelector('.put').innerHTML = (all ? '' : things(S)) + P.POSTS.map(p => {
    const st = post(S, p.id), w = slot(S, p.id), on = all ? !!p.bad : p.bad && !['down', 'well'].includes(st), door = doors.includes(p), ask = ['open', 'lamp', 'wrong'].includes(st) || (door && wants >= owed(S, p));
    return `<button data-post="${p.id}" class="${on ? 'lit' : 'out'}${p.bad ? '' : ' dome'}${ask ? ' ask' : ''}${door ? ' door' : ''}" style="${at(p.at)}" aria-label="${person(p.who).name}${on ? '' : ', dark'}">${(on || !p.bad) && !all ? `<span>${head(p.who)}</span>` : ''}${w && w.id ? `<b>${icon(w.id)}</b>` : ''}${w && w.ok && w.ok !== w.id ? `<b class="two">${icon(w.ok)}</b>` : ''}</button>`;
  }).join('') + `<button data-own style="${at([80, 84])}" class="${S.works.tied && !S.lampOn ? 'ask last' : S.lampOn ? 'bead' : ''}" aria-label="Your own shop"></button>` + (arvidWaits(S) || S.works.street ? `<button data-arvid class="who${arvidWaits(S) ? ' ask' : ''}" style="${at([32, 79])}" aria-label="Arvid">${head('arvid')}</button>` : '')
    + (S.works.bucket && !S.works.bucket.done || fetchable(S) || sundry(S) ? `<button data-quay class="who${sundry(S) && !HELPER.slippers(S) || (S.works.bucket && !S.works.bucket.done && S.turn >= S.works.bucket.turn) ? ' ask' : ''}" style="${at([50, 93.2])}" aria-label="The captain">${cell(FACESHEET, 14)}</button>` : '');
  if (was !== undefined && was !== n) void T.offsetWidth; show(n); threads();
}
function look(was) {
  const S = G.S, P = here(S).STREET; stopAll(); G.save(); mode = 'look'; T.className = 'on'; far().hidden = false; near().hidden = true; near().innerHTML = ''; paint(was); purse(); if (ringing(S)) return tieMode();
  speak(S.works.tied && !S.lampOn ? here(S).OWN[0] : S.no === 2 && low(S) === 6 ? P.missing : P.lead[low(S)], goes(S));
}
function goes(S) {
  const q = onBench(S).find(x => knows(S, x)), e = earOpen(S), book = S.got['Shift book'];
  return (HELPER.asks(S) ? btn('make', `<i class="bi">${bulb('off')}</i>${HELP.MAKE.row}`, 1) : '') + (q ? btn('ask', `<i class="bi">${icon(q)}</i>A question`, 1) : '') + (e ? btn('sky', `${money()}${passCost(S)} to listen`) : '') + (book ? btn('book', 'The shift book') : '') + btn('out', 'Go in');
}
function tap(id) {
  const S = G.S, p = spot(S, id), st = post(S, id), N = here(S).STREET; snd.pick();
  const chair = p.who === 'tove' && !asking(S).includes(p) && HELPER.chair(S); if (chair) return speak(chair); // somebody is sitting in it
  if (st === 'up' && !asking(S).includes(p)) return speak((o => o && fill(N.waits, o.who))(here(S).POSTS.find(o => post(S, o.id) === 'open')) || fill(next('busy', N.busy), p.who));
  if (st === 'down' || st === 'well') return speak(st === 'well' && p.bad ? amiss(S, id)[2] : p.bad ? p.dark.replace('{N}', S.works.at || 'Four hundred and six') : say(p.on, slot(S, id).id)); visit(id);
}

/* ---------- one window, from just outside ---------- */
const room = { ward: 'Bed', oven: 'First batch', line: 'Last train', yard: 'Gravestone', phone: 'Knock', wall: 'Wall of lamps' }, LIE = ['tove', 'mads', 'einar', 'rolf', 'ask', 'sverre', 'arvid', ''], lying = who => SCENES.lying_night ? `<i class="lies" style="background-image:url(${SCENES.lying_night});background-position:${LIE.indexOf(who || '') % 4 / 3 * 100}% ${Math.floor(LIE.indexOf(who || '') / 4) * 100}%"></i>` : who ? head(who) : '';
// the painted lamp, and its own flame cut out of it, so that it can sink. The glint follows the thumb round the wheel
const lamp3 = () => { const p = fig2('alone-night') || fig('lamp'); return `<span class="lamp3"><b>${p}</b><i class="glass"></i><b class="wick">${p}</b><i class="glint"></i></span>`; };
function frame(id, who, up) {
  const S = G.S, w = id && slot(S, id); mode = 'sill'; T.className = 'on close'; far().hidden = true; near().hidden = false;
  near().innerHTML = `<i class="paint" style="background-image:url(${SCENES.window_night || ''})"></i>${room[id] ? `<b class="room">${icon(room[id])}</b>` : ''}<span class="bed">${up ? head(who) : lying(who)}</span><span class="lampx">${lamp3()}</span>${w && w.id ? `<b class="on1">${icon(w.id)}</b>` : ''}${w && w.ok ? `<b class="on1 on2">${icon(w.ok)}</b>` : ''}<i class="shade"></i><i class="shade full"></i><i class="flame"></i><i class="wheel" role="slider" tabindex="0" aria-label="The wheel on the lamp"></i>`;
}
const tagged = t => '*' + up1(TAGNAME[t]) + '.'; // the star makes it bold
function visit(id, ...first) { // first: what is said before anything else, when something has just been paid
  const S = G.S, p = spot(S, id), st = post(S, id), N = here(S).STREET, w = slot(S, id); frame(id, p.who, st !== 'lamp'); T.style.setProperty('--h', 1); T.style.setProperty('--k', 0); near().classList.toggle('up', st !== 'lamp');
  if (st === 'up') { const c = owed(S, p); return speak(p.ask, btn('settle:' + id, `${money()}${c} ${N.settle.toLowerCase()}`, 1, S.coins < c) + btn('street', 'Back'), p.only ? '' : tagged(p.want), p.owed); }
  if (st === 'open') { const go = btn('give:' + id, 'Choose something', 1) + btn('street', 'Back'); return first.length ? speak(first[0], go, p.ask, p.only ? '' : tagged(p.want), first[1]) : speak(p.ask, go, p.only ? '' : tagged(p.want)); }
  if (st === 'wrong') return speak(say(amiss(S, id)[1], w.id), btn('give:' + id, 'Choose something', 1) + btn('street', 'Back'), amiss(S, id)[3] ? '' : tagged(amiss(S, id)[0]));
  const b = bed(S, id); b.how ? speak(fill(b.how === 'up' ? N.restless : N.calm, p.who, b.x), btn('street', 'Back'), `"${p.rest}"`) : speak(`"${p.rest}"`, btn('street', 'Back')); hand(id, p.who, { h: w.h || b.from, waked: w.woke || 0, quick: b.quick });
}
// what can sit in the window
G.pages.watch = id => {
  const S = G.S, p = spot(S, id), b = post(S, id) === 'wrong' && amiss(S, id), want = sitsHere(S, id) || p, good = S.good[want.want] || {}, own = shelf(S).filter(i => i.fam !== 'lost' && i.at === S.place && !asleep(S, i.id)), first = own.filter(i => good[i.id] && willDo(want, i.id)), rest = own.filter(i => !first.includes(i));
  const bk = l => `<div class="bk">${l.map(i => `<button data-sit="${id}|${i.id}" aria-label="${i.id}">${icon(i.id)}</button>`).join('')}</div>`;
  return [person(p.who).name, `<div class="bench"><span>${head(p.who)}</span><p id="wsay" aria-live="polite">${b ? say(b[1], slot(S, id).id) : p.ask} ${want.only ? '' : `<em>${TAGNAME[want.want][0].toUpperCase() + TAGNAME[want.want].slice(1)}.</em>`}</p></div>${first.length ? `<p class="lead">These have worked for that before.</p>${bk(first)}` : ''}${rest.length ? `<p class="lead">${first.length ? "And here's the rest of the shelf." : 'Pick something of yours.'}</p>${bk(rest)}` : ''}`];
};

/* ---------- breathing ---------- */
// in and out, one after the other. k: how full they are, out: now is the time, since: how long this part has lasted
function lungs(who, quick = 1) {
  const b = { k: 0, g: 0, out: 0, n: 0, since: 0, part: 'in', slow: 1, real: who !== 'ask', free: 0, who }; let len = b.len = (who === 'ask' ? 1.6 : 1.9) / quick;
  const go = part => { b.part = part; b.since = 0; b.out = part === 'out' ? 1 : 0; const f = who === 'ask' && !b.real; len = part === 'hold' ? 3 : (part === 'in' ? f ? 1.6 : who === 'ask' ? 2.2 : 1.9 : f ? 1.6 : who === 'ask' ? 2.6 + (b.n % 3) * .4 : 2.6) * b.slow / quick; b.len = len; if (part !== 'hold') puff(part === 'out', len); if (part === 'in') buzz(8); b.turn && b.turn(part); if (T.dataset.sr !== part) T.dataset.sr = part; };
  b.step = (dt, held, moved) => {
    if (who === 'arvid') { const o = held && moved; if (!!b.out !== !!o) go(o ? 'out' : 'in'); b.since += dt; b.g = b.k = Math.max(0, Math.min(1, b.k + (o ? -dt : dt) / 2.4)); return; } // he breathes when you do
    if (!b.real) { b.free = held ? 0 : b.free + dt; if (held && moved) { b.out = 0; b.part = 'in'; b.since = 1; b.g = b.k = Math.min(1, b.k + dt / 1.6); return; } if (b.free > 6.4) { b.real = 1; b.n = 0; go('in'); } } // he is pretending
    b.since += dt; if (b.since >= len) { if (b.part === 'in') { b.n++; go(who === 'einar' && b.n % 4 === 0 ? 'hold' : 'out'); } else go(b.part === 'hold' ? 'out' : 'in'); }
    const q = Math.min(1, b.since / len), ease = q => .5 - Math.cos(Math.max(0, Math.min(1, q)) * Math.PI) / 2, e = ease(q), soon = (b.since + .3) / len; b.k = b.part === 'in' ? e : b.part === 'hold' ? 1 : 1 - e; b.g = b.part === 'hold' ? 1 : b.part === 'in' ? soon > 1 && !(who === 'einar' && (b.n + 1) % 4 === 0) ? 1 - (soon - 1) * len / 2.6 : ease(soon) : 1 - ease(soon); // the light turns a moment before the breath does, so that the eye is warned
  };
  return b;
}
let noise = null;
function puff(out, len) { // air, and nothing else
  try { const c = G.ac; if (!c || G.mute) return; if (!noise) { noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = .9; f.frequency.setValueAtTime(out ? 620 : 380, t); f.frequency.linearRampToValueAtTime(out ? 300 : 700, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(out ? .05 : .03, t + len * .35); g.gain.linearRampToValueAtTime(0, t + len * .96); s.connect(f).connect(g).connect(c.destination); s.start(); s.stop(t + len); } catch (e) {}
}

/* ---------- the wheel ---------- */
// W: the lamp. h: how high the flame is. top: how high it can go. H: how far the thumb goes from full to dark. up, waked: how often they have stirred, and got up. wick() in engine.js decides what the thumb does
const reach2 = () => { const r = T.querySelector('.wheel').getBoundingClientRect(); return Math.max(140, Math.min(260, innerHeight - r.top - r.height / 2 - 56)); }; // clear of the strip at the bottom that belongs to the phone
function hand(id, who, o = {}) {
  W = { id, who, h: 1, top: o.waked > 1 ? .5 : 1, H: reach2(), up: 0, waked: 0, held: 0, trail: [], deaf: 0, turned: 0, tock: 0, moved: 0, t: 0, trace: [], grip: 0, ...o }; W.h = Math.min(W.top, W.h); B = lungs(who, W.quick); if (W.waked) { B.slow = 1.2; T.classList.add('helped'); } if (who === 'sverre') B.turn = p => { if (p === 'out' && W && !W.done) { W.n = 412 - B.n; if (/^\d+\.$/.test($('ssay').textContent) || performance.now() - spoke > 5000) speak(`${W.n}.`); } };
  if (id === 'ward' && !G.S.seen.wheel) { G.S.seen.wheel = 1; speak(`"${here(G.S).STREET.thumb}"`); } T.classList.add('live'); wheelNow();
}
const wheelNow = () => { if (!W) return; T.style.setProperty('--h', W.h.toFixed(3)); T.style.setProperty('--turn', W.turned.toFixed(0) + 'px'); };
function turn(d, now) { // the thumb has gone d px down since last time
  if (!W || W.done) return; if (W.own) return ownTurn(d); if (W.grip < 8) { W.grip += Math.abs(d); return; } W.moved = now;
  if (W.who === 'arvid') { if (d <= 0) return; const to = W.grips ? Math.max(0, 1 - (W.no + 1) / 3) : 0; W.h = Math.max(to, W.h - d / W.H); W.turned += d; ticks(); if (W.grips && W.h <= to && W.no < 2) { if (!W.stuck) { W.stuck = 1; snd.no(); speak(here(G.S).LAMP.grips[W.no]); } return; } if (W.h <= .02) dark(); return; }
  if (d <= 0) { W.h = Math.min(W.top, W.h - d / W.H); W.turned += d; W.trail = []; return wheelNow(); }
  W.trail.push([now, d]); while (W.trail[0][0] < now - 160) W.trail.shift(); const speed = W.trail.reduce((n, x) => n + x[1], 0) / .16 * 260 / W.H, r = wick(W, d, speed, !!B.out, B.since * 1000, now);
  if (r === 'still') return; W.turned += d; if (r === 'sinks') return ticks(); if (r === 'dark') return dark(); if (r === 'gives in') return dark(1); stir(r === 'awake');
}
function ticks() { const k = Math.floor(W.turned / 13); if (k !== W.tock) { W.tock = k; tone(1250 + W.h * 300, 0, .02, 'square', .012 + W.h * .02); buzz(3); } wheelNow(); }
function stir(awake) {
  const S = G.S, N = here(S).STREET; W.trail = []; tone(210, 0, .16, 'sawtooth', .05, 140); tone(150, .12, .2, 'sawtooth', .04, 190); buzz([14, 30, 14]); T.classList.remove('stirs'); void T.offsetWidth; T.classList.add('stirs'); wheelNow();
  if (!awake) return speak(`"${next('stir', N.stir)}"`);
  const n = Math.min(S.coins, oil(S)); S.coins -= n; slot(S, W.id).woke = W.waked; G.save(); purse(); tone(330, .1, .1, 'triangle', .12); tone(880, .3, .05, 'square', .03); B.slow = 1.2; T.classList.add('helped'); wheelNow();
  speak(`${fill(N.up.replace('{n}', n), W.who)} ${fill(W.waked === 1 && N.helpOf[W.who] || N.help[W.waked - 1], W.who)}`);
}
const WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'], TEENS = ['thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const words = n => { const h = Math.floor(n / 100), r = n % 100; return `${up1(WORDS[h])} hundred${r ? ' and ' + (r < 13 ? WORDS[r] : r < 20 ? TEENS[r - 13] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + WORDS[r % 10] : '')) : ''}`; };
function dark(gave) { // the last bit goes by itself
  const S = G.S, w = W, id = w.id, was = low(S), N = here(S).STREET; w.done = 1; w.held = 0; w.h = 0; wheelNow(); T.classList.remove('live', 'helped'); T.classList.add('dark'); tone(700, 0, .5, 'sine', .05, 90); buzz([10, 60, 6]);
  if (w.who === 'arvid') return setTimeout(arvidDone, calm ? 200 : 1700);
  const p = spot(S, id), s = slot(S, id), first = !w.up && !w.waked; if (first && (!S.works.pace || w.trace.length < S.works.pace.length)) S.works.pace = w.trace.slice(0, 160); if (w.n) S.works.at = words(w.n); delete s.h; delete s.woke; s.when = Date.now(); lights(S, id, w); G.save(); purse();
  setTimeout(() => { if (mode === 'sill') speak((gave ? fill(N.help[2], w.who) + ' ' : '') + p.dark.replace('{N}', S.works.at || 'Four hundred and six'), btn('street:' + was, 'Back to the street', 1)); }, calm ? 0 : 900);
}
function stopAll() { if (W && W.id && !W.done && !W.own) { const s = slot(G.S, W.id); s.h = Math.round(W.h * 1000) / 1000; } W = B = null; pass0 = null; T.classList.remove('live', 'helped', 'dark', 'stirs', 'white', 'corner', 'bead'); }
function frames(t) {
  raf = requestAnimationFrame(frames); const dt = Math.min(.05, (t - last) / 1000); last = t; if (pass0) return fly(dt); if (!W || W.done || document.hidden) return; if (W.own) return ownTick(dt, t);
  if (keys) turn(20 * dt, t); B.step(dt, W.held, t - W.moved < 220); T.style.setProperty('--k', calm ? 0 : B.k.toFixed(3)); T.style.setProperty('--g', calm ? (B.out ? 0 : 1) : Math.max(0, Math.min(1, B.g)).toFixed(3)); T.classList.toggle('breathes', !!B.out); W.t += dt; if (W.held && W.t > .25) { W.t = 0; W.trace.push(Math.round(W.h * 100)); }
}

/* ---------- the finger ---------- */
let y0 = 0, keys = 0, from = null, went = null; // went: where the finger came down on a window, and how far it has been
T.addEventListener('pointerdown', e => {
  if (e.target.closest('.sbox')) return; const b = T.getBoundingClientRect();
  if (mode === 'sill' && W && !W.done) { e.preventDefault(); if (W.held && W.grip >= 8) return; W.finger = e.pointerId; W.held = 1; W.grip = 0; W.trail = []; if (W.stuck) { W.stuck = 0; if (++W.no > 1) speak(''); } y0 = e.clientY; if (W.own) W.since = performance.now(); return; }
  if (pass0) { pass0.at = [e.clientX - b.left, e.clientY - b.top]; return; }
  if (mode === 'ring') { const p = e.target.closest('[data-post],[data-arvid]'); if (p) { e.preventDefault(); from = p.dataset.post || 'street'; went = [e.clientX, e.clientY, 0]; } }
});
T.addEventListener('pointermove', e => {
  const b = T.getBoundingClientRect(); if (W && W.held) { if (e.pointerId !== W.finger) return; const d = e.clientY - y0; y0 = e.clientY; if (d) turn(d, performance.now()); return; }
  if (pass0 && pass0.at) pass0.at = [e.clientX - b.left, e.clientY - b.top]; if (from) { if (went) went[2] = Math.max(went[2], Math.hypot(e.clientX - went[0], e.clientY - went[1])); threads(where(e)); }
});
const lift = e => {
  if (W && W.held && e.pointerId !== undefined && W.finger !== undefined && e.pointerId !== W.finger) return;
  if (W && W.held) { W.held = 0; if (W.own) W.free = 1; } if (pass0) pass0.at = null;
  if (from) { const a = from, q = e.clientX === undefined ? null : where(e); from = null; if (went && went[2] < 14 && q) { went = null; threads(); snd.pick(); return speak(here(G.S).STREET.tapped.replace('{a}', the(a))); } if (q) { const n = nodes().map(([id, x, y]) => [Math.hypot(x - q[0], (y - q[1]) * 1.5), id]).sort((a, b) => a[0] - b[0])[0]; if (n[0] < 13) return bind(a, n[1]); } threads(); }
};
for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, lift); document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (!T.hidden) purse(); return; } lift({}); if (W && W.id && !W.done) { slot(G.S, W.id).h = Math.round(W.h * 1000) / 1000; G.save(); } }); T.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (T.hidden || $('reveal').className || $('scene').className || app.classList.contains('open')) return; if (e.key === 'Escape') { e.preventDefault(); away(); } else if (e.key === 'ArrowDown' && W && !W.done) { e.preventDefault(); if (!keys && W.stuck) { W.stuck = 0; W.no++; } keys = 1; W.held = 1; W.grip = 9; } else if (e.key === ' ' && pass0) { e.preventDefault(); pass0.key = 1; } }, true);
const away = () => mode === 'round' || mode === 'held' ? 0 : pass0 ? landed() : mode === 'look' || mode === 'ring' ? goIn() : look(), back = () => { away(); if (T.classList.contains('on')) G.backs(back); }; // one step out, with Escape or with the button Back on an Android phone
addEventListener('keyup', e => { if (e.key === 'ArrowDown') { keys = 0; lift({}); } if (e.key === ' ' && pass0) pass0.key = 0; });

/* ---------- what comes over the church every ninety minutes ---------- */
let pass0 = null; const LONG14 = 14, REACH2 = 44;
const tape = (E, m) => `<span class="tape"><u>${[...E.text].map((c, i) => c === ' ' ? '</u><i class="h"> </i><u>' : `<i class="${m[i] === '1' ? 'h' : ''}">${c}</i>`).join('')}</u></span>`; // a word is never broken in two
function sky() {
  const S = G.S, E = earOpen(S), n = E.text.length, had = (S.works.ear || {})[E.id] || ''; if (!adds(S, E)) { snd.no(); return speak(here(S).EARLIGHT); }
  if (S.coins < passCost(S)) return snd.no(); if (!S.seen.sky) { S.seen.sky = 1; G.save(); return speak(here(S).EARHOW, btn('sky', `${money()}${passCost(S)} to listen`, 1) + btn('street', 'Back')); } snd.pick(); mode = 'pass'; T.classList.add('passing'); const m = [...E.text].map((c, i) => had[i] === '1' ? '1' : '0'); $('ssay').innerHTML = tape(E, m); $('sgo').innerHTML = `<p class="now">${here(S).EARNOW}</p>`; pass0 = { t: 0, n, E, m, sees: i => seen_(S, i, n), at: null, on: 0, off: 0, i: -1 };
}
function fly(dt) {
  const P = pass0, s = T.querySelector('.sat'), f = far(), r = f.getBoundingClientRect(), b = T.getBoundingClientRect(); P.t += dt; const q = P.t / LONG14, step = calm ? Math.floor(q * 12) / 12 : q, x = 4 + step * 92, top = Math.max(10, (T.querySelector('.scoin').getBoundingClientRect().bottom + 24 - r.top) / r.height * 100), y = Math.max(31, top + 5) - Math.sin(step * Math.PI) * (Math.max(31, top + 5) - top); s.style.left = x + '%'; s.style.top = y + '%'; const i = Math.min(P.n - 1, Math.floor(q * P.n)), sees = P.sees(i); s.classList.toggle('faint', !sees);
  const px = r.left - b.left + r.width * x / 100, py = r.top - b.top + r.height * y / 100, hit = sees && (P.key || (P.at && Math.hypot(P.at[0] - px, P.at[1] - py) < REACH2)); s.classList.toggle('held', !!hit);
  if (hit) { if (!P.on) { const S = G.S; S.coins = Math.max(0, S.coins - passCost(S)); G.save(); purse(); snd.coin(); } P.on = 1; P.off = 0; if (P.m[i] !== '1') { P.m[i] = '1'; const e = $('ssay').querySelectorAll('i')[i]; e && e.classList.add('h'); } if (i !== P.i) { P.i = i; if (P.E.text[i] !== ' ') tone(420 + (P.E.text.charCodeAt(i) * 37 % 9) * 44, 0, .05, 'sine', .05); } } else P.off += dt;
  if (q >= 1 || (P.on && !P.at && !P.key && P.off > 2)) landed();
}
function landed() {
  const S = G.S, P = pass0; if (!P.on) { pass0 = null; T.classList.remove('passing'); mode = 'look'; return speak(here(S).EARMISS, goes(S)); } const r = hear(S, P.E.id, P.m.join('')); pass0 = null; T.classList.remove('passing'); G.save();
  if (r.type !== 'all') { mode = 'look'; return $('sgo').innerHTML = goes(S); } snd.good && snd.good(); $('ssay').innerHTML = tape(P.E, '1'.repeat(P.n));
  setTimeout(() => scene([{ text: `"${P.E.text}"`, cls: 'black', hold: 900 }, ...P.E.after.map(t => ({ text: t, cls: 'black', hold: 700 }))], () => { if (P.E.id === 'three' || P.E.id === 'two') { S.seen.queue = P.E.id === 'three' ? 3 : 2; G.save(); } const on = () => { if (!T.hidden) look(); }; if (r.item) { G.drawFams(); G.reveal({ id: r.item, title: 'It goes on and on', name: r.item, line: BY[r.item].line, then: on }); } else on(); }), calm ? 200 : 1300);
}

/* ---------- who minds whom ---------- */
const nodes = () => [...here(G.S).POSTS.map(p => [p.id, ...p.at]), ['street', 32, 78]], node = id => nodes().find(n => n[0] === id), the = id => id === 'street' ? 'Arvid' : say('the {x}', slot(G.S, id).id), where = e => { const r = far().getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
const curve = (a, b) => { const [x, y] = a, [u, v] = b; return `M${x} ${y * 1.5}Q${(x + u) / 2} ${(y + v) * .75 + 7} ${u} ${v * 1.5}`; };
function threads(end) {
  const S = G.S, r = S.works.ring || {}, s = far().querySelector('.threads'), on = mode === 'ring' || S.works.tied; let h = '';
  if (on) for (const a in r) { const p = node(a), q = node(r[a]); h += a === r[a] ? `<circle data-l="${a}" cx="${p[1]}" cy="${p[2] * 1.5 - 9}" r="4"/>` : `<path data-l="${a}" d="${curve(p.slice(1), q.slice(1))}"/>`; }
  if (from && end) h += `<path class="now" d="${curve(node(from).slice(1), end)}"/>`; s.innerHTML = h;
}
function tieMode() { const S = G.S; mode = 'ring'; T.classList.add('ringing'); threads(); speak(here(S).STREET.before, ringGo()); }
const ringGo = () => { const S = G.S, r = S.works.ring || {}; return btn('round', 'Go round once', 1, nodes().some(n => !r[n[0]])) + btn('out', 'Go in'); };
function bind(a, b) {
  const S = G.S, N = here(S).STREET, r = thread(S, a, b); if (r.type === 'wall') { snd.no(); threads(); return speak(N.wall); } G.save(); threads(); tone(300, 0, .12, 'triangle', .1, 520); buzz(8); speak(a === b ? N.self : N.tied.replace('{B}', up1(the(b))).replace('{a}', the(a)), ringGo());
}
async function goRound() {
  const S = G.S, N = here(S).STREET, r = round(S), wait = ms => new Promise(f => setTimeout(f, calm ? ms / 4 : ms)), R = S.works.ring, el = id => far().querySelector(id === 'street' ? '[data-arvid]' : `[data-post=${id}]`); G.save(); if (r.type === 'loose') return speak(N.loose.replace('{a}', the(r.x)).replace('{A}', up1(the(r.x))));
  mode = 'round'; $('sgo').innerHTML = ''; speak(''); const start = r.type === 'ring' ? 'ward' : r.l[0], len = r.type === 'ring' ? 8 : r.l.length; let x = start;
  for (let i = 0; i <= (r.type === 'ring' ? 15 : len * 3 - 1); i++) { if (T.hidden) return; const e = el(x); e && e.classList.add('goes'); tone(262 * 2 ** ([0, 3, 7, 10, 12, 15, 19, 22][i % 8] / 12), 0, .5, 'triangle', .1); await wait(i < 8 || r.type !== 'ring' ? 460 : 260); e && e.classList.remove('goes'); x = R[x]; if (r.type === 'short' && i === len) nodes().forEach(n => { if (!r.l.includes(n[0])) { const q = el(n[0]); q && q.classList.add('nods'); } }); }
  if (T.hidden) return; if (r.type === 'ring') return held();
  const a = r.l[0], b = r.l[1], n = S.works.tries; T.querySelectorAll('.nods').forEach(q => q.classList.remove('nods')); mode = 'ring'; let more = '';
  if (n === 4 || n === 6) { helpTie(S, n === 4 ? 1 : 4); G.save(); more = ' ' + N.helps[n === 4 ? 0 : 1]; } threads(); if (n >= 2 && !more) r.l.forEach(q => far().querySelector(`[data-l=${q}]`)?.classList.add('bad'));
  speak((len === 1 ? N.self : len === 2 ? N.two : N.short.replace('{a}', the(a)).replace('{b}', the(b))) + more, ringGo());
}
// Nobody is needed. The lamps go down the way your thumb did it
function held() {
  const S = G.S, N = here(S).NETWORK.held, ids = ['ward', 'oven', 'line', 'yard', 'phone', 'wall'], pace = S.works.pace || [100, 86, 86, 70, 70, 52, 52, 33, 33, 15, 0]; mode = 'held'; T.classList.remove('ringing'); far().querySelectorAll('[data-post]').forEach(b => { b.className = 'lit'; }); speak(here(S).STREET.ring); let i = 0;
  const go = () => {
    if (T.hidden) return; if (i >= ids.length) { G.save(); return setTimeout(() => { if (!T.hidden) look(); }, calm ? 200 : 2600); }
    const b = far().querySelector(`[data-post=${ids[i]}]`); if (N[i] && i < 4) speak(N[i]); b.style.setProperty('--fade', (calm ? .2 : Math.min(4, 1.4 + pace.length * .04)) + 's'); b.className = 'out'; puff(1, 2.4); far().querySelector('.haze').style.opacity = HAZE[++i]; setTimeout(go, calm ? 250 : i < 4 ? 3400 : 1500);
  }; setTimeout(go, calm ? 200 : 2600);
}

/* ---------- the last lamp ---------- */
function own() {
  const S = G.S, O = here(S).OWN; if (!S.works.tied || S.lampOn) return speak(S.lampOn ? here(S).STREET.own[1] : here(S).STREET.own[0], btn('lamp', `${money()}${lampCost(S)} to turn it down`) + btn('street', 'Back'));
  frame('', ''); near().classList.add('mine'); T.style.setProperty('--h', 1); T.style.setProperty('--k', 0); speak(O[1], btn('street', 'Back')); W = { own: 1, h: 1, top: 1, H: reach2(), grip: 9, held: 0, turned: 0, moved: 0, push: 0, t: 0 }; B = lungs(''); T.classList.add('live');
}
function ownTurn(d) { if (W.free === 2) return; W.push = Math.min(2.2, W.push + Math.abs(d) / 60); W.h = Math.max(.12, Math.min(1, W.h - d / W.H)); W.turned += d; wheelNow(); if (d > 0 && Math.floor(W.turned / 13) !== W.tock) { W.tock = Math.floor(W.turned / 13); tone(1250, 0, .02, 'square', .02); buzz(3); } }
function ownTick(dt) { // whoever holds the other side pulls about as hard as you do
  const O = here(G.S).OWN; B.step(dt); T.style.setProperty('--k', calm ? 0 : B.k.toFixed(3)); T.style.setProperty('--g', calm ? 0 : B.k.toFixed(3));
  if (W.free && W.said) { W.free = 2; W.h = Math.max(.05, W.h - dt * (.2 + W.h * .1)); T.classList.remove('live'); wheelNow(); if (W.h <= .05) { W.done = 1; const S = G.S; S.lampOn = 1; G.save(); T.classList.add('bead'); speak(O[3], btn('street:6', 'Back to the street', 1)); } return; }
  if (W.free) { W.free = 0; if (W.t > .4 && !W.short) { W.short = 1; speak(O[4]); } } if (W.held) W.t += dt; W.push = Math.max(0, W.push - dt * .5); if (W.h < 1) { const up = dt * (.05 + W.push * .34); W.h = Math.min(1, W.h + up); W.turned -= up * W.H; wheelNow(); }
  if (!W.said && W.t > 3.5) { W.said = 1; speak(O[2]); buzz([20, 80, 20]); }
}

/* ---------- Arvid ---------- */
const CAP = 800;
function asks2() { const S = G.S, L = here(S).LAMP; G.save(); scene(L.ask.map((t, n) => ({ text: t.replace('{n}', CAP), pic: n < 4 ? head('arvid') : trio(L.parts.map(x => icon(x))), hold: 700 })), () => G.show('biglamp')); }
G.pages.biglamp = () => { const S = G.S, L = here(S).LAMP; return ['A question', `<div class="bench leafy asked"><b>${L.title}</b><div class="slots">${L.parts.map(x => `<span>${icon(x)}</span>`).join('')}</div><p class="tiny">${L.small}</p><p>${L.pays.replace('{n}', CAP)}</p></div><div class="same"><button data-big="2">${L.build}</button><button data-big="1">${L.no}</button></div>`]; };
function answered(n) {
  const S = G.S, L = here(S).LAMP; S.no = n; S.works.street = 0; if (n === 2 && !S.works.cap) { S.coins += CAP; S.works.cap = 1; snd.coin(); } G.save(); G.hide(); purse(); const go = () => { if (T.hidden) enter2(); frame('', 'arvid'); T.classList.add('corner'); T.style.setProperty('--h', 1); speak(L.turn, ''); hand('', 'arvid', n === 2 ? { H: reach2() * 1.6, grips: 1, no: 0 } : {}); };
  if (n === 1) return scene(L.kept.map((t, i) => ({ text: t, pic: i ? i === 4 ? fig2('alone-night') : head('arvid') : '', hold: 600 })), go);
  T.classList.add('white'); far().querySelectorAll('[data-post].out:not(.dome)').forEach(b => { b.className = 'lit'; }); $('sgo').innerHTML = ''; speak(''); setTimeout(() => scene(L.built.map((t, i) => { const p = i === 1 || i === 4 ? { photo: 'street_night', cam: i === 1 ? null : [.8, .34, 2.2] } : { pic: [trio(L.parts.map(x => icon(x))), 0, head('arvid'), trio(['tove', 'mads', 'einar'].map(w => head(w))), 0, trio(['tove', 'mads', 'einar', 'rolf', 'ask', 'sverre'].map(w => head(w, -1))), lying('arvid'), fig2('alone-night')][i] }; return { text: t, ...p, cls: `${i && i < 7 ? 'whited' : ''}${i === 1 || i === 4 ? ' low' : ''}`, hold: 700 }; }), go), calm ? 200 : 1500);
}
function arvidDone() { const S = G.S, L = here(S).LAMP; S.works.street = 1; const back = S.works.cap; if (back) { S.coins -= Math.min(S.coins, CAP); delete S.works.cap; } G.save(); scene([...back ? [{ text: L.oil, hold: 700 }] : [], ...L.after.map((t, i) => ({ text: t, ...(i === 1 || i === 2 ? { photo: 'street_night', cam: [.3, .1, 1.9 + i * .5], cls: 'low' } : { pic: head('arvid', i ? 1 : 0) }), hold: 700 }))], () => { if (!T.hidden) { look(0); purse(); } }); }

/* ---------- the captain and the others on the quay ---------- */
let wished = 0;
function quay() {
  const S = G.S, F = here(S).FETCH, N = here(S).NETWORK; snd.pick(); const slip = sundry(S) && HELPER.slippers(S); if (slip && !wished) { wished = 1; return speak(slip, goes(S)); } if (sundry(S) && !slip) return scene([ // he is still behind his hatch
    ...N.sundry, ...N.chair].map((t, n) => ({ text: t, pic: n < N.sundry.length ? G.pix('sundry', 'Sundry') : head('tove'), hold: 700 })), () => { S.works.sundry = 1; G.save(); look(6); });
  const b = bucket(S); if (b) { G.save(); snd.coin(); purse(); paint(); return speak(F.back.replace('{n}', b.c), goes(S)); }
  if (S.works.bucket) return speak(F.away); speak(F.ask, btn('fetch', F.go, 1) + btn('street', 'Not now'));
}

/* ---------- the shift book ---------- */
const clock = t => { const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`; };
G.pages.shift = () => {
  const S = G.S, H = here(S).SHIFT, on = shiftOpen(S), f = S.works.flour; let h = `<div class="leaf shiftbook">${H.page.map((t, n) => `<p class="hw${n < 4 ? 0 : n < 5 ? 1 : 2}">${t.replace('{n}', big(nightNo(S)))}</p>`).join('')}${S.no ? `<p class="hw hw2">${here(S).LAMP.page[S.no - 1]}</p>` : ''}${H.first ? `<p class="hw3">${H.first[0]}</p>` : ''}`;
  if (on) { h += shifts(S).map(([a, b, c]) => `<p class="hw3${S.wage === 0 ? ' struck' : ''}">${H.row.replace('{from}', clock(a)).replace('{to}', clock(b)).replace('{c}', c)}</p>`).join('') + `<p class="dim">${H.sign}</p>`; if (rows(S) !== S.works.read) { S.works.read = rows(S); G.save(); G.on.floor(); } }
  if (!on && H.first) h += `<p class="dim">${H.sign}</p>`; const selma = t => `<div class="bench selma"><span>${head('selma')}</span><p id="wsay" aria-live="polite">${t}</p>`;
  return ['The shift book', h + '</div>' + (on ? `${selma(f === 2 ? H.sure : H.selma)}${f ? '' : `<button class="flour" data-flour aria-label="Flour">${icon('Flour')}</button>`}</div><p class="sheetrow" style="justify-content:center">${S.wage === 0 ? `<button class="btn" data-wage="1">${H.back}</button>` : `<button class="btn" data-wage="0">${H.strike}</button><button class="btn" data-wage="2">${H.stand}</button>`}</p>` : H.first ? selma(H.first[1]) + '</div>' : '')];
};
const big = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

/* ---------- taps ---------- */
T.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const S = G.S;
  if (b.dataset.post && mode === 'look') return tap(b.dataset.post); if ('own' in b.dataset && mode === 'look') return own(); if ('quay' in b.dataset && mode === 'look') return quay(); if (mode === 'ring' && (b.dataset.post || 'arvid' in b.dataset)) { if (e.detail) return; const x = b.dataset.post || 'street'; if (!from) { from = x; return snd.pick(); } const a = from; from = null; bind(a, x); return; } if (b.dataset.there && mode === 'look') { snd.pick(); if (b.dataset.there === '*gap') return speak(here(S).STREET.later); if (b.dataset.there === "Giant's bowl" && S.got.Satellite) { b.turn_ = (b.turn_ || 0) + 8; b.firstChild.style.rotate = b.turn_ + 'deg'; } return speak(lineOf(S, b.dataset.there)); }
  if ('arvid' in b.dataset && mode === 'look') return arvidWaits(S) ? asks2() : speak(here(S).STREET.arvid); if (!b.dataset.s) return; const [k, id] = b.dataset.s.split(':');
  if (k === 'out') goIn(); else if (k === 'make') G.show('make'); else if (k === 'street') look(id === undefined ? undefined : +id);
  else if (k === 'settle') { const other = asking(S).find(p => p.id !== id && p.bad), r = settle(S, id); if (!r || r.type === 'poor') { snd.no(); return speak(here(S).STREET.poor); } snd.coin(); G.save(); purse(); visit(id, fill(here(S).STREET.paid, r.p.who), other && fill(here(S).STREET.left, other.who)); }
  else if (k === 'give') G.show('watch', id); else if (k === 'ask') { const x = onBench(S).find(x => knows(S, x)); if (x) G.show('page', x); } else if (k === 'sky') sky(); else if (k === 'book') G.show('shift');
  else if (k === 'round') goRound(); else if (k === 'lamp') { goIn(); alone(); } else if (k === 'fetch') { sendFor(S); G.save(); paint(); speak(here(S).FETCH.away, goes(S)); }
});
$('body').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !street(G.S)) return; const q = b.dataset, S = G.S; if ('street' in q) { if (open(S)) { G.hide(); G.drop(); return G.on.alone(); } $('viewsay').textContent = here(S).STREET.lead[0].split('. ')[0] + '.'; return; }
  if (q.sit) {
    const [id, x] = q.sit.split('|'), r = watch(S, id, x); if (!r) return; if (r.type === 'no') { snd.no(); const w = $('wsay'), p = person(spot(S, id).who); w.textContent = fill(here(S).STREET.none, p.id, x); $('body').scrollTop = 0; return; }
    { const t = r.type === 'minds' ? amiss(S, id)[0] : spot(S, id).want; if (BY[x].tags.includes(t)) (S.good[t] ||= {})[x] = 1; } G.save(); snd.coin(); G.hide(); purse(); if (T.hidden) enter2(); if (id === 'dome') { look(); return speak(`${say(spot(S, id).on, x)} +${r.c}`); } visit(id); const p = spot(S, id); if (S.seen.wheel > 1 || r.type === 'minds') speak(`${r.type === 'minds' ? r.text : say(p.on, x)} +${r.c}`, btn('street', 'Back')); else { S.seen.wheel = 2; speak(`${say(p.on, x)} +${r.c}`, btn('street', 'Back'), `"${p.rest} ${here(S).STREET.thumb}"`); }
  } else if (q.big) answered(+q.big);
  else if (q.wage !== undefined) { const H = here(S).SHIFT, was = S.wage; if (q.wage === '2') { $('wsay').textContent = H.stood; return; } if (+q.wage) delete S.wage; else S.wage = 0; G.save(); G.show('shift'); $('wsay').textContent = was === 0 ? H.again : H.struck; }
  else if ('flour' in q) { S.works.flour = 1; G.save(); const t = here(S).SHIFT.flour; G.show('shift'); $('wsay').textContent = t; }
});
/* ---------- the same wheel at your own lamp: from half down everything on the shelf is a shadow, and one of them is late ---------- */
let D = null; const dw = document.createElement('i'); dw.id = 'dimwheel'; dw.hidden = true; dw.setAttribute('role', 'slider'); dw.tabIndex = 0; dw.setAttribute('aria-label', 'The wheel on the lamp'); app.append(dw);
G.dimWheel = on => { if (!on) { D = null; dw.hidden = true; app.classList.remove('low', 'heard'); app.style.removeProperty('--f'); return; } D = { h: 1, turned: 0, trail: [], held: 0, y: 0, deaf: 0, tock: 0 }; dw.innerHTML = dw.innerHTML || lamp3(); const t = $('tray').getBoundingClientRect(), a = app.getBoundingClientRect(), s = Math.min(124, t.height - 6); dw.style.cssText = `left:${t.left - a.left + 72 - s / 2}px;top:${t.top - a.top + (t.height - s) / 2}px;width:${s}px;height:${s}px`; dw.hidden = false; dimNow(); };
const dimNow = () => { app.style.setProperty('--f', D.h.toFixed(3)); dw.style.setProperty('--h', D.h.toFixed(3)); dw.style.setProperty('--turn', D.turned.toFixed(0) + 'px'); app.style.setProperty('--sh', (Math.sin(D.turned / 23) * 9).toFixed(1) + 'px'); app.classList.toggle('low', D.h < .5); };
function dimTurn(d, now) {
  if (!D || now < D.deaf) return; D.trail.push([now, Math.abs(d)]); while (D.trail[0][0] < now - 160) D.trail.shift();
  if (D.h < .5 && D.trail.reduce((n, x) => n + x[1], 0) / .16 > 90) { D.deaf = now + 2000; D.trail = []; app.classList.add('heard'); snd.no(); G.msg('', here(G.S).ALONE.heard); setTimeout(() => app.classList.remove('heard'), 2000); return; }
  D.h = Math.max(.12, Math.min(1, D.h - d / 200)); D.turned += d; if (D.h < .5) G.lampLow(); const k = Math.floor(D.turned / 13); if (k !== D.tock) { D.tock = k; tone(1250 + D.h * 300, 0, .02, 'square', .02); buzz(3); } dimNow();
}
dw.addEventListener('pointerdown', e => { if (!D) return; e.preventDefault(); e.stopPropagation(); if (D.held && D.finger !== e.pointerId && performance.now() - D.moved < 400) return; D.finger = e.pointerId; D.held = 1; D.y = e.clientY; try { dw.setPointerCapture(e.pointerId); } catch (_) {} }); dw.addEventListener('pointermove', e => { if (D && D.held && e.pointerId === D.finger) { D.moved = performance.now(); const d = e.clientY - D.y; D.y = e.clientY; if (d) dimTurn(d, performance.now()); } }); for (const x of ['pointerup', 'pointercancel']) dw.addEventListener(x, e => { if (D && e.pointerId === D.finger) D.held = 0; });
dw.addEventListener('keydown', e => { if (D && /ArrowDown|ArrowUp/.test(e.key)) { e.preventDefault(); dimTurn(e.key === 'ArrowDown' ? 6 : -6, performance.now()); } });
G.street = { enter: enter2, goIn, look, visit, turn, get W() { return W; }, get B() { return B; }, get D() { return D; } }; G.on.floor();
}
