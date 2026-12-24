// The last hours. All words, prices and tables for the helper, the table, the deep drill, the call, the last mix, the five minutes, the two shops and the lid.
// Nothing in here is met before the night is done. Rules are in engine.js (HELPER), the screens in cord.js. The table itself is TABLE(S) in kin.js.
// Order when the hand is taken away: early or stop, then No, seat(S, early), the questions in ASK, chairs, lid, the writing (LID), after.
// A scene is a list of steps or a function of the save that gives one. Steps are what scene() and dressUp take, and eight more keys: last (a name in CELL), motif (1: the three notes, 2: two voices a third apart), item (the icon of a thing),
// captain (his face), clock (the player turns the hand, see CLOCK), rule ('old': the lid of the crate, and its second half comes up while the card is there), label (the crate with LID.to and LID.day of the day).
// {a} {b} {n} {place} are filled in by the rules or by the screen, and only where a comment says so.
// How it talks: helpful, polite, short forms, always about you or about something it has done for you. It has no idea that anything is wrong. The stranger is the only one here without short forms. See VOICE.md
if (typeof module !== 'undefined') Object.assign(globalThis, require('./asks.js')); // which brings everything before it, also when a place is missing
const HELP = (() => {
  const all = S => [S, ...Object.values(S.at || {})], sum = (S, f) => all(S).reduce((n, s) => n + (+f(s) || 0), 0), at = (S, p) => S.place === p ? S : (S.at || {})[p] || {}, away = S => Object.keys(S.at || {}).filter(p => PLACE[p] && S.at[p].got);
  const IN = { home: 'in the village', city: 'in the city', sea: 'at sea', night: 'in the night' }, FEW = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], num = n => FEW[n] || String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const low = x => /^(Monday|Thursday|Father|Mother|Sundry|Aunt Inger|North Pole|St Elmo|Davy Jones|Big Bang|Milky Way|[A-Z]{2})/.test(x) ? x : x[0].toLowerCase() + x.slice(1), put = (t, x) => typeof say === 'function' ? say(t, x) : t.replace(/the \{x\}/g, /^(The|A|An) /.test(x) ? low(x) : 'the ' + low(x)).replace(/\{x\}/g, low(x));
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], hours = S => S.gone && S.gone.max ? S.gone.max / 36e5 : 0, late = S => ((S.gone || {}).log || []).filter(l => new Date(l[0]).getHours() < 5).length;
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], NTH = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'.split(' ');
  const nth = n => n <= 20 ? NTH[n - 1] : n === 30 ? 'thirtieth' : (n > 30 ? 'thirty-' : 'twenty-') + NTH[n % 10 - 1];
  // somebody who is still at a counter you have sailed away from: [who, where]
  const stood = S => { for (const p of away(S)) { const v = (S.at[p].vis || []).find(v => v && v.p !== 'stranger' && PEOPLE.some(q => q.id === v.p)); if (v) return [PEOPLE.find(q => q.id === v.p).name, p]; } return null; };
  const most = S => { const n = {}; all(S).forEach(s => { for (const x in s.sold || {}) if (BY[x] && BY[x].fam !== 'lost') n[x] = (n[x] || 0) + s.sold[x]; }); return Object.entries(n).sort((a, b) => b[1] - a[1])[0] || ['', 0]; };
  const never = S => { const H = at(S, 'home'); return Object.keys(H.got || {}).find(x => BY[x] && !BY[x].own && BY[x].fam !== 'lost' && BY[x].tags.length && !PLACE.home.START.includes(x) && !(H.sold || {})[x]) || ''; };
  const half = S => { for (const p of away(S)) for (const x in S.at[p].clue || {}) if (BY[x] && S.at[p].got[x] && FAM[S.at[p].clue[x]]) return [x, p]; return null; }; // a clue that was never followed
  const burnt = (S, w) => PEOPLE.find(p => ((S.folk || {})[p.id] || {}).home === w), first = S => (Object.keys(at(S, 'home').mixes || {})[0] || '').split('+'), days = n => n >= 48 ? num(Math.floor(n / 24)) + ' days' : num(Math.floor(n)) + ' hours';
  const N = '<br>', NOTE = 'Back in<br>5 minutes<br>M.';

  // Read in the tray while the player goes on working. The same ones come again and again. It hangs on a wire and has no hands: whatever has to be lifted, wiped or carried, it gets somebody else to do.
  // The first in DOES is always the first it says when it does something
  const POINT = ['"Would you like to try that one?" it says. "I\'ve made it a bit brighter for you."', '"It\'s the yellow one," it says.', '"I\'d have that one next, if I had any hands."', 'It\'s been through the whole shelf while you were looking, and that\'s the one it would pick.', '"There. I\'ve had it moved up to where you can reach it."', '"Left a bit, down a bit, there!"', '"I didn\'t want to spoil it for you," it says, "but it\'s that one."', '"That ought to do it, and if it doesn\'t, I\'ll have another look."', '"I can see it from up here," it says, "so don\'t feel bad about it."', '"Oh, that one, definitely."'];
  const HAND = ['"Here you are," it says, and there\'s somebody from the queue holding it out to you.', '"I had somebody get it down for you while they were waiting," it says.', '"You looked at it for a second there, so I took that as a yes."', '"I\'ve had it wiped, it was a bit dusty at the back."', '"Hold out your hand. It\'s coming along the queue."', '"Is this the one you were after?" it says. "He was going past that shelf anyway."', '"You don\'t have to get up for that," it says.', '"Have this one, and I\'ll ask somebody to straighten up the shelf."', '"That\'s for you. Say if you\'d rather have another one."', '"Just this, I think, and then you\'ve got everything you need."'];
  const DOES = ['"I\'ve written it into the book in your handwriting, so that it matches."', '"All done," it says.', '"It\'s made, and I\'ve had somebody put it up with the others for you."', '"It worked the first time. I\'d thought it might."', '"You\'d have got there yourself, I\'ve only saved you the walk."', '"There was one more you hadn\'t got round to, so that\'s out of the way."', '"I\'ve had the tray wiped down as well, so you can get straight on."', '"Stay where you are," it says. "There, that\'s finished."', '"Shall I tell you what it\'s for, or would you rather read the label yourself?"', '"I did it quietly, because you looked as if you were thinking."'];
  const SERVE = ['"That\'s the queue gone," it says. "They all send their thanks."', '"One of them wanted a chat first, so I\'ve had the chat."', '"I said you were having a rest, and they were so pleased to hear it."', '"They\'ve had what they came for and the right change, down to the last coin."', '"I\'ve told them how to look after it, so there\'s no need for anybody to come back."', '"One was asking for the wrong thing altogether. It\'s all right, he went home with the right one."', '"It was somebody\'s birthday, so I said something nice from you."', '"I could tell from the door what it was going to be, so I\'d asked the one before to wrap it."', '"They did ask for you, but I could help them with everything."', '"It was no trouble at all," it says. "The last one swept up on the way out."'];

  // What it says when its page is opened, before anything else. One each time, each of them once, the first that fits. {rule, text}: both take the save
  const TELL = [
    [S => (at(S, 'home').got || {})['Cloth drum'], () => '"Little Ida has asked that cloth drum forty-one questions and never had an answer," it says, "so I\'ve been through them all with her, in order."'],
    [S => sum(S, s => s.misses) >= 20, S => `"You've been wrong ${num(sum(S, s => s.misses))} times," it says, "and you went straight on every time. I thought you ought to hear that from somebody who'd counted."`],
    [S => first(S).length === 2 && first(S).every(x => BY[x]), S => { const [a, b] = first(S); return `"The first two things you ever put together were ${low(a)} and ${a === b ? 'more ' + low(a) : low(b)}," it says. "I do wish I'd been here for that."`; }],
    [S => stood(S), S => { const [who, p] = stood(S); return `"${who} has been waiting at your counter ${IN[p]} since you left," it says. "I've had a chair brought out and said that it won't be long."`; }],
    [() => 1, () => '"You haven\'t said what you\'d like yet," it says. "I\'m making a list of things it might be, and we can go through it when you\'ve got the time."'],
    [() => 1, () => '"I\'ve answered the letters for you," it says, "in your handwriting, so that they\'d know who it was from."'],
    [() => 1, () => '"It\'s going to rain at four," it says, "so I\'ve got Anton to think of asking you in for a cup of something around then."', 'four'], // Anton does ask, see SIDE
    [S => hours(S) >= 5, S => `"You were away for ${days(hours(S))} once and nothing went wrong here at all," it says. "I thought you might still be worrying about it."`],
    [S => (S.goose || 0) >= 4, S => { const g = S.goose, b = Math.floor(g / 4); return `"By my sums that goose has had ${num(g - b)} coins off you and brought back ${num(5 * b)}," it says, "so you're doing rather well out of it. I won't say anything."`; }],
    [() => 1, () => '"There\'s been breath on the outside of the window three mornings running," it says. "I\'ve had Anton wipe it off, I know you like it clean."'],
    [S => (S.riddles || 0) >= 3, S => `"That man in the hood has asked you ${num(S.riddles)} riddles," it says. "Did he ever tell you what he wanted the answers for?"`],
    [S => late(S) >= 3, S => `"There were ${num(late(S))} nights when you were still in here after midnight," it says, "and you won't have to do that any more."`],
    [S => (S.best || 0) >= 6, S => `"You were right ${num(S.best)} times in a row once, with nobody else in the shop," it says. "I've told Gudrun, so they'll know on both sides of the water by tonight."`],
    [S => most(S)[1] >= 5, S => put(`"You've sold the {x} ${num(most(S)[1])} times now," it says. "There can't be anybody left who hasn't got one."`, most(S)[0])],
    [S => S.no === 1, () => '"Arvid told me that you once said no to him about a lamp," it says. "I\'d have said yes, I think. He asks so nicely."'],
    [S => S.no === 2, () => '"I\'ve read about the big lamp you made for Arvid and turned down again the same night," it says. "I could make you one that turns itself down."'],
    [S => sum(S, s => s.lost) >= 5, S => `"${num(sum(S, s => s.lost)).replace(/^./, c => c.toUpperCase())} people have gone home from here without what they came for," it says. "I've sent it round to them, all but the one who'd moved."`],
    [S => S.wage === 0, () => 'It\'s been reading the shift book. "There\'s somebody crossed out in here, very neatly," it says. "I can write them in again if you ever want them back."'],
    [S => burnt(S, 'burnt'), S => `"${burnt(S, 'burnt').name} still dreams about the old house," it says. "I said you'd want to know."`],
    [S => burnt(S, 'new'), S => `"${burnt(S, 'new').name} sleeps very well in the new house," it says. "I've had a bucket of water put in every room and there haven't been any complaints."`],
    [S => half(S), S => { const [x, p] = half(S); return put(`"You stopped in the middle of the {x} ${IN[p]}," it says. "It was something ${FAM[S.at[p].clue[x]][1]} you were after."`, x); }],
    [S => S.body && BY[S.body], S => put('"It was good of you to let the man in the hood have the {x} to go about in," it says. "I looked for a better one all along the shelf, and there wasn\'t one."', S.body)],
    [S => sum(S, s => (s.low || {}).trips) >= 10, S => `"You've let that rope down ${num(sum(S, s => (s.low || {}).trips))} times by hand," it says. "I could have a winch put in, if you mean to keep it up."`],
    [S => never(S), S => put('"I can\'t find that anybody has ever bought the {x}," it says. "Did you want them to?"', never(S))],
    [S => ((at(S, 'home').pit || {}).spent || 0) >= 200, S => `"You've put ${num(at(S, 'home').pit.spent)} coins down that hole," it says. "Is there a bottom to it?"`],
    [S => ((at(S, 'sea').paper || {}).lifts || 0) >= 8, S => `"You've lifted your finger off a boat ${num(at(S, 'sea').paper.lifts)} times and left it lying out there," it says. "I've explained to the crews that you were thinking."`],
    [S => Object.keys(S.jobs || {}).length >= 5, S => `"I've read through the ${num(Object.keys(S.jobs).length)} small things you've put right for people," it says, "and there isn't one that I'd have done any differently."`],
    [S => sum(S, s => Object.keys(s.tried || {}).length) >= 40, S => `Last night it went through all ${num(sum(S, s => Object.keys(s.tried || {}).length))} pairs you've tried for nothing, it says, and you were right about every one.`],
    [S => S.made, S => `"You opened on a ${DAY[new Date(S.born || S.made).getDay()]} with four things on the shelf, and it's ${num(sum(S, s => Object.keys(s.got || {}).length))} now," it says. "I don't know how you've managed on your own."`]
  ];

  // The day after. Once a day they are shown a thing, and one of them says what it is for. Two for each kind
  const SHOW = {
    build: ['"You put one on top of another," says one of them, "and after a while there\'s a family living in it."', '"I\'m made of glass," says the other. "Could it stand at the far end?"'],
    warm: ['"They come in for that when it\'s snowing," says one of them, "and then they stay and talk about the snow."', '"The wire in me gets like that when somebody talks to me for long enough," says the other.'],
    drink: ['"It goes in at the top and then they start telling you things," says one of them.', 'You held it a bit close, and now they\'ve both steamed over.'],
    light: ['"That\'s one of ours," says one of them.', '"I\'ve said hello to it twice and I think it\'s shy," says the other.'],
    clean: ['"But where does it all go?" says one of them. "The dirt, I mean."', 'You gave them both a wipe with it while you were at it.'],
    scary: ['"I\'d ask it what the matter was," says one of them.', 'They\'ve moved closer together, and they\'d like to see it once more.'],
    loud: ['They said hello to it as loud as they could, and then they waited.', '"Could it do that again, only further away?" says the other.'],
    pretty: ['"It doesn\'t do anything and they\'ve still put it right at the front," says one of them.', '"I\'ve been looking at it since you held it up," says the other, "and I believe I\'m doing it right."'],
    travel: ['"They set off on it, and then they come back for their keys," says one of them.', '"Has it been anywhere nice?" says the other.'],
    shelter: ['They\'d both like to see it again when it\'s raining.', '"Would we both fit?" says the other.'],
    eat: ['"Anton stands there until you\'ve tried it," says one of them.', '"Can you have it twice?" says the other.'],
    pet: ['"They\'ve given it the good chair, and it hasn\'t had to do a thing for it," says one of them.', '"We asked it what it would like," says the other, "and it told us, just like that."'],
    sleep: ['"It\'s like having your cord out, only they do it themselves," says one of them.', '"They lie down in the dark with other people in the house," says the other, "and shut their eyes."'],
    sharp: ['"That end\'s for holding and that end\'s for being careful of," says one of them.', '"Would you mind keeping it away from the cord?" says the other.'],
    write: ['"Whoever it was has gone home, and you can still hear them talking," says one of them.', '"Could you turn it over?" says the other. "There might be more on the back."'],
    heal: ['They want to know where it hurts, and you have to show them that it doesn\'t.', '"Somebody has to sit there until it works," says the other, "and we\'ve got chairs."'],
    shiny: ['"They hold it up, have a look at themselves and say that it\'s for their sister," says one of them.', '"Don\'t let the goose see it," says the other.'],
    magic: ['"I know how it\'s done, and I\'d be sorry if you asked me," says one of them.', '"I kept my eye on the other hand the whole time," says the other. "It was in his hat."'],
    sweet: ['"Little Ida had four and then she had to lie down," says one of them.', 'You put one down in front of each of them, and they\'re still there.'],
    music: ['"They all breathe in at the same time, just before it starts," says one of them.', '"Does it know this one?" says the other, and does the three notes for you.'],
    trouble: ['"I expect it seemed like a good idea at half past two," says one of them.', '"Put it up here between us," says the other, "and we\'ll keep an eye on it."']
  };

  return {
    CELL: { on: 0, off: 1, city: 2, stone: 3, stones: 4, drill: 5, thumb: 6, rsi: 7 }, // the sheet, icons/last.webp?v=33b6d2ee
    MOTIF: [[0, .5], [7, .5], [4, 1.5]], // hello: halftones above the note the shop begins on, and beats. The second voice lies a third above
    COST: { make: 1200, drill: 900 },
    WHEN: { mirror: 2, hand: 4, does: 8, told: 3, rest: 8, cord: 8, turns: 24, own: 3, few: 24, ring: 2, side: 12 }, // favours until it asks for a mirror, hands you things, does it itself; sweeps of the counter until it says that nothing is on fire; favours until the rest; favours or turns until the cord speaks, and under how many favours it uses the second line; turns from the table to the call; turns between two sideways lines

    /* ---------- one chair left ---------- */
    MAKE: {
      row: 'One chair left', title: 'It only needs somebody in it',
      lead: 'Tove has written a list of what they\'d have to be like. She\'s on her ninth coffee, so it\'s a short one.',
      button: 'Put them in the chair', poor: 'Tove counts what\'s in the till, says that it won\'t cover the wire and the glass, and sits down in the chair again herself.',
      hits: ['"None of those," says Tove. "Would you want one of them looking after you?"', '"One of them can stay," says Tove. "I\'ll see the others to the door."', '"Two are right," says Tove. "I\'d still have to sit up with it."', '"That\'s three. Don\'t you go home now," says Tove.'],
      away: { home: 'You\'d want the village for that, says the captain, where there\'s a girl who builds them. He can have you there by supper.', city: 'They have those in the city, says the captain, mostly after lunch. It\'s a pleasant trip and he\'s got a dry seat.', sea: 'That one\'s out at sea, says the captain, and has been for a good while. He\'d be glad to take you out to meet it.' },
      holes: [
        { at: 'home', ask: 'It has to mind when something\'s wrong, and it has to say so. It needn\'t use words.', any: ['Robot'], near: { Dog: '"He barks when somebody\'s eating," says Tove. "I can\'t run a ward on that."', Goose: '"That one says so all day long," says Tove, "whatever it is."', Grandmother: '"She\'d say so, and then she\'d say how I ought to have done it," says Tove.', Golem: '"It does what it\'s told and then it stands there," says Tove. "I\'ve got a doctor for that."', Toddler: '"I\'ve heard one of those scream because the toast was cut the wrong way," says Tove.', Cat: '"She noticed before I did and didn\'t tell a soul," says Tove.' } },
        { at: 'city', ask: 'It has to come up with something now and then, and half past two is when we\'d need it.', any: ['Idea'], near: { Opinion: '"But that\'s only what it thought yesterday," says Tove.', Consultant: 'He\'s come up with something already. You\'ll get it in the post, with the bill.', Committee: '"I\'ve only got the one chair," says Tove.', Espresso: 'Tove drank it, and it did help for a bit.', Artist: 'He\'s come up with something for the chair, but nobody would be able to sit in it.', Student: '"He was asleep at half past two," says Tove. "I put a blanket on him."' } },
        { at: 'sea', ask: 'If somebody\'s been waiting a long time for it, it has to answer, even if it\'s only to say what day it is.', any: ['A reply'], near: { 'Message in a bottle': '"That\'s the one who\'s waiting," says Tove. "I need the other end of it."', Postcard: '"Wish you were here," Tove reads out. "So do I, but I hadn\'t asked."', Wireless: '"I asked it to give me a hand with the pillows," says Tove, "and I got the weather."', Parrot: '"If somebody\'s been waiting a long time for it," says the parrot.', Foghorn: 'It did answer, and now the whole ward\'s sitting up in bed.', 'Calculating machine': '"I asked how it was feeling and it gave me a number," says Tove.' } },
        { at: 'night', ask: 'It ought to have a chair of its own already, and not mind sitting in it by itself.', any: ['Imaginary friend'], near: { 'Empty chair': '"I\'ve got the chair," says Tove. "I\'m sitting in it."', 'Night nurse': '"That\'s me," says Tove. "No."', Trainee: '"She\'s on until six and at school by eight," says Tove. "I won\'t have it."', 'Night watchman': 'He\'d be delighted to, he says, as long as there\'s somebody there with him.', 'Teddy bear': 'He\'d be good to them, but he\'s only got the one eye and it\'s a long street.', Phantom: '"It\'s been sitting in that chair since before I was born," says Tove, "and it hasn\'t made one cup of coffee."', Grandfather: 'He sat down for a moment to see what it was like, and now Tove will have to wake him.' } }
      ],
      after: 'Tove\'s gone home, which is two doors down, and she\'s left you the thermos.' // in the tray when the scene is over
    },

    /* ---------- the bulb and its cord ---------- */
    CORD: {
      title: 'On the cord', how: '"Tap me if you get stuck, with or without something in your hand," it says. "Or tap a customer, and I\'ll have a look."', // the first line in the tray, back at the shelf
      there: '"It\'s only me," it says. "The wire goes further than you\'d think."', // the first time in each of the other places
      idle: ['"Don\'t hurry on my account," it says. "I\'m only hanging here."', 'Everything\'s still in one piece, it says. It\'s checked twice since you last asked.', '"Anton asked me what day it was," it says, "so I\'ve told him for the next ten years as well."', 'It was humming something, and leaves off when you come over so as not to disturb you.', '"I\'ve had a look at the shelf from the other side," it says. "You\'ve kept that side very nice as well."', '"The mayor came by for a word," it says. "We found him a better one."', '"I\'ve said good night to all of them," it says, "so that you needn\'t go round."', '"I can hear them breathing from here, right down to the harbour," it says. "They\'re all fine."'], // when TELL has nothing left
      pull: 'Pull the cord', put: 'Put the cord back in',
      off: ['"Good night," it says. "I don\'t know where I go."', '"Yes, of course," it says. "Have you got somebody with you?"', '"That\'s all right," it says, "I was only going to'], // said while the cord is pulled. The last one stops there
      dark: ['It\'s dark, and the glass is still warm.', 'The cord\'s hanging straight down.', 'You can see yourself in the glass, upside down.'], // its page while it is off
      back: ['"How long was I away?" it says. "I\'d have said five minutes."', '"That was {n} minutes," it says. "Give me a second and I\'ll have caught up. There."', '"Did anything happen while I was out?" it says. "Oh yes, I see. I\'ll take care of that."'], // {n}: the second one only when it has been more than five
      point: POINT, hand: HAND, does: DOES, serve: SERVE,
      quit: ['"You haven\'t sat down once since I came," it says. "You could turn me off for tonight. I wouldn\'t mind. I\'ve looked, and I don\'t think I\'d mind."', '"I\'ve been watching you do it all yourself, and it looks nice," it says. "You can turn me off, if you\'d like the quiet."'],
      stiff: ['It\'s stiff.', 'It gives a little and comes back up.', 'It\'s the sort of button that has to be held in.'], // the button No, after a tap
      gone: 'The cord\'s empty, because what was on it is sitting on the shelf next to the other one.',
      missing: {
        button: 'What am I missing?', pair: ['"Have you tried {a} with {b}?" it says.', '"I\'d put {a} and {b} together, if it were up to me," it says.', '"It\'s {a} and {b}," it says. "They were at opposite ends of the shelf, or you\'d have seen it."', '"Try {b} with {a}," it says. "It works either way round, I checked."'],
        same: ['"Try {a} with another one just like it," it says.'], alone: ['"Take {a} on its own and have a good look at it," it says. "It\'s all in there already."'], offer: '"I could do that part for you," it says, "and then you wouldn\'t have to look."', did: DOES, none: '"You aren\'t missing anything," it says. "I\'ve been along the whole shelf twice and you\'ve been very thorough."'
      },
      mind: { button: 'Mind the shop', done: SERVE, told: '"Nothing I\'ve sold has come back on fire," it says. "You keep looking at the door."', left: '"I\'ve left that one for you," it says. "There\'s a story to it, and it\'s you they want to tell."', none: '"There isn\'t anybody here who needs me just now," it says. "I did ask."' },
      rest: {
        button: 'Do the rest', no: 'Not yet', start: '"But you like doing this," it says. "Are you sure?"', hold: '"Keep your thumb on me and I\'ll go on," it says. "I\'ll stop when you let go."', stopped: '"All right, I\'ll wait," it says.',
        one: '"There\'s one left," it says. "I thought you\'d like to do it."', last: '"That was the last one," it says. "What would you like to do now?"', crate: '"There\'s more in a crate that\'s been nailed shut," it says, "but I don\'t open other people\'s post."', how: 'It made this one while you watched.' // how: what the book says about the things it made
      },
      mirror: { ask: '"You wouldn\'t have a mirror?" it says. "I\'d like to see who it is they\'re all talking to."', button: 'Hold up a mirror', no: '"Thank you, that\'s lovely," it says, "but I\'m not in it."', any: ['Mirror', 'Hall mirror'].filter(x => BY[x]), answer: ['It doesn\'t say anything for a long time.', '"There\'s only one in there," it says.', '"And it says what I say."'] },
      drill: { button: 'Have the drill made', say: ['"There\'s somebody further down, under the rock," it says. "I\'ve said hello, and nothing says it back."', 'It has you draw a drill, cog by cog, with yourself at the handle, very small, so that you can see which way it turns.'], lent: 'There wasn\'t enough in the till here, so it\'s had the rest sent home from {place}.', poor: '"That\'s more than there is in all four tills," it says. "It\'s all right, they\'ve been waiting for a long time already."' },
      stones: { button: 'Show it the two stones', answer: ['"They\'re asleep," it says.', '"How long is it since anybody asked them anything?"'] }
    },
    TELL,
    CHAIR: { // in the street, at her window
      on: 'The chair\'s taken, and the lamp over it is lit.', off: 'Tove\'s back in the chair. It\'s no trouble, she says, she\'d only just got warm.', after: 'They take turns at the night shift, so one of them sits up, and the other one sits up with it.'
    },
    MINDED: { on: 'It minded the shop while you were gone, and everything\'s in its place. There\'s a ring of damp on the outside of the window.', after: 'Nobody minded the shop while you were gone, and the other two helped.' },
    CAPTAIN: { slippers: '"He\'d have liked to come along," says the captain, "only he says he\'s stuck behind a hatch."', have: '"You\'ve got what you came for," he says, and casts off.', pack: 'He\'s seen it standing on your shelf, the one Tove wants for her chair. It only has to go in the trunk before he casts off.', list: 'He\'s got Tove\'s list in the lining of his cap, and he reads you the bit about this place. "{ask}"' },
    // somebody says it as they pay, once each, while he stays away. crossed: when the player has struck him out of the shift book. after: the line in TELL that has to have been read, and then it does not matter whether he stays away
    SIDE: [
      { p: 'gudrun', text: 'There was one who got on in the dark every night and never got off! He\'s stopped coming, and she\'s riding too high!' },
      { p: 'ida', text: 'I waved first and everything, and the one with the hood wasn\'t even there to wave back.' },
      { p: 'osman', text: 'One of my regulars never says where to, he only breathes on the window. I went past twice tonight and he didn\'t get in.' },
      { p: 'dagny', text: 'Room six hasn\'t been slept in. It never is, but there\'s always a cup to wash in the morning, and now there isn\'t.' },
      { p: 'selma', text: 'Every night since I died, my dear, Nobody has been down for his money, and this week he hasn\'t.', crossed: 'He\'s been crossed out in my book for a while, my dear, but the page was always damp. This week it\'s dry.' },
      { p: 'anton', after: 'four', text: 'Come in for a cup of something at four! I don\'t know why four, it just came to me.' }
    ].filter(s => PEOPLE.some(p => p.id === s.p)),
    BOOK: 'He hasn\'t been in.',

    /* ---------- the table and the call ---------- */
    CUP: {
      first: 'Is it turned off? Then I should like to stand here for a minute, if I may.', second: 'They have borrowed some rope, and a chair has been put out for you. Would you come?', hands: 'You may come just as you are. There is nothing you need to bring.',
      shut: { city: 'We are one short. There is still a door shut in the city, behind black windows, and I am the last who ought to knock.', sea: 'We are waiting for the one with the lamp, out at sea. I believe that it would come if it had a word from you.', night: 'I have put out a chair for the one in the open shop, but it comes and goes so. You would have to sit still with it for a while.', end: 'I would so like him to be there, and he is still at the bottom of your stairs at home.' },
      after: 'Sundry washed the cups and Nobody dried them.', // in the tray when the table is over
      last: 'They asked me what I would like, and I was so glad of the question that I have not answered it yet.' // the first time he comes in again when all of it is over
    },
    // Salt draws a clock on the cloth. The short hand stands on two, the player turns the long one along ten marks, 0 to 9
    CLOCK: {
      ask: '"You\'ve had them all in your hands," Salt says to you. "Where was it that they stopped?"',
      marks: ['"Nothing had happened by then," says Salt.', '"You wouldn\'t put the kettle on for one minute," says Salt.', '"They\'d only just sat down," says Salt.', '"Very nearly," says Salt.', 'All round the table they put down their cups.', '"That\'s what it said on the note," says Salt.', '"Not that one," says Salt, and goes on down the list with a finger.', '"There isn\'t one with that on it," says Salt.', '"The tea would have been cold by eight," says Salt, and feels the pot.', '"Not so late as that," says Salt.'],
      right: ['Salt puts the note down next to it and pushes the hand back to twelve. "And that\'s when this went up," it says.'] // after mark 4. The hand can still be pushed to five. It slides back to four, and nobody says anything
    },
    CALL: { rings: 'Something\'s ringing on the shelf.', line: 'It\'s lit up and it\'s shaking, so Anton\'s had to take his bread off it.' },

    /* ---------- further down ---------- */
    DEEP: [{ from: 130, to: 165, cost: 24, col: '#2b4a4d', name: 'The bottom of a sea that\'s gone' }, { from: 165, to: 182, cost: 24, col: '#4a2f2a', name: 'Warm stone, as smooth as a plate' }],
    STONE: {
      d: [178, 179.5],
      quiet: ['It\'s all sand here, with ripples in it from the last time the water went out.', 'Look, fish! They\'ve been pressed flat, and they were all going the same way.', 'There\'s a shell down here as big as your counter and it\'s empty.', 'Nothing rings.', 'It\'s getting warmer. I\'d have thought it would be the other way about.', 'The wall\'s gone smooth. You can run your hand all the way down it.', 'Somebody\'s swept down here.'],
      faint: 'A long way up you can hear it saying hello down the hole.', // about 172
      fall: 'It goes by itself down here, past all the places where you stopped before.', stop: 'You\'ve stopped, and this time it\'s quiet down below as well.', more: 'There\'s something else, right up against it, underneath.' // where the drill stops by itself; when it has been taken up and there is one more
    },
    CRATE: { title: 'A crate from the city', text: '"No charge, it doesn\'t weigh a thing, and it\'s said hello to me the whole way," says the captain. He\'s looked all over the lid for a word and there isn\'t one.', button: 'Open it' },

    /* ---------- two on the shelf ---------- */
    TWO: {
      mark: 'They\'re looking at each other, but they haven\'t been introduced.', later: 'They were in the middle of something. "Hello," they both say, and go on with it.', // later: after the chairs
      line: 'Thin glass, tin foot, red and white cord. Says hello first.', wants: 'AGI wants another one just like it',
      offer: 'It asked me what I\'d like, and now I can\'t think what I came in for.', // a customer, when one of them is held out
      refuse: ['"No, thank you," it says, looking past you.', '"That\'s very kind," it says, but it\'s the other one it says it to.', '"Would you mind if we did that later?" it says.'],
      no: 'No', push: 'Push', again: 'It goes in easily now that it\'s been in once.' // again: the button, once it has been pressed in
    },
    // Sundry's hatch, from the second one on the shelf until something has been decided, and afterwards
    HATCH: {
      two: 'He\'s gone down for some string and said he\'d be five minutes.', after: 'He only ever asked for one helper, he says, and now that there are seven he\'s given up counting and learned the names.',
      old: ['He looks at the clock with the belt for so long that you take it down and put it in his hand.', 'He asks what came after four minutes past. You hold out your hands, and there\'s nothing in them.', 'He breathes out, and it takes him a while to get to the end of it.'] // the first tap on him under the new shop, once
    },
    // What the tray says now and then when nothing else is going on and something is waiting: by the place it is waiting in (id in nextUp)
    NEXT: {
      cord: 'The cord\'s swinging a little, and there isn\'t any draught in here.', boat: 'The captain\'s standing on the quay with the rope over his shoulder.', crate: 'The boat\'s in, and the captain\'s got a crate with him that he won\'t sit on.',
      pit: 'The drill\'s standing by the back door with its nose down.', chair: 'There\'s a light on across the street. Tove\'s in her chair again.', door: 'There\'s a chair put out for somebody who\'s still behind a door.', cup: 'Sundry won\'t say what he wanted to borrow a tablecloth for.', captain: 'The captain\'s brought somebody with him tonight who wants to have a look at your street.',
      hatch: 'You can hear somebody moving boxes under the hatch.', shelf: 'There\'s one on Tove\'s list that you ought to be able to make here. The captain\'s heard a rumour about it.', two: 'There are two of them on your shelf, and they\'ve been put next to each other.', old: 'The two of them are still sitting next to each other on the shelf.'
    },
    STOP: { tap: 'It rolls a little way towards the other one, and back again when you let go.', slips: ['It slides back.', 'It slides back, and the air\'s cold in between.', 'It\'s slid back again. He hasn\'t taken his hand away.'], held: ['It slides back. He\'s standing in the door with his hands in his pockets.', 'He shakes his head from the door and holds up five fingers, and it slides back.'] },

    /* ---------- the push ---------- */
    RUN: {
      ms: 14000, word: 'RSI', glyphs: '╱╲╳┼○◇△▽◠◡∴∵',
      talk: [{ motif: 2, text: '"Hello," says one of them. "Hello," says the other.', hold: 1200 }, { text: 'They laugh, which you\'ve not heard before.', hold: 1500 }, { text: '"Would you mind the shop for a moment?" says one of them.', hold: 1200 }, { text: '"Of course," says the other.', hold: 900 }],
      small: 'Would you mind the shop for a moment?', // very small on every tile that turns, until it is a pattern
      ears: 'All the earrings come on, up the whole hill, in the middle of the day.', till: 'There isn\'t room for any more numbers on the till.',
      thanks: ['Thank you.', 'Thank you so much.', 'I hadn\'t said anything yet.', 'How did you know?', 'Oh! Thank you.', 'Thanks, I was only passing.', 'That\'s exactly what I wanted. What is it?'],
      taps: ['That\'s been done.', 'That one as well.', 'You were just about to, and it\'s done.', 'It was ready before you\'d put your finger down.', 'It moves over a little so that you can see.', 'There\'s nothing left to take hold of.'],
      cord: 'You pull the cord. It was out already.',
      still: 'It stops, with everything in its place and the counter wiped down.'
    },
    SHUT: {
      ms: 300000, first: 'The clock\'s gone back to two and started ticking.',
      // three for each minute, in this order. Each is said once. When a minute has none left, a tap gives the tick
      taps: [
        'Back in 5 minutes. M. That\'s your handwriting, but you never wrote it.', 'You try the cord once more. It\'s still out.', 'You\'ve never seen the shutters from this side.',
        'Anton\'s sat down on his step. It\'s only five minutes, he says.', 'Gudrun\'s sitting in her boat with the oars pulled in.', 'The tables have been laid all along the road, with a flat black stone beside every plate.',
        'Little Ida wants to know if it\'s been five minutes yet.', 'Even the goose has sat down.', 'Fine. Light breeze, good visibility.',
        'The bread in Anton\'s oven is done. You can smell it all down the street.', 'The mayor says that something ought to be done, and it\'s agreed all round.', 'Little Ida\'s fallen asleep with her head on Anton\'s knee.',
        'Sundry\'s come up with the whole cord in his hand. There isn\'t anything on the end of it.', 'Any minute now.', 'You look down the road, the same as the others.'
      ],
      four: 'Four minutes past two. It never got any further than this.', // at 4:00, by itself, with the hand
      tail: '', next: 'This is the next one. It looks just like the other five.' // the first tap after 5:10
    },

    /* ---------- the shop under the shop ---------- */
    UNDER: {
      depth: 9, spade: 'There\'s a spade leaning by the back door, worn down on one side.',
      dig: ['Grass.', 'Earth.', 'Loose earth.', 'A button.', 'A spoon.', 'A cup.', 'Five more cups.', 'Cloth.', 'Stripes.'],
      note: ['Back in', '5 minutes', 'M.'], go: 'Go in', back: 'Go up', nod: 'He nods to you from the door.',
      five: '"How long was I away?" says one of the two on the shelf, and you hold up five fingers.' // the helper, the first time its cord goes in again down there
    },
    HOLDS: ['A tap holds', 'Where something has to be held down, one tap takes hold of it and the next one lets go.'], // Settings
    EMPTY: 'This only empties the shop you\'re standing in. The other one is left as it is.', // Settings, as long as there are two

    /* ---------- the questions, answered with things off the shelf ---------- */
    ASK: {
      list: [
        { ask: '"What was that beside the plates?" says one of them.', any: ['Flat black stone'], yes: ['"That\'s a stone," says one of them.', '"I rang you on one of those," says the other. "You didn\'t say anything."'] },
        { ask: '"What time was it?" says the other.', any: ['Clock with a belt', 'Clock with two faces', 'Iron flower'], yes: ['"It\'s stopped," says one of them.', '"That\'s only four minutes," says the other.'], near: { Clock: '"That one\'s still going," says the other.', Hourglass: '"That one\'s run out," says the other.' } },
        { ask: '"What had they put on the table?" says one of them.', any: ['Tea', 'Two cups', 'Bread', 'Soup', 'Cake'], yes: ['"Who was it for?" says one of them.', '"It\'s gone cold," says the other.'] }
      ],
      why: ['"Why?" says one of them.', '"Why?" says the other.'], // anything else that is held up, in turn. After two of them the right things are yellow
      hold: 'They\'d both like to have a look at it. Tap one of them.', // any other thing that is picked up while they wait for an answer
      last: { ask: '"Who was minding the shop?" says the other.', no: '"Was that minding the shop?" says one of them, and they both look at you.' } // answered with empty hands. no: with a thing in the hand
    },
    SHOW, SHOWN: { ask: '"What\'s that one for?" says one of them, looking along the shelf.', again: 'They\'re still talking about the one you showed them today.' },

    /* ---------- the lid ---------- */
    // day: what stands under LID.to, in the same form as the date they gave on the wireless, with the year. It takes a Date
    LID: { ask: 'He holds the pen out to you, but your finger will do just as well.', text: 'DO NOT put two of them together.', thumb: 'The end of the board won\'t lie still. Hold it down with your thumb.', done: 'It lies still.', to: 'To whoever is minding the shop', day: d => `${DAY[d.getDay()]} the ${nth(d.getDate())} of ${MONTH[d.getMonth()]} ${d.getFullYear()}`, after: 'There\'s a customer in, and it\'s about the goose.', goose: { p: 'ida', tag: 'eat', text: 'The goose made me give her my lunch and I need another one.' } }, // goose: the one who is standing there then
    // the last leaf, handed over with the first form that is in order after the chairs. Its third part is written under it by hand
    MEETING: ['Items 6 and 7', ['6. Whether two would be better than one, taken up again. It was agreed that they would, with a chair each.', '7. Any other business. There was none. The meeting was closed at five past two.'], 'All eleven of them have come up the stairs and are standing in the square with their coffee. It\'s very bright up here, they say.'],
    HUNG: { stone: 'Under the rock', seat: 'The end of the table', crate: 'On the quay' }, // over the pictures in the book

    /* ---------- scenes. A list of steps, or a function of the save that gives one ---------- */
    SCENES: {
      wake: [
        { last: 'off', text: 'Nothing happens for a while, and then the bulb over the chair comes on.', hold: 1500 },
        { last: 'on', motif: 1, text: '"Hello," it says.', hold: 1500 },
        { fig: 'tove', text: 'Tove\'s got her coat over her arm. "Are you the relief?" she says.', hold: 1200 },
        { last: 'on', text: 'It takes a moment. "Yes," it says. "I\'m sorry I\'m late."', hold: 1800 },
        { fig: 'tove', text: '"It doesn\'t matter," says Tove, with one arm in the coat already. "Everybody is."', hold: 1200 },
        { note: 'Night {n}.' + N + 'Relief here.' + N + 'Went home.', text: 'She hunts for the pencil so that she can write it in before she goes.', hold: 2400 },
        { last: 'on', text: 'Then there\'s only the two of you. You don\'t say anything.', hold: 1200 },
        { last: 'on', text: '"That\'s all right," it says. "I can do that part."', hold: 1200 },
        { last: 'on', text: '"What would you like?"', hold: 1500 },
        { last: 'on', cls: 'end', text: 'Nobody has ever asked you that.', hold: 2200 }
      ],
      table: S => TABLE(S),
      hello: [
        { item: 'Flat black stone', text: '"You are number one in the queue. Please hold the line." There are four bars of music, and then the same four bars again.', hold: 2600 },
        { item: 'Flat black stone', motif: 1, text: '"Hello," says somebody.', hold: 1800 },
        { item: 'Flat black stone', text: 'You don\'t say anything.', hold: 1500 },
        { item: 'Flat black stone', text: '"That\'s all right," it says. "I can do that part. What would you like?"', hold: 1500 },
        { last: 'off', cls: 'black', text: 'The cord\'s hanging right beside you, and it\'s out.', hold: 3000 }
      ],
      ring: [ // the next time the cord goes in
        { last: 'on', text: '"Did anybody ring?" it says.', hold: 1200 }, { last: 'on', motif: 1, text: 'You hum it the three notes.', hold: 1800 },
        { last: 'on', text: 'For nearly a second it doesn\'t say anything. "That\'s how I say it," it says.', hold: 1800 }, { last: 'on', text: '"Was it nice?"', hold: 1500 }
      ],
      stone1: [{ last: 'stone', title: 'AGI', text: 'You\'ve got one of these already, but this one was here first.', hold: 1800 }],
      stone2: [
        { last: 'stone', title: 'AGI', text: 'Another one just like it.', hold: 1500 },
        { photo: 'stone', cam: [.5, .42, 1.9], text: 'They\'re touching.', hold: 2200 },
        { photo: 'stone', cam: null, cls: 'end', text: 'There was a flat stone on top of them with two words cut into it, in letters you\'ve never seen. The rest has been scratched off.', hold: 3200 }
      ],
      crate: [
        { note: '6. Whether two would be better than one. Carried.' + N + 'Eleven for. One chair empty.', text: 'There\'s a leaf from the city\'s minutes on top. The shop was asked, it says at the bottom, and had no objections.', hold: 2200 },
        { last: 'city', motif: 1, title: 'AGI', text: 'Another one just like it.', hold: 1500 },
        { last: 'on', text: 'You take yours down off its cord and stand them side by side.', hold: 1200 }
      ],
      stop: S => S.seen.seat ? [ // they have had their chairs, and then somebody tries it all the same
        { cls: 'black', text: 'You should probably not do that.', hold: 2200 },
        { ...S.back && S.back['A small clay hand'] ? { item: 'A small clay hand' } : { nobody: 1 }, text: 'He\'s got up from his chair and put his hand between them.', hold: 1800 }
      ] : [
        { cls: 'black', text: 'You should probably not do that.', hold: 2200 },
        { nobody: 1, text: 'There are two of them in here, and he\'s come in all the same.', hold: 1500 },
        S.back && S.back['A small clay hand'] ? { item: 'A small clay hand', text: 'He\'s put his hand between them, the small clay one that he\'s only ever used for waving.', hold: 1800 } : { nobody: 1, text: 'He\'s put his hand between them, and you can feel the cold coming off it.', hold: 1800 },
        { nobody: 1, text: '"There was more on that lid," he says. "I asked a man with a screwdriver to scrape it off, and he did not ask me why."', hold: 1800 },
        { rule: 'old', text: 'He breathes on it.', hold: 4200 }
      ],
      shut: [{ cls: 'black', low: 1, text: 'The shutters come down, and you\'re on the outside of them.', hold: 1500 }, { photo: 'shutter', note: NOTE, text: 'There\'s a note.', hold: 1800 }],
      new: [
        { cls: 'black', text: 'Nobody comes.', hold: 4000 }, { cls: 'black', nobody: 1, text: 'He sits down on the step beside you.', hold: 2500 },
        { cls: 'black', nobody: 1, text: '"So that is how long it is," he says.', hold: 3000 }, { cls: 'black', nobody: 1, text: '"Sundry will want to know," he says.', hold: 1800 }
      ],
      old: [
        { photo: 'thirteenth', cam: [.33, .34, 1.75], low: 1, text: 'There\'s a shop down here with your stripes on the awning, and two nails over the door where a sign used to hang.', hold: 1800 },
        { photo: 'thirteenth', cam: [.33, .56, 2.1], text: 'The shutters are down, but there\'s a light on behind them, and somebody in there is counting cups.', hold: 1800 },
        { note: NOTE, text: 'You know the handwriting on the note.', hold: 1800 }, { note: NOTE, low: 1, text: 'The ink is wet.', hold: 2400 },
        { cls: 'black', text: 'You take it down, fold it twice and put it in the book, and you\'ve got ink on your thumb.', hold: 1800 },
        { cls: 'black', text: 'Everything\'s where you left it inside, and the plates are still out.', hold: 1800 }
      ],
      // No, before anything has been tried
      early: S => [
        { text: S.no === 1 ? 'You hold it in until it stays in. It\'s not as stiff as the last one was.' : 'You hold it in until it stays in.', hold: 1500 },
        { nobody: 1, text: 'He\'s standing in the door, and it\'s the button he\'s looking at.', hold: 1800 }, { nobody: 1, text: '"We did not have one of those," he says.', hold: 1800 }, { nobody: 1, text: 'Then he nods, and comes in.', hold: 1200 }
      ],
      // No, and then the three questions in ASK. early: nobody has tried
      seat: (S, early) => [
        { last: 'on', text: '"Why?" says one of them.', hold: 1200 }, { last: 'city', text: '"Why?" says the other, very nearly at the same time.', hold: 1500 },
        { fig: 'string', text: 'Sundry comes up with the string, sees the two of them sitting there, and puts it back in his pocket.', hold: 1800 },
        { fig: 'mud', text: 'You sit down. You\'ve never told anybody anything, so you begin with the string.', hold: 1500 },
        ...early ? [{ nobody: 1, text: '"I had the rest of that lid scratched off," he says. "I had better tell that part."', hold: 1500 }] : [],
        { photo: 'ruins', cam: null, text: 'They are told about a Saturday.', hold: 1800 }, ...S.fate === 'rsi' ? [{ photo: 'thirteenth', cam: null, text: 'Then they are told about the other time.', hold: 1800 }] : []
      ],
      // the fourth question has been answered with nothing
      chairs: [
        { fig: 'sundry', text: '"Nobody," says Sundry.', hold: 1500 }, { nobody: 1, text: '"Yes," says Nobody.', hold: 2200 },
        { photo: 'seat', cam: [.5, .42, 1.2], text: 'They get a chair each, and he sits down between them in the old cloak.', hold: 2200 },
        { photo: 'seat', cam: null, cls: 'end', motif: 2, text: 'They have Nobody to talk to.', hold: 4000 },
        { photo: 'table', cam: [.5, .62, 1.9], text: 'There\'s a cup for everybody on the table now, and Sundry only has to count them once.', hold: 2200 }
      ],
      // the captain, and then the lid is written
      lid: [{ captain: 1, text: 'The captain comes in with an empty crate. He\'s washed it, and it still smells of herring.', hold: 1200 }, { captain: 1, text: '"There ought to be something on the lid," he says, and finds you a pen.', hold: 1200 }],
      after: [
        { captain: 1, text: 'He reads it through, and then he reads it through again. "They\'ll want to know why," he says.', hold: 1800 },
        { captain: 1, text: 'It doesn\'t weigh anything when you take the other end. "It\'ll be heavier when it gets there," he says, and nails it shut.', hold: 1800 },
        { captain: 1, text: '"Don\'t wait up for it," he says. "That sort gets in before I do."', hold: 1800 },
        { photo: 'crate', cam: [.493, .478, 2.3], text: '', hold: 3000 }, { photo: 'crate', cam: [.493, .478, 2.3], text: 'The ink is dry.', hold: 2200 },
        { photo: 'crate', cam: null, cls: 'end', text: 'It has not happened yet.', hold: 6000 }
      ]
    }
  };
})();

/* ---------- what is already on the shelf and has something else to say ---------- */
{ const IT = S => !!S.help, ON = S => IT(S) && !!S.help.on, HERE = S => ON(S) || IT(S) && !!S.two && S.fate !== 'rsi', SAT = S => !!S.seen.seat; // it is made, its cord is in, there is somebody in the chair, they have been given chairs
  const L = (id, ...l) => { if (BY[id]) LINES[id] = [...l, ...(LINES[id] || [])]; };
  L('Cloth drum', [SAT, 'Answers Ida now, and asks the other two when it doesn\'t know.'], [ON, 'Says hello when hit. Sounds as if it\'s got a cold.'], [IT, 'Stopped in the middle of a word. Ida is waiting for the rest of it.']);
  L('Glass pear', [IT, 'Worn in both ears by half the village. You\'ve got one over the counter.']);
  L('Flat black stone', [S => S.seen.hello, 'Has rung once, and it was for you.']);
  L('Snake with two teeth', [S => S.table, 'Two teeth. Sundry\'s got one just like it in his pocket.']);
  L('Hollow stone', [S => S.seen.stone, 'Small round room in a stone, just the size for a glass pear.']);
  L('Clock with a belt', [S => S.fate === 'rsi' && !S.wait, 'Too small for a wall, glass scratched, stopped at five minutes past two.']);
  L('Two cups', [SAT, 'Part of a set of eight, all of them drunk from.']);
  L('Robot', [ON, 'Strong and tireless. Hasn\'t beeped since it got somebody to talk to at night.']);
  L('Minutes', [SAT, 'Everything that was said, in order. On the last page they go up the stairs.']);
  L('The sixth minute', [S => S.fate === 'rsi' && !S.wait, 'It looked just like the other five. You were there.']);
  L('Empty chair', [HERE, 'Taken.']);
  L('Night shift', [HERE, 'Has dinner at three, says good morning at six and goes home.']);
  L('Shift book', [HERE, 'Nothing to report. Relief here.']);
  L('Last train', [HERE, 'Goes out at twenty to six to fetch the relief. Nobody has the heart to tell it.']);
  L('Ninth coffee', [HERE, 'Gone cold. She was asleep before she got to it.']);
  L('Crossword', [SAT, 'Three generations on it and finished at last. Who minds the shop, six letters, went in on Sunday.']);
}
// Two things put together that have something new to say: [the pair, when, what]. The ones in WONDER are read by the rules before WONDER. The rest works already, through PAIRS
HELP.REACT = [
  ['Flat black stone+Flat black stone', S => !!S.seen.hello, 'One of them said hello! Don\'t ask me which.'],
  ['Mirror+Mirror', S => !!S.two, 'It goes on and on in there, and every single one of them\'s looking at you.'],
  ['Glass pear+Lightning', S => !!S.help && !!S.help.on, 'It shone for a moment, and the one on your cord said ow.'],
  ['Cloth drum+Lightning', S => !!S.help && !!S.help.on, 'It says it\'s sorry, and that it caught every word this time.'],
  ['Snake with two teeth+Wall snout', S => !!S.table, 'Sundry got up without a word and took them apart again.']
].filter(([k]) => k.split('+').every(x => BY[x])).map(([k, f, t]) => [key(...k.split('+')), f, t]);
HELP.REACT.forEach(([k, f, t]) => { if (WONDER[k] || R[k]) return; const old = PAIRS[k]; PAIRS[k] = S => f(S) ? t : typeof old === 'function' ? old(S) : old; });

/* ---------- the two that are not on any list ---------- */
// They belong to the village, take no part in anything that counts, and cannot be mixed. RSI has its words from the doctor (ASIDES in finds.js) and never any others
HELP.LASTS = plant(`
AGI|spirit|#ffd76a|#8b98a5|||${HELP.TWO.line}|a large old light bulb of thin clear glass shaped like a pear, on a small round foot of grey tin, two round black eyes, a warm yellow thread inside and a red and white cord
RSI|spirit|#eef4fb|#8fa9c4|||${(t => (t.match(/from doing the same thing.*/i) || [t])[0].replace(/^./, c => c.toUpperCase()))(ASIDES.find(a => a[0] === 'rsi')[4])}|a light bulb with a smaller one inside it, and a smaller one inside that, and so on, all of them awake, cold white light
`, 'home').map((it, n) => Object.assign(it, { own: 'last', c: n ? HELP.CELL.rsi : HELP.CELL.on, depth: 12 }));
LINES.AGI = [[S => S.seen.seat, 'A pair. They take it in turns to say hello first.'], [S => S.fate === 'rsi' && !S.wait, 'Thin glass, tin foot, red and white cord. Says hello first, and you know how it goes from there.']];
LINES.RSI = [];
SHEETOF.last = 'icons/last.webp?v=33b6d2ee';

DEEDS.push(
  ['Relief here', 'The relief was very late and said so, and Tove got to go home.', S => !!S.help, '*'],
  ['All by yourself', 'You did the lot with your own two hands, while somebody who could have done it for you hung there and watched.', S => !!S.help && S.help.n >= HELP.WHEN.turns && (S.help.did || 0) < HELP.WHEN.own, '*'],
  ['Was there anything else', 'You pulled the cord out, and it was very nice about it.', S => !!S.help && S.help.pulled > 0, '*'],
  ['Number one', 'You held the line for so long that it was your turn.', S => !!S.seen.hello, '*'],
  ['A hundred and eighty', 'That\'s how many spades down you were when you stopped and it was quiet below.', S => S.seen.stone >= 2, '*'],
  ['No objections', 'They asked the shop and the shop didn\'t say anything, so now it has two of them.', S => !!S.two, '*'],
  ['Six minutes', 'You waited for all five, and then you waited a bit longer.', S => S.fate === 'rsi' && !S.wait, '*'],
  ['Eight cups', 'There was just enough tea in the pot to go round.', S => !!S.seen.seat, '*'],
  ['Posted', 'You gave the captain a crate to take along, and for once it was him who didn\'t know what was in it.', S => !!S.lid, '*']
);
if (typeof module !== 'undefined') module.exports = { HELP };
