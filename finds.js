// What cannot be mixed: things out of the ground, things people bring home, and what the bench makes of them.
// Loads last of the content, after every place there is. Rules are in engine.js, the screens in yard.js.
if (typeof module !== 'undefined') { Object.assign(globalThis, require('./data.js'), require('./below.js'), require('./places.js'), require('./kin.js')); for (const p of ['city', 'sea', 'night']) if (require('fs').existsSync(__dirname + `/${p}.js`)) Object.assign(globalThis, require(`./${p}.js`)); }
{ const last = FAMS.pop(); FAM.old = ['Old things', 'that nobody understands', 'metal']; FAMS.push('old', last); }

// Sheets of their own, not in the row of eight for each place. An empty name keeps all of it closed to players
const SHEETOF = { finds: 'icons/finds.webp' }, yardOpen = () => typeof document === 'undefined' || !!SHEETOF.finds || !!READY.all;

// One line each, the same way as in data.js. Their icons are a sheet of their own, icons/finds.webp, in this order
const FINDS = plant(`
Spade|metal|#9aa7b4|#8a5a34|build,sharp|Earth+Iron,Mud+Iron,Sand+Iron,Iron+Garden,Iron+Farm,Farmer+Iron|Everything is down there somewhere. The trick is to stop.|a spade with a worn wooden handle and a clean iron blade with a little soil on the tip
Glass pear|old|#e8f1f4|#c9a24a|pretty,shiny||A pear of thin glass with a thread in it. Not ripe.|an old clear glass light bulb with a brass screw cap and one thin curled wire inside, not lit
Giant's coin|old|#6d757d|#4a525a|shiny,loud||It lay over a hole. The hole is still there. Be careful.|a large round cast iron manhole cover with a grid of raised squares, seen at an angle
Wizard's hat|old|#f07a26|#f7f9fb|magic,loud||Striped, heavy, and it smells of road. The wizard has ordered eleven.|an orange traffic cone with two white bands and a square black foot
Clock with a belt|old|#c3ced8|#5c3b26|shiny,write||Scratched glass, a thin strap, four minutes past two. Too small for a wall.|a scratched old wristwatch with a worn brown strap, plain dial without numbers, the short hand pointing right and slightly up, the long hand pointing almost straight up
Flat black stone|old|#1d2430|#5c6773|shiny,pretty||You can see yourself in it. Anton cools his bread on it.|a thin flat black glass rectangle with rounded corners and one crack across a corner, lying at an angle, a pale reflection in it
Board of teeth|old|#e9e4d6|#9b968a|scary,loud||Every tooth has a mark on it. The dentist counted them twice and went home.|a dusty old beige computer keyboard at an angle, all its keys blank, two of them missing
Rainbow with a hole|old|#d9e2ea|#b78fe0|pretty,shiny,magic||Keeps the birds out of the cherry tree. It must have been made for that.|a shiny round silver disc with a small hole in the middle and a rainbow sheen, hanging from a loop of string
Elk shield|old|#c9252d|#ffd23c|scary,travel||Red edge, three corners, one elk. Ragnar carried it home and met one.|a triangular yellow road sign with a thick red edge and a plain black silhouette of an elk, one bent corner
Iron flower|old|#7d8896|#4a525a|shiny,scary||One leg, one eye, a coin stuck in its throat. It ran out at four minutes past two.|an old grey parking meter on a short iron post with a round glass window at the top and a coin slot, a plain clock face without numbers behind the glass
Snake with two teeth|old|#f7f9fb|#c3ced8|scary,pet||Two teeth, no eyes. It has not bitten anybody yet.|a coiled white electric cable ending in a round plug with two metal pins, posed like a snake raising its head
Wall snout|old|#f7f9fb|#c9d3dc|pet||A pig's nose in a wall. The rest of the pig is further in.|a white wall socket with a round hollow and two small holes in it, set in a broken piece of plaster and brick
Clock with two faces|old|#2f6d4d|#f7f9fb|loud,write||Rust, a bird's nest, and the hands are gone from both sides. The marks they left say four minutes past two.|a round double-sided station clock hanging from an iron bracket, white dials without numbers, a small bird's nest with straw on top, some rust
Bent key|old|#8b98a5|#5c6773|build||There was one in every house. It does not open anything.|a small L-shaped six-sided steel hex key
Rune stone|earth|#8f979e|#c4472f|write,build||It says that Ulf raised it, and what it cost him.|a tall standing grey stone with a carved red winding band of simple angular marks and moss at its foot
Long tooth|beast|#f0e2c0|#c79d52|sharp,scary||The dentist came back, saw it, and went home again.|one huge curved ivory mammoth tusk with a cracked root
Golden tear|earth|#f2a93b|#b86a12|pretty,warm||There is a fly in it. It was on its way somewhere.|a smooth lump of honey coloured amber with a small fly inside
Print in slate|earth|#6d757d|#3a4048|scary||A very large lizard walked here. Beside it walked somebody in shoes.|a flat broken slab of dark slate with one big three-toed footprint pressed into it and next to it a smaller print of a shoe with a heel
Screw in a stone|earth|#4a525a|#c3ced8|build,magic||The stone is older than the hill. The screw is still tight.|a rough round black stone with the flat steel head of one screw sitting deep in it, a six-sided hole in the screw
Hollow stone|earth|#4a525a|#cfd8e0|shelter,magic|Bent key+Screw in a stone|There is a small round room in it. Somebody has tidied.|a rough round black stone opened in two halves like a box, a perfectly smooth empty round space inside
Broken door|old|#d8463a|#f6f1e6|build,shelter||The half with the handle. The writing goes on where the door stops.|the splintered left half of a red wooden door with a brass handle and a few large scratched white strokes that run off the broken edge
Cage on wheels|old|#c3ced8|#c9252d|travel,loud||Three wheels go where you push. The fourth has plans.|an empty steel wire shopping trolley with a red handle, one small wheel turned sideways
Three-eyed lantern|old|#2f3a34|#ffc928|magic,trouble||Everybody stops in front of it. Nobody can say what they are waiting for.|a tall dark green traffic light with three round glass eyes, red, yellow and green, all of them unlit and dusty
Blind turtle|old|#2b313a|#8b98a5|pet,clean||Kaja found it under a bed, with its face to the wall.|a round flat dark robot vacuum cleaner with one small button on top and a bumper in front, covered in fluff
Smallest brick|old|#c9252d|#8c1a20|build,trouble||Viggo found it in the dark, with his foot. The poem is one word long.|a single small shiny red plastic toy brick with eight round studs on top
Loud vest|old|#d8f03a|#c3ced8|shiny,shelter||The mayor put it on, and nobody asked him what he was doing there.|a bright yellow safety vest with two silver bands, a little dirty
Cloth drum|old|#8b98a5|#5c6773|music,sleep||It makes no sound when you hit it. Little Ida tells it things.|a small round smart speaker covered in grey woven cloth, with a smooth flat top
Lens|craft|#bfe6ea|#c9a24a|write,light||Makes small things big. The mayor has asked to be looked at again.|a round glass lens in a brass ring with a short wooden handle
Printing press|craft|#5c3b26|#c3ced8|write,loud||Says the same thing to everybody. They still hear different things.|a small old wooden printing press with a big screw and a lever, a blank sheet of paper lying in it
Clockwork|metal|#d9a02e|#9a6a14|loud,build||Does one thing, over and over, and never asks why.|three brass cogs of different sizes biting into each other with a small coiled spring
Steam engine|metal|#2f6d4d|#c9252d|loud,warm,hot||Does the work of ten horses and shouts like eleven.|a small green steam engine with a brass boiler, one red flywheel and a chimney with a white puff
Spade with a twist|metal|#c3ced8|#c9252d|sharp,loud|Spade+Clockwork,Spade+Steam engine,Clockwork+Knife,Clockwork+Sword|It no longer asks the ground first.|a big hand-cranked drill with a red frame, a brass cog and a long spiral steel bit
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
PAIR['Lens+Sun'] = 'The ants would like a word.';

// Pairs that make nothing and are worth it. They cost nobody any patience
const WONDER = {
  'Glass pear+Lightning': 'For a moment it shone. Then it was an earring again.', 'Glass pear+Fire': 'You hold it over the flame. It does not want to be a candle. It wants to be something like it.', 'Glass pear+Tree': 'You hang it on a branch. It looks as if it has been there before.',
  'Flat black stone+Lightning': 'It lit up. Somebody you have never seen was smiling at you. Then it was a stone.', 'Flat black stone+Flat black stone': 'You hold them against each other. They have nothing to say. You had a feeling they might.', 'Flat black stone+Toddler': 'Quiet for four hours. Nobody understands it.', 'Flat black stone+Bread': 'Anton says it takes the heat out of the loaf. It has taken the heat out of Anton.',
  'Snake with two teeth+Wall snout': 'They fit. Nobody says anything for a while.', 'Snake with two teeth+Snake': 'The snake has moved to the other end of the shelf.', 'Snake with two teeth+Lightning': 'It bit you. It says it was not on purpose.', 'Wall snout+Lightning': 'It hummed, very low, like something about to begin.', 'Wall snout+Knife': 'No.', 'Wall snout+Toddler': 'A finger went in. It took butter to get it out.', 'Wall snout+Pig': 'They look at each other. One of them has let itself go.',
  'Board of teeth+Dentist': 'He would like to know who did this, and what they charged.', 'Board of teeth+Cat': 'The cat walks across it once, slowly. It lies down on it. It has been waiting for this.', 'Board of teeth+Monkey': 'Give it time.',
  'Blind turtle+Cat': 'The cat sits down on it and looks straight ahead. They wait.', 'Blind turtle+Lightning': 'It turned round, set off across the floor and found another wall.', 'Blind turtle+Dust': 'It moved a little. You are sure of it.',
  'Three-eyed lantern+Lightning': 'It turned red. Everybody stopped. It has not turned green.', 'Three-eyed lantern+Person': 'He is waiting. He looks both ways. There is nobody there.', 'Cloth drum+Lightning': 'It said that it was sorry, it did not quite catch that.', 'Cloth drum+Hollow stone': 'It fits. You take it out again.', 'Cloth drum+Drum': 'One of them is a drum.',
  'Cage on wheels+Goat': 'The goat has always known it would come to this.', 'Cage on wheels+Toddler': 'There is a seat for that. How did they know?', 'Cage on wheels+Coin': 'It takes the coin and lets go of something. You did not know it was holding on.', 'Bent key+Key': 'One of them opens things.', 'Bent key+Family': 'Two of them are not speaking. There are four screws left over.',
  'Elk shield+Bear': 'It cannot read.', "Giant's coin+Tax": 'He says it is legal. He has nobody to help him carry it.', "Wizard's hat+Wizard": 'He turns round once. How does he look? He looks like he should be walked around.', 'Rainbow with a hole+Tune': 'You turn it over. You turn it back. There is something on it, you just cannot hear where.',
  'Clock with a belt+Clock': 'One of them is right. It is not saying which.', 'Clock with two faces+Clock with a belt': 'The marks on one say what the hands say on the other. You did not set them.', 'Clock with a belt+Iron flower': 'One of them stopped and the other ran out. It was the same minute.', 'Clock with two faces+Iron flower': 'They lay a long way from each other. They stopped together.',
  'Smallest brick+Smallest brick': 'It clicks. You do it again. You do it for an hour.', 'Smallest brick+Person': 'A word you had not heard before.', 'Broken door+Wall': 'It does not go anywhere, and only half as far as it used to.', 'Loud vest+Night': 'You can still see it. That may be the point.', 'Print in slate+Dinosaur': 'It puts its foot in the print. It looks at the other one, and then at you.', 'Golden tear+Fire': 'It smells of a forest that nobody has walked in.', 'Rune stone+Viking': 'He says Ulf paid too much.'
};
for (const p in PLACE) Object.assign(WONDER, PLACE[p].WONDER);
for (const k in WONDER) { const [a, b] = k.split('+'); if (!BY[a] || !BY[b]) throw Error('Unknown thing in ' + k); const q = key(a, b); if (R[q]) throw Error('A wonder is a recipe: ' + k); if (q !== k) { WONDER[q] = WONDER[k]; delete WONDER[k]; } }

/* ---------- the ground ---------- */
const GROUND = [ // from, to in spades (a spade is about a hand, so a road can lie two metres down), what a spade costs, what you need, how it looks, what lies in it
  { from: 0, to: 11, cost: 3, need: 'Spade', col: '#893f1b', name: 'Garden', in: ['Glass pear', "Giant's coin", "Wizard's hat", 'Clock with a belt'] },
  { from: 11, to: 26, cost: 6, need: 'Spade', col: '#3c3d47', name: 'Something grey and flat, with a white line on it', in: ['Flat black stone', 'Board of teeth', 'Rainbow with a hole', 'Elk shield', 'Clock with two faces'] },
  { from: 26, to: 48, cost: 10, need: 'Spade with a twist', col: '#79311f', name: 'Bricks, lying down', in: ['Snake with two teeth', 'Wall snout', 'Iron flower', 'Bent key'] },
  { from: 48, to: 80, cost: 14, need: 'Spade with a twist', col: '#9b8053', name: 'Clay that nobody has touched', in: ['Rune stone', 'Long tooth'] },
  { from: 80, to: 130, cost: 22, need: 'Steam engine', col: '#2d415c', name: 'Rock', in: ['Golden tear', 'Print in slate', 'Screw in a stone'] }
];
const PIT = {
  first: 'You put the spade in where the ground is soft. Hold it down to dig. Let go when it rings.',
  start: ['It smells of rain and coins.', 'Somebody has walked here. Everybody has walked here.', 'The hole looks at you.'],
  near: ['Something rings.', 'There is something. Close.', 'The spade says a new word.'],
  got: 'Out of the ground',
  through: ['You went through it. It was {m} spades down. There is never only one of anything.', 'Crack. That was something, {m} spades down. You will know next time.', 'Too far. It was {m} spades down, and now it is in two places.'],
  stop: ['Earth.', 'More earth.', 'A root. It lets go of you.', 'A stone. An ordinary one. You check.', 'Nothing. It is good earth, though.', 'A worm. You both apologise.'],
  end: { 'Spade with a twist': 'The spade says no. It needs something that means it.', 'Steam engine': 'It is rock from here. You would need ten horses.', '': 'You stop. Somewhere below you the digging goes on for a moment.' },
  poor: 'The purse is empty. So is the hole.', empty: 'You have had everything out of this ground that wanted to come.'
};

/* ---------- the bench ---------- */
// What was it for? Three things of your own that belong with it. right: what it was. else: what the village will also believe
const BENCH = {
  'Glass pear': { cost: 30, ask: 'Something hung from this end. It weighs nothing. What was it for?', settle: 'An earring. Everybody agrees. The doctor has taken two.', line: 'An earring. Half the village has one by now.', right: [],
    shine: ['Fire', 'Candle', 'Sun', 'Star', 'Lightning', 'Lighthouse', 'Moon', 'Firework', 'Night', 'Comet'], glow: 'It ought to shine. You are nearly sure of it. You wait until it is dark. It does not. You write down: earring.' },
  'Flat black stone': { cost: 60, make: 'Lens', ask: 'On the back it has three small round eyes. What was it for?', right: ['Glasses', 'Glass', 'Window', 'Mirror', 'Crystal ball', 'Bottle', 'Star'], done: 'It was for looking. You take out one of the small eyes and grind a big one like it.', line: 'Something to look through. You feel there was more to it.',
    else: [[['Bread', 'Dough', 'Oven', 'Pie', 'Cake', 'Pizza', 'Flour', 'Gingerbread house'], 'A cooling stone. Anton has never been so sure of anything.'], [['Night', 'Moon', 'Obsidian', 'Stone', 'Dream', 'Witch'], 'A piece of the night. It fell off. Sister Agnes has written to somebody about it.']] },
  'Board of teeth': { cost: 150, needs: 'Lens', make: 'Printing press', ask: 'Under the lens every tooth has a mark, and no two are alike. What was it for?', right: ['Book', 'Ink', 'Paper', 'History', 'Map', 'Opera'], done: 'The marks are letters. If you can move them about, you can say anything, and say it twice.', line: 'Letters, one to each tooth. Somebody bit words into something.',
    else: [[['Dentist', 'Sugar', 'Caramel', 'Shark', 'Wolf', 'Vampire', 'Person', 'Bear'], 'The jaw of a giant. The dentist has put it in his window and raised his prices.'], [['Violin', 'Drum', 'Tune', 'Trumpet', 'Bagpipes', 'Singer', 'Band', 'Lullaby'], 'An instrument. Fru Lund practises on it every evening. It goes click.']] },
  'Clock with two faces': { cost: 300, needs: 'Printing press', make: 'Clockwork', ask: 'It has small wheels in its stomach, and each of them bites the next. What was it for?', right: ['Clock', 'Wheel', 'Iron', 'Hourglass', 'Bell', 'Hammer', 'Rust', 'Cart', 'Time'], done: 'You take it apart and put it together again. Three wheels are left over. They turn anyway.', line: 'It told the same time to people going different ways.',
    else: [[['King', 'Queen', 'Lawyer', 'Mirror', 'Thief', 'Prince', 'Person', 'Statue'], 'A judge. It hangs between people who disagree and takes both sides.'], [['Bird', 'Nest', 'Owl', 'Egg', 'Nightingale', 'Chicken', 'Goose', 'Duck'], 'A birdhouse. The rest is decoration.']] },
  'Cage on wheels': { cost: 600, needs: 'Clockwork', make: 'Steam engine', ask: 'The handle is worn where somebody pushed. They must have dreamt of something that did it for them. What?', right: ['Steam', 'Fire', 'Horse', 'Lava', 'Geyser', 'Oven', 'Pot', 'Water', 'Cart', 'Coal'].filter(x => BY[x]), done: 'You put a fire where the shopping was. It shakes, it shouts, and it goes. It still turns left.', line: 'People pushed it, and then one day they did not have to.',
    else: [[['Goat', 'Dog', 'Cat', 'Chicken', 'Monkey', 'Bear', 'Wolf', 'Sheep', 'Pig'], 'For animals that are tired. Old Tore takes the goat out in it on Sundays.'], [['Toddler', 'Family', 'Grandmother', 'Person', 'Blanket', 'Farmer'], 'For children. There is even a seat. It is the first thing here that makes sense.']] }
};
const NOTYET = ['You turn it over three times. You do not know enough to ask it anything.', 'Not yet. Something comes before this.', 'It lies there. It is patient. It has been patient for a long time.'];
const HITS = ['None of those. It lies there and lets you.', 'One of those belongs to it.', 'Two of those belong to it. The third is in the way.'];

/* ---------- the road ---------- */
// Who goes, what they come home with, what it costs, and what they did not have with them the first time
const TRIPS = {
  ragnar: { find: 'Broken door', cost: 60, tag: 'warm', go: 'He is retired from this. He has already put his boots on.', no: 'There was a wind through all the houses. He came home for something warm.', back: 'There was writing on every wall, he says. The same everywhere. He cannot read, but he can see that. He brought half a door.' },
  viggo: { find: 'Smallest brick', cost: 80, tag: 'light', go: 'He will find the soul of the place, he says. He has packed a pen.', no: 'It got dark. He sat down where he was until it was light, and then he came home. He needs something that shines.', back: 'He had light with him, and he found it with his foot all the same.' },
  solveig: { find: 'Cage on wheels', cost: 130, tag: 'drink', go: 'She does not say when she will be back. She takes the big hammer.', no: 'There was an iron cupboard full of bottles behind glass. It took her coin and kept them all. She came home thirsty.', back: 'Two days there, five days home. It turns left. She came round the mountain.' },
  old: { find: 'Three-eyed lantern', cost: 170, tag: 'eat', go: 'The goat decides the way. That is how they have always done it.', no: 'The goat ate the food. Then it ate the map. Then they came home.', back: 'It stood where two roads met. He and the goat waited in front of it until it got dark. He does not know why.' },
  kaja: { find: 'Blind turtle', cost: 220, tag: 'sharp', go: 'She has a list of what could go wrong. It is a good list.', no: 'There was a door that had not been opened for a very long time. She needs something to cut it with.', back: 'Every bed was made. Under one of them she found this. It had tried to get out through the wall.' },
  magnus: { find: 'Loud vest', cost: 280, tag: 'write', go: 'He goes as mayor. He has had cards made.', no: 'He came to a gate with a sign on it. He had nothing in writing. He stood there for a while, and went home.', back: 'He put it on, and he could go in everywhere. There was nobody there to stop him. He thinks it was the vest.' },
  ida: { find: 'Cloth drum', cost: 0, tag: 'sweet', go: 'She has asked eleven times. You say no. She has gone.', no: 'She turned back at the bridge. The sweets were finished. There had not been any sweets.', back: 'She was home before supper. She says it was lonely.' }
};
{ // what stands on the row before they have been there once. It is about what they will need, and does not say what it is
  const W = { ragnar: 'Nobody has lit a stove out there for a long time, he says.', viggo: 'He has heard that the evenings are long out there.', solveig: 'It is two days on foot, and all of it is dust.', old: 'The goat would like to know what there is for dinner.', kaja: 'Some of the doors out there are stuck. She does not like a closed door.', magnus: 'He would like to have it on paper that he was there.', ida: 'She says she can walk as far as her pocket lasts.' };
  for (const p in W) TRIPS[p].want = TRIPS[p].want || W[p];
}
const ROAD = { name: 'The road', away: ['Not back yet.', 'Nobody has heard anything. That is how it usually sounds.', 'Any day now.'], none: 'There is nobody left who wants to go. For now.', hate: 'That stays here. {who} will not carry it.', took: 'takes {x} along.' };
const LONG = 12; // mixes and sales until somebody is back

/* ---------- three people who need just the thing that opens a new part of the game ---------- */
const ERRANDS = [
  { p: 'old', want: 'Spade', when: S => S.got.Iron, pays: 45, text: 'The goat has found something in the garden. It is standing on it and will not move. I need something to dig with.', more: ['The goat is still standing there. I have put a blanket on it. I need something to dig with.', 'The goat has begun to scrape with one foot. I would rather we did it properly. With what?'], yes: 'Good. You dig. I will talk to the goat.', news: 'The goat has stepped aside. It is watching the hole.' },
  { p: 'ragnar', want: 'Map', when: S => S.got.Paper && S.sales > 24, pays: 60, text: 'There are houses out there with nobody in them. I could go and look. I would need something to find home by.', more: ['I went to look at the empty houses. I came home from the wrong side. I need something that shows the way.', 'Nobody believes me about the empty houses. I could go back, if I had something to find home by.'], yes: 'I am retired. I am only going for a walk.', news: 'Is retired. Has packed.' },
  { p: 'magnus', want: 'Museum', when: S => Object.keys(S.got).filter(x => BY[x].own).length > 3, pays: 90, text: 'There are old things all over the village and nobody knows what they are. We need a house to not know it in.', more: ['The old things are in my kitchen now. I eat standing up. We need a house for things that nobody knows.', 'Children are playing with the old things, and one of them is winning. We need a house to keep them in.'], yes: 'I shall open it myself. I have written a speech. You may go home.', news: 'Is still opening it.' }
];
for (const p in PLACE) ERRANDS.push(...PLACE[p].ERRANDS || []); // the ones in the other places. Saves count them, so a new one goes last in its place, and a new place after the others

/* ---------- said once, along the way ---------- */
const OLDFOUND = S => FINDS.filter(i => i.fam === 'old' && S.got[i.id]).length;
const ASIDES = [ // name in S.seen, when, whose face, what it is about (not shown: what is said has to stand alone, in about 110 letters, or it runs out of the tray on a small phone), what is said
  ['rsi', S => Object.keys(S.mixes).length + S.misses >= 190, 'holm', 'He looks at your hand', 'He looks at your hand. RSI. You get it from doing the same thing to the same thing. It does not end well. Rest.'],
  ['years', S => S.sales >= 45, 'old', 'It is his birthday', 'A hundred and sixty-one today, he says. You get one when the leaves come and one when they go. Children get one.'],
  ['law', S => S.sales >= 60 && S.bench['Flat black stone'] === 1, 'magnus', 'He reads out the oldest law', 'The oldest law is one line, he says. No phones. Nobody knows what a phone is. Nobody has one, so it works.'],
  ['pears', S => S.bench['Glass pear'] && S.sold['Glass pear'], 'birte', 'Everybody wants one', 'You have sold a glass pear. By evening the whole village has them in their ears.'],
  // what everybody is quite sure about. All of it is wrong, and all of it is remembered later on. See STORY.md, and keep it wrong
  ['afternoon', S => OLDFOUND(S) >= 3, 'agnes', 'She has seen the old things', 'Those old things are from the Quiet Afternoon, she says. Nobody knows what happened. It was trolls.'],
  ['witness', S => S.seen.afternoon && S.sales >= 70, 'anton', 'He knows somebody who was there', 'The Quiet Afternoon was trolls, he says. His grandmother knew a man who saw one. It may have been a cow.'],
  ['vote', S => S.seen.witness && S.sales >= 90, 'magnus', 'It has been settled', 'They took a vote on the Quiet Afternoon, he says. Eleven for trolls and one against. The one was the troll.'],
  ['alibi', S => S.seen.witness && !!S.got.Troll, 'old', 'He has asked the troll', 'He has asked the troll. It spent the Quiet Afternoon with its sister. She says the same, but she is a troll.'],
  ['next', S => S.sales >= 70, 'gudrun', 'She does not say it loud', 'There is no next village, she says. It is only the far side of the fjord. Somebody has to be worse than us.']
];
DEEDS.push(['Down to earth', 'You dug something up on purpose.', S => Object.values(S.how).some(h => h[0] === 'd'), 'home'], ['Good ears', 'You stopped in time, three times running.', S => S.pit.row >= 3, 'home'], ['Entirely certain', 'You were certain, and people paid to hear it.', S => S.seen.wrong, 'home'], ['Somebody before you', 'You opened a stone. It had been cleaned.', S => S.got['Hollow stone'], 'home'], ['Everybody home', 'All of them came back. One of them more than once.', S => Object.values(TRIPS).every(t => S.got[t.find]), 'home']);
{ const L = (id, f) => { LINES[id] = [...(LINES[id] || []), f]; }; for (const x in BENCH) { L(x, [S => S.bench && S.bench[x] === 1, BENCH[x].line]); (BENCH[x].else || []).forEach((e, n) => L(x, [S => S.bench && S.bench[x] === 'e' + n, e[1]])); } }
// The gate. Until the sheet is painted nothing here can be made, so no player meets a stand-in shape. ?everywhere opens it for trying it out
if (!yardOpen()) { const own = x => BY[x].own; for (const k in R) { const [a, b] = k.split('+'); if (own(a) || own(b) || own(R[k])) delete R[k]; } for (const x in BY) { BY[x].rec = BY[x].rec.filter(k => R[k]); BY[x].uses = BY[x].uses.filter(([o, r]) => !own(x) && !own(o) && !own(r)); } }
if (typeof module !== 'undefined') module.exports = { ERRANDS, FINDS, MORE, BEHIND, WONDER, GROUND, PIT, BENCH, NOTYET, HITS, TRIPS, ROAD, LONG, ASIDES, SHEETOF, yardOpen };
