// The second half of the game. SPOILERS for everything. Content only, the rules are in engine.js.
// Three people: Sundry made two helpers in 1887. The first got the breath and no body (Nobody). The second got a body
// of mud and the breath (Mud, the player). Then he went down for some string. Things that get lost end up below.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./data.js'));

// lost thing: [what it says in the dark, what it was last seen with, owner, what the owner says, what the owner remembers]
const LOST = {
  'The other sock': ['We were two. Then there was a wash.', ['Sock']],
  'The other half': ['They cut us in two. He ate the other one and fell asleep.', ['Pizza']],
  'The other boot': ['One step, and a long wet noise. He hopped home.', ['Swamp']],
  'Page four': ['They turn from three to five and nobody says a word.', ['Newspaper']],
  'The receipt': ['I was eaten. I still remember the total.', ['Goat']],
  'The roof': ['The wind asked if I wanted to see the sea.', ['Storm', 'Tornado', 'Wind']],
  'A brilliant thought': ['He had me at breakfast. By the front door I was gone.', ['Egg', 'Bread', 'Milk', 'Jam']],
  'Eight lives': ['There were nine of us. She will walk along that roof.', ['Cat']],
  'The quiet': ['We had lovely evenings, this street and I. Then somebody gave a child a present.', ['Drum', 'Bagpipes']],
  'A reflection': ['I still get dressed every evening. He never comes to the mirror.', ['Vampire', 'Mirror']],
  'The point': ['They talked for two hours. I left after five minutes and they did not notice.', ['Lawyer', 'Opera']],
  'Yesterday': ['Everybody asks about the other one.', ['Tomorrow', 'Time']],
  'The way back': ['He had me when he set out. Then he asked a local.', ['Map', 'Desert']],
  'Eyebrows': ['There was a small bang. After that he looked surprised about everything.', ['Oven'], 'anton', 'Finally. Now I can look worried again. I have been saving it up.', 'My grandfather sold Sundry two buns every morning. One for each of them, he said. One always came back whole.'],
  'The right word': ['I was on the tip of his tongue. Then somebody said good morning.', ['Book', 'Paper'], 'viggo', 'Stay. The word was stay. It would have been useful at the time.', 'There is an old rhyme about this shop. "One of them was born, and one of them was stirred." That is all anybody has left of it.'],
  'An oar': ['There were two of us on the water. After me she only went in circles.', ['Boat', 'Ship'], 'gudrun', 'Forty years in circles. I told everybody it was the current.', 'My mother rowed Sundry across once. Alone. She asked about the other one. Never on water, he said. Never on water.'],
  'The extra vote': ['They counted one more of us than there were people. Then somebody got a hat.', ['Crown'], 'magnus', 'It is for me. I know every hand in this village and it is none of them. Nobody voted for me.', 'Your shop is in the town books from 1887. Same owner the whole way down the page. I have been meaning to look into that.'],
  'Ring number one': ['He was nervous and dropped me twice. She laughed. That was the first one.', ['Ring'], 'birte', 'This is from the first one. I did not do anything to the first one.', 'He bought it here. He said he had never seen anybody wrap a thing so carefully. There was a brown thumbprint on the paper. I kept the paper.'],
  'An unanswered prayer': ['It was Sunday and everything rang. I was sent up. I came straight back.', ['Bell', 'Candle'], 'agnes', 'It says: let there be somebody down there. Well. That is my handwriting.', 'The old priest was asked to baptise somebody in this shop. He refused. You cannot baptise what you can wash away, he said. He was sorry about it all his life.'],
  'The third goat': ['He counted us every evening. One evening he stopped at two.', ['Farm', 'Grass'], 'old', 'He says nothing for some time. Then he moves over on the bench.', 'Mine always licked your hands. Salt and clay. She was never wrong about people.'],
  'A diploma': ['They read out his name. He was at home in bed with a bowl of something hot.', ['Soup'], 'holm', 'It is real. I passed. I was ill the day they handed them out, and I have been pretending for thirty years.', 'There is a line in the old doctor\'s journal. "Called to the shop. No pulse. No complaints either. Sent no bill."'],
  'The singing sword': ['She made me and I sang. She carried me to the edge of something deep and did not say goodbye.', ['Sword', 'Well'], 'solveig', 'It is in tune. All it wanted was to be missed.', 'There is a mark in the floor of the forge. Two people waited there while my great-grandfather made the key to your cellar. One pair of boots. One pair of puddles.'],
  'A pillow': ['He told the others he turned back because of the weather.', ['Viking', 'Blanket'], 'ragnar', 'My mother sewed it. Say one word about this and I will raid you.', 'My grandfather raided this shop. Once. He said the one behind the counter just stood there and looked at him, very kindly, and dripped.'],
  'A piano key': ['Everybody in this village hums it with a hole in the middle.', ['Tune', 'Violin'], 'lund', 'Fifty-one years. Listen. No. Listen.', 'My teacher\'s teacher wrote it down. She heard it through your wall. It was the quiet one humming, she said. The one who minds the counter.'],
  'An hour of sleep': ['He lay there until it got light, looking for me.', ['Night', 'Lullaby'], 'jonas', 'He has fallen asleep in the middle of saying thank you.', 'When I am up at four I can see your light. It is always on. I used to think, all right, that makes two of us.'],
  'A milk tooth': ['I was loose. Then there was something chewy.', ['Caramel'], 'ida', 'I lost that when I was six and a half. I was young then.', 'You are the only one who never says not now. You never say anything. Are you allowed to sit down?'],
  'The last screw': ['There was one of me left over. She said that was normal.', ['Rocket', 'Robot'], 'kaja', 'Oh. That one. That one was for the landing.', 'I looked at you through the thing that shows how things work. There is nothing in there. You are the same all the way through. How do you do it?'],
  'Five minutes': ['He said I was all he needed.', ['Clock', 'Hourglass']],
  'Two cups': ['He poured us both every morning. Only one of us was ever empty.', ['Tea']],
  'A wet brush': ['He climbed up with a bucket and put a name in front of his own. Then he stood in the road and looked at it.', ['Wall', 'Wood', 'House']],
  'A small clay hand': ['He tried me first, to see if I would wave. I waved.', ['Clay', 'Pot', 'Statue'], 'stranger', 'It is mine. Look. It still does it.', 'He made a hand and it waved, and he cried and put it in a drawer. Then he sat down and made all of you in one night.'],
  'Sundry': ['I said five minutes. There was somebody up there I should not have left alone.', ['Mud']]
};
// These speak up only when a few things have been given back
const DEEP = ['Five minutes', 'Two cups', 'A wet brush', 'A small clay hand'];

// Nobody. The last riddle has no answer: tap him with empty hands. After that he asks for the things that were always his.
const NOTHING = 'This is the last one. The poor have it. The rich need it. Eat it and you die. Bring it to me.';
const NOBODY = [ // [returned things needed first, what he says, what will do, thanks]
  [2, 'I have never owned anything that fits me. You sell one. It says so in your book.', ['Ring'], 'He puts it on. You cannot see on what.'],
  [4, 'I wave at people. There is one place where that has been noticed. It is in your book.', ['City'], 'He waves. You are the first one to wave back.'],
  [6, 'What is the occasion? I asked that once. Look it up.', ['Cake'], 'It was his birthday. He blows out a candle. That part he can do.'],
  [8, 'He made me first. He remembered the breath and forgot the rest. You have so many. Could I have one that is empty?', ['Snowman', 'Scarecrow', 'Statue', 'Gingerbread man', 'Golem', 'Robot', 'Mummy'], '']
];
const BODY = {
  Snowman: 'He has until March. He says that is a lot more than he had.', Scarecrow: 'It is mostly straw. The birds stay away. He tells them it is nothing personal.',
  Statue: 'He does not move for an hour. He says this is the part he looked forward to.', 'Gingerbread man': 'He runs. Of course he runs. He is back before it rains.',
  Golem: 'Clay. He looks at his hands for a long time. Then he looks at yours.', Robot: 'He beeps. It is a different beep from the other one.', Mummy: 'It is a little tight. He has been told that is the fashion.'
};
const MINE = { nothing: ['That is something.', 'That is also something.', 'Too much. Bring me less.', 'You are holding something. Put it down first.'] };

// Said once each, when that person is handed that thing, bought or not
const QUIP = {
  gudrun: { Bridge: 'We do not say that word on my ferry.', Ice: 'That is a bridge that has not thought it through.', Whale: 'I have hit that one. He was very decent about it.', Train: 'It does not even float.', Mermaid: 'She owes me for two crossings.', Kraken: 'Harald! You have grown.', Storm: 'That is an opinion, with wind.' },
  anton: { Flour: 'That is my flour. I know every one of them.', Dough: 'He has my eyes.', 'Gingerbread man': 'I know him. He knows what he did.', Cake: 'Who made this? Who made this?', Mushroom: 'Is it from Birte? Then no, thank you.', Oven: 'We are not on speaking terms.', 'Old cheese': 'It greeted me by name.', 'Flat black stone': 'I lay it on the loaf. The loaf does not mind. That is how I know it works.' },
  ida: { Knife: 'Mum said never again. She did not say never again today.', Ghost: 'Can it sleep over?', Goose: 'Mine.', Dentist: 'No. No no no no.', Soap: 'What is it for?', Toddler: 'I was never like that.', Vampire: 'Does he go to school?', Cannon: 'Yes please.', Book: 'Are there pictures of blood?', Tax: 'What does it eat?', 'Smallest brick': 'Are there more? There have to be more.', 'Cloth drum': 'I asked it what it was doing out there. It was rude not to answer.' },
  magnus: { Crown: 'I could not possibly. Put it on me.', Tax: 'Who let that in?', King: 'He is taller than I expected. I do not like it.', Newspaper: 'I have not read it and it is not true.', Thief: 'We have met. Professionally.', Statue: 'The nose should be bigger. Mine is.', Mirror: 'Finally. A voter.', Lawyer: 'Say nothing. I was going to say nothing.', 'Loud vest': 'When I have it on, people ask me where things are.', "Giant's coin": 'We do not need to know what it was lying on.' },
  birte: { Mushroom: 'You do not have to wrap it.', Ring: 'Size four. No, wait. Five.', Potion: 'Is it the slow kind?', Garden: 'My roses are doing so well. They are well fed.', Ghost: 'Tell him I said hello. Tell him I am not sorry.', Person: 'Does he have savings?', Soup: 'I have my own recipe.', Knife: 'So direct.', King: 'Is he married? It does not matter.', 'Glass pear': 'It suits me. My late husband would have hated it.' },
  agnes: { Vampire: 'He may come in. He will be very bored.', Rum: 'For the altar. The altar is thirsty.', Ghost: 'Oh good. We are short of altos.', Ragnarok: 'A little early, but I am packed.', Witch: 'We were at school together.', "Philosopher's stone": 'I prefer bread to gold. So did he.', Candle: 'There can never be too many. Ask the fire brigade.', Genie: 'Three wishes. I need two.', 'Clock with two faces': 'Four minutes past two. That is not one of ours.' },
  viggo: { Moon: 'I have written to you for years. You never answer.', Rain: 'It understands me.', Flower: 'I have rhymed it with shower four hundred times.', Nightingale: 'Everybody is a critic.', Mirror: 'There he is.', Newspaper: 'Am I in it? Am I not in it? Which is worse?', Cheese: 'An ode. No. Two.', Potato: 'Nothing rhymes with it. I have looked.', Tomorrow: 'I will write about it then.', 'Board of teeth': 'I have pressed all of them. It is my best work, and it is gone.' },
  old: { Goat: 'That is not my goat.', Sheep: 'That is not my goat either.', Unicorn: 'That is a goat with half the work done.', Rocket: 'Does it stop?', Train: 'I went as far as the road goes once. Then I came back and told nobody.', 'Three-eyed lantern': 'It winked at the goat.', Newspaper: 'Am I dead yet?', Grandmother: 'Gerda?', Time: 'Keep it. I have had mine.', Fossil: 'We were in the same class.' },
  holm: { Knife: 'Ah. Surgery. How hard can it be.', Dentist: 'A real one? Hide me.', Tea: 'I prescribe this for everything. It has a better record than I do.', Mummy: 'I told him to rest. I did not say for how long.', Golem: 'No pulse. An excellent patient.', Potion: 'What does it do? No, do not tell me. I will tell them.', Book: 'Is it the one with pictures of the inside?', 'Snake with two teeth': 'It is quite dead. I have been bitten all the same.' },
  solveig: { Sword: 'Too much handle. Who made this? I made this.', Hammer: 'Another one. Good. The others were lonely.', Rust: 'Get that out. Get it out.', Cake: 'Take it away before I enjoy it.', Dragon: 'Cheaper to run than the forge.', Robot: 'Bad welding. Kind eyes.', Ring: 'I do not wear them. I have seen what happens to fingers.', 'Bent key': 'Six sides. Somebody made that. I would have liked to talk to them.', 'Screw in a stone': 'No.' },
  ragnar: { Book: 'It has no handle.', Tax: 'I have raided nine countries and I have never seen anything so cruel.', Viking: 'Uncle?', Ship: 'She is beautiful. Do not look at me. It is the wind.', Blanket: 'It is for a friend.', Goose: 'At last. A worthy opponent.', Lawyer: 'We used axes. It was quicker and it hurt less.', "Wizard's hat": 'It does not stop an axe. I have asked for a new one.', 'Rune stone': 'It says that Ulf paid too much. It is a warning.' },
  lund: { Bagpipes: 'Somebody has stepped on it. Good.', Violin: 'Do not touch the strings. Do not breathe near the strings.', Toddler: 'Too old. The hands are already ruined.', Drum: 'I have nothing against drums. I have something against drummers.', Goose: 'Perfect pitch. Terrible attitude.', Cat: 'She walked over the keys once. Best lesson of the week.' },
  jonas: { Sun: 'Can you turn it down?', Clock: 'I do not believe in that.', Grandmother: 'Hi, Gran.', Blanket: 'I live here now.', Night: 'Finally.', Newspaper: 'I know what it says. Everybody is tired.', Farmer: 'He gets up at four. On purpose.', 'Flat black stone': 'I do not know why, but I would like to hold it a bit longer.' },
  kaja: { Rocket: 'Which end? No. I will find out.', Wizard: 'That is physics with a hat.', Robot: 'Did it say mama? It says that to everybody.', 'Crystal ball': 'Cheating.', Firework: 'Insured. Insured. Insured.', Golem: 'Who wrote the instructions? They are on a note? In the mouth?', Wheel: 'It is fine. I would have made it rounder.', 'Hollow stone': 'Something was meant to go in there. Look how smooth.', 'Blind turtle': 'It has cleaned a place where nobody lives. For how long?' },
  stranger: { Mirror: 'Put that away, please. There is nobody in it.', Ghost: 'A cousin. We do not talk.', Person: 'Somebody already lives in there.', Clay: 'He looks at it for a long time.', 'Cloth drum': 'He bends down and says something to it. He waits. He puts the money on the counter.', 'Flat black stone': 'He turns it face down before he picks it up.', 'Hollow stone': 'He says that one was occupied.' }
};
// What a pair says when it makes nothing. Kept only if it is not a recipe
const PAIR = {

  'Fire+Wind': 'The fire leans over. It comes back.', 'Stone+Wall': 'The wall has enough stone.', 'Person+Fire': 'A step back. Sensible.', 'Person+Ice': 'A slip. A look round. Nothing was said.', 'Person+Sun': 'Goes pink. Will not discuss it.', 'Ink+Water': 'The water turns blue and stays offended.', 'Soap+Soap': 'Very clean soap. It squeaks.', 'Sand+Bread': 'A sandwich, in the worst sense.', 'Statue+Statue': 'They stare. It could take years.', 'Snowman+Snowman': 'Neither will start the conversation.', 'Dog+Wool': 'The dog is wearing all of it.', 'Dog+Sock': 'One sock left the shop at speed.', 'Sheep+Fire': 'The sheep declines.', 'Frog+Frog': 'A great deal of noise. No results.', 'Duck+Duck': 'They discuss bread.', 'Goose+Person': 'The goose wins.', 'Bear+Person': 'Everybody lies very still. The bear yawns.', 'Cactus+Person': 'That will not happen again.', 'Whale+Bath': 'The whale does not fit.', 'Snail+Rocket': 'The snail arrives early, for once.', 'Bread+Bread': 'Two loaves. That is just shopping.', 'Clock+Water': 'It has stopped. So has the afternoon.', 'Crown+Goose': 'The goose keeps it.', 'King+Mud': 'The king did not enjoy that. You did.', 'Toddler+Mud': 'You are carried around for an hour.', 'Vampire+Bread': 'He asks for something less dry.', 'Dragon+Water': 'A damp and furious dragon.', 'Tax+Thief': 'Professional courtesy. Nothing is taken.', 'Person+Bread': 'It was eaten. You got a nod.', 'Fire+Fish': 'Dinner, for somebody.', 'Fish+Knife': 'Fillets. The fish had other plans.', 'Grass+Time': 'Hay.', 'Flower+Time': 'It has seen better days. You watched all of them.', 'Sea+Person': 'Waving. Or the other thing.', 'Water+House': 'It runs out through the floor. So there is something under the floor.', 'Flower+Fire': 'A short romance.', 'Grass+Fire': 'Gone before you looked.', 'Bread+Fire': 'Toast. It does not count.', 'Wool+Tune': 'Muffled.', 'King+Thief': 'They shake hands. Somebody is missing a ring.', 'Stone+Wood': 'They have been leaning on each other for years. Nothing came of it.',  'Water+Paper': 'Paper soup. The words come off first.', 'Fire+Egg': 'Breakfast. Nobody ordered breakfast.', 'Seed+Seed': 'They are waiting for you to do something.',
  'Fire+Ice': 'They are both shouting.', 'Fire+Snow': 'You have made a puddle and some bad blood.', 'Cat+Water': 'Look at its face. No.', 'Cat+Bath': 'You need a doctor and the bath needs a new wall.', 'Dog+Cat': 'You will sleep on the floor. They have the bed.',
  'Knife+Toddler': 'Absolutely not.', 'Egg+Egg': 'Two eggs. They nod.', 'Fish+Bird': 'They meet at the surface. It could never work.', 'Witch+Fire': 'Not again, she says.', 'Vampire+Sun': 'Where did he go? Who left this ash here?', 'Snowman+Sun': 'You monster.', 'Snowman+Fire': 'You monster.',
  'Genie+Bottle': 'He says he only just got out.', 'Apple+Snake': 'This has been tried. It did not end well.', 'Grandmother+Wolf': 'What big teeth. You separate them in time.', 'Wolf+Pig': 'He huffs. She has read the book.', 'Goat+Troll': 'The goat wins. The goat always wins.', 'Goat+Bridge': 'Trip, trap.',
  'Golem+Water': 'It goes soft at the edges and steps back. You know how it feels.', 'Mud+Soap': 'You feel strange about this one.', 'Mud+Person': 'They look at each other for a long time.', 'Mud+Bath': 'You would rather not.', 'Boat+Ice': 'The orchestra keeps playing.', 'Lawyer+Ghost': 'He says the dead have never had better representation.',
  'Robot+Water': 'It beeps. Then it does not beep.', 'Robot+Toddler': 'Both are stuck on the word no.', 'Bear+Honey': 'That was the honey.', 'Bee+Bear': 'They go way back.', 'Cow+Moon': 'She jumped it. Nobody believed her.', 'Cat+Violin': 'Hey diddle.', 'Clock+Clock': 'They disagree by four minutes. It gets ugly.',
  'Time+Time': 'That is how late it is.', 'Mirror+Mirror': 'It goes on for ever, and somewhere in there something moved.', 'Night+Candle': 'Night wins in the end. There is more of it.', 'Potato+Potato': 'Two potatoes. You feel less alone.', "Philosopher's stone+Mud": 'It turns to gold. Then it turns back. It would rather be mud.', "Philosopher's stone+Gold": 'It was gold already. It is offended.',
  'Queen+Queen': 'One shop is not big enough.', 'Viking+Book': 'He is colouring it in.', 'Dragon+Knight': 'They have agreed to say it was a draw.', 'Dragon+Treasure': 'Do not touch it. Do not even count it.', 'Alien+Cow': 'Both leave. One comes back.', 'Dinosaur+Comet': 'Too soon.', 'Toddler+Wall': 'It is a horse. It says it is a horse.', 'Thief+Treasure': 'Which treasure?',
  'Monkey+Book': 'The first act is not bad.', 'Sock+Sock': 'They do not match. They have never met.', 'Sheep+Sheep': 'You fall asleep for a moment.', 'Soap+Pig': 'It takes four people and the pig wins.', 'Umbrella+Wind': 'There it goes.', 'Salt+Snail': 'That is cruelty. You put the salt back.', 'Egg+Chicken': 'They both said it at once.', 'Rocket+Moon': 'It got as far as the church. It bought the mug anyway.',
  'Kraken+Ship': 'You have no ship. The kraken has no appetite.', 'Ghost+Ghost': 'Two empty crates.', 'Tornado+House': 'It comes down somewhere with better colours.', 'Dream+Clock': 'It rang. You were just about to find out.', 'Nightingale+Goose': 'A duet. A short one.', 'Family+Party': 'Somebody brings up 1987.', 'Bell+Cat': 'It will never forgive you. It will also never surprise you.',
  'Rainbow+Rainbow': 'What does it mean.', 'Sword+Stone': 'You pull. It does not move. You look round. Nobody saw.', 'Frog+Prince': 'Cousins.', 'Crab+Crab': 'They pass each other sideways, without a word.', 'Bat+Umbrella': 'It thinks that is its mother.', 'Old cheese+Soap': 'The soap gave up.', 'Tune+Ghost': 'It hums along. How does it know the tune?',
  'Key+Treasure': 'It does not fit. It fits something else.', 'Key+Castle': 'Forty locks. None of them.', 'Earth+Person': 'From it, to it. You leave it at that.', 'Fire+Bee': 'You have made it personal.', 'King+King': 'Two hats, one chair.', 'Chicken+Fox': 'You turn round for one second.', 'Hedgehog+Hedgehog': 'Slowly. Slowly.', 'Penguin+Penguin': 'A meeting.', 'Tax+Tax': 'This is how it spreads.',
  'Pirate+Tax': 'They respect each other.', 'Cat+Fish': 'There was a fish.', 'Cactus+Blanket': 'One of them is not letting go.', 'Dentist+Shark': 'He has asked it to open wide. He is not coming back.', 'Mermaid+Bath': 'It is a start, she says.', 'Astronaut+Alien': 'After you. No, after you.', 'Mummy+Cat': 'It bows. The cat expected that.', 'Golem+Mud': 'It tries to say something. It is a short word.', 'Statue+Bird': 'The bird has made its position clear.', 'Vampire+Mirror': 'He asks if his collar is straight. You say yes.',
  'Witch+Wizard': 'They were married once. It rained frogs.', 'Swamp+Grandmother': 'She has wiped it down.', 'Comet+Dinosaur': 'Too soon.', 'Pizza+Pig': 'He asks what is on it. You change the subject.', 'Person+Mirror': 'He fixes his hair. You are not in it.', 'Toddler+Ink': 'The ceiling. How did it reach the ceiling.', 'Troll+Goat': 'The goat wins. The goat always wins.', 'Unicorn+Goat': 'He asks where she had it done.', 'Moon+Moon': 'You only have the one. Be careful with it.'
};
const PAIRS = {}; Object.keys(PAIR).forEach(k => { const [a, b] = k.split('+'), q = key(a, b); if (!R[q]) PAIRS[q] = PAIR[k]; });

// Lines in the book that change when something has happened. The first that fits wins
const LINES = {
  Mud: [[S => S.end, 'Earth that got up.']], "Philosopher's stone": [[S => S.end, 'It was Mud the whole way down.']], Person: [[S => S.end, 'You breathed on some clay. It runs in the family.']],
  Key: [[S => S.low.open, 'It fits the floor.']], Sock: [[S => S.got['The other sock'], 'There are two again.']], Pizza: [[S => S.got['The other half'], 'Whole again. A little dusty.']], Swamp: [[S => S.got['The other boot'], 'It gave back the boot. You did not have to ask twice.']],
  Newspaper: [[S => S.got['Page four'], 'Goat found. See page four.']], Goat: [[S => S.got['The receipt'], 'Has returned the receipt.']], Cat: [[S => S.got['Eight lives'], 'Fully stocked.']],
  Mirror: [[S => S.end, 'There you are.'], [S => S.nob, 'Nobody waves.'], [S => S.low.open, 'You look. There is nobody in it.']], Ring: [[S => S.nob > 1, 'One size fits Nobody.']], City: [[S => S.nob > 2, 'A village where Nobody waves.']],
  Cake: [[S => S.nob > 3, 'Nobody has asked what the occasion is. It was his birthday.']], Ghost: [[S => S.nob, 'Came in a crate. The crate was empty. He had been there for years.']], Tune: [[S => S.back['A piano key'], 'Now all of it is in your head.']], Well: [[S => S.low.open, 'It goes further down than the bucket does.']]
};
const lineOf = (S, id) => (LINES[id] || []).find(([t]) => t(S))?.[1] || BY[id].line;

// Asked of the crystal ball: a push towards whatever comes next
function fortune(S) {
  const own = Object.keys(LOST).find(x => LOST[x][2] && S.got[x] && !S.back[x]);
  if (!S.low.open) return S.got.Key ? 'It shows you a key, and a floor.' : 'It shows you something small with teeth that is not alive.';
  if (own && Math.random() < .6) return `It shows you somebody looking under a bed. ${PEOPLE.find(p => p.id === LOST[own][2]).job[0].toUpperCase() + PEOPLE.find(p => p.id === LOST[own][2]).job.slice(1)}.`;
  if (!S.nob) return S.riddles >= 8 ? 'It shows you a man who wants nothing. Give it to him.' : 'It shows you a hood. It will not show you what is in it.';
  if (S.nob < 4) return 'It shows you a word, everywhere you have written it. The word is nobody.';
  if (S.nob < 5) return 'It shows you something made of snow, something made of straw and something made of tin. All of them are empty.';
  if (!S.end) return 'It shows you the first thing you ever made. It is on the end of a rope.';
  return 'It shows you a shop with the door open. It has nothing to add.';
}
// What you hear when you try the hatch
const HATCH = [
  [S => S.end, ['Twelve steps. Every time.', 'He has put a lamp on every step.']],
  [S => S.got.Key, ['It is locked. You own a key. These two facts have not met.']],
  [S => S.sales > 60, ['Locked. Somebody on the other side tried it too.', 'You put your ear to it. Something on the other side does the same.']],
  [S => S.sales > 15, ['Locked. You do not remember locking it.', 'It is warm. Doors are not warm.']],
  [() => 1, ['A hatch in the floor. It is locked. You have been meaning to look into it.', 'Locked.']]
];
const PARCEL = [[S => S.end, ['Only the paper is left. You are keeping it.']], [S => S.back && Object.keys(S.back).length > 5, ['A parcel, wrapped but not tied. There is a tag. It has two names on it, and you can read one of them: from Sundry.']], [() => 1, ['A parcel in brown paper. It is wrapped but not tied. It has been here longer than you can remember.', 'It is waiting for string.', 'You shake it. It is something for the feet, or two very small boats.']]];

// The cellar speaks
const STEPS = n => n === 4 ? 'Thirteen steps. You count again on the way up. Twelve.' : n === 9 ? 'Eleven steps. The last one was not there, and then it was.' : n > 4 && n % 7 === 0 ? 'Twelve steps. Somebody has swept them.' : 'Twelve steps.';
const DOWN = { // what the rope says
  none: ['It comes back up the way it went down.', 'Nothing takes it.', 'You wait. Something breathes on it and lets it go.', 'It comes up a little colder.', 'Something turned it round and put it back.', 'It was touched. You are fairly sure it was touched.'],
  again: ['It has been down there. It would rather not go again.'], up: ['Something is holding on.'],
  tug: ['The rope goes tight. It stays tight. You pull, and it is far too heavy for one. After a long time somebody down there lets go. You think about who might help. Nobody comes to mind.'],
  quiet: 'It is quiet down here. You need more things to go looking with.'
};
const CARVED = 'Somebody has carved into the beam: WHERE DID YOU LAST SEE IT?';

// Things the shop does on its own now and then
const ODD = { knock: ['Something knocked. It was not at the door.', 'Three knocks. From below.', 'There it is again. Slower.'], hum: ['Somebody is humming. It is not you.', 'That tune again. It stops when you look up.'], turned: ['You did not leave it like that.', 'Somebody has turned it round to look at it.'], cat: ['It has decided this is its shop.', 'You may carry on when it says so.'], goose: ['Honk. That was one of your coins.', 'Honk. You are not getting an apology.', 'Honk. It has put it under its wing.', 'Honk. It dropped something.'], flicker: ['The light went. When it came back everything was in its place, but closer.'] };
const ABSENT = { shut: 'Nobody minded the shop while you were gone.', open: 'Sundry minded the shop while you were gone. He gave half of it away.' };

// Days that mean something: [test, line, effect]
const on = (m, d) => t => t.getMonth() === m - 1 && t.getDate() === d;
const DAYS = [
  [on(12, 31), 'The last day of the year. You have seen a good few of those.', 'fireworks'], [on(1, 1), 'A new year. The shop has counted every one of them.', 'fireworks'], [on(2, 29), 'This day is not on the shelf most years. Look around while it lasts.', 'flicker'], [on(4, 1), 'The mayor has announced that everything is free. It is not. It is that day.', ''],
  [on(5, 17), 'Everybody in the street is dressed up and there is a band. Nobody has explained.', 'confetti'], [on(6, 23), 'There is a fire on the beach tonight. The witches have asked for the day off.', 'sparks'], [on(10, 31), 'Everybody who comes in today is in costume. You think.', 'flicker'],
  [on(11, 1), 'It is somebody\'s birthday today. Nobody has said anything.', 'confetti'], [on(11, 3), 'Something about today. You put out two cups and then you put one back.', 'flicker'], [on(12, 13), 'A row of children went past with candles on their heads. All of them walked very carefully.', 'sparks'],
  [on(12, 23), 'The evening before the evening. Somebody has been in the milk.', 'snow'], [on(12, 24), 'It is that night. Leave something warm by the door.', 'snow'], [on(12, 25), 'The street is quiet. There are small footprints in the snow, going out.', 'snow'],
  [t => t.getDay() === 5 && t.getDate() === 13, 'Friday the thirteenth. The cat is taking it off.', 'flicker'], [t => t.getHours() < 4, 'It is the middle of the night. Your light is the only one on.', 'night']
];
PEOPLE.push({ id: 'nisse', name: 'The one from the barn', job: 'comes once a year', style: 'nisse', skin: '#eab898', hair: '#f1f3f5', top: '#79838f', from: 1e9 });
const NISSE = { text: 'It is that week again. You owe me a bowl of something. It used to be porridge, with butter.', any: ['Milk', 'Soup', 'Bread', 'Cheese', 'Honey', 'Tea', 'Cake', 'Pie', 'Jam', 'Cider', 'Rum', 'Potato', 'Chips', 'Caramel', 'Gingerbread man', 'Pizza'], thanks: 'He eats it standing up. In the morning the shelves are dusted and nobody admits to it.', bye: 'He looks at you. Then he looks at the shelf. You hear something fall over.' };

// Postcards, once somebody has something to wear on their feet
const POSTCARDS = ['The sea is much bigger from the inside. The captain says I snore. I did not know I could.', 'There is a city here where everybody walks very fast to get to a place where they sit down.', 'I stood in the rain for a whole afternoon. Nothing came off.', 'There is a desert here. I made it. I did not know it would be so quiet. Sorry to whoever is in it.', 'A child asked if I was real. I said I had been wondering. She said that was a yes.', 'I climbed the mountain. It was two stones once. We nodded.', 'I met another one like me, on a beach. He was made for the afternoon. We watched the tide together until it was his turn.', 'I turned round when I could not see the roof any more. It is a good roof. I will be back in five minutes.'];
const PASSAGE = 1500;

// After the end he sits by the hatch
const SUNDRY = ['He is holding the string. He says you never know.', 'He asks where you got the rocket. You say you made it. He sits down for a while.', 'He has poured two cups. He looks at yours. He drinks both.', 'He says he heard you, all that time. Somebody walking about upstairs. It helped.', 'He says he will just go down for five minutes. He laughs for a long time.', 'He wants to know who burned down the houses. You look at the ceiling.', 'He says the prices are a disgrace. He is delighted.', 'He asks if you ever sat down. He gets you a chair.', 'He has been reading your book. He says you have a good hand.', 'He says he knew you would be fine. Then he says he did not know that at all.', 'He asks whether it hurts, being mud. You think about it. You have never been asked.', 'He says it did not matter what he used. It was a wet Tuesday and there was a lot of mud.'];
const HELLO = ['Morning, Mud.', 'Hello, Mud.', 'Mud. Good.', 'Evening, Mud.', 'There you are, Mud.'];

DEEDS.push(
  ['Mind the step', 'You opened the hatch.', S => S.low.open],
  ['Lost property', 'Five things came back up.', S => found(S) >= 5],
  ['Where did you last see it', 'Fifteen things came back up. The rope is mostly knots.', S => found(S) >= 15],
  ['A pair', 'You found the other sock. This has never happened before, to anybody.', S => S.got['The other sock']],
  ['Give and take', 'You gave something back and did not charge for it.', S => given(S) >= 1],
  ['Everybody has their things', 'Fourteen people sleep better. One of them is asleep right now.', S => given(S) >= 14],
  ['The whole tune', 'Eight in a row. You heard it to the end.', S => S.best >= 8],
  ['There is nobody there', 'You looked under the hood.', S => S.nob > 0],
  ['Somebody', 'He used to be Nobody.', S => S.body],
  ['Thirteen', 'You counted.', S => S.low.trips >= 4],
  ['Peace treaty', 'The goose has taken ten coins from you. You have let it.', S => (S.goose || 0) >= 10],
  ['Bowl by the door', 'You fed the one from the barn.', S => S.seen.fed],
  ['One nail', 'You looked at the sign properly.', S => S.seen.nail],
  ['Gone fishing', 'Nobody has ever sent a postcard from there before.', S => (S.cards || 0) >= 1],
  ['Five minutes', 'They were up.', S => S.end]
);
const found = S => Object.keys(LOST).filter(x => S.got[x]).length, given = S => Object.keys(S.back).length;
if (typeof module !== 'undefined') module.exports = { HATCH, PARCEL, ODD, ABSENT, LOST, DEEP, NOTHING, NOBODY, BODY, MINE, QUIP, PAIRS, PAIR, LINES, lineOf, fortune, DAYS, NISSE, DOWN, found, given, POSTCARDS, PASSAGE, STEPS, HELLO, SUNDRY };
