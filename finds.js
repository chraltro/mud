// What cannot be mixed: things out of the ground, things people bring home, and what the bench makes of them.
// Loads last of the content, after every place there is. Rules are in engine.js, the screens in yard.js.
if (typeof module !== 'undefined') { Object.assign(globalThis, require('./data.js'), require('./below.js'), require('./places.js'), require('./kin.js')); for (const p of ['city', 'sea', 'night']) if (require('fs').existsSync(__dirname + `/${p}.js`)) Object.assign(globalThis, require(`./${p}.js`)); }
{ const last = FAMS.pop(); FAM.old = ['Old things', 'that nobody understands', 'metal']; FAMS.push('old', last); }

// Sheets of their own, not in the row of eight for each place. An empty name keeps all of it closed to players
const SHEETOF = { finds: 'icons/finds.webp?v=066ff9eb' }, yardOpen = () => typeof document === 'undefined' || !!SHEETOF.finds || !!READY.all;

// One line each, the same way as in data.js. Their icons are a sheet of their own, icons/finds.webp?v=066ff9eb, in this order
const FINDS = plant(`
Spade|metal|#9aa7b4|#8a5a34|build,sharp|Earth+Iron,Mud+Iron,Sand+Iron,Iron+Garden,Iron+Farm,Farmer+Iron|Ash shaft, good blade, and it's up to the customer to know when to stop.|a spade with a worn wooden handle and a clean iron blade with a little soil on the tip
Glass pear|old|#e8f1f4|#c9a24a|pretty,shiny||Pear of thin glass with a thread in it, far from ripe.|an old clear glass light bulb with a brass screw cap and one thin curled wire inside, not lit
Giant's coin|old|#6d757d|#4a525a|shiny,loud||Iron, as wide as a cartwheel. Mind the hole it was lying on.|a large round cast iron manhole cover with a grid of raised squares, seen at an angle
Wizard's hat|old|#f07a26|#f7f9fb|magic,loud||Striped, heavy for a hat, smells of road.|an orange traffic cone with two white bands and a square black foot
Clock with a belt|old|#c3ced8|#5c3b26|shiny,write||Too small for a wall, glass scratched, stopped at four minutes past two.|a scratched old wristwatch with a worn brown strap, plain dial without numbers, the short hand pointing right and slightly up, the long hand pointing almost straight up
Flat black stone|old|#1d2430|#5c6773|shiny,pretty||Shiny enough to see your face in. Anton cools his bread on one.|a thin flat black glass rectangle with rounded corners and one crack across a corner, lying at an angle, a pale reflection in it
Board of teeth|old|#e9e4d6|#9b968a|scary,loud||Flat, with a mark on every tooth. The dentist didn't want it.|a dusty old beige computer keyboard at an angle, all its keys blank, two of them missing
Rainbow with a hole|old|#d9e2ea|#b78fe0|pretty,shiny,magic||Hang it in the cherry tree to keep the birds off. The hole's for the string.|a shiny round silver disc with a small hole in the middle and a rainbow sheen, hanging from a loop of string
Elk shield|old|#c9252d|#ffd23c|scary,travel||Pointed shield with a red edge, for fighting elk.|a triangular yellow road sign with a thick red edge and a plain black silhouette of an elk, one bent corner
Iron flower|old|#7d8896|#4a525a|shiny,scary||One iron leg, one glass eye, coin stuck in it, ran out at four minutes past two.|an old grey parking meter on a short iron post with a round glass window at the top and a coin slot, a plain clock face without numbers behind the glass
Snake with two teeth|old|#f7f9fb|#c3ced8|scary,pet||Hasn't bitten yet.|a coiled white electric cable ending in a round plug with two metal pins, posed like a snake raising its head
Wall snout|old|#f7f9fb|#c9d3dc|pet||Pig's nose in plaster. The rest of the pig must be further in.|a white wall socket with a round hollow and two small holes in it, set in a broken piece of plaster and brick
Clock with two faces|old|#2f6d4d|#f7f9fb|loud,write||The hands have come off on both sides, but the marks they left say four minutes past two.|a round double-sided station clock hanging from an iron bracket, white dials without numbers, a small bird's nest with straw on top, some rust
Bent key|old|#8b98a5|#5c6773|build||There's one lying in a drawer in every house, and it doesn't fit any of the doors.|a small L-shaped six-sided steel hex key
Rune stone|earth|#8f979e|#c4472f|write,build||Memorial to Ulf, put up by Ulf, with the price at the bottom.|a tall standing grey stone with a carved red winding band of simple angular marks and moss at its foot
Long tooth|beast|#f0e2c0|#c79d52|sharp,scary||As long as a man. The dentist has seen it and gone home.|one huge curved ivory mammoth tusk with a cracked root
Golden tear|earth|#f2a93b|#b86a12|pretty,warm||Clear yellow drop, warm to hold, with a fly in it.|a smooth lump of honey coloured amber with a small fly inside
Print in slate|earth|#6d757d|#3a4048|scary||Footprint of a large lizard, and beside it one of a shoe.|a flat broken slab of dark slate with one big three-toed footprint pressed into it and next to it a smaller print of a shoe with a heel
Screw in a stone|earth|#4a525a|#c3ced8|build,magic||Stone older than the hill, screw still tight.|a rough round black stone with the flat steel head of one screw sitting deep in it, a six-sided hole in the screw
Hollow stone|earth|#4a525a|#cfd8e0|shelter,magic|Bent key+Screw in a stone|Small round room in a stone, empty, lately swept.|a rough round black stone opened in two halves like a box, a perfectly smooth empty round space inside
Broken door|old|#d8463a|#f6f1e6|build,shelter||The half with the handle. The writing goes on past the edge.|the splintered left half of a red wooden door with a brass handle and a few large scratched white strokes that run off the broken edge
Cage on wheels|old|#c3ced8|#c9252d|travel,loud||Wire basket on wheels, all but one of them good.|an empty steel wire shopping trolley with a red handle, one small wheel turned sideways
Three-eyed lantern|old|#2f3a34|#ffc928|magic,trouble||Glass eyes, one above the other. People stop in front of it.|a tall dark green traffic light with three round glass eyes, red, yellow and green, all of them unlit and dusty
Blind turtle|old|#2b313a|#8b98a5|pet,clean||Flat black turtle, found under a bed with its nose against the wall.|a round flat dark robot vacuum cleaner with one small button on top and a bumper in front, covered in fluff
Smallest brick|old|#c9252d|#8c1a20|build,trouble||Red, hollow, for a very small house. Not to be left on the floor.|a single small shiny red plastic toy brick with eight round studs on top
Loud vest|old|#d8f03a|#c3ced8|shiny,shelter||Very yellow. People will let you in and not ask why.|a bright yellow safety vest with two silver bands, a little dirty
Cloth drum|old|#8b98a5|#5c6773|music,sleep||Makes no sound when hit. Ida talks to it.|a small round smart speaker covered in grey woven cloth, with a smooth flat top
Lens|craft|#bfe6ea|#c9a24a|write,light||Brass reading glass, for small print and splinters.|a round glass lens in a brass ring with a short wooden handle
Printing press|craft|#5c3b26|#c3ced8|write,loud||Prints a sheet a minute, so check the spelling first.|a small old wooden printing press with a big screw and a lever, a blank sheet of paper lying in it
Clockwork|metal|#d9a02e|#9a6a14|loud,build||Brass wheels, well oiled, for anything that has to go round.|three brass cogs of different sizes biting into each other with a small coiled spring
Steam engine|metal|#2f6d4d|#c9252d|loud,warm,hot||Strong as a team of horses, and wants coal every hour.|a small green steam engine with a brass boiler, one red flywheel and a chimney with a white puff
Spade with a twist|metal|#c3ced8|#c9252d|sharp,loud|Spade+Clockwork,Clockwork+Knife,Clockwork+Sword|Goes through stone, clay and most kinds of floor.|a big hand-cranked drill with a red frame, a brass cog and a long spiral steel bit
`, 'home').map((it, n) => Object.assign(it, { own: 'finds', c: n, depth: 8 })); // own: the sheet they are painted on. c: the cell
FINDS[0].depth = 5;

// What they do with things the village already has. Result: the pairs
const MORE = {
  Museum: "Glass pear+House,Giant's coin+House,Clock with a belt+House,Flat black stone+House,Board of teeth+House,Elk shield+House,Rune stone+House,Clock with two faces+House",
  City: 'Three-eyed lantern+Village', Wizard: "Wizard's hat+Person", Castle: 'Smallest brick+Toddler', House: 'Bent key+Wood', Boat: 'Broken door+Sea', Rainbow: 'Rainbow with a hole+Sun', Knight: 'Elk shield+Person,Elk shield+Horse', Treasure: 'Loud vest+Thief,Spade+Pirate,Spade+Map',
  Coin: 'Iron flower+Hammer', Clock: 'Clock with two faces+Hammer,Clock with a belt+Wall,Clockwork+Wood', Cart: 'Cage on wheels+Horse', Genie: 'Cloth drum+Ghost', Pig: 'Wall snout+Mud', Rope: 'Snake with two teeth+Knife', Mirror: 'Flat black stone+Soap', Newspaper: 'Printing press+Paper,Printing press+Village,Printing press+City,Printing press+Thief',
  Book: 'Printing press+Ink', Telescope: 'Lens+Lens,Lens+Star,Lens+Moon,Lens+Pirate', Glasses: 'Lens+Person', Fire: 'Lens+Sun', Robot: 'Clockwork+Person,Clockwork+Golem,Clockwork+Statue', Train: 'Steam engine+Wheel,Steam engine+Cart,Steam engine+Horse', Ship: 'Steam engine+Boat', Steam: 'Steam engine+Water', Well: 'Spade+Water', Garden: 'Spade+Flower,Spade+Seed',
  Geyser: 'Spade with a twist+Water', Volcano: 'Spade with a twist+Mountain', Dentist: 'Spade with a twist+Person', Fossil: 'Spade with a twist+Stone', Dinosaur: 'Golden tear+Egg,Print in slate+Egg', Unicorn: 'Long tooth+Horse', History: 'Rune stone+Book', Viking: 'Rune stone+Person'
};
// What the bench makes is the only way to these. Whoever has one already keeps it
const BEHIND = ['Telescope', 'Newspaper', 'Train', 'Robot'];
if (yardOpen()) { for (const k in R) if (BEHIND.includes(R[k])) delete R[k]; for (const x in BY) { BY[x].rec = BY[x].rec.filter(k => R[k]); BY[x].uses = BY[x].uses.filter(([, r]) => !BEHIND.includes(r)); } }
for (const r in MORE) MORE[r].split(',').forEach(p => { const [a, b] = p.split('+'); if (!BY[r] || !BY[a] || !BY[b]) throw Error('Unknown thing in ' + r + ' = ' + p); const k = key(a, b); if (R[k]) throw Error(`Double recipe ${k} for ${R[k]} and ${r}`); R[k] = r; BY[r].rec.push(k); BY[a].uses.push([b, r]); if (a !== b) BY[b].uses.push([a, r]); });
for (const x in BY) BY[x].uses.sort((a, b) => (b[1] === 'Spade' || (b[1] === 'Museum' && BY[x].own)) - (a[1] === 'Spade' || (a[1] === 'Museum' && BY[x].own))); // clues speak of these first: a whole branch hangs on each of them
PAIR['Lens+Sun'] = 'Mind the ants! They haven\'t done anything to you.';

// Pairs that make nothing and are worth it. They cost nobody any patience
const WONDER = {
  'Glass pear+Lightning': 'It shone all by itself for a moment before it went back to being an earring.', 'Glass pear+Fire': 'I don\'t think it wants to be held over a flame like a candle, but it might want to be something like one.', 'Glass pear+Tree': 'Go on, hang it on the tree! It looks right at home there.',
  'Flat black stone+Lightning': 'There was a face in it, all lit up and smiling! No, now it\'s a stone again.', 'Flat black stone+Flat black stone': 'Nothing! I don\'t know why, but I really thought they\'d have something to say to each other.', 'Flat black stone+Toddler': 'That child hasn\'t made a sound since we gave it that stone.', 'Flat black stone+Bread': 'Anton\'s been bent over it for an hour, when he only came to show you how it cools a loaf.',
  'Snake with two teeth+Wall snout': 'There was a bit of a silence after you\'d fitted them together.', 'Snake with two teeth+Snake': 'The snake\'s moved down to the other end of the shelf.', 'Snake with two teeth+Lightning': 'It bit you! I don\'t think it meant to.', 'Wall snout+Lightning': 'It hummed, very low, like something that\'s just about to start.', 'Wall snout+Knife': 'No.', 'Wall snout+Toddler': 'It took a good lump of butter and both of us pulling to get that finger out again.', 'Wall snout+Pig': 'They could be cousins, if one of them hadn\'t let itself go.',
  'Board of teeth+Dentist': 'He\'d like to know who did this to it, and what they charged, and whether they\'re still at it.', 'Board of teeth+Cat': 'The cat walked across it, very slowly, before it lay down right in the middle and went to sleep.', 'Board of teeth+Monkey': 'It\'s had a go at every one of them. I wouldn\'t read anything into that for a while yet.',
  'Blind turtle+Cat': 'The cat\'s sitting on top of it, looking straight ahead, waiting for it to go somewhere.', 'Blind turtle+Lightning': 'It turned round by itself, set off across the floor and bumped into the wall over there.', 'Blind turtle+Dust': 'It moved a little just then, I\'m almost sure it did.',
  'Three-eyed lantern+Lightning': 'The whole street\'s come to a standstill in front of it now it\'s red, waiting for it to change.', 'Three-eyed lantern+Person': 'What\'s he waiting for? There\'s nothing coming from either side!', 'Cloth drum+Lightning': 'It said it was sorry, but it didn\'t quite catch that.', 'Cloth drum+Hollow stone': 'It fits perfectly in there. Why did you take it out again so quickly?', 'Cloth drum+Drum': 'You tried them both and only got a drum sound out of the one.',
  'Cage on wheels+Goat': 'The goat got in by itself and wants to be pushed.', 'Cage on wheels+Toddler': 'There\'s a little seat in it, just the right size! They must\'ve had children as well.', 'Cage on wheels+Coin': 'Oh, it took the coin and let go of something! I didn\'t know it was holding on to anything.', 'Bent key+Key': 'Well, at least one of them opens something!', 'Bent key+Family': 'Half of them aren\'t speaking after they put up a shelf with it and had screws left over.',
  'Elk shield+Bear': 'It\'s no good showing it that, a bear can\'t read!', "Giant's coin+Tax": 'He says it\'s good money, he just hasn\'t found anyone who\'d help him carry it to the shop.', "Wizard's hat+Wizard": 'He stood in the road with it on, and people walked round him.', 'Rainbow with a hole+Tune': 'Turn it over. No, turn it back again! There\'s something on it, we just can\'t hear where.',
  'Clock with a belt+Clock': 'One of them must be right, if we only knew which.', 'Clock with two faces+Clock with a belt': 'The marks on that one say the same as the hands on the other. You haven\'t touched either of them.', 'Clock with a belt+Iron flower': 'The other one stopped at four minutes past two, the same minute as this one ran out.', 'Clock with two faces+Iron flower': 'They stopped at the same time, in spite of lying such a long way from each other in the ground.',
  'Smallest brick+Smallest brick': 'It clicked! Do it again. No, give me one, I want to try.', 'Smallest brick+Person': 'He stepped on it and said a word I hadn\'t heard before.', 'Broken door+Wall': 'You put it up against the wall. It still doesn\'t lead anywhere.', 'Loud vest+Night': 'I can still see you from over here! Maybe that\'s what it\'s for.', 'Print in slate+Dinosaur': 'Its foot fits right in there! Whose is the other one, then?', 'Golden tear+Fire': 'You can smell a forest, and it isn\'t any of ours.', 'Rune stone+Viking': 'According to him, and he read the whole stone out to us, Ulf paid far too much for it.'
};
for (const p in PLACE) Object.assign(WONDER, PLACE[p].WONDER);
for (const k in WONDER) { const [a, b] = k.split('+'); if (!BY[a] || !BY[b]) throw Error('Unknown thing in ' + k); const q = key(a, b); if (R[q]) throw Error('A wonder is a recipe: ' + k); if (q !== k) { WONDER[q] = WONDER[k]; delete WONDER[k]; } }

/* ---------- the ground ---------- */
const GROUND = [ // from, to in spades (a spade is about a hand, so a road can lie two metres down), what a spade costs, what you need, how it looks, what lies in it
  { from: 0, to: 11, cost: 3, need: 'Spade', col: '#893f1b', name: 'Garden', in: ['Glass pear', "Giant's coin", "Wizard's hat", 'Clock with a belt'] },
  { from: 11, to: 26, cost: 6, need: 'Spade', col: '#3c3d47', name: 'Something grey and flat, with a white line on it', in: ['Flat black stone', 'Board of teeth', 'Rainbow with a hole', 'Elk shield', 'Clock with two faces'] },
  { from: 26, to: 48, cost: 10, need: 'Spade with a twist', col: '#79311f', name: 'Bricks, lying down', in: ['Snake with two teeth', 'Wall snout', 'Iron flower', 'Bent key'] },
  { from: 48, to: 80, cost: 14, need: 'Spade with a twist', col: '#9b8053', name: 'Clay that\'s never been touched', in: ['Rune stone', 'Long tooth'] },
  { from: 80, to: 130, cost: 22, need: 'Steam engine', col: '#2d415c', name: 'Rock', in: ['Golden tear', 'Print in slate', 'Screw in a stone'] }
];
const PIT = {
  first: 'Put the spade in where the ground\'s soft and hold it down to dig. When it rings, let go!',
  start: ['It smells of rain here, and a bit like coins. That\'s as good a place as any to start.', 'People have walked all over this! You can feel how hard it\'s been packed.', 'That\'s a new hole started, then.'],
  near: ['Something\'s ringing, a little further down.', 'You\'re very close to it now.', 'The spade\'s making a different sound now.'],
  got: 'Out of the ground',
  through: ['You went straight through it at {m} spades! Never mind, there\'ll be another one in the next hole.', 'Crack! That was something, {m} spades down. Remember that for next time.', 'Oh no, that\'s too far! It was {m} spades down until you went through it.'],
  stop: ['Earth.', 'There\'s just more earth here, the same as the last lot.', 'It was only a root and it let go when you pulled.', 'You checked it twice to be sure it was only an ordinary stone.', 'There\'s nothing there. It\'s lovely earth, though, you could grow all sorts in it.', 'You waited a bit until the worm had got out of the way.'],
  end: { 'Spade with a twist': 'It won\'t go any deeper with that! You\'ll need something with a lot more bite to it.', 'Steam engine': 'It\'s solid rock from here on and you\'d need a whole team of horses to get through that.', '': 'The digging went on for a moment down below you after you\'d stopped.' },
  poor: 'There\'s no money left in the purse, you\'ll have to go up and sell something before you go on.', empty: 'You\'ve had everything out of this ground that was ever going to come up.'
};

/* ---------- the bench ---------- */
// What was it for? Three things of your own that belong with it. right: what it was. else: what the village will also believe
const BENCH = {
  'Glass pear': { cost: 30, ask: 'It must\'ve hung from this end. It\'s as light as anything, feel! What was it for?', settle: 'It\'s an earring, they all say so! Even the doctor\'s bought himself a pair.', line: 'An earring, as worn by half the village.', right: [],
    shine: ['Fire', 'Candle', 'Sun', 'Star', 'Lightning', 'Lighthouse', 'Moon', 'Firework', 'Night', 'Comet'], glow: 'You\'re nearly sure it ought to shine. You wait until it\'s dark, and nothing happens, and in the end you write down earring.' },
  'Flat black stone': { cost: 60, make: 'Lens', ask: 'There are some small round eyes on the back of it. What do you think they were for?', right: ['Glasses', 'Glass', 'Window', 'Mirror', 'Crystal ball', 'Bottle', 'Star', 'Telescope', 'Owl', 'Ice', 'Diamond'], done: 'It was for looking through! You took out one of the small eyes and ground a big one just like it.', line: 'Something to look through, among other things.',
    else: [[['Bread', 'Dough', 'Oven', 'Pie', 'Cake', 'Pizza', 'Flour', 'Gingerbread house'], 'A stone for cooling bread on. Anton\'s quite certain.'], [['Night', 'Moon', 'Obsidian', 'Stone', 'Dream', 'Witch'], 'A piece of the night that fell off. Sister Agnes has written to ask if they want it back.']] },
  'Cage on wheels': { cost: 150, needs: 'Lens', make: 'Steam engine', ask: 'You can see through the lens how worn the handle is! They must\'ve pushed this thing for years. What would they have wished for?', right: ['Steam', 'Fire', 'Horse', 'Lava', 'Geyser', 'Oven', 'Pot', 'Water', 'Cart', 'Coal'].filter(x => BY[x]), done: 'It shook and shouted and set off, still turning left, as soon as you put a fire in where the shopping used to go.', line: 'People had to push it the whole way themselves until they came up with something better.',
    else: [[['Goat', 'Dog', 'Cat', 'Chicken', 'Monkey', 'Bear', 'Wolf', 'Sheep', 'Pig'], 'A cart for tired animals. Old Tore takes the goat out in it.'], [['Toddler', 'Family', 'Grandmother', 'Person', 'Blanket', 'Farmer'], 'It\'s for children, you can tell by the seat! It\'s the first thing here that\'s made any sense.']] },
  'Board of teeth': { cost: 300, needs: 'Lens', make: 'Printing press', ask: 'Look through the lens! There\'s a mark on every tooth, and they\'re all different. What was it for?', right: ['Book', 'Ink', 'Paper', 'History', 'Map', 'Opera'], done: 'They\'re letters, all of them! If you can move them about you can say anything you like, twice if you want to.', line: 'Every tooth\'s a letter! They must\'ve bitten the words into something.',
    else: [[['Dentist', 'Sugar', 'Caramel', 'Shark', 'Wolf', 'Vampire', 'Person', 'Bear'], 'A giant\'s jaw, now in the dentist\'s window.'], [['Violin', 'Drum', 'Tune', 'Trumpet', 'Bagpipes', 'Singer', 'Band', 'Lullaby'], 'An instrument. Fru Lund practises on it every evening and you can hear it click.']] },
  'Clock with two faces': { cost: 600, needs: 'Printing press', make: 'Clockwork', ask: 'It\'s full of small wheels that bite into each other, round and round. What could anyone want that for?', right: ['Clock', 'Wheel', 'Iron', 'Hourglass', 'Bell', 'Hammer', 'Rust', 'Cart', 'Time'], done: 'It still goes round, even with all these wheels left over after you put it back together!', line: 'It told the same time to people who were going different ways.',
    else: [[['King', 'Queen', 'Lawyer', 'Mirror', 'Thief', 'Prince', 'Person', 'Statue'], 'It\'s a judge! You hang it between two people who can\'t agree and it takes both sides.'], [['Bird', 'Nest', 'Owl', 'Egg', 'Nightingale', 'Chicken', 'Goose', 'Duck'], 'A birdhouse, with a lot of extra bits on it to look nice.']] }
};
const LACKS = 'Nothing on your shelf would do for this one yet: {ask} You get your money back.'; // the same on a page with three questions, where it costs nothing to be told
const SHORT = ['No, it\'s got nothing to do with any of those! I don\'t think you\'ve got the right things yet, so leave it there until you\'ve made some more.', 'Only one of those has anything to do with it. There aren\'t three of them on your shelf, so come back to it when you\'ve got more to choose from.', 'Two of those belong with it, but there isn\'t a third one on your shelf yet. It can lie there until you\'ve made it.']; // when there are not three of them to be had, whatever is tried
const NOTYET = ['We don\'t know enough about it yet to ask the right question, however often you turn it over.', 'Not yet, there\'s something else you\'ll have to work out before this one.', 'It can lie there a bit longer, you\'ll know more about it later on.'];
const HITS = ['No, it\'s got nothing to do with any of those!', 'Only one of those has anything to do with it.', 'Two of those belong with it. Swap the third one for something else.'];

/* ---------- the road ---------- */
// Who goes, what they come home with, what it costs, and what they did not have with them the first time
const TRIPS = {
  ragnar: { find: 'Broken door', cost: 60, tag: 'warm', go: 'He\'s got his boots on already, and he\'s promised to knock first, at every door.', no: 'He\'s come home to find something warm. The wind blew right through the houses.', back: 'He\'s brought half a door home with him. There was writing on every wall, he says, the same everywhere. He can\'t read but he could see that much.' },
  viggo: { find: 'Smallest brick', cost: 80, tag: 'light', go: 'He\'s packed a pen. He means to find the soul of the place, no, the heart of it.', no: 'He sat down when it got dark and waited for morning, and he\'ll need something that shines next time.', back: 'He had a light this time but he still found it with his bare foot.' },
  solveig: { find: 'Cage on wheels', cost: 130, tag: 'drink', go: 'She\'s taken the big hammer and she doesn\'t say when she\'ll be back.', no: 'An iron cupboard full of bottles behind glass took her coin and kept the bottles, so she\'s come home thirsty.', back: 'It turns left, so she had to come home the long way round by the mountain.' },
  old: { find: 'Three-eyed lantern', cost: 170, tag: 'eat', go: 'The goat decides which way they go, the same as always.', no: 'They came home when the goat had eaten the food and then the map.', back: 'He couldn\'t tell you why he and the goat waited in front of it at that crossroads until it got dark.' },
  kaja: { find: 'Blind turtle', cost: 220, tag: 'sharp', go: 'She\'s taken along a list of everything that could go wrong.', no: 'There was a door that hadn\'t been opened for a very long time and she needs something to cut it with.', back: 'This was under one of the beds, which had all been made, trying to get out through the wall.' },
  magnus: { find: 'Loud vest', cost: 280, tag: 'write', go: 'He goes in his capacity as mayor and he\'s had cards made for it.', no: 'He had nothing in writing to show them at the gate, so he stood by the sign for a while and came home.', back: 'He could go in anywhere once he\'d put it on. The houses are empty, but he still thinks it was the vest.' },
  ida: { find: 'Cloth drum', cost: 0, tag: 'sweet', go: 'You said no every time she asked. When you looked round she\'d gone.', no: 'She turned back at the bridge because the sweets had run out. You\'re quite sure you never gave her any.', back: 'She was home before supper. It was lonely out there, she says.' }
};
{ // what stands on the row before they have been there once. It is about what they will need, and does not say what it is
  const W = { ragnar: "He says there hasn't been a fire in any of those stoves for a long time.", viggo: "He's heard that it gets dark early out there.", solveig: "It's two days on foot, through nothing but dust.", old: "The goat won't set off before it knows what's for dinner.", kaja: "She can't leave a closed door alone and some of them out there are stuck fast.", magnus: "He'd like to have it on paper that he's been there.", ida: "She says she can walk for as long as her pocket's full." };
  for (const p in W) TRIPS[p].want = TRIPS[p].want || W[p];
}
const ROAD = { name: 'The road', away: ['Not back yet. It\'s a long way on foot.', 'There hasn\'t been any word yet. I wouldn\'t worry, there hardly ever is.', 'It could be any day now.'], none: 'They\'ve all had enough of walking for now.', hate: '{who} won\'t carry that. It\'ll have to stay here.', took: 'takes {x} along.' };
const LONG = 12; // mixes and sales until somebody is back

/* ---------- three people who need just the thing that opens a new part of the game ---------- */
const ERRANDS = [
  { p: 'old', want: 'Spade', when: S => S.got.Iron, pays: 45, text: 'The goat\'s standing on something in the garden and won\'t get off it. I don\'t suppose you\'d have something to dig with?', more: ['It\'s still out there, the goat. I\'ve put a blanket on it. What was it now, yes, something to dig with.', 'The goat\'s scraping at it with one foot. I\'d rather we did it properly, with whatever it is one digs with.'], yes: 'You see to the digging. I\'ll go and stand with the goat.', news: 'The goat\'s watching the hole.' },
  { p: 'ragnar', want: 'Map', when: S => S.got.Paper && S.sales > 24, pays: 60, text: 'There are empty houses out past the fields. If I went to look, would you have something I could find home by?', more: ['I went to look at the houses and came home from the wrong side. Is there something that shows you the way?', 'I\'d go back to the empty houses, where they don\'t believe I\'ve been, if I could find my way home after.'], yes: 'Thank you. It\'s only a walk, you understand.', news: 'He\'s packed a fortnight\'s things for what he says is only a walk.' },
  { p: 'magnus', want: 'Museum', when: S => Object.keys(S.got).filter(x => BY[x].own).length > 2, pays: 90, text: 'Old things are turning up all over, as I\'m sure you\'ve noticed, and the village needs a house to keep them in.', more: ['The village needs a house for the old things. I\'ve got them in my kitchen for the time being and eat standing up.', 'It\'s been put to me that children are playing with the old things. We need a house to keep them in. The things, I mean.'], yes: 'Excellent. I shall open it myself. There\'s a speech, but you needn\'t stay for it.', news: 'They\'ve had to light the lamps so he can see his speech, because he\'s still opening it.' }
];
for (const p in PLACE) ERRANDS.push(...PLACE[p].ERRANDS || []); // the ones in the other places. Saves count them, so a new one goes last in its place, and a new place after the others

/* ---------- money that has nothing to do in the city ---------- */
// from: where he offers it. most: what the till at home takes, so that nobody comes back to a village where nothing costs anything any more
const SACK = { from: ['city', 'sea'], most: 3000, name: 'A sack for the village', text: 'You\'ve bought everything he had for you here, and there\'s always something to pay for at home. He\'ll row it over at three coins here for one there, and this time that makes {n}.', sent: 'The captain\'s sitting on the sack and won\'t get up again until he\'s at the village. There\'ll be {n} more in the till when you get home.', full: 'He\'s tried, but the till at home won\'t shut if he puts any more in it.' };

/* ---------- the way to the rope: what the captain says as long as he lacks something that pulls ---------- */
// One line for each step, always the first one that can be taken (ropeway in engine.js). None of them names a thing that has not been found
const WAY = {
  spade: 'He\'s tried it with oars and got as far as the end of the quay, so it\'ll have to be an engine. The ground behind your shop is full of old iron if you\'d something to dig with, and he\'s heard a rumour about that.',
  map: 'It\'ll take an engine, and there\'s enough old iron for one out at the empty houses. Whoever goes to look has got to find the way home again, though, and he\'s heard a rumour about that too.',
  send: 'He still needs an engine. There\'s a cart out at the empty houses that never had a horse, and Solveig could walk there from your back door and be home with it in a few days.',
  back: 'Somebody\'s just come in at your back door with dust up to the knees. He\'d ask there about the engine before he asked anybody else.',
  museum: 'You could work out an engine from all those old things of yours, he\'s sure of it, if they had a house of their own to lie in. There\'s a rumour about how you get one of those.',
  dig: 'You haven\'t dug far enough down for an engine yet, he says. It\'s when the ground goes grey that it gets interesting.',
  parts: 'He thinks the old thing on your bench is waiting for something that isn\'t on your shelf yet, and he won\'t get his engine before it\'s there. He\'s heard a rumour that might help.',
  lens: 'If he were you he\'d begin with the flat black stone on your bench. He\'s seen his own face in it and can\'t believe that\'s all it was for, and it won\'t turn into an engine by lying there.',
  last: 'He keeps walking round the cage on your bench, because it\'s got wheels and a handle and he\'d give a lot to see it go by itself. That\'d be his engine.',
  wait: 'There\'s nothing you can do about the engine until they\'re home from the empty houses, so he\'s gone back to mending his oars.'
};

/* ---------- said once, along the way ---------- */
const OLDFOUND = S => FINDS.filter(i => i.fam === 'old' && S.got[i.id]).length;
const ASIDES = [ // name in S.seen, when, whose face, what it is about (not shown: what is said has to stand alone, in about 110 letters, or it runs out of the tray on a small phone), what is said
  ['rsi', S => Object.keys(S.mixes).length + S.misses >= 190, 'holm', 'He looks at your hand', 'He looks at your hand and tells you to rest it. That\'s RSI, he says, from doing the same thing to the same thing.'],
  ['years', S => S.sales >= 45, 'old', 'It is his birthday', 'He\'s a hundred and sixty-one today, he says. After you\'ve grown up you get one when the leaves come and one when they go.'],
  ['law', S => S.sales >= 60 && S.bench['Flat black stone'] === 1, 'magnus', 'He reads out the oldest law', 'The oldest law is one line, he says. No phones. Nobody knows what a phone is and nobody\'s got one, so it works.'],
  ['pears', S => S.bench['Glass pear'] && S.sold['Glass pear'], 'birte', 'Everybody wants one', 'You only sold the one glass pear but by evening the whole village has got them in their ears.'],
  // what everybody is quite sure about. All of it is wrong, and all of it is remembered later on. See STORY.md, and keep it wrong
  ['afternoon', S => OLDFOUND(S) >= 3, 'agnes', 'She has seen the old things', 'Those old things are from the Quiet Afternoon, she says. Nobody knows what happened except that it was trolls.'],
  ['witness', S => S.seen.afternoon && S.sales >= 70, 'anton', 'He knows of a man who was there', 'It was trolls, the Quiet Afternoon, he says. His grandmother knew a man who saw one, or it may have been a cow.'],
  ['vote', S => S.seen.witness && S.sales >= 90, 'magnus', 'It has been settled', 'They\'ve voted on the Quiet Afternoon, he says. Trolls won by eleven votes to one. The one was the troll\'s own.'],
  ['alibi', S => S.seen.witness && !!S.got.Troll, 'old', 'He has asked the troll', 'He\'s asked the troll. It was at its sister\'s for the whole Quiet Afternoon. She says so too, but she\'s a troll.'],
  ['next', S => S.sales >= 70, 'gudrun', 'She doesn\'t say it out loud', 'There\'s no next village, she says, it\'s only the far side of the fjord. You\'ve got to have somebody to be better than.']
];
DEEDS.push(['Down to earth', 'You went out with a spade and came home with something.', S => Object.values(S.how).some(h => h[0] === 'd'), 'home'], ['Good ears', 'You stopped digging in time, three times running.', S => S.pit.row >= 3, 'home'], ['Entirely certain', 'You were so sure of what it was that people paid to hear it.', S => S.seen.wrong, 'home'], ['Somebody before you', 'You got the stone open, and it was clean inside, swept and everything.', S => S.got['Hollow stone'], 'home'], ['Everybody home', 'They\'ve all been out on the road and come home again, some of them several times.', S => Object.values(TRIPS).every(t => S.got[t.find]), 'home']);
{ const L = (id, f) => { LINES[id] = [...(LINES[id] || []), f]; }; for (const x in BENCH) { L(x, [S => S.bench && S.bench[x] === 1, BENCH[x].line]); (BENCH[x].else || []).forEach((e, n) => L(x, [S => S.bench && S.bench[x] === 'e' + n, e[1]])); } }
// The gate. Until the sheet is painted nothing here can be made, so no player meets a stand-in shape. ?everywhere opens it for trying it out
if (!yardOpen()) { const own = x => BY[x].own; for (const k in R) { const [a, b] = k.split('+'); if (own(a) || own(b) || own(R[k])) delete R[k]; } for (const x in BY) { BY[x].rec = BY[x].rec.filter(k => R[k]); BY[x].uses = BY[x].uses.filter(([o, r]) => !own(x) && !own(o) && !own(r)); } }
if (typeof module !== 'undefined') module.exports = { ERRANDS, FINDS, MORE, BEHIND, WONDER, GROUND, PIT, BENCH, NOTYET, HITS, TRIPS, ROAD, LONG, WAY, SACK, SHORT, LACKS, ASIDES, SHEETOF, yardOpen };
