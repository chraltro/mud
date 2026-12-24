// The night: everything that belongs to it. SPOILERS. Content only, the rules are in engine.js, and places.js says how the places hang together.
// What each line of RAW holds is explained in data.js. Only ever add things at the very end: saves and icons depend on the order.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./kin.js'));
grow('night', Object.assign({
START: ["Dark","Silence","Lamplight","Bed"], WIN: "Morning",
FAM: {
  n_sleep: ["Bedtime","that belongs to bedtime","spirit"],
  n_sound: ["Sounds","you can only hear","air"],
  n_light: ["Lights","that shines in the dark","fire"],
  n_hour: ["Hours","that is an hour of the night, or a kind of dark","sky"],
  n_house: ["The old house","you find in an old house","craft"],
  n_fright: ["Frights","that frightens children","spirit"],
  n_grave: ["The graveyard","from the graveyard","earth"],
  n_tale: ["Fairy tales","out of a fairy tale","plant"],
  n_beast: ["Night animals","that is an animal","beast"],
  n_sky: ["The sky","from high above the roofs","sky"],
  n_watch: ["The watch","that belongs to somebody on watch","craft"],
  n_folk: ["Still up","that is still up, or still running, at this hour","folk"],
  n_food: ["The kitchen","from the kitchen","food"]
},
CRATES: [
  ["Night shift",30,"Came aboard by itself with a lunch box, and asked where it was to sit."],
  ["Child",90,"Kicks. Has asked the captain eleven times if he is the relief."],
  ["Woods",190,"Bigger inside. Something in there has just stepped on a twig."],
  ["Once upon a time",330,"The captain sat down to look inside. He has asked not to be disturbed."],
  ["Fridge",480,"From the city. It came unplugged in the hold and has not noticed. The captain keeps opening it to see if the light goes off."],
  ["Gravestone",750,"Heavy. The captain read the name on it, and turned it face down."],
  ["Moonlight",1250,"It leaks. Whatever it leaks on looks better."],
  ["Outer space",1900,"Weighs nothing. The lid came off, and it is still falling.","Real rocket","He has been out to look at it. It is straight up, and he has a boat."],
  ["Spell",2700,"There is a label. The captain read it aloud. He is feeling better now."],
  ["Midnight",3700,"Nobody can say if it was delivered yesterday or today.","Satellite","He has it on board. He will not hand it over before somebody can tell him when.", S => S.works.tied ? 900 : 3700, 'He has had it on board so long that he has begun to wait for it himself. Nine hundred, and he would like to be there when you open it.']
],
// what one thing alone turns into
ONE: {
  "Uniform": ["Dark figure"],
  "Giant's bowl": ["Full moon"],
  "Space suit": ["Man in the moon"],
  "Coat on a chair": ["Man in the corner"],
  "Shadow puppet": ["Wolf on the wall"],
  "Keyhole": ["Eye at the keyhole"],
  "Stairs": ["Extra step"],
  "Draught": ["Cold breath"],
  "Hall mirror": ["The other you"],
  "Worry": ["End of the world"],
  "Cobweb": ["Veil"],
  "Empty chair": ["Grandfather"],
  "Clean sheets": ["Phantom"],
  "Pile of clothes": ["Monster"],
  "Good dog": ["Black dog"],
  "Moth": ["Fairy"],
  "Dust bunny": ["Mouse"],
  "Branch at the window": ["Long fingers"],
  "Duvet": ["Hill"],
  "Hill": ["Giant"],
  "Black cat": ["Eyes in the dark"],
  "Snoring": ["Growl"],
  "Father": ["Prowler"],
  "Mist": ["White lady"],
  "Lantern": ["Will-o'-the-wisp"],
  "Grandfather clock": ["Coffin"],
  "Ceiling stars": ["Starry sky"],
  "Satellite": ["Falling star"],
  "Last train": ["Ghost train"],
  "Full moon": ["Man in the moon"],
  "Old doll": ["Doll that blinked"],
  "Old photograph": ["The one at the back"],
  "Teddy bear": ["Bodyguard"],
  "Blanket fort": ["Cave"],
  "Blackbird": ["Raven"],
  "Wardrobe": ["Dark figure"]
},
RAW: `
Dark|n_hour|#1b2145|#3c4a86|scary,sleep||There is more of it than of anything else.|a round dark blue blot of night with two small stars and a soft wobbly edge
Silence|n_sound|#dfe6ee|#93a5b8|quiet,sleep,heal||It was here before you were.|a grey stone garden statue of an old man holding one finger to his lips
Lamplight|n_light|#ffcf5a|#b5762a|light,warm,safe||A yellow circle. The rest is guesswork.|a brass table lamp with a green shade throwing a warm yellow cone of light
Bed|n_sleep|#a9703f|#f3ecdc|sleep,warm,safe||Four legs. Never goes anywhere.|a small wooden bed with a white pillow and a blue cover
Pitch dark|n_hour|#0f1226|#2c3358|scary|Dark+Dark,Shadow+Shadow,Cellar+Dark,Cave+Dark,Dark+Blackout|You hold up your hand. You take its word for it.|a square black wooden box with its lid open and only blackness inside
Creak|n_sound|#a9703f|#6b4a2c|scary,wake|Dark+Silence,Silence+Stairs,Silence+Old house,Silence+Loose floorboard,Silence+Rocking chair,Footsteps+Stairs,Footsteps+Old house,Stairs+Poltergeist,Stairs+Sleepwalker|Wood, says your father. Wood does that.|a brown wooden door hinge, rusty and bent, with three curved noise lines
Shadow|n_fright|#3a4060|#ffcf5a|scary,quiet|Dark+Lamplight,Dark+Torch,Dark+Lantern,Dark+Night light,Dark+Moonlight,Dark+Matchbox|Has followed you home every single time.|a small blue tin man with a long dark shadow stretching away from his feet, much taller than him
Child|n_folk|#f0b98f|#4f86c6|safe,trouble,wake||Knows exactly what is under there. Has explained it many times.|a small child in blue striped pyjamas holding a corner of a blanket
Dead silence|n_sound|#aab4c0|#59657a|scary,quiet|Silence+Silence,Silence+Coffin,Silence+Grave,Gravestone+Silence,Silence+Graveyard|The kind with somebody in it.|a church bell wrapped tightly in grey cloth and tied with string
Under the bed|n_fright|#2b2f55|#a9703f|scary|Dark+Bed,Bed+Shadow,Bed+Dust bunny,Bed+Monster,Bed+Eyes in the dark,Bed+Pitch dark,Bunk bed+Monster|You jump the last metre. Everybody does.|the lower half of a wooden bed with a black gap beneath it and one lost slipper sticking out
Good book|n_sleep|#3f7a5a|#f3e6c0|write,sleep,quiet|Lamplight+Silence,Lamplight+Armchair,Lamplight+Pillow|It falls on your face when you have had enough.|a thick green book lying open and face down like a small tent on a white pillow
Sleep|n_sleep|#5a6fb8|#e9eef7|sleep,heal,quiet|Silence+Bed,Dark+Pillow,Silence+Pillow,Bed+Pillow,Pillow+Duvet,Bed+Duvet,Bed+Bedtime story,Cocoa+Bed,Warm milk+Child,Warm milk+Baby,Child+Teddy bear,Child+Night light,Child+Goodnight kiss,Sandman+Child,Sandman+Insomnia,Insomnia+Sheep number 412,Insomnia+Warm milk,Baby+Cradle,Night light+Nightmare,Night light+Fear of the dark,Teddy bear+Bed|Comes when you stop looking at it.|a round sleeping face with a blue nightcap and closed eyes
Fear of the dark|n_fright|#2f3768|#f0b98f|scary,wake|Child+Dark,Child+Pitch dark,Child+Shadow,Child+Cellar,Child+Under the bed,Child+Blackout,Little brother+Dark,Dark+Nightmare|You grow out of it. Then you live alone for a while.|two wide white eyes peering over the edge of a dark blue blanket
Woods|n_tale|#2f5f42|#1c3a2c|scary,quiet||The path was here a moment ago.|a dense clump of tall black-green fir trees with a narrow path leading in
Held breath|n_sound|#a9c4d6|#5a7a94|quiet,wake|Creak+Silence,Creak+Fear of the dark,Footsteps+Silence,Dark figure+Silence,Ghost story+Silence,Heartbeat+Dark,Duvet+Creak,Duvet+Monster,Duvet+Fear of the dark,Monster+Blanket fort,Child+Creak,Scream+Silence,Dead silence+Creak|So that it will not hear you. It is holding its own.|a round face with puffed red cheeks and lips pressed tight
Fairy lights|n_light|#ffd45a|#3f9f6a|light,pretty|Lamplight+Lamplight,Lamplight+Fairy,Lantern+Lantern,Lamplight+Night light|One of them is broken. Therefore all of them are.|a looped green wire with small yellow, red and blue bulbs glowing
Night light|n_light|#ffe08a|#6aa9c9|light,safe,sleep|Lamplight+Bed,Lamplight+Sleep,Lamplight+Fear of the dark,Lamplight+Child,Lamplight+Cradle,Lamplight+Nightmare|One thumb of oil against all of it. It has never lost.|a small round glowing yellow lamp shaped like a mushroom house
Heartbeat|n_sound|#c23a35|#7a2430|wake|Dark+Dead silence,Silence+Held breath,Held breath+Fear of the dark,Fear of the dark+Dead silence|Yours. Count them if you like.|a red tin heart with a wind-up key in its side
Stairs|n_house|#a9703f|#d9b98a|travel|Extra step+Extra step,Extra step+Lamplight,Old house+Cellar|Going down is slow. Coming up is very fast.|a short wooden staircase with a red runner and a round knob on the banister
Deep sleep|n_sleep|#3b4f9a|#8fa3dd|sleep,heal|Sleep+Sleep,Silence+Sleep,Sleep+Duvet,Sleep+Pillow,Bed+Dead silence,Nap+Nap,Pitch dark+Sleep,Sandman+Sleep,Bed+Sleep,Sleep+Nap|You could move the whole house. Somebody did.|a tiny bed at the bottom of a deep blue well, somebody asleep in it
Once upon a time|n_tale|#d9a02e|#7a3f5a|magic,write,sleep||Nobody has ever been told which time.|an old brown book with a golden clasp, glowing stars and a tiny castle rising from the pages
Dark figure|n_fright|#23273f|#59618a|scary,quiet|Shadow+Silence,Shadow+Dark,Shadow+Stairs,Shadow+Dead silence,Shadow+Door ajar,Coat on a chair+Dark,Woods+Shadow|Just stands there. Has been told it is rude.|a tall black silhouette of a man in a hat, standing in an open doorway of pale light
Monster|n_fright|#4f8a5a|#2c4a3a|scary,trouble|Under the bed+Dark,Under the bed+Creak,Under the bed+Shadow,Under the bed+Footsteps,Under the bed+Eyes in the dark,Under the bed+Growl,Under the bed+Fear of the dark,Fear of the dark+Shadow,Pile of clothes+Dark,Under the bed+Imaginary friend|Keeps its feet well in under the bed. You never know what is up there.|a round furry green monster with two horns, big yellow eyes and a worried mouth
Torch|n_light|#d8443a|#ffe08a|light,safe|Lamplight+Pitch dark,Lamplight+Blackout,Blackout+Father,Blackout+Night watchman|The batteries are in the other torch.|a red metal pocket torch with a wide yellow beam
Bedtime story|n_sleep|#c9452f|#f3e6c0|sleep,write,safe|Bed+Once upon a time,Child+Once upon a time,Father+Once upon a time,Child+Good book,Father+Good book,Mother+Good book,Father+Child,Grandfather+Child,Not tired+Once upon a time,Grandfather+Once upon a time,Once upon a time+Rocking chair|You may not skip a page. It is noticed.|a red picture book lying open on a small blue cushion
Just one more|n_sleep|#e8a23a|#c9452f|sleep,wake|Bedtime story+Bedtime story,Child+Bedtime story,Little brother+Bedtime story,Bedtime story+Not tired,Bedtime story+Insomnia,Good book+Good book,Good book+Bed,Once upon a time+Once upon a time,Midnight snack+Midnight snack,Good book+Night light,Insomnia+Once upon a time,Good book+Insomnia,Good book+Not tired,Good book+Torch|It has never once been one.|a wobbly tower of nine picture books in red, blue and yellow with a tiny hand on top
Insomnia|n_sleep|#5d6b8f|#f3ecdc|wake,trouble|Bed+Creak,Bed+Heartbeat,Bed+Worry,Sleep+Worry,Bed+Moonlight,Sleep+Mosquito,Bed+Not tired,Bed+Snoring,Bed+Howl,Sleep+Creak,Sleep+Big secret,Creak+Nightmare,Mother+Baby,Sleep+Not tired|If you fall asleep now you get four hours. The relief may be here in three.|a man lying flat in bed with huge round open eyes, blanket up to his chin
Nightmare|n_fright|#4a3a78|#e0543a|scary,wake,trouble|Dark+Sleep,Sleep+Monster,Sleep+Shadow,Sleep+Dark figure,Sleep+Ghost story,Sleep+Scream,Deep sleep+Scream,Child+Ghost story,Fear of the dark+Sleep,Scream+Bed|You ran as fast as you could. The floor was porridge.|a white pillow with a purple thundercloud above it and two orange eyes in the cloud
Bunk bed|n_sleep|#c9853f|#3f6fb0|sleep|Bed+Bed,Bed+Little brother,Bed+Stairs|Whoever is on top is right.|a wooden bunk bed with a ladder and two blue blankets
Extra step|n_fright|#a9703f|#2b2f45|trouble,scary|Stairs+Nightmare,Stairs+Blackout,Fuse+Stairs|There are fourteen. You have counted. There are fourteen.|a wooden staircase whose bottom step hangs loose in black air with a foot reaching for it
Fridge|n_food|#eef2f4|#7fa9c0|eat,light||The only light in the house that waits for you.|a rounded white old refrigerator with the door open and yellow light coming out
Growl|n_sound|#5a4a5a|#c9452f|scary,loud|Monster+Dark,Snoring+Monster,Black dog+Footsteps,Black dog+Prowler,Good dog+Prowler,Woods+Eyes in the dark|Either it is hungry or you are.|a dark open muzzle with white teeth and three rumbling red noise lines
Ghost story|n_fright|#5a6a9a|#c9452f|scary,write|Dark+Bedtime story,Torch+Bedtime story,Bedtime story+Graveyard,Bedtime story+Phantom,Bedtime story+Bonfire,Bedtime story+Midnight,Once upon a time+Dark,Once upon a time+Graveyard,Good book+Phantom,Dark+Good book,Bedtime story+Nightmare,Bedtime story+Fear of the dark,Grandfather+Blackout|It begins with somebody who is only going down to the cellar for a moment.|an open dark blue book with a small white ghost rising out of its pages
Shadow puppet|n_sleep|#ffcf5a|#2b2f55|pretty,quiet|Lamplight+Shadow,Shadow+Torch,Night light+Shadow,Shadow+Lantern,Lamplight+Tent,Lamplight+Blanket fort,Torch+Child,Wolf on the wall+Lamplight|A bird. A rabbit. That one you did not make.|two hands crossed at the thumbs casting a black bird shadow on a yellow circle
Not tired|n_sleep|#f28c3a|#5d86c4|wake,loud,trouble|Child+Bed,Child+Insomnia,Child+Pyjamas,Child+Just one more,Child+Nap,Midnight+Child|Said with both eyes closed.|a child sitting upright in a tiny bed with arms crossed and heavy half-closed eyes
Dust bunny|n_house|#a9a49c|#d9d2c4|pet,quiet|Under the bed+Lamplight,Under the bed+Torch,Under the bed+Lantern,Under the bed+Night light|Nobody feeds it. It grows.|a fluffy grey ball of dust with two long ears of lint
Rustle|n_sound|#6f8f4a|#3f5a34|scary,wake|Woods+Silence,Woods+Held breath,Woods+Footsteps,Woods+Mouse,Woods+Whisper|Either very small or very careful.|a round green bush with leaves flying off it and one bent twig
Snoring|n_sound|#7f8fa6|#c9853f|loud,trouble,wake|Father+Sleep,Father+Deep sleep,Father+Bed,Grandfather+Sleep,Grandfather+Bed,Nap+Armchair,Deep sleep+Deep sleep,Bed+Deep sleep|He says he was awake the whole time.|a sleeping man's big red nose with a saw cutting through a log above it
Eyes in the dark|n_fright|#ffd23c|#141830|scary,wake|Woods+Dark,Woods+Pitch dark,Rustle+Dark,Rustle+Torch,Black cat+Dark,Black cat+Torch|One pair. One more pair. One very high up.|a black round shape with three pairs of glowing yellow eyes of different sizes
Nap|n_sleep|#c9a24a|#6f8fb8|sleep,heal|Night watchman+Sleep,Armchair+Sleep,Armchair+Father,Armchair+Grandfather,Armchair+Good book,Sleep+Night shift,Night shift+Bed,Father+Bedtime story,Good book+Sleep,Night watchman+Armchair|He was only resting his eyes. His eyes were very tired.|a man's face hidden under a folded grey newspaper that puffs upwards
Prowler|n_folk|#2b2f45|#d9a02e|scary,trouble,wake|Shadow+Creak,Shadow+Footsteps,Dark+Footsteps,Torch+Footsteps,Night watchman+Dark figure,Door ajar+Footsteps,Stairs+Dark figure|Took his shoes off in the hall. Well brought up.|a tiptoeing burglar in a striped jersey and black mask, shoes in one hand
Worry|n_fright|#6f7a94|#3a4060|wake,trouble,scary|Insomnia+Dark,Insomnia+Heartbeat,Big secret+Bed,Mother+Dead silence,Mother+Insomnia,Mother+Lost child,Baby+Silence|Fits in a pocket in the daytime.|a small grey pebble with a frowning face sitting heavily on a dented white pillow
Loose floorboard|n_house|#b07d4a|#6b4a2c|trouble|Creak+Lamplight,Creak+Torch,Creak+Old house|Third from the door. The whole family steps over it.|a row of brown floorboards with one plank sticking up and a bent nail
Scream|n_sound|#e0543a|#ffcf5a|loud,scary,wake|Child+Monster,Little brother+Monster,Fear of the dark+Monster,Dark+Fear of the dark,Baby+Dark,Nightmare+Nightmare,Child+Dark figure,Child+Phantom,Child+Spider,Father+Spider,Bed+Spider,Child+Mouse,Father+Mouse|Father had never reached that note before.|a wide open red mouth with a wobbling tonsil and jagged yellow noise lines around it
Starry sky|n_sky|#28357a|#ffe066|pretty,light,quiet|Dark+Fairy lights,Hill+Midnight,Outer space+Fairy lights,Outer space+Hill,Pitch dark+Fairy lights|Nobody has dusted up there. Look at it.|a tall rounded slice of dark blue sky full of small yellow stars over a black hill
Whisper|n_sound|#b9c9dd|#5a6f9a|quiet|Bunk bed+Dark,Bunk bed+Big secret,Bunk bed+Not tired,Silence+Big secret,Child+Big secret,Blanket fort+Big secret|Can be heard in the whole house. Try it.|a hand cupped beside a small mouth with a tiny blue curl of breath
Ceiling stars|n_light|#c6e86a|#2f3768|light,pretty,safe,sleep|Starry sky+Bed,Starry sky+Bunk bed,Starry sky+Child,Fairy lights+Bed|Whoever had this room before you put them up.|a dark blue bedroom ceiling corner with five pale green glowing plastic stars, one peeling off
Wolf on the wall|n_fright|#2b2f45|#e9d9a8|scary|Shadow puppet+Growl,Shadow puppet+Nightmare,Shadow puppet+Fear of the dark,Shadow puppet+Werewolf|You have taken your hands away. It is still there.|a black wolf-shaped shadow with open jaws on a patch of flowered cream wallpaper
Cottage|n_tale|#b9633a|#4f7a4a|shelter,warm,safe|Woods+Lit window,Woods+Lamplight,Woods+Old house,Woods+Once upon a time,Once upon a time+Old house,Bedtime story+Woods|Somebody sweeps the path. Nobody uses it.|a tiny crooked cottage with a mossy roof and smoke from the chimney between fir trees
Midnight snack|n_food|#f0c04a|#c9704a|eat,wake|Fridge+Insomnia,Fridge+Midnight,Fridge+Not tired,Fridge+Footsteps,Fridge+Pyjamas,Fridge+Dark,Fridge+Pitch dark,Fridge+Child,Fridge+Sleep,Fridge+Night shift,Father+Fridge,Prowler+Fridge|Eaten standing up, so that it counts as being on duty.|a cold chicken leg and a wedge of cheese on a plate lit from one side
Sigh|n_sound|#c9d6e2|#8a98b0|quiet,sleep|Held breath+Lamplight,Held breath+Night light,Held breath+Held breath,Held breath+Mother,Empty chair+Silence|Nobody was in the room.|a small pale blue cloud of breath drifting out of an empty armchair
Mouse|n_beast|#a9a098|#e9c9b0|pet,quiet|Attic+Rustle,Dust bunny+Rustle,Crumbs in bed+Rustle,Fridge+Rustle,Hole in the floor+Crumbs in bed|Weighs twenty grams. Walks like a removal man.|a small grey mouse with round ears holding a crumb
Father|n_folk|#5f7fa8|#c98a4a|safe,loud|Prowler+Lamplight,Prowler+Torch,Slippers+Footsteps,Bedtime story+Snoring,Good book+Snoring|Shut his eyes on page three. You finished it for him.|a father with a brown beard and round glasses in a checked blue nightshirt
Gravestone|n_grave|#98a2a8|#5f7a5a|scary,quiet||Somebody has laid a small round stone on top.|a grey rounded gravestone with green moss, a small carved bird and a crooked lean
Pile of clothes|n_house|#8fa35a|#c9704a|trouble,warm|Monster+Lamplight,Monster+Torch,Coat on a chair+Coat on a chair,Coat on a chair+Pyjamas,Pyjamas+Pyjamas,Wardrobe monster+Lamplight,Monster+Night light|Too dirty for the cupboard. Too clean for the wash.|a messy heap of green, red and blue clothes on the floor with one sleeve sticking up
End of the world|n_fright|#c9452f|#2b1f38|scary,loud,trouble|Worry+Worry,Worry+Insomnia,Worry+Small hours,Worry+Hour of the wolf|At four in the morning it only takes a library book.|a small blue globe cracked in two with orange fire inside and a tiny library book on top
Armchair|n_house|#4f8a5a|#8a5a34|sleep,warm,safe|Father+Nap,Grandfather+Nap,Good book+Nap,Grandfather+Good book|Has kept the shape of somebody.|a big worn green armchair with wooden feet and a deep dent in the seat
Coat on a chair|n_house|#5a4a3c|#a9835a|warm|Dark figure+Lamplight,Dark figure+Torch,Dark figure+Armchair,Man in the corner+Lamplight,Pile of clothes+Armchair,Pile of clothes+Empty chair|You said good evening to it. That was polite.|a dark brown overcoat and hat hung over the back of a wooden chair, looking like shoulders
UFO|n_sky|#a9c4c9|#c6e84a|scary,travel,light|Outer space+Lit window,Night watchman+Satellite,Lantern+Outer space,Eyes in the dark+Outer space|Three farmers saw it. They have not agreed on anything since.|a round silver flying saucer with green lights and a pale beam beneath
Fairy|n_tale|#c6e8d0|#e3c45a|magic,pretty,light|Fairy lights+Woods,Fairy lights+Once upon a time,Fairy lights+Spell,Moth+Spell,Moth+Once upon a time|Smaller than you think and crosser than you have heard.|a tiny glowing fairy with green dress, moth-like wings and hands on her hips
Footsteps|n_sound|#8a6a4a|#3a4060|scary,wake|Creak+Creak,Creak+Stairs,Creak+Loose floorboard,Stairs+Slippers,Dark+Creak|Everybody who lives here is in bed.|a line of four dark shoe prints walking across pale floorboards
Ogre|n_tale|#7f9a4a|#8a5a34|scary,loud,trouble|Once upon a time+Monster,Bedtime story+Monster,Monster+Cottage,Woods+Monster|Stubbed his toe and said a word you are not to repeat.|a big green-brown ogre in a nightshirt holding one foot and hopping
Lost child|n_folk|#e9a86f|#4f7a5a|trouble,quiet|Child+Woods,Little brother+Woods,Woods+Fear of the dark,Child+Last train,Child+Mist|Says it is the parents who are lost.|a small child in a yellow coat between two huge dark tree trunks, holding a shoe
Mother|n_folk|#c98a4a|#4f8a8a|safe,heal,warm|Child+Scream,Child+Worry,Child+Nightmare,Baby+Scream|Was in the room before you had finished screaming.|a mother in a green dressing gown with messy brown hair and open arms
Sleeping beauty|n_tale|#e3b45a|#7fa35a|pretty,quiet|Once upon a time+Deep sleep,Sleep+Spell,Sleep+Once upon a time|A hundred years, and she woke up to a stranger.|a sleeping blonde lady on a stone bed with green thorny vines growing round it
Sandman|n_tale|#e3c45a|#3b4f9a|sleep,magic,scary|Sleep+Fairy,Insomnia+Fairy,Sleep+Dust bunny|Sand in the eyes. We used to think that was nice.|a small old man in a blue cloak sprinkling golden sand from a sack
Black dog|n_beast|#23232e|#c9452f|scary,pet|Footsteps+Growl,Eyes in the dark+Growl,Woods+Growl,Graveyard+Growl,Gravestone+Growl,Good dog+Dark|Waits by the churchyard gate. Has never said for whom.|a huge shaggy black dog with glowing red eyes sitting very upright
Teddy bear|n_sleep|#b98149|#6b4a2c|safe,pet,sleep|Child+Sleep,Child+Fear of the dark,Bed+Fear of the dark,Little brother+Fear of the dark,Toy chest+Child,Toy chest+Bed,Toy chest+Baby|One eye. It is on you.|a worn brown teddy bear with one button eye and a patched ear
Glass of water|n_food|#bfe4f5|#6aa9d6|heal,wake|Not tired+Mother,Not tired+Father,Just one more+Mother,Just one more+Father|The last excuse of the evening. There are six more.|a clear glass of water with small air bubbles
Man in the corner|n_fright|#2b2a38|#6a5a4a|scary,quiet|Coat on a chair+Pitch dark,Coat on a chair+Heartbeat,Coat on a chair+Fear of the dark,Coat on a chair+Nightmare|Has not moved all night. Neither have you.|a hunched dark man-shape with a hat sitting in a room corner, two faint pale eyes
Little brother|n_folk|#e9a86f|#d8443a|trouble,loud,wake|Child+Child,Child+Bunk bed,Child+Baby,Baby+Bunk bed|He only wants to ask one thing. All night.|a small grinning boy in red pyjamas hanging upside down from a top bunk
Echo|n_sound|#8fa9c4|#4a5f8a|loud,scary|Scream+Cellar,Footsteps+Cellar,Cave+Silence,Cave+Scream,Scream+Hill,Whisper+Cave,Footsteps+Footsteps|It repeats what you say. Once it answered.|a small tin man shouting into a round stone arch with three fading copies of his open mouth
Moth|n_beast|#b9a07a|#7a6248|pet,quiet|Lamplight+Rustle,Lantern+Rustle,Tent+Lantern,Wardrobe+Pile of clothes,Night light+Rustle|Has read somewhere that this is the moon.|a fat beige moth with feathery antennae and two dark spots on its wings
Moonlight|n_light|#dce6f4|#7f94c4|light,pretty,magic||Second-hand sunshine. Still good.|a pale silver-blue beam falling on a wooden floor in the shape of a window
Imaginary friend|n_folk|#a9c9e6|#e8a23a|safe,pet,quiet|Child+Empty chair,Little brother+Empty chair,Empty chair+Trainee|Has his own chair at the table. Eats very little.|an empty small red chair with a paper party hat floating above it
Bodyguard|n_sleep|#8a5a34|#c9a24a|safe,pet|Teddy bear+Monster,Teddy bear+Dark figure,Teddy bear+Under the bed,Teddy bear+Fear of the dark,Teddy bear+Dark,Teddy bear+Nightmare|Thirty centimetres tall. Nothing has ever got past him.|a brown teddy bear standing at attention with a wooden sword and a saucepan helmet
Phantom|n_grave|#e9f0f6|#9ab0c8|scary,magic,quiet|Gravestone+Dark,Gravestone+Shadow,Gravestone+Sigh,Graveyard+Dark,Graveyard+Midnight,Old house+Sigh,Scream+Attic|Lived here first. Would like that noted.|a see-through pale blue lady-shaped mist with hollow dark eyes and trailing hem
Lit window|n_light|#ffcf5a|#2f3768|light,wake|Lamplight+Insomnia,Lamplight+Old house,Lamplight+Cottage,Lamplight+Midnight,Dark+Old house,Old house+Night light|Some nights there is one in the shop at the end of the quay. The lamp in there has no oil.|a single glowing yellow four-pane window in a dark blue wall
Hole in the floor|n_house|#2b2622|#9a6a3c|scary,trouble|Loose floorboard+Loose floorboard,Loose floorboard+Footsteps,Loose floorboard+Cellar,Loose floorboard+Giant|You dropped a marble down it in March. You are still listening.|a jagged black hole in brown floorboards with splintered edges
Black cat|n_beast|#1f1f2a|#e8c13a|pet,scary,quiet|Eyes in the dark+Lamplight,Eyes in the dark+Torch,Warm milk+Eyes in the dark,Crone+Warm milk|Crossed the road in front of you. Then came back to make sure.|a sleek black cat with yellow eyes and an arched back
Sleepwalker|n_folk|#a9b9dd|#f3ecdc|travel,scary|Sleep+Footsteps,Sleep+Stairs,Sleep+Door ajar,Sleep+Moonlight,Pyjamas+Footsteps,Pyjamas+Stairs,Pyjamas+Woods|Do not speak to him. He is nearly there.|a man in a white nightshirt walking with his arms stretched out and eyes closed
Big secret|n_sound|#7a4a8f|#d9a02e|quiet,trouble|Whisper+Whisper,Whisper+Dark,Whisper+Child,Whisper+Little brother,Whisper+Diary,Whisper+Blanket fort,Imaginary friend+Whisper|You are the only one who knows. So is everybody else.|a small violet box wrapped in too much string with a big padlock on it
Sheep number 412|n_sleep|#f4f1ea|#3a4060|sleep,pet|Insomnia+Insomnia,Insomnia+Bed,Insomnia+Pillow,Sleep+Insomnia|Looks straight at you as it jumps.|a woolly white sheep in mid-jump over a small wooden fence, looking bored
Cellar|n_house|#4a4f5c|#8a7a64|scary,shelter|Stairs+Dark,Stairs+Pitch dark,Stairs+Hole in the floor,Old house+Pitch dark,Old house+Hole in the floor|You send somebody else down for the potatoes.|a grey stone cellar hatch open in a floor with steps leading down into black
Grandfather|n_folk|#a9a9a9|#7a4e2c|safe,quiet|Father+Father,Father+Old photograph,Father+Rocking chair,Armchair+Snoring,Armchair+Slippers|He used to sit there. Sometimes he still does.|an old man with white whiskers and a brown cardigan holding a pipe
Goodnight kiss|n_sleep|#d8443a|#f6d2a8|safe,sleep,heal|Mother+Child,Mother+Little brother,Mother+Bed,Mother+Sleep,Mother+Bedtime story,Mother+Nightmare|On the forehead. Works through most of the night.|a child's forehead with one red lip mark on it, eyes closed and smiling
Wardrobe|n_house|#8a5a34|#d9b06a|shelter|Pile of clothes+Pile of clothes,Pile of clothes+Old house,Coat on a chair+Old house,Coat on a chair+Pile of clothes|It was closed when you went to bed.|a big brown wooden wardrobe with two doors, one slightly open
Spinning wheel|n_tale|#9a6331|#e9dcc0|trouble,magic|Once upon a time+Cobweb,Once upon a time+Sleeping beauty,Sleeping beauty+Spell|Everybody is told not to touch the sharp bit, and then everybody does.|a wooden spinning wheel with a sharp golden spindle and cream thread
Cold breath|n_fright|#bfdcea|#5f7f9a|scary,quiet|Phantom+Held breath,Phantom+Whisper,Phantom+Sigh,Phantom+Draught|On the back of your neck. You live alone.|the back of a man's neck with raised hairs and a pale blue curl of air touching it
Knock|n_sound|#9a6a3c|#d9a02e|scary,loud,wake|Door ajar+Dark figure,Coffin+Heartbeat,Coffin+Zombie,Cottage+Lost child|Three times. From the inside.|a brown door with an iron door knocker shaped like a ring and three noise lines
Blackout|n_hour|#262b4a|#e8b23a|trouble,scary,quiet|Draught+Lamplight,Draught+Fairy lights,Draught+Night light,Fairy lights+Poltergeist|A gust, and then every lamp in the street at once. They stand outside and ask who breathed.|an old oil lamp that has just been blown out, the wick still red, with a curl of smoke
Empty chair|n_house|#b98a5a|#e9dcc0|quiet|Armchair+Dead silence,Armchair+Coffin,Armchair+Gravestone,Armchair+Old photograph,Grandfather+Gravestone,Grandfather+Grave|We still lay the table for five.|a plain wooden kitchen chair with a folded brown cardigan over its back, alone
Howl|n_sound|#8a94a8|#ffe066|loud,scary,wake|Moonlight+Growl,Moonlight+Good dog,Black dog+Scream,Werewolf+Moonlight,Werewolf+Full moon,Werewolf+Werewolf|Starts with one. Then the whole valley has an opinion.|a small grey dog on a red kennel roof, nose straight up, mouth open, three curved noise lines
Pillow|n_sleep|#f7f4ea|#8fb0d6|sleep|Bed+Clean sheets,Bed+Sigh,Bed+Armchair,Bed+Snooze|The other side is always better.|one plump white pillow with thin blue stripes and a dent in the middle
Baby|n_folk|#f6d2a8|#a9d0e6|loud,wake,pet|Mother+Father,Mother+Heartbeat,Mother+Cradle,Child+Cradle,Cradle+Scream|Quiet all day. That was your chance.|a round baby in a pale blue sleepsuit with one curl and a wide open crying mouth
Crumbs in bed|n_food|#d9a85a|#a9703f|eat,trouble,wake|Midnight snack+Bed,Midnight snack+Duvet,Midnight snack+Pillow|Each one the size of a brick by three o'clock.|a scatter of golden bread crumbs and a crust on a white wrinkled sheet
Old house|n_house|#7a6a8a|#ffcf5a|shelter,scary|Attic+Cellar,Attic+Creak,Cellar+Creak,Stairs+Loose floorboard,Draught+Loose floorboard,Grandfather clock+Creak|It has been settling since the carpenter went home, and is almost done.|a tall narrow grey wooden house, slightly crooked, with one lit window at the top
Giant|n_tale|#a9745a|#5f7a9a|scary,loud,trouble|Hill+Footsteps,Hill+Once upon a time,Hill+Growl,Ogre+Ogre|Picked up the church to see who was singing.|a huge man with a red beard holding a tiny church between two fingers
Wet bed|n_sleep|#e9e4d6|#7fb7d9|trouble,wake|Nightmare+Bed,Glass of water+Sleep,Glass of water+Bed,Glass of water+Little brother|We will not mention it. The sheets were due anyway.|a mattress hanging over a washing line with a round pale blue patch on it
Outer space|n_sky|#1a1c4a|#7a5fc0|scary,quiet||There is nothing in it, and there is no end to it.|a wooden crate with its lid off, full of deep violet-blue space and tiny stars
Face at the window|n_fright|#c9d6e2|#2b2f55|scary|Lit window+Dark figure,Lit window+Shadow,Lit window+Phantom,Lit window+Prowler|You are on the third floor.|a pale round face with wide eyes pressed against a dark four-pane window
Door ajar|n_house|#c9b08a|#ffd45a|safe,light|Creak+Draught,Draught+Old house,Prowler+Old house,Mother+Fear of the dark,Goodnight kiss+Fear of the dark|A bit more. More. There. Not that much.|a cream painted door standing slightly open with a strip of yellow light in the gap
Rocking chair|n_house|#9a5f34|#d9b98a|sleep,scary|Armchair+Creak,Armchair+Cradle,Armchair+Poltergeist,Grandfather+Creak,Grandfather+Cradle,Cradle+Creak|It stopped when you came in.|a brown wooden rocking chair tipped backwards with a small cushion
Clean sheets|n_sleep|#f9fafc|#a9c4dd|sleep,pretty,safe|Wet bed+Mother,Wet bed+Father,Wet bed+Bed,Wet bed+Night nurse,Phantom+Lamplight,Phantom+Torch,Lamplight+White lady|The best thing that can happen to a person at half past nine.|a neat stack of folded white bed sheets tied with a blue ribbon
Magic lamp|n_tale|#e3a82e|#5f86c9|magic,light,pretty|Lamplight+Spell,Lamplight+Once upon a time,Lamplight+Silent wish,Lantern+Spell,Lantern+Silent wish|It has been a long time since anybody asked it anything.|a golden oil lamp with a curved spout and a curl of blue smoke
Branch at the window|n_fright|#5a4a3a|#a9bcd0|scary,loud|Rustle+Lit window,Rustle+Knock,Long fingers+Lamplight,Long fingers+Torch,Face at the window+Lamplight|Father has said he will saw it off. He said so last year.|a bare crooked black branch scratching against a white-framed window
Hoot|n_sound|#8a6a45|#3a4a6a|loud,scary,wake|Woods+Moonlight,Woods+Midnight,Woods+Small hours,Woods+Echo,Eyes in the dark+Echo|Who, it asks. It has asked everybody.|a round brown owl leaning out of a hole in a tree trunk, beak wide open, three curved noise lines
Missing hour|n_hour|#5a6fa8|#c6e84a|scary,trouble|UFO+Sleep,UFO+Grandfather clock,UFO+Alarm clock,UFO+Midnight,Grandfather clock+Black hole,Alarm clock+Black hole|You left at eleven. It is a ten minute walk.|a round white clock face with one clean slice missing like a cake
Astronomer|n_folk|#3b4f9a|#d9a02e|wake|Starry sky+Night watchman,Starry sky+Insomnia,Starry sky+Night shift,Outer space+Insomnia,Outer space+Night watchman|Has looked up every night since he was a boy. There has been a lamp in the way.|a man in a long scarf and blue coat bent over a big brass telescope
Family secret|n_house|#7a4a5a|#c9a24a|trouble,quiet|Skeleton+Wardrobe,Big secret+Big secret,Big secret+Old photograph,Big secret+Grandfather,Big secret+Mother,Big secret+Attic,Big secret+Old house,Diary+Mother,Diary+Little brother,Whisper+Mother,Wardrobe+Skeleton key,Big secret+Wardrobe,Diary+Attic|Aunt Inger spent a year at sea. We say it was for the air.|a brown family portrait with one face carefully cut out of it
Poltergeist|n_grave|#b9c9e0|#c9704a|trouble,loud,scary|Phantom+Old house,Phantom+Pillow fight,Phantom+Little brother,Phantom+Scream,Phantom+Not tired|Dead for a hundred years and still slamming doors.|a pale blue ghost throwing a plate, a spoon and a teapot in all directions
Good dog|n_beast|#3a3540|#e8a23a|pet,safe,warm|Black dog+Bone,Black dog+Child,Black dog+Midnight snack,Black dog+Teddy bear,Black dog+Slippers,Black dog+Lamplight|Who is? He is.|a shaggy black dog lying on its back with its tongue out and paws in the air
Diary|n_house|#3f6fa8|#d9a02e|write,quiet|Big secret+Good book,Big secret+Pillow,Loose floorboard+Big secret|Dear diary. I know you are reading this, Mother.|a small blue book with a brass lock and a pencil on a string
Word in the dust|n_house|#c9bca4|#6a5f52|write,scary,quiet|Attic+Phantom,Dust bunny+Phantom,Dust bunny+Diary|It says SIT. Nobody has been up here for years.|a wooden shelf thick with grey dust and a wavy finger line drawn through it
Pillow fight|n_sleep|#f7f4ea|#e8a23a|loud,wake,trouble|Pillow+Little brother,Pillow+Bunk bed,Pillow+Child,Pillow+Not tired,Child+Little brother,Pillow+Pillow|Nobody started it. The lamp finished it.|two white pillows crashing together with feathers flying out
Grandfather clock|n_house|#8a4f2c|#e3b45a|loud,scary,wake|Old house+Heartbeat,Old house+Midnight,Old house+Twelve strokes,Grandfather+Heartbeat,Grandfather+Alarm clock|You only hear it when it stops.|a tall brown wooden standing clock with a round face and a brass pendulum
White lady|n_grave|#f4f7fa|#8fa9c4|scary,pretty,quiet|Phantom+Stairs,Phantom+Veil,Phantom+Clean sheets,Phantom+Moonlight,Moonlight+Graveyard,Moonlight+Gravestone,Moonlight+Mist|Third step from the top, every night. Somebody trod on her dress.|a pale woman in a long white gown holding a candlestick, hair floating
Coffin|n_grave|#7a4e2c|#c9a24a|scary,quiet|Bed+Grave,Bed+Skeleton,Bed+Zombie,Wardrobe+Grave|One size. Nobody has brought one back.|a brown wooden coffin with brass handles, the lid slightly open
Long fingers|n_fright|#4a4038|#c9bca4|scary|Branch at the window+Dark,Branch at the window+Shadow,Branch at the window+Nightmare,Branch at the window+Fear of the dark|Five of them. It was a very ordinary birch this afternoon.|a long thin bony dark hand with twig-like fingers reaching round a window frame
Wardrobe monster|n_fright|#6a4a8a|#8a5a34|scary,trouble|Wardrobe+Monster,Wardrobe+Dark,Wardrobe+Creak,Wardrobe+Growl,Wardrobe+Fear of the dark|Your coats fit it better than they fit you.|a violet furry monster peeking out between two wardrobe doors, wearing a yellow raincoat
Draught|n_house|#c3dbe6|#7fa3b8|trouble,quiet|Door ajar+Door ajar,Door ajar+Cellar,Door ajar+Attic,Old house+Cold feet,Old house+Cold breath,Keyhole+Cold breath|Came in without a word. Left the same way.|a candlestick with its flame bent flat sideways by a pale blue curl of air
Hill|n_tale|#5f8f5a|#3f6a4a|quiet|Giant+Sleep,Giant+Duvet,Giant+Deep sleep,Giant+Nap|It was a little further left last year.|a round green hill like a sleeping back with one small tree on top
Seance|n_grave|#7a4a6a|#e3b45a|scary,magic|Phantom+Grave candle,Phantom+Knock,Phantom+Crone,Empty chair+Whisper,Empty chair+Knock|Is anybody there? One knock for no.|a small round table with a purple cloth, a candle, and four hands laid flat on it
Cave|n_tale|#7f858f|#2b2f3a|shelter,scary|Hill+Pitch dark,Hill+Echo,Hill+Cellar,Hill+Eyes in the dark,Echo+Dark|Come in, it says. Come in, it says again.|a grey rocky cave opening like a yawning mouth with a black inside
Grave|n_grave|#7a6248|#6f9a5a|scary,quiet|Gravestone+Bed,Gravestone+Sleep,Gravestone+Hole in the floor,Gravestone+Coffin,Graveyard+Gravedigger,Coffin+Gravedigger|Two metres. It feels like more from down there.|a fresh mound of brown earth with a plain stone and one yellow flower
Spell|n_tale|#4fae9a|#7a4a9a|magic,write||Every word has to be said exactly right. You have a cold.|a rolled parchment tied with violet ribbon, teal sparks escaping from its end
Silent wish|n_tale|#ffd86a|#8fb0e6|magic,quiet|Falling star+Child,Falling star+Held breath,Falling star+Silence,Falling star+Whisper,Magic lamp+Child,Child+Satellite|Do not say it aloud. We can guess.|a dandelion clock with small golden star seeds blowing off
Falling star|n_sky|#ffe08a|#4a6fc9|pretty,light,magic|Starry sky+Silent wish,Silent wish+Outer space,Silent wish+Milky Way,Starry sky+Fairy|You said look, and then there was nothing to look at.|a yellow star diving down with a long blue and white tail
Hall mirror|n_house|#b9d0de|#b98a3a|scary,pretty|Dark figure+Wardrobe,The other you+Lamplight,Uniform+Wardrobe|You had never noticed that you look like a burglar.|a tall gold-framed mirror showing a startled man in a nightshirt
Toy chest|n_house|#c9452f|#e8b23a|pretty,safe|Attic+Child,Attic+Teddy bear,Teddy bear+Teddy bear,Teddy bear+Old doll|The toys are always back in it before you turn round.|a red wooden toy chest with yellow stars and a ball and a tin soldier sticking out
Planet|n_sky|#c98a4a|#e9d09a|pretty|Outer space+Astronomer,Outer space+Big Bang,Milky Way+Astronomer,Starry sky+Astronomer|Goes round in circles and calls it a year.|a striped orange and cream planet with a wide tilted ring
Pyjamas|n_sleep|#6fa3d8|#f7f4ea|sleep,warm|Sleep+Pile of clothes,Bed+Pile of clothes,Slippers+Bed|Clothes that have given up on the day.|a pair of folded blue and white striped pyjamas with three buttons
Warm milk|n_food|#f9f6ee|#c9853f|sleep,warm,heal,eat|Fridge+Mother,Fridge+Night nurse,Fridge+Baby|Nobody likes it. It works.|a blue enamel mug of steaming white milk
Mist|n_tale|#d6e0e6|#8fa3a9|quiet,scary,pretty|Woods+Cold breath,Hill+Cold breath,Graveyard+Cold breath,Lamplight+Cold breath|The field has pulled the covers up to its chin.|three flat bands of white mist lying over a dark green meadow with two treetops poking out
The other you|n_fright|#7a94b0|#2b2f45|scary,quiet|Hall mirror+Dark,Hall mirror+Midnight,Hall mirror+Held breath,Hall mirror+Spell,Hall mirror+Hall mirror|You turned off the lamp. He was a little late.|a gold mirror frame with a grey man inside who faces the wrong way
Attic|n_house|#a9835a|#d9cba8|scary,shelter,quiet|Stairs+Stairs,Stairs+Cobweb,Stairs+Old house,Old house+Cobweb,Old house+Dust bunny|Everything you did not throw away is waiting up here.|a steep triangular attic room with wooden beams, one round window and a trunk
Matchbox|n_light|#c9362f|#e9c46a|light,trouble,warm,hot|Blackout+Mother,Blackout+Cellar,Blackout+Lantern,Blackout+Night light|Three left. You are saving them for something.|a small red matchbox half open with wooden matches, one of them burning
Alarm clock|n_sleep|#c9362f|#e9e4d6|loud,wake,trouble|Grandfather clock+Bed,Grandfather clock+Sleep,Grandfather clock+Deep sleep,Grandfather clock+Scream,Twelve strokes+Sleep|It is set for six. When it rings, everybody looks at the door.|a red wind-up alarm clock with two bells, jumping with small legs
Will-o'-the-wisp|n_light|#a9e6d0|#3f6a5a|light,scary,magic|Mist+Lantern,Mist+Torch,Mist+Lamplight|Follow me, it says. It does not say where.|a small floating blue-green flame with a sly face above dark water and reeds
Keyhole|n_house|#d9a02e|#5a4632|quiet,trouble|Door ajar+Big secret,Door ajar+Whisper,Eye at the keyhole+Lamplight|The smallest window in the house.|a brass keyhole plate on dark wood with a thin beam of yellow light coming out
Tent|n_sleep|#e8a23a|#4f8a5a|shelter,travel,sleep|Woods+Bed,Woods+Duvet,Woods+Blanket fort,Woods+Sleep|There is a stone under it. It will be under you.|a small orange tent with an open flap and a light glowing inside
Zombie|n_grave|#8fa37a|#5a4f6a|scary,trouble,wake|Grave+Alarm clock,Grave+Sleepwalker,Grave+Spell,Coffin+Alarm clock,Graveyard+Insomnia,Graveyard+Alarm clock|Was told he could rest when he was dead. He has a complaint.|a green-skinned man in torn pyjamas stretching and yawning beside a gravestone
Werewolf|n_fright|#6b5a4a|#dce6f4|scary,loud,trouble|Full moon+Black dog,Full moon+Father,Full moon+Growl,Moonlight+Black dog,Midnight+Growl|Very sorry about the sofa.|a brown wolf-man in torn trousers and a tie howling with his head back
Black hole|n_sky|#0f1022|#e8782e|scary,trouble|Outer space+Dark,Outer space+Pitch dark,Outer space+Hole in the floor|This is where the other slipper is.|a black round hole with a glowing orange swirl of light bending into it
Eclipse|n_sky|#1f2333|#e8c98a|scary,pretty|Full moon+Shadow,Full moon+Dark,Full moon+Pitch dark,Full moon+Blackout|Somebody walked in front of it.|a black disc covering a pale moon with a thin copper-coloured ring of light
Crone|n_tale|#5a6a4a|#3a2f4a|scary,magic,heal|Spell+Woods,Spell+Cottage,Spell+Dark figure,Spell+Black cat|Lives alone, and has a very large oven.|a bent old woman in a green shawl with a long nose, one tooth and a crooked stick
Lantern|n_light|#c98a2e|#ffd45a|light,safe,warm,hot|Lamplight+Footsteps,Lamplight+Night watchman,Matchbox+Lamplight|It lights up one man and makes him easy to find.|a brass hand lantern with glass sides and a small yellow flame
Eye at the keyhole|n_fright|#d9a02e|#4f8a5a|scary,wake|Keyhole+Dark figure,Keyhole+Prowler,Keyhole+Child,Keyhole+Little brother|You bent down to look out. Somebody had bent down to look in.|a brass keyhole plate with a big green human eye looking straight through the hole
Grave candle|n_light|#c9362f|#ffd45a|light,quiet,hot,warm|Lamplight+Gravestone,Lamplight+Grave,Lamplight+Graveyard,Lantern+Gravestone,Matchbox+Grave|So that they can see that you came.|a red glass grave candle with a small golden lid and a flame inside
Full moon|n_sky|#eef0e4|#a9b0c0|light,pretty,wake|Moonlight+Moonlight,Moonlight+Starry sky,Moonlight+Outer space,Moonlight+Astronomer|Ask any midwife.|a big round pale cream moon with grey craters
Midnight|n_hour|#23296a|#e8c13a|scary,magic||The day stops here to turn round.|a dark blue tower clock face with both golden hands pointing straight up
Man in the moon|n_sky|#f0e9d0|#6a7a9a|safe,light,wake|Full moon+Dark figure,Full moon+Child,Full moon+Bedtime story,Full moon+Grandfather,Full moon+Face at the window|Has seen you in your nightclothes since you were born.|a pale crescent moon with a kind old face, a long nose and a nightcap
Cobweb|n_house|#dfe6ee|#8a98a5|scary,quiet|Attic+Lamplight,Cellar+Lamplight,Spider+Attic,Spider+Old house,Spider+Wardrobe|It took all night and you walked through it.|a silver cobweb stretched in a wooden corner with one dewdrop
Cold feet|n_sleep|#8fc3e6|#f0c9a0|trouble,wake|Bed+Draught,Duvet+Draught,Pyjamas+Draught,Tent+Draught|They will find you on the far side of the bed.|two bare pale blue feet sticking out from the end of a white blanket with frost on the toes
Twelve strokes|n_hour|#d9a02e|#3b4270|loud,wake,scary|Midnight+Grandfather clock,Midnight+Alarm clock,Grandfather clock+Insomnia,Grandfather clock+Grandfather clock|You counted thirteen, but you were tired.|a big bronze church bell swinging in a small stone tower against dark blue
Big Bang|n_sky|#ffb02e|#3b2a6a|loud,light|Outer space+Matchbox,Black hole+Matchbox,Black hole+Black hole,Outer space+Once upon a time|Before that it was very quiet, they say.|a burst of yellow, orange and white light with tiny planets and stars flying out
Veil|n_house|#f4f6f9|#b9c9d6|pretty,quiet|Cobweb+Moonlight,Cobweb+Clean sheets,Wardrobe+White lady|Somebody waited a long time in it.|a long thin white bridal veil hanging from a small ring of dried flowers
Night watchman|n_folk|#2f4a7a|#ffcf5a|safe,wake,light|Lantern+Footsteps,Lantern+Night shift,Torch+Night shift,Night shift+Footsteps,Lantern+Dark figure|Two o'clock and all is well. He says so himself.|a stout night watchman in a long blue coat with a lantern and a grey moustache
Cradle|n_sleep|#c9a06a|#f3ecdc|sleep,safe|Baby+Bed,Baby+Sleep,Baby+Rocking chair|If you stop rocking, it knows.|a small wooden cradle on curved rockers with a white blanket
Mosquito|n_beast|#5a5248|#c9362f|wake,trouble,loud|Tent+Woods,Tent+Insomnia,Tent+Sleep|One is a whole swarm if you are lying down.|a skinny long-legged mosquito with a red belly and a very long nose
Milky Way|n_sky|#c9d0f0|#3b3f86|pretty,light|Starry sky+Starry sky,Starry sky+Warm milk,Outer space+Outer space,Outer space+Starry sky|Four hundred billion of them, and you left yours on in the hall.|a tilted spiral of white and pale blue stars like spilt milk on dark blue
Old photograph|n_house|#c9b48f|#7a5f42|quiet,pretty|Attic+Grandfather,Attic+Family secret,Attic+Mother,The one at the back+Lamplight|Four sisters and a dog. The dog moved.|a brown old photograph with a scalloped white edge showing a stiff family of four
Spider|n_beast|#3a3540|#8a6a4a|scary,pet,quiet|Cobweb+Dark,Cobweb+Lamplight,Cobweb+Torch,Cobweb+Rustle,Cobweb+Held breath|It has the corner by the ceiling. You have the rest, for now.|a round black spider with long hairy legs and eight shiny eyes
Blanket fort|n_sleep|#d8443a|#f3e6c0|safe,shelter,warm|Duvet+Little brother,Duvet+Armchair,Duvet+Duvet,Duvet+Torch,Duvet+Bunk bed,Duvet+Child,Tent+Child,Tent+Bed,Tent+Pillow|Passwords only. The password is password.|two wooden chairs with a red checked blanket draped over them and light glowing inside
Broomstick|n_tale|#b98a4a|#6b4a2c|travel,magic|Crone+Dust bunny,Crone+Cobweb,Attic+Crone|Has never once been used on a floor.|a crooked witch's broomstick with a bundle of golden twigs, hovering
Snooze|n_sleep|#7f9ad0|#c9362f|sleep,trouble|Alarm clock+Sleep,Alarm clock+Bed,Alarm clock+Duvet,Alarm clock+Pillow,Alarm clock+Just one more,Alarm clock+Alarm clock,Bed+Nap|Nine minutes. Nobody has ever explained why nine.|a hand reaching out from under a blue duvet and flattening a red alarm clock
Graveyard|n_grave|#5f7a6a|#a9b2ba|scary,quiet|Gravestone+Gravestone,Grave+Grave,Gravestone+Grave,Gravestone+Mist|Quiet neighbours. The best plots are taken.|three crooked grey gravestones behind a small black iron gate
Old doll|n_house|#e9dcc8|#5f7fa8|scary,pretty|Toy chest+Attic,Toy chest+Cobweb,Doll that blinked+Lamplight,Toy chest+Old house|Was on the other shelf yesterday.|a porcelain doll in a blue dress with brown curls and a crack in one cheek
Small hours|n_hour|#4a5f9a|#c9d0e6|quiet,wake|Midnight+Insomnia,Midnight+Midnight,Midnight+Silence,Midnight+Sheep number 412,Midnight+Worry,Midnight+Baby|Officially they are as long as the others.|three tiny clocks in blue nightshirts tiptoeing in a row
Witching hour|n_hour|#4a3a86|#6fc04a|magic,scary|Midnight+Dark,Midnight+Hoot,Midnight+Spell,Midnight+Crone,Midnight+Black cat,Midnight+Phantom|Sixty minutes. They have to be quick.|a violet clock face with a witch's hat on top and crooked green hands
Bone|n_grave|#f3ecdc|#b9a98a|scary|Grave+Good dog,Grave+Black dog,Gravedigger+Good dog,Skeleton+Good dog,Graveyard+Good dog|Somebody is still using the rest.|one big cream-white bone with knobbly ends
The one at the back|n_fright|#a9987a|#3a3540|scary,quiet|Old photograph+Dark figure,Old photograph+Phantom,Old photograph+Shadow|Nobody in the family remembers taking it. Or him.|a brown family photograph with one extra pale blurred figure standing behind the others
Night shift|n_folk|#4a5f8a|#ffcf5a|wake,trouble||Eats dinner at three. Says good morning at six, and stays.|a tired man at a tiny desk under one lamp, head propped on his hand, big steaming mug
Doll that blinked|n_fright|#e9dcc8|#2b2f45|scary,magic|Old doll+Dark,Old doll+Spell,Old doll+Phantom,Old doll+Held breath|Once. She will not do it again while you are watching.|a porcelain doll's face with one eye open and the other closed, small smile
Slippers|n_sleep|#b9503a|#e9dcc0|warm,safe,quiet|Cold feet+Father,Cold feet+Grandfather,Cold feet+Footsteps,Cold feet+Stairs,Pyjamas+Cold feet|One is where you left it.|a pair of red checked felt slippers side by side with worn heels
Last train|n_folk|#3a5a7a|#ffcf5a|travel,loud|Ghost train+Lamplight,Howl+Lantern,Howl+Night shift,Night shift+Twelve strokes|Goes out at twenty to six to fetch the relief. Comes back empty.|the red tail lamps of a small dark blue train leaving an empty platform
Duvet|n_sleep|#e9eef7|#5d86c4|safe,warm,sleep,shelter|Bed+Cold feet,Pillow+Cold feet,Sleep+Cold feet,Mother+Cold feet|Teeth and claws cannot get through it. This is well known.|a puffy blue and white checked duvet folded in half
Hour of the wolf|n_hour|#59618a|#ffd23c|scary,wake|Small hours+Growl,Small hours+Howl,Small hours+Insomnia,Small hours+Werewolf,Small hours+Wolf on the wall|Everybody you ever disappointed comes and sits on the bed.|a grey wolf with yellow eyes sitting at the foot of a small white bed
Darkest hour|n_hour|#0c0e20|#4a5596|scary,quiet|Small hours+Dark,Small hours+Pitch dark,Small hours+Dead silence,Small hours+Small hours,Hour of the wolf+Dark|There is supposed to be something just after it.|a black clock face with no hands at all and one tiny star far down
Ghost train|n_fright|#9ac4c0|#2f3a4a|scary,travel,loud|Last train+Phantom,Last train+Skeleton,Last train+Mist,Last train+Graveyard|Stops here every night. There are no rails.|a see-through pale green steam locomotive with no wheels, floating
Cocoa|n_food|#7a4a2c|#f3e6c0|warm,sleep,eat,heal|Warm milk+Marshmallow,Warm milk+Midnight snack,Warm milk+Bonfire|There is a skin on it, and you are very brave.|a red mug of brown cocoa with a blob of white cream and steam
Skeleton|n_grave|#f3ecdc|#3a3f58|scary|Bone+Bone,Bone+Grave,Bone+Coffin,Bone+Wardrobe,Bone+Cellar|Everybody in the street brings one to work.|a small grinning white skeleton with one hand raised in greeting
Bonfire|n_light|#f28c2e|#6b4226|warm,light,safe,hot|Matchbox+Woods,Matchbox+Tent,Tent+Cold feet|Everybody has a stick, and an opinion.|a small crackling orange campfire of crossed logs ringed by grey stones
Night nurse|n_folk|#f7f9fb|#4f8ac0|heal,safe,wake|Night shift+Baby,Night shift+Mother,Night shift+Warm milk|Comes in at four to ask if you are lying comfortably. Then you have to begin again.|a nurse in a white cap and blue cape holding a small lantern
Morning star|n_sky|#fff0b0|#6a7fd0|light,pretty|Planet+Small hours,Planet+Darkest hour,Starry sky+Darkest hour,Starry sky+Hope|The last one up. Somebody has to be.|one bright white-gold star low over a dark blue rooftop with a pale edge of sky
Hope|n_light|#ffe6a0|#5a6fa8|light,heal,safe,quiet|Darkest hour+Lamplight,Darkest hour+Night light,Darkest hour+Grave candle,Darkest hour+Silent wish,Darkest hour+Baby,Darkest hour+Goodnight kiss|So small that you have to hold your hand round it.|two cupped hands sheltering one tiny golden glowing spark
Baker|n_folk|#f9f6ee|#d9a05a|wake,warm|Small hours+Night shift,Small hours+Alarm clock,Night shift+First batch|Goes to bed in broad daylight. His children find it hilarious.|a round baker with a tall white hat, floury arms and a big wooden paddle
Gravedigger|n_folk|#6b5a46|#8a98a5|scary,wake|Graveyard+Night shift,Grave+Night shift,Gravestone+Night shift|Starts at the top. Works his way down.|a thin man in a brown coat and flat cap leaning on a spade
Skeleton key|n_house|#c9b48f|#8a98a5|trouble,magic|Bone+Keyhole,Skeleton+Keyhole,Keyhole+Night watchman|Opens every door in the house. One of them asked it not to.|a long old iron key with a tiny skull as its handle
Blackbird|n_beast|#23232b|#f2a01f|pet,loud,pretty|Small hours+Branch at the window,Morning star+Woods,Morning star+Branch at the window,First light+Woods|Has started without the others.|a small black bird with a yellow beak singing on a chimney pot
Marshmallow|n_food|#f9f3e6|#b9702e|eat,warm|Bonfire+Midnight snack,Bonfire+Child,Bonfire+Little brother,Bonfire+Tent|Black outside. Raw inside. Perfect.|a white marshmallow on a stick, toasted brown on one side with a small flame
First light|n_hour|#ffc9a0|#5a78b8|light,pretty,safe|Hope+Morning star,Morning star+Darkest hour,Hope+Small hours|You can see your own hands again. They were there all along.|a dark blue hill with a thin peach and gold stripe of light behind it
First batch|n_food|#d98f3e|#f7efe0|eat,warm|Baker+Small hours,Baker+Bonfire,Baker+Matchbox,Baker+Midnight snack,Baker+First light,Baker+Alarm clock|You can buy it through the back door if you say nothing.|a tray of six golden buns steaming hot
Raven|n_beast|#1f2333|#5a6fa8|scary,loud,pet|Blackbird+Dark,Blackbird+Gravestone,Blackbird+Graveyard,Blackbird+Crone|Knows a word. It is saving it.|a glossy blue-black raven with a heavy beak perched on a small stone
Dawn chorus|n_sound|#f2b84b|#5f8fc9|loud,wake,pretty|Blackbird+Blackbird,Blackbird+Darkest hour,Blackbird+First light,Blackbird+Morning star|They are telling each other that they are still here.|five small birds in blue, brown and yellow on one branch, all singing
Morning|n_hour|#ffd45a|#8fc9ee|light,warm,safe,pretty,heal|First light+Dawn chorus,First light+Alarm clock,First light+First batch|It came. It has done that every time so far.|open white curtains with a huge golden sun rising over blue rooftops
Shift book|n_watch|#7a5a34|#efe2c4|write,quiet|Good book+Night shift,Good book+Night watchman,Diary+Night shift,Diary+Night watchman,Good book+Night nurse|Nothing to report. Relief late.|a thick worn brown ledger lying open, a pencil on a string, blank ruled pages, one page corner folded
Shift plan|n_watch|#e9e2cf|#3f6fb0|write,trouble|Night shift+Night shift,Night shift+Shift book,Shift book+Shift book,Night shift+Uniform|Two columns. The one for the day shift is very clean.|a wall chart on a wooden board with two wide columns, the left one full of small blue marks, the right one completely empty
Uniform|n_watch|#2c3a6b|#d9b04a|warm,safe|Night shift+Pile of clothes,Night watchman+Pile of clothes,Night shift+Wardrobe,Night shift+Pyjamas|Made for his grandfather. All of them have grown into it in the end.|a dark blue uniform jacket on a hanger with brass buttons, sleeves much too long
Lunch box|n_watch|#c23b34|#f0dfb8|eat|Midnight snack+Night shift,Midnight snack+Night watchman,Midnight snack+Night nurse,Midnight snack+Uniform|Two slices with cheese, and a note. See you in the morning.|a dented red tin lunch box, open, with two cheese sandwiches and a small folded blank note
Thermos|n_watch|#2f7a5a|#d7dce2|warm,wake,safe|Cocoa+Night shift,Cocoa+Night watchman,Cocoa+Duvet,Duvet+Warm milk,Warm milk+Uniform|Filled by his grandfather. It is still lukewarm.|a tall dark green steel flask with a cup for a lid, one thread of steam
Ninth coffee|n_watch|#5a3a22|#f3ecdc|wake,trouble|Thermos+Thermos,Night nurse+Thermos,Insomnia+Thermos,Small hours+Thermos|The spoon stands up by itself. So does she.|a white enamel mug of pitch black coffee with a spoon standing straight up in the middle
Time clock|n_watch|#8a6a3a|#e9e2cf|loud,wake,trouble|Alarm clock+Night shift,Grandfather clock+Night shift,Grandfather clock+Night watchman,Alarm clock+Uniform|It bites your card when you come and when you go. His has one bite in it.|a wall mounted brass and wood time recorder with a slot, a paper card with one single notch sticking out of it
Overtime|n_watch|#e8a23a|#e9e2cf|trouble,wake|Night shift+Time clock,Small hours+Time clock,Darkest hour+Night shift,Missing hour+Night shift,Hour of the wolf+Night shift|It began one morning at six, and it is still running.|a very long strip of paper tape rolling out of a small till and piling up in curls on the floor
Do not wake|n_watch|#c9b98f|#c23b34|sleep,quiet,write|Door ajar+Night shift,Knock+Night shift,Deep sleep+Door ajar,Door ajar+Snoring|It hangs on every door in the street. It has worked every time.|a cardboard door hanger on a brass door handle, with a painted sleeping face and a red bar across it, no letters
Blackout curtain|n_watch|#23264a|#6a5aa0|sleep,quiet|Dark+Lit window,Lit window+Pitch dark,Duvet+Lit window,Blackout+Lit window|So thick that you can sleep through a whole afternoon behind it. They did.|a heavy dark blue double curtain drawn shut on a brass rail, one thin line of light under it
Fuse|n_watch|#e9e2cf|#b5762a|trouble|Blackout+Night shift,Blackout+Old house,Blackout+Fairy lights|Somebody went down to look at it the first evening. He is bound to be up soon.|a white porcelain fuse with brass ends and a burnt brown mark across the middle
Fire alarm|n_watch|#c23b34|#d9b04a|loud,wake,scary|Alarm clock+Bonfire,Alarm clock+Matchbox,Bonfire+Scream,Bonfire+Twelve strokes|It goes off by itself when anything is wrong. It has never gone off, so nothing has been.|a round red wall bell with a small hammer beside it, dust on the top
The beep|n_watch|#dfe6ee|#c23b34|trouble,wake|Fire alarm+Silence,Attic+Fire alarm,Fire alarm+Insomnia,Fire alarm+Small hours|Once a minute, somewhere in the house. They have had the floor up twice.|a small round white ceiling box with one tiny red lamp and three thin arcs of sound
Wall of lamps|n_watch|#3a4a5a|#7fe08a|light,trouble|Fairy lights+Night shift,Fairy lights+Night watchman,Fairy lights+Shift plan,Fairy lights+Uniform|One of them is on. He has moved his chair a little closer.|a wide grey steel panel with four straight rows of small round glass lamps and an empty office chair in front of it
Countdown|n_watch|#c23b34|#ffcf5a|loud,trouble,wake|Night shift+Sheep number 412,Alarm clock+Sheep number 412,Held breath+Twelve strokes,Alarm clock+Held breath|The night shift counts them the other way, so as not to fall asleep. Nobody knows what comes after one.|a brass kitchen timer with one red hand almost back at the top, three sheep jumping backwards round its rim
Crossword|n_watch|#efe2c4|#23264a|write,wake,trouble|Good book+Small hours,Insomnia+Shift book,Good book+Worry,Shift book+Small hours|Three generations on it, and one clue left. Who minds the shop, six letters. Nobody can get it.|a folded yellowed newspaper square with a black and white crossword grid, no letters, a chewed pencil stub on top
The ward|n_watch|#cfe3dc|#7aa89a|heal,safe|Bunk bed+Night nurse,Bed+Night nurse,Night nurse+Night nurse,Night nurse+Old house|Twelve beds, and she tucks in all twelve. Two of them have somebody in them.|a row of small white iron beds with folded pale green blankets, seen from the side, one lamp above
Trainee|n_watch|#7ac0e0|#ffd23a|wake,safe|Child+Night shift,Child+Night watchman,Child+Uniform,Little brother+Night shift|Gets the lamp the day she can carry it. She has had it off the floor twice.|a small girl with wild red hair in a uniform cap that covers her eyes, both hands round the handle of a brass lamp as big as herself
Real rocket|n_watch|#c23b34|#dfe6ee|travel,loud,light,hot||Eleven metres. Rolf dug the hole it stands in, and is waiting to see who gets in.|a tall white and red metal rocket with three fins standing in a round pit, a wooden ladder leaning against it
Satellite|n_sky|#c9ced8|#3f6fb0|light,travel||Goes round every ninety minutes and never gets off.|a small silver grey satellite ball with four thin rods and two blue wing panels
Network|n_watch|#3f6fb0|#ffcf5a|safe,wake||Everything in the street is being minded by something in the street.|eight small yellow lamps joined in one ring by a thin blue wire
Hold music|n_watch|#a05aa0|#f3ecdc|loud,sleep||Four bars, and then the same four bars. The whole street can whistle it.|a brass music box with an open lid, a curl of the same three notes coming out again and again
Giant's bowl|n_sky|#f3f0e8|#9fb0c4|quiet,shelter|Giant+Midnight snack,Cocoa+Giant,Giant+Warm milk,Giant+Glass of water|It turns its face after something every ninety minutes. It was not his bowl.|a huge shallow white bowl standing on edge on a green hill top, a small ladder against it, rain water at the bottom rim
Space suit|n_sky|#f3f0e8|#c23b34|warm,travel,shelter|Duvet+Outer space,Outer space+Pyjamas,Outer space+Uniform,Outer space+Pile of clothes|Nine layers. You have to go before you put it on.|a bulky white padded suit with a round glass helmet, red stripes on the sleeves, one arm waving
Boot print|n_sky|#b9bcc8|#6a7084|quiet,travel|Footsteps+Full moon,Footsteps+Man in the moon,Full moon+Space suit,Footsteps+Outer space|It is up there in the dust, size 43. They have asked round the whole street.|one ribbed boot print pressed into pale grey moon dust, small crater beside it
Star chart|n_sky|#23264a|#ffe9a0|write,pretty|Good book+Starry sky,Diary+Starry sky,Astronomer+Good book,Astronomer+Diary|Everything up there has a name. One of them will not stay where she has written it.|a dark blue round paper chart with fine white star dots joined by thin lines, one dot circled in red
The dome|n_sky|#8fb0c0|#23264a|shelter,quiet|Astronomer+Attic,Astronomer+Old house,Astronomer+Hill,Astronomer+Cellar|An attic with the lid off. She sits in it in her coat.|a small round white house with an open slit in its domed roof and the end of a telescope looking out
Space junk|n_sky|#9a95a8|#6a7084|trouble,scary|Satellite+Satellite,Black hole+Satellite,Real rocket+Satellite,Real rocket+Real rocket|There were two of them. Now there are four hundred.|a loose cloud of small bent metal bits, screws and half a blue wing panel floating
The right side|lost|#8a5a34|#f2d06b|sleep,safe||It was against the wall. That explains a great deal.|a small wooden bed pushed tight up against a red brick wall, with a patch of yellow sunshine on the wall side
A cool spot|lost|#f4f8fb|#7fb4d8|sleep,heal||Still cool. Put your cheek on it.|a plump white pillow with a patch of pale blue frost sparkling in the middle
The moral|lost|#e9d9b0|#3f5f8a|write,safe||Stay on the path. Nobody heard it over the snoring.|an open blue storybook lying face down like a little tent, a pair of round glasses resting on top
The end of a dream|lost|#b9352c|#f4f8fb|sleep,magic||It was her old teacher, who was also a ferry.|a small red door standing by itself on a white cloud, open a crack, golden light coming out
The third wish|lost|#4f8f6a|#7fb4e8|magic||Never used. He could not remember where he had put it.|a small green tin money box with a brass padlock, blue light and a curl of blue smoke coming out under the lid
The marble|lost|#3f8f5f|#f2c84b|pretty||Click. There. You can get up now.|one big shiny glass marble with a green and yellow twist inside
Aunt Inger|lost|#c9352c|#c9b48f|trouble,loud||She had a wonderful time. She would do it again.|a laughing old lady in a big red feather hat, cut out of a brown photograph, a thin white paper edge all round her
Half past two|lost|#c3ced8|#2b3f6b|quiet,sleep||A perfectly good one. Nothing had happened in it yet.|a round silver pocket watch wearing a small buttoned dark blue coat, standing and waiting
The best excuse|lost|#c3ced8|#b9352c|wake,trouble||Nobody had said good night to the spoons.|four small silver spoons lying side by side in a tiny wooden bed under a red blanket
The last slice|lost|#f7ecd0|#c9352c|eat,trouble||It says do not touch. There is a fork in it.|one slice of cream cake with a strawberry on top and a silver fork stuck straight down into it
The potatoes|lost|#9a7444|#efe6cf|eat||They have started a family. They had given up on you.|three wrinkled brown potatoes with long white sprouts, sitting close together in a small wooden crate
The trousers|lost|#6b4a30|#c9352c|warm,safe||Ironed, and over the chair. He had put them out himself.|a pair of brown trousers with red braces, standing up by themselves with nobody in them
The fourth farmer|lost|#4f7ab0|#b8e04a|travel,wake||He had the right change. They let him sit at the front.|a small farmer in blue overalls and a straw hat, holding out one hand, standing in a cone of green light
The back wall|lost|#8a5a34|#eef4f8|safe,warm||Thin as a biscuit. It kept a whole winter out.|a thin brown wooden board with one coat peg, white snow blowing through a crack, a green fir twig sticking out
A yawn|lost|#e88a3a|#f7f3e6|sleep||Very catching. Do not look straight at it.|a small orange kitten yawning so widely that its face is nearly all mouth, both eyes squeezed shut
The other torch|lost|#3f7f5f|#ffe08a|light,safe||It was on the whole time. They have been reading by it.|a green metal pocket torch with a cobweb on the handle, switched on, a strong yellow beam
The wolf's voice|lost|#8b99a3|#b9352c|scary,loud||Comes in a jar. It asks what you are having for dinner.|a glass jam jar with a red lid, a small grey wolf snout with white teeth pressed against the inside
A corner of a duvet|lost|#8fb4d8|#f7f9fb|warm,safe||Blue stripes. Somebody has been sucking on it.|one torn off corner of a blue striped duvet with white feathers coming out
A pair of hands|lost|#f4f8fb|#8fc4b0|heal,scary||Scrubbed to the elbow. There is nothing after the elbow.|two white rubber gloves standing up side by side, filled out as if there were hands in them, fingers spread
Sheep number 413|lost|#f4f1ea|#3f8f5f|sleep,pet||Next in line since Tuesday.|a woolly white sheep waiting patiently behind a closed green gate with her chin on the top bar
A Saturday night|lost|#1f1f2a|#c9352c|wake,loud,pretty||It has still got its good shoes on.|a pair of shiny black dancing shoes with one red carnation lying across them
A smile|lost|#1f1f2a|#f7f9fb|pretty,quiet||Used once, by accident.|a round black tin badge with a crooked white grin on it, one tooth of silver
The ninth planet|lost|#c9b89a|#5f86c9|pretty,quiet||Small and cold, and so pleased to be asked.|a very small pale brown planet wrapped in a knitted blue scarf
An answer|lost|#d9b04a|#4f8a4a|quiet,heal||It says yes, thank you. A little damp in the spring.|a brass ear trumpet standing in a tuft of green grass with a white snowdrop beside it
The invitation|lost|#f7f3e6|#d9b04a|write,trouble||Gold edge. They could simply have borrowed a plate.|a cream white envelope with a gold edge and a round red wax seal, a cobweb over one corner
The hat|lost|#2a2a33|#8b99a3|pretty,warm||It is a good hat. It was not that good.|a black bowler hat with a grey ribbon and a small yellow train ticket stuck in the band
What she got up for|lost|#3f7f5f|#1f1f2a|pet,wake||It is still sitting on the step, looking at the door.|a small black cat sitting outside a closed green front door with one paw lifted
The pea in a whistle|lost|#e3b23a|#7fb84a|loud,wake||Dried, and very hard. There is a train that will not leave without it.|a shiny brass whistle with one small green pea sitting in its opening
The rest of it|lost|#b9b4c4|#6a6577|quiet||It says: with me, if you have five minutes.|a corked glass jar half full of soft grey dust, one finger trail drawn down the inside of the glass
The reason|lost|#8a5a34|#c9b48f|quiet,heal||There was not one. Most people manage without.|an old brown leather trunk with brass corners, its lid wide open, and nothing at all inside
A soft click|lost|#d9b04a|#9a95a8|quiet||Listened to every night. It is nearly worn out.|an old round brass door knob, worn very shiny, lying on a folded grey cloth like a treasure
A small sorry|lost|#5f7fb5|#c9c4d4|quiet,heal||One word. He has been practising it ever since.|a small drooping bunch of blue flowers tied with grey thread, two petals fallen off
`
},
{ PEOPLE: [
  { id: 'ebba', name: 'Ebba', job: 'five, not tired', love: 'wake', hate: 'sleep', look: 'a girl of five with wild red hair standing up on one side, red cheeks, light blue pyjamas with yellow stars, eyes wide open and slightly crossed from tiredness' },
  { id: 'arvid', name: 'Arvid', job: 'night watchman, afraid of the dark', love: 'light', hate: 'scary', look: 'a big soft man of fifty with a double chin, a dark blue uniform cap a little too large, a jacket with a shiny badge, clutching a torch under his chin so that it lights his worried face' },
  { id: 'gunnhild', name: 'Gunnhild', job: 'grandmother, does the voices', love: 'scary', hate: 'wake', look: 'a tiny old woman with a white bun and enormous thick glasses that make her eyes huge, a crocheted shawl in many colours, a wicked little smile' },
  { id: 'grom', name: 'Grom', job: 'lives under a bed', love: 'safe', hate: 'light', look: 'a round shaggy blue grey monster with two short horns, six small yellow eyes in two rows, one big underbite tooth, holding the corner of a white blanket under its chin, shy' },
  { id: 'tove', name: 'Tove', job: 'night nurse, on her ninth coffee', love: 'heal', hate: 'loud', look: 'a woman of forty with brown skin and black hair in a net, a pale green nurse tunic, a small watch pinned upside down on her chest, dark rings under kind eyes' },
  { id: 'sverre', name: 'Sverre', job: 'minds four hundred lamps, all out', love: 'sleep', hate: 'trouble', look: 'a thin man of forty with completely flat hair on one side and a crease from the pillow on his cheek, purple bags under his eyes, a grey uniform jacket with a pencil behind one ear, a sleep mask on his forehead' },
  { id: 'mads', name: 'Mads', job: 'baker, up at two', love: 'warm', hate: 'quiet', look: 'a strong young man with a blond beard full of flour, a white cap, a white shirt with rolled up sleeves, a tea towel over one shoulder, whistling' },
  { id: 'ask', name: 'Ask', job: 'sixteen, wears black', love: 'trouble', hate: 'pretty', look: 'a pale teenager with a long black fringe over one eye, a black hoodie, a silver chain, black nail polish on a hand holding the hood, deeply unimpressed' },
  { id: 'linnea', name: 'Linnea', job: 'astronomer, has not seen the sun', love: 'travel', hate: 'pet', from: 8, look: 'a woman of sixty with a long silver plait with small star pins in it, very pale skin, a dark violet coat, a round ring mark from a telescope around one eye' },
  { id: 'rolf', name: 'Rolf', job: 'gravedigger, good listener', love: 'quiet', hate: 'write', from: 12, look: 'a tall gaunt man of sixty with a long chin and gentle eyes, a black felt hat, a dark brown coat with earth on the shoulders, a small white snowdrop in the buttonhole' },
  { id: 'hjordis', name: 'Hjordis', job: 'witch, weekends only', love: 'magic', hate: 'safe', from: 17, look: 'a cheerful woman of fifty with green tinted skin and frizzy black hair with one white streak, a crooked dark green pointed hat with a cloakroom ticket stuck in the band, a wart on her nose' },
  { id: 'selma', name: 'Selma', job: 'second floor, before the stairs were moved', love: 'pretty', hate: 'heal', from: 23, look: 'a ghost lady in pale blue white, half transparent looking, painted in solid light colours, with an old fashioned high hairstyle and a high lace collar with a cameo, a polite faraway smile' },
  { id: 'jorunn', name: 'Jorunn', job: 'does her rounds with her eyes shut', love: 'pet', hate: 'travel', from: 30, look: 'a woman of thirty five with both eyes closed and long loose brown hair, a white nightdress, one wellington boot tucked under her arm, a peaceful smile' },
  { id: 'einar', name: 'Einar', job: 'drives the last train', love: 'loud', hate: 'magic', from: 38, look: 'a man of fifty five with a coal black beard and a scar through one eyebrow, a dark red conductor cap with a brass wheel, a black coat with two rows of buttons, a whistle between his teeth' },
  { id: 'dust', name: 'Dust', job: 'the open shop', love: 'quiet', hate: 'loud', from: 1e9, look: 'exactly the lilac dust figure from the attached figure sheet: round and soft, made of grey lilac dust and fluff with woolly edges, big round pale eyes looking to the side, a dress of the same dust, a few loose tufts floating beside it, shy' },
  { id: 'collector', name: 'The collector', job: 'comes for the teeth', love: 'magic', hate: 'sleep', from: 1e9, look: 'a very small, very old lady with dragonfly wings folded behind her, a white top hat, a black coat lined with hundreds of tiny white milk teeth like buttons, a jeweller loupe in one eye, a businesslike smile' }
] },
{
STORIES: {
  ebba: { steps: [
    ['When I have had everything on my list, I have to sleep. I have had water twice. What else do people ask for?', ['Bedtime story', 'Good book', 'Night light', 'Just one more', 'Teddy bear', 'Goodnight kiss']],
    ['It worked. Mother is lying on my floor with her eyes shut. She is on at ten. What gets her up?', ['Alarm clock', 'Scream', 'Little brother', 'Baby', 'Knock', 'Twelve strokes']],
    ['Everybody is on duty except me. I won. It is very quiet when you have won. Who comes by first?', ['Baker', 'Blackbird', 'Dawn chorus', 'Morning']]
  ], end: 'She saw the whole night. At seven she lay with her ear in the porridge. She says she was listening to it.' },
  arvid: { steps: [
    ['I look after the whole street from ten to six. Nobody looks after me. I need somebody. They need not be big.', ['Night watchman', 'Imaginary friend', 'Father', 'Teddy bear', 'Mother', 'Bodyguard', 'Good dog']],
    ['Now nothing happens at all. I have written "nothing" in the book for nineteen years. I need a burglar. A small one.', ['Prowler']],
    ['The burglar is afraid of the dark too. We will go together, but neither of us will go first. We need somebody in front.', ["Will-o'-the-wisp", 'Black cat', 'Black dog', 'Little brother']]
  ], end: 'They do the rounds together now. Each of them says that it is for the other one\'s sake. The burglar has been given a whistle.' },
  gunnhild: { steps: [
    ['The grandchildren lay down in the middle of my wolf. I am ashamed. I need a story that keeps them up.', ['Ghost story', 'Family secret']],
    ['They have sat up ever since, and they want more. Part two has a giant in it, and my voice does not go that low.', ['Growl', 'Snoring', 'Ogre', 'Giant']],
    ['The children have gone on duty. The others have not. They stand along the wall and want to know how it ends.', ['Sleeping beauty', 'End of the world', 'Morning']]
  ], end: 'She reads every Sunday now. The children sit at the front. They have been told not to turn round.' },
  grom: { steps: [
    ['Somebody lives on top of my bed. She is five, and she hangs down and looks. I need something to hide under.', ['Duvet', 'Blanket fort', 'Tent', 'Pile of clothes', 'Clean sheets']],
    ['She says I am not scary. She was nice about it. All I say is good evening. What do other monsters say?', ['Growl', 'Howl', 'Scream', 'Hoot']],
    ['I did it. She cried. Then I cried. Now she will not look down any more. What do you give a child who is sad?', ['Teddy bear', 'Mother', 'Goodnight kiss', 'Good dog', 'Cocoa', 'Marshmallow', 'Hope']]
  ], end: 'They share the bed now, and he has the side by the wall. Every night he looks underneath before he dares to lie down.' },
  tove: { steps: [
    ['Room nine rings every night at three and wants something to drink. Room nine is empty. I will try anyway.', ['Glass of water', 'Warm milk', 'Cocoa']],
    ['He drank it up. Now he rings because he is scared. Somebody has told him that room nine is haunted.', ['Night light', 'Teddy bear', 'Door ajar', 'Goodnight kiss', 'Good dog', 'Bodyguard']],
    ['He is well. He was well before I came. He can go home now, but how does somebody like him get there?', ['Ghost train', 'Last train']]
  ], end: 'Room nine has not rung since. She goes in at three all the same, sits down, and drinks a whole cup while it is hot.' },
  sverre: { steps: [
    ['I have been counting since I came on. I have got as far as four hundred and eleven. I need the next one.', ['Sheep number 412']],
    ['It jumped, and then it stayed. They all have. I cannot see the wall for sheep. They want somewhere with grass.', ['Woods', 'Graveyard', 'Hill']],
    ['They have moved out. Now it is too quiet in there. I need something on the rug that breathes.', ['Snoring', 'Black dog', 'Black cat', 'Mouse', 'Good dog']]
  ], end: 'He shut both eyes for seventeen seconds on Sunday. He talks about it the way other people talk about the sea.' },
  mads: { steps: [
    ['There is a girl in a window on my way to work at two. She looks hungry, and my buns are not done until five.', ['Midnight snack', 'Warm milk', 'Cocoa', 'Marshmallow', 'First batch']],
    ['She liked it. But her break starts nine minutes after mine is over. Do you have an hour that nobody is using?', ['Snooze', 'Small hours', 'Missing hour', 'Witching hour', 'Darkest hour', 'Hour of the wolf']],
    ['I baked a ring into a bun and lost sight of the bun. I need somebody who can eat two hundred before six.', ['Giant', 'Ogre', 'Monster', 'Werewolf', 'Little brother']]
  ], end: 'She said yes. Whoever found the ring is best man, and has asked twice about the cake.' },
  ask: { steps: [
    ['I am moving out. Tonight. Nobody understands me here. I need somewhere else to live.', ['Tent', 'Cottage', 'Blanket fort', 'Old house', 'Cave']],
    ['I moved out four hours ago and they have not noticed. I can see them. I need something to make them look out.', ['Knock', 'Scream', 'Branch at the window', 'Face at the window', 'Howl', 'UFO']],
    ['Mother came out and lay down in the grass next to me. She says that we get a wish if one of them falls.', ['Falling star', 'Silent wish']]
  ], end: 'He has moved back in. He says it is for the time being. Some nights it is his mother who moves out.' },
  linnea: { steps: [
    ['There is a lamp in every window down there. I have discovered room nine four times. I need something darker than dark.', ['Pitch dark', 'Blackout', 'Eclipse', 'Darkest hour']],
    ['Better. I can see now that everything up there is moving away from us. I want to go after it and ask why.', ['Outer space', 'Real rocket', 'Satellite', 'UFO', 'Broomstick']],
    ['I did not catch up. But they say that we have one of our own, quite close, and that it is large. When is it on?', ['Morning', 'First light']]
  ], end: 'She has seen it now. It was bigger than she had expected, and much too close.' },
  rolf: { steps: [
    ['I stand in a hole and cannot leave, so people tell me secrets. I am full. I need somewhere deep to put them.', ['Hole in the floor', 'Cellar', 'Black hole', 'Grave', 'Cave']],
    ['I said it all down there, very low. Now the grass outside is whispering it. I need something that eats grass.', ['Sheep number 412']],
    ['It ate every word, but people had heard. They do not come any more. Is there somebody dead I could talk to?', ['Phantom', 'White lady', 'Seance', 'Zombie', 'Skeleton']]
  ], end: 'He listens from midnight to one. Most of them only want to know whether the stove is off.' },
  hjordis: { steps: [
    ['The other witches have cats. I sneeze. I need something else that can sit on my shoulder and disapprove.', ['Moth', 'Mouse', 'Spider', 'Blackbird', 'Raven']],
    ['It is very good at it. It disapproves of my bicycle. It says that none of the others come by bicycle.', ['Broomstick']],
    ['They are coming to me on Saturday, all nineteen. My husband thinks it is a choir. I need him to lie very still.', ['Spinning wheel', 'Sandman', 'Spell', 'Deep sleep']]
  ], end: 'He lay still until Monday with his eyes open. He says that he saw a goat, and has asked whether the choir needs a bass.' },
  selma: { steps: [
    ['New people live in my room. I walk through them every night. They put on a cardigan. I need to be clearer.', ['Footsteps', 'Whisper', 'Scream', 'Knock', 'Cold breath', 'Word in the dust']],
    ['They understood, and they were charming. I am invited to dinner on Friday. I have worn this since before the stairs were moved.', ['Veil', 'Clean sheets']],
    ['They have a little girl now. They ask if I could sit with her, since I am up anyway. What do I sit on?', ['Armchair', 'Empty chair', 'Rocking chair']]
  ], end: 'The girl lies quite still and listens. Guests ask who is singing in there. The family says it is the stove.' },
  jorunn: { steps: [
    ['I do my rounds with my eyes shut. It saves oil. By now I have a cottage in the woods. I want a pet out there.', ['Dust bunny', 'Moth', 'Black dog', 'Black cat', 'Mouse', 'Good dog']],
    ['When I open them I have leaves in my hair, and I lock the door and hide the key. Then I shut them. How do I get out?', ['Skeleton key', 'Door ajar', 'Hole in the floor', 'Loose floorboard']],
    ['We have never met, she and I. I would like to see her once with her eyes open. How do I do that?', ['Hall mirror', 'The other you', 'Old photograph']]
  ], end: 'They share the cottage now. She has it in the daytime. In the evening she leaves the lamp on for herself.' },
  einar: { steps: [
    ['I drive the last train. After me there is nothing, so I walk home. Fourteen kilometres. I would like a lift.', ['Ghost train', 'Broomstick', 'Giant']],
    ['The driver has to get home as well. He drives me, then I drive him. We want to lie down halfway, in a bed each.', ['Bunk bed', 'Tent', 'Cottage', 'Old house']],
    ['Halfway looks like a station now. If the relief ever stands there, they should see how late I am. It needs a clock.', ['Grandfather clock', 'Alarm clock', 'Twelve strokes']]
  ], end: 'It is called Halfway now, and there is a bench for the relief. He still walks home, but only seven kilometres.' }
},
QUIP: {
  ebba: { 'Alarm clock': 'Can it sleep in my bed? It does not have to sleep.', Monster: 'Mine is blue. And nicer.', Baby: 'We have one of those at home. It was not my idea.', 'Not tired': 'That is what I have been saying.', Sandman: 'Tell him I have moved.', 'Warm milk': 'That is a trick.', Nap: 'I stopped doing that when I was little.', 'Midnight snack': 'Is this what you do when we have gone to bed?', 'Goodnight kiss': 'One more. That one did not work.' },
  arvid: { Dark: 'I have that already. I have all of it.', 'Night watchman': 'A colleague. Could he come with me? Could he go first?', Footsteps: 'Those are mine. Please say that those are mine.', Shadow: 'It has been following me. I have written a report.', 'Coat on a chair': 'I arrested one of those in March.', Fridge: 'That is where I take my breaks.', 'Door ajar': 'The shop at the end of the quay stands like that all night. I check it from here.', Prowler: 'Ask him if he is dangerous. I will be behind you.', 'Good dog': 'He can have my badge.', Morning: 'I clap, every time. I am usually the only one.' },
  gunnhild: { 'Once upon a time': 'It was a Monday. I have never told the children.', Scream: 'A little more from the stomach.', 'Good book': 'Is anybody eaten in it?', Ogre: 'Elbows off the table. The children are looking.', Crone: 'I do that one with my teeth out.', 'Night light': 'Whose side are you on?', 'Wolf on the wall': 'Lovely ears. Who is holding it?', 'Goodnight kiss': 'Yes, yes. First the part with the axe.' },
  grom: { 'Under the bed': 'That is my address. Has there been any post?', Monster: 'Where?', Child: 'Does it bite?', 'Dust bunny': 'That is Bjarne. Where did you find him?', 'Cold feet': 'I only wanted to warm them.', Slippers: 'I have thirteen of those. They come in by themselves.', Torch: 'You do not have to look at me like that.', 'Night light': 'Could you turn it a little. More. More. Off.', 'Teddy bear': 'He falls down to me sometimes. We do not say much.', 'Wardrobe monster': 'He has a whole cupboard to himself. With coats in it.' },
  tove: { Scream: 'Room six. He is out of jam.', 'Night nurse': 'Are you here to relieve me? Say yes.', Baby: 'Ten past three. They always come at ten past three.', 'Full moon': 'Then I need three more beds and a net.', Zombie: 'That is Kjell. He took an extra shift. Sit down, Kjell.', Snooze: 'Nine minutes? What do people do with them?', Coffin: 'We always check twice.', 'Black dog': 'He is lying outside room twelve tonight. I gave him a biscuit.', 'Goodnight kiss': 'It is not in the budget. I do about twenty a night.', Nap: 'Where did you get that? Who else knows?' },
  sverre: { Pillow: 'I have tried both sides.', Insomnia: 'No, thank you. I have one at home.', 'Alarm clock': 'I am always up before it. It has stopped trying.', Snoring: 'Listen to him. Listen to how good he is.', 'Warm milk': 'I have had sixteen litres.', Worry: 'That one usually comes at ten to four.', 'Grandfather clock': 'It said tick on Tuesday. I am still waiting for the other one.', 'Deep sleep': 'Could I just hold it for a moment?', 'Good book': 'I read it to the end. It was about a man who slept.', 'Sleeping beauty': 'A hundred years. What did she take?' },
  mads: { 'First batch': 'Who got up before me?', Silence: 'Is something broken?', 'Dead silence': 'I whistle in the churchyard as well. Somebody down there knows the second part.', Baker: 'Good morning. Good evening. We say both, to be safe.', Midnight: 'Then I have two hours left. Good night.', Snooze: 'I tried it once. The whole street had breakfast for dinner.', Blackbird: 'It starts at four. I would call that a lie-in.', 'Crumbs in bed': 'Caraway. I do not use caraway. Who is he?' },
  ask: { Fairy: 'No.', 'Pitch dark': 'That is my room. How did you get into my room?', Howl: 'Finally somebody says it.', 'Fairy lights': 'Put those away. Somebody could see me.', 'Teddy bear': 'That is not mine. Where did you find him?', Mother: 'Did she see me? Was she angry? Is there dinner?', Gravestone: 'Nice lettering.', Diary: 'Give me that. How far did you get?', 'End of the world': 'Before or after Thursday? I am on duty.', Morning: 'It is all right. Do not tell anybody I said that.' },
  linnea: { 'Full moon': 'Could somebody move that?', 'Falling star': 'Four billion years on its way here, and then somebody wishes for a bicycle.', UFO: 'I have seen six of those. I do not write them down. It only leads to letters.', 'Big Bang': 'I missed it. I was cleaning the lens.', 'Black hole': 'I used to have an assistant. Do not stand there.', 'Ceiling stars': 'The Plough is upside down. Otherwise, good work.', 'Good dog': 'Is it going to look at me like that the whole time?', Morning: 'Who left that on?' },
  rolf: { Silence: 'Thank you.', Gravestone: 'I knew him. He never said much, but he waited until you had finished.', Gravedigger: 'Bend your knees. That is all I can teach you.', Zombie: 'We have talked about this, Arne.', Phantom: 'Are you not comfortable?', Bone: 'I will put it back before he notices.', 'Word in the dust': 'There is often one on the counter in the open shop. I always answer.', 'Hole in the floor': 'Good edges. Who is it for?' },
  hjordis: { Broomstick: 'There is nowhere to park it.', Spell: 'It is only Wednesday. I will look at it on Saturday.', 'Black cat': 'A beautiful animal. Take it away. Take it away.', Fairy: 'Do not wave your arms. Then they sting.' },
  selma: { Phantom: 'A little obvious, do you not think?', 'White lady': 'She has the stairs and I have the second floor. We nod.', 'Hall mirror': 'Could you tell me how I look? It has been some time.', 'Old photograph': 'Third from the left. I had just said something.', Stairs: 'Are people still using those?', Draught: 'I beg your pardon. That was me.', 'Night nurse': 'You are a little late, my dear.', Veil: 'He only went out to see to the horse. It was raining.', Poltergeist: 'Nobody was ever strict with him.', Keyhole: 'I always knock. One has to have some rules.' },
  jorunn: { Pillow: 'Thank you, I am wearing one.', Sleepwalker: 'We meet on the stairs every night. Neither of us has noticed.', 'Good dog': 'He was the judge in the last one. Very fair.', Slippers: 'I only need one. I have a boot.', Stairs: 'I usually fly down those.', Nightmare: 'I have been in that one. Bring a spoon for the floor.', 'Hall mirror': 'There is somebody in there with her eyes open. She looks nice.', Morning: 'Not now. I am in the middle of something.' },
  einar: { 'Last train': 'If I am standing here, who is driving that?', 'Ghost train': 'Always on time. I have complained about it.', Sleepwalker: 'He has a season ticket.', Broomstick: 'One of those overtook me once. I was doing ninety. She waved.', Echo: 'I blew the whistle in the long tunnel once. It is still in there.', Mist: 'On nights like that I drive by smell.', Satellite: 'Sixteen times round in a day, and not one passenger. I know how it feels.' }
},
RARE: {
  p: 'collector', from: 25, every: 22, pays: 90,
  any: ['Child', 'Little brother', 'Lost child', 'Sleeping beauty', 'Father', 'Mother', 'Grandfather', 'Night watchman', 'Night nurse', 'Astronomer', 'Baker', 'Gravedigger', 'Prowler', 'Sleepwalker', 'The other you', 'Crone', 'Monster', 'Wardrobe monster', 'Ogre', 'Giant', 'Werewolf', 'Zombie', 'Skeleton', 'Growl', 'Good dog', 'Black dog', 'Black cat', 'Mouse'],
  text: [
    'Good evening. I have come about the teeth. They do not have to be loose yet.',
    'I have been under every pillow in this street and I am one short. Have you got anything with teeth in it?',
    'I buy teeth. They may still be in somebody. I am very patient.',
    'I pay in cash, and I pay at night. Is there anybody in here with a nice wide smile?'
  ],
  yes: [
    'A whole row. Look at that. Somebody has been brushing.',
    'I only need the one. The others can stay in until I come back.',
    'Upper left. I have been looking for an upper left since the lights went out.',
    'There. That did not hurt. It never hurts. Ask anybody.'
  ],
  no: [
    'I have looked inside it. There is nothing in there to bite with.',
    'That has never chewed anything in its life.',
    'No. And you? Open wide. How strange. Not a single one.',
    'I asked for teeth, my dear. I always ask nicely the first time.'
  ],
  news: [
    'Sewed it into the lining of her coat. There is room for one more row.',
    'Held it up to the lamp, said a name, and left through the keyhole.',
    'Was seen on the roof across the street at four, polishing something very small.',
    'Left a coin under a pillow. In that house they are all grown up.'
  ],
  wait: 'She has brought a small step to stand on. From up there she can see into your mouth.'
},
HELLO: 'Dark, silence, a lamp and a bed. Tap two of them. Quietly, people are pretending to sleep.',
FIRSTTIP: 'There are four new things on the shelf. Nobody saw them come.',
road: 'He steers by ear. When the gulls go quiet, you are nearly there.',
CROSSING: 'The sun goes down, and then it goes down a little more. The houses on the shore have a lamp in every window. In the last one somebody lifts the curtain, looks at you, and puts his boots on.',
ARRIVE: 'There is a quay, a lamp in every window, and a church clock that says four minutes past two. The captain ties the rope in his socks, so as not to wake anybody. Somebody in every window says good evening.',
BACK: [
  'You have been away for days. Here it is four minutes past two.',
  'It is as dark as you left it. On the quay, just where your doorstep ends up, somebody has put a hot water bottle.',
  'The captain stops the engine a long way out and lets the shop drift in. A window opens. "It is only the shop," somebody says, and closes it.',
  'Somebody is sitting on the quay with a blanket round their shoulders. They say they were up anyway.',
  'The lamp on the quay is lit. The moon has come out to see who it is.'
],
WON: 'It comes in over the churchyard and down the street, one window at a time. People stand on their steps in their uniforms and say nothing. Then somebody puts the coffee on.'
},
{
  TAGNAME: { quiet: 'quiet things', safe: 'feeling safe', wake: 'staying awake' },

  // What people ask for at this hour
  WANTS: {
    scary: ['They yawned at the horrible part. I need something more horrible.', 'I have to cross the churchyard. I want it to be afraid of me.', 'The burglar has started to say hello. Frighten him.', 'Nobody is afraid of the dark any more. Help it along a little.', 'My cousin lies there with the lamp out, just to show us. Scare him a little.'],
    sleep: ['My foot has fallen asleep. I would like to know how it did it.', 'I have been let off for an hour. I want to be asleep before they change their minds.', 'I have tried the bed from both ends. I would like to get some sleep.', 'There are sixty-one cracks in my ceiling. Let me sleep before I check.', 'I have been in bed since Monday. I would also like to sleep.'],
    quiet: ['The baby has shut one eye. From now on, only quiet things.', 'My neighbours are dead, and they still complain about the noise.', 'He talks to himself all night, and he wants answers. Something quiet, please.', 'I can hear the fridge thinking. I would like something quieter.', 'My cuckoo clock has learned a second song. Something quiet, please.'],
    heal: ['I have a temperature, and the wallpaper has started to move.', 'I have stood at the same window since I was twenty. Something has to be done about my knees.', 'I fell out of the top bunk. Somebody has to make it better.', 'I have lain on it wrong, and now my neck only goes to the left.', 'I sat up all night with a sick hedgehog. Now we are both ill.'],
    light: ['I am on guard tonight. I would like to see what I am guarding.', 'The matches are on the far side of the room. So is the breathing.', 'I brushed my teeth in the dark. It was not toothpaste. I need light.', 'I have been digging since ten, and I cannot read whose grave it is.', 'It has been dark here for some time. I miss the sight of my feet.'],
    warm: ['We share a duvet. He has it. I am freezing.', 'The stove went out at two. I have burned both chairs. I am still cold.', 'A dead man shook my hand. It has been cold ever since.', 'I have my break on a gravestone. It is nice there, but it is cold.', 'I put one foot out in the night. I cannot get it warm again.'],
    safe: ['I am alone in the house. Somebody just flushed. Make me feel safe.', 'I looked under the bed, and somebody looked back. Keep me safe.', 'Mother is on duty until somebody comes. I said that was fine. I do not feel safe.', 'The duvet covers my head or my feet. I need something safer.', 'I would like to lie with my back to the door and feel safe.'],
    trouble: ['My neighbour says that he has slept. He says it every morning. Ruin it for him.', 'They said nine o\'clock and not a minute later. They will regret it.', 'My sister got the top bunk. I would like something to happen to it.', 'He told everybody how the story ends. I want him to have a bad night.', 'There is a dance in the churchyard. They forgot to ask me. Spoil it.'],
    wake: ['I am on the gate tonight, and I keep dreaming that I am on the gate.', 'My husband is on until six, and so am I. One of us has to stay awake.', 'The relief may come tonight. I will not be the one they find asleep.', 'Every time I shut my eyes somebody asks for my report. Keep me up.', 'Something comes at three. It always says I was asleep. Not tonight.', 'I am sitting with somebody tonight. I must not close my eyes.'],
    shelter: ['I went out in my pyjamas to look at the moon. The door fell shut.', 'I live under a bed. The new one has no legs. I need a roof.', 'My ghost says that it was there first. I need somewhere else to live.', 'It is raining on my pillow. I turned it over. It is raining on that side too.', 'There are owls in my bedroom. We have agreed that I am to move out.'],
    magic: ['I rubbed a lamp all evening. Now it is clean. I want the other thing.', 'I left a tooth under the pillow. It is still a tooth. Magic, please.', 'They say anything can happen at midnight. I sat up. It became one.', 'I have tried nine wardrobes. All of them had a back. Magic, please.', 'I wished for the relief, and opened my eyes, and it was Arvid. I need stronger magic.'],
    write: ['I need something to read aloud. She knows the other one by heart.', 'I finished my book, and it is still four minutes past two. Have you got another?', 'If I do not read something soon, I will start to think.', 'I have read the milk carton four times. Something to read, please.', 'I have read every gravestone we have. What else is there to read?'],
    pretty: ['We met in the dark. Now she wants to see where I live. Something nice.', 'The grave next to ours has roses now. I will not be beaten.', 'I work nights. I have seen nothing pretty since August.', 'A ghost has moved in, and she has taste. Something pretty, quickly.', 'I have looked at the same lid for as long as I have been dead. Something pretty, please.'],
    loud: ['I said boo. She said bless you. I need something louder.', 'Everybody here whispers. I would like to hear something properly.', 'He is only resting his eyes, he says, and the glasses ring. I would like to answer him.', 'Grandfather has sat quite still since Friday. I want something loud, to be sure.', 'There is something in the attic. I want to be the louder one.'],
    eat: ['My stomach growled, and the whole house went to look under the bed.', 'I shut my eyes and there were meatballs. Somebody shouted before I got to the first one.', 'I have brushed my teeth. I regret it. Is there any food?', 'I went down for a glass of water. We both know it was not water.', 'I have my lunch at three in the night. Everything is shut but you.'],
    pet: ['There is a dent at the end of my bed. I want something to lie in it.', 'I say good night, and nobody answers. I would like some company.', 'I leave the door ajar every night. So far nothing has moved in.', 'Everybody I know is on duty. I would like somebody to sit up with.', 'The cat went out when my mother was small. I think I can let something else in now.'],
    travel: ['I do the same round every night, and it ends in the kitchen. I want to get further.', 'Somebody ought to go and meet the relief. I could do it, if I had something to go in.', 'I have to be home before it gets light. It is a long way.', 'I shut my eyes and was nearly there. Then somebody asked if I was asleep. Get me there.', 'He is under my window with a guitar again. Get me out the back.']
  },

  // The second half of a picky request
  ALSO: {
    scary: 'And it should make somebody pull their feet up.', sleep: 'And I want to be asleep before page three.', quiet: 'And it must not wake the baby.', heal: 'And I want to feel better in the morning.', light: 'And it must shine all the way into the corner.', warm: 'And it should keep my feet warm until morning.',
    safe: 'And I want to feel safe enough to put out the lamp.', trouble: 'And it should ruin the night for somebody.', wake: 'And it has to keep me awake until four.', shelter: 'And there has to be room for me inside it.', magic: 'And it must be magic. I have promised a child.', write: 'And there must be something in it to read aloud.',
    pretty: 'And it should look nice by lamplight.', loud: 'And they have to hear it in the churchyard.', eat: 'And I want to eat it standing by the fridge.', pet: 'And it should be glad when I come home at six.', travel: 'And I want to wake up somewhere else.'
  },

  // What goes wrong after a sale: [what they need next, what they say, what the book says]
  AFTER: {
    hot: ['shelter', 'I rested my eyes beside the {x}. Now I can see the whole sky from my bed.', 'burned down a house, from the bedroom out'],
    scary: ['safe', '{X}. It worked on them, and then it worked on me. I want to feel safe.', 'worked on everybody, the buyer too'],
    sleep: ['wake', '{X}. I lay so still that they had begun to sort my clothes. Keep me awake.', 'put somebody out until the relatives came'],
    quiet: ['loud', '{X}. It is so quiet that I can hear them turn over in the churchyard. Make a noise.', 'let somebody hear the churchyard turn over'],
    heal: ['trouble', 'The {x} cured me, and that means I am on at ten. I need some trouble by half past nine.', 'cured somebody just before their shift'],
    light: ['pretty', '{X}. Now I can see what I say good night to. I would like something prettier.', 'showed somebody what they say good night to'],
    warm: ['pet', 'The cat has moved in with the {x}. I was never that warm. I need a new friend.', 'won a cat from somebody colder'],
    safe: ['scary', '{X}. Nobody here is afraid any more, and it is dull. Frighten us a little.', 'took the excitement out of bedtime'],
    trouble: ['shelter', '{X}. It went beyond all my hopes. Now I need somewhere to hide.', 'sent somebody into hiding'],
    wake: ['safe', '{X}. I was awake all night, and I saw who it is that comes. Keep me safe.', 'let somebody see who it is that comes'],
    shelter: ['light', 'I have moved into the {x}. Somebody else has, too. I need a light to see who.', 'turned out to have somebody in it'],
    magic: ['eat', '{X}. I was given one wish, and I said waffles. They are gone. I am still hungry.', 'wasted a wish on waffles'],
    write: ['travel', '{X}. Now I know why Aunt Inger went to sea. I would like to get away too.', 'explained about Aunt Inger'],
    pretty: ['sleep', 'I have sat up three nights running, only to look at the {x}. I really have to sleep.', 'kept somebody up for three nights, looking'],
    loud: ['eat', '{X}. It woke the dead. They are perfectly nice. They are also hungry.', 'woke the dead, who were perfectly nice'],
    eat: ['light', '{X}, I thought. It was dark, and I ate something else. I want to see what.', 'lost out to something else in the dark'],
    pet: ['light', 'The {x} is afraid of the dark. That makes two of us. A light, please.', 'turned out to be afraid of the dark'],
    travel: ['pretty', '{X}. I got home late and lay down in the wrong house. They deserve something pretty.', 'took somebody home to the wrong house']
  },
  AFTER2: {
    hot: ['write', 'The {x} set fire to my book with one page left. I need something to read.', 'burned a book with one page left'],
    scary: ['light', 'My shadow took one look at the {x} and ran. I need a light to get it back.', 'frightened a shadow away'],
    sleep: ['heal', 'The {x} worked. I slept all night, and dreamed that I lay awake. I feel quite ill.', 'gave somebody a whole night of lying awake'],
    quiet: ['safe', '{X}. It is quiet, all right. It is quiet right behind me. I want to feel safe.', 'stood very quietly behind somebody'],
    heal: ['travel', 'I had looked at one ceiling since Easter. Then came the {x}, and now I am up. Take me away.', 'got somebody out of bed and out of town'],
    light: ['quiet', '{X}. Every moth for miles is at my window, clapping. I would like some quiet.', 'got applause from every moth for miles'],
    warm: ['quiet', '{X}. Grandfather got warm at last, and now he sings. Quiet, please.', 'got a grandfather to sing'],
    safe: ['travel', 'I felt so safe with the {x} that I went for a walk in the woods. I have to get home.', 'made somebody brave enough to get lost'],
    trouble: ['sleep', 'The {x} was meant for next door. It got the wrong bedroom. I have not lain down since.', 'went to the wrong bedroom'],
    wake: ['sleep', 'Thanks to the {x} I have washed the curtains twice since midnight. Now I want to sleep.', 'had somebody washing curtains at four'],
    shelter: ['loud', 'I hear no dogs, no clocks and no people in the {x}. Something loud, please.', 'kept the whole world out'],
    magic: ['pet', '{X}. My brother is a toad until Friday. He wants somebody to play with.', 'turned a brother into a toad until Friday'],
    write: ['scary', '{X}. The children liked it. Next time they want to be properly frightened.', 'left the children wanting something worse'],
    pretty: ['trouble', '{X}. Next door has got a bigger one. I want something to go wrong with it.', 'made the neighbours get a bigger one'],
    loud: ['heal', '{X}. It stopped on Sunday, and I can still hear it. Look at my ears, please.', 'could be heard long after it had stopped'],
    eat: ['warm', '{X} at two in the night, barefoot on the kitchen floor. I am freezing.', 'gave somebody cold feet at two in the night'],
    pet: ['magic', 'The {x} stares at something I cannot see. I want to see it too. Magic, please.', 'stared at one corner all night'],
    travel: ['eat', '{X}. I was gone for one night. Here it was seven years, and dinner was over.', 'took one night, and seven years']
  },

  // Things that happen to the whole quay for a while. [what, which things fetch double]
  EVENTS: [
    ["Something red went past the clock","loud","Real rocket"], ["It is coming over again","wake","Satellite"], ["Everybody is on the line","safe","Network"],
    ['The moon is being washed', 'light'], ['One monster short tonight', 'scary'], ['No sheep this week', 'sleep'], ['New baby on every floor', 'quiet'], ['Frost on the pillow', 'warm'], ['Something on the stairs', 'safe'],
    ['Nothing to report', 'trouble'], ['Comet tonight at four', 'wake'], ['Locked out in pyjamas', 'shelter'], ['Full moon on a Friday', 'magic'], ['The pencil has gone missing', 'write'], ['Tidying up for the relief', 'pretty'],
    ['The rooster has a cold', 'loud'], ['Dinner was at four', 'eat'], ['The cats are out tonight', 'pet'], ['The last train has gone', 'travel'], ['Chickenpox in every bed', 'heal'], ["Two o'clock came twice", 'sleep']
  ],

  SAY: {
    along: { any: ['You need that yourself. You put it back under the counter.', 'There is only the one, and you carried it all the way here.'], Electricity: ['Not in here, thank you. Somebody has gone down to see to that. He would take it badly.'], 'Electricity+': 'It crackles once. Somebody across the street says that there is a man seeing to that.' },
    dead: ['It is only standing there. It has stood there since my grandfather.', 'Ours does nothing either. You get fond of it.', 'I will have one when it has something to do.', 'What does it do? No. I know. I walk past it every night.'],
    asleep: ['It is waiting for something. You know how that is, in this street.', 'The {x} has not been told what it is for.', 'You wait for the {x}. The {x} thinks that it is somebody else\'s turn.', 'Nothing. The {x} is on duty, it says, and it has not heard anything.'],
    miss: ['Both of them pretended to be asleep.', 'They lay back to back and said nothing.', 'You held your breath. So did they. Then you had to breathe.', 'Something moved. It was you.', 'One of them took the whole duvet.', 'A floorboard creaked in another room. In here, nothing.', 'You will think of what you should have tried at about four.', 'It nearly worked. Then somebody coughed.', 'They turned over.', 'One of them is afraid of the other one. They would not say which.', 'Not tonight, they said.', 'A dog barked, far away, about something else.', 'You turned your back on them for a minute. They have not moved. You think.', 'A light went on next door. It went off again.', 'A little dust got up, looked at it and lay down again.', 'Shh, said one of them. That was the whole conversation.'],
    no: ['{X}. No. I have counted mine, and they are all there.', 'I got out of bed for this. {X}.', '{X}? The moth in your lamp had a better idea.', '{X}. I have that under the bed. I was trying to get away from it.', 'I have whispered it three times now. I never whispered {x}.', 'You should lie down for a while. You just said {x}, out loud.', '{X}. My grandmother would have known better, and she is dead.', 'I stood in the dark for an hour before I dared to ask. {X}.', 'Turn up the lamp. That is {x}.', '{X}. I would rather go back to bed with the problem.', '{X} will be no help at all where I am going.', '{X}. We tried that. Tove had to come out in her slippers.'],
    ok: ['{X}. I lay there trying to think of what it was called.', 'Yes. Hand it over quietly. They are lying down.', 'Sold. Leave the lamp on until I am past the churchyard.', '{X}. I would never have thought of that in daylight.', 'I will put it under the pillow and see.', '{X}. If this is a dream, I have still paid.', 'That will see me through to six.', 'Here is the money. Nobody saw me come in.', 'Good. I will carry it in front of me on the stairs.', '{X}. At this hour I say yes to most things.', 'That is it. I can feel my shoulders coming down.', 'Good. Now I can go home and lie down next to it.'],
    first: ['{X}. I thought they had made that up to get us to sleep. Double.', 'I am awake, and that is {x}. Double.', 'Hold the lamp closer. It is {x}. Double.', '{X}. Grandmother always stopped just before that part. Double.', '{X}. I have to go and tell somebody. They are all up. Double.', '{X}? I have only lain there and wondered about that. Double.'],
    love: ['{X}! Shh. I have to be quiet. {X}!', '{X}. I will lie awake tonight and enjoy it.', 'I wished for {x} with my eyes closed. I did not think that worked.', 'Put it in my arms. No, do not say anything.', '{X}. You can have everything I keep under my pillow.', '{X}! I am going to say good night to it by name.'],
    hate: ['{X}. It stays outside the door. Half.', 'Half. I am walking home with my eyes closed.', '{X}. I had just managed to forget about that. Half.', 'It will do. I am turning it to face the wall. Half.', 'I have lain awake because of {x}. Half, and only because I must.', 'Half. I would have paid in full not to know about {x}.'],
    bye: ['Never mind. I will wait until it gets light. It usually does.', 'I shut my eyes standing here. That was the best part of the visit.', 'I must be home before the clock strikes three. I have never been late yet.', 'I would sleep on it, if I slept.', 'The shop down the quay is open. There is nobody in it, but it is open.', 'Good night. I mean that as a complaint.', 'I may only have lain there and thought that I needed it. I will go home and check.', 'I am going back to look at the ceiling. It never promised me anything.'],
    abroad: ['One of them comes from another harbour. It is still daytime in there.', 'The one from away asks when it gets light. Nobody has the heart to say.', 'It has never been up this late. It is sitting quite still with its eyes open.', 'One of them is from another harbour. It keeps asking why we whisper.', 'They have never met, and this is no hour to start.', 'The visitor has kept its coat on. It says it is only stopping for one night.', 'One of them is from away. It has brought its own pillow.']
  },

  // The lamp turned down
  ALONE: {
    itch: 'Its shadow is a bit wrong.',
    did: 'was something else in the dark',
    nudge: 'There is nothing left to mix. Something on the shelf has a shadow that does not fit, though. Try turning down the lamp.',
    rumour: 'He saw it once with the lamp turned down. He turned it up again.',
    what: 'With the lamp turned down, some things look like something else. Find one with the wrong shadow, and tap it.',
    what2: ['The lamp is down. One of the shadows is not keeping up. Tap it.', 'Let your eyes get used to it. Then tap whatever has the wrong shadow.', 'The flame shrinks, and the shelf goes quiet. One of those shadows belongs to something else.', 'Dark. Nobody move. Somebody just did. Which shadow was it?', 'They think that you cannot see them now. Tap the one whose shadow is wrong.', 'They are all keeping still, and so are their shadows, except one. Tap that one.'],
    up: ['The lamp comes up. They all look innocent.', 'Light. They are only things again.', 'Light again. Something was a little slow to sit down.', 'The flame has had enough of this and stands up straight.', 'The lamp is up. You count them. The second time you get the right number.'],
    poor: 'The lamp needs oil, and oil costs money. Until then you will have to see things as they are.',
    turn: ['The wheel on the lamp is out at the side. Down with it, and slowly.', 'You put your thumb on the wheel.', 'Down with it. They are looking at you.'],
    heard: 'They heard you. Now they are all standing still.',
    extra: 'That was not one of yours. It was warm. It had been standing very still, so as not to be in the way.',
    none: ['It looks the same in the dark, only darker.', 'Its shadow fits. You check it twice.', 'You wait for it to turn into something. It waits for you to go to bed.', 'You squint at it. It lets you.', 'You looked at it for so long that it looked away. Nothing else happened.', 'For a second you thought so. Then it was only {x} again.', 'You stare until your eyes water. It is still what it was.', 'You tell it that you know everything. It has no idea what you are talking about.', 'You turn round very quickly. It has not moved.', 'You see something with horns. That is only the coat hook behind it.', 'You touch it in the dark. It feels exactly the way it looks.', 'You say good evening to it, just in case. It is only {x}.', 'A child would have screamed here. You cough, and look at something else.', 'It sits there and is itself.'],
    again: ['You know what that one is now. It does not help.', 'It has shown you its other side. It only had the one.', 'That one has already been out. It is standing a little further down the shelf.', 'You have seen it in the dark. You still look at it a little differently.'],
    abroad: ['It is from another harbour. It brought its own shadow, and the shadow fits.', 'It comes from a place where they leave the light on. It has not learned this yet.', 'That one is here on a visit. Do not frighten it.', 'It shuts its eyes and waits for this to be over. It is not from here.']
  },

  // Small things that happen in the shop here
  ODD: [
    ['You drew a line in the dust to see if anybody came by. Somebody has drawn one next to it.'],
    ['A draught came in, went round the shop as if it was looking for somebody, and closed the door very gently behind it.', 'wind'],
    ['The light went for a moment. When it came back there was one customer fewer, and nobody had left.', 'flicker'],
    ['Somebody has tucked in the things on the bottom shelf.'],
    ['It has snowed. There are paw prints across the quay and up to your door. On the inside of the door they are bare feet.', 'snow'],
    ['The dust in the lamplight stood quite still. Then it remembered that it was dust.', 'glow'],
    ['You can hear somebody breathing in here. You hold your own breath to be sure. It stops too.'],
    ['There are nine pairs of slippers outside your door. They were not there at midnight. One pair is still warm.'],
    ['A sleepwalker came in, paid for nothing, said thank you and went out through the window.'],
    ['Fog from the churchyard came as far as your doorstep. It wiped its feet.', 'fog'],
    ['A star fell. Everybody on the quay closed their eyes and wished. One of them wished aloud, for some quiet.', 'comet'],
    ['There was a knock at the door. When you opened it, there was a smaller door behind it.'],
    ['Somebody out on the quay said good night. Everybody answered. Then they looked round to see who it was.', 'night'],
    ['The sky is hanging very low tonight. Two stars have caught in the awning.', 'glow'],
    ['There is a word in the dust on the top shelf. It says GOOD. You wait for the rest, but it seems to have got tired.'],
    ['Your shadow got up before you did.', 'flicker'],
    ['The northern lights came in over the roofs and stopped above the open shop, as if somebody had asked them to sit down.', 'aurora'],
    ['It is the same time as it was an hour ago.'],
    ['A customer sneezed. At the end of the quay something fell to the floor without a sound, and took a while to get up.']
  ]
},
{
  RIDDLES: {
    'Shift book': "Three people have had the pencil, one after the other, and all of them have written the same thing.",
    'Shift plan': "One half of it is worn through. Nobody has ever touched the other half.",
    'Uniform': "It was cut for one man, and four have stood in it since. The sleeves are still waiting.",
    'Lunch box': "Somebody got up early to pack it, and put a few words in with the cheese.",
    'Thermos': "It does one thing, and it has done it since his grandfather screwed the lid on.",
    'Ninth coffee': "The first eight did not help.",
    'Time clock': "It takes a bite of everybody who comes, and waits for the other half.",
    'Overtime': "You get it for not going home.",
    'Do not wake': "It hangs on the outside, and it is meant for whoever comes to tell you something.",
    'Blackout curtain': "It keeps the day out for people who work at night. It has not let anything else in either.",
    'Fuse': "It is as big as a thumb, and the whole street is waiting for somebody to come up with it.",
    'Fire alarm': "It was hung up in the hope that it would never have anything to say.",
    'The beep': "It says one word a minute. You have moved the wardrobe twice.",
    'Wall of lamps': "A grown man sits in front of it to see that nothing happens.",
    'Countdown': "It goes the wrong way, and everybody holds their breath for the end of it.",
    'Crossword': "It is black and white, and it has asked three generations the same thing.",
    'The ward': "Twelve made beds, and one bell.",
    'Trainee': "She is getting the whole street one day. For now she has one end of the lamp.",
    'Real rocket': "It stands in a hole, and people take a step back from it.",
    'Network': "Everybody in it is looked after by somebody who is looking after somebody else.",
    'Hold music': "Four bars, and they mean that somebody will be with you shortly.",
    "Giant's bowl": "It is as big as a house and has never had soup in it. It listens.",
    'Space suit': "You have to be helped into it, and after that nobody can scratch your nose.",
    'Boot print': "There is no wind up there to wipe it away, and nobody down here whom it fits.",
    'Star chart': "She has written down where all of them are, and one of them does not do as it is told.",
    'The dome': "It has a roof that opens, and a woman in a coat under it.",
    'Space junk': "It was two good things until they met.",
    'Silence': 'The whole street whispers, so as not to break it, and that is how it was broken.',
    'Bed': 'It has four legs, it is made every evening, and nobody in the street has had the time for it.',
    'Child': 'Everybody has been one, and hardly anybody could wait to stop.',
    'Woods': 'It came in a crate. The captain climbed in to find the bottom, and was gone for an hour. He had leaves in his hair.',
    'Sleep': 'You fall into it, and nobody in this street will admit to it. They were only resting their eyes.',
    'Once upon a time': 'Four words. It was a Monday, says Gunnhild, but she has never told the children.',
    'Bedtime story': 'It is read for the child, and it works on the father.',
    'Good book': 'You were only going to read one more chapter, and now the birds are singing.',
    'Under the bed': 'You look there every evening, upside down, and hope that nobody looks back.',
    'Night light': 'It has to be on all night, for somebody who is not afraid of anything, he says.',
    'Fairy lights': 'Red, green, yellow and blue. They hang behind the black curtain in Ask\'s room, and you did not hear it from me.',
    'Heartbeat': 'It has been knocking since before you were born, and you only hear it when you are afraid.',
    'Insomnia': 'You went to bed at ten, and you have said hello to every hour since.',
    'Fridge': 'It came from the city without its wire and has not noticed. Arvid takes his breaks in the light from it.',
    'Night watchman': 'He walks through the streets and tells everybody that they can sleep. They lie there and hear him say it.',
    'Bunk bed': 'Two people share it. One has the ceiling, and the other has the feet.',
    'Nightmare': 'You ran for your life the whole night, and you are still in bed.',
    'Scream': 'It comes out of one mouth, goes through three floors and turns on all the lights.',
    'Dust bunny': 'It lives under the bed, it gets bigger if you leave it alone, and Grom calls it Bjarne.',
    'Nap': 'It was going to be twenty minutes, and now it is dark outside.',
    'Worry': 'By day you forget where you put it. At three in the morning it finds you.',
    'Imaginary friend': 'Only the five-year-old can see him, and the rest of us have to hold the door.',
    'Tent': 'You put it up in the rain and take it down in the rain, and there is always one peg too few.',
    'Whisper': 'It was meant for one ear, and now the whole room is leaning over.',
    'Shadow': 'Everything on your shelf has one. Turn down the lamp, and one of them comes a little late.',
    'Gravestone': 'It has a name and two dates on it. The captain read it, turned it face down, and will not say whose.',
    'Held breath': 'You take it when you hear somebody on the stairs, and give it back when they have gone.',
    'Night shift': 'You kiss the children good night, put on your coat and go out to begin the day.',
    'Snoring': 'When somebody in the street has nodded off, the others come and stand under the window to hear it.',
    'Midnight snack': 'It is eaten cold, by the light from an open door, and in the morning nobody did it.',
    'Pillow': 'The cold side is the good one, and when you have found it, it is warm.',
    'Father': 'He is going to saw off the branch outside your window. He has said so every year.',
    'Ceiling stars': 'They have never been in the sky, and one of them is coming unstuck.',
    'Duvet': 'It is full of feathers, and nothing that lives under a bed can get through it. Grom has confirmed this.',
    'Moth': 'When a window in the street goes dark, it moves on to the next one. It has never asked who lives there.',
    'Mosquito': 'It sings until you turn on the light, and then it was never there.',
    'Shadow puppet': 'It is a rabbit, it has ten fingers, and it lives on the wall.',
    'Hoot': 'It is a question of one word, and it comes out of a tree.',
    'Blackout': 'It is over when somebody finds the matches. They are always in the next room.',
    'Pyjamas': 'You get dressed in them every evening to go nowhere at all.',
    'Teddy bear': 'He has one eye and no voice, and he has been told everything.',
    'Glass of water': 'It had to be fetched, it had to be cold, and nobody was thirsty.',
    'Diary': 'It is locked, and the key is in the first place your mother looked.',
    'Torch': 'When the lights go out you have to find it, and to find it you need it.',
    'Footsteps': 'You hear them on the stairs at four. Arvid has signed for them as his own, and he was sitting down at the time.',
    'Prowler': 'He hopes with all his heart that you sleep well, and that the silver is real.',
    'Moonlight': 'It came in through a closed window, lay down on the floor and was gone by morning.',
    'Mother': 'She does not hear the thunder. She hears you cough two floors down.',
    'Armchair': 'It has two arms and no hands. Mads sat down in it, only for a moment, and it took a tray of buns to get him up.',
    'Crumbs in bed': 'You ate most of it. This is the part you are lying on.',
    'Sandman': 'You have met him every night of your life, and you could not say what he looks like.',
    'Sleeping beauty': 'She overslept by a hundred years. So did the cook, and there was still no breakfast.',
    'Loose floorboard': 'It lies still all day and waits for somebody to come home late in their socks.',
    'Little brother': 'He got your old shoes, your old bicycle and half of your room.',
    'Wet bed': 'It happened in the night, nobody is angry, and now it is hanging out to dry.',
    'Graveyard': 'Rolf shuts the gate every evening and asks if they are lying comfortably. Nobody has complained yet.',
    'Family secret': 'Everybody at the table knows it, and somebody asks for the potatoes.',
    'Blanket fort': 'It has a roof, a guard and a password, and it has to be down before dinner.',
    'Door ajar': 'It has to stand exactly as far open as it did last night, or somebody calls.',
    'Pillow fight': 'There are feathers in the lamp, everybody is laughing, and soon somebody will not be.',
    'Goodnight kiss': 'It is delivered to the forehead, and it has to get there before the lamp goes out.',
    'Stairs': 'People go down them for a fuse or a piece of string, and say that they will not be long.',
    'Sleepwalker': 'He has been all round the garden, and he cannot think why his feet are wet.',
    "Will-o'-the-wisp": 'It offers to light you across the marsh, and nobody has come back to complain.',
    'Phantom': 'It always comes in through the wall. In its day there was a door there.',
    'Coat on a chair': 'At night it sits there and looks at you. In the morning you put it on and go to work.',
    'Echo': 'They shouted down into the cellar to ask if it was the fuse. The fuse, it said. They have let it get on with it.',
    'Alarm clock': 'You asked it to do it. It did it. You hit it.',
    'Baby': 'It cannot walk and it cannot talk, and it decides when the whole house gets up.',
    'Black cat': 'It only wanted to cross the road, and now you have to go home and start again.',
    'Coffin': 'The only bed in the street for somebody who is off duty. It comes with a lid.',
    'Mouse': 'It weighs as much as a letter. Arvid has reported it as a man in boots.',
    'Good dog': 'You ask him who he is, in a silly voice, every day, and he never tires of it.',
    'Cocoa': 'It is brown, it comes when you have been out too long, and you burn your tongue on it.',
    'Matchbox': 'There were forty in it, and there are three left. The whole street feels along the shelf for it in the dark.',
    'Werewolf': 'He is a quiet man, and once a month he asks you to lock the door from the outside.',
    'Cold feet': 'You have two of them, and in the winter you warm them on somebody else.',
    'Clean sheets': 'Because of them you go to bed an hour early, and lie quite still so that it will last.',
    'End of the world': 'It has been announced so often that nobody in the street gets up for it any more.',
    'Milky Way': 'Somebody spilled it across the whole sky, and went to look for a cloth.',
    'Draught': 'Nobody let it in, nobody can see it, and everybody says shut the door.',
    'Gravedigger': 'The further he gets with his work, the less you see of him.',
    'Empty chair': 'Nobody sits there any more, and nobody has moved it.',
    'Grandfather clock': 'He counted out loud in the hall for two hundred years. The house only noticed him when he stopped.',
    'Branch at the window': 'It has scratched at the glass all night, and in the morning it has leaves.',
    'Night nurse': "Soft shoes, a soft voice and a cold thermometer, and it is four o'clock.",
    'Keyhole': 'You have to go down on one knee to look through it, and afterwards you deny it.',
    'Mist': 'Something white swallowed the church and eleven cows, and gave them back at nine.',
    'Snooze': 'It lasts nine minutes. You have had five of them, and now you are late.',
    'Howl': 'It is long and sad, it is sung with the nose in the air, and all the dogs join in.',
    'Rocking chair': 'Nobody is in it, nobody has touched it, and it is still going back and forth.',
    'Black hole': 'Linnea had an assistant who leaned over to look. It has his lamp, his chair and the other slipper.',
    'Poltergeist': 'You have never seen him, and there is not a whole plate left in the house.',
    'Slippers': 'A pair of them waits by the bed, to go with you to the fridge and no further.',
    'Falling star': 'It was on its way for a million years, and you blinked.',
    'Full moon': 'It takes two weeks to get it ready, and the next night somebody has begun to eat it.',
    'Attic': 'You carry things up there to decide about them later.',
    'Big Bang': 'Nobody was there to hear it, and everything you own was in it.',
    'Satellite': 'You made a wish on it, and an hour and a half later it came round again.',
    'Magic lamp': 'Do not polish it unless you have three things ready to ask for.',
    'Bonfire': 'You stare into it for hours. Your face is roasting, and your back is freezing.',
    'Old doll': 'She has sat on that shelf for eighty years, and you never turn your back on her.',
    'UFO': 'It hung over the field for a minute, looked at the cows and went home.',
    'Seance': "They hold hands in the dark and ask the dead, and an uncle's knee answers.",
    'Extra step': 'Your foot was quite sure of it. The stairs had never heard of it.',
    'Cradle': 'It rolls all evening like a small boat, and the passenger shouts if it stops.',
    'Zombie': 'He was buried on Monday, and on Thursday he was back at work.',
    'Bone': 'The dog buried it, and somebody else had buried it before him.',
    'Cobweb': 'It is the finest lace in the house, and you found it with your face.',
    'Spinning wheel': 'Every one of them in the kingdom was burned, except the one in the tower.',
    'Midnight': 'One day goes off duty there, and the next one comes on. Nobody else in the street has managed it.',
    'Man in the moon': 'He has seen the whole world go to bed, and he lives alone.',
    'Crone': 'She lives in a cake in the woods, and she thinks that children are too thin.',
    'Skeleton': 'Everybody who comes in here has one inside, and it is smiling. It is only you and I who do without.',
    'Spider': 'It has hung up its washing in the corner, and it has eight socks to hang.',
    'Old photograph': 'They put on their best clothes, stood very still, and have not sat down since.',
    'Marshmallow': 'It is ready one second before it falls into the fire.',
    'Twelve strokes': 'It is the longest thing a clock can say, and the one on the church has been working up to it for years.',
    'Veil': 'It is lifted once, by a nervous man.',
    'Darkest hour': 'It is said to come just before it gets better, by people who go to bed at ten.',
    'Broomstick': 'It was made for the floor, and it has been twice round the church tower.',
    'Last train': 'It goes out every morning at twenty to six to fetch somebody, and it has always come home alone.',
    'Baker': 'He gets up in the middle of the night so that you can have breakfast.',
    'Blackbird': 'Black coat, yellow beak, and it cannot wait until five.',
    'Raven': 'It is dressed for every funeral, and it always stays to see if there is any food.',
    'Morning star': 'All the others up there have gone home. This one wants to see how it ends.',
    'Hope': 'It is so small that you hold your hand round it. In the shift book it is spelled: relief due at six.',
    'First batch': 'You can smell it all down the street, and it is not for sale until seven.',
    'Dawn chorus': 'Forty singers and forty tunes, and they begin at four whether you like it or not.',
    'Morning': 'You lie awake all night and wait for it. When it comes you have a few things to say to it.'
  },

  PAIR: {
    'Shift book+Morning': "Six o'clock, somebody has written. Nobody came. It is the same handwriting as yesterday.",
    'Shift book+Diary': "Dear diary. Nothing to report.",
    'Shift plan+Empty chair': "That is the day shift. It has never once called in sick.",
    'Shift plan+Morning': "It says that somebody has this one. You cannot read who.",
    'Crossword+Night watchman': "He has tried his own name. It is one short.",
    'Crossword+Night shift': "They have got the first letter. It is an N or an S. The paper has been folded there.",
    'Crossword+Crossword': "It is the same clue. It is six letters in this one too.",
    'Trainee+Uniform': "She stands in it like the pole in a tent.",
    'Trainee+Lantern': "Off the floor, with both hands. One. Two. And down again.",
    'Lunch box+Lunch box': "There is a note in both of them. It is the same morning.",
    'Thermos+Grandfather': "Mind, he says. It is hot.",
    'Ninth coffee+Bed': "They look at each other across the room.",
    'Time clock+Time clock': "They have bitten each other.",
    'Overtime+Overtime': "It is double after midnight. It has been after midnight for a very long time.",
    'Do not wake+Knock': "Somebody did knock. He read the sign and went away again.",
    'Do not wake+Do not wake': "One on each side of the door. Now nobody dares to go out, either.",
    'Blackout curtain+Morning': "There is a thin line of it along the floor. Somebody has put a towel there.",
    'Fuse+Fuse': "Somebody has gone down to look at the second one as well.",
    'Fire alarm+Fire alarm': "Each of them is waiting for the other one to go first.",
    'The beep+Silence': "Fifty-nine seconds.",
    'The beep+The beep': "Twice a minute. They have the floor up in two houses now.",
    'Wall of lamps+Wall of lamps': "Eight hundred. He has asked for another pencil.",
    'Countdown+Countdown': "Both of them got to one, and then they looked at each other.",
    'Gravedigger+Real rocket': "He has never dug one where they go up.",
    'Real rocket+Child': "Can I, it says. Everybody else had taken a step back.",
    'Network+Network': S => S.works.sundry ? 'There is only the one. He counted it twice.' : 'There is only the one. They went and looked, in case.',
    'Network+Empty chair': "It says that the chair is taken.",
    'Hold music+Hold music': "They began four bars apart. It is very nearly a song.",
    'Hold music+Baby': "It went quiet at once. It is number three as well.",
    "Giant's bowl+Giant": "He has never seen it before. He eats out of the church.",
    'Boot print+Slippers': "You hold them against it. They would both fit in the heel.",
    'Space junk+Little brother': "It was like that when he came.",
    'Dark+Deep sleep': 'You have turned off the light for somebody who was not using it.',
    'Dark+Pitch dark': 'You put in a little more. You cannot see any difference.',
    'Dark+Eyes in the dark': 'You count them. You get to nine eyes, and start again.',
    'Dark+Just one more': 'One more, says a voice from the corner. You had counted them. They are all in bed.',
    'Dark+Night watchman': 'He goes round it.',
    'Dark+Big secret': 'Somebody told you this one with the lamp out. You do not know who.',
    'Dark+Scream': 'Now everybody is looking for the lamp, and for each other.',
    'Dark+Not tired': 'He can see perfectly well, he says. Then there is a bang.',
    'Dark+Dust bunny': 'You stepped on it. It was soft. You are not going back to check.',
    'Dark+Nap': 'You lay down at three in the afternoon. You do not know what year it is.',
    'Dark+Worry': 'Turn on the lamp and it is small again. You would have to get up to do that.',
    'Dark+Imaginary friend': 'Are you there, you ask. Where else, he says.',
    'Dark+Held breath': 'You are standing quite still, and so is the other one.',
    'Dark+Ghost story': 'She shuts the book. She knows the rest by heart.',
    'Dark+Cottage': 'The light in there has gone out. Somebody clears his throat, quite close to you.',
    'Dark+Growl': 'You tell it that you live here. It says that it does, too.',
    'Dark+Snoring': 'You cannot see who it is. You know who it is.',
    'Dark+Midnight snack': 'You find the bread, the butter and the knife. Then something finds the bread.',
    'Dark+Sheep number 412': 'You can hear it land.',
    'Dark+Father': 'There is nothing to be afraid of, he says, and walks into the door.',
    'Dark+Mother': 'She finds you straight away. She does not need the lamp.',
    'Dark+Ceiling stars': 'There they are. They had been waiting for you to do that.',
    'Dark+Duvet': 'It is just as dark under it. It is a better kind.',
    'Dark+Warm milk': 'You find the mug with your thumb.',
    'Dark+Shadow puppet': 'It is the best rabbit you have ever made. Nobody will ever see it.',
    'Dark+Hoot': 'It wants to know who. You were just going to ask the same.',
    'Dark+Lost child': 'You hold out your hand, and somebody takes it. It is quite a large hand.',
    'Dark+Pyjamas': 'On back to front. Nobody will know before breakfast.',
    'Dark+Glass of water': 'You have knocked it over. You lie and listen to where it is going.',
    'Dark+Fairy': 'She turns herself up a little and gives you a look.',
    'Dark+Goodnight kiss': 'It landed on your ear. It counts.',
    'Dark+Sandman': 'He cannot see what he is throwing at. The wardrobe is asleep.',
    'Dark+Phantom': 'She glows a little. She says that it runs in the family.',
    'Dark+Morning': 'It has moved in under the bed until tonight.',

    'Silence+Once upon a time': 'They have stopped jumping and are looking at you. Now you have to know one.',
    'Silence+Bedtime story': 'Do the voices, somebody says.',
    'Silence+Good book': 'You turn the page with a wet finger. Nobody must know how late it is.',
    'Silence+Under the bed': 'Whoever is down there has stopped chewing.',
    'Silence+Deep sleep': 'Is he breathing? You bend down. He is breathing.',
    'Silence+Fear of the dark': 'It was better when the tap was dripping.',
    'Silence+Pitch dark': 'You clap your hands once, to be sure that you are still there.',
    'Silence+Eyes in the dark': 'They blink. You can hear it.',
    'Silence+Heartbeat': 'You turn over on the other side. It has come along.',
    'Silence+Just one more': 'It worked. You have got as far as the door. Then there is a small voice.',
    'Silence+Night watchman': 'His shoes creak. He is the only thing to be heard for nine streets.',
    'Silence+Dead silence': 'Side by side you can hear the difference.',
    'Silence+Not tired': 'It has gone quiet up there. So he has found the scissors.',
    'Silence+Dust bunny': 'They have lived together for years.',
    'Silence+Nap': 'Everybody went past on tiptoe. He opened one eye and asked what was going on.',
    'Silence+Rustle': 'Whatever it is, it is standing on one leg until you go on.',
    'Silence+Worry': 'It has the whole room to itself now.',
    'Silence+Tent': 'There is something outside, and it can hear how quiet you are.',
    'Silence+Whisper': 'Now everybody is whispering, and nobody knows why.',
    'Silence+Lantern': 'It squeaks when he walks. Now he has stopped, and it is still squeaking.',
    'Silence+Night shift': "Eleven o'clock, nothing. Twelve o'clock, nothing. It all has to be written down.",
    'Silence+Cottage': 'No smoke, no dog and no answer. The porridge is warm.',
    'Silence+Growl': 'You liked it better when you could hear where it was.',
    'Silence+Snoring': 'There is a gap. You lie and wait for the next one.',
    'Silence+Midnight snack': 'It was crispbread. Everybody in the house has sat up.',
    'Silence+Sheep number 412': 'It lands on its toes. Somebody has had a word with it.',
    'Silence+Father': 'He folds up the crossword. That is as angry as he gets.',
    'Silence+Mother': 'She has just sat down. Nobody dares to say that they are hungry.',
    'Silence+Moth': 'You can hear its feet on the lampshade. It has six, and it uses all of them.',
    'Silence+Mosquito': 'It has stopped. So it has landed. On whom?',
    'Silence+Shadow puppet': 'A dog, barking. You have to imagine the barking.',
    'Silence+Lost child': 'It has stopped calling. It wants to see if they miss it.',
    'Silence+Blackout': 'You can hear the whole street feeling along its shelves for the matches.',
    'Silence+Teddy bear': 'He is good at this.',
    'Silence+Glass of water': 'You put it down as quietly as you can. Now everybody is awake.',

    'Lamplight+Bedtime story': 'There is a drawing of the wolf. You put your thumb over it and read on.',
    'Lamplight+Good book': 'One more chapter. The lamp has heard that before.',
    'Lamplight+Deep sleep': 'You hold the lamp over him. He smiles at somebody who is not you.',
    'Lamplight+Fairy lights': 'They are for people who already have a lamp.',
    'Lamplight+Heartbeat': 'It slows down. You both look at the lamp.',
    'Lamplight+Fridge': 'Two lights on, and it is still only mustard.',
    'Lamplight+Just one more': 'The light goes off. The light goes on. Page one.',
    'Lamplight+Bunk bed': 'The lamp is on the top bunk. The quarrel is about the lamp.',
    'Lamplight+Dead silence': 'You can see now that there is nobody there. It has not helped.',
    'Lamplight+Big secret': 'You hold it over the flame. It burns blue, so it was a good one.',
    'Lamplight+Scream': 'Everybody is standing in the doorway, blinking. Nobody will say who it was.',
    'Lamplight+Not tired': 'Look, he says, it is light. So it is morning.',
    'Lamplight+Dust bunny': 'You hold the lamp closer. It has friends.',
    'Lamplight+Nap': 'You take off his glasses and put the book away. I was reading that, he says.',
    'Lamplight+Imaginary friend': 'You hold the lamp over his chair. There is a dent in the cushion.',
    'Lamplight+Whisper': 'They see that you can see them, and start talking about the weather.',
    'Lamplight+Lantern': 'Now he has two shadows, and they do not agree on the way.',
    'Lamplight+Ghost story': 'It is not the same with the light on. Everybody is relieved, and nobody says so.',
    'Lamplight+Growl': 'It was the pipes, you tell everybody. The pipes say nothing.',
    'Lamplight+Snoring': 'It shines straight in his face. He turns over and goes on in another key.',
    'Lamplight+Midnight snack': 'You should not have turned that on. Now you know how old it is.',
    'Lamplight+Sheep number 412': 'It is standing on the bedroom rug. You both feel a little silly.',
    'Lamplight+Father': 'He turns it off behind you. You were not finished.',
    'Lamplight+Ceiling stars': 'They drink it up. You will get it back when the lamp is out.',
    'Lamplight+Duvet': 'You are reading under there. Everybody on the stairs can see you glow.',
    'Lamplight+Moth': 'It has been on its way here all its life. Now it does not know what to say.',
    'Lamplight+Warm milk': 'You can see now that it was not the clean mug.',
    'Lamplight+Shadow puppet': 'The closer the lamp, the bigger the rabbit. That is big enough.',
    'Lamplight+Lost child': 'It is standing quite still, just where the light stops.',
    'Lamplight+Pyjamas': 'They turn out to be hers. You keep them on. They are better than yours.',
    'Lamplight+Teddy bear': 'There is an enormous bear on the wall. The small one says nothing.',

    'Bed+Night light': 'That is better. And the door open. And the other door shut.',
    'Bed+Just one more': 'You lay down next to him for the last page. Now neither of you can get up without the other one noticing.',
    'Bed+Night watchman': 'He has walked round it twice and reported that it is empty.',
    'Bed+Bunk bed': 'Three storeys. The one at the top has a nosebleed.',
    'Bed+Rustle': 'The mattress is full of straw. One of the straws has feet.',
    'Bed+Imaginary friend': 'You have to lie right out on the edge. He needs the room.',
    'Bed+Whisper': 'Are you asleep? Yes. Are you?',
    'Bed+Lantern': "A naked flame and a straw mattress. You carry it out again at arm's length.",
    'Bed+Held breath': 'If you lie quite flat, there is nobody in the bed.',
    'Bed+Ghost story': 'Somebody has asked to lie in the middle.',
    'Bed+Cottage': 'Somebody has been lying in it. It is still warm, and it is just right.',
    'Bed+Growl': 'It came from underneath. You agree to look into it when it gets light.',
    'Bed+Sheep number 412': 'It has lain down. It says that it is your turn to jump.',
    'Bed+Ceiling stars': 'You lie there and look for the Plough. You find a giraffe.',
    'Bed+Warm milk': 'Sit up when you drink. Sit up. There.',
    'Bed+Shadow puppet': 'You have to lie down now, says the crocodile.',
    'Bed+Lost child': 'It is the wrong bed. It gets in anyway, with its shoes on.',
    'Bed+Blackout': 'You have sat down on it. Nobody can see you. You can hear the whole street do the same.',
    'Bed+Pyjamas': 'They were lying on the pillow, folded. You did not fold them.',
    'Bed+Black cat': 'It weighs four kilos, and it takes up the whole bed.',
    'Bed+Giant': 'He has put his big toe in it. The rest of him is in the next valley.',
    'Bed+Midnight': 'Now it is tomorrow, and you have not even slept yet.',
    'Bed+Morning': 'It is here, says the bed. It will still be here in nine minutes.',

    'Child+Deep sleep': 'Carried up two floors with one shoe on. Never noticed a thing.',
    'Child+Fairy lights': 'It has put one of them in its mouth. Both its cheeks are lit up.',
    'Child+Eyes in the dark': 'They stare at each other. One of them is about to say boo.',
    'Child+Heartbeat': 'It puts an ear to your chest. It listens for a long time, and frowns.',
    'Child+Dead silence': 'Run.',
    'Child+Dust bunny': 'It has a name now, and a box with holes in the lid.',
    'Child+Rustle': 'No sweets, it says. It is hard to hear, with all that in its mouth.',
    'Child+Imaginary friend': 'They have quarrelled. The chair has to say sorry first.',
    'Child+Lantern': 'It wants to swing it. Of course it does. Give that here.',
    'Child+Gravestone': 'Does he know that he is dead, the child asks.',
    'Child+Held breath': 'It has gone quite blue, and it still wants the biscuit.',
    'Child+Cottage': 'It has bitten a piece off the window sill.',
    'Child+Growl': 'It growls back.',
    'Child+Snoring': 'It is lying in the middle. The two of you have moved to the sofa.',
    'Child+Midnight snack': 'There is jam on the door handle, on the banister and on the wall going up.',
    'Child+Sheep number 412': 'Does it get tired, the child asks. You had not thought of the sheep.',
    'Child+Ceiling stars': 'What is that one called? You think for a moment. Gerd, you say.',
    'Child+Moth': 'Is it a butterfly? Yes, you say. It is a tired one.',
    'Child+Mosquito': 'Eleven bites. You are told about them one at a time.',
    'Child+Shadow puppet': 'Do the rabbit. Do it again. Now do the relief.',
    'Child+Hoot': 'Me, it shouts back.',
    'Child+Lost child': 'Where do you live, says the one. At home, says the other.',
    'Child+Family secret': 'It asked at dinner. Everybody has stopped chewing.',
    'Child+Black cat': 'It is wearing a bonnet. It looks at you until you look away.',
    'Child+Werewolf': 'Can I ride on him, it asks. He has never been asked that before.',
    'Child+Wardrobe': 'Somebody in there is giggling. You look everywhere else first.',
    'Child+Old photograph': 'Was the whole world grey then, it asks.',

    'Woods+Woods': 'Now there is no edge.',
    'Woods+Good book': 'It said what to do if you meet a bear. You cannot find the page.',
    'Woods+Under the bed': 'There are fir needles on the bedroom floor. They lead in under it.',
    'Woods+Deep sleep': 'He has moss on one side now. You can use him to find north.',
    'Woods+Night light': 'Everything with wings has come to have a look.',
    'Woods+Heartbeat': 'Somebody in there has stopped, to hear better.',
    'Woods+Fridge': 'There is one in there, between two fir trees. The light is on.',
    'Woods+Just one more': 'Just to the next bend. And the next. It has got dark.',
    'Woods+Night watchman': 'All is well, he says from the edge, and walks back quite fast.',
    'Woods+Nightmare': 'You run. The trees run too.',
    'Woods+Creak': 'That one is going to fall. All the trees round it have leaned the other way.',
    'Woods+Dead silence': 'The birds stopped first.',
    'Woods+Big secret': 'You buried it by the third tree from the left. Now you have come from the right.',
    'Woods+Scream': 'That was a fox. It is always a fox. You walk a little faster.',
    'Woods+Not tired': 'He can walk the whole way by himself, he says, from up on your shoulders.',
    'Woods+Dust bunny': 'It has been introduced to a hare. Neither of them knew what to say.',
    'Woods+Nap': 'He sat down against a tree for a minute. He has a beard now.',
    'Woods+Rustle': 'You throw a pine cone in there. Something throws it back.',
    'Woods+Worry': 'Did you turn off the stove? It is four hours back.',
    'Woods+Gravestone': 'There is only one out here. Somebody has put fresh flowers on it.',
    'Woods+Ghost story': 'Stop that, Per, somebody says. Per went to fetch wood an hour ago.',
    'Woods+Cottage': 'You have walked straight ahead all night, and here is the cottage again.',
    'Woods+Snoring': 'There is a bear in there. At least you know what it is doing.',
    'Woods+Midnight snack': 'You left it on a stump. It is gone, and somebody has folded the paper.',
    'Woods+Sheep number 412': 'It went in there on Thursday. Four hundred and eleven are waiting for news.',
    'Woods+Father': 'Put the map away, he says. He has been here before. That was at noon.',
    'Woods+Mother': 'She stands at the edge and calls you by all three of your names.',
    'Woods+Mosquito': 'There are nine million of them, and they are all so glad you came.',
    'Woods+Shadow puppet': 'Every branch is a hand. None of them can do a rabbit.',
    'Woods+Lost child': 'It is still lost. It has found the blueberries, so it is in no hurry.',
    'Woods+Blackout': 'The woods have not noticed. Nobody ever lit anything in there.',
    'Woods+Teddy bear': 'He met a cousin in there. A big one.',

    'Sleep+Bedtime story': 'You read to the end all the same. You want to know how it goes.',
    'Sleep+Under the bed': 'It was meant to be frightening you. It is lying down there, counting the slats.',
    'Sleep+Deep sleep': 'He has gone down another floor.',
    'Sleep+Eyes in the dark': 'They close, one pair at a time.',
    'Sleep+Heartbeat': 'Slower. Slower. There.',
    'Sleep+Bunk bed': 'The one below has his eyes shut. The one above is hanging over the edge to check.',
    'Sleep+Nightmare': 'It was so nice in there to begin with. Then your teachers came.',
    'Sleep+Dead silence': 'You get up from one of them.',
    'Sleep+Rustle': 'Something is building a nest beside your ear. It is using the pillow.',
    'Sleep+Imaginary friend': 'He is waiting for you to drop off. Then he has work to do.',
    'Sleep+Whisper': 'Go to sleep, somebody whispers. You wonder who.',
    'Sleep+Lantern': 'He holds it up to your face to see if you are asleep. Very nearly.',
    'Sleep+Growl': 'Your stomach has not gone to bed.',
    'Sleep+Snoring': 'He took all of it. There is none left for you.',
    'Sleep+Midnight snack': 'You open your eyes, and there is a piece of bread in your hand. It is buttered.',
    'Sleep+Sheep number 412': 'It jumped, and nobody was counting.',
    'Sleep+Moth': 'It has sat down on his forehead. It thinks that he is a wall.',
    'Sleep+Warm milk': 'He says that it has never worked, and holds out the cup for more.',
    'Sleep+Lost child': 'Carry it home. In the morning it will say that it found the way itself.',
    'Sleep+Pyjamas': 'One arm in and one sock off. That was as far as you got.',
    'Sleep+Teddy bear': 'Somebody has to stay awake. They have agreed on who.',

    'Once upon a time+Bedtime story': 'Not that one, they say. The other one. You only have the one.',
    'Once upon a time+Good book': 'This one begins on a Tuesday, with a man who has lost his job.',
    'Once upon a time+Under the bed': 'There was once somebody who lived under a bed. Go on, says a voice.',
    'Once upon a time+Fear of the dark': 'The boy in it is afraid of nothing. Everybody in the room asks how.',
    'Once upon a time+Pitch dark': 'You tell it without the book. The witch has moved closer since last time.',
    'Once upon a time+Eyes in the dark': 'What big eyes you have, you read. You wish that you had not.',
    'Once upon a time+Fridge': 'There was once a cheese. It does not end well.',
    'Once upon a time+Just one more': 'You begin again from the beginning. Nobody has noticed.',
    'Once upon a time+Bunk bed': 'There were once two brothers, one clever and one stupid. The top bunk is laughing.',
    'Once upon a time+Nightmare': 'It began so well.',
    'Once upon a time+Creak': 'The door opened slowly, you read. You had not meant for it to join in.',
    'Once upon a time+Dead silence': 'You look up. None of them has blinked since the castle.',
    'Once upon a time+Big secret': 'The king has the ears of a horse. Now you know it, too.',
    'Once upon a time+Nap': 'There was once a king who had. There was once a king. There was.',
    'Once upon a time+Worry': 'What happened to the horse? They never say what happened to the horse.',
    'Once upon a time+Imaginary friend': 'He is in it. He would like a bigger part.',
    'Once upon a time+Shadow': 'The shadow went out into the world without him. It came home rich.',
    'Once upon a time+Gravestone': 'Born. Baked. Died. You had hoped for a dragon.',
    'Once upon a time+Held breath': 'They have heard it ninety times. They still know what is behind that door.',
    'Once upon a time+Cottage': 'A cottage, two children and an oven. You can see where this is going.',
    'Once upon a time+Snoring': 'He got as far as the dragon. That is either him or the dragon.',
    'Once upon a time+Midnight snack': 'In the story the pancake gets away. This one did not.',
    'Once upon a time+Mosquito': 'There was once a mosquito. The end.',
    'Once upon a time+Lost child': 'The breadcrumbs did not work that time, either.',
    'Once upon a time+Pyjamas': 'The emperor is wearing them. That is more than last time.',
    'Once upon a time+Teddy bear': 'There were three of them. He says that he was the small one.',
    'Once upon a time+Glass of water': 'They lived happily until somebody was thirsty.',

    'Bedtime story+Good book': 'You read them the one, and read the other one yourself, behind it.',
    'Bedtime story+Under the bed': 'Somebody down there laughs in the right places.',
    'Bedtime story+Pitch dark': 'You are holding the book upside down. You go on.',
    'Bedtime story+Eyes in the dark': 'You hold the book up, so that they can see the pictures, too.',
    'Bedtime story+Just one more': 'That one was so short that it does not count, they say.',
    'Bedtime story+Night watchman': 'He has gone past this window four times now. He wants to know about the bear.',
    'Bedtime story+Bunk bed': 'Hold it higher, says the top one. Lower, says the bottom one.',
    'Bedtime story+Big secret': 'You know how it ends. You have promised to look surprised.',
    'Bedtime story+Scream': 'You turned over two pages at once, and there she was.',
    'Bedtime story+Tent': 'The wind turns the pages, and always too soon.',
    'Bedtime story+Whisper': 'You have to whisper all of it, the giant, too.',
    'Bedtime story+Shadow': 'The one on the wall is reading along. It has turned the page before you.',
    'Bedtime story+Gravestone': 'You sit on the grass and read him the last chapter. He never got that far.',
    'Bedtime story+Growl': 'Do the bear again, they say. You had not done the bear.',
    'Bedtime story+Midnight snack': 'There is butter on page nine.',
    'Bedtime story+Sheep number 412': 'It has sat down to listen. The ones behind it are piling up.',
    'Bedtime story+Duvet': 'Three heads, six feet and one elbow. You turn the page with your chin.',
    'Bedtime story+Mosquito': 'It is on page seven now. It looks like part of the picture.',
    'Bedtime story+Lost child': 'It asks for the one about a house with the lights on.',
    'Bedtime story+Blackout': 'You tell the rest from memory. The wolf gets off more lightly this time.',
    'Bedtime story+Pyjamas': 'Teeth, pyjamas, book. There is a law.',
    'Bedtime story+Teddy bear': 'He has heard it nine hundred times. His face gives nothing away.',
    'Bedtime story+Fairy': 'The fairy has some corrections. She was there, and the frog was smaller.',

    'Good book+Under the bed': 'It slid down there in the night. You buy a new one.',
    'Good book+Fear of the dark': 'You have put it face down, with something heavy on top.',
    'Good book+Pitch dark': 'You smell it. It is the one about the sea.',
    'Good book+Eyes in the dark': 'They were there on page one. On page ninety they are a good deal closer.',
    'Good book+Just one more': 'It is a short chapter, you tell yourself. You have not looked.',
    'Good book+Monster': 'He cried at the end. He thinks that somebody could have talked to the monster.',
    'Good book+Bunk bed': 'The one on top let go of it. It landed on the one below.',
    'Good book+Nightmare': 'You shut your eyes before the last chapter and saw how it ended. It was better than what he had written.',
    'Good book+Creak': 'That was in the book, you tell yourself, and read the line again.',
    'Good book+Dead silence': 'You have read the same line nine times. You are listening.',
    'Good book+Scream': 'You looked at the last page.',
    'Good book+Rustle': 'That was a page being turned. You have not touched it.',
    'Good book+Tent': 'You have read it twice. It is still raining.',
    'Good book+Held breath': 'He puts his hand on the door handle, it says. You turn the page.',
    'Good book+Pillow': 'You lie there and think about the man on page forty. He had expected somebody taller.',
    'Good book+Duvet': 'Only one hand has to be cold.',
    'Good book+Moth': 'It walks across the page and stops at a comma.',
    'Good book+Blackout': 'He opened the letter, it said, and then the lamp went out.',
    'Good book+Teddy bear': 'He is holding your place.',
    'Good book+Glass of water': 'The ink ran. Now nobody knows who she married.',
    'Good book+Diary': 'One of them has a plot.',
    'Good book+Little brother': 'He has told you who did it.',
    'Good book+Baby': 'It has eaten the first chapter.',

    'Under the bed+Under the bed': 'There is somebody under him, too. It goes on like that.',
    'Under the bed+Fairy lights': 'Somebody has made it very nice down there.',
    'Under the bed+Heartbeat': 'There is one above the mattress and one below it.',
    'Under the bed+Night watchman': 'That is not on his round, he says. He has looked it up.',
    'Under the bed+Monster': 'He asks if you could stop jumping on his ceiling.',
    'Under the bed+Big secret': 'It is in the shoe box. Everybody looks in the shoe box.',
    'Under the bed+Scream': 'That was the one down there. It had seen you.',
    'Under the bed+Dust bunny': 'You do not disturb people at home.',
    'Under the bed+Whisper': 'Good night, it says. At least it has manners.',
    'Under the bed+Snoring': 'You lie quite still. You are awake. So who is that?',
    'Under the bed+Midnight snack': 'You drop a crust over the edge. You do not hear it land.',
    'Under the bed+Sheep number 412': 'It did not jump. It went under.',
    'Under the bed+Father': 'He was only going to look for his slipper. Now he is down there, whispering.',
    'Under the bed+Duvet': 'One corner is hanging down. Something is holding it, quite gently.',
    'Under the bed+Lost child': 'Found. It had been there since hide and seek on Sunday.',
    'Under the bed+Glass of water': 'You drank half and put it down on the floor. It is empty now.',
    'Under the bed+Knock': 'Come in, you say, before you have thought about it.',

    'Deep sleep+Insomnia': 'They were given the same bed. One of them has not noticed.',
    'Deep sleep+Night watchman': 'All is well, he shouts, right outside. It had very nearly worked.',
    'Deep sleep+Monster': 'He has been standing there for an hour, doing the claws.',
    'Deep sleep+Nightmare': 'His feet are running. The rest of him is lying quite still.',
    'Deep sleep+Worry': 'It cannot find the way down there.',
    'Deep sleep+Whisper': 'You tell him that you were the one who broke it. There. Now it is said.',
    'Deep sleep+Mosquito': 'It had all the time in the world.',
    'Deep sleep+Blackout': 'He missed it. He will have to hear about it for weeks.',
    'Deep sleep+Teddy bear': 'He is squashed flat under a cheek. This is the best part of the job.',
    'Deep sleep+Glass of water': 'One drop on the forehead. He asked, with his eyes shut, if anybody had seen to the roof.',

    'Night light+Night light': 'One for the door, and one for the thing by the door.',
    'Night light+Pitch dark': 'The dark takes one step back, and sits down to wait.',
    'Night light+Eyes in the dark': 'Now you can see the rest of it. You turn the light off again.',
    'Night light+Insomnia': 'The oil is down to the second mark. You have had time to look.',
    'Night light+Night watchman': 'He asks if he can borrow it. It is for a colleague.',
    'Night light+Not tired': 'It is too bright. Now it is too dark. Now it is the wrong colour.',
    'Night light+Imaginary friend': 'It shines straight through him. He puts a hand in front of his stomach.',
    'Night light+Ghost story': 'It has to be off until the end. After that it has to be on until Friday.',
    'Night light+Father': 'He has said that he will turn it off when you are asleep. He never has.',
    'Night light+Moth': 'It has flown into it nine times. It backs off to get a better run at it.',
    'Night light+Magic lamp': 'You have rubbed the wrong one. It got a little brighter all the same.',

    'Fear of the dark+Fear of the dark': 'Now there are two of you. That helps more than you would think.',
    'Fear of the dark+Pitch dark': 'You keep your eyes shut, so that at least it is your own dark.',
    'Fear of the dark+Fridge': 'Eleven steps with your eyes shut, and then a ham.',
    'Fear of the dark+Just one more': 'You look in the wardrobe once more. And once more. It is still full of coats.',
    'Fear of the dark+Night watchman': 'He wants to know who told you.',
    'Fear of the dark+Gravestone': 'You run past it. Good evening, you say, while you run.',
    'Fear of the dark+Moth': 'It feels just the same way about it.',
    'Fear of the dark+Lost child': 'It takes your hand. It says that this is for your sake.',
    'Fear of the dark+Blackout': 'Where is the torch? In the cellar.',
    'Fear of the dark+Matchbox': 'You hold it until it reaches your fingers. Two left.',

    'Fairy lights+Fairy lights': 'Two sets, four ends, and none of them fits any of the others.',
    'Fairy lights+Eyes in the dark': 'Red, green, yellow, blue. Two of them have just blinked.',
    'Fairy lights+Monster': 'He has them round his horns. He asked you not to laugh, and you did not.',
    'Fairy lights+Tent': 'The whole street has come down in slippers to ask what it costs to get in.',
    'Fairy lights+Gravestone': 'It is a bit much, says the widow. She leaves them on.',
    'Fairy lights+Ghost story': 'Nobody can be frightened in this. You look like a cake.',
    'Fairy lights+Father': 'One bulb had gone. He has tried all of them now, and two are gone.',
    'Fairy lights+Moth': 'There are forty moons. It has to sit down.',
    'Fairy lights+Glass of water': 'Do not do that again.',

    'Pitch dark+Pitch dark': 'It is impossible to say if anything came out.',
    'Pitch dark+Eyes in the dark': 'You cannot see them any more. They can still see you.',
    'Pitch dark+Insomnia': 'Eyes open, eyes shut. You have tried both. It is the same dark.',
    'Pitch dark+Night watchman': 'Who goes there, he shouts. Nobody. He is very glad to hear it.',
    'Pitch dark+Monster': 'He has walked into the bedpost. He says ow in a very small voice.',
    'Pitch dark+Imaginary friend': 'Now you are both imaginary.',
    'Pitch dark+Whisper': 'Somebody says your name. You say that you are not at home.',
    'Pitch dark+Shadow': 'You ask where it goes when the lamp is out. It would rather not say.',
    'Pitch dark+Ghost story': 'That is not your hand, you say. No, says somebody.',
    'Pitch dark+Teddy bear': 'You squeeze him. He squeezes back.',

    'Eyes in the dark+Eyes in the dark': 'One side of the path, and now the other side as well.',
    'Eyes in the dark+Insomnia': 'You have been awake together for hours. One of you could say something.',
    'Eyes in the dark+Night watchman': 'He says good night to each pair. He knows most of them by name.',
    'Eyes in the dark+Monster': 'One pair is his. He cannot speak for the others.',
    'Eyes in the dark+Scream': 'They have all shut at once.',
    'Eyes in the dark+Imaginary friend': 'He can see them, too. That was not what you wanted to hear.',
    'Eyes in the dark+Lantern': 'You lift it a little higher. And a little higher. They are not cows.',
    'Eyes in the dark+Midnight snack': 'You hold out a crust. Afterwards you count your fingers.',
    'Eyes in the dark+Sheep number 412': 'Four hundred and eleven pairs. They have been waiting for this one.',
    'Eyes in the dark+Teddy bear': 'That single one is his.',
    'Eyes in the dark+Sandman': 'He has not brought enough.',

    'Heartbeat+Heartbeat': 'After a while they fall into step.',
    'Heartbeat+Night watchman': 'He thinks that somebody is running after him. He runs, and it gets worse.',
    'Heartbeat+Monster': 'He has his ear against the mattress. He cannot lie still without it now.',
    'Heartbeat+Nightmare': 'It goes on running for a while after you have stopped.',
    'Heartbeat+Big secret': 'They ask if you are hiding something. It answers before you do.',
    'Heartbeat+Gravestone': 'Yours. Only yours.',
    'Heartbeat+Pillow': 'You can hear it through the feathers. Somebody is walking in snow.',
    'Heartbeat+Father': 'You have your ear on his chest. Somebody in there is moving furniture.',
    'Heartbeat+Teddy bear': 'You press him to your chest. He can have some of yours.',

    'Insomnia+Just one more': 'One more hour, and then you will get up. That was also the plan at two.',
    'Insomnia+Monster': 'He cannot sleep, either. You lie there and talk about the neighbours.',
    'Insomnia+Nightmare': 'It has been ready since eleven. You will have to fall asleep first.',
    'Insomnia+Creak': 'That was the fourth step. You know them all by now.',
    'Insomnia+Dead silence': 'You would give a great deal for the train. It does not go until twenty to six.',
    'Insomnia+Not tired': 'He is standing beside your bed. He asks if you are awake as well.',
    'Insomnia+Nap': 'You rested your eyes from two to four this afternoon. This is the bill.',
    'Insomnia+Imaginary friend': 'He fell asleep hours ago.',
    'Insomnia+Shadow': 'You have the bed and it has the floor. Neither of you is asleep.',
    'Insomnia+Gravestone': 'Rest in peace, it says. You look at it for a long time.',
    'Insomnia+Night shift': 'You may as well be paid for it.',
    'Insomnia+Snoring': 'The one who snores says that he has not shut an eye.',
    'Insomnia+Midnight snack': 'Now it is the crumbs that keep you awake. Before that it was something else.',
    'Insomnia+Duvet': 'Too warm. One leg out. Too cold. Leg in. Too warm.',
    'Insomnia+Moth': 'You both sit and look at the lamp.',
    'Insomnia+Mosquito': 'At last you have somebody to be angry with.',
    'Insomnia+Shadow puppet': 'It is half past three, and you can do a swan.',
    'Insomnia+Hoot': 'It is at work. You are only lying there.',
    'Insomnia+Blackout': 'You cannot see what time it is. That is the best thing about tonight.',
    'Insomnia+Teddy bear': 'You have turned him to face the wall. He looked so rested.',
    'Insomnia+Blackbird': 'There it is. Now there is no point in trying.',
    'Insomnia+Morning': 'Now you could sleep.',

    'Fridge+Fridge': 'One of them is for best.',
    'Fridge+Just one more': 'One slice. One more slice. Now there is only one left, so you take that.',
    'Fridge+Night watchman': 'He checks it every hour. It is very safe, and nearly empty.',
    'Fridge+Monster': 'He took one look at the thing at the back and shut the door.',
    'Fridge+Big secret': 'It is behind the beetroot. Nobody ever moves the beetroot.',
    'Fridge+Scream': 'Somebody has eaten the cake. It was for tomorrow.',
    'Fridge+Worry': 'Does the light stay on when you close it? Now you have to know.',
    'Fridge+Shadow': 'When the door opens it is enormous, and it is holding a sausage.',
    'Fridge+Gravestone': 'They both have a date on them, and both are looking a little green.',
    'Fridge+Growl': 'One of you is hungry. The other one is a fridge.',
    'Fridge+Snoring': 'You lie in the dark and wonder which of them it is.',
    'Fridge+Blackout': 'It is the only light left in the street. The neighbours have brought chairs.',
    'Fridge+Teddy bear': 'He is on the second shelf, by the butter. He was too hot, somebody explains.',
    'Fridge+Black cat': 'It was sitting in front of the door before you had thought of going there.',
    'Fridge+Skeleton': 'He opens it, looks in for a while and shuts it again. It is an old habit.',

    'Just one more+Just one more': 'This is how it got to be half past ten.',
    'Just one more+Ghost story': 'All right. One more. And then all of you have to walk home.',
    'Just one more+Night shift': 'She said yes to one more. That was in February.',
    'Just one more+Sheep number 412': 'That is what you said at three hundred and eighty.',
    'Just one more+Mosquito': 'You got it. You lie down again. There is one more.',
    'Just one more+Teddy bear': 'He gets one, too. Now the giraffe wants one.',
    'Just one more+Glass of water': 'There was something else, as well. It will come to him in a moment.',

    'Night watchman+Night watchman': 'All is well, says the one. Is it, says the other.',
    'Night watchman+Monster': 'They met once. Since then he has started his round at the other end.',
    'Night watchman+Nightmare': 'He thought that he had fallen asleep at work. It took him an hour to get over it.',
    'Night watchman+Creak': 'He stands still until it has finished.',
    'Night watchman+Scream': "Two o'clock and all is well, he says, a little faster.",
    'Night watchman+Nap': "Two o'clock and all is well, he says. It is five.",
    'Night watchman+Imaginary friend': 'He lets both of them pass.',
    'Night watchman+Whisper': "He calls out the hours. He has been asked to do two o'clock a little lower.",
    'Night watchman+Ghost story': 'He walks the rest of his round with his fingers in his ears.',
    'Night watchman+Pillow': 'He has one under his hat.',
    'Night watchman+Moth': 'It flies along with him the whole way round. He is glad of the company.',
    'Night watchman+Lost child': 'It asks if he is lost as well. He has to think about it.',
    'Night watchman+Teddy bear': 'He has him inside his jacket. One ear is sticking out between the buttons.',
    'Night watchman+Morning': 'He puts out his lantern and says good night. He is not afraid at all.',

    'Monster+Monster': 'Each of them had thought that the bed was free.',
    'Monster+Nightmare': 'He sat up shouting. There had been a child in it.',
    'Monster+Creak': 'Sorry, says somebody.',
    'Monster+Big secret': 'So that is where the other slippers go. He has made you promise.',
    'Monster+Not tired': 'He says boo. Again, says the child. Do it with the teeth.',
    'Monster+Dust bunny': 'He has had it since it was small.',
    'Monster+Worry': 'He worries about you. He only ever sees your ankles, and they look thin.',
    'Monster+Imaginary friend': 'Each of them says that the other one does not exist.',
    'Monster+Tent': 'He has nowhere to be. There is no under.',
    'Monster+Shadow': 'It is twice his size. He has been standing there admiring it.',
    'Monster+Lantern': 'He holds it for you while you look under the bed.',
    'Monster+Ghost story': 'He has come up to sit on the edge of the bed until it is over.',
    'Monster+Night shift': 'He starts at eight and stops when your mother comes in.',
    'Monster+Midnight snack': 'He turns it over, sniffs at it and asks if there is any cheese.',
    'Monster+Sheep number 412': 'He jumped over the fence with the others. Nobody said anything.',
    'Monster+Father': 'There is no such thing, says your father. The monster is hurt.',
    'Monster+Warm milk': 'Both paws round the mug, and a white moustache afterwards.',
    'Monster+Shadow puppet': 'You make a monster on the wall. He asks who it is supposed to be.',
    'Monster+Lost child': 'He is only bringing it back. He will put it by the door, knock and run.',
    'Monster+Blackout': 'He had just put the kettle on.',
    'Monster+Pyjamas': 'Stripes suit him. He had not thought that they would.',
    'Monster+Diary': 'Dear diary, it says. Today the child looked down here. I nearly died.',
    'Monster+Mother': 'She tells him to wash his hands.',
    'Monster+Goodnight kiss': 'On the nose. He crawled back in under the bed the wrong way round.',
    'Monster+Phantom': 'He walked right through her. She says that it happens, and brushes off the fur.',
    'Monster+Morning': 'He pulls in his feet and wishes you a nice day.',

    'Bunk bed+Nightmare': 'There are two of them in the lower one now.',
    'Bunk bed+Creak': 'The one on top turned over. The one below is looking at the screws.',
    'Bunk bed+Rustle': 'It came from the lower bunk, says the upper one. The lower one is empty.',
    'Bunk bed+Imaginary friend': 'He has been given the top one. Your brother has to lie on the floor.',
    'Bunk bed+Ghost story': 'It is being told from the top one. At the end an arm comes down over the edge.',
    'Bunk bed+Night shift': 'The top one is for the day shift. It has been ready since the first evening.',
    'Bunk bed+Midnight snack': 'The crumbs have moved down a floor.',
    'Bunk bed+Sheep number 412': 'It cleared both of them.',
    'Bunk bed+Father': 'He lay down in the lower one to read to you. It took two of you to get him out.',
    'Bunk bed+Ceiling stars': 'Up there you are so close that you can see the glue.',
    'Bunk bed+Teddy bear': 'He fell out at two. He lay there until seven and never said a word.',
    'Bunk bed+Glass of water': 'It was standing on the edge of the top one. The one below has noticed.',

    'Nightmare+Night shift': 'Somebody tapped you on the shoulder and said that you could go home. You woke up shouting.',
    'Nightmare+Midnight snack': 'It was the cheese.',
    'Nightmare+Pillow': 'You turn the pillow over. It was on that side.',
    'Nightmare+Duvet': 'You are tangled up in it. A moment ago it had eight arms.',
    'Nightmare+Pyjamas': 'You were at work, and this is what you were wearing.',

    'Creak+Not tired': 'He is sitting on the top step. He has been listening since eight.',
    'Creak+Whisper': 'Keep to the edge of the step, somebody whispers. She has done this before.',

    'Dead silence+Gravestone': 'He would have liked it. He could never stand the neighbours.',
    'Dead silence+Father': 'What have you broken, he says.',

    'Big secret+Not tired': 'He will tell you what it is, but only if he can stay up.',
    'Big secret+Gravestone': 'Most of them end up here.',
    'Big secret+Father': 'He has promised to look as if he knows nothing. He looks like a man with a cake.',
    'Big secret+Little brother': 'He has not told anybody. He has only told Mother, and the train.',

    'Scream+Scream': 'You frightened her. She frightened you. It goes on for a while.',
    'Scream+Lost child': 'Good. Do that again, and stay where you are.',

    'Not tired+Not tired': 'They are jumping. The lamp in the room below is swinging.',
    'Not tired+Sheep number 412': 'He has taught it to jump backwards.',
    'Not tired+Warm milk': 'Half a mug. Then his forehead is on the table.',
    'Not tired+Pyjamas': 'He will put them on. He has put them on his head.',
    'Not tired+Teddy bear': 'It is the bear who is tired, he says. It is only the bear.',
    'Not tired+Sandman': 'He has thrown it three times. The child would like a bucket.',
    'Not tired+Morning': 'Now he is tired.',

    'Dust bunny+Dust bunny': 'They met behind the sofa. There is only one of them now.',
    'Dust bunny+Held breath': 'As long as you do not breathe out, it stays.',
    'Dust bunny+Sheep number 412': 'The sheep thinks that it has had a lamb.',
    'Dust bunny+Teddy bear': 'He has something just like it on the inside.',
    'Dust bunny+Mouse': 'The mouse has said good evening to it three times now.',
    'Dust bunny+Draught': 'It went to pieces. After a while it came back, a little at a time.',
    'Dust bunny+Attic': 'It has met the whole family.',
    'Dust bunny+Broomstick': 'This is what it was made for. Nobody has told it.',

    'Nap+Mosquito': 'It has sat down on his nose. Nobody says anything. You all lean closer.',

    'Rustle+Tent': 'It is only the wind. It is the wind, and it has found the sausages.',

    'Worry+Gravestone': 'He worried all his life, and it was about something else.',
    'Worry+Sheep number 412': 'What if the fence is too high? You look at the sheep. The sheep looks at the fence.',
    'Worry+Father': 'He has the same one. He is lying with it on the other side of the wall.',
    'Worry+Blackout': 'It was only the wind, you think. You get up to check that it was only the wind.',
    'Worry+Teddy bear': 'You tell him about it. He takes it very calmly.',
    'Worry+Hope': 'The worry is much bigger. It is always the first to leave in the morning.',
    'Worry+Morning': 'What was it that was so terrible? You cannot even remember.',

    'Imaginary friend+Imaginary friend': 'They talk about you when you are not there.',
    'Imaginary friend+Shadow': 'He looks at it for a while. He asks where you got yours.',
    'Imaginary friend+Gravestone': 'He reads the name out loud. It is his.',
    'Imaginary friend+Midnight snack': 'It was him, you say. It was you, he says, but only you can hear that.',
    'Imaginary friend+Father': 'Your father has sat down on him. There is a terrible scene.',
    'Imaginary friend+Lost child': 'He waited with it until you came. You could say thank you.',

    'Tent+Tent': 'You can hear everything the neighbours say. They can hear you listening.',
    'Tent+Snoring': 'There are six people in the tent, and five of them are awake.',

    'Whisper+Gravestone': 'You say something kind to it. You would rather not have an answer.',
    'Whisper+Father': 'What did you say, says your father. Nothing, you say, both of you.',

    'Shadow+Father': 'The shadow fills the whole staircase. After it comes a man in socks.',
    'Shadow+Moth': 'There is an eagle on the ceiling. It is sitting on the lamp.',

    'Held breath+Father': 'He is standing outside the door. He is doing the same.',
    'Held breath+Teddy bear': 'He has been holding his since the day he was made.',

    'Ghost story+Ghost story': 'The second one is about the man who told the first.',
    'Ghost story+Night shift': 'They tell them at four, over the coffee, and theirs are true.',
    'Ghost story+Father': 'He tells it in one sentence, turns off the light and goes.',
    'Ghost story+Lost child': 'It knows one, too. It is about some parents.',

    'Night shift+Father': 'He came home at six. Your mother asked who had relieved him. He has gone back.',
    'Night shift+Dawn chorus': 'An hour to go, they say to each other, and put their caps straight.',

    'Cottage+Snoring': 'Seven small beds, and all seven are snoring. You close the door again.',

    'Growl+Midnight snack': 'It stops.',
    'Growl+Father': 'You asked him if he was awake. That was the answer.',
    'Growl+Teddy bear': 'You look at the bear. The bear looks straight ahead.',

    'Snoring+Snoring': 'They take turns. You are lying in the middle.',
    'Snoring+Mosquito': 'It flew in. He swallowed. Both sounds have stopped.',
    'Snoring+Glass of water': 'It is by the bed. The teeth in it are rattling.',
    'Snoring+Sleeping beauty': 'They left that out of the book.',
    'Snoring+Coffin': 'You had better open it.',

    'Midnight snack+Sheep number 412': 'There is mint sauce in the fridge. You shut the door again, very quietly.',
    'Midnight snack+Father': 'You meet at the fridge. Neither of you has seen the other.',
    'Midnight snack+Pyjamas': 'There is a chicken leg in the breast pocket.',
    'Midnight snack+Teddy bear': 'There was a plate for him as well. It was empty when you came back.',

    'Sheep number 412+Sheep number 412': 'Two with the same number. Now you have to start again.',
    'Sheep number 412+Duvet': 'What is in it, asks the sheep. Feathers, you say. It goes on looking at you.',
    'Sheep number 412+Werewolf': 'Number 413 is licking its lips. You count a little faster.',
    'Sheep number 412+UFO': 'It went straight up. That was a very good jump.',

    'Pillow+Father': 'He has put it over his head. He cannot hear you. He heard that.',
    'Pillow+Coffin': 'It is a kind thought.',

    'Father+Warm milk': 'It has boiled over. He is watching the second pan very closely.',
    'Father+Mosquito': 'He is standing on the bed in his underpants with one slipper.',
    'Father+Shadow puppet': 'He can only do the dog. He does the dog.',
    'Father+Hoot': 'It is only an owl, he says. It is standing on his hat.',
    'Father+Pyjamas': 'He only went out to look at the clock in them. He met the priest.',
    'Father+Teddy bear': 'He has found his own, from when he was small. He has gone very quiet up there.',
    'Father+Fairy': 'He has been given one wish. He asks about the boiler.',
    'Father+Grandfather': 'They are discussing whose turn it was to look at the fuse.',
    'Father+Bonfire': 'Stand back, he says. Everybody has. He is the one who has not.',
    'Father+Darkest hour': 'You meet in the kitchen. He puts the kettle on and asks nothing.',

    'Ceiling stars+Astronomer': 'He has lain down on the floor. He has not been this happy for years.',

    'Duvet+Lost child': 'First it gets warm. Then you can ask what it is called.',

    'Moth+Moth': 'They have agreed on your Sunday coat.',
    'Moth+Full moon': 'It has seen it now. It has gone home to pack.',
    'Moth+Fairy': 'She has ridden it home from parties for years.',

    'Mosquito+Blackout': 'At last, it thinks.',
    'Mosquito+Fairy': 'You hit first and looked afterwards. She is going to remember that.',

    'Shadow puppet+Shadow puppet': 'Your rabbit has met another rabbit. You are alone in the room.',
    'Shadow puppet+Blackout': 'The rabbit has gone home.',

    'Hoot+Hoot': 'They have asked each other all night. Neither of them will say.',

    'Lost child+Lost child': 'They have found each other. That is half the job.',
    'Lost child+Teddy bear': 'He had been out looking for it. All night, on those legs.',

    'Teddy bear+Glass of water': 'He is drying by the stove. Nobody can lie down before he is done.',
    'Teddy bear+Fairy': 'She has offered him a new eye. He thinks that it is too blue.',

    'Glass of water+Glass of water': 'One is for drinking and one is for the teeth. Do not mix them up.',
    'Glass of water+Skeleton': 'You fetch a cloth.',

    'Fairy+Fairy': 'They have not spoken since a christening, a hundred years ago.',

    'Lit window+Lit window': 'Two people awake, one on each side of the street. One of them lifts a hand.',

    'Diary+Diary': 'They do not agree about Saturday.',
    'Diary+Grandfather': 'Saturday the thirteenth of August, it says. Slept until it was dark. That is all he ever wrote about it.',


    'Torch+Torch': 'You shine them at each other. Now nobody can see anything.',
    'Torch+Hole in the floor': 'You shine it down. Somebody shines back.',

    'Ogre+Slippers': 'He has them on his thumbs.',

    'Prowler+Prowler': 'They both say sorry. Each of them had taken the other one for the owner.',
    'Prowler+Loose floorboard': 'Third from the door. Nobody had told him.',
    'Prowler+Little brother': 'He only came for the silver. He has had to read three books.',
    'Prowler+Grandfather': 'He asks if the man could get a box down for him while he is here.',

    'Moonlight+Attic': 'It falls in through the skylight. Something is turning round in it, slowly.',

    'Mother+Mother': 'They both say that you should have put on a jumper.',
    'Mother+Face at the window': 'Come in, she says. You will catch your death.',
    'Mother+Skeleton': 'She says that you have to eat something.',
    'Mother+Word in the dust': 'She has a cloth in her hand. You get there first.',
    'Mother+Spider': 'She carries it out in a glass. Your father can come down from the chair now.',

    'Dark figure+Dark figure': 'Each of them is waiting for the other one to move.',
    'Dark figure+Goodnight kiss': 'It has never had one before. It takes off its hat and goes home.',

    'Sandman+Sandman': 'They threw at the same moment. Now it is quiet.',
    'Sandman+Alarm clock': "There goes a whole night's work.",
    'Sandman+Baby': 'It lay still until he had shut the gate behind him.',

    'Sleeping beauty+Alarm clock': 'Somebody could have thought of that.',

    'Little brother+Little brother': 'That was the lamp.',
    'Little brother+Wet bed': 'It rained, he says. Yes, you say. It must have.',
    'Little brother+Poltergeist': 'It was not me, says your little brother. The ghost says the same.',
    'Little brother+Word in the dust': 'He has drawn a moustache on it.',
    'Little brother+Raven': 'It has learned a new word. Mother wants to know from whom.',

    'Family secret+Family secret': 'So that is where he got those ears.',

    'Door ajar+Skeleton key': 'You would only feel silly.',


    'Phantom+Phantom': 'They are quarrelling about which century it is.',
    'Phantom+Cold feet': 'She has none at all. It is a great relief, she says.',
    'Phantom+Night nurse': 'She looks for a pulse. Then she fetches an extra blanket.',
    'Phantom+Hall mirror': 'There is nobody in it. She does her hair all the same.',

    'Grandfather+Grandfather': 'It was better before, they agree. They do not agree on before what.',
    'Grandfather+Baby': 'They are the only two who are up at five. They get on very well.',
    'Grandfather+Cocoa': 'You may have the skin, he says. He thinks that it is a present.',
    'Grandfather+End of the world': 'He slept through the last one, he says. He would like his coffee.',
    'Grandfather+Seance': 'Yes, what is it, he says. He is alive, and he is in the next room.',
    'Grandfather+Zombie': 'Is that you, Olaf, he says. You are looking well.',
    'Grandfather+Small hours': 'He is up already. He has made porridge for eleven.',
    'Grandfather+Old photograph': 'He points at them one by one and tells you what they died of.',

    'Echo+Echo': 'They are still at it. They are still at it.',

    'Alarm clock+Baby': 'Nobody needs both.',
    'Alarm clock+Blackbird': 'They both start at five. You can only reach one of them.',

    'Astronomer+Astronomer': 'They are looking at each other.',
    'Astronomer+Mist': 'He has waited forty years for this comet. You make him some tea.',
    'Astronomer+UFO': 'He looks at it for a long time. Then he looks at his shoes.',

    'Baby+Baby': 'The first one stopped. That set off the second.',
    'Baby+Howl': 'The dog stopped first.',

    'Sigh+Attic': 'The dust got up a little, and lay down again.',


    'Black cat+Black cat': 'They have both crossed the road. You will have to move house.',
    'Black cat+Mouse': 'It is on your pillow in the morning. It is a present.',
    'Black cat+Good dog': 'He wants to be friends. She is on top of the wardrobe, thinking it over.',
    'Black cat+Milky Way': 'It has been at it for some time. There is a corner missing.',
    'Black cat+Rocking chair': 'That was the tail.',

    'Mouse+Giant': 'He is standing on the church.',
    'Mouse+Grandfather clock': 'It ran up. It struck one. It ran down. You feel that this has happened before.',
    'Mouse+Skeleton': 'It has moved in behind the ribs.',

    'Giant+Giant': 'They have shaken hands. They have been asked to do it further away next time.',

    'Good dog+Good dog': 'Both of them are.',
    'Good dog+Werewolf': 'They are out for a walk. It is not quite clear who is holding the lead.',
    'Good dog+Clean sheets': 'He has turned round four times. They are his now.',
    'Good dog+Empty chair': 'He still lies down beside it.',
    'Good dog+Crone': 'He was meant for the pot. Now he has his own cushion.',
    'Good dog+Marshmallow': 'The marshmallow is gone. So is the stick.',
    'Good dog+Hour of the wolf': 'He has got up on the bed. That is where he lies until six.',

    'Cocoa+Cocoa': 'One for each hand.',


    'Werewolf+Morning': 'He is lying on the lawn with nothing on. He asks what day it is.',

    'Cold feet+Cold feet': 'Neither of you will go first.',

    'Knock+Knock': 'Who is there, you ask. It goes quiet. It had not thought that far.',

    'End of the world+Snooze': 'Nine more minutes, you say, and you get them.',

    'Draught+Skeleton': 'He can feel it in everything he has.',
    'Draught+Word in the dust': 'It is gone. You had only read half of it.',
    'Draught+Hope': 'It bends right down. You put both hands round it.',


    'Gravedigger+Gravedigger': 'They got talking. It is four metres deep now.',
    'Gravedigger+Zombie': 'He has filled that one in twice already.',

    'White lady+Last train': 'She gets on without a ticket. The conductor looks out of the window.',

    'Night nurse+Zombie': 'He looks a good deal better than he did on Monday.',
    'Night nurse+Crone': 'The nurse has a leaflet. The crone has a newt.',

    'Hill+Hill': 'There is a valley now. Nobody had planned for it.',

    'Mist+Mist': 'You cannot see the one for the other.',

    'Wardrobe+Wardrobe': 'There is a door in the back of it. It leads into the other one.',


    'Old house+Bonfire': 'Dry wood, and a great deal of it. No.',

    'Black hole+Slippers': 'Now it has both of them.',


    'Poltergeist+Poltergeist': 'You eat off paper now.',


    'Slippers+Slippers': 'Four of them. There is not a pair among them.',

    'Falling star+Falling star': 'You were looking the other way, both times.',

    'Full moon+Full moon': 'Linnea has asked if one of them can be turned down.',
    'Full moon+Morning': 'It stayed too long. Now it hangs over the church and tries to look like a cloud.',

    'Man in the corner+Man in the corner': 'Then there are only two corners left for you.',


    'Old doll+Old doll': 'You turned round for a moment. They have changed places.',

    'Cradle+Cradle': 'Twins. You have one foot for each.',

    'Zombie+Baker': 'Good morning, they say to each other. One of them means it.',


    'Spider+Spider': 'There is one left. It is bigger.',

    'Missing hour+Missing hour': 'It is a quarter past. Nobody can say past what.',

    'Marshmallow+Marshmallow': 'Two on one stick. Both are in the fire.',

    'Twelve strokes+Twelve strokes': 'Twenty-four. Arvid ran all the way to the church to look. Four minutes past two.',



    'Raven+Raven': 'Each of them knows a word. They have agreed to wait.',

    'Hope+Hope': 'Two very small ones. It is enough to read by.',


    'Morning+Morning': 'Two in a row. That has never happened here.'
  },

  DEEDS: [
    ['Nobody noticed', 'You turned a lamp all the way down in one go, and the one beside it did not stir.', S => !!(S.works && S.works.clean)],
    ['Number three', 'You have been told to hold the line. You are holding it.', S => S.got['Hold music']],
    ['One line shorter', 'You struck out a wage that nobody had asked for. Nobody has complained.', S => S.wage === 0],
    ['Lights out', 'You turned down the lamp in order to see better.', S => Object.keys(S.was).length >= 1],
    ['It was only the chair', 'You have stared at forty things in the dark. Most of them were what they were.', S => Object.keys(S.was).length >= 40],
    ['Just checking', 'You looked at the child in the dark. It was a child. It looked at you, too.', S => S.was.Child],
    ['He was the coat', 'You met the man in the corner. Then you turned up the lamp and hung him up.', S => has(S, 'Man in the corner', 'Coat on a chair')],
    ['Good night, then', 'A story, one more, a glass of water, a night light and the door ajar. Now sleep.', S => has(S, 'Bedtime story', 'Just one more', 'Glass of water', 'Night light', 'Door ajar')],
    ['Room for one more', 'A little brother, a baby, a dog, cold feet and crumbs. It is your bed.', S => has(S, 'Little brother', 'Baby', 'Good dog', 'Cold feet', 'Crumbs in bed')],
    ['One bathroom', 'Mother, father, child, little brother, baby and grandfather, and all of them are up.', S => has(S, 'Mother', 'Father', 'Child', 'Little brother', 'Baby', 'Grandfather')],
    ['To let', 'Old house. Phantom, wardrobe with contents, cold breath on every floor. As seen.', S => has(S, 'Old house', 'Phantom', 'Wardrobe monster', 'Cold breath')],
    ['The food chain', 'A moth, a spider, a mouse and a black cat. In the morning there was one round cat.', S => has(S, 'Moth', 'Spider', 'Mouse', 'Black cat')],
    ['Unsuitable for children', 'An ogre, a spindle, a crone and a wolf on the wall. All of it is from the nursery.', S => has(S, 'Ogre', 'Spinning wheel', 'Crone', 'Wolf on the wall')],
    ['Every hour of it', 'Midnight, small hours, the wolf, the darkest one. You sat up with all of them.', S => has(S, 'Midnight', 'Small hours', 'Hour of the wolf', 'Darkest hour')],
    ['Go to bed', 'It is the middle of the night where you are, too. The shop will be here tomorrow.', S => S.sales >= 1 && new Date().getHours() >= 1 && new Date().getHours() < 5],

    ['Against her will', 'You sold sleep to Ebba. She paid for it herself, and now she wants her money back.', S => ['Sleep', 'Deep sleep', 'Nap'].some(x => S.folk.ebba.bag.includes(x))],
    ['Ages six and over', 'You sold Ebba a ghost story. Now it is her parents who want the light on.', S => S.folk.ebba.bag.includes('Ghost story')],
    ['On the lid', 'You sold Arvid the dark. He put it in a box, and now he dares not get up.', S => ['Dark', 'Pitch dark'].some(x => S.folk.arvid.bag.includes(x))],
    ['Hers is better', 'You sold Gunnhild a growl. She thanked you, and then she showed you hers.', S => S.folk.gunnhild.bag.includes('Growl')],
    ['What monsters eat', 'You sold Grom a child. By midnight he had bows on both horns.', S => ['Child', 'Little brother', 'Baby'].some(x => S.folk.grom.bag.includes(x))],
    ['Somebody to hold', 'There is a teddy bear under the bed now. Somebody down there is holding on to it.', S => ['Teddy bear', 'Bodyguard'].some(x => S.folk.grom.bag.includes(x))],
    ['Not yet', 'A gravedigger, for the night nurse. She sent him home. She was not finished yet.', S => S.folk.tove.bag.includes('Gravedigger')],
    ['Still Tuesday', 'Sverre has bought five things to sleep on. He is standing there, asking for a sixth.', S => S.folk.sverre.bag.filter(x => BY[x] && BY[x].tags.includes('sleep')).length >= 5],
    ['Below the belt', 'You sold Sverre an alarm clock. He laughed. It took him a long time to stop.', S => S.folk.sverre.bag.includes('Alarm clock')],
    ['Fresh today', 'You sold the baker his own buns. He said that they were good.', S => S.folk.mads.bag.includes('First batch')],
    ['It is for a friend', 'You sold Ask something pretty. It is hanging in his room, behind the black one.', S => S.folk.ask.bag.some(x => BY[x] && BY[x].tags.includes('pretty'))],
    ['Field work', 'Five painted stars, for an astronomer. She has discovered a sixth.', S => S.folk.linnea.bag.includes('Ceiling stars')],
    ['She had read about it', 'You sold Linnea some daylight. She held it at arm\'s length and asked if it was safe.', S => ['First light', 'Morning'].some(x => S.folk.linnea.bag.includes(x))],
    ['Back already', 'You sold Rolf a zombie. He knew him. He had made such a nice job of him.', S => S.folk.rolf.bag.includes('Zombie')],
    ['Test flight', 'You sold Hjordis a broomstick. It has been over the church. Her hat is still there.', S => S.folk.hjordis.bag.includes('Broomstick')],
    ['Is anybody there', 'You sold Selma a seance. She answered before anybody had asked.', S => S.folk.selma.bag.includes('Seance')],
    ['Do not wake the customer', 'Jorunn has bought six things from you. She has no idea.', S => S.folk.jorunn.bag.length >= 6],
    ['Tickets, please', 'You sold Einar a ghost train. He asked it for tickets. It asked him for his.', S => S.folk.einar.bag.includes('Ghost train')],
    ['The other half of the bed', 'You sold somebody snoring. It had been so quiet in there since he went.', S => S.sold.Snoring],
    ['A gift', 'You sold one mosquito. It was for his brother, who has a tent.', S => S.sold.Mosquito],
    ['Sleeps right through', 'You sold somebody a baby. Nobody has seen them since, but you can hear them.', S => S.sold.Baby],
    ['Same bed', 'You sold the clean sheets, and then you sold the crumbs.', S => S.sold['Clean sheets'] && S.sold['Crumbs in bed']],
    ['Nine minutes', 'First you sold the alarm clock. Then you sold the way out of it.', S => S.sold['Alarm clock'] && S.sold.Snooze],
    ['Passed on', 'You sold a worry. It is somebody else\'s now. You have checked twice.', S => S.sold.Worry],
    ['Time and a half', 'You sold somebody some overtime. They have put it with the rest.', S => S.sold.Overtime],
    ['Mind the last one', 'You sold a step that is not there. He has already used it.', S => S.sold['Extra step']],
    ['Something to be ashamed of', 'You took money for a lost child. You have not told anybody.', S => S.sold['Lost child']],
    ['Overdue', 'You sold the end of the world. It has to be back at the library by Thursday.', S => S.sold['End of the world']],
    ['Small change', 'You sold a black hole across the counter. The till has not added up since.', S => S.sold['Black hole']],
    ['No charge for the bag', 'You sold hope, in the middle of the night, to somebody who had run out.', S => S.sold.Hope],

    ['A naked flame', 'Three houses have burned down. It had been so cosy in all of them.', S => S.news.hot >= 3],
    ['You were up anyway', 'Ten people have lain down because of you. You sat and listened to them.', S => S.news.sleep >= 10],
    ['Hall light on', 'Ten people are afraid to turn the light off. They paid you for that.', S => S.news.scary >= 10],
    ['With your eyes shut', 'Nine discoveries in a row. You did not even turn on the lamp.', S => S.streak >= 9],
    ['Lying awake', 'A hundred mixes that came to nothing. You went through all of them again in bed.', S => S.misses >= 100],
    ['Number 412', 'Four hundred and twelve that did not work. The last one looked straight at you.', S => S.misses >= 412],
    ['They went home to bed', 'Twelve people gave up on you and left. They are not sleeping, either.', S => S.lost >= 12],
    ['Open all night', 'A hundred things sold in the dark. At least half of them were the right ones.', S => S.sales >= 100],
    ['Under the pillow', 'Two thousand coins at once. You are lying a good deal higher than before.', S => S.coins >= 2000],

    ['He had to look', 'The answer was a shadow. He turned round to see if he had one.', S => S.folk.stranger.bag.includes('Shadow')],
    ['The going rate', 'A very small lady came in and paid well. Afterwards the whole quay counted its teeth.', S => S.folk.collector.bag.length >= 1],
    ['Nothing for her', 'She has been in three times. She has looked at your mouth and shaken her head.', S => S.folk.collector.bag.length >= 3],
    ['Under your own bed', 'You opened the hatch. Something moved over to make room.', S => S.low.open],
    ['Always twelve', 'Twelve times down, and twelve steps every time. You have stopped counting out loud.', S => S.low.trips >= 12],
    ['Not made up', 'You gave something back to somebody who had stopped telling people about it.', S => Object.keys(S.back).length >= 1],
    ['All accounted for', 'Fourteen people have stopped looking for something. It is very quiet at night.', S => Object.keys(S.back).length >= 14],
    ['Most of a word', 'Somebody tried to say hello to you. It took up the whole counter.', S => S.sib.night >= 1],
    ['Through the skylight', 'You gave away some sunshine, and somebody danced.', S => S.sib.night >= 3],
    ['To the last page', 'You followed one of them the whole way. You may turn off the light now.', S => ['ebba', 'arvid', 'gunnhild', 'grom', 'tove', 'sverre', 'mads', 'ask', 'linnea', 'rolf', 'hjordis', 'selma', 'jorunn', 'einar'].some(p => S.folk[p].step >= 3)],
    ['You did not skip a page', 'Fourteen stories, read to the end. It has been noticed.', S => ['ebba', 'arvid', 'gunnhild', 'grom', 'tove', 'sverre', 'mads', 'ask', 'linnea', 'rolf', 'hjordis', 'selma', 'jorunn', 'einar'].every(p => S.folk[p].step >= 3)],
    ['So it did come', 'You have made morning. Everybody who had lain awake got up to look at it.', S => S.got.Morning],
    ['Closing time', 'You sold the morning to one of them. The others got it for nothing.', S => S.sold.Morning]
  ],

  MADE: {
    'Pitch dark': 'night', 'Blackout': 'flicker night', 'Scream': 'quake', 'Nightmare': 'flicker', 'Fairy lights': 'glow', 'Pillow fight': 'snow',
    'Starry sky': 'night', 'Draught': 'wind', 'Mist': 'fog', 'Phantom': 'flicker', 'Poltergeist': 'quake flicker', 'Giant': 'quake',
    'Falling star': 'night comet', 'Big Bang': 'flash sparks', 'End of the world': 'quake flash', 'UFO': 'night flash',
    'Bonfire': 'sparks', 'Magic lamp': 'sparks', 'Real rocket': 'quake sparks', 'Twelve strokes': 'quake',
    'Witching hour': 'night sparks', 'Ghost train': 'fog quake', 'First light': 'glow', 'Morning': 'glow confetti'
  }
},
{
KEY: 'Skeleton key',
UNLOCK: [
  ['Skeleton key', 'The lock is as far in under the bed as an arm can reach. The key finds it before you do.'],
  ['', 'It turns without a sound. Somebody has kept it oiled, and not from this side.', { low: 60 }],
  ['', 'The air that comes up is warm, like the inside of a duvet. A long way down somebody is talking, and a good many others are pretending not to hear.'],
  ['', 'You go down backwards and count in a whisper. Twelve. You had a feeling that there would be one more.', { hold: 1500 }]
],
HATCH: [
  [S => S.low.open, ['Twelve steps, under the bed. You still jump the last metre.', 'You leave it open a crack. A bit more, says somebody down there. There. Not that much.']],
  [S => S.got['Skeleton key'], ['You own a key to every door in the house. The one that asked it not to is under your bed.', 'The key has turned round on the shelf. It is pointing at the floor.']],
  [S => S.sales > 40, ['Locked. Through the crack somebody asks if it is morning yet. You shake your head. It does not help them.', 'You knock twice. After a while two knocks come back from below, a good deal slower.']],
  [() => 1, ['There is a bed in here that you do not remember buying. Under it there is a hatch.', 'You lie on your stomach and pull. Somebody underneath says that it is not six yet.', 'Locked. It smells of wool, and of somebody who has been lying still for a very long time.']]
],
DOWN: {
  first: 'You are further in under the bed than anybody has been. What people lose at night lies here, and it talks. Tap what you think this one was with, and send that down on the rope.',
  beam: 'Have you looked underneath?',
  quiet: 'They are all pretending down there. You need more things to go looking with.',
  none: ['It comes up again with the crease from a pillow on it.', 'Somebody felt it all over, the way you feel for the matches.', 'Somebody down there says sorry, they were only resting their eyes, and it is not theirs.', 'Nothing. A moment later the nothing is a little nearer.', 'Two eyes came closer, and then a third one. They went away again.', 'It comes up tucked in. Somebody has taken trouble over it.', 'The rope swings a little, as if a hand had just let go of it.', 'Somebody breathed on it, to see what would happen. Nothing did.', 'There was some whispering. Then one of them giggled, and was told to be quiet.', 'Far down, a clock strikes once and thinks better of it.', 'It was held up against the dark, to see if the two went together.', 'One of them yawned. Then all of them did. That took a while.', 'They heard the rope and hoped for something else. They were very nice about it.'],
  again: ['They have seen that one. They do not want to be got up twice for the same thing.', 'It has been down there. It has asked if it may lie up here tonight.'],
  up: ['Something has taken hold, carefully, the way a child takes your hand.', 'The rope goes tight. Whatever it is, it has stopped pretending to be asleep.']
},
LOST: {
  'The right side': ['Everybody lies down in the middle, and has to get up on one of us. She always takes the other one, and is cross until lunch.', ['Bed', 'Bunk bed', 'Morning']],
  'A cool spot': ['It was a hot night. He kept turning it over to get to me. By three o\'clock I was used up.', ['Pillow', 'Clean sheets']],
  'The moral': ['The wolf was dead, and I was the very last line. By then the one who was reading had begun to snore.', ['Bedtime story', 'Good book', 'Father', 'Snoring']],
  'The end of a dream': ['She had her hand on the door, and behind it was the answer to everything. Then it rang, as it does every day at six.', ['Alarm clock', 'Snooze', 'Morning']],
  'The third wish': ['He rubbed it, and got three of us. He spent one on gold and one on more gold. Me he put somewhere safe.', ['Magic lamp', 'Fairy', 'Silent wish']],
  'The marble': ['You dropped me in March, and lay down with your ear to the boards. I have not landed yet.', ['Loose floorboard', 'Hole in the floor']],
  'Aunt Inger': ['There were five of us and a dog in that frame. I went to sea, and somebody fetched the scissors.', ['Family secret', 'Old photograph']],
  'Half past two': ['The church clock stopped at four minutes past two. I come after that. I have stood here with my coat on ever since.', ['Grandfather clock', 'Missing hour', 'Night watchman', 'Alarm clock']],
  'The best excuse': ['First she was thirsty, and then her toe hurt. She was saving me for last, and then she could not remember what I was.', ['Glass of water', 'Little brother']],
  'The last slice': ['There was a signed note on me. At twenty to four somebody stood barefoot in the light from the door.', ['Fridge', 'Midnight snack']],
  'The potatoes': ['It was October, and they sent somebody down for us. He got as far as the fourth step.', ['Fear of the dark', 'Cellar']],
  'The trousers': ['He was called up to the blackboard, and everybody turned to look. I was at home. Then he woke up.', ['Nightmare', 'Sleep', 'Deep sleep', 'Pyjamas']],
  'The fourth farmer': ['There were four of us on the way home. A light came down and stopped right above us. I waved. The other three ran.', ['UFO', 'Eyes in the dark']],
  'The back wall': ['On one side of me there were coats, and on the other snow and a lot of firs. Somebody leaned on me.', ['Woods', 'Wardrobe']],

  'A yawn': ['She opened her mouth to say that she was wide awake. I came out instead.', ['Not tired', 'Just one more'], 'ebba',
    '"That is not mine," says Ebba. But the baker has caught it, and now Arvid, far down the quay. She holds her mouth shut with both hands.',
    'I waved to the one in the open shop. It waved back, and then its arm came off. It made a new one and waved with that. Mother says there is only dust in there. That is what I said.', 'They say I have lost a yawn. It is not mine. I am not tired. Can I see it?'],
  'The other torch': ['I am the one with the batteries in. He has been looking for me for years, but it is so dark.', ['Torch', 'Blackout'], 'arvid',
    'It works. Good. No, not over there, please. For eleven years I have managed not to know what that is.',
    'When I had batteries I used to shine a light into the open shop from the far end of the quay. Everything lay still in there, except the dust. It got up and stood in the light, as if somebody had called its name. In the report I wrote moths.', 'I have two torches. This is the one without batteries. I lost the other one in the dark. Is it here?'],
  "The wolf's voice": ['She reads aloud about the girl in the red hood, and does everybody in it. I am the one with all the teeth.', ['Bedtime story', 'Growl', 'Howl', 'Wolf on the wall', 'Shadow puppet', 'Good book'], 'gunnhild',
    'She clears her throat and says good evening with it. The lamp goes out. "There he is. He ate me once. We have been friends since."',
    'My grandmother had one story that she would not tell to children. There is no blood in it. A man in a hood sits down under a roof, worn out, and sighs. Then he says sorry to somebody. That is all. They get the one with the axe instead.', "I do all the voices, but I have lost the wolf's. These days he talks like the grandmother. Is it here?"],
  'A corner of a duvet': ['She pulled from above and he from below, and I came off. Both of them thought it was a monster.', ['Duvet', 'Under the bed'], 'grom',
    'I was only cold. I did not like to ask. Do you think she wants it back? Could you ask her? In the daytime?',
    'When I was small I was afraid of the open shop. So my mother took me over one night, and we looked behind the counter. There was somebody there all right. It lay quite flat and held its breath until we had gone. I felt so much better.', 'I only wanted a corner of the duvet. It came off. Then I lost that too, and now I am cold. Is it here?'],
  'A pair of hands': ['Room four rang and room six rang, and she had the chart between her teeth. We could have held it.', ['Night shift', 'Night nurse'], 'tove',
    'She shakes them, first one and then the other. "Welcome. You take the even numbers. Room six is out of jam."',
    'The night book, page four. Man in a hood, short of breath. Says he has given it away, a little here and a little there. Chest examined, nothing found. Told to sit down and breathe out slowly. He said that was how the last one happened.', 'What I need is another pair of hands. I have said so since the autumn. Do you have a pair? Any size.'],
  'Sheep number 413': ['He counted us over the fence, one by one. Then the one in front of me stopped and looked at him.', ['Insomnia', 'Sheep number 412'], 'sverre',
    'Four hundred and thirteen. I knew it. I have been lying there with a feeling that somebody had not come home.',
    'I have never lain as well as on the floor of the open shop. A grey blanket had been tucked in round me, so thin that I could see my pyjamas through it. It fell to pieces when I said thank you. I have asked for one like it in nine shops.', 'I count them every night, and I get to four hundred and twelve. There is one more. I can feel it. Is it here?'],
  'A Saturday night': ['He had a clean shirt on, and the band began at nine. He was only going to sit down for a moment.', ['Nap', 'Armchair'], 'mads',
    'So that is what it looks like. Everybody is awake, and nobody has to be? How long does it go on? Until two? That is when I get up.',
    'I whistle on my way to work. When I pass the open shop at two, somebody in there hums along, high up and very thin. It gets as far as the third bar, forgets the rest and starts again. I have begun to wait for it. So the bread is late.', 'They all talk about Saturday night. I go to bed at seven. I must have lost mine. Do you have one?'],
  'A smile': ['He wanted to meet the beast in the churchyard. It wagged its tail and rolled over on its back, and I slipped out.', ['Black dog', 'Good dog', 'Werewolf'], 'ask',
    'Not so loud. Did anybody see it? Put it in a bag. No, a black one.',
    'The shop is open, so you cannot even break in. I wrote NOBODY CARES in the dust on the counter. The next night the last word was gone, and it said NOBODY IS COMING BACK. That is the darkest thing I have ever read. I have it on a jacket.', 'I have lost something. It was on my face for a moment. It does not matter. Is it here?'],
  'The ninth planet': ['We were nine, and I was the one furthest out. Then they held a meeting, and put their hands up.', ['Outer space', 'Planet'], 'linnea',
    'I was at that meeting. I had my hand up because I wanted to ask something. They counted it. I have never dared to say so.',
    'I can see the skylight of the open shop. The dust on it has drawn aside and left a round hole, facing east. That is where the sky turns pale in the end and spoils it all. A beginner, I thought. I left a star chart on the step.', 'There were nine planets when I took over. The street has voted, and now there are eight. Do you have the one that is missing?'],
  'An answer': ['Every evening he asks them, down there, if they are lying comfortably. I came once, just after he had shut the gate.', ['Graveyard', 'Gravestone', 'Coffin', 'Grave', 'Gravedigger'], 'rolf',
    'He holds it to his ear for a long time. Then he takes off his hat. "They are," he says. "They thank me for asking."',
    'One night a man in a hood asked my grandfather if he could get somebody up. We only put them down, said my grandfather. It was somebody who had gone down for string. He stood there until the lantern went out. You were my last idea, he said.', 'I ask them every evening if they are lying comfortably. I must have missed an answer. Is it here?'],
  'The invitation': ['They were one gold plate short, so I stayed in the drawer. Then they all slept for a hundred years.', ['Sleeping beauty', 'Spinning wheel'], 'hjordis',
    'So I was invited. Oh dear. Oh no. And I was so unpleasant at that party. How old is the girl now?',
    'The open shop is a disgrace, so one Saturday I left them a broom, as a kindness. In the morning nobody had touched it. But all the dust in there had moved up on to the top shelf, and lay close to the wall. It must be a very good broom.', 'I was not invited. There must have been an invitation. It must have been lost. Is it here?'],
  'The hat': ['The doors were closing when he felt wind in his hair. I was at home on a chair, looking like a man.', ['Coat on a chair', 'Last train'], 'selma',
    'That is Edvard\'s hat. There is a train ticket in the band. How very odd. He only went out to see to the horse.',
    'A man in a hood stopped in front of me on the stairs one night and said good evening. I had not heard that for twenty years. Was it very bad to wait, he asked. One gets used to it, I said. I was only being polite. He was so relieved.', "I am looking for a hat. A man's hat. It lay on a chair in the dark and looked like somebody. Is it here?"],
  'What she got up for': ['Something scratched at the door at night, and she got up, with her eyes shut. She forgot me on the way, and walked on.', ['Sleepwalker', 'Black cat'], 'jorunn',
    'She does not open her eyes. "The cat," she says. "I was only going to let the cat in." She turns round and goes home to do it.',
    'They tell me that I stand in the open shop at night, in the middle of the floor, quite still, for hours. I have never bought anything. On the counter somebody has written OUR BEST CUSTOMER. I would love to know what I do so well.', 'Her eyes are shut. "I got up for something," she says, "and then I lost it. Is it in here?"'],
  'The pea in a whistle': ['I was all the noise in a whistle. One night he blew too hard, for a train that nobody else could see, and I came out.', ['Ghost train', 'Last train', 'Mist'], 'einar',
    'He puts it in and blows. Two windows open. A dog sits up in the churchyard. "There she is," says Einar. He has to look away for a moment.',
    'Rule nineteen, in pencil: past the shop at the end of the quay, dead slow and no whistle. A passenger in a hood asked for it on his way out of here. He asked three times, but did not say why. It is the only place on the line where I behave.', 'My whistle has gone quiet. There was a pea in it. It was small, and it made all the noise. Is it here?'],

  'The rest of it': ['Somebody wrote with a finger on the floor: sit. I come next. Then it blew under the door, and I was rolled into a ball.', ['Dust bunny', 'Word in the dust', 'Draught']],
  'The reason': ['Somebody asked him why. He looked for me behind the old trunks up there. He had only breathed out.', ['Sigh', 'Attic']],
  'A soft click': ['He shut the door very gently, so that nothing in there would blow about. I was all that anybody heard.', ['Door ajar', 'Keyhole']],
  'A small sorry': ['He bent down and said me, as low as anybody can, to one who was asleep. Nothing moved. He left a note instead.', ['Whisper', 'Silence', 'Sleep', 'Deep sleep', 'Goodnight kiss']]
},
DEEP: ['The rest of it', 'The reason', 'A soft click', 'A small sorry'],
LINES: {
  "Shift book": [[S => S.works.tied, 'Nobody is on duty. Everything is fine.'], [S => S.works.ear && S.works.ear['three!'], 'Nothing to report. The relief has stopped for the night. We are number three.'], [S => S.got.Satellite, 'Nothing to report. The relief is on its way. They have stopped for the night.']],
  "Satellite": [[S => S.works.ear && S.works.ear['two!'], 'Goes round every ninety minutes and never gets off. You are number two. You have not told anybody.'], [S => S.works.ear && S.works.ear['three!'], 'Goes round every ninety minutes and never gets off. It says that we are number three.']],
  "Overtime": [[S => S.works.tied, 'It stopped one morning, and nobody noticed when.']],
  "Wall of lamps": [[S => S.works.tied, 'Eight of them are on. He has asked which of them is the problem.']],
  "Fuse": [[S => S.works.tied, 'Somebody went down to look at it the first evening. They have put a plate on the stairs.']],
  'Skeleton key': [[S => S.low.open, 'Opens every door in the house. The one that asked it not to has changed its mind.']],
  'Word in the dust': [[S => S.sib.night >= 4, 'It says SIT. You did.'], [S => S.got['The rest of it'], 'It says SIT. And further along: WITH ME, IF YOU HAVE FIVE MINUTES.']],
  Sigh: [[S => S.sib.night >= 4, 'Nobody was in the room. He was only tired.']],
  'Lit window': [[S => S.sib.night >= 4, 'There is one in the shop at the end of the quay. Somebody is leaning on the sill, very lightly.']],
  Draught: [[S => S.got['A small sorry'], 'Came in without a word. It has one with it now.']],
  Attic: [[S => S.got['The reason'], 'Everything you did not throw away is up here. It has stopped asking why.']],
  'Door ajar': [[S => S.sib.night >= 4, 'A bit more. More. There. So that he can find his way in.']],
  'Dust bunny': [[S => S.sib.night >= 4, 'A distant relative. It has been asked to dinner.']],
  Broomstick: [[S => S.sib.night >= 4, 'Has never once been used on a floor. Dust would like to have that in writing.']],

  'Not tired': [[S => S.back['A yawn'], 'Said with both eyes closed, in the middle of a yawn.']],
  Torch: [[S => S.back['The other torch'], 'There are two that work now. Arvid would like to have a third.']],
  'Wolf on the wall': [[S => S.back["The wolf's voice"], 'You have taken your hands away. It asks if you are sitting comfortably.']],
  'Under the bed': [[S => S.back['A corner of a duvet'], 'You jump the last metre. Somebody under there says good night.']],
  'Night nurse': [[S => S.back['A pair of hands'], 'Comes in at four to ask if you are lying comfortably. She has four hands to do it with.']],
  'Sheep number 412': [[S => S.back['Sheep number 413'], 'Looks straight at you as it jumps. Then it looks behind it, and nods.']],
  Armchair: [[S => S.back['A Saturday night'], 'Has kept the shape of a baker.']],
  'Black dog': [[S => S.back['A smile'], 'Waits by the churchyard gate, on its back. It is for Ask.']],
  Planet: [[S => S.back['The ninth planet'], 'Goes round in circles and calls it a year. The smallest one has got as far as February.']],
  Graveyard: [[S => S.back['An answer'], 'Quiet neighbours. They are lying comfortably. Rolf has asked.']],
  'Sleeping beauty': [[S => S.back['The invitation'], 'A hundred years, for the sake of one plate. The witch has sent flowers.']],
  Veil: [[S => S.back['The hat'], 'Somebody waited a long time in it. She has hung it up now, next to a hat.']],
  'Black cat': [[S => S.back['What she got up for'], 'Was let in at last. It wanted to go out again.']],

  Bed: [[S => S.got['The right side'], 'Four legs. It has been moved one metre out from the wall.']],
  Pillow: [[S => S.got['A cool spot'], 'The other side is always better. So is this one now.']],
  'Bedtime story': [[S => S.got['The moral'], 'You may not skip a page. It turns out that nobody had ever heard the last one.']],
  'Alarm clock': [[S => S.got['The end of a dream'], 'Everybody hates it. It says that she could just have opened the door.']],
  'Magic lamp': [[S => S.got['The third wish'], 'Somebody asked it something at last. It was whether the third one is still good.']],
  'Hole in the floor': [[S => S.got['The marble'], 'You dropped a marble down it in March. It has landed.']],
  'Old photograph': [[S => S.got['Aunt Inger'], 'Five sisters and a dog. The dog moved over to Inger.']],
  'Family secret': [[S => S.got['Aunt Inger'], 'Aunt Inger tells it herself now, and she does not stop at the harbour.']],
  'Night watchman': [[S => S.got['Half past two'], 'Two o\'clock and all is well. Half past two, and it still is.']],
  'Glass of water': [[S => S.got['The best excuse'], 'The last excuse of the evening. After that come the spoons.']],
  Fridge: [[S => S.got['The last slice'], 'The only light in the house that waits for you. It saw who it was.']],
  Cellar: [[S => S.got['The potatoes'], 'You no longer have to send anybody down for the potatoes. They came up.']],
  Nightmare: [[S => S.got['The trousers'], 'You ran as fast as you could. You had your trousers on, at least.']],
  UFO: [[S => S.got['The fourth farmer'], 'Three farmers saw it. The fourth one says that the seats were good.']],
  Wardrobe: [[S => S.got['The back wall'], 'It was closed when you went to bed. There is no longer any snow in it.']]
}
},
{
  // three pages that nobody has written: they ask you, and you say what it should be able to do
  BENCH: {
    'Shift plan': {
      cost: 300, make: 'Real rocket', page: 'The relief is late. If somebody could get up high enough, they could see how far they have got.',
      ask: ['What gets it off the ground?', 'What shuts tight enough?', 'Who says when?'], groups: [['Engine'], ['Fridge', 'Lunch box', 'Thermos', 'Coffin'], ['Countdown']],
      done: 'They count. Nobody in the street has ever got past one before. Then every window rattles at once, and something red goes up past the church clock and gets smaller. After eight minutes it comes down again, in the pond. Everybody asks how far they have got. There was nobody in it. Up is no trouble, says Linnea. It is the staying.',
      else: [
        [[0, 1], ['Alarm clock', 'Time clock', 'Twelve strokes', 'Grandfather clock', 'Fire alarm'], 'It said when. It had not said that it was going to. Mads has no eyebrows, and two hundred buns were done in a second and a half.'],
        [[0, 2], ['Wardrobe', 'Toy chest', 'Tent', 'Under the bed', 'Duvet'], 'It held for as long as it stood still. What was in it is lying all over the churchyard now, and Rolf has been out with a basket.'],
        [[1, 2], ['Bonfire', 'Matchbox', 'Giant', 'Magic lamp', 'Broomstick', 'Falling star'], 'They counted all the way down. It sat there and glowed. It is the best stove the street has ever had, and half the street has moved its chairs over.']
      ]
    },
    'Star chart': {
      cost: 600, make: 'Satellite', needs: 'Real rocket', page: 'One of Linnea\'s stars goes round. She says it is falling like everything else. It just misses, every time.',
      ask: ['What takes it up there?', 'What does it hear with, and say it again?', 'It is dark. What does it look with?'], groups: [['Real rocket'], ['Wireless'], ['Eyes in the dark', 'Black cat', 'Night watchman']],
      done: 'It goes up, and this time Linnea has told them how hard to throw it. It falls and falls, and there is no ground where it was going to land. After ninety minutes it comes up behind the church, a little tired, and goes over the street without a sound.',
      else: [
        [[0, 1], ['Lantern', 'Torch', 'Lit window', 'Magic lamp'], 'It shone down so brightly that all it could see was people with a hand over their eyes.'],
        [[0, 2], ['Mother', 'Night nurse', 'Good dog', 'Keyhole', 'Echo', 'Little brother'], 'Halfway up it heard that room six was out of jam. It turned round.'],
        [[1, 2], ['Hill', 'Stairs', 'Attic', 'Giant', 'Broomstick', 'Old house'], 'It is as high up as you could get it. It can hear the whole street from there, and the street can hear itself. Three people have moved.']
      ]
    },
    'Wall of lamps': {
      cost: 900, make: 'Network', needs: 'Hold music', after: S => !!S.works.street, wait: 'There is a question on the page, and Arvid is standing in front of it.', page: 'Number three. That can take a while. In the meantime somebody ought to mind what is minding things.',
      ask: ['What can see all of them at once?', 'How do they get hold of each other?', 'What keeps count of who has said what?'], groups: [['Satellite'], ['Telephone'], ['Calculating machine']],
      done: 'It is finished, and nothing happens. Then one of the lamps on the wall comes on. Sverre has sat in front of it since he was nineteen, and so did his mother. He says excuse me to it.',
      else: [
        [[0, 1], ['Shift book', 'Shift plan', 'Diary', 'Good book', 'Star chart', 'Crossword'], 'All of it was written down, very neatly. Then somebody had to sit up and read it.'],
        [[0, 2], ['Whisper', 'Echo', 'Knock', 'Scream', 'Little brother', 'Footsteps'], 'They got hold of each other by shouting. The whole street knows by now what the churchyard thinks of the bakery.'],
        [[1, 2], ['Night watchman', 'Lantern', 'Lit window', 'Hill', 'Attic', 'Man in the moon'], 'It works as far as the corner. After that Arvid has to run.']
      ]
    }
  },
  NOTYET: ['They would like to ask you something, but not yet. They have not agreed on what it is.', 'There is a question on the page, and somebody has put a cup on it.', 'First the other thing, says the page. It does not say which.'],
  HITS: ['None of the three. They wrote them down all the same, and thanked you.', 'One of the three will do. It has been given a chair.', 'Two of the three. Somebody has begun to hammer.'],

  DEAD: {
    Satellite: { "Giant's bowl": 'Twelve metres across, white, up on the hill. He did not finish his porridge.' },
    Network: { 'Wall of lamps': 'Four hundred small lamps, all of them out, and a man in front of them with a pencil.' }
  },
  BEFORE: { 'Real rocket': { 'Outer space': 'Weighs nothing. The lid came off, and it is still falling.' } },
  EVEN: 'Fairy lights+Night shift,Fairy lights+Night watchman,Fairy lights+Shift plan,Fairy lights+Uniform',

  // the street: who sits where, what can take their place, what they say, and what it does to everybody
  OWED: [60, 220, 500, 800, 1100, 1400],
  POSTS: [
    { id: 'ward', who: 'tove', want: 'safe', at: [22, 47], ask: 'Somebody has to sit in room four, so that it is not alone. It need not say anything.',
      owed: 'Since she came on. She has taken off the lunches herself.', on: '{X} is sitting in room four. Room four has been told that it is a relative.',
      rest: 'I am not going to sleep. I am only going to see if the ceiling is clean.', dark: 'It is clean, says Tove from down there.',
      bad: { sleep: ['wake', 'It nodded off at ten past three. Room four has been sitting up with it since. It needs something that keeps it awake.', 'They have agreed to take turns. Room four takes the first half, and then the second.'],
        pet: ['eat', 'It is lying in the bed. Room four is on the floor. It will only get down for food.', 'It got down, ate, and got up again on the other side. There is room for both.'],
        any: ['light', 'Room four says there is somebody in there in the dark, breathing and looking at him. Could he see who it is?', 'He has seen it now. He has asked if it could look a little to the left.'] } },
    { id: 'oven', who: 'mads', want: 'warm', at: [16, 73], ask: 'The oven must not go out. My grandfather lit it. Somebody has to sit by it and be warm.',
      owed: 'Two hundred buns a night, at time and a half. The half is paid in buns.', on: '{X} is sitting by the oven. It has been given an apron.',
      rest: 'I will just sit down on the flour for a moment. Nobody sits on flour for long.', dark: 'He is lying on the flour. It went up round him, and now it has come down again.',
      bad: { sleep: ['loud', 'The dough has been put to bed. It has got the window open and is on its way down the street. It needs a fright.', 'It heard that, and sat down. The loaves are flat this week. They are easier to get under the door.'],
        safe: ['trouble', 'It is so careful that it opens the oven every other minute to see if the bread is all right. The bread is not all right. Give it something else to think about.', 'It has been busy for an hour, and the bread has risen. Nobody has asked what it was busy with.'],
        any: ['sleep', 'It is warm in the bakery, and word has gone round. There are thirteen people in there with their shoes off. They need somewhere else to lie.', 'They have moved. One of them took a loaf as a pillow.'] } },
    { id: 'line', who: 'einar', want: 'loud', at: [60, 74], ask: 'The train goes out at twenty to six to fetch the relief. Somebody has to blow the whistle, or it does not leave.',
      owed: 'He has written down every minute that he was late, and taken it off. It came to four minutes.', on: '{X} has been given the whistle, and has tried it. Half the street has its boots on.',
      rest: 'I lie down with my cap on. Then it is not lying down.', dark: 'The last thing to go out was the brass on his cap.',
      bad: { scary: ['safe', 'The train went seven minutes early and did not stop at the bridge. It is standing in a wood with its lamps off. It wants to feel safe.', 'It came home backwards, so as to see what was behind it.'],
        trouble: ['write', 'The train has gone out nine times since Tuesday and come home empty nine times. Somebody will have to put down in writing when it goes.', 'It is on the wall now, and the train goes by it. It slows down to read.'],
        any: ['quiet', 'The churchyard has complained about the whistle. It is not Rolf who has complained.', 'It blows it behind the shed now, with a scarf in it. The train listens for the scarf.'] } },
    { id: 'yard', who: 'rolf', want: 'quiet', at: [86, 60], ask: 'I stand in a hole, and people come and tell me things. You cannot sit down in a hole. Somebody has to sit on the wall and not say anything.',
      owed: 'He has not asked for it. Somebody had put the bill in his hat, in very old handwriting.', on: '{X} is sitting on the wall. A widow has already told it where the money is.',
      rest: 'I have stood in a hole for thirty years. I would like to know what it is like to lie next to one.', dark: 'Leave the gate, says Rolf. They like to have it ajar.',
      bad: { scary: ['safe', 'They are up on the wall. All of them. They say there is something down there in the dark with them.', 'They have gone down again. The oldest went first and called up that it was all right.'],
        pet: ['eat', 'It has found a bone, and it is proud of it. So was the owner. It wants something else to eat.', 'He has got it back. There are tooth marks in it, and he shows them to people.'],
        any: ['write', 'It listens so well that they tell it everything. Two of them have found out that they were married to the same man. Something has to be put in writing.', 'It is in writing. They have him every other week.'] } },
    { id: 'phone', who: 'ask', want: 'wake', at: [41, 61], ask: 'There is a phone in the porter\'s lodge. It has never rung. Somebody has to sit there in case it does.',
      owed: 'He says that he does not care about the money. He has counted it.', on: '{X} is sitting in front of the phone. It has not taken its eyes off it.',
      rest: 'I am asleep already. You can go.', dark: 'He said good night. Then he said that he had not.',
      bad: { scary: ['pretty', 'It said good evening in that voice before the phone had rung. Now the phone will not come out of the drawer. Put something nice in front of it.', 'It has come out. It is standing with its back to the room.'],
        trouble: ['quiet', 'It has got tired of waiting, and rings people up instead. One number after the other, and it lets each of them ring for five minutes.', 'It has put the receiver down. It says that there was somebody breathing at one of them.'],
        any: ['sleep', 'It has begun to hear it ring. It has written down twelve messages. They are all from itself.', 'It has been to lie down. Nine of them were nothing important.'] } },
    { id: 'dome', who: 'linnea', cost: 300, want: 'travel', at: [80, 40], needs: 'Satellite', ask: 'It comes over every ninety minutes and looks down on us. Somebody ought to look back. It has to be somebody who does not mind moving.',
      owed: 'It is for the chair. This is the third.', on: '{X} goes from window to window with it. There is a path in the dust already.', dark: 'She has no lamp to put out. It has been out since she got the job.' },
    { id: 'wall', who: 'sverre', want: 'light', at: [56, 48], ask: 'There are four hundred lamps, and somebody has to see that they are all out. It is dark in there, so it has to bring its own.',
      owed: 'His, and his mother\'s. She never came down to sign for it.', on: '{X} has the chair now. Sverre stood behind it for an hour, in case.',
      rest: 'I count when I lie down as well. I cannot help it. Four hundred and twelve.', dark: '{N}, says Sverre. He waits for somebody to take the next one.',
      bad: { pretty: ['scary', 'People come in the evening to look at it. Nobody is looking at the wall. They need to be sent home.', 'They went home all at once. One of them is still behind the wall, and says that it is nicer there.'],
        hot: ['quiet', 'It crackles. Sverre says that this is how a lamp sounds before it comes on, and he has been up nineteen times. Something quiet.', 'He listened for an hour and lay down again. He is a little disappointed.'],
        any: ['write', 'It saw one come on. There is a form for that, and nobody has ever filled it in.', 'It is filled in. Under cause it says: somebody opened the door.'] } }
  ],
  // what it hears. Each letter has its place on the path across the sky
  EAR: [
    { id: 'gate', text: 'You have arrived. You have arrived. You have arrived.', after: ['Arvid puts out the cups. Somebody has arrived, and it has said so three times.', 'Einar goes out to look. In a field there is a small tin hut on four wheels with a birch up through the roof. It is still saying it. He shuts the door, so that it can have some peace.'] },
    { id: 'egg', text: 'There is one egg left. Shall I order eggs? There is one egg left.', after: ['Mads has said yes four times.', 'He puts a tray of thirty outside the door in case somebody comes for them. In the morning there are thirty.'] },
    { id: 'mum', text: 'Reminder. Today at three. Ring Mum.', after: ['It does not say whose. At three Tove goes down to the lodge and lifts the receiver.', '"Hello, Mum," she says. She waits a little, and says that she is eating properly.'] },
    { id: 'three', text: 'You are number three in the queue. Please hold the line.', make: 'Hold music', after: ['There is a tune after it, four bars long. Then it is the same four bars.', 'The captain says that they were number four at sea. The whole street gets dressed.', 'Nobody asks what it is a queue for.'] },
    { id: 'two', text: 'You are number two in the queue. Please hold the line.', when: 'tied', after: ['It is quiet in the street. Nobody hears it but you.', 'You hold the line.'] }
  ],
  EARLIGHT: 'It is too light down here for the rest of it. The meter gives you your coin back.',
  // the first thing it sends
  ABOVE: ['The first thing it sends down is a picture. It takes forty minutes, one line at a time.', 'It is dark. Sverre turns it the other way up. It is still dark.', 'Then Linnea finds a light, and then another one. There are four, and they are a long way apart. "That one is us," says Einar.', 'There is a fifth, by the sea. It is brighter than the four together. It goes up a hill in rows.', 'Sverre counts it through the glass. One thousand four hundred and twelve.', '"That is them," says Tove. "That is the day shift. They have stopped for the night." She puts on coffee.', '"They will be tired when they get here," says Einar. "It would be nice if it minded itself by then."', 'The captain has read the paper over your shoulder. He asks if anybody needs a hand with the cups.'],
  // the door, the first evening
  RELIEF: ['A nurse is standing in the door with her coat on.', '"Are you the relief?" she says. "You are late. It does not matter. Everybody is."', 'She looks at the shelf, and at you, and takes her coat off again. "Well," she says. "You are here now."'],
  // money from the other tills
  FETCH: { ask: 'The captain says that there is money lying in the tills in the city and at sea, and that nobody is using it. He can fetch half. For three coins there you get one here. He says it is the weight. He will not touch the one at home. Somebody counts it, he says.', go: 'Let him fetch it', away: 'He has rowed. He took the big bucket.', back: 'The captain puts the bucket on the counter. {n}. He rowed home with it between his knees.' },
  ERRANDS: [
    { p: 'sverre', want: 'Countdown', when: S => S.got['Sheep number 412'], pays: 50, text: 'I count sheep, and then I nod off. That is not allowed on duty. How do you count to stay awake?', yes: 'The other way. Of course. Four hundred and twelve. Four hundred and eleven.', news: 'Has got down to three. He does not like the look of what comes next.' },
    { p: 'tove', want: 'Lunch box', when: S => S.got['Shift plan'] && S.got.Fridge, pays: 60, text: 'My sister eats out of her coat pocket. I want something with a lid. One that shuts, so that it can fall down the stairs.', yes: 'That shuts. You could fire that out of a chimney.', news: 'Threw it down the stairs. The cheese had not noticed.' },
    { p: 'linnea', want: 'Star chart', when: S => S.got['Real rocket'], pays: 90, text: 'One of them moves. I have not told anybody. I want it on paper, so that it is not only me.', yes: 'There. And an hour and a half later, there. It goes round.', news: 'Has told somebody. She told Einar. He asked if it was on time.' },
    { p: 'sverre', want: 'Wall of lamps', when: S => S.got.Satellite, pays: 130, text: 'My wall is coming down on the left. It has never shown anything, but I would like it to be hanging straight if it does.', yes: 'Straight. Now it can come.', news: 'Has sat in front of it for nine hours. His neck is better.' }
  ],
  // where things stand on the street: per cent from the left, from the top, and how wide
  VIEW: [['Giant\'s bowl', 66, 31, 13], ['Real rocket', 84, 55, 10], ['Full moon', 16, 24, 9], ['Last train', 63, 77, 16], ['Black cat', 29, 80, 5], ['Sheep number 412', 74, 62, 6], ['Bonfire', 52, 92, 7], ['Moth', 50, 50, 4]],
  // the words of the page
  STREET: {
    sign: 'The street',
    lead: ['There is a lamp in every window. Linnea says that she has seen two stars since she was small. One of them was room nine.', 'One window is dark. Linnea has found a star. She has written down the time.', 'Two windows are dark, and nineteen on the hill. They only wanted to see somebody else go first. Linnea has twelve now. She had been told there were nine.', 'Three. There is something long and pale across the sky. Linnea has cleaned the lens twice, and it is still there.', 'Four. Linnea has stopped counting, and started again in a larger book.', 'Five. People stop on the corner and look up. They ask each other who put them on.', 'Six. You can see your own feet by them. Linnea has come down to ask if anybody else can see this.'],
    missing: 'Six. You can see your own feet by them. The first one she found has not come back. Linnea has written down the time.', later: 'It is on its way, she says. It has a long way to come.',
    busy: ['{P} lifts one hand. The other one is minding the lamp.', '{P} nods at you. {He} is on duty, and has to go on nodding.', '{P} cannot come to the window. {He} is standing in it.'],
    settle: 'To settle the overtime', left: '{P} sits down on the step, coat and all. It will be a bit more next time, {he} says. That is how it is with overtime.', poor: 'It says in the book what is owed. You count what you have. So does everybody else.', waits: 'Somebody is still standing in the door with a coat on. Find them something first.', none: 'You hold up the {x}. {P} looks at it kindly, and stays where {he} is.',
    thumb: 'Put your thumb on the wheel. Gently. If I notice, I get up.', off: 'You may let go. I will not notice that.', stir: ['I was not asleep.', 'Is it six?', 'Who is there?', 'I was only resting them.', 'Is it the relief?'], up: '{P} gets up, puts the lamp on and makes coffee. The oil is {n}.',
    helps: ['Sverre has tied one for you. "I have had a good deal of time to look at them," he says.', 'Sverre has tied four of them. It was no trouble, he says. He was up.'],
    own: ['Your own shop, from the outside. You had not thought that it was so small.', 'The blue bead is still there. Somebody has wiped the glass.'], arvid: 'Arvid is lying on the bench with his eyes open. He has got as far as four hundred and twelve, and begun again.',
    help: ['When {he} breathes out, down. When {he} breathes in, keep still.', '{P} turns it half way down for you. "You may have the rest."', '{P} puts it out. "You look tired," {he} says.'],
    calm: '{X} is on the chair by the bed. The lamp has been turned down a little already.', restless: '{P} has had your {x}. You can hear it from the stairs.',
    before: 'They have all got up again. They are standing at their windows with their lamps on, and they would like to know who minds whom.', who: 'I will lie down when I know who has me.',
    self: 'It says that everything is fine.', two: 'At ten past two they both nodded off. Each of them has written that the other one was awake.', short: 'It went well for as long as it lasted. Then {a} thought that {b} had it.', loose: 'Nobody has {a}. {A} has not said anything about it.', wall: 'There is a house in between. From there you cannot even see the smoke.', ring: 'It goes round once, and comes back to where it began. Then it goes round again.'
  },
  // the shift that is always signed for
  SHIFT: {
    page: ['Night 1. Got up. The church clock says four minutes past two and it is dark, so we are late. No current. Somebody has gone down to look at the fuse. The day shift were still in their chairs with the lamps off. We said that they could go home. In five minutes, they said. Relief due at six.', 'Night 2. Relief late. Stayed on.', 'Night 3. Relief late. Stayed on. The one with the fuse is not up yet.', 'Night 41. Relief late. The clock still says four minutes past two, so it cannot be long. In the meantime we go by the train.', 'Night 7 019. Took over the pencil from Mother. Relief late.', 'Night 16 803. Took over the pencil. It is a new pencil. Relief late.', 'Night {n}. A shop has come. We asked if it was the relief. It did not say no. The night was signed for before we got to it. The page is damp.'],
    first: ['The shop. 23.40 to 06.00. 40', 'You were asleep when you came, the captain said so himself. Who signed for you, then? And who got the forty?'],
    row: 'The shop. {from} to {to}. {c}', sign: 'Where the name should be there is a ring of damp, as when somebody breathes on a window.',
    selma: 'There is somebody on the list who is paid every night, and nobody has ever seen him. I have never been paid. One does notice.', flour: 'Selma has strewn flour on your floor. Whoever it is has feet, she says.', floor: 'The floor is clean. The flour is back in the bag, and there is a peg on it.', sure: 'Then there has been nobody here. That settles it.',
    strike: 'Strike it out', stand: 'Let it stand', struck: 'You draw a line through it. It is dry by morning.', stood: 'You let it stand. Selma walks through you on her way out. Then she comes back and does it once more.', back: 'Write it in again', again: 'You write it in again. The line you drew has gone faint, as if somebody had tried to rub it out so that you would not have to.',
    paid0: 'Nobody minded the shop while you were gone. There was nothing in the till for it.', lamp: 'Nobody minded the shop while you were gone. The lamp was on.'
  },
  // your own window
  OWN: ['There is one more. It is yours.', 'You put it out when you left. You always do. There is nobody in there.', 'It comes up again under your thumb. It does it about as hard as you do.', 'You let go. Now it goes down by itself, to a blue bead at the bottom of the glass. It is just enough to find the way in by.'],
  // Arvid and the lamp
  LAMP: {
    ask: ['Arvid has walked past you nine times this evening. Now he stops.', '"I do the whole street from ten to six," he says. "It has gone very dark lately. It was all right before, when they were up."', '"I would like a lamp," he says. "One so big that there is no more night. Then nobody would have to go round."', 'He has collected for it. There is {n} in his cap. Ebba has put in a tooth.', 'You know how to do it. You knew before he had finished. You have lit a whole city.'],
    title: 'A lamp so big that there is no more night.', parts: ['Electricity', 'Hall mirror', 'Mast'], pays: 'It costs nothing. He pays {n}.', small: '"Will it be seen from the dome?" Linnea',
    build: 'Build it', no: 'No', oil: 'He wants the money for the oil. You do not know what oil costs for that one, so you give him all of it.',
    built: ['It is no trouble at all. It takes you a quarter of an hour.', 'You light it. There is not a shadow left in the whole street. You can see that the church needs painting.', 'Arvid takes off his cap. "Oh," he says. "That is nice."', 'Then a window comes on. Tove is standing in it. Then the bakery. Then all of them.', 'Linnea has come out on her steps in her coat. She looks up for a long time. There is nothing there. She asks you what you have done with them.', 'Nobody lies down. At four they come out and ask who is on duty, and all of them are.', 'At ten to five Arvid comes with his blanket and lies down on the bench beside you. "Could it be a little less?" he says.', 'It is a very big wheel. He breathes out, and you turn.'],
    kept: ['You press it. Nobody has seen that button before, and it is a little stiff.', 'Arvid nods for a while. "No," he says, to hear how it sounds. "No. All right."', 'He carries the cap back from door to door. It takes an hour, for everybody wants to know what you said.', 'Then he is there again, with a blanket. "Could you stand here for a bit, then?" he says.', 'You stand there. He lies down on the bench, only to try it, and puts his own lamp on the ground between you. He breathes out, and you turn.'],
    after: ['It is out. He has your sleeve.', '"Is that all right?" he says. "What is that, all that up there?"', 'He counts them as far as he can. Sverre has taught him up to four hundred and twelve.', '"There are quite a lot of them," says Arvid. "Who looks after it?"'],
    grips: ['"Is that all of it?"', '"Is that all of it now?"'],
    page: ['A lamp so big that there is no more night. Arvid. Not built.', 'A lamp so big that there is no more night. Arvid. Built, and turned down the same night.']
  },
  // nobody is needed, and Sundry comes to look
  NETWORK: {
    held: ['Tove\'s lamp sinks a little, and nobody is turning it.', 'Then the bakery. Then the line.', 'You are standing with your thumb in the air.', '"They need nobody now," says Einar. He takes off his cap. Then he puts it on again.'],
    sundry: ['The captain has brought somebody. It is Sundry, and he is in his slippers. He says that he only came for the ride.', 'He looks at the wall. He looks at the wire, and the dome, and what comes over the church every ninety minutes. He looks for so long that the captain sits down.', '"How many?" he says. He holds up one finger.', 'You nod.', '"One was never the trouble," says Sundry.', 'He counts it. It is one. He counts it again.', 'Then he sits down on the step with his back to it, and asks if anybody has some string.'],
    chair: ['There is a rule about everything that minds itself. Somebody has to sit up with it.', 'There is one chair left. They take turns. It is Tove tonight, and she has had nine coffees.', '"It does everything by itself," says Tove. "It only needs somebody in it."']
  },
  SEES: { ward: ['phone', 'wall', 'oven'], phone: ['ward', 'oven', 'street'], wall: ['ward', 'dome', 'line'], dome: ['wall', 'yard'], yard: ['dome', 'line', 'street'], oven: ['ward', 'phone', 'street'], line: ['wall', 'yard', 'street'], street: ['oven', 'phone', 'line', 'yard'] }
},
{ name: 'The night', short: 'Night', to: 'the night', from: 'the night', FIRST: ['arvid', 'light'],
  TOW: { from: 'sea', need: 90, cost: 1200, wants: ['Engine', 'Telephone', 'Wireless', 'Calculating machine'], after: S => S.seen.word && S.seen.queue, say: 'It is not far. You just have to sit still until it gets there. He will say when.',
    not: 'He says that they are going to ask you for something up there, and that you have not made it yet. He does not know what it is called.', wait: S => S.seen.word ? 'There is one voice on your wireless that you have not heard out. He says that it is rude to leave in the middle.' : 'He would like to see everybody home first. After that he has all night.' },
  LEAVE: [null, ['Pillow', 'Duvet', 'Teddy bear', 'Blanket fort', 'Clean sheets', 'Slippers', 'Pile of clothes', 'Armchair', 'Cradle', 'Bed'], ['Sunshine'], null] }
));
