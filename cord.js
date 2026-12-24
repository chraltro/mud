// The last hours on the screen: the one on the cord, the table, the last mix and what comes of it, five minutes, the shop under the shop, and the lid.
// Words and tables are in helper.js, rules in engine.js (HELPER). Loads last. Without helper.js none of it is there.
if (typeof HELP !== 'undefined') {
const G = window.__game, { $, app, calm, tone, box, snd, buzz, hz, scene, next } = G, C = HELP.CORD, wait = ms => new Promise(r => setTimeout(r, ms));
const tip = (k, t) => `<button class="tip" data-c="${k}">${t}</button>`, dim = t => t ? `<p class="dim">${t}</p>` : '', btn = (k, t, red, off) => `<button class="btn${red ? ' red' : ''}" data-c="${k}"${off ? ' disabled' : ''}>${t}</button>`;
const money = () => $('purse').querySelector('svg,.money').outerHTML, person = id => PEOPLE.find(p => p.id === id), day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, dated = s => { const [y, m, d] = s.split('-'); return HELP.LID.day(new Date(+y, m - 1, +d)); };
for (const [k, on] of [['keydown', true], ['pointerdown', false]]) addEventListener(k, () => app.classList.toggle('bykey', on), true); // the frame round what a key would work on is for whoever uses keys
const el = (tag, id, html = '', at = {}) => { const e = document.createElement(tag); e.id = id; e.innerHTML = html; Object.assign(e, at); return e; };

/* ---------- what it says before anything else: three notes. up: how far above the shop's own note ---------- */
const hello = (at = 0, up = 0, vol = .11, one) => { let t = at; HELP.MOTIF.forEach(([n, d], i) => { if (one === undefined || one === i) box(hz(n - 12 + up), one === undefined ? t : at, 1.1, vol); t += d * .36; }); return t; };
let note = 0; const chime = () => hello(0, 0, .1, note++ % 3);

/* ---------- a tap holds: for whoever cannot keep a thumb down. It goes for the hole as well ---------- */
const HOLDS = 'mud-and-sundry-holds'; let tapped = false; try { tapped = localStorage.getItem(HOLDS) === '1'; } catch (e) {}
G.holds = on => { if (on !== undefined) { tapped = !!on; try { localStorage.setItem(HOLDS, tapped ? '1' : '0'); } catch (e) {} } return tapped; };
// Something that is held down. down: may it begin, up: it has been let go of. A finger that is taken away by the phone has let go as well
// gripped: what is held just now. Where a tap holds, a tap anywhere else lets go of it, and No takes the thumb off everything
let gripped = null; addEventListener('pointerdown', x => { if (gripped && !gripped.e.contains(x.target) && (tapped || x.target.closest?.('.stiff'))) gripped.stop(); }, true);
function grip(e, down, up) {
  let on = false; const me = { e }, stop = me.stop = () => { if (!on) return; on = false; if (gripped === me) gripped = null; up(); }, start = () => { if (on) return; if (down() !== false) { on = true; gripped = me; } };
  e.addEventListener('pointerdown', x => { if (x.button) return; x.preventDefault(); x.stopPropagation(); if (tapped && on) return stop(); if (on) return; start(); try { e.setPointerCapture(x.pointerId); } catch (_) {} on && (e.finger = x.pointerId); });
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) e.addEventListener(k, x => { if (x.pointerId === e.finger && !tapped) stop(); });
  e.addEventListener('contextmenu', x => x.preventDefault()); e.addEventListener('click', x => x.stopPropagation());
  e.addEventListener('keydown', x => { if (x.key !== ' ' && x.key !== 'Enter') return; x.preventDefault(); x.stopPropagation(); if (x.repeat) return; tapped && on ? stop() : start(); }); e.addEventListener('keyup', x => { if ((x.key === ' ' || x.key === 'Enter') && !tapped) stop(); });
  for (const k of ['blur', 'pagehide']) addEventListener(k, stop); document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }); return stop;
}
// one long tone that goes up as long as something is pushed
let voice = null; function hum(f) { if (f === null) { if (voice) { const v = voice; voice = null; v.g.gain.setTargetAtTime(0, v.c.currentTime, .05); setTimeout(() => v.o.stop(), 400); } return; } if (G.mute || !G.ac) return; if (!voice) { const c = G.ac, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; g.gain.value = 0; g.gain.setTargetAtTime(.13, c.currentTime, .08); o.connect(g).connect(c.destination); o.start(); voice = { c, o, g }; } voice.o.frequency.setTargetAtTime(f, voice.c.currentTime, .03); }

/* ---------- scenes: what the other storytellers do not know how to draw ---------- */
const lamp = (n, cls = '') => `<span class="bulbpic ${cls}">${bulb(n)}</span>`, BARE = { stone: 'black', lid: 'black', thirteenth: 'black', seat: 'warm', table: 'warm', quay: 'late', crate: 'late' };
const him = () => G.S.body ? icon(G.S.body) : fig('hood'), row_ = (...l) => `<span class="trio n${l.length}">${l.join('')}</span>`;
const INSTEAD = { table: s => s.quartet === 1 ? row_(him(), fig2('dustsmile')) : s.quartet === 2 ? row_(fig2('sootsmile'), fig2('saltsmile')) : s.quartet ? row_(fig2('sootsmile'), fig('sundrysit'), him(), fig2('saltsmile'), fig('mud'), fig2('dustsmile')) : fig('sundrysit'), stone: () => bulb('stones'), thirteenth: () => fig('shop'), seat: () => row_(bulb('on'), him(), bulb('city')), quay: () => icon('Boat') }; // until it is painted
const label = (s = day()) => `<span class="lab hand"><b>${HELP.LID.to}</b><i>${dated(s).replace(/\S+-\S+/g, '<span class="nb">$&</span>')}</i></span>`, [ONE, ...TWO] = HELP.LID.text.split(' put '), rule = `<span class="rule hand"><b>${ONE}</b> <i>put ${TWO.join(' put ')}</i></span>`;
function drawn(s) {
  const o = G.dressUp(s), miss = s.photo && s.photo !== 'shutter' && !SCENES[s.photo]; if (tone_ && !s.cls && !s.photo) o.cls = `${o.cls || ''} ${tone_}`; if (miss) { o.cls = `${tone_ || BARE[s.photo] || ''}${s.cam === null ? ' big' : ''}`; if (!o.pic && !s.rule && INSTEAD[s.photo]) o.pic = INSTEAD[s.photo](s); } if (s.photo === 'shutter') o.cls = 'black';
  if (s.last) o.pic = lamp(s.last, s.last); if (s.item) o.pic = icon(s.item); if (s.captain) o.pic = cell(FACESHEET, 14); if (s.rule) o.pic = rule; if (o.pic && s.note) o.pic = o.pic.replace('{n}', G.S.at && nights()).replace('note2', 'note2 slip'); if (s.photo === 'crate') o.pic = `<span class="crated ${miss ? 'bare' : 'laid'}">${label(G.S.lid || day())}</span>`; // without the picture it is the label alone
  const go = o.go; o.go = () => { go && go(); if (s.motif) { hello(.1); if (s.motif > 1) hello(1.5, 4); } if (s.clock) salt(); }; if (s.clock) o.hold = 1e9; return o;
}
const nights = () => { const N = G.S.place === 'night' ? G.S : G.S.at.night; return N ? String(nightNo({ ...N, made: G.S.made, born: G.S.born })).replace(/\B(?=(\d{3})+$)/g, '\u00a0') : ''; };
// As long as its pictures are missing a scene has one colour behind it from the first card to the last
const TONE = { table: 'warm', chairs: 'warm', stop: 'black', stone1: 'black', stone2: 'black', old: 'black' }, PHOTO = { chairs: 'seat', stop: 'lid', stone1: 'stone', stone2: 'stone', old: 'thirteenth' }; let tone_ = '';
const dressed = (name, l) => { tone_ = SCENES[PHOTO[name] || name] ? '' : TONE[name] || ''; const q = l.map(drawn); tone_ = ''; return q; };
// A scene that is owed: it is played, then it has been seen, and then comes the next one that is waiting
function play(name, then) {
  const S = G.S, l = HELP.SCENES[name]; if (!l) return then && then(); G.drop(); G.hide(); stage(0);
  scene(dressed(name, typeof l === 'function' ? l(S, S.help && S.help.early) : l), () => { if (S.help && S.help.due === name) HELPER.seen(S); G.save(); G.draw(); then && then(); });
}
// Everything that is owed, one after the other, and then what lies in the tray afterwards
const AFTER = { table: () => HELP.CUP.after, after: () => HELP.LID.after };
function flow(last) {
  const S = G.S, d = S.help && S.help.due; if (d && !G.staged) return play(d, () => flow(d)); if (HELPER.stage(S) === 'lid') return play('lid', write); G.draw(); const t = AFTER[last]; t ? G.msg('', t()) : G.on.idle() || G.idle();
}

/* ---------- Salt draws a clock on the cloth. The long hand is the player's ---------- */
function salt() {
  const say = $('scene').querySelector('.say'), p = say.querySelector('p'), K = HELP.CLOCK, w = document.createElement('div'); let at = 0, solved = 0, held = 0, busy = 0, wrong = 0; const own = HELP.ASK.list[1].any.filter(x => G.S.got[x]); w.className = 'salt'; w.tabIndex = 0; w.setAttribute('role', 'slider'); w.setAttribute('aria-valuemin', 0); w.setAttribute('aria-valuemax', 9); w.setAttribute('aria-label', 'Clock');
  w.innerHTML = K.marks.map((_, n) => `<i class="${n % 5 ? '' : 'five'}" style="--n:${n}"></i>`).join('') + '<b class="short"></b><b class="long"></b><s></s>'; say.insertBefore(w, p); setTimeout(() => { if (p.isConnected && !solved && !at) tell(K.ask); }, calm ? 1500 : 5200);
  const tell = t => { p.textContent = t; p.style.animation = 'none'; void p.offsetWidth; p.style.animation = 'sw .3s'; }, put = n => { at = n; w.style.setProperty('--at', n); w.setAttribute('aria-valuenow', n); };
  const spot = e => { const b = w.getBoundingClientRect(), r = b.width / 1.02; return Math.max(0, Math.min(9, Math.atan2(e.clientX - b.left - b.width * .06, b.bottom - b.height * .06 - e.clientY) / Math.PI * 30)); };
  const drop = async () => {
    const n = Math.round(at); w.classList.remove('held'); put(n); if (solved) { if (n > 4 || n < 4) { await wait(260); put(4); } return; } tone(700 + n * 30, 0, .04, 'square', .03); tell(K.marks[n]); if (n !== 4) { if (++wrong === 2 && own.length) w.insertAdjacentHTML('beforeend', `<em>${own.map(icon).join('')}</em>`); return; } // after two wrong ones he lays the clocks you have dug up beside it
    solved = 1; busy = 1; for (let i = 0; i < 6; i++) tone(2100 - i * 90, .1 + i * .05, .07, 'triangle', .07); await wait(calm ? 1800 : 2400); if (!w.isConnected) return; put(0); tell(K.right[0]); tone(500, .2, .05, 'square', .05); await wait(calm ? 1600 : 2600); put(4); busy = 0; solved = 2;
  };
  w.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (busy) return; held = 1; w.classList.add('held'); try { w.setPointerCapture(e.pointerId); } catch (_) {} put(spot(e)); }); w.addEventListener('pointermove', e => { if (held) { const n = spot(e); if (Math.round(n) !== Math.round(at)) tone(900, 0, .02, 'square', .02); put(n); } }); for (const k of ['pointerup', 'pointercancel']) w.addEventListener(k, () => { if (held) { held = 0; drop(); } });
  w.addEventListener('click', e => e.stopPropagation()); w.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d && !busy) { e.preventDefault(); e.stopPropagation(); put(Math.max(0, Math.min(9, Math.round(at) + d))); drop(); } });
  const nudge = () => { if (busy || held) return; w.classList.remove('nudge'); void w.offsetWidth; w.classList.add('nudge'); tone(900, 0, .02, 'square', .02); if (!wrong && p.textContent !== K.ask) tell(K.ask); }, on = () => { if (!solved) return nudge(); if (solved < 2) return; off(); G.cues(1); }, key = e => { if (solved > 1 && [' ', 'Enter', 'Escape'].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); on(); } }, off = () => { $('scene').removeEventListener('click', on); removeEventListener('keydown', key, true); }; $('scene').addEventListener('click', on); addEventListener('keydown', key, true); w.focus({ preventScroll: true });
}

/* ---------- one chair left: a hole for each place ---------- */
let four = [], hole = 0; const from = { home: () => fig('shop'), city: () => fig2('house-city'), sea: () => fig2('house-sea'), night: () => fig2('house-night') };
const open_ = () => HELPER.holes(G.S).map((h, i) => h.got ? -1 : i).filter(i => i >= 0);
G.pages.make = () => {
  const S = G.S, M = HELP.MAKE, H = HELPER.holes(S); if (H[hole].got || four[hole]) hole = open_().find(i => !four[i]) ?? hole; G.save();
  const own = [...S.trunk, ...shelf(S).filter(i => i.fam !== 'lost' && i.at === S.place).map(i => i.id)];
  return [M.title, `<div class="bench make"><p id="mksay" aria-live="polite">${M.lead}</p></div><div class="holes">${H.map((h, i) => `<button data-hole="${i}" class="${h.got ? 'got' : ''}${i === hole && !h.got ? ' on' : ''}" ${h.got ? 'disabled' : ''}><span class="at">${from[h.at]()}</span><span class="in">${h.got || four[i] ? icon(h.got || four[i]) : ''}</span><em>${h.ask}</em></button>`).join('')}</div><p class="sheetrow" style="justify-content:center"><button class="btn red" data-chair ${open_().some(i => four[i]) || !open_().length ? '' : 'disabled'}>${M.button} ${money()}${HELP.COST.make}</button></p><div class="bk">${own.map(x => `<button data-hold="${x}" class="${four.includes(x) ? 'on' : ''}" aria-label="${x}">${icon(x)}</button>`).join('')}</div>`];
};
const remake = t => { const y = $('body').scrollTop; $('body').innerHTML = G.pages.make()[1]; $('body').scrollTop = y; if (t) { const e = $('mksay'); e.innerHTML = t; e.style.animation = 'sw .25s'; $('body').scrollTop = 0; } };
$('body').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const q = b.dataset, S = G.S;
  if (q.hole) { hole = +q.hole; snd.pick(); if (four[hole]) four[hole] = ''; remake(); $('body').querySelector(`[data-hole="${hole}"]`)?.focus({ preventScroll: true }); }
  else if (q.hold) { const n = four.indexOf(q.hold); if (n >= 0) { four[n] = ''; hole = n; } else four[hole] = q.hold; snd.pick(BY[q.hold].fam); remake(); if (n < 0 && open_().every(i => four[i])) $('body').scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); } // up to the button, once every hole has something in it
  else if ('chair' in q) {
    const l = four.filter(Boolean), r = HELPER.make(S, l); if (!r) return; four = []; if (G.save()) return; if (r.type === 'made') { snd.coin(); G.drawPurse(); return play('wake', () => { if ($('street').hidden) return flow('wake'); G.street.look(); $('ssay').textContent = HELP.MAKE.after; }); }
    r.ok.some(n => n >= 0) ? G.bar3(r.hits, 0, .2) : snd.miss(); remake([r.text, r.putBack].filter(Boolean).map(t => `<span>${t}</span>`).join('') + (r.type === 'no' && r.fam && !r.away ? `<span>You think of something ${FAM[r.fam][1]}.</span>` : ''));
  }
  else if ('blank' in q) { if (!HELPER.take(S) || G.save()) return; G.hide(); tone(140, 0, .09, 'square', .07); tone(140, .16, .09, 'square', .07); flow(); }
});
G.on.crate = S => { const c = HELPER.crate(S); return c ? `<div class="row"><span>${CRATE}</span><div><b>${c.title}</b><small>${c.text}</small></div><button class="btn red" data-blank>${c.button}</button></div>` : ''; };

/* ---------- the bulb and its cord, beside the families in every place ---------- */
const B = el('button', 'bulb', '', { hidden: true }), K = el('button', 'cord', icon('Snake with two teeth'), { hidden: true }); $('alone').after(B, K); B.setAttribute('aria-label', C.missing.button); K.setAttribute('aria-label', C.title);
function cords() {
  const S = G.S, H = S.help, up = HELPER.nextUp(S), here = !!H && !S.wait && !S.dim, c = here && HELPER.cord(S), k = here ? `${+c.on}${+c.gone}` : ''; B.hidden = !here || c.gone; K.hidden = !here; app.classList.toggle('corded', here);
  if (!here) return; if (B.dataset.k !== k) { B.dataset.k = k; B.className = c.on ? 'on' : 'off'; B.innerHTML = bulb(c.on ? 'on' : 'off'); K.className = c.on ? 'in' : 'out'; } const dot = (e, on) => e.classList.toggle('dot', !!on); dot(B, up && up.dot && up.id === 'bulb'); dot(K, c.dot || up && up.dot && ['cord', 'lid'].includes(up.id));
}
const draw = G.on.draw; G.on.draw = () => { draw && draw(); cords(); const w = HELPER.waiting(G.S); if (w && mode !== 'wait' && mode !== 'run' && !G.staged) five(); else if (!w && mode === 'wait') stage(0); };
const dots = G.on.dots; G.on.dots = () => { dots && dots(); cords(); };
/* its page: one line, and what can be asked of it. A big moment that is owed is played first */
let say = null;
G.pages.cord = () => {
  const S = G.S, c = HELPER.cord(S), t = say || [c.say, ...c.more]; if (!say) HELPER.told(S); say = null; G.save(); setTimeout(() => { cords(); });
  return [C.title, `<div class="bench corded ${c.on ? 'on' : 'off'}"><span>${c.gone ? icon('Snake with two teeth') : bulb(c.on ? 'on' : 'off')}</span><div id="csay" aria-live="polite">${t.map((x, n) => `<p style="--n:${n}">${x}</p>`).join('')}</div>${c.kind === 'drill' && t.length > 1 ? `<span class="drill">${bulb('drill')}</span>` : ''}</div><div class="cordrow">${c.does.map(d => btn(d.id, d.button + (d.cost ? ` ${money()}${d.cost}` : ''), d.id !== 'pull')).join('')}</div>`];
};
const page = () => { const S = G.S; if (S.help.due || HELPER.stage(S) === 'lid') return flow(); snd.pick('spirit'); G.show('cord'); }; K.addEventListener('click', () => { G.drop(); G.shelve(); G.idle(); page(); });
const speak = l => { say = [].concat(l); G.show('cord'); };
async function pull() {
  const r = HELPER.pull(G.S), b = $('body').querySelector('.bench'); if (!r || G.save()) return;
  if (r.type === 'on') { tone(140, 0, .05, 'square', .08); G.draw(); if (r.due) { G.hide(); return flow(); } hello(.15); return speak(r.text); }
  $('csay').innerHTML = `<p>${r.text}</p>`; $('body').querySelector('.cordrow').innerHTML = ''; G.drop(); G.shelve(); G.idle(); await wait(calm ? 300 : 1400); tone(90, 0, .09, 'square', .1); tone(240, .02, .3, 'triangle', .1, 60); if (b.isConnected) { b.classList.replace('on', 'off'); b.firstChild.innerHTML = bulb('off'); await wait(calm ? 100 : 700); $('body').querySelector('.cordrow') && ($('body').querySelector('.cordrow').innerHTML = btn('put', C.put, 1)); } G.draw();
}
$('body').addEventListener('click', e => {
  const k = e.target.closest('[data-c]')?.dataset.c, S = G.S; if (!k) return; if (k === 'pull' || k === 'put') return pull();
  if (k === 'mirror') { const c = HELPER.cord(S).does.find(d => d.id === 'mirror'), r = HELPER.mirror(S, c.any[0]); if (!r || G.save()) return; speak(r.text); $('body').querySelector('.bench').classList.add('slow'); $('body').querySelector('.bench>span').insertAdjacentHTML('beforebegin', `<span class="glass">${icon(c.any[0])}</span>`); }
  else if (k === 'stones') { const r = HELPER.stones(S); if (!r || G.save()) return; speak(r.text); $('body').querySelector('.bench').classList.add('slow'); $('body').querySelector('.bench>span').insertAdjacentHTML('beforebegin', `<span class="glass">${bulb('stones')}</span>`); }
  else if (k === 'drill') { const r = HELPER.drill(S); if (!r || G.save()) return; if (r.type === 'poor') { snd.no(); return speak(r.text); } snd.coin(); for (let i = 0; i < 6; i++) tone(120 + i * 14, .2 + i * .08, .05, 'square', .05); G.draw(); if (r.text) speak(r.text); else G.show('cord'); }
});

/* the bulb itself. A tap: something that goes with what is in the hand, or any two. Held: the rest of it, for as long as the thumb is there */
let hold = 0, going = 0, timer = 0, swallow = 0;
const last2 = r => { if (r.pair) G.laid(r.pair); G.msg('', r.text, r.pair ? '<button class="tip" data-try>Try it</button>' : ''); };
function favour() {
  const S = G.S, id = G.sel; if (S.help.due) return flow(); if (!HELPER.on(S)) return page(); const r = HELPER.missing(S, id); if (!r || G.save()) return;
  if (r.type === 'none') { snd.pick('spirit'); G.shelve(); return G.msg('', r.text); } if (r.type === 'did') { chime(); G.made(r, r.text, HELPER.canRest(S) && !S.help.said.rest ? tip('rest', C.rest.button) : 0); buzz(10); return cords(); }
  chime(); if (r.how === 'point') { G.shelve(); G.point(r.pair); G.msg(id && r.pair.includes(id) ? id : '', r.text); } else last2(r); cords();
}
const askRest = () => G.msg('', C.rest.start, `<span class="two">${tip('go', C.rest.button)}${tip('no', C.rest.no)}</span>`);
function rest() {
  const S = G.S; if (!going) return; const r = HELPER.rest(S); if (!r) return halt(); if (G.save()) return halt();
  if (r.type !== 'did') { halt(1); if (r.type === 'one') chime(); return last2(r); }
  chime(); buzz(5); G.made(r, undefined, 1); G.msg(r.item, lineOf(S, r.item)); going = setTimeout(rest, 420);
}
function halt(quiet) { if (!going) return; clearTimeout(going); going = 0; B.classList.remove('busy'); cords(); if (!quiet) G.msg('', C.rest.stopped); }
addEventListener('pointerdown', e => { if (going && tapped && !B.contains(e.target)) halt(); }, true); // where a tap holds, a tap anywhere else lets go
const begin = () => { if (going) return; G.wake(); G.drop(); going = 1; B.classList.add('busy'); rest(); };
B.addEventListener('pointerdown', e => { if (e.button) return; swallow = 0; if (going) { swallow = 1; return halt(); } hold = e.pointerId; if (!HELPER.canRest(G.S)) return; clearTimeout(timer); timer = setTimeout(() => { swallow = 1; if (!G.S.help.said.rest) return askRest(); begin(); }, 420); });
const letGo = () => { clearTimeout(timer); if (!tapped) halt(); }; for (const k of ['pointerup', 'pointercancel', 'pointerleave']) B.addEventListener(k, letGo); addEventListener('blur', () => { clearTimeout(timer); halt(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(timer); halt(); } });
B.addEventListener('contextmenu', e => e.preventDefault()); B.addEventListener('click', e => { if (swallow) { swallow = 0; return; } going ? halt() : favour(); });
B.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && e.repeat) e.preventDefault(); });
$('msg').addEventListener('click', e => { const k = e.target.closest('[data-c]')?.dataset.c, S = G.S; if (!k) return; e.stopPropagation(); snd.pick(); if (k === 'rest') return S.help.said.rest ? begin() : askRest(); if (k === 'go') { S.help.said.rest = 1; G.save(); G.msg('', C.rest.hold); if (tapped || e.detail === 0) begin(); } if (k === 'no') G.msg('', C.rest.stopped); if (k === 'two') $('shelf').scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });

/* a customer, tapped with empty hands */
G.on.mind = i => {
  const S = G.S; if (!HELPER.on(S)) return false; const v = S.vis[i], r = HELPER.mind(S, i); if (!r) return false; if (G.save()) return true; const name = person(v.p).name; G.shelve();
  if (r.type === 'served') { chime(); G.helped(r.to); G.msg('', r.text, dim(`+${r.c}`)); return true; } if (r.type !== 'thing') { G.msg(name, r.text); return true; }
  chime(); if (r.how === 'point') { G.point([r.item]); G.msg(r.item, r.text); } else { G.grab(r.item, G.homeOf(r.item)); G.msg(r.item, r.text); } return true;
};
/* the stranger, who comes about one thing only */
G.on.cup = i => {
  const S = G.S, v = S.vis[i], r = HELPER.sit(S); if (!r || G.save()) return; snd.pick(); const e = $('folk').children[i], name = S.nob ? 'Nobody' : person(v.p).name, leave = t => { e._p = v.p; G.bubble(i, t, 1); G.going(i, 1500 + 190 * t.split(' ').length); };
  if (r.type === 'table') return flow(); if (r.type === 'tow') return G.on.go(r.to, () => { const q = HELPER.sit(G.S); G.save(); if (q && q.due) flow(); }); if (r.type === 'ask') { G.drawVisitor(i); return G.msg(name, r.text); } leave(r.text || v.text); if (r.text) G.msg(name, r.text);
};

/* ---------- the stone that rings, the two of them on the shelf, and what they ask ---------- */
let rang = 0, near = 0, quiet = 0; const ringing = () => { for (let i = 0; i < 3; i++) for (let k = 0; k < 5; k++) tone(k % 2 ? 660 : 784, i * .95 + k * .075, .07, 'sine', .07); };
G.on.after = () => { const S = G.S; cords(); if (HELPER.rings(S) && (!rang || ++rang % 5 === 0)) { rang = rang || 1; setTimeout(() => { if (!HELPER.rings(G.S)) return; ringing(); buzz([60, 90, 60]); const m = $('msg'), h = m.querySelector('h2'), p = m.querySelector('p'); G.msg(h ? h.innerHTML : '', p ? p.innerHTML : '', dim(HELP.CALL.rings)); G.drawShelf(); }, calm ? 0 : 500); } };
G.on.idle = () => {
  const S = G.S, a = HELPER.ask(S); if (S.wait) return false; if (!S.help) return nudge(); if (HELPER.rings(S)) return G.msg('', HELP.CALL.rings, dim(HELP.CALL.line)), true; if (a) { G.msg('', a.text); if (a.hint.length) G.point(a.hint); return true; }
  if (HELPER.stage(S) === 'on' && !S.help.did) return G.msg('', C.how), true; if (HELPER.stage(S) === 'after' && S.help.day !== day()) return G.msg('', HELP.SHOWN.ask), true; return nudge();
};
// Every other time the shop has nothing to say, it says where something is waiting
const nudge = () => { const up = HELPER.nextUp(G.S), t = up && up.dot && !G.S.dim && HELP.NEXT[up.id]; if (!t || ++quiet % 2 === 0) return false; G.msg('', t); return true; };
// The question they have asked stays in the tray until it has been answered, whatever else is said there
G.on.still = (p, tip) => { const a = HELPER.ask(G.S); return a && !`${p}${tip}`.includes(a.text) ? `<p class="ask">${a.text}</p>` : ''; };
G.on.tell = (id, tell) => { const S = G.S; if (id !== 'AGI') { if (!HELPER.ask(S)) return false; tell('', HELP.ASK.hold); return true; } const m = HELPER.mark(S, id); tell('', HELPER.look(S), m ? `<button class="tip" data-c="two"><span>${icon('AGI')}</span><em>${m}</em></button>` : ''); return true; };
const answered = r => { const S = G.S; if (G.save()) return; if (r.due) { snd.pick('spirit'); G.drop(); return flow(); } G.drop(); if (r.type === 'yes') { hello(0); G.msg('', r.text.join(' '), `<p class="ask">${r.next}</p>`); } else { const q = HELPER.ask(S); if (r.type === 'no') snd.no(); G.msg('', r.text, r.type === 'no' && q ? `<p class="ask">${q.text}</p>` : ''); } G.point(r.hint || []); };
G.on.take = (id, from) => { // a tap on the shelf, before anything else is made of it
  const S = G.S, held = G.sel; if (id !== 'Flat black stone' && HELPER.rings(S) && !near) { near = 1; setTimeout(() => HELPER.rings(G.S) && G.bring('Flat black stone'), calm ? 0 : 260); } // the first tap after it has begun brings the shelf to it
  if (id === 'Flat black stone' && HELPER.rings(S)) { if (!HELPER.answer(S) || G.save()) return true; tone(880, 0, .06, 'sine', .1); flow(); return true; }
  const other = id === 'AGI' ? held : held === 'AGI' ? id : null; if (id !== 'AGI' && held !== 'AGI') return false; if (HELPER.ask(S)) { const r = HELPER.hold(S, other === 'AGI' ? null : other); if (r) answered(r); return true; }
  if (HELPER.stage(S) === 'after' && other && other !== 'AGI') { const r = HELPER.show(S, other, day()); if (!r || G.save()) return true; G.drop(); if (r.type === 'yes') chime(); else snd.no(); G.msg(r.type === 'yes' ? other : '', [].concat(r.text).join(' ')); return true; } return false;
};

/* ---------- No: the stiff button ---------- */
const N = el('button', 'nolast', `<b>${HELP.TWO.no}</b>`, { hidden: true }); N.className = 'stiff'; $('wells').append(N);
G.on.hand = sel => { const S = G.S, on = sel === 'AGI' && !!S.two && !S.wait; if (N.hidden === on) { N.hidden = !on; $('wells').classList.toggle('stiffly', on); } };
// It takes three seconds against the thumb. A tap only makes it give a little
function stiff(b, tell, done) {
  let q = 0, on = 0, raf = 0, t0 = 0, last = 0, over = 0; const show = () => b.style.setProperty('--in', q.toFixed(3));
  const tick = t => { const dt = Math.min(.05, (t - last) / 1000); last = t; const easy = G.S.help && G.S.help.sat; if (over) return; q = Math.max(0, Math.min(1, q + (on ? dt / (easy ? .25 : 3) : -dt * 2.2))); if (on && !easy) hum(196 - q * 98); show(); if (q >= 1) { over = 1; hum(null); tone(70, 0, .16, 'square', .16, 48); buzz([50]); free(); done(); setTimeout(() => { over = q = on = 0; show(); }, 900); return; } if (on || q) raf = requestAnimationFrame(tick); else raf = 0; };
  const free = grip(b, () => { if (over) return false; G.wake(); on = 1; t0 = last = performance.now(); q = Math.max(q, .06); show(); tone(210, 0, .03, 'square', .07); if (!raf) raf = requestAnimationFrame(tick); }, () => { on = 0; hum(null); if (over) return; tone(260, 0, .03, 'square', .05); const s = performance.now() - t0; if (!raf) raf = requestAnimationFrame(tick); tell(s < 450 ? next('stiff', C.stiff) : C.stiff[1]); });
}
function no() { const S = G.S, r = HELPER.no(S); if (!r || G.save()) return; if (!r.due) return stop1(() => G.msg('', r.text)); stop1(() => { G.drop(); flow(); }); }
stiff(N, t => G.msg('', t), no);

/* ---------- the last mix. Both of them on a stage of their own, the same one for a tap, a drag and a key ---------- */
const L = el('section', 'last', '', { hidden: true }); $('scene').before(L); let mode = '', gap = 0;
const under_ = on => { for (const e of app.querySelectorAll(':scope>:is(header,#stall,#tray,#row,#shelf,nav)')) e.inert = on; }; // what lies under it cannot be reached with a key either
function stage(name, html = '') { // '' takes it away
  if (!name) { if (!mode) return; mode = ''; under_(false); hum(null); app.classList.remove('hushed', 'running', 'waiting'); L.classList.remove('on'); G.sky('last', ''); const e = L; setTimeout(() => { if (mode) return; e.hidden = true; e.innerHTML = ''; e.className = ''; }, calm ? 0 : 320); return; }
  mode = name; under_(true); L.innerHTML = html; L.className = name; L.hidden = false; void L.offsetWidth; L.classList.add('on');
}
const stop1 = then => { if (mode !== 'stop') return then(); G.backs(); stage(0); then(); };
function putBack() { if (mode !== 'stop') return; stop1(() => { G.drop(); G.idle(); }); }
async function stop(at, twin = 0) {
  const S = G.S; if (!HELPER.pair(S, 'AGI', 'AGI') || mode) return; const t = [...$('grid').querySelectorAll('.t[data-id=AGI]')], a = $('w0').getBoundingClientRect(), b = (t[twin ? 0 : 1] || t[0]).getBoundingClientRect(), w = innerWidth; G.breath(0); tone(196, 0, .5, 'triangle', .1, 60);
  stage('stop', `<div class="two"><div class="still">${bulb(twin ? 'on' : 'city')}</div><button class="yours" aria-label="${HELP.TWO.push}">${bulb(twin ? 'city' : 'on')}</button></div><p id="stsay" aria-live="polite"></p><div class="ways"><button class="stiff" id="stno"><b>${HELP.TWO.no}</b></button><button id="stpush" class="btn">${HELP.TWO.push}</button></div>`);
  app.classList.add('hushed'); G.backs(putBack); gap = 0; lean(0, 0); const s = L.querySelector('.still'), y = L.querySelector('.yours'), glide = (e, r) => { if (calm) return; const q = e.getBoundingClientRect(); e.animate([{ transform: `translate(${r.left + r.width / 2 - q.left - q.width / 2}px,${r.top + r.height / 2 - q.top - q.height / 2}px) scale(${46 / q.width})` }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.3,.7,.2,1)' }); }; glide(s, b); glide(y, a);
  const tell = t => { const e = $('stsay'); if (e) { e.textContent = t; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'sw .3s'; } }; bind(y, tell); bind($('stpush'), tell); stiff($('stno'), tell, no); L.classList.toggle('keys', calm || at === null || !matchMedia('(pointer:coarse)').matches);
  if (S.help && S.help.tried) { y.focus({ preventScroll: true }); return; } L.classList.add('first'); await wait(calm ? 400 : 1500); if (mode !== 'stop') return; // it stops by itself, half way
  scene(dressed('stop', HELP.SCENES.stop(S)), () => { HELPER.tried(S); G.save(); L.classList.remove('first'); y.focus({ preventScroll: true }); });
}
G.on.last = stop; const lean = (x, y) => { L.style.setProperty('--dx', x + 'px'); L.style.setProperty('--dy', y + 'px'); }, close = () => { L.style.setProperty('--gap', gap.toFixed(4)); L.style.setProperty('--shake', (calm ? 0 : gap ? 1 + gap * 4 : 0).toFixed(2) + 'px'); };
let pushing = 0;
function bind(e, tell) {
  let raf = 0, last = 0, t0 = 0, x0 = 0, y0 = 0, said = 0, top = 0, on = 0;
  const tick = t => {
    raf = 0; if (mode !== 'stop') return; const dt = Math.min(.05, (t - last) / 1000), was = gap; last = t; gap = on ? Math.min(1, Math.max(gap + dt / 3, Math.min(.07, gap + dt * .6))) : gap < .07 && gap < top && top < .07 ? Math.min(.07, gap + dt * .6) : Math.max(0, gap - dt * 1.5); top = Math.max(top, gap); if (gap >= .07) top = 1;
    for (const [n, q] of [[0, 1 / 3], [1, 2 / 3], [2, .999]]) if (was < q && gap >= q) hello(0, 0, .16, n), hello(0, 4, .1, n); if (on) hum(98 * 4 ** gap); close();
    if (gap >= 1) { on = pushing = 0; hum(null); free(); return over(tell); } if (on || gap > 0) raf = requestAnimationFrame(tick); else { L.classList.remove('held'); pushing = 0; }
  }, run = () => { last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); };
  const free = grip(e, () => { if (mode !== 'stop' || L.classList.contains('first') || pushing) return false; G.wake(); pushing = on = 1; top = 0; t0 = performance.now(); x0 = null; L.classList.add('held'); buzz([12]); run(); }, () => { if (!on) return; on = 0; hum(null); lean(0, 0); if (gap > .25) { said++; tell(next('slip', HELP.STOP.slips)); tone(300, 0, .5, 'triangle', .08, 90); } top = gap; run(); });
  e.addEventListener('pointermove', p => { if (!on) return; if (x0 === null) { x0 = p.clientX; y0 = p.clientY; } const c = v => Math.max(-24, Math.min(24, v / 4)); lean(c(p.clientX - x0), c(p.clientY - y0)); });
}
L.addEventListener('click', e => { if (mode === 'stop' && !L.classList.contains('first') && !e.target.closest('button') && gap === 0) putBack(); }); // beside them: they go back on the shelf
addEventListener('keydown', e => { if (e.key === 'Escape' && mode === 'stop' && !G.staged) { e.preventDefault(); e.stopImmediatePropagation(); if (!L.classList.contains('first')) putBack(); } }, true);
function over(tell) {
  const S = G.S, r = HELPER.push(S); if (!r) return putBack(); if (r.type === 'held') { gap = .99; close(); const back = t => { gap = Math.max(0, gap - .03); close(); gap > 0 ? requestAnimationFrame(back) : L.classList.remove('held'); }; requestAnimationFrame(back); G.save(); return tell(r.text); }
  G.save(); G.backs(); buzz([80, 40, 200]); run(); // from here on it has happened, whatever becomes of the page
}

/* ---------- fourteen seconds. All of it on copies that lie over the shop: nothing in it is touched ---------- */
async function run() {
  const R = HELP.RUN, S = G.S, t0 = performance.now(), at = ms => wait(Math.max(0, t0 + ms - performance.now())), alive = () => mode === 'run' && L.isConnected, b0 = app.getBoundingClientRect(), pick_ = l => l[Math.random() * l.length | 0]; mode = 'run';
  const line = $('stsay'); L.classList.add('done'); let t = 300; for (const q of R.talk) { await at(t); if (!alive()) return; line.textContent = q.text; line.style.animation = 'none'; void line.offsetWidth; line.style.animation = 'sw .3s'; if (q.motif) { hello(0); hello(1.1, 4); } t += q.hold; }
  await at(t); if (!alive()) return; G.drop(); const view = $('shelf').getBoundingClientRect(), tiles = [...$('grid').children].filter(e => { const r = e.getBoundingClientRect(); return e.classList.contains('t') && r.bottom > view.top + 20 && r.top < view.bottom - 20; }), put = (e, cls = '') => { const r = e.getBoundingClientRect(), c = e.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); if (e.id) { const s = getComputedStyle(e); for (const k of ['display', 'alignItems', 'alignContent', 'justifyContent', 'gap', 'padding', 'border', 'borderRadius', 'background', 'color', 'font', 'fontVariantNumeric', 'textAlign', 'boxShadow']) c.style[k] = s[k]; const f = e.querySelector('p'); if (f) c.style.fontSize = getComputedStyle(f).fontSize; } const w = document.createElement('div'); w.className = 'copy ' + cls; w.style.cssText = `left:${r.left - b0.left}px;top:${r.top - b0.top}px;width:${r.width}px;height:${r.height}px`; w.append(c); return w; };
  const T = tiles.map(e => put(e, 'ct')), V = [...$('folk').children].map(e => put(e, 'cv')), P = put($('purse'), 'cp'), M = put($('msg'), 'cm'); Object.assign(P.style, { left: 'auto', right: b0.right - $('purse').getBoundingClientRect().right + 'px', width: 'auto' }); if (tiles.length) { const clip = document.createElement('div'); clip.className = 'cshelf'; clip.style.cssText = `left:${view.left - b0.left}px;top:${view.top - b0.top}px;width:${view.width}px;height:${view.height}px`; T.forEach(c => { c.style.left = parseFloat(c.style.left) - view.left + b0.left + 'px'; c.style.top = parseFloat(c.style.top) - view.top + b0.top + 'px'; clip.append(c); }); L.innerHTML = ''; L.append(clip, ...V, P, M); } else { L.innerHTML = ''; L.append(...V, P, M); }
  const pics = [...new Set(tiles.map(e => e.dataset.id))].filter(x => BY[x]).map(icon).concat(bulb('rsi'), bulb('rsi')), glyph = () => Array.from({ length: 3 + Math.random() * 6 | 0 }, () => pick_([...R.glyphs])).join('');
  L.insertAdjacentHTML('beforeend', `<div class="word" role="alert"><b>${R.word}</b><p>${BY.RSI.line}</p></div>`); L.className = 'run on'; app.classList.add('running'); tone(98, 0, 1.6, 'sine', .14); await at(t += 1900); if (!alive()) return; L.querySelector('.word').classList.add('gone'); app.classList.remove('hushed');
  const tell = x => { const m = M.firstChild; m.className = ''; m.innerHTML = `<p>${x}</p>`; }, state = new Map(), turned = (c, quick) => { if (!c) return; const n = (state.get(c) || 0) + 1, k = c.firstChild; state.set(c, n); const set = () => { k.className = 't' + (n === 1 ? ' small' : ' sign'); k.innerHTML = `<span>${n % 3 === 1 ? bulb('rsi') : pick_(pics)}</span><span>${n === 1 ? R.small : glyph()}</span>`; }; if (calm || quick) return set(); k.animate([{ transform: 'none' }, { transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 300, easing: 'ease-in-out' }); setTimeout(set, 150); };
  const thank = (n = Math.random() * V.length | 0) => { const v = V[n]; if (!v) return; const s = v.querySelector('.say'); s.textContent = next('thanks', R.thanks); s.classList.remove('much', 'most'); s.style.fontSize = ''; s.style.animation = 'none'; void s.offsetWidth; s.style.animation = calm ? '' : 'sw .2s'; tone(1320, 0, .05, 'square', .03); };
  let coins = S.coins || 7; const count = () => { coins = coins * 3 + 11; const e = P.querySelector('span:last-child') || P.firstChild; e.textContent = String(coins).replace(/\D/g, '').slice(0, 14); }; const free = T.slice().sort(() => Math.random() - .5); let k = 0;
  touch = e => { // too late, every time
    const c = document.elementsFromPoint(e.clientX, e.clientY), tile = c.find(x => x.closest?.('.ct'))?.closest('.ct'), v = c.find(x => x.closest?.('.cv'))?.closest('.cv'); tone(180, 0, .05, 'triangle', .09); const k = K.getBoundingClientRect(); if (e.clientX > k.left - 6 && e.clientX < k.right + 6 && e.clientY > k.top - 6 && e.clientY < k.bottom + 6) return tell(R.cord); if (tile) { turned(tile, 1); return tell(next('late', R.taps)); } if (v) return thank(V.indexOf(v)); if (c.some(x => x.closest?.('.cp'))) return count(); tell(next('late', R.taps));
  };
  tell(R.taps[2]); const steps = [[1, 0], [2, 900], [4, 1700], [8, 2400], [16, 3000], [32, 3600]], begun = t; for (const [n, ms] of steps) { await at(begun + ms); if (!alive()) return; for (let i = 0; i < n; i++) { const c = free.length ? free[k++ % free.length] : null; setTimeout(() => alive() && turned(c), i * Math.min(60, 420 / n)); } chime(); if (n > 1) thank((n / 2) % 3 | 0); if (n > 2) count(); if (n === 8) tell(R.ears); if (n === 16) tell(R.till); }
  await at(begun + 4300); if (!alive()) return; count(); count(); await at(begun + 4700); if (!alive()) return; touch = null; L.classList.add('quiet'); tell(R.still); await at(Math.max(R.ms - 200, begun + 6600)); if (!alive()) return; for (let i = 0; i < 11; i++) tone(90 + Math.random() * 60, i * .085, .05, 'square', .06); touch = null;
  five(1);
}
let touch = null; L.addEventListener('pointerdown', e => { if (mode === 'run' && touch) { e.preventDefault(); touch(e); } });

/* ---------- five minutes, by the clock of the phone ---------- */
let beat = 0, lock = null, spoke = 0;
const awake = () => { try { if (!lock && navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { lock = l; l.addEventListener('release', () => { lock = null; }); if (mode !== 'wait') l.release(); }).catch(() => {}); } catch (e) {} };
function five(first) {
  const S = G.S, w = HELPER.waiting(S); if (!w) return; const own = x => S.got[x] || (S.at.home || {}).got && S.at.home.got[x], face = own('Clock with a belt') && !own('Clock with two faces') ? 'belted' : 'face2'; G.hide(); G.drop(); G.backs(); G.breath(0); G.drawPurse(); document.documentElement.classList.remove('first');
  app.classList.add('waiting'); stage('wait', `<span class="front" style="background-image:url(${SCENES.shutter})"><span class="note hand">Back in<br>5 minutes<br>M.</span></span><button class="clock ${face}" aria-label="Clock">${icon(face === 'face2' ? 'Clock with two faces' : 'Clock with a belt')}<span class="dial"><i class="h"></i><i class="m"></i><i class="s"></i></span></button><div class="wsay"><p id="wtsay" aria-live="polite"></p></div><button id="wset">Settings</button>`);
  spoke = 0; lastSec = -1; clearInterval(beat); beat = setInterval(secs, 200); secs(1); if (first) fall(); else if (w.ms < 6e4 && !w.done) tellw(HELP.SHUT.first);
}
// They come down over the shop, then there is a note, and then the clock starts
async function fall() {
  const T = HELP.SCENES.shut, on = () => mode === 'wait' && !!L.querySelector('.front'), cl = (...c) => L.classList.add(...c); app.classList.remove('waiting'); app.classList.add('shutting'); L.style.transition = 'none'; cl('falling'); void L.offsetWidth; L.style.transition = ''; cl('down'); await wait(calm ? 0 : 960); app.classList.remove('shutting'); if (!on()) return; app.classList.add('waiting'); tone(66, 0, .3, 'triangle', .3, 50); buzz([40]);
  tellw(T[0].text); await wait(3000); if (!on()) return; cl('told'); tellw(T[1].text); await wait(2600); if (!on()) return; L.classList.remove('falling', 'down', 'told'); tellw(HELP.SHUT.first); strike();
}
const tellw = t => { const e = $('wtsay'); if (!e || !t && e.textContent === '') return; if (!t) return; e.textContent = t; e.parentNode.classList.add('full'); e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'sw .3s'; }, strike = () => { tone(392, 0, 1.8, 'sine', .16); tone(784, 0, 1.1, 'sine', .05); };
let lastSec = -1;
function secs(quiet) {
  if (mode !== 'wait') { clearInterval(beat); if (lock) lock.release().catch(() => {}); if (document.title.startsWith('14:')) document.title = 'Mud and Sundry'; return; } const w = HELPER.waiting(G.S); if (!w) return stage(0); const ms = Math.min(w.ms, HELP.SHUT.ms), s = Math.floor(ms / 1000); if (s === lastSec) return; const was = lastSec; lastSec = s; const c = L.querySelector('.clock'); if (!c) return;
  c.style.setProperty('--s', s * 6 + 'deg'); c.style.setProperty('--m', s / 10 + 'deg'); document.title = `14:0${Math.floor(s / 60)}`; if (document.hidden) return; // in one go when it is looked at again
  const heard = G.ac && G.ac.state === 'running'; // a page that nobody has touched yet cannot make a sound, and must not save them up
  if (!w.done) { if (heard) tone(s % 2 ? 1500 : 1250, 0, .02, 'square', .018); if (s % 60 === 0 && s && was >= 0 && heard) strike(); if (s >= 240 && !spoke) { spoke = 1; if (s < 246 || was >= 0) tellw(HELP.SHUT.four); } } else if (!c.classList.contains('stopped')) { c.classList.add('stopped'); if (was >= 0 && heard) strike(); $('wtsay').textContent = ''; $('wtsay').parentNode.classList.remove('full'); if (lock) lock.release().catch(() => {}); }
}
function knock(e) {
  const S = G.S, w = HELPER.waiting(S); if (!w || G.staged || L.classList.contains('falling')) return; const c = e.target.closest?.('.clock'), hit = c || L.querySelector('.front'); G.wake(); if (w.quiet) return HELPER.tap(S); awake();
  if (w.over) return end(); if (c) tone(900, 0, .05, 'sine', .08); else tone(92, 0, .1, 'triangle', .3, 60); if (!calm) { hit.classList.remove('knock'); void hit.offsetWidth; hit.classList.add('knock'); } const t = HELPER.tap(S); G.save(); tellw(t);
}
function end() { // nobody comes
  clearInterval(beat); beat = 0; if (lock) lock.release().catch(() => {}); scene(HELP.SCENES.new.map(drawn), () => { const n = HELPER.reopen(G.S); if (!n) return five(); document.title = 'Mud and Sundry'; stage(0); G.turn(n); G.save(); G.drawPurse(); });
}
L.addEventListener('pointerdown', e => { if (mode !== 'wait') return; if (e.target.closest('#wset')) return; e.preventDefault(); knock(e); }); L.addEventListener('click', e => { if (mode !== 'wait') return; if (e.target.closest('#wset')) { snd.pick(); return G.show('more'); } if (e.detail === 0) knock(e); });
addEventListener('keydown', e => { if (mode === 'wait' && !G.open && !G.staged && e.target === document.body && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) knock({ target: L }); } });
document.addEventListener('visibilitychange', () => { if (mode === 'wait' && !document.hidden) { secs(1); if (lock === null && !HELPER.waiting(G.S)?.done) awake(); } });

/* ---------- the hole behind the new shop, and the way between the two ---------- */
const P = $('pit'), PX = 24; let dug = 0, digs = 0, dlast = 0, spade = null;
function under() {
  const S = G.S, u = HELPER.under(S); if (!u) return; if (u.open) return between(); G.backs(shut);
  P.className = 'near'; P.innerHTML = `<div id="ground"><div class="top"></div>${GROUND.slice(0, 1).map(g => `<div class="lay" style="top:0;height:${HELP.UNDER.depth * PX + 900}px;background:${g.col}"><i class="gp grass" style="background-position:0 0"></i></div>`).join('')}<div class="awn" style="top:${HELP.UNDER.depth * PX}px"></div><div id="shaft"></div></div><div id="tool">${icon('Spade')}</div><h2 id="deep"></h2><div id="pbox"><p id="psay" aria-live="polite"></p><button id="uhold">Hold to dig</button><button id="uup">Go up</button></div>`;
  P.hidden = false; void P.offsetWidth; P.classList.add('on'); dug = u.at; sink(); psay(u.at ? HELP.UNDER.dig[u.at - 1] : ''); spade = grip($('uhold'), () => { if (HELPER.under(G.S).open) { setTimeout(between); return false; } G.wake(); dlast = performance.now(); P.classList.add('digging'); cancelAnimationFrame(digs); digs = requestAnimationFrame(shovel); }, () => { cancelAnimationFrame(digs); P.classList.remove('digging'); G.save(); }); $('uup').addEventListener('click', shut); $('uhold').focus({ preventScroll: true });
}
const psay = t => { $('psay').innerHTML = '<span></span>'; $('psay').firstChild.textContent = t; }, sink = () => { const g = $('ground'); if (!g) return; g.style.transform = `translate3d(0,${P.clientHeight * .44 - dug * PX}px,0)`; $('shaft').style.height = dug * PX + 'px'; $('deep').innerHTML = `${Math.floor(dug)}<small>spades down</small>`; g.querySelector('.awn').classList.toggle('seen', dug >= HELP.UNDER.depth - 1); };
function shovel(t) {
  const S = G.S, dt = Math.min(.05, (t - dlast) / 1000), n = Math.floor(dug); dlast = t; dug = Math.min(HELP.UNDER.depth, dug + dt * 3); if (Math.floor(dug) > n) { const r = HELPER.digUnder(S); G.save(); psay(r.text); tone(130 - n * 5, 0, .08, 'square', .08); if (n === 3 || n === 4) tone(1500, .02, .12, 'triangle', .07); if (n >= 7) tone(80, 0, .3, 'triangle', .2, 60); buzz([8]); if (r.open) { sink(); spade(); $('uhold').textContent = HELP.UNDER.go; $('uhold').classList.add('go'); return; } } sink(); digs = requestAnimationFrame(shovel);
}
function shut() { cancelAnimationFrame(digs); G.backs(); P.classList.remove('on'); setTimeout(() => { P.hidden = true; P.innerHTML = ''; P.className = ''; }, calm ? 0 : 300); G.save(); G.draw(); }
function between() { const o = HELPER.swap(G.S); if (!o) return; if (!P.hidden) { G.backs(); P.classList.remove('on'); setTimeout(() => { P.hidden = true; P.innerHTML = ''; P.className = ''; }, calm ? 0 : 300); } for (let i = 0; i < 4; i++) tone(110 + i * 12 * (o.down ? -1 : 1), i * .12, .09, 'triangle', .2); G.turn(o); G.save(); rang = 0; if (o.help && o.help.due) return flow(); G.msg('', HELP.UNDER.nod); }

/* ---------- the lid. A finger over the wood writes a letter for every bit of the way, a tap writes a word ---------- */
function write() {
  const T = HELP.LID.text, words = T.match(/\w+|\./g), ends = []; let i = 0; for (const w of words) { i = T.indexOf(w, i) + w.length; ends.push(i); } let n = 0, way = 0, x = 0, y = 0, on = 0, moved = 0, part = 0, held = 0, t0 = 0, raf = 0; const S = G.S; G.drop(); G.backs();
  stage('lid', `<div class="board${SCENES.lid ? ' painted' : ''}" role="button" tabindex="0" aria-label="${HELP.LID.ask}"${SCENES.lid ? ` style="background-image:url(${SCENES.lid})"` : ''}><p class="hand" aria-hidden="true">${T.split(' ').map(w => `<span>${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ')}</p><span class="print"></span></div><p id="ldsay" aria-live="polite">${HELP.LID.ask}</p>`);
  const b = L.firstChild, l = [...b.querySelectorAll('i')], big = [...T].map((c, k) => c === ' ' ? null : k).filter(k => k !== null), tell = t => { const e = $('ldsay'); e.textContent = t; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'sw .3s'; };
  const upto = k => { while (n < T.length && n < k) { const at = big.indexOf(n); if (at >= 0) l[at].classList.add('on'); n++; } if (n === T.length && !part) { part = 1; setTimeout(slide, calm ? 200 : 700); } }, scratch = () => tone(1700 + Math.random() * 700, 0, .045, 'sawtooth', .012);
  const word = () => { if (part) return; const e = ends.find(k => k > n); if (!e) return; const go = () => { if (n >= e || !b.isConnected) return; upto(n + 1); while (T[n] === ' ' && n < e) n++; scratch(); if (n < e) setTimeout(go, 34); }; calm ? upto(e) : go(); };
  const slide = () => { if (!b.isConnected) return; part = 2; b.classList.add('loose'); tone(120, 0, .7, 'sawtooth', .03, 80); tell(HELP.LID.thumb); };
  const press = t => { if (!held || part !== 2) return; const q = Math.min(1, (t - t0) / 2000); b.style.setProperty('--q', q.toFixed(3)); if (q >= 1) return done(); raf = requestAnimationFrame(press); }, down = (px, py) => { held = 1; gripped = { e: b, stop: up }; t0 = performance.now(); b.classList.add('pressed'); b.style.setProperty('--px', px + 'px'); b.style.setProperty('--py', py + 'px'); raf = requestAnimationFrame(press); }, up = () => { if (part !== 2 || !held) return; held = 0; gripped = null; cancelAnimationFrame(raf); b.classList.remove('pressed'); b.style.setProperty('--q', 0); };
  const done = async () => { part = 3; held = 0; gripped = null; const p = b.querySelector('.print'); p.innerHTML = bulb('thumb'); b.classList.remove('loose', 'pressed'); b.classList.add('done'); buzz([40]); tone(110, 0, .14, 'triangle', .26, 70); tell(HELP.LID.done); if (!HELPER.lid(S, day()) || G.save()) return stage(0); await wait(calm ? 1400 : 2200); if (mode === 'lid') { stage(0); flow(); } };
  b.addEventListener('pointerdown', e => { e.preventDefault(); if (on) return; const r = b.getBoundingClientRect(); if (tapped && part === 2 && held) return up(); on = e.pointerId; x = e.clientX; y = e.clientY; way = moved = 0; try { b.setPointerCapture(on); } catch (_) {} if (part === 2) down(e.clientX - r.left, e.clientY - r.top); });
  b.addEventListener('pointermove', e => { if (e.pointerId !== on || part) return; const d = Math.hypot(e.clientX - x, e.clientY - y); x = e.clientX; y = e.clientY; way += d; moved += d; while (way >= 12 && !part) { way -= 12; do upto(n + 1); while (T[n - 1] === ' ' && n < T.length); scratch(); } });
  for (const k of ['pointerup', 'pointercancel']) b.addEventListener(k, e => { if (e.pointerId !== on) return; on = 0; if (!part && moved < 8 && k === 'pointerup') word(); if (!tapped) up(); }); b.addEventListener('contextmenu', e => e.preventDefault()); for (const k of ['blur']) addEventListener(k, up);
  b.addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (e.repeat) return; if (!part) return word(); if (part === 2) tapped && held ? up() : down(b.clientWidth * .8, b.clientHeight * .7); }); b.addEventListener('keyup', e => { if ((e.key === ' ' || e.key === 'Enter') && !tapped) up(); }); b.focus({ preventScroll: true });
}

/* ---------- in the book ---------- */
const pictures = G.on.pictures; G.on.pictures = S => {
  const H = HELP.HUNG, had = { stone: S.seen.stone > 1, seat: S.seen.seat, crate: S.lid }; return (pictures ? pictures(S) || '' : '') + Object.keys(H).filter(k => had[k] && SCENES[k] && home(S)).map(k => `<h3>${H[k]}</h3><button class="hung" data-hung="${k}" aria-label="${H[k]}" style="background-image:url(${SCENES[k]})">${k === 'crate' ? label(S.lid) : ''}</button>`).join('') + (S.fate === 'rsi' && S.down && S.help.due !== 'old' ? `<p class="hand card" style="margin-top:14px">Back in 5 minutes. M.</p>` : '');
};
$('grid').addEventListener('pointerdown', () => G.ac, { passive: true });

/* ---------- when the shop is opened ---------- */
const begin_ = G.on.begin; G.on.begin = () => { rang = near = 0; if (HELPER.waiting(G.S)) return five(); begin_(); resume(); };
function resume() {
  const S = G.S, hi = G.greet || ''; G.greet = ''; if (HELPER.waiting(S)) return five(); if (!$('shut').hidden || G.locked) return; if (S.help && S.help.due || HELPER.stage(S) === 'lid') return flow();
  const u = HELPER.under(S), dig = u && u.side === 'new' && !u.open, ring = HELPER.rings(S), more = dig ? u.text : ring ? HELP.CALL.rings : ''; if (ring) rang = 1;
  if (hi) { if (more || G.on.still()) G.msg('', hi, dim(more)); } else if (dig) G.msg('', more); else G.on.idle(); // what the shop says when it is opened comes first, and nothing in here takes its place
}
G.cord = { draw: cords, open: page, resume, play, flow, stop, run, wait: five, under, write, hello, no, putBack, get mode() { return mode; }, get gap() { return gap; } };
G.on.draw(); resume(); // the shop has been drawn already, and has said good morning
}
