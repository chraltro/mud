// The biggest spoiler of all. The closed shops across the street, who is in them, and what comes after that. Words only: roam.js shows them.
// When Sundry did not come up in 1887, Nobody went out to find somebody who could pull the rope. He breathed on soot, on salt and on
// dust, told each of them he would be back in five minutes, and left. The notes on their doors are signed N.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./places.js'));
const since = (y, m, d) => Math.floor((Date.now() - new Date(y, m, d)) / 6e4), big = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const kin = S => ['city', 'sea', 'night'].filter(p => PLACE[p] && (S.sib[p] || 0) >= PLACE[p].ACROSS.steps.length); // the ones who have come out
const minutes = S => 36817200 + Math.floor((Date.now() - (S.seen.salt0 || Date.now())) / 6e4); // what Salt has counted, and one more for every minute since somebody answered the light
const given3 = n => S => given(S) >= n, shelf3 = n => S => Object.keys(S.got).length >= n;

const ACROSS = {
  city: {
    who: 'soot', name: 'Soot', sign: 'the black shop', nobody: 'You get no answer when you knock. There\'s a smudge on the inside of the glass that wasn\'t there when you came.',
    first: ['Right across the street there\'s a closed shop with the same awning as yours, only black, and the same sign over the door, except that the first word has gone.', 'There\'s a note on the door that says Back in 5 minutes. The signature\'s run in the rain and it could be anybody\'s.'],
    idle: ['You can\'t see in. The windows have been blackened from the inside.', 'You can hear paper being unwrapped in there until you knock.', 'The light at the back goes out as soon as you look at it.', 'It says CLOSED on the glass, written with a finger from the inside, and the finger slipped on the D.', 'People cross the street before they get to it.'],
    steps: [
      { when: shelf3(45), say: 'There\'s writing in the black on the window: WHAT DO YOU WANT. Under it, in smaller letters, it says: LEAVE SOMETHING. NOTHING WHITE.', any: [], no: 'In the morning it\'s still on the step with a black circle round it. It must\'ve been too white for this shop.',
        yes: 'It\'s gone in the morning, and on the step there are some black fingerprints and a black coin.', pays: 30 },
      { when: given3(2), say: 'Now it says on the glass: I TOUCHED IT AND NOTHING HAPPENED. NOW BRING SOMETHING I CAN RUIN.', any: [], no: 'It\'s back on the step with a note: THAT IS RUINED ALREADY. BRING SOMETHING WHITE.',
        yes: 'It\'s back on the step and black all over, apart from one small white spot in the middle where whoever it was managed to stop.', pays: 60 },
      { when: given3(5), say: 'The letters are smaller today: WHERE DO YOU COME FROM. LEAVE SOME OF IT.', any: ['Mud'], no: 'In the morning it\'s still on the step, just as you left it. Under the letters it says: NO. WHERE YOU COME FROM. WHAT IS ON THE FLOOR THERE.',
        yes: 'You leave a lump of mud on the step. In the morning it\'s been patted, and the handprint\'s still in it. Yours is the same size.', pays: 90 },
      { when: given3(8), touch: 'wipe', say: 'You could wipe the glass, which is black all over tonight. There\'s a tapping on the inside of it, quite low down.', under: 'HERE', hold: 'There\'s a hand against the glass on the other side. Put yours where it is.' }
    ],
    scene: S => [
      { text: 'It is warm on the other side. Neither of you moves.', hold: 1500, low: 1 }, { cls: 'black', text: 'A key turns. It has to try twice. It has forgotten which way.', hold: 1200, low: 1 },
      { fig: 'soot', text: 'It is small and black and it has very white eyes. "Do not touch me," says Soot. "I come off."' }, { fig: 'soot', text: 'You have never said anything in your life, so you hold out your hand.', hold: 1200 },
      { text: 'Soot looks at it for a long time. Then it takes it.', hold: 1800, tune: 1 }, { fig: 'sootsmile', text: '"It does not show," says Soot. It turns your hand over. "It does not show on you at all."' },
      { fig: 'soot', text: '"I opened for one day," it says. "By noon everything in there was black. They were so angry. So I closed, and waited for him to come back. He said five minutes."' },
      { text: 'The glass is clean now, and the light falls on the note. The signature has run all the way down the door and out over the step. Soot has looked at it every day. "I think it was a short name," it says.' },
      { photo: 'kin_city', cam: [.5, .5, 1.5], text: 'Soot opens the shutters. The street goes quiet. Then somebody asks what the black one costs.', hold: 1800 }, { photo: 'kin_city', cam: null, cls: 'end', text: 'They are all black. Soot names a price.', hold: 2600 }
    ],
    open: ['Soot sells umbrellas, liquorice and shoes, all of them black. There\'s a queue outside most mornings.', 'There\'s a sign in Soot\'s window now that says TOUCH EVERYTHING.', 'Soot\'s shaken hands with every customer today. It\'s got all their names written down.', 'Soot has a cake of soap in the window that people can look at but can\'t buy.', 'When Soot waves, its hand is exactly level with the old mark on the glass.']
  },
  sea: {
    who: 'salt', name: 'Salt', sign: 'the white shop', nobody: 'The light goes round, so it must be standing on something.',
    first: ['On the next rock there\'s a lighthouse with a shop at the bottom. The shutters are white with salt. It has the same sign as yours, but the weather\'s eaten the first word.', 'You need the captain\'s glasses to read the note on the door. Back in 5 minutes, it says. Whatever comes after that has a barnacle on it.'],
    idle: ['The light goes round, and when it gets to your shop it stays there a little longer than it should.', 'There isn\'t a boat over there, or a footprint.', 'The washing\'s out over there, hung very straight and by now as stiff as a board.', 'On the quay they\'ll tell you in a low voice that the lamp lights itself. After that they\'d rather talk about herring.', 'The light blinks back when you wave at it.'],
    steps: [
      { when: shelf3(45), touch: 'signal', rounds: [[0, 0, 1], [1, 0, 0, 1]], say: 'The light\'s doing something new tonight, a few blinks and then a long wait. You\'ve got a lamp as well.', after: 'The light stops dead. Then it does it all again, very fast, while a shadow runs up and down the stairs. The boats saw it too and will go as far as that one shines.' },
      { when: given3(2), say: 'You can read some of it by now. It says: SEND SOMETHING. BY THE BASKET. NOTHING WET.', any: [], no: 'It comes back in the basket with a note in very neat handwriting. Thank you, it says. I am not allowed. It is damp.',
        yes: 'The basket goes over on its line and comes back with a note in very neat handwriting: Thank you. I have put it next to the others. There are no others yet.', pays: 60 },
      { when: given3(5), say: 'It says: I HAVE READ ABOUT STREETS. IS THERE ONE YOU DO NOT NEED?', any: ['Street'], no: 'It comes back in the basket. Thank you, says the note. That is not how it was described.',
        yes: 'The street goes over in the basket. All that week you can see a lamp being carried up one side of it at night and down the other.', pays: 90 },
      { when: given3(8), touch: 'signal', rounds: [[1, 1, 0], [0, 1, 0, 0, 1], [1, 0, 1, 1, 0, 0]], say: 'The light takes its time tonight so that you\'ll be sure to get all of it.', after: 'What it said was: I CANNOT COME DOWN. I MUST NOT GET WET. And then: NEITHER CAN YOU, I THINK.' },
      { when: S => given(S) >= 9 && !!S.seen.tables && !!S.got['Calculating machine'], say: 'It says: ONCE A YEAR THE WATER GOES AWAY. I HAVE COUNTED THE MINUTES. I DO NOT KNOW WHICH DAY IT IS.', any: [], no: 'The basket brought it back nice and dry, but without a word about which day.', yes: 'The basket stays over there a long while. Then the light goes out for the first time in living memory and comes on again. It had only gone to look for its umbrella.', pays: 0 }
    ],
    scene: S => [
      { text: 'The water goes out. It goes on going out. Between the two rocks there is sand that nobody has seen before.', hold: 1500, low: 1 }, { text: 'Somebody comes walking across it, very straight, under an umbrella. It is not raining.', hold: 1200 },
      { fig: 'salt', text: 'It wipes its feet for a long time. "Salt," it says, and bows. A little of it falls on the floor.' }, { fig: 'salt', text: '"I have kept the light on. He asked me to. He said five minutes."' },
      { fig: 'salt', text: `"I have counted them," says Salt. "It has been ${big(minutes(S))}."`, hold: 1500 }, { fig: 'salt', text: 'It looks round your shop. Its chin shakes. "I am not allowed to cry," it says. "It takes my face off."' },
      { text: 'You pull out a chair. Nobody has ever offered it one. He should have.', hold: 1200, tune: 1 }, { fig: 'saltsmile', text: 'It sits down. It looks at its own knees. "So that is what they do," says Salt.' },
      { note: 'N.', text: 'It has the note in its pocket. It has kept perfectly, like everything it keeps. You can read the signature. It is an N.' },
      { photo: 'kin_sea', cam: [.5, .35, 1.6], text: 'When the water comes back, Salt is up there again.', hold: 1800 }, { photo: 'kin_sea', cam: null, cls: 'end', text: 'The light still stops at your window every time. Now it is on purpose.', hold: 2600 }
    ],
    open: ['People row over to Salt\'s shop with fresh fish and home again with fish that\'ll keep.', 'You and the light blink at each other across the water until it\'s late.', 'Salt writes down everything that people say to it, in a thin book that gets carried about all day.', 'Salt wants another street because the first one\'s worn through.', 'There\'s a chair for you in the basket. Salt thinks you should have one as well.']
  },
  night: {
    who: 'dust', name: 'Dust', sign: 'the open shop', nobody: 'There\'s one letter in the dust on the counter, with room for the rest of the word behind it.',
    first: ['There\'s another shop at the end of the quay. The odd thing about this one is that it\'s open, with the lamp out and not a soul in there.', 'It has the same sign as yours, with the first word dusted off. On the door frame there\'s a note so faded that you have to read it with your fingers: Back in 5 minutes.'],
    idle: ['Everything in there is covered in dust, which is the same thickness all over, right out to the edges.', 'When you breathe out, the dust in the corner moves a little further in, out of your way.', 'Shh, it says in very small letters in the dust on the counter.', 'The door swings halfway shut in the draught that comes in with you.', 'For a moment after you\'ve said hello you think you\'re going to get an answer.'],
    steps: [
      { when: shelf3(45), touch: 'still', ms: 9000, say: 'In the dust on the counter it says: STAND STILL.', after: 'The dust comes down and something\'s being written on the counter. It takes a long time to get from HELL to the O.' },
      { when: given3(2), say: 'On the counter it says: SOMEWHERE SOFT TO', any: [], no: 'It\'s still clean the next night, and the letters have been drawn once more, a little deeper: SOFT', yes: 'The next night it\'s grey all over, with a dent in the middle where something very light has lain down and turned over once.', pays: 60 },
      { when: given3(5), say: 'Now it says: I SAW SOME ONCE. THROUGH THE SKYLIGHT. IT WAS WARM. WHAT WAS IT', any: ['Sunshine'], no: 'You wait until the letters have blown away and the same ones are written again.',
        yes: 'You put the sunshine on the counter. The dust gets up to dance in it, slowly, because it thinks that nobody is watching. He is.', pays: 90 },
      { when: given3(8), touch: 'still', ms: 21000, say: 'The whole counter this time: SIT DOWN. DO NOT SNEEZE. THIS TAKES A WHILE.' }
    ],
    scene: S => [
      { text: 'You sit as still as something on a shelf. You are good at that.', hold: 1500 }, { text: 'It begins at the floor. Two small feet. It loses them again, and starts over.', hold: 1500, low: 1 },
      { fig: 'dust', text: 'Then somebody is standing there, grey and soft at the edges. You can see the wall through it.', hold: 1200 }, { fig: 'dust', text: '"Dust," it says. "I think. It was written down somewhere."' },
      { fig: 'dust', text: '"He did not mean to make me. He only sighed. I heard him say so."' }, { fig: 'dust', text: '"He closed the door so carefully when he went. So there would be no draught. I have thought about that a lot."', hold: 1200 },
      { fig: 'dust', text: '"What was I going to say?" says Dust.' }, { text: 'You do not say anything. You never do. You go on sitting there.', hold: 1600, tune: 1 }, { fig: 'dustsmile', text: '"Yes," says Dust. "That was it. Thank you."' },
      { note: 'N.', text: 'It has drawn the signature on the counter, so as not to forget it. It is an N.' },
      { photo: 'kin_night', cam: [.5, .55, 1.6], text: 'It stays until somebody opens a window.', hold: 1800 }, { photo: 'kin_night', cam: null, cls: 'end', text: 'Then it comes back.', hold: 2600 }
    ],
    open: ['There\'s a grey sort of person in the open shop now. You see it best if you look a little to one side.', 'It took Dust the whole evening to write GOOD EVENING on the counter.', 'If you\'ve lost something you can ask Dust, who\'s been lying on it.', 'You both had to wait for Dust to come down again after Einar had sneezed on his way past.', 'How long have you been here? Dust has told you on the counter every night, but not in numbers you can read.']
  }
};

// The stranger, once somebody has come out. He says this before he asks his riddle
const KINLINES = ['I see that you have been across the street. I would rather you did not tell me about it.', 'Was it angry? I believe I should have been, in its place.', 'I keep meaning to go over there. What does one bring?', 'How long would you say that five minutes is? I put the same question to all of them.', 'Is it at least warm in there?'];

// All four on one quay
const TOWALL = 'He has measured his rope. He says there is one thing he has always wanted to try.';
const TABLE = S => [
  { text: 'The captain borrows rope from everybody he knows. It takes one evening. He knows a lot of people who own too much rope.' }, { text: 'He tows the black shop, and the white one, and the one that is hardly there. He tows them very slowly, because of the dust.', low: 1 },
  { photo: 'quay', cam: [.2, .42, 2.2], text: 'Four shops on one quay.', hold: 1800 }, { photo: 'quay', cam: [.75, .42, 2.2], text: 'It says the same thing over all the doors.', hold: 1500 },
  { fig: 'sundry', text: 'Sundry walks from one to the next and reads the signs. "I only painted one," he says.' }, { nobody: 1, text: 'Nobody stands at the back.', hold: 1200 },
  { nobody: 1, text: '"That was me," says Nobody.' }, { nobody: 1, text: '"I could not hold the rope. So I went to find somebody who could. I breathed on everything I came across. And then they stood there and looked at me, and I did not know what you say."' },
  { nobody: 1, text: '"So I said what you said."', hold: 1500 }, { fig: 'sundry', text: 'Sundry takes off his cap. It takes him a while to find somewhere to put it.', hold: 1200 },
  { fig: 'soot', text: 'Soot says that five minutes is five minutes.' }, { fig: 'salt', text: `Salt says the exact number. It is ${big(minutes(S))}.` }, { fig: 'dust', text: 'Dust has forgotten that it was angry. Then it remembers. Then it goes over and sits down next to him.', hold: 1200 },
  { nobody: 1, text: '"You came back," says Dust. "I was fetched," says Nobody. He looks at you.', hold: 1500 },
  { photo: 'table', cam: [.5, .62, 1.9], text: 'Somebody puts out cups. Sundry pours. There are six of them, and he counts twice.', hold: 1500, quartet: 1 }, { photo: 'table', cam: [.24, .58, 2.2], text: 'Soot does not touch the tablecloth. Then it does. Nobody says a word about it.', hold: 3500, quartet: 2 },
  { photo: 'table', cam: [.76, .58, 2.2], text: 'Salt laughs so much that it has to be swept up a little.', hold: 3500, quartet: 3 }, { photo: 'table', cam: [.5, .3, 2], text: 'It turns out that each of them has been humming its own part. For a hundred and thirty years they have all been a little annoyed that it did not sound like more.', hold: 5000, quartet: 4 },
  { photo: 'table', cam: null, cls: 'end', text: 'It sounds like more.', hold: 6000 }
];

// The thirteenth step. In the night, after the table
const STEP13 = {
  ask: 'Thirteen steps. You have counted it before and turned round. The last one is wider than the others.', button: 'Stand on it',
  scene: [
    { cls: 'black', text: 'It holds.', hold: 1200, low: 1 }, { cls: 'black', text: 'It is as wide as a doorstep. Somebody has put a mat on it.', hold: 1200 }, { photo: 'thirteenth', cam: [.5, .3, 1.8], text: 'There is a shop down here. The awning has your stripes. Over the door there are two nails and no sign.', hold: 1800, low: 1 },
    { photo: 'thirteenth', cam: [.5, .55, 2], text: 'The shutters are down. There is a light under them, and somebody walks through it, and stops.', hold: 1800 }, { note: 'Back in<br>5 minutes<br>M.', text: 'There is a note.', hold: 2200 },
    { note: 'Back in<br>5 minutes<br>M.', text: 'You know the handwriting. You have a whole book of it.', hold: 2200, low: 1 }, { note: 'Back in<br>5 minutes<br>M.', text: 'The ink is wet.', hold: 2400 }
  ],
  leave: 'Leave it', take: 'Take it down',
  left: [{ cls: 'black', text: 'You leave it where it is and go up. You count the steps, and you do not say the number.', hold: 1500 }],
  taken: [{ cls: 'black', text: 'You take it down. You fold it twice and put it in the book.', hold: 1200 }, { cls: 'black', text: 'Nobody will have to read it.', hold: 1500 }, { cls: 'black', text: 'You go up. Twelve.', hold: 1500, steps: 1 }]
};
Object.assign(LINES, { 'Two cups': [[S => S.table, 'There are six now.'], ...(LINES['Two cups'] || [])] });
SUNDRY.push('He\'s been down to the quay, and the black one\'s got a better till, he says.', 'He\'s sure he only asked for one helper. At night you can hear him counting how many of you there are.');
DEEDS.push(
  ['Somewhere else', 'You let the captain tow your house away to somewhere else while you were still in it.', S => S.tow.length > 1, '*'],
  ['Imported', 'You sold them a thing from so far away that they didn\'t have a word for it.', S => S.seen.far, '*'],
  ['Handshake', 'You shook hands with Soot. It doesn\'t show on you at all.', S => kin(S).includes('city'), '*'], ['Dry feet', 'You pulled out a chair for Salt, who hadn\'t been asked to sit down in all those years.', S => kin(S).includes('sea'), '*'], ['Bless you', 'You managed not to sneeze in there, for Dust\'s sake.', S => kin(S).includes('night'), '*'],
  ['One too many', 'You put your hand on a shape on the shelf that shouldn\'t have been there.', S => S.seen.extra, '*'], ['Six cups', 'He put out a cup for each of them before he had to sit down and count them all again.', S => S.table, '*'], ['Two nails', 'You went down and came back up.', S => S.step13 === 1, '*'], ['Twelve', 'You took it down.', S => S.step13 === 2, '*']
);
if (typeof module !== 'undefined') module.exports = { ACROSS, KINLINES, TOWALL, TABLE, STEP13, kin };
