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
    who: 'soot', name: 'Soot', sign: 'the black shop', bare: 'You\'d have to pick something up from your own shelf first and bring it over.', nobody: 'You get no answer when you knock. There\'s a smudge on the inside of the glass that wasn\'t there when you came.',
    first: ['Right across the street there\'s a closed shop with the same awning as yours, only black, and the same sign over the door, except that the first word has gone.', 'There\'s a note on the door that says Back in 5 minutes. The signature\'s run in the rain and it could be anybody\'s.'],
    idle: ['You can\'t see in. The windows have been blackened from the inside.', 'You can hear paper being unwrapped in there until you knock.', 'The light at the back goes out as soon as you look at it.', 'It says CLOSED on the glass, written with a finger from the inside, and the finger slipped on the D.', 'People cross the street before they get to it.'],
    steps: [
      { when: shelf3(45), say: 'There\'s writing in the black on the window: WHAT DO YOU WANT, and under it in smaller letters: LEAVE SOMETHING. NOTHING WHITE.', any: [], no: 'In the morning it\'s still on the step with a black circle round it. It must\'ve been too white for this shop.',
        yes: 'It\'s gone in the morning, and on the step there are some black fingerprints and a black coin.', pays: 30 },
      { when: given3(2), say: 'Now it says on the glass: I TOUCHED IT AND NOTHING HAPPENED. NOW BRING SOMETHING I CAN RUIN.', any: [], no: 'It\'s back on the step with a note: THAT IS RUINED ALREADY. BRING SOMETHING WHITE.',
        yes: 'It\'s back on the step and black all over, apart from one small white spot in the middle where whoever it was managed to stop.', pays: 60 },
      { when: given3(5), say: 'The letters are smaller today: WHERE DO YOU COME FROM. LEAVE SOME OF IT.', any: ['Mud'], no: 'In the morning it\'s still on the step, just as you left it. Under the letters it says: NO. WHERE YOU COME FROM. WHAT IS ON THE FLOOR THERE.',
        yes: 'You leave a lump of mud on the step. In the morning it\'s been patted, and the handprint\'s still in it. Yours is the same size.', pays: 90 },
      { when: given3(8), touch: 'wipe', say: 'You could wipe the glass, which is black all over tonight. There\'s a tapping on the inside of it, quite low down.', under: 'HERE', hold: 'There\'s a hand against the glass on the other side. Put yours where it is.' }
    ],
    scene: S => [
      { text: 'For a good while neither of you takes your hand away from where it\'s warm.', hold: 1500, low: 1 },
      { cls: 'black', text: 'Then you can hear the key being turned on the inside, first the wrong way and then the right one.', hold: 1200, low: 1 },
      { fig: 'soot', text: 'There\'s somebody in the doorway, just your size and black all over except for the eyes. "Don\'t touch me," says Soot, "I come off on things."' },
      { fig: 'soot', text: 'You\'d like to say that it doesn\'t matter, but you\'ve never said a word in your life, so you hold out your hand.', hold: 1200 },
      { text: 'Soot looks at it for a long time. Then it wipes its own hand on its apron, which makes neither of them any cleaner, and takes yours.', hold: 1800, tune: 1 },
      { fig: 'sootsmile', text: 'It turns your hand over to look at the back as well. "It doesn\'t show," says Soot. "It doesn\'t show on you at all."' },
      { fig: 'soot', text: '"I was open for one day," it says, "and by noon everything I\'d picked up was black and they were all shouting. So I shut the door and waited for him to come back. He\'d said five minutes."' },
      { text: 'Now that the glass is clean, the light falls on the note. The signature\'s run all the way down the door and out over the step, and Soot has looked at it every day. "I think it was a short name," it says.' },
      { photo: 'kin_city', cam: [.6, .5, 1.5], text: 'In the morning Soot opens the shutters, and it goes quiet in the street until an old man with a pigeon on his hat asks what the black one costs.', hold: 1800 },
      { photo: 'kin_city', cam: null, cls: 'end', text: 'Soot names a price for the black one, and the whole queue wants to shake hands on it.', hold: 2600 }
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

// The stranger, once somebody has come out. He says this before he asks his riddle. The first one is the first he says, always and to everybody, because the answer comes at the table
const KINLINES = ['How long would you say that five minutes is? I put the same question to all of them.', 'I see that you have been across the street. I would rather you did not tell me about it.', 'Was it angry? I believe I should have been, in its place.', 'And what would you like, yourself? No, it can wait.', 'I keep meaning to go over there. What does one bring?', 'Is it at least warm in there?'];

// All four on one quay
const TOWALL = 'He\'s been out on the quay all morning measuring rope, and there\'s something he\'d like to try with it, if you\'ve got an evening to spare.';
// Fourteen cards, and in the middle of them the one with clock: 1, where the player turns the hand (CLOCK in helper.js). quartet: the voices that hum, one more for each
const TABLE = S => [
  { photo: 'quay', cam: [.2, .42, 2.2], low: 1, text: 'The captain borrows some rope and tows the other three in, very slowly because of the dust. "But I only painted one," says Sundry when he sees the signs.', hold: 1800 },
  { nobody: 1, text: '"That was me," says Nobody. "I went to find somebody who could hold the rope, and breathed on whatever I came across. Then I said what you said."', hold: 1500 },
  { photo: 'table', cam: [.5, .62, 1.9], text: 'Sundry takes off his cap and can\'t find anywhere to put it. Then he pours the tea, and there are six cups, which he counts twice.', hold: 1500 },
  { fig: 'salt', clock: 1, text: '"Five minutes is five minutes," says Soot. Salt has a list with it that says something else, and draws a clock on the tablecloth, in salt.', hold: 1200 },
  { fig: 'string', text: 'Sundry takes the string out of his pocket and puts it on the table. It was round your boots once, and it\'s got two small teeth at one end.', hold: 2600 },
  { fig: 'sundry', text: '"I gave it a pull and it went dark," he says, "and when I came up again that was what I had in my hand. I thought I was too late."', hold: 1500 },
  { fig: 'salt', text: '"The note said five," says Salt. "You gave it four."', hold: 3000 },
  { nobody: 1, text: 'It takes a while before Nobody says anything. "I talked to everybody, all day long, and I had nobody to talk to. I asked for one more, and that one asked too."', hold: 2200 },
  { nobody: 1, text: '"Each of us asked the next one to mind the shop," he says. "I believed that one of us was doing it."', hold: 1800 },
  { captain: 1, text: 'The captain puts a teaspoon straight. "So that\'s what they were waiting for," he says.', hold: 1800 },
  { nobody: 1, text: '"Would you have been back?" says Sundry. Nobody looks into his cup. "I do not know," he says. "I said five because you always did."', hold: 3000 },
  { photo: 'table', cam: [.76, .58, 2.2], text: 'Dust has forgotten that it was angry, and goes over and sits down next to him. "You came back," it says. "I was fetched," says Nobody, and looks at you.', hold: 2600, quartet: 1 },
  { photo: 'table', cam: [.24, .58, 2.2], text: 'Soot won\'t touch the tablecloth, and then it does. Salt laughs so much at the sight of it that it has to be swept up a little.', hold: 3500, quartet: 2 },
  { photo: 'table', cam: [.5, .3, 2], text: 'It turns out they\'ve each been humming one part of it all this time, and thought it sounded a bit thin.', hold: 5000, quartet: 3 },
  { photo: 'table', cam: null, cls: 'end', text: 'It sounds like more.', hold: 6000, quartet: 4 }
];
Object.assign(LINES, { 'Two cups': [[S => S.table, 'Two out of six, and he\'s washed them himself.'], ...(LINES['Two cups'] || [])] });
const QUAYSIDE = ['He\'s been down to the quay, and the black one\'s got a better till, he says.', 'He\'s sure he only asked for one helper. At night you can hear him counting how many of you there are.', 'He\'s bought a new ball of string, and he looked at the end of it before he paid.']; // what Sundry says as well, once they have all sat at the table
DEEDS.push(
  ['Somewhere else', 'You let the captain tow your house away to somewhere else while you were still in it.', S => S.tow.length > 1, '*'],
  ['Imported', 'You sold them a thing from so far away that they didn\'t have a word for it.', S => S.seen.far, '*'],
  ['Handshake', 'You shook hands with Soot. It doesn\'t show on you at all.', S => kin(S).includes('city'), '*'], ['Dry feet', 'You pulled out a chair for Salt, who hadn\'t been asked to sit down in all those years.', S => kin(S).includes('sea'), '*'], ['Bless you', 'You managed not to sneeze in there, for Dust\'s sake.', S => kin(S).includes('night'), '*'],
  ['One too many', 'You put your hand on a shape on the shelf that shouldn\'t have been there.', S => S.seen.extra, '*'], ['Six cups', 'He put out a cup for each of them before he had to sit down and count them all again.', S => S.table, '*'], ['Two nails', 'You dug all the way down to your own awning, and the sign over the door was gone.', S => !!S.other && S.dug >= 9, '*'], ['Twelve', 'Eleven of them were for it, and then there was you.', S => S.fate === 'no' || !!S.lid, '*']
);
if (typeof module !== 'undefined') module.exports = { ACROSS, KINLINES, TOWALL, TABLE, kin };
