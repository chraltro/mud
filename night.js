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
  ["Night shift",30,"This one walked aboard by itself with its lunch box under its arm."],
  ["Child",90,"It's a small warm one that asked the captain all the way over if he was the relief."],
  ["Woods",190,"Something's just stepped on a twig in there, a long way from the lid."],
  ["Once upon a time",330,"Don't disturb the captain, who sat down to see what was in it when we cast off."],
  ["Fridge",480,"It's from the city and it came unplugged in the hold, but the light's still on. The captain keeps opening the door to see if it goes off."],
  ["Gravestone",750,"It takes two to lift. The captain laid it face down when he'd read the name on it."],
  ["Moonlight",1250,"Put something under it that you'd like to look better, it leaks."],
  ["Outer space",1900,"It weighs nothing at all, although the lid fell in on the way over and hasn't landed.","Real rocket","The captain can't fetch that one with a boat, because he'd have to go straight up."],
  ["Spell",2700,"Please don't read the label aloud, because the captain's only just got over it."],
  ["Midnight",3700,"The captain can't decide whether he delivered it yesterday or today.","Satellite","The church clock's no help to him, so he's keeping it until there's something up there that comes over on time.", S => S.works.tied ? 900 : 3700, 'The captain\'s tired of falling over it and wants it off his boat, so it\'s cheaper now. He\'d like to be there when you open it.']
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
Dark|n_hour|#1b2145|#3c4a86|scary,sleep||All along the street, from the quay to the churchyard wall, at every hour so far.|a round dark blue blot of night with two small stars and a soft wobbly edge
Silence|n_sound|#dfe6ee|#93a5b8|quiet,sleep||Between rounds only, in soft shoes and with no keys in the pocket.|a grey stone garden statue of an old man holding one finger to his lips
Lamplight|n_light|#ffcf5a|#b5762a|light,warm,safe||Gets to the foot of the bed and no further. Turn it down between rounds.|a brass table lamp with a green shade throwing a warm yellow cone of light
Bed|n_sleep|#a9703f|#f3ecdc|sleep,warm||Long side to the wall. Make it every evening, slept in or not.|a small wooden bed with a white pillow and a blue cover
Pitch dark|n_hour|#0f1226|#2c3358|scary,sleep|Dark+Dark,Shadow+Shadow,Cellar+Dark,Cave+Dark,Dark+Blackout|As in the cellar. One hand on the wall and small steps.|a square black wooden box with its lid open and only blackness inside
Creak|n_sound|#a9703f|#6b4a2c|scary,wake|Dark+Silence,Silence+Stairs,Silence+Old house,Silence+Loose floorboard,Silence+Rocking chair,Footsteps+Stairs,Footsteps+Old house,Stairs+Sleepwalker|Put it down to the wind, even on nights when there hasn't been any.|a brown wooden door hinge, rusty and bent, with three curved noise lines
Shadow|n_fright|#3a4060|#ffcf5a|scary,quiet|Dark+Lamplight,Dark+Torch,Dark+Lantern,Dark+Night light,Dark+Moonlight,Dark+Matchbox|One to each person, fastened at the feet, and longer the further they get from the lamp.|a small blue tin man with a long dark shadow stretching away from his feet, much taller than him
Child|n_folk|#f0b98f|#4f86c6|trouble,wake||Small, barefoot and up again. To be taken back to bed by the hand.|a small child in blue striped pyjamas holding a corner of a blanket
Dead silence|n_sound|#aab4c0|#59657a|scary,quiet,sleep|Silence+Silence,Silence+Coffin,Silence+Grave,Gravestone+Silence,Silence+Graveyard|The churchyard kind.|a church bell wrapped tightly in grey cloth and tied with string
Under the bed|n_fright|#2b2f55|#a9703f|scary|Dark+Bed,Bed+Shadow,Bed+Dust bunny,Bed+Monster,Bed+Eyes in the dark,Bed+Pitch dark,Bunk bed+Monster|Grey fluff, one slipper and a hot water bottle. The last metre's best taken in a jump.|the lower half of a wooden bed with a black gap beneath it and one lost slipper sticking out
Good book|n_sleep|#3f7a5a|#f3e6c0|write,sleep,quiet|Lamplight+Silence,Lamplight+Armchair,Lamplight+Pillow|Read until it falls on your face.|a thick green book lying open and face down like a small tent on a white pillow
Sleep|n_sleep|#5a6fb8|#e9eef7|sleep,heal,quiet|Silence+Bed,Dark+Pillow,Silence+Pillow,Bed+Pillow,Pillow+Duvet,Bed+Duvet,Bed+Bedtime story,Cocoa+Bed,Warm milk+Child,Warm milk+Baby,Child+Teddy bear,Child+Night light,Child+Goodnight kiss,Sandman+Child,Sandman+Insomnia,Insomnia+Sheep number 412,Insomnia+Warm milk,Baby+Cradle,Night light+Nightmare,Night light+Fear of the dark,Teddy bear+Bed|If you get hold of some, keep your eyes shut and don't move.|a round sleeping face with a blue nightcap and closed eyes
Fear of the dark|n_fright|#2f3768|#f0b98f|scary,wake|Child+Dark,Child+Pitch dark,Child+Shadow,Child+Cellar,Child+Under the bed,Child+Blackout,Little brother+Dark,Dark+Nightmare|Children mostly. Keep a lamp within reach of the bed.|two wide white eyes peering over the edge of a dark blue blanket
Woods|n_tale|#2f5f42|#1c3a2c|scary,quiet||Firs, standing close. The path moves about, so leave a light at the edge to come back by.|a dense clump of tall black-green fir trees with a narrow path leading in
Held breath|n_sound|#a9c4d6|#5a7a94|quiet|Creak+Silence,Creak+Fear of the dark,Footsteps+Silence,Dark figure+Silence,Ghost story+Silence,Fear of the dark+Knock,Duvet+Creak,Duvet+Monster,Duvet+Fear of the dark,Monster+Blanket fort,Child+Creak,Dead silence+Creak|To be used when there's something on the stairs, until you know whose feet they are.|a round face with puffed red cheeks and lips pressed tight
Fairy lights|n_light|#ffd45a|#3f9f6a|light,pretty|Lamplight+Lamplight,Lamplight+Fairy,Lantern+Lantern,Lantern+Fairy|Thirty of them on one string, and the wire only goes to a nail in the wall.|a looped green wire with small yellow, red and blue bulbs glowing
Night light|n_light|#ffe08a|#6aa9c9|light,safe,sleep|Lamplight+Bed,Lamplight+Sleep,Lamplight+Fear of the dark,Lamplight+Child,Lamplight+Cradle,Lamplight+Nightmare|Lamp in the shape of a mushroom, dim enough to sleep by. Goes on the side nearest the door.|a small round glowing yellow lamp shaped like a mushroom house
Heartbeat|n_sound|#c23a35|#7a2430|wake|Dark+Dead silence,Silence+Held breath,Held breath+Fear of the dark,Fear of the dark+Dead silence|Regular, a little faster on the stairs.|a red tin heart with a wind-up key in its side
Stairs|n_house|#a9703f|#d9b98a|travel|Extra step+Extra step,Footsteps+Attic,Old house+Cellar|Keep close to the wall if you don't want them to creak, and mind the runner in the middle.|a short wooden staircase with a red runner and a round knob on the banister
Deep sleep|n_sleep|#3b4f9a|#8fa3dd|sleep,heal|Sleep+Sleep,Silence+Sleep,Sleep+Duvet,Sleep+Pillow,Bed+Dead silence,Nap+Nap,Pitch dark+Sleep,Sandman+Sleep,Bed+Sleep,Sleep+Nap|Too far down for bells, knocking or crying babies.|a tiny bed at the bottom of a deep blue well, somebody asleep in it
Once upon a time|n_tale|#d9a02e|#7a3f5a|magic,write,sleep||First line of all the old ones. Slowly, from the edge of the bed.|an old brown book with a golden clasp, glowing stars and a tiny castle rising from the pages
Dark figure|n_fright|#23273f|#59618a|scary,quiet|Shadow+Silence,Shadow+Dark,Shadow+Stairs,Coat on a chair+Dark,Woods+Shadow|Stands in doorways and lets you past if you keep walking.|a tall black silhouette of a man in a hat, standing in an open doorway of pale light
Monster|n_fright|#4f8a5a|#2c4a3a|scary,trouble|Under the bed+Dark,Under the bed+Creak,Under the bed+Shadow,Under the bed+Footsteps,Under the bed+Eyes in the dark,Under the bed+Growl,Under the bed+Fear of the dark,Fear of the dark+Shadow,Pile of clothes+Dark,Under the bed+Imaginary friend|When you sweep under the bed, sweep round it and put the slippers back.|a round furry green monster with two horns, big yellow eyes and a worried mouth
Torch|n_light|#d8443a|#ffe08a|light,safe|Lamplight+Pitch dark,Lamplight+Blackout,Blackout+Father,Blackout+Night watchman|Carry it as if it worked. (The batteries are in the other torch.)|a red metal pocket torch with a wide yellow beam
Bedtime story|n_sleep|#c9452f|#f3e6c0|sleep,write|Bed+Once upon a time,Child+Once upon a time,Father+Once upon a time,Child+Good book,Father+Good book,Mother+Good book,Father+Child,Grandfather+Child,Not tired+Once upon a time,Grandfather+Once upon a time,Once upon a time+Rocking chair|Every page, please. He knows it by heart.|a red picture book lying open on a small blue cushion
Just one more|n_sleep|#e8a23a|#c9452f|wake|Bedtime story+Bedtime story,Child+Bedtime story,Little brother+Bedtime story,Bedtime story+Not tired,Bedtime story+Insomnia,Good book+Good book,Good book+Bed,Once upon a time+Once upon a time,Midnight snack+Midnight snack,Good book+Night light,Insomnia+Once upon a time,Good book+Insomnia,Good book+Not tired,Good book+Torch|Agree on a number before you sit down.|a wobbly tower of nine picture books in red, blue and yellow with a tiny hand on top
Insomnia|n_sleep|#5d6b8f|#f3ecdc|wake,trouble|Bed+Creak,Bed+Heartbeat,Bed+Worry,Sleep+Worry,Bed+Moonlight,Sleep+Mosquito,Bed+Not tired,Bed+Snoring,Bed+Howl,Sleep+Creak,Sleep+Big secret,Creak+Nightmare,Mother+Baby,Sleep+Not tired|Warm milk and the clock turned to the wall.|a man lying flat in bed with huge round open eyes, blanket up to his chin
Nightmare|n_fright|#4a3a78|#e0543a|scary,wake,trouble|Dark+Sleep,Sleep+Monster,Sleep+Dark figure,Sleep+Ghost story,Sleep+Scream,Deep sleep+Scream,Child+Ghost story,Fear of the dark+Sleep,Scream+Bed|When the legs start to run, shake the owner by the shoulder and say where he is.|a white pillow with a purple thundercloud above it and two orange eyes in the cloud
Bunk bed|n_sleep|#c9853f|#3f6fb0|sleep|Bed+Bed,Bed+Little brother,Bed+Stairs|For a pair of children. Put the one who kicks at the bottom.|a wooden bunk bed with a ladder and two blue blankets
Extra step|n_fright|#a9703f|#2b2f45|trouble,scary|Stairs+Midnight,Stairs+Blackout,Stairs+Witching hour|Count as you go down and stop at fourteen, whatever your foot says.|a wooden staircase whose bottom step hangs loose in black air with a foot reaching for it
Fridge|n_food|#eef2f4|#7fa9c0|eat,light||Lights up when the door's opened, although the plug's lying on top. Shut it properly, or we'll have sour milk.|a rounded white old refrigerator with the door open and yellow light coming out
Growl|n_sound|#5a4a5a|#c9452f|scary,loud|Monster+Dark,Snoring+Monster,Black dog+Footsteps,Black dog+Prowler,Good dog+Prowler,Woods+Eyes in the dark|Stand still until you've found out whether it's a dog or your own stomach.|a dark open muzzle with white teeth and three rumbling red noise lines
Ghost story|n_fright|#5a6a9a|#c9452f|scary,write|Dark+Bedtime story,Torch+Bedtime story,Bedtime story+Graveyard,Bedtime story+Phantom,Bedtime story+Bonfire,Bedtime story+Midnight,Once upon a time+Dark,Once upon a time+Graveyard,Good book+Phantom,Bedtime story+Nightmare,Bedtime story+Fear of the dark,Grandfather+Blackout|Not for children. Begins with a man who's only going down to the cellar for a moment.|an open dark blue book with a small white ghost rising out of its pages
Shadow puppet|n_sleep|#ffcf5a|#2b2f55|quiet|Lamplight+Shadow,Shadow+Torch,Night light+Shadow,Shadow+Lantern,Lamplight+Tent,Lamplight+Blanket fort,Torch+Child,Wolf on the wall+Lamplight|Bird and rabbit, made with both hands. (Who did the third one?)|two hands crossed at the thumbs casting a black bird shadow on a yellow circle
Not tired|n_sleep|#f28c3a|#5d86c4|wake,loud,trouble|Child+Bed,Child+Insomnia,Child+Pyjamas,Child+Just one more,Child+Nap,Midnight+Child|Usually said with both eyes closed.|a child sitting upright in a tiny bed with arms crossed and heavy half-closed eyes
Dust bunny|n_house|#a9a49c|#d9d2c4|pet,quiet|Under the bed+Lamplight,Under the bed+Torch,Under the bed+Lantern,Under the bed+Night light|Grows to about the size of a cat if the floor isn't swept.|a fluffy grey ball of dust with two long ears of lint
Rustle|n_sound|#6f8f4a|#3f5a34|scary,wake|Woods+Silence,Woods+Footsteps,Woods+Mouse,Woods+Whisper|Comes from the bush by the gate, and is either very small or very careful.|a round green bush with leaves flying off it and one bent twig
Snoring|n_sound|#7f8fa6|#c9853f|loud,trouble,wake|Father+Sleep,Father+Deep sleep,Father+Bed,Grandfather+Sleep,Grandfather+Bed,Nap+Armchair,Deep sleep+Deep sleep,Bed+Deep sleep|Turn him over on his side and shut the door between you.|a sleeping man's big red nose with a saw cutting through a log above it
Eyes in the dark|n_fright|#ffd23c|#141830|scary,wake|Woods+Dark,Woods+Pitch dark,Rustle+Dark,Rustle+Torch,Black cat+Dark,Black cat+Torch|In pairs, mostly harmless at knee height.|a black round shape with three pairs of glowing yellow eyes of different sizes
Nap|n_sleep|#c9a24a|#6f8fb8|sleep,heal|Night watchman+Sleep,Armchair+Sleep,Armchair+Father,Armchair+Grandfather,Armchair+Good book,Sleep+Night shift,Night shift+Bed,Father+Bedtime story,Good book+Sleep,Night watchman+Armchair|Twenty minutes, sitting up, with your boots on.|a man's face hidden under a folded grey newspaper that puffs upwards
Prowler|n_folk|#2b2f45|#d9a02e|scary,trouble,wake|Shadow+Creak,Shadow+Footsteps,Dark+Footsteps,Torch+Footsteps,Night watchman+Dark figure,Door ajar+Footsteps,Stairs+Dark figure|Striped jersey and black mask, last seen in the hall with his shoes in his hand.|a tiptoeing burglar in a striped jersey and black mask, shoes in one hand
Worry|n_fright|#6f7a94|#3a4060|wake,trouble|Insomnia+Dark,Insomnia+Heartbeat,Big secret+Bed,Mother+Dead silence,Mother+Insomnia,Mother+Lost child,Baby+Silence|Small as a pebble. Comes back into the shoe after you've shaken it out.|a small grey pebble with a frowning face sitting heavily on a dented white pillow
Loose floorboard|n_house|#b07d4a|#6b4a2c|trouble|Creak+Lamplight,Creak+Torch,Creak+Old house|Third from the door, to be stepped over.|a row of brown floorboards with one plank sticking up and a bent nail
Scream|n_sound|#e0543a|#ffcf5a|loud,scary,wake|Child+Monster,Little brother+Monster,Fear of the dark+Monster,Dark+Fear of the dark,Baby+Dark,Nightmare+Nightmare,Child+Dark figure,Child+Phantom,Child+Spider,Father+Spider,Bed+Spider,Child+Mouse,Father+Mouse|Child's room, most likely. Look under the bed for show.|a wide open red mouth with a wobbling tonsil and jagged yellow noise lines around it
Starry sky|n_sky|#28357a|#ffe066|pretty,light,quiet|Dark+Fairy lights,Hill+Midnight,Outer space+Fairy lights,Outer space+Hill,Pitch dark+Fairy lights|Best from the hill, with the lamp down and your back to the street.|a tall rounded slice of dark blue sky full of small yellow stars over a black hill
Whisper|n_sound|#b9c9dd|#5a6f9a|quiet|Bunk bed+Dark,Bunk bed+Big secret,Bunk bed+Not tired,Silence+Big secret,Child+Big secret,Blanket fort+Big secret|Heard further off than talking on these stairs.|a hand cupped beside a small mouth with a tiny blue curl of breath
Ceiling stars|n_light|#c6e86a|#2f3768|light,pretty,sleep|Starry sky+Bed,Starry sky+Bunk bed,Starry sky+Child,Fairy lights+Bed|Hold the lamp up to them for a minute and they'll glow until the child is asleep.|a dark blue bedroom ceiling corner with five pale green glowing plastic stars, one peeling off
Wolf on the wall|n_fright|#2b2f45|#e9d9a8|scary|Shadow puppet+Growl,Shadow puppet+Nightmare,Shadow puppet+Fear of the dark,Shadow puppet+Werewolf|Still there when you've put your hands in your pockets. Turn the lamp up.|a black wolf-shaped shadow with open jaws on a patch of flowered cream wallpaper
Cottage|n_tale|#b9633a|#4f7a4a|shelter,warm,safe|Woods+Lit window,Woods+Lamplight,Woods+Old house,Woods+Once upon a time,Bedtime story+Woods|Knock first if there's smoke from the chimney and don't eat anything off the walls.|a tiny crooked cottage with a mossy roof and smoke from the chimney between fir trees
Midnight snack|n_food|#f0c04a|#c9704a|eat,wake|Fridge+Insomnia,Fridge+Midnight,Fridge+Not tired,Fridge+Footsteps,Fridge+Pyjamas,Fridge+Dark,Fridge+Pitch dark,Fridge+Child,Fridge+Sleep,Fridge+Night shift,Father+Fridge,Prowler+Fridge|Cold chicken and a bit of cheese, eaten standing up so that it counts as being on duty.|a cold chicken leg and a wedge of cheese on a plate lit from one side
Sigh|n_sound|#c9d6e2|#8a98b0|quiet|Held breath+Coat on a chair,Overtime+Night watchman,Held breath+Held breath,Mother+Pile of clothes,Empty chair+Silence|Heard twice on the last round. Nobody was in the room.|a small pale blue cloud of breath drifting out of an empty armchair
Mouse|n_beast|#a9a098|#e9c9b0|pet,quiet|Attic+Rustle,Dust bunny+Rustle,Crumbs in bed+Rustle,Fridge+Rustle,Hole in the floor+Crumbs in bed|Grey. Comes for the cheese at about one.|a small grey mouse with round ears holding a crumb
Father|n_folk|#5f7fa8|#c98a4a|safe,loud|Prowler+Lamplight,Prowler+Torch,Slippers+Footsteps,Bedtime story+Snoring,Good book+Snoring|Checked nightshirt, glasses and a loud voice, good against most noises on the stairs.|a father with a brown beard and round glasses in a checked blue nightshirt
Gravestone|n_grave|#98a2a8|#5f7a5a|scary,quiet||Mossy and leaning, with a small bird carved on it.|a grey rounded gravestone with green moss, a small carved bird and a crooked lean
Pile of clothes|n_house|#8fa35a|#c9704a|warm|Monster+Lamplight,Monster+Torch,Coat on a chair+Coat on a chair,Coat on a chair+Pyjamas,Pyjamas+Pyjamas,Wardrobe monster+Lamplight,Monster+Night light|Leave it where it is. What's at the top is clean enough for one more night.|a messy heap of green, red and blue clothes on the floor with one sleeve sticking up
End of the world|n_fright|#c9452f|#2b1f38|scary,loud,trouble|Worry+Worry,Worry+Insomnia,Worry+Small hours,Worry+Hour of the wolf|Comes on in the small hours. Last time it was the library book.|a small blue globe cracked in two with orange fire inside and a tiny library book on top
Armchair|n_house|#4f8a5a|#8a5a34|sleep,warm|Father+Nap,Grandfather+Nap,Good book+Nap,Father+Crossword|Green, next to the stove, with the shape of whoever had it last.|a big worn green armchair with wooden feet and a deep dent in the seat
Coat on a chair|n_house|#5a4a3c|#a9835a|warm,scary|Dark figure+Lamplight,Dark figure+Torch,Dark figure+Armchair,Man in the corner+Lamplight,Pile of clothes+Armchair,Pile of clothes+Empty chair|Brown, left behind by a visitor. To be hung up.|a dark brown overcoat and hat hung over the back of a wooden chair, looking like shoulders
UFO|n_sky|#a9c4c9|#c6e84a|scary,travel,light|Outer space+Lit window,Night watchman+Satellite,Lantern+Outer space,Satellite+Grandfather|Three farmers saw it, and if you ask them you'll get three different drawings.|a round silver flying saucer with green lights and a pale beam beneath
Fairy|n_tale|#c6e8d0|#e3c45a|magic,pretty,light|Fairy lights+Woods,Fairy lights+Once upon a time,Fairy lights+Spell,Moth+Spell,Moth+Once upon a time|Smaller than in the books. Bites if the sugar's late.|a tiny glowing fairy with green dress, moth-like wings and hands on her hips
Footsteps|n_sound|#8a6a4a|#3a4060|scary,wake|Creak+Creak,Creak+Stairs,Creak+Loose floorboard,Stairs+Slippers,Dark+Creak|On the stairs, going up, with the whole house in bed.|a line of four dark shoe prints walking across pale floorboards
Ogre|n_tale|#7f9a4a|#8a5a34|scary,loud,trouble|Once upon a time+Monster,Bedtime story+Monster,Monster+Cottage,Woods+Monster|Size of a shed, with a sore toe at present.|a big green-brown ogre in a nightshirt holding one foot and hopping
Lost child|n_folk|#e9a86f|#4f7a5a|trouble|Child+Woods,Little brother+Woods,Child+Will-o'-the-wisp,Child+Last train,Child+Mist|Give her something warm to drink. (She says that it's her parents who are lost.)|a small child in a yellow coat between two huge dark tree trunks, holding a shoe
Mother|n_folk|#c98a4a|#4f8a8a|safe,heal,warm|Child+Scream,Child+Worry,Child+Nightmare,Baby+Scream|Will be in the room before the child has finished screaming.|a mother in a green dressing gown with messy brown hair and open arms
Sleeping beauty|n_tale|#e3b45a|#7fa35a|pretty,quiet|Once upon a time+Deep sleep,Sleep+Spell,Sleep+Once upon a time|Asleep for a hundred years, so dust her once a month and mind the thorns.|a sleeping blonde lady on a stone bed with green thorny vines growing round it
Sandman|n_tale|#e3c45a|#3b4f9a|sleep,magic|Sleep+Fairy,Insomnia+Fairy,Fairy+Not tired|Blue cloak, sack of sand, one pinch in each eye.|a small old man in a blue cloak sprinkling golden sand from a sack
Black dog|n_beast|#23232e|#c9452f|scary,pet|Footsteps+Growl,Eyes in the dark+Growl,Woods+Growl,Graveyard+Growl,Gravestone+Growl,Good dog+Dark|Waits by the churchyard gate and will let you by if you don't run.|a huge shaggy black dog with glowing red eyes sitting very upright
Teddy bear|n_sleep|#b98149|#6b4a2c|safe,pet,sleep|Child+Sleep,Child+Fear of the dark,Bed+Fear of the dark,Little brother+Fear of the dark,Toy chest+Child,Toy chest+Bed,Toy chest+Baby|Only the one eye. Put it back facing the door.|a worn brown teddy bear with one button eye and a patched ear
Glass of water|n_food|#bfe4f5|#6aa9d6|heal,wake|Not tired+Mother,Not tired+Father,Just one more+Mother,Just one more+Father|Last excuse of the evening. Carry it up cold and wait for the glass.|a clear glass of water with small air bubbles
Man in the corner|n_fright|#2b2a38|#6a5a4a|scary,quiet|Coat on a chair+Pitch dark,Coat on a chair+Heartbeat,Coat on a chair+Fear of the dark,Coat on a chair+Nightmare|Go over and feel it before you sit down for the night. (It was the coat.)|a hunched dark man-shape with a hat sitting in a room corner, two faint pale eyes
Little brother|n_folk|#e9a86f|#d8443a|trouble,loud,wake|Child+Child,Child+Bunk bed,Child+Baby,Baby+Bunk bed|Answer the first question and shut the door before the second.|a small grinning boy in red pyjamas hanging upside down from a top bunk
Echo|n_sound|#8fa9c4|#4a5f8a|loud,scary|Scream+Cellar,Footsteps+Cellar,Cave+Scream,Scream+Hill,Whisper+Cave,Footsteps+Footsteps|Call down to it in short words, because all it does is repeat the end of what you say.|a small tin man shouting into a round stone arch with three fading copies of his open mouth
Moth|n_beast|#b9a07a|#7a6248|pet,quiet|Lamplight+Rustle,Lantern+Rustle,Tent+Lantern,Wardrobe+Pile of clothes,Night light+Rustle|Beige, furry, always at the lamp. Leave the glass on so that it doesn't burn itself.|a fat beige moth with feathery antennae and two dark spots on its wings
Moonlight|n_light|#dce6f4|#7f94c4|light,pretty,magic||On the floor by the window at first, but it's over by the door when it's time to go home.|a pale silver-blue beam falling on a wooden floor in the shape of a window
Imaginary friend|n_folk|#a9c9e6|#e8a23a|safe,pet,quiet|Child+Empty chair,Little brother+Empty chair,Child+Echo|Has his own chair at the table, the small red one that looks empty.|an empty small red chair with a paper party hat floating above it
Bodyguard|n_sleep|#8a5a34|#c9a24a|safe|Teddy bear+Monster,Teddy bear+Dark figure,Teddy bear+Under the bed,Teddy bear+Fear of the dark,Teddy bear+Dark,Teddy bear+Nightmare|Teddy bear with a wooden sword and a saucepan on his head. On duty from bedtime.|a brown teddy bear standing at attention with a wooden sword and a saucepan helmet
Phantom|n_grave|#e9f0f6|#9ab0c8|scary|Gravestone+Shadow,Gravestone+Sigh,Graveyard+Dark,Graveyard+Midnight,Old house+Sigh,Scream+Attic|Had the house before us, and still walks about on the first floor looking for her glasses.|a see-through pale blue lady-shaped mist with hollow dark eyes and trailing hem
Lit window|n_light|#ffcf5a|#2f3768|light|Lamplight+Insomnia,Lamplight+Old house,Lamplight+Cottage,Lamplight+Midnight,Old house+Lantern,Old house+Night light|At the end of the quay, in the shop, where the lamp has no oil in it. Note the time.|a single glowing yellow four-pane window in a dark blue wall
Hole in the floor|n_house|#2b2622|#9a6a3c|scary,trouble|Loose floorboard+Loose floorboard,Loose floorboard+Footsteps,Mouse+Loose floorboard,Loose floorboard+Giant|Marble dropped down it in March. Not heard to land yet.|a jagged black hole in brown floorboards with splintered edges
Black cat|n_beast|#1f1f2a|#e8c13a|pet,scary,quiet|Eyes in the dark+Lamplight,Eyes in the dark+Torch,Warm milk+Eyes in the dark,Crone+Warm milk|Let it cross first. If it comes back, wait for that as well.|a sleek black cat with yellow eyes and an arched back
Sleepwalker|n_folk|#a9b9dd|#f3ecdc|scary|Sleep+Footsteps,Sleep+Stairs,Sleep+Door ajar,Sleep+Moonlight,Pyjamas+Footsteps,Pyjamas+Stairs,Pyjamas+Woods|Don't speak to him. Open the doors ahead of him and shut them again afterwards.|a man in a white nightshirt walking with his arms stretched out and eyes closed
Big secret|n_sound|#7a4a8f|#d9a02e|trouble|Whisper+Whisper,Whisper+Dark,Whisper+Child,Whisper+Little brother,Whisper+Diary,Whisper+Blanket fort,Imaginary friend+Whisper|On no account to be told to Mads.|a small violet box wrapped in too much string with a big padlock on it
Sheep number 412|n_sleep|#f4f1ea|#3a4060|sleep,pet|Insomnia+Insomnia,Insomnia+Bed,Insomnia+Pillow,Sleep+Insomnia|Looks straight at you as it jumps, so keep your eyes on the fence.|a woolly white sheep in mid-jump over a small wooden fence, looking bored
Cellar|n_house|#4a4f5c|#8a7a64|scary,shelter|Stairs+Dark,Stairs+Pitch dark,Stairs+Hole in the floor,Old house+Pitch dark,Old house+Hole in the floor|If there are potatoes to be fetched, offer to hold the lamp at the top of the stairs.|a grey stone cellar hatch open in a floor with steps leading down into black
Grandfather|n_folk|#a9a9a9|#7a4e2c|safe,quiet|Father+Father,Father+Old photograph,Father+Rocking chair,Armchair+Snoring,Armchair+Slippers|Leave the chair by the stove free. He used to sit there, and sometimes he still does.|an old man with white whiskers and a brown cardigan holding a pipe
Goodnight kiss|n_sleep|#d8443a|#f6d2a8|safe,sleep,heal|Mother+Child,Mother+Little brother,Mother+Bed,Mother+Sleep,Mother+Bedtime story,Mother+Nightmare|Put it on the forehead and it'll last most of the night.|a child's forehead with one red lip mark on it, eyes closed and smiling
Wardrobe|n_house|#8a5a34|#d9b06a|shelter|Pile of clothes+Pile of clothes,Pile of clothes+Old house,Coat on a chair+Old house,Coat on a chair+Pile of clothes|If it's open, and you know you closed it, close it again and lean something against it.|a big brown wooden wardrobe with two doors, one slightly open
Spinning wheel|n_tale|#9a6331|#e9dcc0|trouble,magic|Once upon a time+Cobweb,Once upon a time+Sleeping beauty,Sleeping beauty+Spell|For wool. One end is sharp and should be kept away from princesses.|a wooden spinning wheel with a sharp golden spindle and cream thread
Cold breath|n_fright|#bfdcea|#5f7f9a|scary|Phantom+Held breath,Phantom+Whisper,Phantom+Sigh,Phantom+Draught|Always on the back of the neck, so turn your collar up before you go in.|the back of a man's neck with raised hairs and a pale blue curl of air touching it
Knock|n_sound|#9a6a3c|#d9a02e|scary,loud,wake|Lost child+Lit window,Coffin+Heartbeat,Coffin+Zombie,Cottage+Lost child|Go to the door with the lamp. If it came from the cupboard, go to the door all the same.|a brown door with an iron door knocker shaped like a ring and three noise lines
Blackout|n_hour|#262b4a|#e8b23a|trouble,scary|Draught+Lamplight,Draught+Fairy lights,Draught+Night light,Fairy lights+Poltergeist|One gust took every lamp in the street at once. Matches on the shelf by the door.|an old oil lamp that has just been blown out, the wick still red, with a curl of smoke
Empty chair|n_house|#b98a5a|#e9dcc0|quiet|Armchair+Dead silence,Armchair+Coffin,Armchair+Gravestone,Armchair+Old photograph,Grandfather+Gravestone,Grandfather+Grave|We still lay the table for five.|a plain wooden kitchen chair with a folded brown cardigan over its back, alone
Howl|n_sound|#8a94a8|#ffe066|loud,scary,wake|Moonlight+Growl,Moonlight+Good dog,Black dog+Scream,Werewolf+Moonlight,Werewolf+Full moon,Werewolf+Werewolf|No use shouting until every yard in the street has had its turn.|a small grey dog on a red kennel roof, nose straight up, mouth open, three curved noise lines
Pillow|n_sleep|#f7f4ea|#8fb0d6|sleep|Bed+Clean sheets,Duvet+Clean sheets,Bed+Armchair|Goose down, a bit thin in the middle. Turn it over.|one plump white pillow with thin blue stripes and a dent in the middle
Baby|n_folk|#f6d2a8|#a9d0e6|loud,wake,trouble|Mother+Father,Mother+Heartbeat,Mother+Cradle,Child+Cradle,Cradle+Scream|Fed, dry and wide awake. Carry it up and down the landing until it gives in.|a round baby in a pale blue sleepsuit with one curl and a wide open crying mouth
Crumbs in bed|n_food|#d9a85a|#a9703f|trouble,wake|Midnight snack+Bed,Midnight snack+Duvet,Midnight snack+Pillow|Take the sheet off and shake it out of the window. The biggest bit's under the pillow.|a scatter of golden bread crumbs and a crust on a white wrinkled sheet
Old house|n_house|#7a6a8a|#ffcf5a|shelter,scary|Attic+Cellar,Attic+Creak,Cellar+Creak,Stairs+Loose floorboard,Draught+Loose floorboard,Grandfather clock+Creak|Still settling. Noises in the walls quite normal.|a tall narrow grey wooden house, slightly crooked, with one lit window at the top
Giant|n_tale|#a9745a|#5f7a9a|scary,loud,trouble|Hill+Footsteps,Hill+Once upon a time,Hill+Growl,Ogre+Ogre|If the church is missing, ask him, because he picks it up to see who's singing.|a huge man with a red beard holding a tiny church between two fingers
Wet bed|n_sleep|#e9e4d6|#7fb7d9|trouble,wake|Nightmare+Bed,Glass of water+Sleep,Glass of water+Bed,Glass of water+Little brother|Change the sheets and say nothing. They were due for a wash anyway.|a mattress hanging over a washing line with a round pale blue patch on it
Outer space|n_sky|#1a1c4a|#7a5fc0|scary,quiet||Goes in the crate with the tightest lid. Put it back on when you've looked.|a wooden crate with its lid off, full of deep violet-blue space and tiny stars
Face at the window|n_fright|#c9d6e2|#2b2f55|scary|Lit window+Dark figure,Lit window+Shadow,Lit window+Phantom,Lit window+Prowler|Draw one curtain if you're on the ground floor, and both if you're on the third.|a pale round face with wide eyes pressed against a dark four-pane window
Door ajar|n_house|#c9b08a|#ffd45a|safe,light|Creak+Draught,Draught+Old house,Prowler+Old house,Mother+Fear of the dark,Goodnight kiss+Fear of the dark|A bit more. A bit more. There, like that.|a cream painted door standing slightly open with a strip of yellow light in the gap
Rocking chair|n_house|#9a5f34|#d9b98a|sleep,scary|Armchair+Creak,Armchair+Cradle,Armchair+Poltergeist,Grandfather+Creak,Grandfather+Cradle,Cradle+Creak|Folded paper under one runner, against the rocking. (No help.)|a brown wooden rocking chair tipped backwards with a small cushion
Clean sheets|n_sleep|#f9fafc|#a9c4dd|sleep|Wet bed+Mother,Wet bed+Father,Wet bed+Bed,Wet bed+Night nurse,Phantom+Lamplight,Phantom+Torch,Lamplight+White lady|Keep the lamp close when you hang them up. In the dark they look like company.|a neat stack of folded white bed sheets tied with a blue ribbon
Magic lamp|n_tale|#e3a82e|#5f86c9|magic,light,pretty|Lamplight+Spell,Lamplight+Once upon a time,Lamplight+Silent wish,Lantern+Spell,Lantern+Silent wish|Brass, with a dent. Light it or rub it, but not both on the same night.|a golden oil lamp with a curved spout and a curl of blue smoke
Branch at the window|n_fright|#5a4a3a|#a9bcd0|scary|Rustle+Lit window,Rustle+Knock,Long fingers+Lamplight,Long fingers+Torch,Face at the window+Lamplight|Taps on the glass when it blows. Saw in the shed.|a bare crooked black branch scratching against a white-framed window
Hoot|n_sound|#8a6a45|#3a4a6a|loud,scary,wake|Woods+Moonlight,Woods+Midnight,Woods+Echo,Eyes in the dark+Echo|Comes from the big tree in the churchyard. You don't have to answer every time.|a round brown owl leaning out of a hole in a tree trunk, beak wide open, three curved noise lines
Missing hour|n_hour|#5a6fa8|#c6e84a|trouble|UFO+Sleep,UFO+Grandfather clock,UFO+Alarm clock,UFO+Midnight,Grandfather clock+Black hole,Alarm clock+Black hole|Somewhere in the middle of the night. Not to be put down as worked.|a round white clock face with one clean slice missing like a cake
Astronomer|n_folk|#3b4f9a|#d9a02e|wake|Starry sky+Night watchman,Starry sky+Insomnia,Starry sky+Night shift,Outer space+Insomnia,Outer space+Night watchman|Turn your lamp down before you go past him. It takes him half an hour to get used to the dark again.|a man in a long scarf and blue coat bent over a big brass telescope
Family secret|n_house|#7a4a5a|#c9a24a|trouble|Skeleton+Wardrobe,Big secret+Big secret,Big secret+Old photograph,Big secret+Grandfather,Big secret+Mother,Big secret+Attic,Big secret+Old house,Diary+Mother,Diary+Little brother,Whisper+Mother,Wardrobe+Skeleton key,Big secret+Wardrobe,Diary+Attic|We say that Aunt Inger spent the year at sea for the sake of the air.|a brown family portrait with one face carefully cut out of it
Poltergeist|n_grave|#b9c9e0|#c9704a|trouble,loud,scary|Phantom+Old house,Phantom+Pillow fight,Phantom+Little brother,Phantom+Scream,Phantom+Not tired|Good china in the locked cupboard. (Broken.)|a pale blue ghost throwing a plate, a spoon and a teapot in all directions
Good dog|n_beast|#3a3540|#e8a23a|pet,safe,warm|Black dog+Bone,Black dog+Child,Black dog+Midnight snack,Black dog+Teddy bear,Black dog+Slippers,Black dog+Lamplight|Let him lie across your feet when it's cold and give him the end of your sandwich.|a shaggy black dog lying on its back with its tongue out and paws in the air
Diary|n_house|#3f6fa8|#d9a02e|write|Big secret+Good book,Big secret+Pillow,Loose floorboard+Big secret|Private. Begins with a few words to Mother, who is reading it.|a small blue book with a brass lock and a pencil on a string
Word in the dust|n_house|#c9bca4|#6a5f52|write,scary|Attic+Phantom,Dust bunny+Phantom,Seance+Dust bunny|Don't wipe it off. It says SIT, and nobody has been up here for years.|a wooden shelf thick with grey dust and a wavy finger line drawn through it
Pillow fight|n_sleep|#f7f4ea|#e8a23a|loud,wake,trouble|Pillow+Little brother,Pillow+Bunk bed,Pillow+Child,Pillow+Not tired,Pillow+Pillow|Take anything with a flame out of the room before you try to get hold of the pillows.|two white pillows crashing together with feathers flying out
Grandfather clock|n_house|#8a4f2c|#e3b45a|loud,wake|Old house+Heartbeat,Grandfather+Twelve strokes,Old house+Twelve strokes,Grandfather+Heartbeat,Grandfather+Alarm clock|Key on the top, weights inside. Wind it on the first round. (Done.)|a tall brown wooden standing clock with a round face and a brass pendulum
White lady|n_grave|#f4f7fa|#8fa9c4|scary,pretty,quiet|Phantom+Stairs,Phantom+Veil,Phantom+Clean sheets,Phantom+Moonlight,Moonlight+Graveyard,Moonlight+Gravestone,Moonlight+Mist|Long dress, usually near the top of the stairs, so keep to the left when you go up.|a pale woman in a long white gown holding a candlestick, hair floating
Coffin|n_grave|#7a4e2c|#c9a24a|scary,quiet|Bed+Grave,Bed+Skeleton,Wardrobe+Grave|One size only. Measure before you promise anything.|a brown wooden coffin with brass handles, the lid slightly open
Long fingers|n_fright|#4a4038|#c9bca4|scary|Branch at the window+Dark,Branch at the window+Shadow,Branch at the window+Nightmare,Branch at the window+Fear of the dark|Round the window frame when the lamp is low, otherwise an ordinary birch.|a long thin bony dark hand with twig-like fingers reaching round a window frame
Wardrobe monster|n_fright|#6a4a8a|#8a5a34|scary,trouble|Wardrobe+Monster,Wardrobe+Creak,Wardrobe+Growl,Wardrobe+Fear of the dark|Knock before you fetch your coat. It may be wearing it.|a violet furry monster peeking out between two wardrobe doors, wearing a yellow raincoat
Draught|n_house|#c3dbe6|#7fa3b8|trouble|Door ajar+Door ajar,Door ajar+Cellar,Door ajar+Attic,Old house+Cold feet,Old house+Cold breath,Keyhole+Cold breath|Comes in by the cellar window, but there's a rolled-up sock to put along the door.|a candlestick with its flame bent flat sideways by a pale blue curl of air
Hill|n_tale|#5f8f5a|#3f6a4a|quiet|Giant+Sleep,Giant+Duvet,Giant+Deep sleep,Giant+Nap|A little further to the left than last year. Not to be camped on.|a round green hill like a sleeping back with one small tree on top
Seance|n_grave|#7a4a6a|#e3b45a|scary,magic|Phantom+Grave candle,Phantom+Knock,Phantom+Spell,Empty chair+Whisper,Empty chair+Knock|One knock means no. Keep both hands on the table.|a small round table with a purple cloth, a candle, and four hands laid flat on it
Cave|n_tale|#7f858f|#2b2f3a|shelter|Hill+Pitch dark,Hill+Echo,Hill+Cellar,Echo+Dark|Dry inside. Look for bones before you put your blanket down.|a grey rocky cave opening like a yawning mouth with a black inside
Grave|n_grave|#7a6248|#6f9a5a|scary,quiet|Gravestone+Bed,Gravestone+Sleep,Gravestone+Hole in the floor,Gravestone+Coffin,Graveyard+Gravedigger,Coffin+Gravedigger|Freshly dug. Go round by the wall when you cross the churchyard.|a fresh mound of brown earth with a plain stone and one yellow flower
Spell|n_tale|#4fae9a|#7a4a9a|magic,write,trouble||Read it out exactly as it's written. No good if you have a cold.|a rolled parchment tied with violet ribbon, teal sparks escaping from its end
Silent wish|n_tale|#ffd86a|#8fb0e6|magic,quiet|Falling star+Child,Falling star+Held breath,Falling star+Silence,Falling star+Whisper,Magic lamp+Child,Child+Satellite|Not to be said aloud, or it's used up.|a dandelion clock with small golden star seeds blowing off
Falling star|n_sky|#ffe08a|#4a6fc9|pretty,magic|Starry sky+Matchbox,Space junk+Starry sky,Ceiling stars+Draught|Left to right over the church, very quick.|a yellow star diving down with a long blue and white tail
Hall mirror|n_house|#b9d0de|#b98a3a|scary,pretty|Pyjamas+Dark figure,The other you+Lamplight,Dark figure+Uniform|Don't hold the lamp under your chin when you pass it.|a tall gold-framed mirror showing a startled man in a nightshirt
Toy chest|n_house|#c9452f|#e8b23a|pretty|Attic+Child,Attic+Teddy bear,Teddy bear+Teddy bear,Teddy bear+Old doll|Count the toys before you shut the lid, and once more after.|a red wooden toy chest with yellow stars and a ball and a tin soldier sticking out
Planet|n_sky|#c98a4a|#e9d09a|pretty|Outer space+Astronomer,Outer space+Big Bang,Starry sky+Astronomer|Round, and some way off. Ask Linnea which one it is.|a striped orange and cream planet with a wide tilted ring
Pyjamas|n_sleep|#6fa3d8|#f7f4ea|sleep,warm|Sleep+Pile of clothes,Bed+Pile of clothes,Slippers+Bed|Blue and white stripes, a button missing at the neck.|a pair of folded blue and white striped pyjamas with three buttons
Warm milk|n_food|#f9f6ee|#c9853f|sleep,warm,heal,eat|Fridge+Mother,Fridge+Night nurse,Fridge+Baby|Stand beside it while it heats. It boils over as soon as you see to the baby.|a blue enamel mug of steaming white milk
Mist|n_tale|#d6e0e6|#8fa3a9|quiet,scary|Woods+Cold breath,Hill+Cold breath,Graveyard+Cold breath,Lamplight+Cold breath|From the marsh up to the churchyard wall, with the treetops sticking out.|three flat bands of white mist lying over a dark green meadow with two treetops poking out
The other you|n_fright|#7a94b0|#2b2f45|scary|Hall mirror+Dark,Hall mirror+Midnight,Hall mirror+Held breath,Hall mirror+Spell,Hall mirror+Hall mirror|Turn the lamp down and see how long it takes him to do the same.|a gold mirror frame with a grey man inside who faces the wrong way
Attic|n_house|#a9835a|#d9cba8|scary,shelter,quiet|Stairs+Stairs,Stairs+Cobweb,Stairs+Old house,Old house+Cobweb,Old house+Old photograph|Mind your head on the beam when you carry up whatever it is that we can't throw away.|a steep triangular attic room with wooden beams, one round window and a trunk
Matchbox|n_light|#c9362f|#e9c46a|light,trouble,warm,hot|Blackout+Mother,Lantern+Draught,Blackout+Lantern,Blackout+Night light|Three left. Light one lamp and take the rest from that.|a small red matchbox half open with wooden matches, one of them burning
Alarm clock|n_sleep|#c9362f|#e9e4d6|loud,wake,trouble|Grandfather clock+Bed,Grandfather clock+Sleep,Grandfather clock+Deep sleep,Grandfather clock+Scream,Twelve strokes+Sleep|Don't touch the hands. It's set for six because the relief is due then.|a red wind-up alarm clock with two bells, jumping with small legs
Will-o'-the-wisp|n_light|#a9e6d0|#3f6a5a|light,scary,magic|Mist+Lantern,Mist+Torch,Mist+Lamplight|Stay on the path. A light out on the marsh is none of ours.|a small floating blue-green flame with a sly face above dark water and reeds
Keyhole|n_house|#d9a02e|#5a4632|trouble|Skeleton key+Old house,Door ajar+Whisper,Eye at the keyhole+Lamplight|When there's light in it they're still up.|a brass keyhole plate on dark wood with a thin beam of yellow light coming out
Tent|n_sleep|#e8a23a|#4f8a5a|shelter,travel|Woods+Bed,Woods+Duvet,Woods+Blanket fort,Woods+Sleep|Feel the ground for stones before you put it up, because there's no moving it afterwards.|a small orange tent with an open flap and a light glowing inside
Zombie|n_grave|#8fa37a|#5a4f6a|scary,trouble,wake|Grave+Alarm clock,Grave+Sleepwalker,Grave+Spell,Coffin+Alarm clock,Graveyard+Insomnia,Graveyard+Alarm clock|If one of them turns up at the gate, keep him talking and send for Rolf.|a green-skinned man in torn pyjamas stretching and yawning beside a gravestone
Werewolf|n_fright|#6b5a4a|#dce6f4|scary,loud,trouble|Full moon+Black dog,Full moon+Father,Full moon+Growl,Moonlight+Black dog,Night watchman+Full moon|Has the small room when the moon's full. The sofa's been taken out.|a brown wolf-man in torn trousers and a tie howling with his head back
Black hole|n_sky|#0f1022|#e8782e|scary,trouble|Outer space+Dark,Outer space+Pitch dark,Outer space+Hole in the floor|Don't lean over it. That's where the other slipper went.|a black round hole with a glowing orange swirl of light bending into it
Eclipse|n_sky|#1f2333|#e8c98a|scary,pretty|Full moon+Shadow,Full moon+Dark,Full moon+Pitch dark,Full moon+Blackout|Gone from one side, but it comes back by itself and needn't be reported.|a black disc covering a pale moon with a thin copper-coloured ring of light
Crone|n_tale|#5a6a4a|#3a2f4a|scary,magic,heal|Spell+Woods,Spell+Cottage,Spell+Dark figure,Spell+Black cat|Lives alone in the woods. Say you've eaten.|a bent old woman in a green shawl with a long nose, one tooth and a crooked stick
Lantern|n_light|#c98a2e|#ffd45a|light,safe,warm,hot|Lamplight+Footsteps,Lamplight+Night watchman,Night light+Footsteps|Filled, and back on its hook after Arvid had it.|a brass hand lantern with glass sides and a small yellow flame
Eye at the keyhole|n_fright|#d9a02e|#4f8a5a|scary,wake|Keyhole+Dark figure,Keyhole+Prowler,Keyhole+Child,Keyhole+Little brother|Stuff a bit of wool in the hole and go to bed.|a brass keyhole plate with a big green human eye looking straight through the hole
Grave candle|n_light|#c9362f|#ffd45a|light,quiet,hot,warm|Lamplight+Gravestone,Lamplight+Grave,Lamplight+Graveyard,Lantern+Gravestone,Matchbox+Grave|Burns for most of the night if you set it down out of the wind.|a red glass grave candle with a small golden lid and a flame inside
Full moon|n_sky|#eef0e4|#a9b0c0|light,pretty,wake|Moonlight+Moonlight,Moonlight+Starry sky,Moonlight+Outer space,Howl+Starry sky|Light enough to read by. The ward will be busy.|a big round pale cream moon with grey craters
Midnight|n_hour|#23296a|#e8c13a|scary,magic||Rule a line in the shift book and write the new date under it.|a dark blue tower clock face with both golden hands pointing straight up
Man in the moon|n_sky|#f0e9d0|#6a7a9a|safe,light|Full moon+Dark figure,Full moon+Child,Full moon+Bedtime story,Full moon+Grandfather,Full moon+Face at the window|Draw the curtain before you undress. He's got a clear view from up there.|a pale crescent moon with a kind old face, a long nose and a nightcap
Cobweb|n_house|#dfe6ee|#8a98a5|scary,quiet|Attic+Lamplight,Cellar+Lamplight,Spider+Attic,Spider+Old house,Spider+Wardrobe|Straight across the attic door, at face height.|a silver cobweb stretched in a wooden corner with one dewdrop
Cold feet|n_sleep|#8fc3e6|#f0c9a0|trouble,wake|Bed+Draught,Duvet+Draught,Pyjamas+Draught,Tent+Draught|Blue at the toes. Wool socks and a hot brick from the bakery.|two bare pale blue feet sticking out from the end of a white blanket with frost on the toes
Twelve strokes|n_hour|#d9a02e|#3b4270|loud,wake,scary|Midnight+Grandfather clock,Midnight+Alarm clock,Grandfather clock+Insomnia,Grandfather clock+Grandfather clock|Count again if you get one too many.|a big bronze church bell swinging in a small stone tower against dark blue
Big Bang|n_sky|#ffb02e|#3b2a6a|loud,scary|Outer space+Matchbox,Black hole+Black hole,Outer space+Once upon a time|Cotton wool in both ears and stand well back.|a burst of yellow, orange and white light with tiny planets and stars flying out
Veil|n_house|#f4f6f9|#b9c9d6|pretty,quiet|Cobweb+Moonlight,White lady+Draught,Wardrobe+White lady|She waited a long time in it, so ask before you move it.|a long thin white bridal veil hanging from a small ring of dried flowers
Night watchman|n_folk|#2f4a7a|#ffcf5a|safe,wake,light|Lantern+Footsteps,Lantern+Night shift,Torch+Night shift,Night shift+Footsteps,Lantern+Dark figure|Says that it's two o'clock and all is well.|a stout night watchman in a long blue coat with a lantern and a grey moustache
Cradle|n_sleep|#c9a06a|#f3ecdc|sleep|Baby+Bed,Baby+Sleep,Baby+Rocking chair|Keep one foot on the runner until she's asleep, and then a bit longer.|a small wooden cradle on curved rockers with a white blanket
Mosquito|n_beast|#5a5248|#c9362f|wake,trouble,loud|Tent+Woods,Tent+Insomnia,Tent+Sleep|Look at your arm if you can't hear it any more.|a skinny long-legged mosquito with a red belly and a very long nose
Milky Way|n_sky|#c9d0f0|#3b3f86|pretty,light|Starry sky+Starry sky,Starry sky+Warm milk,Outer space+Warm milk,Outer space+Starry sky|White streak over the whole sky, from the church to the quay.|a tilted spiral of white and pale blue stars like spilt milk on dark blue
Old photograph|n_house|#c9b48f|#7a5f42|quiet,pretty|Attic+Grandfather,Attic+Family secret,Grandfather+Uniform,The one at the back+Lamplight|Four sisters with a dog that wouldn't sit still.|a brown old photograph with a scalloped white edge showing a stiff family of four
Spider|n_beast|#3a3540|#8a6a4a|scary,pet,quiet|Mosquito+Cobweb,Cobweb+Lamplight,Cobweb+Torch,Cobweb+Rustle,Moth+Cobweb|Corner by the ceiling, to be left where it is.|a round black spider with long hairy legs and eight shiny eyes
Blanket fort|n_sleep|#d8443a|#f3e6c0|safe,shelter,warm|Duvet+Little brother,Duvet+Armchair,Duvet+Duvet,Duvet+Torch,Duvet+Bunk bed,Duvet+Child,Tent+Child,Tent+Bed,Tent+Pillow|Say the password before you go in. (It's password.)|two wooden chairs with a red checked blanket draped over them and light glowing inside
Broomstick|n_tale|#b98a4a|#6b4a2c|travel,magic|Crone+Dust bunny,Crone+Full moon,Crone+Starry sky|Not for floors.|a crooked witch's broomstick with a bundle of golden twigs, hovering
Snooze|n_sleep|#7f9ad0|#c9362f|sleep,trouble|Alarm clock+Sleep,Alarm clock+Bed,Alarm clock+Duvet,Alarm clock+Pillow,Alarm clock+Just one more,Alarm clock+Alarm clock,Bed+Nap|Rings again after nine minutes. The button can be found without opening your eyes.|a hand reaching out from under a blue duvet and flattening a red alarm clock
Graveyard|n_grave|#5f7a6a|#a9b2ba|scary,quiet|Gravestone+Gravestone,Grave+Grave,Gravestone+Grave,Grave candle+Grave candle|Shut the gate after you when you leave, because some of them wander.|three crooked grey gravestones behind a small black iron gate
Old doll|n_house|#e9dcc8|#5f7fa8|scary,pretty|Toy chest+Attic,Toy chest+Cobweb,Doll that blinked+Lamplight,Toy chest+Old photograph|Note which shelf she's on before you turn the lamp down.|a porcelain doll in a blue dress with brown curls and a crack in one cheek
Small hours|n_hour|#4a5f9a|#c9d0e6|quiet|Midnight+Insomnia,Midnight+Midnight,Midnight+Silence,Midnight+Sheep number 412,Midnight+Worry,Midnight+Baby|From about one until it begins to smell of bread.|three tiny clocks in blue nightshirts tiptoeing in a row
Witching hour|n_hour|#4a3a86|#6fc04a|magic,scary|Midnight+Hoot,Midnight+Spell,Midnight+Crone,Midnight+Black cat,Midnight+Phantom|Keep the cat in and don't lend out the broom.|a violet clock face with a witch's hat on top and crooked green hands
Bone|n_grave|#f3ecdc|#b9a98a|scary|Grave+Good dog,Grave+Black dog,Gravedigger+Good dog,Skeleton+Good dog,Graveyard+Good dog|The dog's been at it. Rinse it and give it back to Rolf.|one big cream-white bone with knobbly ends
The one at the back|n_fright|#a9987a|#3a3540|scary|Old photograph+Dark figure,Old photograph+Phantom,Old photograph+Shadow|Write it on the back if you know who he is. (Cousin?)|a brown family photograph with one extra pale blurred figure standing behind the others
Night shift|n_folk|#4a5f8a|#ffcf5a|wake,trouble||Eats dinner at three. Says good morning at six, and stays.|a tired man at a tiny desk under one lamp, head propped on his hand, big steaming mug
Doll that blinked|n_fright|#e9dcc8|#2b2f45|scary,magic|Old doll+Dark,Old doll+Spell,Old doll+Phantom,Old doll+Held breath|Once, according to the child. Face to the wall for now.|a porcelain doll's face with one eye open and the other closed, small smile
Slippers|n_sleep|#b9503a|#e9dcc0|warm,quiet|Cold feet+Father,Cold feet+Grandfather,Cold feet+Footsteps,Cold feet+Stairs,Pyjamas+Cold feet|Red check, worn at the heels, side by side under the bed.|a pair of red checked felt slippers side by side with worn heels
Last train|n_folk|#3a5a7a|#ffcf5a|travel,loud|Ghost train+Lamplight,Howl+Lantern,Hoot+Lantern|Goes out empty at twenty to six to fetch the relief, and comes back empty.|the red tail lamps of a small dark blue train leaving an empty platform
Duvet|n_sleep|#e9eef7|#5d86c4|safe,warm,sleep|Bed+Cold feet,Pillow+Cold feet,Sleep+Cold feet,Mother+Cold feet|Nothing gets through it if your feet are under as well.|a puffy blue and white checked duvet folded in half
Hour of the wolf|n_hour|#59618a|#ffd23c|scary,wake|Small hours+Growl,Small hours+Howl,Small hours+Insomnia,Small hours+Werewolf,Small hours+Wolf on the wall|Everything you've ever done wrong, in no special order. Passes.|a grey wolf with yellow eyes sitting at the foot of a small white bed
Darkest hour|n_hour|#0c0e20|#4a5596|scary|Small hours+Dark,Small hours+Pitch dark,Small hours+Dead silence,Small hours+Small hours,Hour of the wolf+Dark|Stay on your feet through this one. The next is supposed to be better.|a black clock face with no hands at all and one tiny star far down
Ghost train|n_fright|#9ac4c0|#2f3a4a|scary,travel,loud|Last train+Phantom,Last train+Skeleton,Last train+Mist,Last train+Graveyard|No rails, so stand well back when you hear it.|a see-through pale green steam locomotive with no wheels, floating
Cocoa|n_food|#7a4a2c|#f3e6c0|warm,sleep,eat,heal|Warm milk+Marshmallow,Warm milk+Pyjamas,Warm milk+Cold feet|Lift the skin off before he sees it.|a red mug of brown cocoa with a blob of white cream and steam
Skeleton|n_grave|#f3ecdc|#3a3f58|scary|Bone+Bone,Bone+Grave,Bone+Coffin,Bone+Wardrobe,Bone+Cellar|Upright, in the corner of the cellar. Dust the ribs when you do the shelves.|a small grinning white skeleton with one hand raised in greeting
Bonfire|n_light|#f28c2e|#6b4226|warm,light,safe,hot|Matchbox+Woods,Matchbox+Tent,Tent+Cold feet|Not after midnight and not near the tents. Bucket by the pump.|a small crackling orange campfire of crossed logs ringed by grey stones
Night nurse|n_folk|#f7f9fb|#4f8ac0|heal,safe,wake|Night shift+Baby,Night shift+Mother,Night shift+Warm milk|Has been on her feet all night, so get up and give her the chair.|a nurse in a white cap and blue cape holding a small lantern
Morning star|n_sky|#fff0b0|#6a7fd0|pretty|Planet+Small hours,Planet+Darkest hour,Starry sky+Darkest hour|Low over the quay, after all the others have gone.|one bright white-gold star low over a dark blue rooftop with a pale edge of sky
Hope|n_light|#ffe6a0|#5a6fa8|light,safe|Darkest hour+Lamplight,Darkest hour+Night light,Darkest hour+Grave candle,Darkest hour+Silent wish,Darkest hour+Baby,Darkest hour+Goodnight kiss|Carry it with your hand round it when there's a draught.|two cupped hands sheltering one tiny golden glowing spark
Baker|n_folk|#f9f6ee|#d9a05a|wake,warm|Small hours+Night shift,Small hours+Alarm clock,Night shift+First batch|Pays in buns if you knock on his shutters when you go past.|a round baker with a tall white hat, floury arms and a big wooden paddle
Gravedigger|n_folk|#6b5a46|#8a98a5|scary|Graveyard+Night shift,Grave+Night shift,Gravestone+Night shift|Call down before you throw any earth in. He eats his sandwiches there.|a thin man in a brown coat and flat cap leaning on a spade
Skeleton key|n_house|#c9b48f|#8a98a5|trouble,magic|Bone+Keyhole,Skeleton+Keyhole,Keyhole+Night watchman|Opens every door in the house, including one that isn't on the plan.|a long old iron key with a tiny skull as its handle
Blackbird|n_beast|#23232b|#f2a01f|pet,loud|Small hours+Branch at the window,Morning star+Woods,Morning star+Branch at the window,First light+Woods|It'll keep quiet a little longer if there's a crust on the sill.|a small black bird with a yellow beak singing on a chimney pot
Marshmallow|n_food|#f9f3e6|#b9702e|eat|Bonfire+Midnight snack,Bonfire+Child,Bonfire+Little brother,Bonfire+Tent|Take it out when it's black and blow on it before you give it to the child.|a white marshmallow on a stick, toasted brown on one side with a small flame
First light|n_hour|#ffc9a0|#5a78b8|light,pretty,safe|Hope+Morning star,Morning star+Darkest hour,Small hours+Dawn chorus|Thin and grey, low down behind the hill.|a dark blue hill with a thin peach and gold stripe of light behind it
First batch|n_food|#d98f3e|#f7efe0|eat,warm|Baker+Small hours,Baker+Dawn chorus,Baker+Midnight snack,Baker+First light,Baker+Alarm clock|Through the back door, in a paper bag, without any talking.|a tray of six golden buns steaming hot
Raven|n_beast|#1f2333|#5a6fa8|scary,loud,pet|Blackbird+Dark,Blackbird+Gravestone,Blackbird+Graveyard,Blackbird+Crone|Knows one word so far, not a nice one.|a glossy blue-black raven with a heavy beak perched on a small stone
Dawn chorus|n_sound|#f2b84b|#5f8fc9|loud,wake|Blackbird+Blackbird,Blackbird+Darkest hour,Blackbird+First light,Blackbird+Morning star|Starts with one on the church roof and then it's all of them.|five small birds in blue, brown and yellow on one branch, all singing
Morning|n_hour|#ffd45a|#8fc9ee|light,warm,safe,pretty,heal|First light+Dawn chorus,First light+Alarm clock,First light+First batch|Comes over the quay a bit at a time. Open the shutters and put the lamps out.|open white curtains with a huge golden sun rising over blue rooftops
Shift book|n_watch|#7a5a34|#efe2c4|write|Good book+Night shift,Good book+Night watchman,Diary+Night shift,Diary+Night watchman|Nothing to report. Relief late.|a thick worn brown ledger lying open, a pencil on a string, blank ruled pages, one page corner folded
Shift plan|n_watch|#e9e2cf|#3f6fb0|write,trouble|Night shift+Night shift,Night shift+Shift book,Night nurse+Night watchman|Write in the left column. The right one is kept clean for the day shift.|a wall chart on a wooden board with two wide columns, the left one full of small blue marks, the right one completely empty
Uniform|n_watch|#2c3a6b|#d9b04a|warm,safe|Night shift+Pile of clothes,Night watchman+Pile of clothes,Night shift+Wardrobe,Night shift+Pyjamas|Dark blue with brass buttons. Cut for a taller man, so turn the sleeves up.|a dark blue uniform jacket on a hanger with brass buttons, sleeves much too long
Lunch box|n_watch|#c23b34|#f0dfb8|eat|Midnight snack+Night shift,Midnight snack+Night watchman,Midnight snack+Night nurse,Mother+Midnight snack|Bread and cheese. The note in the lid says see you in the morning.|a dented red tin lunch box, open, with two cheese sandwiches and a small folded blank note
Thermos|n_watch|#2f7a5a|#d7dce2|warm,wake|Cocoa+Night shift,Cocoa+Night watchman,Cocoa+Duvet,Duvet+Warm milk,Lunch box+Cocoa|Green steel, with a cup for a lid. Filled when the shift begins, so make it last until the relief comes.|a tall dark green steel flask with a cup for a lid, one thread of steam
Ninth coffee|n_watch|#5a3a22|#f3ecdc|wake,warm|Thermos+Thermos,Night nurse+Thermos,Insomnia+Thermos,Small hours+Thermos|Thick enough for the spoon to stand up by itself. Not for anyone who's going to bed after this.|a white enamel mug of pitch black coffee with a spoon standing straight up in the middle
Time clock|n_watch|#8a6a3a|#e9e2cf|loud,wake|Alarm clock+Night shift,Grandfather clock+Night shift,Grandfather clock+Night watchman,Alarm clock+Shift plan|Card in when you come and card in when you go. The one in the slot has only been stamped once.|a wall mounted brass and wood time recorder with a slot, a paper card with one single notch sticking out of it
Overtime|n_watch|#e8a23a|#e9e2cf|trouble,wake|Night shift+Time clock,Small hours+Time clock,Morning+Night shift,Missing hour+Night shift|Running since six one morning.|a very long strip of paper tape rolling out of a small till and piling up in curls on the floor
Do not wake|n_watch|#c9b98f|#c23b34|sleep,quiet,write|Deep sleep+Night shift,Knock+Night shift,Deep sleep+Door ajar,Deep sleep+Knock|Cardboard, on a string. One on every door in the street.|a cardboard door hanger on a brass door handle, with a painted sleeping face and a red bar across it, no letters
Blackout curtain|n_watch|#23264a|#6a5aa0|sleep|Morning+Sleep,First light+Sleep,Duvet+Lit window,Blackout+Lit window|Draw it right across, and you can sleep through a whole afternoon. (They did.)|a heavy dark blue double curtain drawn shut on a brass rail, one thin line of light under it
Fuse|n_watch|#e9e2cf|#b5762a|trouble|Fairy lights+Fridge,Blackout+Old house,Blackout+Fairy lights|Don't lock the cellar, because the man who went down to look at it hasn't come up yet.|a white porcelain fuse with brass ends and a burnt brown mark across the middle
Fire alarm|n_watch|#c23b34|#d9b04a|loud,wake,scary,trouble|Alarm clock+Bonfire,Alarm clock+Matchbox,Bonfire+Scream|It goes off by itself if anything's wrong, so as long as it hasn't, nothing is.|a round red wall bell with a small hammer beside it, dust on the top
The beep|n_watch|#dfe6ee|#c23b34|trouble,wake|Fire alarm+Silence,Attic+Fire alarm,Fire alarm+Insomnia,Fire alarm+Small hours|Once a minute, somewhere in the house, though the battery was taken out long ago.|a small round white ceiling box with one tiny red lamp and three thin arcs of sound
Wall of lamps|n_watch|#3a4a5a|#7fe08a|light|Fairy lights+Night shift,The ward+Night light,Fairy lights+Night nurse,Fairy lights+The ward|Sverre's moved his chair over to the one that's on.|a wide grey steel panel with four straight rows of small round glass lamps and an empty office chair in front of it
Countdown|n_watch|#c23b34|#ffcf5a|loud,trouble,wake|Night shift+Sheep number 412,Alarm clock+Sheep number 412,Held breath+Twelve strokes,Alarm clock+Held breath|The night shift counts sheep backwards to stay awake. Stand well back before they get to one.|a brass kitchen timer with one red hand almost back at the top, three sheep jumping backwards round its rim
Crossword|n_watch|#efe2c4|#23264a|write,wake|Insomnia+Shift book,Armchair+Insomnia,Shift book+Small hours|Three generations on it. Who minds the shop, six letters. Nobody can get it.|a folded yellowed newspaper square with a black and white crossword grid, no letters, a chewed pencil stub on top
The ward|n_watch|#cfe3dc|#7aa89a|heal,safe|Bunk bed+Night nurse,Bed+Night nurse,Night nurse+Night nurse,Clean sheets+Night nurse|Tuck in the empty beds as well.|a row of small white iron beds with folded pale green blankets, seen from the side, one lamp above
Trainee|n_watch|#7ac0e0|#ffd23a|safe|Child+Night shift,Child+Night watchman,Child+Uniform,Little brother+Night shift|She gets the lamp the day she can lift it off the floor.|a small girl with wild red hair in a uniform cap that covers her eyes, both hands round the handle of a brass lamp as big as herself
Real rocket|n_watch|#c23b34|#dfe6ee|travel,loud,hot||Behind the churchyard, in a hole that Rolf dug. Mind the edge.|a tall white and red metal rocket with three fins standing in a round pit, a wooden ladder leaning against it
Satellite|n_sky|#c9ced8|#3f6fb0|travel||Goes over every ninety minutes. Linnea's pencilled the times on the back.|a small silver grey satellite ball with four thin rods and two blue wing panels
Network|n_watch|#3f6fb0|#ffcf5a|safe||There's no need to sit up, because each of them is minded by one of the others.|eight small yellow lamps joined in one ring by a thin blue wire
Hold music|n_watch|#a05aa0|#f3ecdc|loud,sleep||Four bars, and then the same four bars. The whole street can whistle it.|a brass music box with an open lid, a curl of the same three notes coming out again and again
Giant's bowl|n_sky|#f3f0e8|#9fb0c4|shelter|Giant+Midnight snack,Cocoa+Giant,Giant+Warm milk,Giant+Glass of water|Follows the satellite by itself, so don't sit in it. (It wasn't his bowl.)|a huge shallow white bowl standing on edge on a green hill top, a small ladder against it, rain water at the bottom rim
Space suit|n_sky|#f3f0e8|#c23b34|warm,shelter|Duvet+Outer space,Outer space+Pyjamas,Outer space+Uniform,Outer space+Pile of clothes|White and padded, with no quick way out of it, so go to the toilet first.|a bulky white padded suit with a round glass helmet, red stripes on the sleeves, one arm waving
Boot print|n_sky|#b9bcc8|#6a7084|quiet|Footsteps+Full moon,Footsteps+Man in the moon,Full moon+Space suit,Footsteps+Outer space|Pressed into the dust up there, size 43. It'll keep, because there's no wind to blow it away.|one ribbed boot print pressed into pale grey moon dust, small crater beside it
Star chart|n_sky|#23264a|#ffe9a0|write,pretty|Good book+Starry sky,Diary+Starry sky,Astronomer+Good book,Astronomer+Diary|All of them by name, in ink, apart from one that won't keep still.|a dark blue round paper chart with fine white star dots joined by thin lines, one dot circled in red
The dome|n_sky|#8fb0c0|#23264a|shelter,quiet|Astronomer+Attic,Hill+Star chart,Astronomer+Hill,Attic+Starry sky|An attic with the lid off, to be used in a coat.|a small round white house with an open slit in its domed roof and the end of a telescope looking out
Space junk|n_sky|#9a95a8|#6a7084|trouble|Satellite+Satellite,Satellite+Little brother,Real rocket+Satellite,Real rocket+Real rocket|Bits of satellite, mostly. Mind your fingers on the edges.|a loose cloud of small bent metal bits, screws and half a blue wing panel floating
The right side|lost|#8a5a34|#f2d06b|sleep,safe||The one by the wall.|a small wooden bed pushed tight up against a red brick wall, with a patch of yellow sunshine on the wall side
A cool spot|lost|#f4f8fb|#7fb4d8|sleep,heal||Put your cheek on it before it gets warm.|a plump white pillow with a patch of pale blue frost sparkling in the middle
The moral|lost|#e9d9b0|#3f5f8a|write||Last line in the book. Stay on the path, more or less.|an open blue storybook lying face down like a little tent, a pair of round glasses resting on top
The end of a dream|lost|#b9352c|#f4f8fb|sleep||Behind the door was her old teacher, who was also a ferry.|a small red door standing by itself on a white cloud, open a crack, golden light coming out
The third wish|lost|#4f8f6a|#7fb4e8|magic||Still good. It was put away somewhere safe and not found again.|a small green tin money box with a brass padlock, blue light and a curl of blue smoke coming out under the lid
The marble|lost|#3f8f5f|#f2c84b|pretty||You can get up off the floor, it's landed.|one big shiny glass marble with a green and yellow twist inside
Aunt Inger|lost|#c9352c|#c9b48f|trouble,loud||Back from the sea, a bit creased but not at all sorry.|a laughing old lady in a big red feather hat, cut out of a brown photograph, a thin white paper edge all round her
Half past two|lost|#c3ced8|#2b3f6b|quiet,sleep||As good as new. The church clock stopped before it got this far.|a round silver pocket watch wearing a small buttoned dark blue coat, standing and waiting
The best excuse|lost|#c3ced8|#b9352c|wake||She can't go to sleep yet, because she hasn't said good night to the spoons.|four small silver spoons lying side by side in a tiny wooden bed under a red blanket
The last slice|lost|#f7ecd0|#c9352c|eat,trouble||Marked do not touch, with a fork in it.|one slice of cream cake with a strawberry on top and a silver fork stuck straight down into it
The potatoes|lost|#9a7444|#efe6cf|eat||From October, with long white sprouts, but sound inside.|three wrinkled brown potatoes with long white sprouts, sitting close together in a small wooden crate
The trousers|lost|#6b4a30|#c9352c|warm||Ironed and over the chair, for the next time he dreams about school.|a pair of brown trousers with red braces, standing up by themselves with nobody in them
The fourth farmer|lost|#4f7ab0|#b8e04a|travel||Back safe and full of praise for the seats.|a small farmer in blue overalls and a straw hat, holding out one hand, standing in a cone of green light
The back wall|lost|#8a5a34|#eef4f8|safe||Thin board with one coat peg, from a wardrobe. Nails in the bag.|a thin brown wooden board with one coat peg, white snow blowing through a crack, a green fir twig sticking out
A yawn|lost|#e88a3a|#f7f3e6|sleep||Very catching. Keep your hand over your mouth.|a small orange kitten yawning so widely that its face is nearly all mouth, both eyes squeezed shut
The other torch|lost|#3f7f5f|#ffe08a|light,safe||The one that works, because the batteries have been in it all along.|a green metal pocket torch with a cobweb on the handle, switched on, a strong yellow beam
The wolf's voice|lost|#8b99a3|#b9352c|scary,loud||In a jam jar, deep and a little hoarse.|a glass jam jar with a red lid, a small grey wolf snout with white teeth pressed against the inside
A corner of a duvet|lost|#8fb4d8|#f7f9fb|warm,safe||Blue stripes, damp at one end from being sucked on.|one torn off corner of a blue striped duvet with white feathers coming out
A pair of hands|lost|#f4f8fb|#8fc4b0|heal,scary||Scrubbed to the elbow, which is as far as they go.|two white rubber gloves standing up side by side, filled out as if there were hands in them, fingers spread
Sheep number 413|lost|#f4f1ea|#3f8f5f|sleep,pet||Comes after 412 if he ever gets that far.|a woolly white sheep waiting patiently behind a closed green gate with her chin on the top bar
A Saturday night|lost|#1f1f2a|#c9352c|wake,loud,pretty||Unused, with good shoes and a carnation.|a pair of shiny black dancing shoes with one red carnation lying across them
A smile|lost|#1f1f2a|#f7f9fb|pretty||Used once, by accident.|a round black tin badge with a crooked white grin on it, one tooth of silver
The ninth planet|lost|#c9b89a|#5f86c9|pretty||Small and cold. Goes on the outside, after all the others.|a very small pale brown planet wrapped in a knitted blue scarf
An answer|lost|#d9b04a|#4f8a4a|quiet||It says yes thank you, apart from the damp in the spring.|a brass ear trumpet standing in a tuft of green grass with a white snowdrop beside it
The invitation|lost|#f7f3e6|#d9b04a|write,trouble||Gold edge. Never posted because they were a plate short.|a cream white envelope with a gold edge and a round red wax seal, a cobweb over one corner
The hat|lost|#2a2a33|#8b99a3|pretty,warm||Gentleman's bowler, grey ribbon. Worth going back for, or so he thought.|a black bowler hat with a grey ribbon and a small yellow train ticket stuck in the band
What she got up for|lost|#3f7f5f|#1f1f2a|pet,wake||Sits on the step outside and wants to come in.|a small black cat sitting outside a closed green front door with one paw lifted
The pea in a whistle|lost|#e3b23a|#7fb84a|loud,wake||Dried pea, very hard.|a shiny brass whistle with one small green pea sitting in its opening
The rest of it|lost|#b9b4c4|#6a6577|quiet||It says: with me, if you have five minutes.|a corked glass jar half full of soft grey dust, one finger trail drawn down the inside of the glass
The reason|lost|#8a5a34|#c9b48f|quiet||There wasn't one. The trunk's been turned out down to the lining.|an old brown leather trunk with brass corners, its lid wide open, and nothing at all inside
A soft click|lost|#d9b04a|#9a95a8|quiet||Nearly worn out from being listened to every night.|an old round brass door knob, worn very shiny, lying on a folded grey cloth like a treasure
A small sorry|lost|#5f7fb5|#c9c4d4|quiet||Only the one word, practised ever since.|a small drooping bunch of blue flowers tied with grey thread, two petals fallen off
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
    ['When I run out of things to ask for I\'ve got to go to sleep. I\'ve had all the water I can drink. What else is there?', ['Bedtime story', 'Good book', 'Night light', 'Just one more', 'Teddy bear', 'Goodnight kiss', 'Warm milk', 'Cocoa', 'Midnight snack']],
    ['It worked, and now Mother\'s asleep on my floor when she\'s meant to be at work. What\'s loud enough to wake a mother?', ['Alarm clock', 'Scream', 'Little brother', 'Baby', 'Knock', 'Twelve strokes', 'Fire alarm', 'Howl', 'Grandfather clock', 'Time clock', 'Dawn chorus', 'Big Bang', 'Real rocket', 'Giant', 'Father']],
    ['I won, and they\'ve all gone on duty, so I haven\'t got anyone to talk to. Who\'s the first one to get up?', ['Baker', 'Blackbird', 'Dawn chorus', 'Morning', 'First light']]
  ], end: 'Ebba saw the whole night. Her mother came home to breakfast and found her with one ear in the porridge.' },
  arvid: { steps: [
    ['I look after the whole street all night, and nobody looks after me. Could you spare someone? They needn\'t be big.', ['Night watchman', 'Imaginary friend', 'Father', 'Teddy bear', 'Mother', 'Bodyguard', 'Good dog', 'Night nurse', 'Grandfather']],
    ['Every night in the book says "nothing", and it looks as if I\'m not trying. What I need is a burglar.', ['Prowler', 'Dark figure']],
    ['The burglar stops at the churchyard gate, the same as me, so we need some creature that\'ll go in ahead of us.', ["Will-o'-the-wisp", 'Black cat', 'Black dog', 'Little brother', 'Good dog', 'Raven', 'Mouse', 'Sheep number 412']]
  ], end: 'Have you seen Arvid doing the rounds with the burglar, who\'s been given a whistle? Each of them says he only goes for the other one\'s sake.' },
  gunnhild: { steps: [
    ['I\'ve got both arms up for the wolf and the front row\'s asleep. What sort of story would scare the sleep out of them?', ['Ghost story', 'Nightmare', 'End of the world']],
    ['They\'ve sat bolt upright ever since. But my voice won\'t go down far enough for the giant in the next part.', ['Growl', 'Snoring', 'Ogre', 'Giant', 'Monster', 'Father', 'Echo']],
    ['The children have gone on duty, but the ones along my wall won\'t leave before the end. How should I let it end?', ['Sleeping beauty', 'End of the world', 'Morning', 'Good book', 'Once upon a time', 'Bedtime story', 'Goodnight kiss', 'First light', 'Dawn chorus']]
  ], end: 'Gunnhild reads aloud every evening now. The children sit at the front, and they\'ve been told not to turn round.' },
  grom: { steps: [
    ['I\'d like something to get in under, because the small girl on top of my bed hangs down and looks at me.', ['Duvet', 'Blanket fort', 'Tent', 'Pile of clothes', 'Clean sheets']],
    ['She was nice about it, but I\'m not scary. All I say is good evening. What sort of noise do the others make?', ['Growl', 'Howl', 'Scream', 'Hoot', 'Monster', 'Ogre', 'Werewolf', 'Knock', 'Creak', 'Rustle', 'Footsteps']],
    ['I did it. She cried, and then I did, and now she won\'t look down any more. What do you give a child who\'s sad?', ['Teddy bear', 'Mother', 'Goodnight kiss', 'Good dog', 'Cocoa', 'Marshmallow', 'Hope']]
  ], end: 'Ebba and Grom share the bed now, with him on the side by the wall. He looks underneath it every night before he dares to lie down.' },
  tove: { steps: [
    ['Room nine rings at three every night and wants a drink. Room nine\'s empty. Fill me a cup and I\'ll take it in anyway.', ['Glass of water', 'Warm milk', 'Cocoa']],
    ['He drank it up. Now he rings because he\'s scared, Kjell\'s told him that his room\'s haunted. What can I put in there with him?', ['Night light', 'Teddy bear', 'Door ajar', 'Goodnight kiss', 'Good dog', 'Bodyguard']],
    ['He\'s well. He was well before I came on duty. I\'m sending him home tonight and I need to know what runs for people like him.', ['Ghost train', 'Last train']]
  ], end: 'Did you know Tove still goes into room nine at three, though it hasn\'t rung since he left? She sits down in there and drinks a whole cup while it\'s hot.' },
  sverre: { steps: [
    ['I\'ve counted four hundred and eleven sheep since I came on, but the next one isn\'t where it ought to be.', ['Sheep number 412']],
    ['The sheep won\'t leave once they\'ve jumped. They\'re standing in front of my lamps and what they need is somewhere with grass.', ['Woods', 'Graveyard', 'Hill']],
    ['It\'s too quiet in there since the sheep moved out, so I\'d like something on the rug that breathes.', ['Snoring', 'Black dog', 'Black cat', 'Mouse', 'Good dog']]
  ], end: 'Has Sverre told you about the time he had both eyes shut at once? He tells it the way other people tell you about the sea.' },
  mads: { steps: [
    ['There\'s a girl in a window I go past on my way to work, and she looks hungry! What\'s sweet and ready before the buns are?', ['Warm milk', 'Cocoa', 'Marshmallow']],
    ['She liked it! Her break starts when mine\'s over, so I need an hour that isn\'t being used by anyone else!', ['Snooze', 'Small hours', 'Missing hour', 'Witching hour', 'Darkest hour', 'Hour of the wolf']],
    ['I\'ve baked a ring into one of my buns and I don\'t know which! I need a really big eater, they all go out at six!', ['Giant', 'Ogre', 'Monster', 'Werewolf', 'Little brother']]
  ], end: 'The girl in the window has said yes to Mads. They\'ve had to make the cake bigger, because the best man\'s the one who ate his way to the ring.' },
  ask: { steps: [
    ['I\'m moving out tonight and I\'m not discussing it. Where can you live that isn\'t home?', ['Tent', 'Cottage', 'Blanket fort', 'Old house', 'Cave']],
    ['I\'ve been moved out for hours and they haven\'t noticed. What would scare them enough that they\'d come to the window?', ['Knock', 'Scream', 'Branch at the window', 'Face at the window', 'Howl', 'UFO', 'Lantern', 'Torch', 'Falling star', 'Bonfire', 'Fire alarm', 'Monster', 'Phantom', 'White lady', 'Growl', 'Werewolf', 'Poltergeist', 'Dark figure', 'Footsteps', 'Giant', 'Prowler', 'Eyes in the dark']],
    ['My mother\'s lying in the grass as well, and according to her we get a wish if one of the stars falls down.', ['Falling star', 'Silent wish']]
  ], end: 'Ask has moved home again. He says it\'s for the time being. Some nights it\'s his mother who\'s out there in the grass.' },
  linnea: { steps: [
    ['I\'ve discovered room nine again. What\'s darker than ordinary dark, now that they\'ve all got lamps in their windows?', ['Pitch dark', 'Blackout', 'Eclipse', 'Darkest hour', 'Blackout curtain', 'Dark', 'Black hole', 'Cellar']],
    ['Now that it\'s darker I can see that all of it up there is moving away from us. I\'d like to go after it and ask why.', ['Outer space', 'Real rocket', 'Satellite', 'UFO', 'Broomstick']],
    ['I didn\'t catch up with the stars. I\'m told we have one of our own, though, a large one and quite near. When is it on?', ['Morning', 'First light', 'Morning star']]
  ], end: 'Linnea has seen it at last, and it\'s down in her book as larger than expected and much too close.' },
  rolf: { steps: [
    ['People tell me their secrets when I\'m in a hole and can\'t leave. I\'m full, so I need somewhere deep to put them.', ['Hole in the floor', 'Cellar', 'Black hole', 'Grave', 'Cave']],
    ['I said it all down there, very low, and now the grass is whispering it. I want something that eats grass.', ['Sheep number 412']],
    ['Do you know any of the dead who\'d like a talk? People have stayed away since they heard it from the grass.', ['Phantom', 'White lady', 'Seance', 'Zombie', 'Skeleton']]
  ], end: 'Most of the dead who come to Rolf after midnight only want to know if the stove\'s off.' },
  hjordis: { steps: [
    ['The other witches have cats (I sneeze). What other animal could sit on my shoulder and think I\'m doing it wrong?', ['Moth', 'Mouse', 'Spider', 'Blackbird', 'Raven']],
    ['It sits there disapproving of my bicycle because the others all come flying. I\'d better have one of what they fly on.', ['Broomstick']],
    ['They\'re all coming to me on Saturday and my husband thinks it\'s a choir. He\'ll need to sleep like a man in a fairy tale.', ['Spinning wheel', 'Sandman', 'Spell', 'Deep sleep', 'Sleep', 'Nap', 'Warm milk', 'Sleeping beauty', 'Cocoa']]
  ], end: 'Hjordis\'s husband would like to sing bass in the choir now that he\'s lain still from Saturday to Monday with his eyes open and seen the goat.' },
  selma: { steps: [
    ['They put on a cardigan when I walk through them, my dear. What could I do so they\'d understand that it\'s a person?', ['Footsteps', 'Whisper', 'Scream', 'Knock', 'Cold breath', 'Word in the dust', 'Clean sheets', 'Howl', 'Creak']],
    ['They understood, and they\'ve asked me to dinner. What could I put over my head so that they\'ll know where to pass the salt?', ['Veil', 'Clean sheets', 'Uniform', 'Coat on a chair', 'Pyjamas', 'Duvet', 'Blackout curtain']],
    ['They\'ve had a little girl and they\'ve asked if I\'d sit with her, as I\'m up in any case. What does one sit on?', ['Armchair', 'Empty chair', 'Rocking chair']]
  ], end: 'The girl lies quite still and listens when Selma sings. Have you heard it? The family tells its guests that it\'s the stove.' },
  jorunn: { steps: [
    ['I do my rounds with my eyes shut to save oil, and by now I\'ve got a cottage in the woods. What would lie by the hearth there?', ['Dust bunny', 'Moth', 'Black dog', 'Black cat', 'Mouse', 'Good dog', 'Raven', 'Spider', 'Blackbird', 'Sheep number 412']],
    ['When my eyes are open I find leaves in my hair and lock the door and hide the key. I need a way out for when they\'re shut.', ['Skeleton key', 'Door ajar', 'Hole in the floor', 'Loose floorboard']],
    ['I\'ve never met the Jorunn who\'s awake. How could I see what she looks like with her eyes open?', ['Hall mirror', 'The other you', 'Old photograph']]
  ], end: 'Jorunn shares the cottage with herself now, and whichever of them goes home first leaves the lamp lit for the other.' },
  einar: { steps: [
    ['What runs after the last train? I\'ve been walking home because I\'m the man who drives it!', ['Ghost train']],
    ['The driver has to get home as well, so he drives me and then I drive him! We need somewhere to sleep halfway, the two of us!', ['Bunk bed', 'Tent', 'Cottage', 'Old house', 'Bed', 'Blanket fort']],
    ['Halfway looks like a station! Could it have a clock on the platform that strikes, so that the relief can hear how late I am?', ['Grandfather clock', 'Alarm clock', 'Twelve strokes', 'Time clock']]
  ], end: 'The place is called Halfway, and there\'s a clock and a bench there for the relief. Einar walks home every night as before, but it\'s half as far.' }
},
QUIP: {
  ebba: { 'Alarm clock': 'I don\'t need one. I wake up all by myself and then I wake the others.', Monster: 'Mine\'s nicer than that one, he\'s blue.', Baby: 'We\'ve got one already. He\'s allowed to shout all night and I\'m not.', 'Not tired': 'That\'s what I said when they turned the lamp down.', Sandman: 'If he asks, can you tell him I\'ve moved?', 'Warm milk': 'That\'s a trick, I\'ve had that one. You drink it all up and then you\'ve missed everything.', Nap: 'I don\'t do those any more, I did them when I was little.', 'Midnight snack': 'So that\'s what you all do when we\'ve been sent to bed!', 'Goodnight kiss': 'It didn\'t work. I\'ll need another one.' },
  arvid: { Dark: 'I\'ve got that already, thank you, all the way down to the church.', 'Night watchman': 'A colleague, how very nice. I wonder if he\'d consider walking on the side nearest the churchyard?', Footsteps: 'Those will be mine. I\'d be obliged if you could confirm that they\'re mine.', Shadow: 'I\'ve put in a report about that one because it followed me all the way from the bakery.', 'Coat on a chair': 'Sverre had to come and fetch the last one of those I arrested.', Fridge: 'Would you mind if I took my break in front of it, seeing that it\'s got a light in?', 'Door ajar': 'Do you know the shop at the end of the quay, the one that stands like that all night? I check it from here.', Prowler: 'If you\'d ask him whether he\'s dangerous, I\'ll be right here behind you taking it down.', 'Good dog': 'Would he mind walking in front? I\'ll tell him when we\'re turning.', Morning: 'I always said I\'d clap if I ever saw that. Would you hold the torch a moment?' },
  gunnhild: { 'Once upon a time': 'That\'s how it\'s got to begin. If I change one word they make me start again.', Scream: 'That\'s coming from the throat. Do it again from the stomach with your shoulders down.', 'Good book': 'Is there a page where one of them gets eaten?', Ogre: 'What do you do with the bones? The children always ask, and I never know what to tell them.', Crone: 'I do her with my teeth out and a shawl over the lamp.', 'Night light': 'Whose side are you on, giving them that when I\'ve only just got the room dark?', 'Wolf on the wall': 'Lovely ears on that. Which of you is holding it up?', 'Goodnight kiss': 'Yes, yes, when I\'ve finished. We haven\'t even got to the part with the axe.' },
  grom: { 'Under the bed': 'That\'s my address. If there\'s any post, it\'ll be for me.', Monster: 'Where?', Child: 'Does it bite, if you keep your hands in?', 'Dust bunny': 'That\'s Bjarne. He hasn\'t been home since they swept.', 'Cold feet': 'I only held on to them because they were cold.', Slippers: 'I\'ve got a whole row of those at home. They come in by themselves in the night, one at a time.', Torch: 'Would you point that at the floor instead?', 'Night light': 'Could you turn it a little more, and then a little more, until it\'s off?', 'Teddy bear': 'He falls down to me some nights. We lie there next to each other until she comes to get him.', 'Wardrobe monster': 'Did you know he\'s got a whole cupboard to himself, with coats in it?' },
  tove: { Scream: 'That\'s room six, he\'s dropped his pillow. I\'ll finish my cup first.', 'Night nurse': 'Are you my relief, or have you only come to use the kettle like the last one?', Baby: 'They only get born when I\'ve got one shoe off.', 'Full moon': 'I\'ll have to make up more beds if that\'s coming out. They all want to have their babies on the same night.', Zombie: 'That\'s Kjell, he\'s taken an extra shift. I\'ve told you to sit down, Kjell.', Snooze: 'That\'s longer than my break.', Coffin: 'We always check twice before we send for one of those.', 'Black dog': 'He may stay if he keeps off the beds. The man in the end one\'s asked for him twice.', 'Goodnight kiss': 'There\'s no money for those, so don\'t let on that I do the whole ward.', Nap: 'Put that away before the others see it. There isn\'t enough to go round.' },
  sverre: { Pillow: 'I\'ve tried both sides of it.', Insomnia: 'No, thank you, I\'ve got one at home.', 'Alarm clock': 'Mine\'s hardly been used, because I\'m always up before it.', Snoring: 'Do you mind if I stand here for a bit and listen to him?', 'Warm milk': 'I drank a whole jug of that to get to sleep, and then I was up all night for another reason.', Worry: 'That\'s the one about whether I\'ve locked the door. I have. I\'ve been down to look.', 'Grandfather clock': 'I know those. You lie there waiting for the next stroke, and after that there\'s the one after that.', 'Deep sleep': 'Could I just hold it for a moment?', 'Good book': 'I\'ve read the first page of that, where the man falls asleep, more times than I\'ve read the others.', 'Sleeping beauty': 'Does it say anywhere what she took to get a hundred years?' },
  mads: { 'First batch': 'Who\'s been up before me?', Silence: 'It only ever goes quiet in the bakery when I\'ve forgotten something!', 'Dead silence': 'That\'s what it\'s like after I\'ve dropped a tray!', Baker: 'What does he put in his rye? No, don\'t tell me! Is it buttermilk?', Midnight: 'That\'s two more hours in bed!', Snooze: 'The one time I tried that, people had their breakfast for dinner!', Blackbird: 'People go on about that bird being up early when I\'ve had the oven hot for hours by then!', 'Crumbs in bed': 'Those are caraway! I don\'t even use caraway, so who\'s she been seeing?' },
  ask: { Fairy: 'No.', 'Pitch dark': 'That\'s my room. How did you get in?', Howl: 'That\'s what I keep telling them at home.', 'Fairy lights': 'Can you put those away? People can see in here.', 'Teddy bear': 'That\'s not mine. He had both ears when I put him away.', Mother: 'Did she see me? Was she angry? Is there any dinner?', Gravestone: 'Who did the lettering? I want it on a jacket.', Diary: 'Give me that. How far did you get?', 'End of the world': 'Is it before or after my shift?', Morning: 'It\'s all right, I suppose, but you don\'t have to go round telling people I said so.' },
  linnea: { 'Full moon': 'Could you have that moved until I\'ve finished?', 'Falling star': 'That\'s come all this way for people to stand in the street and ask it for a bicycle.', UFO: 'I\'ve seen several of those, but I don\'t write them down any more, it only leads to letters.', 'Big Bang': 'People only ever ask me what was there the day before.', 'Black hole': 'Please don\'t throw anything into it to see. I get letters from people who want their things back.', 'Ceiling stars': 'The Plough\'s upside down, but otherwise it\'s good work.', 'Good dog': 'Does it have to sit so close?', Morning: 'Who\'s left that on?' },
  rolf: { Silence: 'Thank you, that\'s how I like it too.', Gravestone: 'That\'s Olav. He doesn\'t say much, but he lets you finish.', Gravedigger: 'All I can teach him is to bend his knees.', Zombie: 'We\'ve talked about this, Arne. I\'d only just done the edges.', Phantom: 'Weren\'t you comfortable where you were?', Bone: 'I\'ll have it back before he misses it.', 'Word in the dust': 'Is that from the counter in the open shop? I usually leave an answer.', 'Hole in the floor': 'Those are good edges. May I ask who it\'s for?' },
  hjordis: { Broomstick: 'Do I put it in the bicycle rack?', Spell: 'I only do weekends. Could you keep it for me until Saturday?', 'Black cat': 'What a beauty. Would you take her away before I sneeze on her?', Fairy: 'The other witches keep theirs in a jar. I let mine out, and she\'s stayed for the sugar.' },
  selma: { Phantom: 'Don\'t you find it a little obvious, my dear?', 'White lady': 'White does suit her, but she will stand on the stairs just where people have to come past.', 'Hall mirror': 'I don\'t show in that. Would you tell me how my hair looks?', 'Old photograph': 'I\'m the third from the left. I\'d just said something.', Stairs: 'I\'ve gone on using the old ones where the linen cupboard is.', Draught: 'I do beg your pardon, that was me going past.', 'Night nurse': 'It\'s very kind of you to come, my dear, but you\'re about a hundred years late.', Veil: 'I had mine on when he went out to see to the horse. He said that he wouldn\'t be long.', Poltergeist: 'Who brought him up, I wonder, that he can\'t put down a plate like other people?', Keyhole: 'I always knock first, even when I\'m coming in that way.' },
  jorunn: { Pillow: 'Thank you, I\'m already wearing one.', Sleepwalker: 'We meet on the stairs every night and neither of us has noticed it yet.', 'Good dog': 'He was the judge in my last dream, and he was very fair about it.', Slippers: 'Could you put them the right way round for me? I\'ll be getting up in my sleep.', Stairs: 'Would you hold my boot? I usually fly down those.', Nightmare: 'Could I change that for a different one? I can never run in it.', 'Hall mirror': 'Who\'s the lady in there with her eyes open? She looks nice.', Morning: 'Not now, please, I\'m in the middle of something.' },
  einar: { 'Last train': 'I\'m standing here! Who\'s driving that?', 'Ghost train': 'How does it keep to the timetable with no rails under it? I\'ve written in to complain!', Sleepwalker: 'He rides with me to the end of the line and back without opening his eyes!', Broomstick: 'Is that what Hjordis comes on? I was going flat out past the churchyard and one of those overtook me!', Echo: 'Have you been through the long tunnel? The whistle I blew in there once is still going!', Mist: 'I can\'t see the signals when it\'s like that and I drive by smell. As soon as it smells of bread I put the brakes on!', Satellite: 'It goes round and round all night without a passenger and keeps better time than I do!' }
},
RARE: {
  p: 'collector', from: 25, every: 22, pays: 90,
  any: ['Child', 'Little brother', 'Lost child', 'Sleeping beauty', 'Father', 'Mother', 'Grandfather', 'Night watchman', 'Night nurse', 'Astronomer', 'Baker', 'Gravedigger', 'Prowler', 'Sleepwalker', 'The other you', 'Crone', 'Monster', 'Wardrobe monster', 'Ogre', 'Giant', 'Werewolf', 'Zombie', 'Skeleton', 'Growl', 'Good dog', 'Black dog', 'Black cat', 'Mouse'],
  text: [
    'Good evening, I\'ve come about the teeth. It doesn\'t matter if they\'re not loose yet.',
    'I\'ve been under every pillow in this street and I\'m still one short. Do you have anything with teeth in it?',
    'I buy teeth, with or without the owner.',
    'I\'m paying cash tonight for a nice wide smile, all original.'
  ],
  yes: [
    'You don\'t often see a whole row without a single repair in it.',
    'I only need the one for now and I\'ll leave the others where they are.',
    'An upper left! I haven\'t had an upper left in my hands since the lights went out.',
    'People are always so surprised that it didn\'t hurt.'
  ],
  no: [
    'There\'s nothing in there to bite with, because I\'ve looked.',
    'It\'s a lovely piece that hasn\'t chewed a thing in its life.',
    'No, but let me have a look at you. How strange, there isn\'t a single one in there.',
    'It was teeth I asked for. I always ask nicely the first time.'
  ],
  news: [
    'She\'s sewn it into the lining of her coat, next to the others.',
    'She has to put it in her mouth when she leaves, to get through the keyhole.',
    'Linnea saw her on the roof across the street, polishing something very small.',
    'There was a coin under a pillow in a house over there where they\'re all grown up.'
  ],
  wait: 'She\'s brought a small step to stand on so that she can see right into your mouth.'
},
HELLO: 'Dark, silence, lamplight and a bed is all there is on the shelf so far. Tap two of them, and keep your voice down.',
FIRSTTIP: 'You didn\'t hear them come, the new things on your shelf.',
road: 'He steers by ear, so don\'t talk to him until the gulls have gone quiet.',
CROSSING: 'The sun goes down, and then it goes down a bit more. There\'s a lamp in every window on the shore, and in the last one a man is pulling his boots on.',
ARRIVE: 'It\'s four minutes past two by the church clock. The captain ties up in his socks so as not to wake the people who are hanging out of their windows to look at you.',
BACK: [
  'The church clock hasn\'t moved while you\'ve been away.',
  'It\'s as dark as you left it. Your doorstep\'s still warm, because there was a hot water bottle on the quay just where it ends up.',
  'The captain stops the engine a long way out and lets the shop drift in. "It\'s only the shop," says a voice at a window, and shuts it again.',
  'Einar\'s fallen asleep on the quay, with a blanket round him and one arm out for the rope.',
  'There\'s a lamp hung out for you on the quay.'
],
WON: 'It comes in over the churchyard and down the street, one window at a time. They stand on their steps in their uniforms and look at it until Tove goes in to make coffee.'
},
{
  TAGNAME: { quiet: 'quiet things', safe: 'feeling safe', wake: 'staying awake' },

  // What people ask for at this hour
  WANTS: {
    scary: ['The children round here yawn at everything. I\'d like to see them go pale for once.', 'I\'m told that I don\'t scare easily. Go on, have a try.', 'Quick, what\'ll make my sister scream when she comes past our gate in a minute?', 'Is there anything nasty I could put in the dark now that the children have taken to playing in it?', 'My cousin goes about telling people that nothing frightens him. I\'d like to put a stop to that.'],
    sleep: ['I want whatever my foot had when it fell asleep in your queue just now.', 'I\'ve been given a short break. What gets you to sleep in less time than that?', 'Do you have anything for lying awake?', 'I\'ve lain awake so long that I\'ve given names to all the cracks in my ceiling.', 'I\'ve done the lying down. How do I get the sleep?'],
    quiet: ['Whatever it is, it mustn\'t make a sound. The baby\'s got one eye shut already.', 'The whole churchyard\'s been round to complain. The next thing we buy has got to be a quiet one.', 'My husband talks all night. I\'d like there to be one thing in the house that doesn\'t.', 'The last thing I brought home hummed all night. Do you have any that keep their mouths shut?', 'After the party we had I\'m not allowed to bring anything home that makes a noise.'],
    heal: ['Could you feel my forehead? I think it\'s a fever.', 'I ache all over from standing up straight all night. What makes a person feel better?', 'My brother\'s feeling poorly because I fell out of the top bunk and landed on him.', 'What I heard through the keyhole has made me quite ill.', 'I climbed up to wind the church clock and left my dinner there. What settles a stomach?'],
    light: ['I\'m guarding something tonight, but it\'s too dark to see what.', 'I\'ve got matches, but it\'s too dark to find them.', 'It\'s so dark in there by the sink that what I just used wasn\'t toothpaste.', 'I\'ve put my flowers on a grave, and now I\'d like a light so I can see whose it was.', 'I can\'t even see my own feet out there.'],
    warm: ['My husband and I share a duvet, which means that I\'m freezing.', 'My hands froze to the bucket out at the pump. Could I thaw them on anything in here?', 'I can\'t get my fingers warm again after shaking hands with a dead man.', 'I take my breaks on a gravestone, and I\'m cold right through by the time I get up.', 'This foot was outside the duvet all night. Feel how cold it is!'],
    safe: ['I live alone, and I\'ve just heard the chain being pulled upstairs. I could do with a bit of courage.', 'I should have got in without looking. Now that I\'ve looked underneath it I don\'t feel safe up there.', 'I said I\'d be all right on my own until she comes off duty, but I\'m scared.', 'What\'s safer than a duvet? Mine doesn\'t reach down to my feet.', 'Is there a way to feel safe with your back to the door?'],
    trouble: ['What can I do to a neighbour who goes about saying that he\'s slept?', 'I\'ve been sent to bed already! How do I make them sorry?', 'My sister got the top bunk. I want her to wish she hadn\'t.', 'He\'s going to pay for telling me how it ends when I was on the last chapter.', 'What would ruin a dance in the churchyard that I haven\'t been asked to?'],
    wake: ['What\'ll keep my eyes open on the gate until six?', 'I lost when we drew lots for who\'s to stay awake.', 'If the relief comes tonight I\'m not going to be the one they find asleep.', 'I\'ll have whatever comes after cold water in the face, because that only kept me awake for a minute.', 'I\'m not going to be asleep when it comes this time!', 'I\'m sitting up with my father tonight and can\'t afford to fall asleep.'],
    shelter: ['My landlady wants her attic back, so I\'m looking for a place of my own.', 'The new bed takes up the whole of my room. Where am I supposed to live?', 'The ghost says the house is hers, and she\'s got the papers. I need somewhere else to live.', 'How much for a roof? It\'s raining on my pillow.', 'We\'d be happy with a shed now that the owls have got the bedroom.'],
    magic: ['I\'ve rubbed every lamp in the house, and there isn\'t a drop of magic in any of them.', 'Doesn\'t anybody do magic any more? It was still a tooth when I looked under my pillow.', 'Can you make something happen at midnight? All I ever get is one o\'clock.', 'Every wardrobe I\'ve climbed into has had a back to it. Is there any magic in here that really works?', 'I used magic to fetch the relief and got Arvid. Could I try with some of yours?'],
    write: ['Is there anything to read that she doesn\'t already know better than I do?', 'I\'ve finished mine. I\'m not particular, as long as there are words in it.', 'If I don\'t get something to read soon I\'ll start thinking.', 'I\'m down to reading the matchbox, and I\'m on my third time through.', 'I\'m being read to tonight, and I\'ve got to bring the book myself.', 'Is there anything longer to read than what\'s on the gravestones?'],
    pretty: ['How do you make a cellar look nice for a lady who\'s never seen it with the lamp on?', 'The grave next to ours has got roses on it. What\'s nicer than roses?', 'I\'ve worked nights all my life. Show me something pretty.', 'What do you have that\'s beautiful enough for a lady who\'s used to better?', 'My aunt\'s had the same lid to look at every night since she died. Could she have something lovely instead?'],
    loud: ['When I say boo they say bless you. What\'s louder than boo?', 'We\'ve whispered in this street since I was born, and I\'d like to hear a proper noise.', 'What can drown out a husband who snores so that the glasses ring?', 'Grandfather\'s sitting very still. Give me something loud, just to make sure.', 'Tonight I\'m going to make more noise than the thing in our attic.'],
    eat: ['What can I eat standing up, with my boots on?', 'I was just about to eat when the bell went, and it was only a dream, so I\'m starving.', 'Does it matter if I eat something after I\'ve brushed my teeth?', 'I told them I was going down for a glass of water. What do you have that\'s more filling?', 'You\'re the only place that\'s open when I have my lunch.'],
    pet: ['There\'s a dent at the foot of my bed where the dog used to lie, and I can\'t bear to see it empty.', 'Could I have some company? When I say good night and put the lamp down, nobody answers me.', 'I leave the door open a bit every night in case some animal would like to come in.', 'All my friends are on duty, so I was thinking of an animal. I\'m not fussy about the legs.', 'We had an animal once, but it went out when my mother was small. I think we can have another now.'],
    travel: ['How do I get further than the kitchen, which is where my round ends every night?', 'I\'d go and meet the relief if I knew of any way to get there.', 'I\'ve got to be at the far end of the woods by six, and I can\'t possibly walk it.', 'I\'m always woken up just before I get to the sea. What would take me all the way there?', 'He\'s under my window with the guitar again. How far away could I be by the second verse?']
  },

  // The second half of a picky request
  ALSO: {
    scary: 'And it should make them pull their feet up.', sleep: 'I\'d like to drop off on page one, too.', quiet: 'It mustn\'t wake the baby, though.', heal: 'Would it do anything for my back as well?', light: 'And does it light up the corner by the wardrobe?', warm: 'My feet get cold too, now I think of it.',
    safe: 'I\'ve got to dare to put the lamp out, too.', trouble: 'It should get my brother into trouble as well.', wake: 'And I\'ve got to stay awake on it.', shelter: 'There\'s got to be room for me inside it, too.', magic: 'And I\'ve promised a child that it\'s magic.', write: 'Is there anything in it I could read aloud?',
    pretty: 'And could it look nice by lamplight?', loud: 'They\'ve got to hear it all the way to the churchyard.', eat: 'And can you eat it standing up?', pet: 'Would it be glad to see me when I come home?', travel: 'And I\'d like to wake up somewhere else.'
  },

  // What goes wrong after a sale: [what they need next, what they say, what the book says]
  AFTER: {
    hot: ['shelter', 'Where do I put a bed when the {x} has burnt down the rest of the house?', 'burned down a house, from the bedroom out'],
    scary: ['safe', '{X}! The children ran, but I got home before them. Could I borrow a bodyguard?', 'worked on everybody, the buyer too', '', ['Under the bed', 'Cobweb']],
    sleep: ['wake', 'I slept so long, thanks to the {x}, that they\'d shared out my clothes. How do I stay awake tonight?', 'put somebody out until the relatives came', '', ['Do not wake']],
    quiet: ['loud', 'I\'m not taking the {x} again. I can hear them turning over in the churchyard! Give me some noise.', 'let somebody hear the churchyard turn over', '', ['Grave', 'Graveyard', 'Do not wake']],
    heal: ['trouble', 'I\'m well enough to work again after the {x}. Could something go badly wrong on duty tonight?', 'cured somebody just before their shift'],
    light: ['pretty', '{X}! Now I can see the picture I\'ve been kissing good night. Do you have a prettier one?', 'showed somebody what they say good night to', '', ['Starry sky', 'UFO', 'Milky Way', 'Hope', "Will-o'-the-wisp"]],
    warm: ['pet', 'I\'ll need another cat, because mine\'s gone to live with the {x}.', 'won a cat from somebody colder', '', ['Lamplight', 'Cottage', 'Good dog', 'Warm milk', 'Cocoa', 'First batch', 'Morning']],
    safe: ['scary', 'We\'re not frightened of a thing at home since the {x}, and bedtime\'s got dull. Could you give us a small scare?', 'took the excitement out of bedtime'],
    trouble: ['shelter', '{X}! That went far too well. Is there somewhere I can hide until they\'ve stopped looking for me?', 'sent somebody into hiding'],
    wake: ['safe', 'Thanks to the {x} I was awake when it came. I\'m not sleeping in there again without a guard at the door.', 'let somebody see who it is that comes', '', ['Not tired']],
    shelter: ['light', 'It\'s so dark in the {x} that I\'ve been going about in my wife\'s boots. I need a lamp.', 'turned out to be very dark inside', '', ['Space suit', 'The dome']],
    magic: ['eat', 'Waffles have been pouring out of my cupboard since the {x}. What else do you have to eat?', 'filled a cupboard with waffles'],
    write: ['travel', 'I\'ve read the {x} so many times that I\'ve got to get out of the house. How far can I get tonight?', 'sent its reader out into the world', '', ['Do not wake']],
    pretty: ['sleep', 'How am I to get any sleep when I can\'t stop looking at the {x}?', 'kept somebody up for three nights, looking', '', ['Falling star']],
    loud: ['eat', '{X}! I\'ve woken the whole churchyard. What do the dead eat?', 'woke the dead, who were perfectly nice'],
    eat: ['light', 'I helped myself in the dark, and I\'m not sure that it was the {x}. Could I have a light?', 'got mixed up with something else in the dark', '', ['Fridge']],
    pet: ['light', 'I nearly trod on the {x} in the dark. Could I have a lamp?', 'nearly got trodden on in the dark', '', ['Moth']],
    travel: ['pretty', 'I was away so long with the {x} that I\'ve got some making up to do at home. Do you have flowers?', 'kept the buyer away too long', '', ['Stairs']]
  },
  AFTER2: {
    hot: ['write', 'I had one page left when the {x} set fire to my book. Do you have that one, or any book with an ending?', 'burned a book with one page left'],
    scary: ['light', 'I\'ve had the lamp on every night since the {x}, and now the oil\'s run out.', 'used up a can of lamp oil', '', ['Midnight', 'Under the bed']],
    sleep: ['heal', 'I haven\'t turned over once since the {x}, and my back\'s gone stiff. What does Tove use for that?', 'left a back as stiff as a board', '', ['Do not wake', 'Half past two']],
    quiet: ['safe', 'It was so quiet with the {x} that I heard something breathing behind me. Who can walk me home?', 'made it quiet enough to hear what was behind', '', ['Outer space', 'Half past two', 'Small hours', 'Do not wake']],
    heal: ['travel', 'I\'m so well after the {x} that I\'d like to go somewhere, the further the better.', 'sent the buyer out of town'],
    light: ['quiet', 'It\'s so light with the {x} that the whole house sits up playing cards. How do I get some peace?', 'kept a game of cards going all night', '', ['Starry sky', 'Milky Way', 'First light', 'Morning', 'Hope']],
    warm: ['quiet', '{X}! Grandfather got so warm that he won\'t stop singing. Is there a way to turn him down?', 'got a grandfather to sing', '', ['Mother', 'Baker']],
    safe: ['travel', 'I felt so brave after the {x} that I walked all the way through the woods. What can I ride home on?', 'made somebody brave enough to get lost'],
    trouble: ['sleep', 'I got the {x} for next door, but I\'m the one who hasn\'t slept since.', 'spared the neighbours', '', ['Spinning wheel', 'The last slice', 'Shift plan', 'Extra step', 'Keyhole', 'Snooze']],
    wake: ['sleep', 'The {x} had me so wide awake that I got up to wash the curtains twice. How do I get to sleep now?', 'had somebody washing curtains at four'],
    shelter: ['loud', 'It\'s so quiet inside the {x} that I talk to myself. Is there anything loud I could take in with me?', 'kept the whole world out', '', ['Old house']],
    magic: ['pet', '{X}! My brother\'s a toad. He\'d like another animal to play with.', 'turned a brother into a toad until Friday', '', ['Skeleton key', 'Broomstick', 'Seance']],
    write: ['scary', 'The children slept right through when I read them the {x}. What do you have that\'ll turn their hair white?', 'left the children wanting something worse', '', ['Bedtime story', 'Word in the dust', 'Do not wake']],
    pretty: ['trouble', 'The neighbours say there\'s nothing special about the {x}. Could you arrange a small accident?', 'got no praise from the neighbours', '', ['Falling star']],
    loud: ['heal', '{X}! My ears are still ringing. Do you have any drops for that?', 'went on ringing in a pair of ears', '', ['Mosquito']],
    eat: ['warm', 'I stood barefoot on a stone floor and finished off the {x}. What\'ll warm my feet up?', 'gave somebody cold feet at two in the night'],
    pet: ['magic', 'Is there a spell for seeing what it is the {x} keeps staring at in the corner?', 'stared at one corner all night', '', ['Dust bunny', 'Moth', 'Spider']],
    travel: ['eat', '{X}, all the way there and back! I missed dinner. Is there anything left?', 'made the buyer late for dinner', '', ['Tent', 'The fourth farmer']]
  },

  // Things that happen to the whole quay for a while. [what, which things fetch double]
  // Until there is a Night shift they all wait for the relief, and nobody has given up on the fuse
  MORE: [[S => !S.got['Night shift'], {
    light: ['I\'ve walked into every door we\'ve got since the lights went out. Do you have any light to spare?', 'Oil\'s gone up again. Do you have anything that shines without it?'],
    wake: ['What if the relief comes and we\'re all asleep? Something\'s got to keep me up until six.', 'I\'ve got the shift book tonight, and at six there has to be something written in it. How do I stay awake?'],
    quiet: ['You hear every little thing now that the lights are out. What do you have that can\'t be heard?'],
    warm: ['I\'m freezing! We take turns at sitting by the stove, and mine isn\'t until after Grandmother\'s.'],
    write: ['There\'s only the log to read where I sit, and all it says is that the relief\'s late. What else do you have?'],
    safe: ['What would make me less frightened of going down to that fuse? It\'s my turn.'],
    eat: ['I\'ve got nothing left to eat. They said that we\'d be relieved at six and I only packed the one lunch.', 'We\'ve been sharing one sandwich since the lights went out, and it\'s my turn to go without.'],
    travel: ['One of us has to go out there and find the relief. How far can you get me?'],
    pet: ['Which animal is best at sitting up with you? The others in our house have all gone down to look for the fuse.'],
    heal: ['I haven\'t had these boots off since the lights went out, and I feel dreadful all the way up.'],
    trouble: ['It says in the shift book that I was late, and I know who wrote it. He\'s going to be sorry.'],
    pretty: ['We\'ve sat here so long that it all looks like us. What\'s pretty, in case they come tonight?'],
    shelter: ['Do you know of a place I could have to myself? They\'ve put us all in the one room, and he whistles.'],
    loud: ['What if the relief\'s gone past us? We\'ll have to make enough noise for them to find the street.'],
    scary: ['I\'d like the man who helps himself to our oil to be too scared to come back.'],
    magic: ['We\'ve tried everything sensible to get the lights back on, so we\'re ready for some hocus-pocus.'],
    sleep: ['I\'m off until ten and I can\'t sleep for listening for the relief.']
  }]],
  EVENTS: [
    ["Something red went past the clock","loud","Real rocket"], ["It is coming over again","wake","Satellite"], ["Everybody is on the line","safe","Network"],
    ['The moon is being washed', 'light'], ['One monster short tonight', 'scary'], ['No sheep this week', 'sleep'], ['New baby on every floor', 'quiet'], ['Frost on the pillow', 'warm'], ['Something on the stairs', 'safe'],
    ['Nothing to report', 'trouble'], ['Comet tonight at four', 'wake'], ['Locked out in pyjamas', 'shelter'], ['Full moon on a Friday', 'magic'], ['The pencil has gone missing', 'write'], ['Tidying up for the relief', 'pretty'],
    ['The rooster has a cold', 'loud'], ['Dinner was at four', 'eat'], ['The cats are out tonight', 'pet'], ['The last train has gone', 'travel'], ['Chickenpox in every bed', 'heal'], ["Two o'clock came twice", 'sleep']
  ],

  SAY: {
    along: { any: ['That goes with the shop, doesn\'t it? I\'ll have something from the shelf.', 'I\'d be afraid of dropping it. Put it back where it lives, would you?'], Electricity: ['Not in here, thank you. Our man\'s still down there with the fuse. He\'d be so hurt if it came on without him.'], 'Electricity+': '"There\'s a man seeing to that already," said a voice from across the street when it crackled.' },
    dead: ['I\'ve gone past that every night since I came on without ever hearing a sound out of it.', 'Ours doesn\'t go either.', 'I\'ll take one when there\'s something for it to do.', 'That thing was here when my grandfather was on. He never found out what it was for, either.'],
    asleep: ['It\'s waiting for something before it\'ll go. You get used to that, living in this street.', 'The {x} hasn\'t been told yet what it\'s supposed to do. I couldn\'t tell it, either.', 'You\'re waiting for the {x} and the {x} is waiting for you. One of you will have to begin.', 'There\'s nothing wrong with the {x} except that it hasn\'t had its orders.'],
    miss: ['I was holding on to my hat, but it turned out that I needn\'t have.', 'They\'ve turned their backs on each other. I\'ve got sisters who do that.', 'You can breathe out now, that\'s all that\'s going to come of it.', 'Ow! No, that was my shin. Your tray hasn\'t done a thing.', 'One of them took up the whole tray, so I\'ve put them back where you had them.', 'My mother used to put those two together as well, but nothing came of it for her, either.', 'You\'ll think of the right one when you\'ve gone to bed. I always do.', 'I\'d have put a week\'s pay on that one.', 'All that\'s happened is that they\'ve turned over.', 'We tried that at the bakery last week with the same result.', 'Not tonight, then.', 'It\'s got cold in here, but I think that\'s the door.', 'I think they\'d have to be introduced first.', 'The neighbour\'s been up at the window to look, but she\'s gone back to bed.', 'A bit of dust went up when you put them down, but it\'s settled again.', 'Neither of them seems to have noticed that you put them together.'],
    no: ['{X}? Can you see what you\'re doing in there?', '{X}? I got up and put my boots on for this, you know.', '{X}? The moth in your lamp could have found me something better.', '{X}? That\'s what I came out to get away from.', 'I\'ll whisper it to you once more if you\'ll lean over, because it wasn\'t the {x}.', 'You must\'ve been up too long if you heard the {x} in that.', '{X}? This is my break, you know.', '{X}? It\'s taken me all week to dare to come in here, and now you want me to leave with that.', 'If you turn the lamp up a bit you\'ll see that it\'s the {x} you\'re holding.', '{X}? Then I\'d rather do without.', '{X} won\'t be any help to me where I\'m going, but thank you for looking.', '{X}! Last time we tried that Tove had to come over in her slippers.'],
    love: ['{X}! Oh, sorry. {X}!', '{X}! I won\'t sleep a wink tonight!', 'Does that always work in here? I wished for that when I blew the candle out.', 'Just put it in my arms, please, I can\'t talk about it yet.', '{X}! You can have everything I\'ve got on me, and my sandwich.', '{X}! They\'re not to touch it at home, any of them.'],
    hate: ['{X}. That\'s staying outside the door when I get home. You can have half.', 'I\'ll give you half for it if you\'ll put a cloth over it for me.', '{X}. It took me years to get that out of my head. You\'re getting half.', 'It\'ll do, but it\'s going to stand facing the wall. You\'re getting half.', 'I\'ve lain awake over the {x} before, so I\'m not paying you more than half for it.', 'I\'d gladly have paid you the whole price for anything except the {x}. Half.'],
    bye: ['Never mind. I think my sister\'s got one.', 'Did I nod off standing here? Then I\'ve had what I came for, thank you.', 'I can\'t stand here any longer, they\'ll be wanting me back on the ward.', 'I\'d say that I\'d sleep on it, but I know that I won\'t.', 'I\'ll try that other shop down the quay. It\'s always open, even if there\'s nobody in it.', 'Good night, then, for what that\'s worth in this street.', 'I may have dreamt that I needed it. I\'ll go home and have a look.', 'My break\'s over. Thank you all the same.'],
    abroad: ['One of those is from another harbour, so it doesn\'t mix with anything we\'ve got here.', 'That one came here on the boat with you. It won\'t go with anything from the night.', 'The one from away won\'t mix with ours. I don\'t think it\'s ever been out this late.', 'You\'ll have to sell that one as it is because things from other harbours don\'t mix with ours.', 'Oh, that\'s not from here, is it? Then you won\'t get it to go with ours.', 'It\'s only here on a visit, that one. I\'d sell it, and mix ours with something from this street.', 'One of those is from away. I\'ve never seen that sort do anything on a tray in here.']
  },

  // The lamp turned down
  ALONE: {
    itch: 'There\'s something wrong with its shadow.',
    did: 'was something else in the dark',
    nudge: 'That\'s all the mixing there is on here. Try it with the lamp turned down and see if one of them has a shadow that doesn\'t fit.',
    rumour: 'He\'s slept with the lamp lit since he turned it down one night and saw it.',
    what: 'Some of these look like something else when the lamp\'s turned down. Find the one with the wrong shadow and tap it.',
    what2: ['Now that the lamp\'s down you can tap the shadow that isn\'t keeping up with the others.', 'Give your eyes a minute to get used to it and then tap whichever has the wrong shadow.', 'It always goes quiet on the shelf when the light goes. Which of those shadows belongs to something else?', 'Stand still, all of you! Which of those shadows just didn\'t?', 'Tap the one with the wrong shadow before they notice that we\'ve seen it.', 'They\'re all keeping still, except for one shadow that you ought to tap.'],
    up: ['There, the lamp\'s up again. What you\'ve got there is a shelf.', 'That\'s better, I don\'t know what I was so frightened of.', 'One of them was still on its way back when you turned it up.', 'The flame\'s gone up by itself, so that\'s all the dark we\'re getting for now.', 'There, now you can get your elbow out of my coffee.'],
    poor: 'We\'ll have to look at them as they are until you\'ve got the money for oil.',
    turn: ['The wheel\'s at the side of the lamp and you have to turn it down slowly.', 'That\'s it, thumb on the wheel.', 'Not too fast with that wheel, they\'re looking at you.'],
    heard: 'They heard you coming when you turned it that fast.',
    extra: 'You haven\'t got one of those. It was warm, and it kept as still as it could so as not to be in your way.',
    none: ['It looks the same in the dark, only darker.', 'No, that one\'s shadow fits.', 'We could stand here all night, but it\'s not going to turn into anything.', 'It looks the same with one eye shut, too.', 'There\'s nothing the matter with that shadow, it\'s a bit crooked but so is the shelf.', 'I\'d have put money on that one myself, but it\'s the {x}.', 'My eyes are watering from staring at it, so you\'d better try another one.', 'You can tell it that we know everything, if you like. I don\'t think it\'s got anything to own up to.', 'I can\'t catch it out even if I turn round very quickly, so there\'s probably nothing to catch.', 'Horns! Oh, that\'s the coat hook behind it.', 'Does it feel like anything else to you?', 'I said good evening to it, just in case. It\'s the {x}.', 'My youngest would\'ve screamed at that one.', 'I\'m afraid that\'s all it is.'],
    again: ['I don\'t need to see what that one turns into again.', 'You\'ve seen both sides of that one.', 'You\'ll find that one a bit further down the shelf, because it\'s been out already.', 'You\'ve had that one out in the dark before. I haven\'t looked at it the same way since.'],
    abroad: ['That\'s from another harbour, with a shadow of its own that fits it.', 'I don\'t think it knows how to do this, they leave the light on all night where it comes from.', 'Don\'t frighten that one, it\'s a guest.', 'We shouldn\'t keep it in the dark for too long when it isn\'t from here.']
  },

  // Small things that happen in the shop here
  ODD: [
    ['You drew a line in the dust on the top shelf to see if anything touched it. There\'s another one next to it this evening.'],
    ['A draught came in and went along every shelf, right to the end and back. It\'s taken all your price tags with it, except the one on the pickled eggs.', 'wind'],
    ['We were one customer short when you\'d got the lamp lit again, but I never heard the bell over the door. He\'d left his change, too.', 'flicker'],
    ['Everything on the bottom shelf has got a handkerchief over it, right up to the chin.'],
    ['It\'s been snowing. There are paw prints over the quay and up to your door. On the inside they go on as bare feet.', 'snow'],
    ['The dust in the lamplight was hanging quite still, all of it, until you looked up.', 'glow'],
    ['The till opened by itself just now, with the right change in it for a customer who hasn\'t been in yet.'],
    ['There\'s a row of slippers outside your door that weren\'t there when you opened. I felt inside to see whose they were, and one of them\'s warm.'],
    ['A sleepwalker put money on the counter for nothing at all, thanked you and climbed out through the window.'],
    ['The fog from the churchyard came as far as your doorstep, where it stood and wiped its feet.', 'fog'],
    ['The whole quay shut their eyes and wished when that star fell, but Sverre did his out loud, and it was for a bit of quiet.', 'comet'],
    ['There was a knock, and when you opened the door there was a smaller door behind it.'],
    ['"Good night," said a voice out on the quay. We\'d all said good night back before we looked round to see whose it was.', 'night'],
    ['The sky is hanging so low over the quay tonight that two stars have got caught in your awning.', 'glow'],
    ['It says GOOD in the dust on the top shelf. After that there\'s a long smear, as if the finger got tired.'],
    ['Your shadow got up first.', 'flicker'],
    ['The northern lights came in over the roofs and haven\'t moved from above the open shop at the end of the quay since.', 'aurora'],
    ['Is it still that? The church clock said the same when I came in.'],
    ['One of your customers sneezed. Down in the open shop something went to the floor without a sound. It took a while to get up.']
  ]
},
{
  RIDDLES: {
    'Shift book': "Three of them in turn have had the pencil that hangs from it. I have read it from end to end, in case there was more than the one line.",
    'Shift plan': "Which list is worn through on the left with writing and rubbing out, but as clean on the right as on the day it was hung up?",
    'Uniform': "The sleeves were too long for the grandfather it was cut for. They are too long for the grandson who goes on duty in it now.",
    'Lunch box': "The person who packed it got up early in order to do so. There are a few kind words in it, underneath the cheese.",
    'Thermos': "His grandfather filled it and screwed the lid on. I am told that what is in it can still be drunk without blowing.",
    'Ninth coffee': "She has had eight of them tonight and is no more awake than before. What would you call the one she is pouring now?",
    'Time clock': "What takes a small bite out of your card when you come to work, and another when you are allowed to go home?",
    'Overtime': "What are you given for not going home when you ought to have gone?",
    'Do not wake': "It hangs on the outside of the door. Whoever comes with news for you will read it and go away again.",
    'Blackout curtain': "What do people who work at night draw across the window, so that neither the day nor any other thing can reach them?",
    'Fuse': "The whole street has been waiting a long time for a man to come up the stairs with it. It is no bigger than your thumb.",
    'Fire alarm': "They hung it on the wall in the hope that it would never have anything to say.",
    'The beep': "You have moved the wardrobe twice to find out where it comes from. It says its one short word again as soon as you have sat down.",
    'Wall of lamps': "A grown man sits in front of it to see that nothing happens on it, as his mother did before him.",
    'Countdown': "It begins at ten, as a rule, and ends at nothing. That is the moment to put your fingers in your ears.",
    'Crossword': "Which question, in black and white squares, have three generations of one family chewed the same pencil over?",
    'The ward': "All the beds in there are made, the empty ones too. If you are lying in one of them you may ring for her.",
    'Trainee': "She will be given the whole street to look after one day. Until then she is allowed to carry one end of the lamp.",
    'Real rocket': "It stands in a pit behind the churchyard with a ladder beside it. I would advise you to be some distance away when it leaves.",
    'Network': "Whoever belongs to it is looked after by another, who is looked after by a third. The last of them looks after the first.",
    'Hold music': "What are you given to listen to, four bars at a time, while you wait for the person who will be with you shortly?",
    "Giant's bowl": "I took it for a porridge bowl myself, until I was shown the stairs that go up to the edge of it. They use it for listening.",
    'Space suit': "You must be helped into it and helped out of it again. In between there is no way for you to scratch your nose.",
    'Boot print': "There is no wind up there to wipe it away. They have gone through every shoe in the street without finding the one that made it.",
    'Star chart': "Where has she written down the place of every one of them, even of the one that will not keep to it?",
    'The dome': "Where does a lady of this street open the roof in order to begin her work, and keep her coat on while she does it?",
    'Space junk': "All of it was once part of something that worked. Now it goes round and round the earth in small pieces, and there is no sweeping up there.",
    'Silence': 'The whole street whispers for fear of breaking it. I am sorry to say that it was the whispering that did it.',
    'Bed': 'It is made every evening in every house here, with the corners folded in. I do not know of one that has been slept in.',
    'Child': 'If I have understood it correctly, all of your customers have been one. They were in a hurry to have it over with.',
    'Woods': 'You go in by the path, and when you turn round to look for it there is nothing behind you but fir trees.',
    'Sleep': 'You can fall into it without hurting yourself. If you try hard to get there, it moves a little further off.',
    'Once upon a time': 'These four words will do as an answer to any child who asks you when it happened.',
    'Bedtime story': 'What do you read aloud at the edge of a bed, more and more slowly, until you can shut the book?',
    'Good book': 'Because of it you heard the birds begin, when all that you had meant to do was to finish the chapter.',
    'Under the bed': 'Where do you look every evening with your head hanging down, hoping that you will not be looked back at?',
    'Night light': 'It must burn all night beside a boy who has told me himself that he is not afraid of anything.',
    'Fairy lights': 'You did not hear it from me, but what is it that Ask has hung behind his black curtain in red, green, yellow and blue?',
    'Heartbeat': 'It has been knocking since before you were born. You hear it best when you are lying still, trying not to.',
    'Insomnia': 'Whoever goes to bed with it at ten can tell you afterwards what every single hour was like.',
    'Fridge': 'There is a light on inside when you open the door. I have often wondered whether it is on when you have shut it again.',
    'Night watchman': 'He walks through the street and calls out that it is safe to sleep. He calls so loudly that they lie awake and hear him.',
    'Bunk bed': 'Two people may sleep in it at once, if they can agree who is to have the ceiling and who is to have the feet.',
    'Nightmare': 'What can you run for your life in all night long without getting any further than the pillow?',
    'Scream': 'It comes out of one mouth on the third floor and lights the lamps on all the others.',
    'Dust bunny': 'It lives under the bed, where it grows if you leave it alone. Grom calls it Bjarne.',
    'Nap': 'It was to last until the tea had drawn, but the tea was quite cold when it was over.',
    'Worry': 'By day you would not be able to find it. At three in the morning you cannot find room in the bed for anything else.',
    'Imaginary friend': 'The whole family stands in the rain while the five-year-old holds the door open for him. I could not see him either.',
    'Tent': 'They put it up in the rain and took it down in the rain, leaving one of the pegs in the field to this day.',
    'Whisper': 'What is meant for one ear only, and makes all the others in the room lean a little closer?',
    'Shadow': 'Every single thing upon your shelf has one. If you will turn down the lamp you may see one of them arrive a little late.',
    'Gravestone': 'There is a name upon it and two dates, and not a word about what he did in between.',
    'Held breath': 'You take it when you hear steps upon the stairs. When they have gone by you give it back.',
    'Night shift': 'He kisses his children good night and then goes out to begin the day\'s work. I have it from him that one grows used to it.',
    'Snoring': 'So rarely is it heard in this street that people will bring a chair and sit under the window. I would not call it a beautiful sound.',
    'Midnight snack': 'It is eaten cold and standing up, by the light from an open door. In the morning the whole family will be asked who did it.',
    'Pillow': 'What do you turn over in the night, because the other side of it is always cooler?',
    'Father': 'Who goes down to look, with the poker in his hand, and comes back to tell you that there was nothing there?',
    'Ceiling stars': 'The real ones do not come unstuck at one corner and have to be pressed back on from a chair.',
    'Duvet': 'I asked Grom what will stop a monster. He looked over his shoulder and said that it was feathers, if you have your feet under them too.',
    'Moth': 'When the lamp is turned down in one window it moves on to the next. I have seen it go down the whole street in that manner.',
    'Mosquito': 'Who sings to you in the dark, very close to your ear, until you light the lamp in order to have a word with him?',
    'Shadow puppet': 'What sort of rabbit lives on the wall and has ten fingers?',
    'Hoot': 'There is a question of a single word that comes out of the tree at night. However truthfully I answer, it is asked again.',
    'Blackout': 'It will not be over until they have found the matches. Those are in the next room, as they were the last time.',
    'Pyjamas': 'What do you put on in the evening, and button up to the neck, to go nowhere at all?',
    'Teddy bear': 'He lost an eye in the nursery, and later some of his stuffing. I asked him who had done it. He is very loyal.',
    'Glass of water': 'What had to be fetched from the kitchen, quite cold, for a child who was asleep before you came up with it?',
    'Diary': 'What has your mother read, although it is locked and says private on the front?',
    'Torch': 'When the lamps go out you have to find it, and in order to find it you need to have it already.',
    'Footsteps': 'They go up the stairs at four every night. Arvid says that they are his. He told me so from his chair.',
    'Prowler': 'He wishes you a deep and quiet sleep every night, and he hopes that the silver is real.',
    'Moonlight': 'What came in through a closed window, lay for a while upon the floor, and left again without having opened anything?',
    'Mother': 'A clap of thunder will not wake her, but one small cough two floors away will bring her up the stairs at a run.',
    'Armchair': 'It has two arms and four legs but no hands. You will be asleep in it before you have got both of your shoes off.',
    'Crumbs in bed': 'You ate the rest of it sitting up, but this is the part on which you must now lie.',
    'Sandman': 'He has called on you every evening since you were small. You were always asleep before you could look at him properly.',
    'Sleeping beauty': 'She overslept by a hundred years. There was still no breakfast when she came down, because the cook had done the same.',
    'Loose floorboard': 'What will not say a word all day long, until you come home late with your shoes in your hand?',
    'Little brother': 'He was given your old shoes and your old bicycle. After that he was given half of your room.',
    'Wet bed': 'What hangs out to dry in the morning, after something in the night of which we shall not speak?',
    'Graveyard': 'When Rolf has shut the gate there in the evening, he asks through the bars whether they are all lying comfortably.',
    'Family secret': 'All of those at the table know of it, which is why you were asked just then to pass the potatoes.',
    'Blanket fort': 'The guard will ask you for a password. It is built of two chairs and of everything that your mother wants back on the beds before dinner.',
    'Door ajar': 'How far open did it stand last night? If you are wrong by a finger you will be called back.',
    'Pillow fight': 'There are feathers in the lamp, and both sides are laughing. It will be over as soon as one of them is not.',
    'Goodnight kiss': 'It must be delivered in person, to the forehead, before the lamp goes down.',
    'Stairs': 'People go down them for a fuse or a piece of string, and they always say that they will not be long.',
    'Sleepwalker': 'He has been twice round the garden tonight. If you ask him in the morning he will wonder why his feet are wet.',
    "Will-o'-the-wisp": 'Who will offer to light you across the marsh, but is not to be found when you have got your feet wet?',
    'Phantom': 'It always comes in through the wall, at the place where there was a door in its own day.',
    'Coat on a chair': 'All night long there was a man sitting beside your bed. In the morning you put your arms into him before you went to work.',
    'Echo': 'They called down into the cellar to ask whether it was the fuse. It answered that it was the fuse.',
    'Alarm clock': 'You asked it yesterday evening to do you a service. It has done so, to the minute. Why, then, did you strike it?',
    'Baby': 'Who decides when the night is over for the whole household, although he can neither walk nor talk?',
    'Black cat': 'Because of whom did you turn round and go home by another way, when she wished only to cross the road?',
    'Coffin': 'This is the only bed in the street with a lid, for those who have gone off duty.',
    'Mouse': 'It weighs no more than a letter, and yet it can put a grown woman on top of the kitchen table.',
    'Good dog': 'Who is asked in a silly voice, every time you come home, who he is?',
    'Cocoa': 'You are given a cup of it when you come in from the snow. It has a skin on the top that you would rather not meet.',
    'Matchbox': 'The whole street can be heard feeling along the shelf for it when the lamps go out. There are three left in it.',
    'Werewolf': 'He is a quiet man and keeps his garden nicely. Once a month he will ask you to lock the door from the outside.',
    'Cold feet': 'You take two of them to bed with you every evening, to be warmed upon another person.',
    'Clean sheets': 'On the evening when they have been put on your bed you will wash your feet without being asked.',
    'End of the world': 'They have announced it so many times that people here do not get out of their chairs for it. I confess that I still look out.',
    'Milky Way': 'It goes right across the sky like something that has boiled over. When you look closely it is all stars.',
    'Draught': 'Nobody let it in, as far as I am aware. The whole room will tell you to shut the door after it.',
    'Gravedigger': 'The further he gets with his work, the less you will see of him.',
    'Empty chair': 'They have left it standing in its place at the table, where they say that nobody sits. I do not know who told them.',
    'Grandfather clock': 'He counted aloud in the hall for two hundred years, but the family did not notice him until the evening when he left off.',
    'Branch at the window': 'All night it has been scratching at the glass with long thin fingers, which in the morning have leaves on them.',
    'Night nurse': "She comes on soft shoes with a cold thermometer, and wakes you at four to ask whether you have slept.",
    'Keyhole': 'You must go down on one knee to look through it, and be up again before the door opens.',
    'Mist': 'If you are caught in it in your own field you will have to feel your way home along the cows.',
    'Snooze': 'Which nine minutes have you already had four times this morning, each time as the last?',
    'Howl': 'One begins, with his nose in the air, and soon every dog in the street has joined him. The song itself is long and sorrowful.',
    'Rocking chair': 'It is still going back and forth in the corner. I beg your pardon, I got up from it a moment ago.',
    'Black hole': 'Linnea has asked me not to lean over it. She has already lost a lamp, a chair and an assistant.',
    'Poltergeist': 'First it was the blue plates, then the white ones, and last night the soup tureen. Who does that without being seen?',
    'Slippers': 'They have been to the kitchen and back more often than I can count. I have not met them out of doors.',
    'Falling star': 'It had been on its way to you for a million years. It was over before you had turned round to say look.',
    'Full moon': 'It takes two weeks to finish it. On the very next night a small piece of it is missing.',
    'Attic': 'What people cannot decide about is carried up there, for their grandchildren to decide.',
    'Big Bang': 'It was over before there was a single ear to hear it. All that you own was in it somewhere.',
    'Satellite': 'You may wish upon it as it goes over. An hour and a half later you may change your mind.',
    'Magic lamp': 'Do not polish it until you have thought of three things to ask for. I know of a lady who only wanted it clean.',
    'Bonfire': 'Your face is roasted by it while your back is frozen, but still you do not wish to go in.',
    'Old doll': 'Who has sat on that shelf all these years with her eyes open, so that you would rather not turn your back on her?',
    'UFO': 'It hung above the field with all its lamps lit, and three farmers saw it. I am told that it did not make a sound.',
    'Seance': "They sit round a table in the dark, holding hands, and ask the dead to knock. On most occasions it is a knee that does so.",
    'Extra step': 'Which of the stairs was your foot quite certain of, until you put your weight on it?',
    'Cradle': 'It rolls like a small boat in calm weather, with a passenger who will let you know at once if you stop.',
    'Zombie': 'He came to work as usual, a little green in the face, on the evening after his own funeral.',
    'Bone': 'What has been buried twice, once with hymns and once by a dog?',
    'Cobweb': 'What is the finest lace in the house, which you had to go and find with your face?',
    'Spinning wheel': 'The king had every one of them in the country burned for his daughter\'s sake. He forgot to look in the tower.',
    'Midnight': 'At what time is one day relieved by the next? I stayed up to see how it is done.',
    'Man in the moon': 'He looks in at every window in the street with his large round face. As he is so far away it is not thought rude.',
    'Crone': 'She lives by herself in the woods in a house made of cake. It is her opinion that children are too thin.',
    'Skeleton': 'Each of those who come in here has one inside him, smiling. Only you and I must do without.',
    'Spider': 'She has eight legs and a corner of the ceiling to herself, and she lives on those who come to see her.',
    'Old photograph': 'They put on their best clothes and were asked to stand quite still for a moment. I believe they are waiting to be told that they may move.',
    'Marshmallow': 'You hold it over the fire on a stick until it is exactly right. A moment later it is in the fire.',
    'Twelve strokes': 'What is the most that a clock can say at one time, if it is in good order?',
    'Veil': 'It is lifted only once, at the altar, by a man whose hands are shaking.',
    'Darkest hour': 'Those who say that it comes just before things get better are, I have noticed, in bed by ten.',
    'Broomstick': 'What was made for sweeping floors, but has been seen going round the church tower with a lady on it?',
    'Last train': 'I went with it once, at twenty to six, to fetch those who are expected. There was plenty of room on the way home.',
    'Baker': 'He gets up in the middle of the night, every night of the year, so that you may have breakfast.',
    'Blackbird': 'He wears a black coat and has a yellow beak. He sees no reason to wait with his song until it is light.',
    'Raven': 'It comes dressed in black to every funeral, although it has not been asked. When the others leave it looks to see whether there is any food.',
    'Morning star': 'When all of the others up there have gone home it stays on a little, low over the roofs, to see how it ends.',
    'Hope': 'The doctor told him that there was none left. He has kept a little back all the same, and has not mentioned it to the doctor.',
    'First batch': 'It can be smelled from one end of the street to the other. If you knock at the front you will be told to come back at seven.',
    'Dawn chorus': 'Some forty singers take part, each with a tune of his own. They begin at four whether you have paid or not.',
    'Morning': 'What have you lain awake for the whole night without being pleased to see it?'
  },

  PAIR: {
    'Shift book+Morning': "\"Six o'clock, nobody came\" is all it says, in the same handwriting as the night before.",
    'Shift book+Diary': "Your diary hasn't got anything to report, either, after it's said dear.",
    'Shift plan+Empty chair': "We keep that one free in case the day shift comes in and wants to sit down.",
    'Shift plan+Morning': "Somebody's down for the morning, but I can't make out the name where it's gone damp.",
    'Crossword+Night watchman': "Arvid tried his own name in that last one, but it turned out to be a letter short.",
    'Crossword+Night shift': "We've got the first letter, at least. It's an N or an S. The paper's been folded just there.",
    'Crossword+Crossword': "Six letters, the same clue in both of them, and I can't get it in that one either.",
    'Trainee+Uniform': "I've turned the sleeves up for her twice. They come down again when she salutes.",
    'Trainee+Lantern': "Last week she couldn't get it off the floor, but tonight she held it up until I'd found my key.",
    'Lunch box+Lunch box': "There's a note in both of them saying see you in the morning.",
    'Thermos+Grandfather': "\"Mind, it's hot,\" he says. It was hot when he filled it.",
    'Ninth coffee+Bed': "Room six rang while she was sitting there with the cup on her knee.",
    'Time clock+Time clock': "Mind your fingers! I can't get the card out when they've got their teeth in each other.",
    'Overtime+Overtime': "Double after midnight, it says on the wall, and nothing in the book is before midnight.",
    'Do not wake+Knock': "I've never seen a man tiptoe away that fast. He'd knocked before he saw the sign.",
    'Do not wake+Do not wake': "One on each side of the door means that they can't come out, either.",
    'Blackout curtain+Morning': "If there's any of that out there we won't see it. I sewed the hem on that one myself.",
    'Fuse+Fuse': "Don't send another man down after it! We're still waiting for the first one.",
    'Fire alarm+Fire alarm': "Both quiet? I suppose that means nothing's burning.",
    'The beep+Silence': "I'd nearly finished my sandwich before it went again, so I make that just under a minute.",
    'The beep+The beep': "Twice a minute. They'll be wanting to take our floor up next.",
    'Wall of lamps+Wall of lamps': "Sverre won't thank you for that when he hasn't got to the end of the first wall yet.",
    'Countdown+Countdown': "Both of them got to one at the same time before they looked at me.",
    'Gravedigger+Real rocket': "Rolf's dug a lot of holes in his time, but they've all been for people going the other way.",
    'Real rocket+Child': "Hands up who wants to go, they said. The rest of us had stepped back when she put hers up.",
    'Network+Network': S => S.works.sundry ? 'There\'s only the one, he counted it twice.' : 'We\'ve been round the back to look for another one without finding it.',
    'Network+Empty chair': "I went to sit down there for a moment, but it told me that the chair was taken.",
    'Hold music+Hold music': "One of them is a few bars behind the other, but you can still nearly sing along to it.",
    'Hold music+Baby': "The baby went quiet at once. She's holding the line like the rest of us.",
    "Giant's bowl+Giant": "The name underneath isn't his. He turned it over to look.",
    'Boot print+Slippers': "We've had every slipper in the street up against that, and I've still got to put them back.",
    'Space junk+Little brother': "\"It was like that when I came,\" he says, with a piece of it in each hand.",
    'Dark+Deep sleep': 'You can do your own accounts by that lamp, he won\'t miss it.',
    'Dark+Pitch dark': 'I can\'t see any difference.',
    'Dark+Eyes in the dark': 'I make that an odd number of eyes, but you\'d better count them as well before I say anything.',
    'Dark+Just one more': 'I\'d tucked them all in. Who is it that wants one more over there in the corner?',
    'Dark+Night watchman': '"Mind the step," he said to me, before he missed it.',
    'Dark+Big secret': 'Who was it that told you? You could have held the lamp up and looked.',
    'Dark+Scream': 'I\'ve got a lump on my shin the size of an egg from when you all jumped up at once.',
    'Dark+Not tired': 'If he does it in the dark he can stay up for as long as he likes.',
    'Dark+Dust bunny': 'I\'m staying up here on the chair until I know what it was that I trod on by the bed.',
    'Dark+Nap': 'Don\'t ask me how long it was, when it\'s been dark the whole time.',
    'Dark+Worry': 'I had that under control until you turned the lamp down.',
    'Dark+Imaginary friend': 'You don\'t lose much by putting the lamp out on him, he looks just the same.',
    'Dark+Held breath': 'I\'m holding mine as well. That\'s both of us, and I can still hear breathing.',
    'Dark+Ghost story': 'Gunnhild\'s put the book down. She doesn\'t need to see for the rest of it.',
    'Dark+Cottage': 'A man in there wants to know if we\'ve got any matches.',
    'Dark+Growl': 'I\'ve put down a saucer of milk where I think it is, but don\'t ask me to hold it for him.',
    'Dark+Snoring': 'My brother-in-law\'s staying the night, I hear.',
    'Dark+Midnight snack': 'That\'s butter on your sleeve. I\'ve got the cheese in my hair.',
    'Dark+Sheep number 412': 'There, that was it landing.',
    'Dark+Father': '"There\'s nothing to be afraid of," he told us, from under the coat stand.',
    'Dark+Mother': 'She said that you were burning up. That was my forehead she\'d got hold of.',
    'Dark+Ceiling stars': 'Keep your hand round the lamp or you won\'t see them.',
    'Dark+Duvet': 'Same dark, only warmer.',
    'Dark+Warm milk': 'That\'s your thumb in the mug.',
    'Dark+Shadow puppet': 'You\'ll need the lamp for that. I can hear you moving your fingers.',
    'Dark+Hoot': 'I can\'t see a thing in here, so when it asks who, you\'ll have to answer it.',
    'Dark+Lost child': 'I\'ve got the child on my other arm, so whose hand did you hold all the way across the yard?',
    'Dark+Pyjamas': 'You\'ve got them on back to front. Don\'t worry, I did a whole round like that once.',
    'Dark+Glass of water': 'You\'ve knocked it over. I can hear it running along the floor towards your slippers.',
    'Dark+Fairy': 'Oh, she lights up! I could read a label by her.',
    'Dark+Goodnight kiss': 'I\'m sure it was meant for the child, but you got my ear.',
    'Dark+Sandman': 'I\'ve got sand down my neck from him, throwing it about when he can\'t see.',
    'Dark+Phantom': 'I\'ve been wondering what we could put on the landing. She\'d save us a lamp.',
    'Dark+Morning': 'My grandmother had heard that you could see right across the valley in one without a lamp.',

    'Silence+Once upon a time': 'Look, they\'ve stopped jumping! Now you\'ll have to know one.',
    'Silence+Bedtime story': 'Read it out loud, would you? I\'d like to know how it goes as well.',
    'Silence+Good book': 'Lick your finger first. My mother could hear me turn a page from down in the kitchen.',
    'Silence+Under the bed': 'Whoever\'s down there has stopped chewing. I could hear him quite clearly before.',
    'Silence+Deep sleep': 'I held a spoon up to his mouth to see if it went misty, so he\'s all right.',
    'Silence+Fear of the dark': 'I liked it better when the tap dripped and I could tell myself that it was the tap.',
    'Silence+Pitch dark': 'Say something, would you? You could have gone home for all I know.',
    'Silence+Eyes in the dark': 'I heard a blink.',
    'Silence+Heartbeat': 'We had a wall clock like that at home. You\'ll sleep better on the other side.',
    'Silence+Just one more': 'Which one do they want this time? You were nearly out of the door with your shoes in your hand.',
    'Silence+Night watchman': 'You can hear his shoes all the way from the churchyard to the quay and back.',
    'Silence+Dead silence': 'Can you hear the difference? The first one was only quiet.',
    'Silence+Not tired': 'Mine went as quiet as that once, and I found them with the scissors and the cat.',
    'Silence+Dust bunny': 'That\'s how it\'s always been under that bed.',
    'Silence+Nap': 'The whole ward went past him on tiptoe. When he woke up he thought that the relief had come.',
    'Silence+Rustle': 'I\'d say that\'s a hedgehog, but I said that about my brother-in-law once.',
    'Silence+Worry': 'Talk to me about something! That gets bigger if you leave it lying about like that.',
    'Silence+Tent': 'Say something, I can hear what\'s outside!',
    'Silence+Whisper': 'Why am I whispering? What was it we were talking about?',
    'Silence+Lantern': 'I can hear it squeak all the way over by the gate. He ought to put a drop of something on that.',
    'Silence+Night shift': "\"Eleven o'clock, nothing. Twelve o'clock, nothing.\" It still has to be written down, you know.",
    'Silence+Cottage': 'I knocked before I looked in. They\'ve left warm porridge on the table.',
    'Silence+Growl': 'At least we could hear where in the room it was when it was growling.',
    'Silence+Snoring': 'I lie there waiting for the next one, which is worse than the noise.',
    'Silence+Midnight snack': 'Did it have to be crispbread? They\'ve sat up in their beds all over the house.',
    'Silence+Sheep number 412': 'I nearly didn\'t count that one, it came down so softly.',
    'Silence+Father': 'Father\'s folded up his crossword. That\'s as angry as he gets.',
    'Silence+Mother': 'Can\'t it wait? She\'s been on her feet since yesterday.',
    'Silence+Moth': 'I can hear its feet on the lamp glass.',
    'Silence+Mosquito': 'Where did it go?',
    'Silence+Shadow puppet': 'Is that a dog? You\'ll have to bark, or I can\'t tell.',
    'Silence+Lost child': 'Listen, she\'s stopped calling. That\'s so she can hear if they\'re calling back.',
    'Silence+Blackout': 'Listen, that\'s the whole street feeling along their shelves for the matches.',
    'Silence+Teddy bear': 'He\'s good at that. Mine once went a whole year without a word.',
    'Silence+Glass of water': 'I don\'t think you could have put it down any more gently. They heard it up on the third floor.',

    'Lamplight+Bedtime story': 'You\'ve got your thumb over the wolf.',
    'Lamplight+Good book': 'When you said one more chapter there was still oil in it.',
    'Lamplight+Deep sleep': 'Hold it a bit further away, he\'s smiling.',
    'Lamplight+Fairy lights': 'Aren\'t they nice? Turn the lamp down a bit more, so that I can see the blue ones.',
    'Lamplight+Heartbeat': 'My aunt\'s went like that until she\'d lit the lamp to see who it was.',
    'Lamplight+Fridge': 'You didn\'t have to bring the lamp, it\'s got a light of its own. There\'s still only mustard.',
    'Lamplight+Just one more': 'You\'re back on page one, I see. I\'ll put some more oil in.',
    'Lamplight+Bunk bed': 'Whoever has the bottom bunk can\'t see his own hands if you hang it up there.',
    'Lamplight+Dead silence': 'I can see that there\'s nobody there, but I don\'t like it any better for that.',
    'Lamplight+Big secret': 'You\'re burning it? Wait, I hadn\'t finished reading!',
    'Lamplight+Scream': 'Which one of you was that? We\'re all out here in our nightshirts.',
    'Lamplight+Not tired': 'Turn it down before he gets his shoes on! He thinks it\'s morning.',
    'Lamplight+Dust bunny': 'Oh, there are more of them further in!',
    'Lamplight+Nap': 'I took his glasses off for him. He\'d only have slept on them.',
    'Lamplight+Imaginary friend': 'Look at the cushion when you hold the lamp over it! There\'s a dent.',
    'Lamplight+Whisper': 'The two of them have gone over to talking about the weather, because they can see us.',
    'Lamplight+Lantern': 'That\'s two shadows each. I said good evening to one of yours.',
    'Lamplight+Ghost story': 'Leave it on. I don\'t mind if it spoils the story.',
    'Lamplight+Growl': 'Let him out, would you? The dog\'s been in there since dinner.',
    'Lamplight+Snoring': 'You\'ve got it right in his face! Oh well, it doesn\'t seem to bother him.',
    'Lamplight+Midnight snack': 'I\'d have eaten that quite happily if you hadn\'t lit the lamp and shown me how old it was.',
    'Lamplight+Sheep number 412': 'Not on the good rug! I thought you only imagined those.',
    'Lamplight+Father': 'I was in the middle of a page when your father came round turning them all down.',
    'Lamplight+Ceiling stars': 'I had some of those over my bed until the biggest one came down in my soup.',
    'Lamplight+Duvet': 'You\'re not allowed a lamp under there! I can see you glowing all the way from the stairs.',
    'Lamplight+Moth': 'I heard it hit the glass, so it ought to be somewhere down behind the counter.',
    'Lamplight+Warm milk': 'I can see now that you didn\'t take one of the clean mugs.',
    'Lamplight+Shadow puppet': 'I\'d stop there, if I were you. That rabbit\'s bigger than I am.',
    'Lamplight+Lost child': 'Come in, come in, we\'re open! How long have you been standing out there?',
    'Lamplight+Pyjamas': 'Those are mine! I wondered where they\'d got to.',
    'Lamplight+Teddy bear': 'Look at the size of the bear on that wall when you hold him up in front of it.',

    'Bed+Night light': '"The door open, please," he says. "No, not that door."',
    'Bed+Just one more': 'I\'ll bring you a sandwich. He\'ll have hold of that sleeve until it\'s morning, if I know him.',
    'Bed+Night watchman': 'Arvid\'s been round it twice to make sure, and reports that it\'s empty.',
    'Bed+Bunk bed': 'We had them right up to the ceiling at home. I was the one who got the nosebleeds.',
    'Bed+Rustle': 'I hope that you didn\'t sit down on whatever it was that moved.',
    'Bed+Imaginary friend': 'Which half does he want? I never know where to put the tray.',
    'Bed+Whisper': '"Are you asleep?" "No, are you?"',
    'Bed+Lantern': "Not near the straw with that! Give it here, I'll hang it up by the door for you.",
    'Bed+Held breath': 'I can still see your feet sticking out at the other end, however flat you make yourself.',
    'Bed+Ghost story': 'I\'m not listening unless I can lie in the middle.',
    'Bed+Cottage': 'Somebody\'s slept in it and had the porridge. It would have been just right for me, too.',
    'Bed+Growl': 'Pull your feet up while I find the matches! That came from underneath.',
    'Bed+Sheep number 412': 'Get it off before it goes to sleep, or the rest of us will have to stand up all night!',
    'Bed+Ceiling stars': 'You can see the Plough from here if you lie down, or it could be a giraffe.',
    'Bed+Warm milk': 'Sit up when you drink that!',
    'Bed+Shadow puppet': 'The crocodile on the wall says that you\'ve got to lie down.',
    'Bed+Lost child': 'I took her shoes off, but you\'ll have to tell them at the bakery whose bed she\'s in.',
    'Bed+Blackout': 'Was that the last one? Mind the chair, which I moved to somewhere over by you.',
    'Bed+Pyjamas': 'Who folded those? I\'ve never folded a pair of pyjamas in my life.',
    'Bed+Black cat': 'How can a cat that small take up the whole bed when I\'m lying in it as well?',
    'Bed+Giant': 'I\'ve tried pushing from the other side, but all we can get in there is his big toe.',
    'Bed+Midnight': 'You haven\'t been to bed yet, although it\'s tomorrow already.',
    'Bed+Morning': 'If that\'s morning, I\'m not getting up. I\'ve only just got these boots off.',

    'Child+Deep sleep': 'I carried her all the way up with one shoe on and she never noticed a thing.',
    'Child+Fairy lights': 'Spit it out! She\'s got the green one in her mouth, I can see it shining through the cheek.',
    'Child+Eyes in the dark': 'I\'d have gone home long ago, but this one\'s staring straight back at them.',
    'Child+Heartbeat': '"Yours is quicker than Grandmother\'s," she says. She\'s going to do mine next.',
    'Child+Dead silence': 'Run.',
    'Child+Dust bunny': 'Mine was called Olaf until my mother came round with the broom. What\'s he calling that one?',
    'Child+Rustle': 'I know that sound. Come on, hand the bag round.',
    'Child+Imaginary friend': 'We\'re not to sit on that chair, either of us, before he\'s said that he\'s sorry.',
    'Child+Lantern': 'Don\'t swing it! I\'ve just cleaned the ceiling after the last one.',
    'Child+Gravestone': '"Does he know that he\'s dead?" she wants to know. I said that you\'d be able to tell her.',
    'Child+Held breath': 'I\'d let him have the biscuit before he goes the same colour as my brother did.',
    'Child+Cottage': 'Marzipan, that door handle was. How are we going to shut it?',
    'Child+Growl': 'Ours has got the hiccups from it, but I couldn\'t tell you which of them it was that started it.',
    'Child+Snoring': 'How can a girl that size make a noise like that?',
    'Child+Midnight snack': 'Has anybody seen the honey? The banister\'s sticky all the way up to the third floor.',
    'Child+Sheep number 412': '"Doesn\'t the sheep get tired?" she says. I had honestly never thought about the sheep.',
    'Child+Ceiling stars': 'He wanted to know what that one\'s called, so I said Inger. I hope he doesn\'t ask Linnea.',
    'Child+Moth': 'I told her that it was a butterfly that\'s been up too long.',
    'Child+Mosquito': 'Don\'t scratch them! You\'ll have to sit on his hands.',
    'Child+Shadow puppet': 'The rabbit was easy, but how am I to do the relief when I don\'t know what that looks like?',
    'Child+Hoot': '"It\'s only me," she shouts back every time the owl says who.',
    'Child+Lost child': '"Where do you live?" said the one in the yellow boots. "At home," said the other. I\'m no wiser.',
    'Child+Family secret': 'My aunt\'s still sitting there holding the potatoes after what that child said out loud.',
    'Child+Black cat': 'Who put that bonnet on the cat? Don\'t laugh, she\'s in a bad enough mood as it is.',
    'Child+Werewolf': 'I hope he remembers that he\'s got her on his back when they get as far as the pond.',
    'Child+Wardrobe': 'I can hear giggling in there. Look under the bed first, and take your time about it.',
    'Child+Old photograph': 'How old does he think I am? He asked me if we were all grey in those days.',

    'Woods+Woods': 'I can\'t see where it ends any more.',
    'Woods+Good book': 'Find the page about what to do if you meet a bear, would you, while we\'ve still got light?',
    'Woods+Under the bed': 'I\'ve swept up fir needles twice today without getting in under the bed, where they come from.',
    'Woods+Deep sleep': 'I\'ve brushed the moss off him on the one side, but I can\'t turn him over by myself.',
    'Woods+Night light': 'Every moth in the woods is sitting on that, so I\'d take it in if I were you.',
    'Woods+Heartbeat': 'I didn\'t hear any more of it after I trod on that branch.',
    'Woods+Fridge': 'I found it in between the firs with the light on, but the milk\'s still good.',
    'Woods+Just one more': 'You said that there was one more bend, but that was before I got this stone in my boot.',
    'Woods+Night watchman': 'Arvid says that it\'s all in order in there, but he hasn\'t got so much as a twig on him.',
    'Woods+Nightmare': 'You ran, didn\'t you? The trees say that you were very quick.',
    'Woods+Creak': 'Come and stand over here by me! That\'s one of the big ones going.',
    'Woods+Dead silence': 'Even the owl\'s given up.',
    'Woods+Big secret': 'By the third tree from the left, you said. That was from the other side, wasn\'t it?',
    'Woods+Scream': 'I\'ve told Arvid that it\'s a fox. He\'s written it down as a lady.',
    'Woods+Not tired': 'My back\'s had enough. He can get down and walk if he isn\'t tired.',
    'Woods+Dust bunny': 'I\'ll need a bigger dustpan. There are cones in it, and something with a tail.',
    'Woods+Nap': 'I told him to look before he sat down. He\'s got ants in his beard.',
    'Woods+Rustle': 'Did you throw that cone in? It came back out again.',
    'Woods+Worry': 'Did you put the lamp out before we left? I\'m not walking all that way back to look.',
    'Woods+Gravestone': 'Rolf says that he hasn\'t been out here since the spring, but those flowers are fresh.',
    'Woods+Ghost story': 'Stop that, Per, it isn\'t funny. Wait, wasn\'t Per out getting wood?',
    'Woods+Cottage': 'I tied my handkerchief to a cottage half an hour ago. Here it is again.',
    'Woods+Snoring': 'As long as we can hear the bear we\'re all right.',
    'Woods+Midnight snack': 'They\'ve had the sandwich that I left on that stump, with the paper it was in.',
    'Woods+Sheep number 412': 'Sverre\'s standing at the edge of the trees, calling out a number.',
    'Woods+Father': 'Your father held the branches back for us all the way, but he hasn\'t got a hat any more.',
    'Woods+Mother': 'My mother could call us in from the far side of that without putting her cup down.',
    'Woods+Mosquito': 'I came out of there once with both eyes swollen shut and had to do my round by ear.',
    'Woods+Shadow puppet': 'You couldn\'t get a rabbit out of those branches if you tried.',
    'Woods+Lost child': 'I don\'t think she wants to be found just yet, now that she\'s found the blueberries.',
    'Woods+Blackout': 'I don\'t see what the fuss is about, when it\'s always like that in there.',
    'Woods+Teddy bear': 'Don\'t let go of him in there, he\'s got relations.',

    'Sleep+Bedtime story': 'How does it end?',
    'Sleep+Under the bed': 'You\'re asleep, so there\'s no work for him down there. He\'s gone to get something to eat.',
    'Sleep+Deep sleep': 'We can talk a bit louder, now that he\'s gone down another floor.',
    'Sleep+Eyes in the dark': 'I\'d no idea that they slept. There goes one pair, and there goes the next.',
    'Sleep+Heartbeat': 'You could always tell with that when it was my father who was only pretending.',
    'Sleep+Bunk bed': 'The one on top\'s hanging over the edge to make sure that the other one\'s eyes are shut.',
    'Sleep+Nightmare': 'I had a nice one like that once, until all my old teachers came in.',
    'Sleep+Dead silence': 'I poked him to be on the safe side. He told me to go away.',
    'Sleep+Rustle': 'Something\'s building a nest next to your ear, but I\'m afraid that\'s your pillow it\'s using.',
    'Sleep+Imaginary friend': 'As soon as you\'ve dropped off he\'s got a job to go to. I saw him look at his watch.',
    'Sleep+Whisper': 'Who told me to go to sleep? You\'ve got your mouth full.',
    'Sleep+Lantern': 'If you hold that up to his face to see if he\'s asleep, he won\'t be.',
    'Sleep+Growl': 'That\'s your stomach. You should\'ve had something before you lay down.',
    'Sleep+Snoring': 'I used to have some of that in that bed myself until he came.',
    'Sleep+Midnight snack': 'You\'ve been walking about again. Did you have to use the good butter?',
    'Sleep+Sheep number 412': 'It jumped anyway.',
    'Sleep+Moth': 'I think that they\'re both off, him with that moth on his forehead.',
    'Sleep+Warm milk': 'I\'ve tried that, but I just lay there feeling full.',
    'Sleep+Lost child': 'Take the legs, would you? She lives up by the bakery.',
    'Sleep+Pyjamas': 'I put your other arm in for you, but the sock can wait.',
    'Sleep+Teddy bear': 'I think they\'ve got a rota, because it\'s the bear who stays awake.',

    'Once upon a time+Bedtime story': 'Which one is it going to be? They all start like that.',
    'Once upon a time+Good book': 'Is it that one again? I know how it ends, and I\'m still going to sit here and listen.',
    'Once upon a time+Under the bed': '"Go on," he says from down there. It\'s about a man who lived under a bed.',
    'Once upon a time+Fear of the dark': 'How does he do it, the boy in that one who isn\'t afraid of anything?',
    'Once upon a time+Pitch dark': 'The witch wasn\'t standing that close when we had the book!',
    'Once upon a time+Eyes in the dark': '"What big eyes you\'ve got." Do we have to have that one tonight?',
    'Once upon a time+Fridge': 'There was once a cheese. I had it on toast.',
    'Once upon a time+Just one more': 'I\'m not saying anything, but I did notice that you went back to the beginning.',
    'Once upon a time+Bunk bed': 'There were once two brothers, one clever and one stupid. You should hear them laughing in the top bunk.',
    'Once upon a time+Nightmare': 'I was so looking forward to that one, too.',
    'Once upon a time+Creak': 'You read that the door opened slowly. I can tell you that it\'s got a draught in it.',
    'Once upon a time+Dead silence': 'Go on, what did she say? I\'ve let my coffee go cold.',
    'Once upon a time+Big secret': 'The king has ears like a horse. Don\'t tell anyone I told you.',
    'Once upon a time+Nap': 'You got as far as the king before your chin went down.',
    'Once upon a time+Worry': 'But what happened to the horse? They never tell you what happened to the horse!',
    'Once upon a time+Imaginary friend': 'We\'re to look out for him near the end, he says. He\'s in it himself.',
    'Once upon a time+Shadow': 'His shadow goes off into the world without him in that one, but it does write at Christmas.',
    'Once upon a time+Gravestone': 'That\'s the shortest one I know. They could have put in what he did for a living.',
    'Once upon a time+Held breath': 'Look at them! They know perfectly well what\'s behind that door.',
    'Once upon a time+Cottage': 'I always skip a page there, when it gets to the size of the oven.',
    'Once upon a time+Snoring': 'You\'d just got to the dragon when I stopped being able to tell which of you it was.',
    'Once upon a time+Midnight snack': 'The pancake got away in the story. I had this one with sugar.',
    'Once upon a time+Mosquito': 'Once there was a mosquito, you began, and I got it.',
    'Once upon a time+Lost child': 'Did you want those breadcrumbs left on the quay? I\'ve swept them all up.',
    'Once upon a time+Pyjamas': 'The emperor\'s got them on, I hear. He had less on last time.',
    'Once upon a time+Teddy bear': 'Has he had any porridge? I think he must be the small one of them.',
    'Once upon a time+Glass of water': 'The one by the wall got thirsty just as they were about to live happily ever after.',

    'Bedtime story+Good book': 'What\'s that you\'ve got open behind the other one? Is it the one with the doctor?',
    'Bedtime story+Under the bed': 'I heard a laugh from down there, and I hadn\'t even got to the funny bit.',
    'Bedtime story+Pitch dark': 'I think you\'ve got it upside down. The wolf\'s standing on his head.',
    'Bedtime story+Eyes in the dark': 'Hold it up a bit so that they can see the pictures.',
    'Bedtime story+Just one more': 'Can we have the one with the troll? That one was too short.',
    'Bedtime story+Night watchman': 'Has he been by again? He wants to hear how it goes with the bear.',
    'Bedtime story+Bunk bed': 'Try sitting on the ladder. The one on top can\'t hear, and the other one can\'t see.',
    'Bedtime story+Big secret': 'I know how it ends, but I\'ve promised not to tell you.',
    'Bedtime story+Scream': 'You turned over too many pages at once without giving us time to get ready for the witch.',
    'Bedtime story+Tent': 'I\'d put your thumb on that page. The wind reads faster than you do.',
    'Bedtime story+Whisper': 'You\'ll have to do the giant in a whisper, or Tove\'ll be in here.',
    'Bedtime story+Shadow': 'Your shadow turned the page before you did. Did you see that?',
    'Bedtime story+Gravestone': 'Read him the end of it, would you? He\'d got as far as the wedding when he went.',
    'Bedtime story+Growl': 'That was a very good bear! What do you mean, it wasn\'t you?',
    'Bedtime story+Midnight snack': 'You can see right through the page to the wolf after you\'ve had your butter on it.',
    'Bedtime story+Sheep number 412': 'The ones behind it weren\'t told that it was going to stop to listen.',
    'Bedtime story+Duvet': 'How many of us are there under here? Mind your elbow, I can\'t see the picture.',
    'Bedtime story+Mosquito': 'I don\'t remember there being a mosquito in that picture before you shut the book.',
    'Bedtime story+Lost child': 'She\'d like the one about the house where there\'s a lamp on.',
    'Bedtime story+Blackout': 'You left out the scissors when you did it by heart, so the wolf got off lightly.',
    'Bedtime story+Pyjamas': 'We had to stop in the middle to find the trousers when we did it the other way round.',
    'Bedtime story+Teddy bear': 'You\'ll have to find another one, the bear\'s heard that before.',
    'Bedtime story+Fairy': 'It was a smaller frog than that, says the only one of us who was there.',

    'Good book+Under the bed': 'I\'m not putting my hand in there for a book when I\'ve got others I can lend you.',
    'Good book+Fear of the dark': 'You\'ve put it face down with the lamp on top of it. I do that with that one too.',
    'Good book+Pitch dark': 'I can\'t read a word of it here, but it smells like the one about the sea.',
    'Good book+Eyes in the dark': 'Weren\'t they over by the door when you started on that chapter?',
    'Good book+Just one more': 'I\'ve looked, but that\'s not what I call a short chapter.',
    'Good book+Monster': 'Look at him, the big lump. All they had to do was talk to the monster, he says.',
    'Good book+Bunk bed': 'Hard corners, that one\'s got. He\'s been asking for the top bunk ever since.',
    'Good book+Nightmare': 'Write that down! It\'s a lot better than the last chapter that he came up with.',
    'Good book+Creak': 'I thought that was in the book. You\'d better go back a page while I look at the stairs.',
    'Good book+Dead silence': 'You\'re listening too, aren\'t you? That\'s the same line you were on when I came in.',
    'Good book+Scream': 'You looked at the last page, didn\'t you?',
    'Good book+Rustle': 'You\'re not even on the right page. I can hear the next one.',
    'Good book+Tent': 'I\'ve read it twice, but it hasn\'t stopped raining.',
    'Good book+Held breath': '"He put his hand on the door handle." Turn the page, then!',
    'Good book+Pillow': 'I lay there half the night wondering if she\'d have him. That was after I\'d turned the lamp down.',
    'Good book+Duvet': 'You could hold the book for a bit, my hand\'s cold.',
    'Good book+Moth': 'Wait until it gets to the end of the line before you turn the page.',
    'Good book+Blackout': '"He opened the letter." That\'s as far as we got before the lamp went out.',
    'Good book+Teddy bear': 'The bear can keep your place for you until tomorrow if you lay him in between the pages.',
    'Good book+Glass of water': 'The ink\'s run! We\'ll never know who she married.',
    'Good book+Diary': 'One of them has a plot.',
    'Good book+Little brother': 'He\'s told you who did it? Already?',
    'Good book+Baby': 'First chapter\'s gone, he\'s eaten it. They don\'t meet until the second one, so that\'s all right.',

    'Under the bed+Under the bed': 'There\'s one under him as well, who says that the one under that is a very heavy sleeper.',
    'Under the bed+Fairy lights': 'Very nice down there! The monster\'s even put a cloth on the shoe box.',
    'Under the bed+Heartbeat': 'There\'s one going above the mattress and another one below it, if you lie still and listen.',
    'Under the bed+Night watchman': 'That isn\'t on his round.',
    'Under the bed+Monster': 'Would you stop jumping about on his ceiling? He\'s got a headache.',
    'Under the bed+Big secret': 'Look in the shoe box. That\'s where I\'d have put it.',
    'Under the bed+Scream': 'I\'m not surprised that he screamed when you put your foot down on his hand.',
    'Under the bed+Dust bunny': 'Leave it where it is, it isn\'t doing you any harm.',
    'Under the bed+Whisper': 'I can hear him talking to himself down there, but all I got was something about a slipper.',
    'Under the bed+Snoring': 'Who have you got down there? My husband\'s at work.',
    'Under the bed+Midnight snack': 'I still haven\'t heard that crust land, which went over the edge of the bed a minute ago.',
    'Under the bed+Sheep number 412': 'That\'s fluff all over its back, which is what comes of going underneath.',
    'Under the bed+Father': 'Your father went under there to get his slipper. I can hear them discussing the draught.',
    'Under the bed+Duvet': 'Let go of it! No, not you, him.',
    'Under the bed+Lost child': 'There she is! She\'s been under there since we played hide and seek.',
    'Under the bed+Glass of water': 'I filled that before I went to bed, but I didn\'t drink it.',
    'Under the bed+Knock': '"Come in," I said, before I\'d thought about it.',

    'Deep sleep+Insomnia': 'I\'d put them in separate rooms, or one of them will be asking the other how he does it.',
    'Deep sleep+Night watchman': 'We\'d finally got him off when that fool stopped right outside to call out the time.',
    'Deep sleep+Monster': 'Claws, teeth, the thing with the eyes, he\'s been through it all without getting a grunt.',
    'Deep sleep+Nightmare': 'His feet are running, but the rest of him\'s staying where it is.',
    'Deep sleep+Worry': 'Your worry\'s sitting on the edge of the bed, swinging its legs. It can\'t get down to him there.',
    'Deep sleep+Whisper': 'I\'d have picked that moment as well to tell him who it was that broke it.',
    'Deep sleep+Mosquito': 'He\'ll be scratching when he wakes up.',
    'Deep sleep+Blackout': 'He\'s going to ask us in the morning why we\'re all sitting here with bumps on our foreheads.',
    'Deep sleep+Teddy bear': 'You won\'t get the bear out from under him before he turns over.',
    'Deep sleep+Glass of water': 'One drop landed on his forehead, and he asked if we\'d seen to the roof without ever opening his eyes.',

    'Night light+Night light': 'Which end of the bed is it that you\'re afraid of?',
    'Night light+Pitch dark': 'There, that\'s pitch dark from the wardrobe and out.',
    'Night light+Eyes in the dark': 'Turn it down again, please! I saw what those are sitting in.',
    'Night light+Insomnia': 'The oil\'s down to the second mark. I\'ve been lying here looking at it.',
    'Night light+Night watchman': 'You\'ll never get it back if Arvid sees that.',
    'Night light+Not tired': 'First it was too bright for him, then it was too dark, and after that it was by the wrong wall.',
    'Night light+Imaginary friend': 'I didn\'t like to say anything, but you can see straight through him with that behind him.',
    'Night light+Ghost story': 'You can have it lit for the rest of the night, but put it out until she\'s finished.',
    'Night light+Father': 'Your father\'s been saying since you were small that he\'d turn it down when you were asleep.',
    'Night light+Moth': 'Watch out, it\'s gone all the way back to the wall to get a run at it.',
    'Night light+Magic lamp': 'You\'ve been rubbing the wrong one. Lovely shine on it, though.',

    'Fear of the dark+Fear of the dark': 'Oh good, are you frightened as well?',
    'Fear of the dark+Pitch dark': 'I shut my eyes, because then it\'s at least my own dark that I\'m standing in.',
    'Fear of the dark+Fridge': 'You must have done that before, to get hold of the door first time with your eyes shut.',
    'Fear of the dark+Just one more': 'Those are coats. Do you want me to look as well?',
    'Fear of the dark+Night watchman': 'Who told you that about Arvid?',
    'Fear of the dark+Gravestone': 'I heard you go past here at a run, when you could have walked round the other way.',
    'Fear of the dark+Moth': 'Why do you think it\'s always sitting on my lamp? It can\'t stand it either.',
    'Fear of the dark+Lost child': 'I saw the two of you come down the road, but I couldn\'t tell which one was being taken home.',
    'Fear of the dark+Blackout': 'I\'ll stay up here and hold the door for you. There\'s a torch in the cellar.',
    'Fear of the dark+Matchbox': 'You held it until it reached your fingers, so that\'s one less.',

    'Fairy lights+Fairy lights': 'I\'ve had both of them out on the floor, but none of the ends fit each other.',
    'Fairy lights+Eyes in the dark': 'Red, green, yellow, blue. Those two at the back aren\'t on the string.',
    'Fairy lights+Monster': 'Do you have a new blue one? The monster\'s got them wound round his horns, but one\'s gone out.',
    'Fairy lights+Tent': 'What does it cost to get in? There are people out there in slippers asking.',
    'Fairy lights+Gravestone': 'A bit much, if you ask me, but his wife says to leave them on.',
    'Fairy lights+Ghost story': 'You can\'t tell it with those on! You look like a birthday cake.',
    'Fairy lights+Father': 'I\'ve made some coffee for your father, who\'s trying them one by one and has got to the reds.',
    'Fairy lights+Moth': 'Which one is it supposed to start with?',
    'Fairy lights+Glass of water': 'Don\'t do that again! I felt that in my teeth.',

    'Pitch dark+Pitch dark': 'Something might well have come out of that. How would I know?',
    'Pitch dark+Eyes in the dark': 'I can\'t see them any more, but I expect they can still see us.',
    'Pitch dark+Insomnia': 'What do you keep opening your eyes for? It\'s the same dark.',
    'Pitch dark+Night watchman': '"Who goes there?" he shouted. You could hear how pleased he was when nobody answered.',
    'Pitch dark+Monster': 'I heard him say ow.',
    'Pitch dark+Imaginary friend': 'Which of you is it that\'s got his elbow in my side?',
    'Pitch dark+Whisper': 'Did you want to talk to it? It asked for you by name and I said that you\'d gone home.',
    'Pitch dark+Shadow': 'I don\'t know where they go. You had one when you came.',
    'Pitch dark+Ghost story': 'If somebody\'s got hold of my sleeve I\'d like it back when she\'s finished the story.',
    'Pitch dark+Teddy bear': 'I gave him a squeeze to see if he was there, and he squeezed back. Mine never did that.',

    'Eyes in the dark+Eyes in the dark': 'I\'d stay on the path if I were you, with one lot on the left and one on the right.',
    'Eyes in the dark+Insomnia': 'If you\'re both going to lie there awake all night you could at least talk to each other.',
    'Eyes in the dark+Night watchman': 'Those are owls. Arvid knows most of them, except for the baker\'s cat up there.',
    'Eyes in the dark+Monster': 'Which of those are his?',
    'Eyes in the dark+Scream': 'They all shut at once!',
    'Eyes in the dark+Imaginary friend': 'You\'ve got a pair behind you as well, he says.',
    'Eyes in the dark+Lantern': 'Lift it a bit higher and you\'ll see that they\'re all cows, except for that one on the left.',
    'Eyes in the dark+Midnight snack': 'I held out a crust last night. It was taken very gently, but I counted my fingers after.',
    'Eyes in the dark+Sheep number 412': 'That\'ll be the rest of the flock, waiting for it to come back.',
    'Eyes in the dark+Teddy bear': 'That\'s the bear, the odd one in the middle there.',
    'Eyes in the dark+Sandman': 'I don\'t think he\'s got sand enough for all of those.',

    'Heartbeat+Heartbeat': 'One of them was half a step behind to begin with, but I can\'t hear that there are two any more.',
    'Heartbeat+Night watchman': 'Arvid thinks that there\'s a man running after him. The faster he runs the louder it gets.',
    'Heartbeat+Monster': 'He\'s lying down there with his ear against the mattress. My husband sits like that with the wireless.',
    'Heartbeat+Nightmare': 'Your heart doesn\'t know that you\'ve woken up yet, so it\'s still running.',
    'Heartbeat+Big secret': 'I can hear it from here.',
    'Heartbeat+Gravestone': 'I can only hear yours.',
    'Heartbeat+Pillow': 'I used to think it was a man walking in snow when I had my ear to the pillow like that.',
    'Heartbeat+Father': 'Put your ear here and listen. Are they moving furniture in there?',
    'Heartbeat+Teddy bear': 'I can\'t tell which of you it\'s coming from when you hold him as tight as that.',

    'Insomnia+Just one more': 'You were going to give it one more hour when we last spoke, which was before the train went.',
    'Insomnia+Monster': 'I could hear you both talking through the wall, but it sounded as if he was doing the crying.',
    'Insomnia+Nightmare': 'You\'ll have to go to sleep before it can do anything. It\'s been standing ready all night.',
    'Insomnia+Creak': 'I\'ve got to know them all. That was the one by the lamp.',
    'Insomnia+Dead silence': 'You can lie there and listen for the train instead.',
    'Insomnia+Not tired': 'Pretend to be asleep. He\'s breathing on you to find out.',
    'Insomnia+Nap': 'That\'s what you get for lying down before dinner.',
    'Insomnia+Imaginary friend': 'How can he be asleep if you aren\'t?',
    'Insomnia+Shadow': 'You had the bed and it had the floor, but it doesn\'t look to me as if either of you has slept.',
    'Insomnia+Gravestone': 'It says rest in peace on it. You needn\'t look at it like that.',
    'Insomnia+Night shift': 'You might as well come on with the rest of us and get paid for it.',
    'Insomnia+Snoring': 'He told me over dinner that he never sleeps, the one you can hear.',
    'Insomnia+Midnight snack': 'What was it that kept you awake before you had the crumbs?',
    'Insomnia+Duvet': 'Try putting one leg out, if it\'s too hot with it on and too cold with it off.',
    'Insomnia+Moth': 'How long have you been sitting there looking at my lamp, the pair of you?',
    'Insomnia+Mosquito': 'Well, now there\'s something to get up for. Have you got a slipper?',
    'Insomnia+Shadow puppet': 'You can do a swan! You couldn\'t do that when I went off for my coffee.',
    'Insomnia+Hoot': 'The owl\'s at work. I don\'t know what your excuse is.',
    'Insomnia+Blackout': 'At least you can\'t see what time it is now.',
    'Insomnia+Teddy bear': 'Was he looking too rested, since you\'ve turned him round to face the wall?',
    'Insomnia+Blackbird': 'You might as well put the coffee on when that starts.',
    'Insomnia+Morning': 'And now you\'re yawning!',

    'Fridge+Fridge': 'One of them can be for best.',
    'Fridge+Just one more': 'There\'s no point in leaving that slice lying there by itself when you\'ve had the others.',
    'Fridge+Night watchman': 'Arvid looks in on it every round, he says. I\'ve been blaming my sister for the ham.',
    'Fridge+Monster': 'Something at the back of the fridge took him by the hand. He\'s asked if you\'d throw it out.',
    'Fridge+Big secret': 'Look behind the beetroot.',
    'Fridge+Scream': 'Who\'s had the cake? That was for when the relief comes!',
    'Fridge+Worry': 'Does the light stay on when you shut it? I\'ve lain awake over that.',
    'Fridge+Shadow': 'You\'re enormous on that wall when you open the door, but so is the sausage.',
    'Fridge+Gravestone': 'I wouldn\'t eat from either, with the dates that are on them.',
    'Fridge+Growl': 'I haven\'t had my dinner, so it could have been me.',
    'Fridge+Snoring': 'I got up in the night to tell the fridge to turn over on its side.',
    'Fridge+Blackout': 'Leave the door open so that we can all sit round it. There isn\'t another light in the street.',
    'Fridge+Teddy bear': 'She thought that the bear was too hot, so he\'s on the second shelf next to the butter.',
    'Fridge+Black cat': 'The cat was sitting in front of the door before you had even thought of going there.',
    'Fridge+Skeleton': 'Old habit, I suppose. He stood there with the door open for a while before he shut it again.',

    'Just one more+Just one more': 'That\'s how it got to be this late.',
    'Just one more+Ghost story': 'You\'ll have to walk home past the churchyard after that one, the lot of you.',
    'Just one more+Night shift': 'My mother said yes to that the first morning. She was here for thirty years.',
    'Just one more+Sheep number 412': 'You said that about number 411.',
    'Just one more+Mosquito': 'You got that one, but can you hear? There\'s another.',
    'Just one more+Teddy bear': 'If he gets one as well then the giraffe has to have one too. We\'ll be here all night.',
    'Just one more+Glass of water': 'Give him a moment. There was something else he wanted, but he can\'t think what it was.',

    'Night watchman+Night watchman': 'I\'ve had to give them a brandy each. They both say that it was the other one who jumped out.',
    'Night watchman+Monster': 'He\'s begun his round at the other end since he met the monster, but so has the monster.',
    'Night watchman+Nightmare': 'We had to sit with Arvid afterwards. He\'d dreamt that he fell asleep at work.',
    'Night watchman+Creak': 'Arvid\'s stopped halfway up, where he\'ll be until it\'s finished.',
    'Night watchman+Scream': "You can put the poker down. It was him who shouted when he trod on the cat.",
    'Night watchman+Nap': "Don't tell him what time it was when he woke up and shouted that it was two o'clock.",
    'Night watchman+Imaginary friend': 'He nodded to both of you when he let you through.',
    'Night watchman+Whisper': "Tove's had a word with him, so now he whispers the hours in at the keyhole.",
    'Night watchman+Ghost story': 'You shouldn\'t have told him that one, he\'s still got the whole churchyard left to do.',
    'Night watchman+Pillow': 'So that\'s what he\'s got under his cap!',
    'Night watchman+Moth': 'I think Arvid\'s glad of the company. It goes along with him the whole way round.',
    'Night watchman+Lost child': 'She\'s asked him where he lives. It\'s taking him a while to think of it.',
    'Night watchman+Teddy bear': 'I can see an ear sticking out between Arvid\'s buttons.',
    'Night watchman+Morning': 'He\'s put his lantern out! I\'ve never seen him do that before.',

    'Monster+Monster': 'I had that at a boarding house once. They\'d both been told that the bed was free.',
    'Monster+Nightmare': 'He sat up in bed shouting that there was a child in it.',
    'Monster+Creak': 'What did you expect it to do? He weighs more than the bed.',
    'Monster+Big secret': 'I\'ve promised not to pass on what he\'s really called, but it\'s not what you\'d think.',
    'Monster+Not tired': 'I\'d give him a hand with the roar if I were you, he\'s been at it all evening.',
    'Monster+Dust bunny': 'He\'s had that one since it was quite small.',
    'Monster+Worry': 'Your ankles have got so thin, he says. He\'d like you to have some of his dinner.',
    'Monster+Imaginary friend': 'I\'m staying out of it. They don\'t believe in each other.',
    'Monster+Tent': 'Where\'s he supposed to lie? That goes right down to the ground.',
    'Monster+Shadow': 'That\'s how the shelf came down, when he was turning round to see it from behind.',
    'Monster+Lantern': 'It\'s empty just now, if you want to look under the bed. He\'ll hold that for you.',
    'Monster+Ghost story': 'I\'ve had to move up for him. He wants to sit next to somebody until she gets to the end.',
    'Monster+Night shift': 'My brother\'s got the same hours, but not the long break in the middle.',
    'Monster+Midnight snack': 'I gave him half of mine, but he sniffed at it and asked if there was any cheese.',
    'Monster+Sheep number 412': 'You counted him along with the rest when he went over the fence.',
    'Monster+Father': 'I tried to catch your father\'s eye while he was telling us that there\'s no such thing.',
    'Monster+Warm milk': 'Don\'t laugh, but he\'s got a white moustache right out to the ears.',
    'Monster+Shadow puppet': 'Who\'s that supposed to be? He\'s never met a monster that looks like the one on your wall.',
    'Monster+Lost child': 'Is that the third time this week he\'s brought her back? He\'s got his own work to do.',
    'Monster+Blackout': 'He\'d just put the kettle on.',
    'Monster+Pyjamas': 'I\'d no idea they came in that size. He suits stripes!',
    'Monster+Diary': 'He\'s underlined it in his, where it says that he saw a foot.',
    'Monster+Mother': 'She\'s told him to wash his hands before he touches anything in here, and he\'s gone to do it.',
    'Monster+Goodnight kiss': 'He\'s been going round bumping into things ever since he got it on the nose.',
    'Monster+Phantom': 'The phantom\'s still brushing the fur off after he walked right through her in the dark.',
    'Monster+Morning': 'We won\'t see him before the lamps are turned down again. He pulled his feet in when that came.',

    'Bunk bed+Nightmare': 'I moved the ladder, since they\'re both in the lower one.',
    'Bunk bed+Creak': 'I\'d put a new screw in before you go up there again. I found the old one in my hair.',
    'Bunk bed+Rustle': 'It came from the lower bunk. That\'s the empty one.',
    'Bunk bed+Imaginary friend': 'Your brother says that the top one\'s taken, so he\'s asked if he can come in with us.',
    'Bunk bed+Ghost story': 'Look out for an arm at the end. She\'s telling it from up there.',
    'Bunk bed+Night shift': 'The top one is for the day shift. We\'ve always kept it made up for them.',
    'Bunk bed+Midnight snack': 'I\'ve shaken the sheet twice. I\'ll have to start wearing a hat in bed.',
    'Bunk bed+Sheep number 412': 'Over both bunks without touching the top one! I\'ll give it a six for that.',
    'Bunk bed+Father': 'We all had to pull before your father came out of the lower one when he\'d finished reading.',
    'Bunk bed+Ceiling stars': 'You\'re so close to them in the top one that you can see the glue.',
    'Bunk bed+Teddy bear': 'The bear never made a sound when he fell out of the top one in the night.',
    'Bunk bed+Glass of water': 'I\'d like that on the floor, please. I had the last one down my neck.',

    'Nightmare+Night shift': 'I\'ve had that one. A man tapped me on the shoulder and said that I could go home, and I woke up shouting.',
    'Nightmare+Midnight snack': 'I did tell you not to have the cheese.',
    'Nightmare+Pillow': 'Turn it over, it was on that side.',
    'Nightmare+Duvet': 'Hold still, you\'re all tangled up in it! That\'s not an arm, that\'s a corner.',
    'Nightmare+Pyjamas': 'Is that the one where you\'re at work in those? I have that one too.',

    'Creak+Not tired': 'I hope he didn\'t hear what you said about his singing. He\'s been on the top step all this time.',
    'Creak+Whisper': '"Keep to the edge of the step," she whispered to me. I believe she\'s done that before.',

    'Dead silence+Gravestone': 'The old man would have liked that. He used to knock on the wall when one of us moved a chair.',
    'Dead silence+Father': 'My father used to ask what I\'d broken before I\'d got my coat off.',

    'Big secret+Not tired': 'Shall we let him stay up? He says that he\'ll tell us what it is.',
    'Big secret+Gravestone': 'Rolf knows whose most of those are, but he won\'t say.',
    'Big secret+Father': 'We\'re not to know that he\'s standing over there behind the door with a cake.',
    'Big secret+Little brother': 'He\'s told no one except your mother and me and the man who drives the train.',

    'Scream+Scream': 'You frightened her and she frightened you, and I\'ve gone and spilt my coffee.',
    'Scream+Lost child': 'That\'s good, do that again, but stay where you are!',

    'Not tired+Not tired': 'Look at my lamp swinging! That\'s the pair of them jumping up there.',
    'Not tired+Sheep number 412': 'Sverre will have to begin all over again, now that it\'s been taught to jump backwards.',
    'Not tired+Warm milk': 'I counted half a mug before his forehead hit the table.',
    'Not tired+Pyjamas': 'He\'s got them on. They\'re on his head, but he\'s got them on.',
    'Not tired+Teddy bear': 'We\'ll put the bear to bed, then. He says that it\'s the bear who\'s tired.',
    'Not tired+Sandman': 'That boy\'s had so much of it thrown at him that he wants a bucket to keep it in.',
    'Not tired+Morning': 'Now he\'s tired.',

    'Dust bunny+Dust bunny': 'There were two of them until they rolled into each other behind the door.',
    'Dust bunny+Held breath': 'You might have waited until I\'d got the dustpan! It\'s gone in under the bed.',
    'Dust bunny+Sheep number 412': 'I think somebody ought to tell that sheep that it isn\'t a lamb.',
    'Dust bunny+Teddy bear': 'Have you got a needle? There\'s some of that coming out of his side.',
    'Dust bunny+Mouse': 'The mouse took a bit of it home for the nest.',
    'Dust bunny+Draught': 'I swept it out in that wind, and it\'s been coming back in under the door ever since.',
    'Dust bunny+Attic': 'My aunt\'s got one of those up there with a hat on. She says good morning to it.',
    'Dust bunny+Broomstick': 'That\'s what a broom is for, but don\'t let Hjordis hear you say it.',

    'Nap+Mosquito': 'I\'ll hold his arms, if you want to have a go. It\'s landed on his nose.',

    'Rustle+Tent': 'Whatever that is, it\'s found the sausages.',

    'Worry+Gravestone': 'All that worrying about his chest, and it was a horse that got him in the end.',
    'Worry+Sheep number 412': 'What if the fence is too high for it? I hadn\'t thought of that before you said it.',
    'Worry+Father': 'Your father\'s lying there with the same one on the other side of the wall.',
    'Worry+Blackout': 'I know it was a gust that did it, but I\'d still like you to go out there and look.',
    'Worry+Teddy bear': 'You told him all of it while he kept a perfectly straight face.',
    'Worry+Hope': 'If you\'ve only got room for one of them in your pocket, leave the other one here.',
    'Worry+Morning': 'What was it that was so terrible? I can\'t remember either.',

    'Imaginary friend+Imaginary friend': 'I\'ll have to cut the cake again. Does the other one want a fork?',
    'Imaginary friend+Shadow': 'I wouldn\'t mention shadows to him. He hasn\'t got one himself.',
    'Imaginary friend+Gravestone': 'He read the name on it out loud. It was his.',
    'Imaginary friend+Midnight snack': 'How am I to ask him if it was him who had it?',
    'Imaginary friend+Father': 'Your father\'s sat down on him! Get up, get up!',
    'Imaginary friend+Lost child': 'I\'d like to thank him for waiting there with her until we came, if you\'ll tell me where he is.',

    'Tent+Tent': 'You can hear every word they say in there, so they\'ll have heard all of ours.',
    'Tent+Snoring': 'One of them in there is asleep, which is why the rest of us are sitting out here.',

    'Whisper+Gravestone': 'You can tell him, he won\'t pass it on.',
    'Whisper+Father': 'You said that it was the kettle when I\'d just told him that it was nothing.',

    'Shadow+Father': 'I was behind the stove with a poker when it filled the wall. It was your father in his socks.',
    'Shadow+Moth': 'There\'s an eagle on the ceiling! Oh, it\'s sitting on the lamp glass.',

    'Held breath+Father': 'Your father\'s outside the door, holding his as well.',
    'Held breath+Teddy bear': 'Don\'t try it against him, he\'s been doing it ever since they sewed him up.',

    'Ghost story+Ghost story': 'The second one was about the man who told us the first.',
    'Ghost story+Night shift': 'None of ours are made up, the ones we tell each other over the coffee.',
    'Ghost story+Father': 'Your father told it in one sentence, which was mostly about the lamp.',
    'Ghost story+Lost child': 'She knew one as well. It was about some parents.',

    'Night shift+Father': 'He\'s gone back, because your mother asked him who\'d relieved him when he got home.',
    'Night shift+Dawn chorus': 'We all put our caps straight when those start up, in case it\'s the relief.',

    'Cottage+Snoring': 'There\'s a row of small beds in there with a nose sticking up out of every one of them.',

    'Growl+Midnight snack': 'I threw it the crust. It would like to know what was on it.',
    'Growl+Father': 'I only asked him if he was awake!',
    'Growl+Teddy bear': 'I\'d have him looked at. Mine never did that.',

    'Snoring+Snoring': 'They take it in turns. I ought to know, I\'m the one lying in the middle.',
    'Snoring+Mosquito': 'There was a mosquito in here until he breathed in.',
    'Snoring+Glass of water': 'The water\'s all the way over on the table, but he\'s making rings in it.',
    'Snoring+Sleeping beauty': 'They never put that in the book.',
    'Snoring+Coffin': 'I think you\'d better open that, quickly.',

    'Midnight snack+Sheep number 412': 'Don\'t say anything about mint sauce while it\'s standing there.',
    'Midnight snack+Father': 'That\'s him over there in the dark with the other half of it in his hand.',
    'Midnight snack+Pyjamas': 'There\'s a chicken leg in your breast pocket.',
    'Midnight snack+Teddy bear': 'You\'d put a plate out for him, hadn\'t you? I found it on the stairs, licked clean.',

    'Sheep number 412+Sheep number 412': 'You can\'t have two with the same number. Begin again!',
    'Sheep number 412+Duvet': 'Feathers, I told it, when it asked what we\'d put in there.',
    'Sheep number 412+Werewolf': 'What number is he supposed to be, that one with the long teeth who\'s licking his lips?',
    'Sheep number 412+UFO': 'That was a very good jump! It hasn\'t come down yet.',

    'Pillow+Father': 'He\'s got it over his head. You\'ll have to pull at his toe if you want anything from him.',
    'Pillow+Coffin': 'How kind of you. I\'d have wanted one too.',

    'Father+Warm milk': 'The first lot boiled over on your father\'s paper while he was reading it to me.',
    'Father+Mosquito': 'Your father\'s up on the bed in his nightshirt, telling it to come down and fight.',
    'Father+Shadow puppet': 'My father could only do the dog as well. We had to have dogs in everything.',
    'Father+Hoot': 'It won\'t leave our roof any more since your father had to go and hoot back at it.',
    'Father+Pyjamas': 'Your father was going to look at the church clock in those, but he met half the street.',
    'Father+Teddy bear': 'You\'d better leave him up there with it. That\'s his own, from when he was small.',
    'Father+Fairy': 'Your father could have had anything he liked, and we\'ve got a new pipe for the stove.',
    'Father+Grandfather': 'Whose turn was it to go down and see to the fuse? They\'ve been at it since dinner.',
    'Father+Bonfire': '"Stand back," he said. That\'s his eyebrows you can smell.',
    'Father+Darkest hour': 'I met him in the kitchen. He put the kettle on without asking me anything.',

    'Ceiling stars+Astronomer': 'I found him flat on the floor, looking up at those, where there isn\'t a lamp in the way.',

    'Duvet+Lost child': 'Let her get warm before you start asking her what she\'s called.',

    'Moth+Moth': 'I think that\'s your good coat they\'re on.',
    'Moth+Full moon': 'So that\'s what it was after! It\'s been flying at my lamp all this time.',
    'Moth+Fairy': 'She rode it twice round the lamp and fell off.',

    'Mosquito+Blackout': 'You can\'t see it now, but it can still smell you.',
    'Mosquito+Fairy': 'That wasn\'t a mosquito. You might look before you hit out!',

    'Shadow puppet+Shadow puppet': 'There are two rabbits up there, and I\'ve got my hands in my pockets.',
    'Shadow puppet+Blackout': 'I\'ll never know what that rabbit was going to do.',

    'Hoot+Hoot': 'They\'ve been asking each other that all night. I think they\'ve only got the one word.',

    'Lost child+Lost child': 'They\'ve found each other. That\'s half the job done.',
    'Lost child+Teddy bear': 'You have to understand that it was the bear who was lost. She\'s been out looking for him.',

    'Teddy bear+Glass of water': 'I\'ve only just hung him up by the ears, so there\'s no putting the child down yet.',
    'Teddy bear+Fairy': 'She gave him a new eye. It\'s blue, and the other one\'s brown.',

    'Glass of water+Glass of water': 'I\'d look first. The one on the left is my husband\'s teeth.',
    'Glass of water+Skeleton': 'It went straight through him. I\'ll get a cloth.',

    'Fairy+Fairy': 'I\'d keep them apart if I were you, there was something about a christening.',

    'Lit window+Lit window': 'Look, they\'re waving to each other! That\'s my sister\'s window on the left.',

    'Diary+Diary': 'They don\'t say the same about Saturday.',
    'Diary+Grandfather': 'Saturday the thirteenth of August, it says, slept until it was dark. He never wrote any more about it than that.',


    'Torch+Torch': 'If the batteries are in the other torch, then which one is this?',
    'Torch+Hole in the floor': 'You shone it down there and something shone back.',

    'Ogre+Slippers': 'I think you\'ll have to order them, because he\'s got those on his thumbs.',

    'Prowler+Prowler': 'Which of them do we ring about, when they\'re both standing there with their hands up?',
    'Prowler+Loose floorboard': 'I\'d have told him about that one if he\'d rung first. Third from the door.',
    'Prowler+Little brother': 'The silver\'s still here, but he read to your brother for half the night before he left.',
    'Prowler+Grandfather': 'Grandfather was so glad to see a tall man in the house that he got him to lift down a box.',

    'Moonlight+Attic': 'My aunt thought that somebody was dancing in the dust up there when that came in.',

    'Mother+Mother': 'You should have put a jumper on. I\'m sorry, but I agree with both of them.',
    'Mother+Face at the window': '"Come in," she said, "you\'ll catch your death out there."',
    'Mother+Skeleton': 'Your mother took one look at him before she got the soup out.',
    'Mother+Word in the dust': 'Your mother had the cloth in her hand already, but you got there first.',
    'Mother+Spider': 'Has she carried it out? Then I can get down from the counter.',

    'Dark figure+Dark figure': 'I thought there was only the one of those. Would you mind if I came round behind the counter?',
    'Dark figure+Goodnight kiss': 'That must have been its first. It\'s had to go outside for a bit.',

    'Sandman+Sandman': 'I\'ve had to step over the pair of them all evening. They must have thrown at the same moment.',
    'Sandman+Alarm clock': "That was a whole sack of sand for nothing!",
    'Sandman+Baby': 'Ask him to come back, would you? He was as far as the gate when that one opened its mouth.',

    'Sleeping beauty+Alarm clock': 'Why didn\'t they think of that?',

    'Little brother+Little brother': 'That was your lamp. I saw it coming.',
    'Little brother+Wet bed': 'We\'ve agreed that it must have rained. You might open the window a bit.',
    'Little brother+Poltergeist': 'I\'ve asked them both about the plates. It wasn\'t your brother or the ghost.',
    'Little brother+Word in the dust': 'Your brother\'s drawn a moustache on the S.',
    'Little brother+Raven': 'Who\'s taught it that word? Don\'t let your mother hear it!',

    'Family secret+Family secret': 'So that\'s where he got those ears from.',

    'Door ajar+Skeleton key': 'It\'s open already, you don\'t need that.',


    'Phantom+Phantom': 'I\'ve asked to see the papers. They both say that they had the house first.',
    'Phantom+Cold feet': 'That\'s one thing less for her to think about, not having any.',
    'Phantom+Night nurse': 'Tove went and got her another blanket when she couldn\'t find a pulse anywhere.',
    'Phantom+Hall mirror': 'How can she do her hair in that? I can\'t see anybody in it.',

    'Grandfather+Grandfather': '"It was better before," says the one. I don\'t think the other one\'s got his hearing aid in.',
    'Grandfather+Baby': 'Not a tooth between them, and they\'ve been talking since breakfast.',
    'Grandfather+Cocoa': 'You\'ve been given the skin off his. That\'s an honour, he thinks it\'s the best bit.',
    'Grandfather+End of the world': 'He slept through the last one, he says, so he\'d like his coffee before this one starts.',
    'Grandfather+Seance': '"What is it?" he shouted from the next room. That\'s what comes of asking for him by name.',
    'Grandfather+Zombie': '"You\'re looking well, Arne," he said. They were at school together.',
    'Grandfather+Small hours': 'Grandfather\'s up already. There\'s porridge for the lot of us.',
    'Grandfather+Old photograph': 'I asked him what they died of, and he hasn\'t finished with the front row yet.',

    'Echo+Echo': 'I can\'t hear which of them started, they\'re still at it, still at it.',

    'Alarm clock+Baby': 'You don\'t need both.',
    'Alarm clock+Blackbird': 'You can only reach the one of them when they both go off.',

    'Astronomer+Astronomer': 'I got a look in the left one. It was a very big eye.',
    'Astronomer+Mist': 'I\'ll make some tea. He\'s been waiting for that comet since he was a boy, and then comes this.',
    'Astronomer+UFO': 'I saw him look at it for quite some time. Since then he\'s been looking at his boots.',

    'Baby+Baby': 'The first one had stopped at last when you put that one down next to it.',
    'Baby+Howl': 'The dog gave up first.',

    'Sigh+Attic': 'I saw the dust up there lift a little before it came down again.',


    'Black cat+Black cat': 'That\'s one from each side. I\'m not crossing there!',
    'Black cat+Mouse': 'Half of it\'s been left for you, on the pillow.',
    'Black cat+Good dog': 'The cat\'s moved up on the wardrobe for good, she says. He\'d wanted to say hello.',
    'Black cat+Milky Way': 'There\'s a corner gone where the cat\'s been lapping at it ever since the lamps went down.',
    'Black cat+Rocking chair': 'That was its tail you rocked on.',

    'Mouse+Giant': 'You\'ll find him up on the church, where he\'s staying until it\'s gone.',
    'Mouse+Grandfather clock': 'It ran up, the clock struck one and it ran down again. Haven\'t we had that before?',
    'Mouse+Skeleton': 'Something\'s moved in behind his ribs. It tickles when it turns round, he says.',

    'Giant+Giant': 'I had to hold on to the shelf when they shook hands.',

    'Good dog+Good dog': 'Who\'s a good dog, then? Yes, both of you.',
    'Good dog+Werewolf': 'Which of them had the lead? I only saw them go out.',
    'Good dog+Clean sheets': 'He went round and round on them until he\'d got them right. You\'d better find some others.',
    'Good dog+Empty chair': 'He still goes and lies down beside it at the time when there used to be a sandwich.',
    'Good dog+Crone': 'She\'s embroidered his name on the cushion. He was supposed to be dinner.',
    'Good dog+Marshmallow': 'The marshmallow went first, and then he had the stick.',
    'Good dog+Hour of the wolf': 'You\'re to stay where you are until it\'s over. That\'s his head on your feet.',

    'Cocoa+Cocoa': 'One for each hand, that\'s nice.',


    'Werewolf+Morning': 'Throw him a blanket, would you? He\'s lying out on the grass with nothing on.',

    'Cold feet+Cold feet': 'I\'m not going first. They\'re just as cold as yours are.',

    'Knock+Knock': 'I\'m not answering that. They\'ve been knocking at each other since I came in.',

    'End of the world+Snooze': 'You asked for nine more minutes and you got them.',

    'Draught+Skeleton': 'I asked him where he could feel it, and he said in every single bone.',
    'Draught+Word in the dust': 'There\'s nothing left of that. You might have shut the door before you read it to me.',
    'Draught+Hope': 'Get your hand round it! There, it\'s still going.',


    'Gravedigger+Gravedigger': 'The ladder didn\'t reach down to them any longer by the time they\'d finished talking.',
    'Gravedigger+Zombie': 'I\'ve told Rolf that he ought to put something heavy on top, now that he\'s filled it in twice.',

    'White lady+Last train': 'Einar looked the other way when she got on without a ticket.',

    'Night nurse+Zombie': 'She thinks he\'s got a better colour tonight.',
    'Night nurse+Crone': 'She\'s brought a jar of something for him, and Tove won\'t have it in here before she\'s smelt it.',

    'Hill+Hill': 'I\'d say that\'s a valley, there in the middle.',

    'Mist+Mist': 'Which one of those is in front?',

    'Wardrobe+Wardrobe': 'You come out at the front of the other if you go in at the back of that one.',


    'Old house+Bonfire': 'No, don\'t! That\'s as dry as my matches, and there are people living in it.',

    'Black hole+Slippers': 'That\'s both of them gone, then.',


    'Poltergeist+Poltergeist': 'We\'d better find you some tin plates.',


    'Slippers+Slippers': 'I make that four without a pair among them.',

    'Falling star+Falling star': 'You were looking at me both times.',

    'Full moon+Full moon': 'Linnea will be over here complaining about the light if she sees that you\'ve got two.',
    'Full moon+Morning': 'That\'s what comes of staying up. Look at it, hanging there over the church all pale.',

    'Man in the corner+Man in the corner': 'We\'ll have to sit over here, since they\'ve taken a corner each.',


    'Old doll+Old doll': 'Weren\'t they the other way round just now?',

    'Cradle+Cradle': 'If you sit down in between you can rock one with each foot.',

    'Zombie+Baker': 'They meet on the corner every night when Mads goes to light the oven, but only Mads says hello.',


    'Spider+Spider': 'There was another one just as big when I went for my coat. That one looks very full.',

    'Missing hour+Missing hour': 'A quarter past, I make it, but I couldn\'t tell you what.',

    'Marshmallow+Marshmallow': 'You had them both on the same stick when it went in the fire.',

    'Twelve strokes+Twelve strokes': 'That\'s twenty-four. Arvid ran up to the church to look at the clock, and it said four minutes past two.',



    'Raven+Raven': 'You won\'t get their word out of them while you\'re listening.',

    'Hope+Hope': 'You can nearly read with two of those.',


    'Morning+Morning': 'Two in a row? We haven\'t even had the first one.'
  },

  DEEDS: [
    ['Nobody noticed', 'You got a lamp all the way down in one go without waking whoever was lying beside it!', S => !!(S.works && S.works.clean)],
    ['Number three', 'You\'re holding the line, as you\'ve been told to.', S => S.got['Hold music']],
    ['One line shorter', 'You struck out the wage that nobody had asked for and nobody has complained.', S => S.wage === 0],
    ['Lights out', 'You turned the lamp down to see better.', S => Object.keys(S.was).length >= 1],
    ['It was only the chair', 'That\'s forty things you\'ve stared at in the dark! Most of them were what they were.', S => Object.keys(S.was).length >= 40],
    ['Just checking', 'You turned the lamp down to look at the child. She says that you look different, too.', S => S.was.Child],
    ['He was the coat', 'You met the man in the corner, turned the lamp up and hung him on his peg with the other coats.', S => has(S, 'Man in the corner', 'Coat on a chair')],
    ['Good night, then', 'You\'ve read the story and one more, fetched the water, seen to the night light and left the door ajar.', S => has(S, 'Bedtime story', 'Just one more', 'Glass of water', 'Night light', 'Door ajar')],
    ['Room for one more', 'A little brother, a baby, a dog, cold feet and crumbs have all got into your bed.', S => has(S, 'Little brother', 'Baby', 'Good dog', 'Cold feet', 'Crumbs in bed')],
    ['One bathroom', 'The whole family is up at the same time, grandfather too, and queueing for the bathroom in their nightshirts!', S => has(S, 'Mother', 'Father', 'Child', 'Little brother', 'Baby', 'Grandfather')],
    ['To let', 'The old house comes with a phantom, a wardrobe that isn\'t empty and cold breath on every floor.', S => has(S, 'Old house', 'Phantom', 'Wardrobe monster', 'Cold breath')],
    ['The food chain', 'There was a moth, a spider and a mouse on the shelf with the black cat last night.', S => has(S, 'Moth', 'Spider', 'Mouse', 'Black cat')],
    ['Unsuitable for children', 'The ogre, the spindle, the crone and the wolf on the wall all came out of the nursery.', S => has(S, 'Ogre', 'Spinning wheel', 'Crone', 'Wolf on the wall')],
    ['Every hour of it', 'You sat up with midnight, the small hours, the hour of the wolf and the darkest one.', S => has(S, 'Midnight', 'Small hours', 'Hour of the wolf', 'Darkest hour')],
    ['Go to bed', 'It\'s the middle of the night where you are too, you know. The shop will still be here tomorrow.', S => S.sales >= 1 && new Date().getHours() >= 1 && new Date().getHours() < 5],

    ['Against her will', 'Ebba paid for that sleep out of her own money box. She\'s had it now, all of it, and she wants the money back.', S => ['Sleep', 'Deep sleep', 'Nap'].some(x => S.folk.ebba.bag.includes(x))],
    ['Ages six and over', 'You sold Ebba a ghost story. Now her parents want the lamp left on all night and the door open.', S => S.folk.ebba.bag.includes('Ghost story')],
    ['On the lid', 'Arvid\'s sitting on the box where he keeps the dark that he bought from you.', S => ['Dark', 'Pitch dark'].some(x => S.folk.arvid.bag.includes(x))],
    ['Hers is better', 'Gunnhild bought the growl. Then she did one of her own, which they heard at the station.', S => S.folk.gunnhild.bag.includes('Growl')],
    ['What monsters eat', 'Grom took the child home with him and by midnight she\'d put bows on both his horns.', S => ['Child', 'Little brother', 'Baby'].some(x => S.folk.grom.bag.includes(x))],
    ['Somebody to hold', 'Grom\'s got a teddy bear!', S => ['Teddy bear', 'Bodyguard'].some(x => S.folk.grom.bag.includes(x))],
    ['Not yet', 'Tove sent the gravedigger away again because she hadn\'t finished with the patient.', S => S.folk.tove.bag.includes('Gravedigger')],
    ['Still Tuesday', 'Sverre\'s bought everything you have to sleep on. He\'s asking if you\'ll be getting more in.', S => S.folk.sverre.bag.filter(x => BY[x] && BY[x].tags.includes('sleep')).length >= 5],
    ['Below the belt', 'An alarm clock, for Sverre!', S => S.folk.sverre.bag.includes('Alarm clock')],
    ['Fresh today', 'You sold the baker his own buns.', S => S.folk.mads.bag.includes('First batch')],
    ['It is for a friend', 'Ask bought something pretty from you and hung it up at home. It\'s behind the black curtain.', S => S.folk.ask.bag.some(x => BY[x] && BY[x].tags.includes('pretty'))],
    ['Field work', 'Linnea hung the painted stars on her ceiling and has discovered one that wasn\'t there before.', S => S.folk.linnea.bag.includes('Ceiling stars')],
    ['She had read about it', 'Linnea held the daylight at arm\'s length with her eyes shut and wanted to know whether it was safe to look at.', S => ['First light', 'Morning'].some(x => S.folk.linnea.bag.includes(x))],
    ['Back already', 'Rolf buried that zombie himself!', S => S.folk.rolf.bag.includes('Zombie')],
    ['Test flight', 'Hjordis left her hat on the church tower when she tried the broomstick.', S => S.folk.hjordis.bag.includes('Broomstick')],
    ['Is anybody there', 'Selma answered before they\'d finished asking, at that seance you sold her.', S => S.folk.selma.bag.includes('Seance')],
    ['Do not wake the customer', 'Jorunn hasn\'t the least idea what she\'s bought from you.', S => S.folk.jorunn.bag.length >= 6],
    ['Tickets, please', 'Einar asked the ghost train for its ticket and was asked for his own.', S => S.folk.einar.bag.includes('Ghost train')],
    ['The other half of the bed', 'She bought the snoring because it\'s been so quiet in there since he went.', S => S.sold.Snoring],
    ['A gift', 'The mosquito was for his brother!', S => S.sold.Mosquito],
    ['Sleeps right through', 'A young couple took the baby and haven\'t been in since. The street can hear that they\'re at home.', S => S.sold.Baby],
    ['Same bed', 'You sold the clean sheets first and then the crumbs to go in them.', S => S.sold['Clean sheets'] && S.sold['Crumbs in bed']],
    ['Nine minutes', 'The alarm clock\'s owner came back for the snooze.', S => S.sold['Alarm clock'] && S.sold.Snooze],
    ['Passed on', 'That worry\'s sold and you needn\'t keep checking.', S => S.sold.Worry],
    ['Time and a half', 'The overtime has gone on the pile with the rest.', S => S.sold.Overtime],
    ['Mind the last one', 'He\'s already been down that step you sold him, the one that isn\'t there.', S => S.sold['Extra step']],
    ['Something to be ashamed of', 'You took money for a lost child, which you haven\'t mentioned to anybody.', S => S.sold['Lost child']],
    ['Overdue', 'The library wants the end of the world back!', S => S.sold['End of the world']],
    ['Small change', 'The till hasn\'t added up since that black hole.', S => S.sold['Black hole']],
    ['No charge for the bag', 'There was some hope left on the shelf when a woman came in who had run out.', S => S.sold.Hope],

    ['A naked flame', 'That\'s the third cosy house to burn down!', S => S.news.hot >= 3],
    ['You were up anyway', 'You sat and listened to all those people you\'ve put to sleep.', S => S.news.sleep >= 10],
    ['Hall light on', 'People have paid you good money not to dare to turn the lamp down!', S => S.news.scary >= 10],
    ['With your eyes shut', 'You found one new thing after another without even lighting the lamp.', S => S.streak >= 9],
    ['Lying awake', 'You lay awake and went through all hundred of the mixes that came to nothing.', S => S.misses >= 100],
    ['Number 412', 'Four hundred and twelve of them haven\'t worked. The last one looked straight at you as it jumped.', S => S.misses >= 412],
    ['They went home to bed', 'The ones who got tired of waiting aren\'t sleeping either, you know!', S => S.lost >= 12],
    ['Open all night', 'That\'s a hundred things sold in the dark. At least half of them were what people had asked for.', S => S.sales >= 100],
    ['Under the pillow', 'With all those coins in there you\'re lying a foot higher than you were.', S => S.coins >= 2000],

    ['He had to look', 'When the answer was a shadow the stranger turned round to see if he had one.', S => S.folk.stranger.bag.includes('Shadow')],
    ['The going rate', 'A very small lady came in and paid very well. When she\'d gone the whole quay counted its teeth.', S => S.folk.collector.bag.length >= 1],
    ['Nothing for her', 'The small lady looks at your mouth and shakes her head every time she comes in.', S => S.folk.collector.bag.length >= 3],
    ['Under your own bed', 'When you opened the hatch, something down there moved over to make room.', S => S.low.open],
    ['Always twelve', 'There were twelve steps this time as well. You don\'t count them out loud any more.', S => S.low.trips >= 12],
    ['Not made up', 'You gave a thing back to an owner who\'d given up telling people that it ever existed.', S => Object.keys(S.back).length >= 1],
    ['All accounted for', 'It\'s very quiet in the street at night now that they\'ve all got back what they\'d lost.', S => Object.keys(S.back).length >= 14],
    ['Most of a word', 'It took the whole counter to say hello to you.', S => S.sib.night >= 1],
    ['Through the skylight', 'There was dancing when you gave away that sunshine.', S => S.sib.night >= 3],
    ['To the last page', 'You followed one of them the whole way. You can put the lamp out now.', S => ['ebba', 'arvid', 'gunnhild', 'grom', 'tove', 'sverre', 'mads', 'ask', 'linnea', 'rolf', 'hjordis', 'selma', 'jorunn', 'einar'].some(p => S.folk[p].step >= 3)],
    ['You did not skip a page', 'They\'ve noticed that you\'ve read all of their stories to the end.', S => ['ebba', 'arvid', 'gunnhild', 'grom', 'tove', 'sverre', 'mads', 'ask', 'linnea', 'rolf', 'hjordis', 'selma', 'jorunn', 'einar'].every(p => S.folk[p].step >= 3)],
    ['So it did come', 'When you\'d made morning the whole street came out in their slippers to look at it.', S => S.got.Morning],
    ['Closing time', 'One of them paid for the morning. The rest are out in it for nothing!', S => S.sold.Morning]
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
  ['Skeleton key', 'The key finds the lock before you do. It\'s as far in under the bed as an arm can reach.'],
  ['', 'It turns without a sound, because it\'s been kept oiled from the other side.', { low: 60 }],
  ['', 'The air that comes up is as warm as the inside of a duvet. There\'s a voice talking a long way down, while the others pretend not to hear it.'],
  ['', 'You go down backwards, counting in a whisper, until your foot goes looking for one more after twelve.', { hold: 1500 }]
],
HATCH: [
  [S => S.low.open, ['You still jump the last metre into bed, although there\'s a flight of steps underneath it.', 'You leave it open a crack. "A bit more," says a voice down there.']],
  [S => S.got['Skeleton key'], ['You\'ve got a key to every door in the house now, including the one under your bed.', 'On the shelf the key has turned round again to point at the floor.']],
  [S => S.sales > 40, ['It\'s locked, and a voice asks through the crack if it\'s morning yet. You\'ve shaken your head before you remember how dark it is down there.', 'You knock, and the whispering down there stops.']],
  [() => 1, ['You don\'t remember buying that bed, or the hatch underneath it.', 'You lie on your stomach and pull at it. "It isn\'t time yet," says a voice underneath.', 'It\'s locked, and behind it there\'s a smell of wool and of a person who hasn\'t been out of bed for a very long time.']]
],
DOWN: {
  first: 'This is further in under the bed than people go. What they lose at night ends up here, and it talks. Tap what you think this one was with and send it down on the rope.',
  beam: 'Have you looked underneath?',
  quiet: 'They\'re all pretending to be asleep down there. You\'ll need more things to go looking with.',
  none: ['It comes up again with a crease down one side, like a cheek.', 'They feel it all over down there like people looking for the matches.', '"That\'s not mine," says a voice, once it\'s found its glasses.', 'Nothing happens. A moment later it happens a little nearer.', 'Some eyes come up to have a look at it before they go back to bed.', 'It comes straight back up, a little warmer than when you sent it down.', 'The rope goes on swinging for a while after you\'ve got it up.', 'It\'s come up damp from being breathed on.', 'There was some whispering and a giggle until one of them was told to be quiet.', 'All the answer you get is a clock that strikes one, a long way down.', 'They held it up against the dark to see if they went together.', 'You have to wait while a yawn goes round down there.', 'They\'d hoped for something else when they heard the rope.'],
  again: ['They\'ve had that one down there before, so they won\'t be got up twice for the same thing.', 'That\'s got cobwebs on it from the last time it was down there.'],
  up: ['There\'s enough weight on the rope for you to start pulling.', 'Whatever\'s got hold of the rope was pretending to be asleep a moment ago.']
},
LOST: {
  'The right side': ['Every time she gets up on the wrong one of us, after lying in the middle all night, she\'s cross until lunch.', ['Bed', 'Bunk bed', 'Morning']],
  'A cool spot': ['It was a hot night. He kept turning it over to find me, until he\'d used up both sides.', ['Pillow', 'Clean sheets']],
  'The moral': ['The wolf was dead and the girl was safe, but her father had fallen asleep before he got to me at the bottom of the page.', ['Bedtime story', 'Good book', 'Father', 'Snoring']],
  'The end of a dream': ['She had her hand on the door when the wretched thing rang, as it does every day at that time. I was right behind it.', ['Alarm clock', 'Snooze', 'Morning']],
  'The third wish': ['When he rubbed it he spent the first on gold and the second on more gold, but me he put somewhere safe.', ['Magic lamp', 'Fairy', 'Silent wish']],
  'The marble': ['You dropped me in March and lay with your ear to the boards to hear me land, which I haven\'t done yet.', ['Loose floorboard', 'Hole in the floor']],
  'Aunt Inger': ['The whole family was in that frame, and the dog. My sister fetched the scissors when I went to sea.', ['Family secret', 'Old photograph']],
  'Half past two': ['I was up next and I had my coat on already when the church clock got to four minutes past two and stopped.', ['Grandfather clock', 'Missing hour', 'Night watchman', 'Alarm clock']],
  'The best excuse': ['First she was thirsty and then she\'d hurt her toe. She was saving me for last, but she\'d forgotten what I was when she got to me.', ['Glass of water', 'Not tired', 'Just one more', 'Child']],
  'The last slice': ['There was a note on me with a name on it. When the light came on in the middle of the night he\'d already brought a fork.', ['Fridge', 'Midnight snack']],
  'The potatoes': ['They sent the boy down for us in October. He turned round on the fourth step, where it got too dark for him.', ['Fear of the dark', 'Cellar', 'Stairs', 'Pitch dark']],
  'The trousers': ['The whole class was looking at him up at the blackboard. I was at home on the chair when he woke up shouting.', ['Nightmare', 'Sleep', 'Deep sleep', 'Pyjamas']],
  'The fourth farmer': ['There were four of us walking home when the light stopped over the field. I was the one who waved to it.', ['UFO', 'Eyes in the dark']],
  'The back wall': ['I had coats on one side of me and snow on the other, with a great many firs in it. I gave way when a child leaned on me.', ['Woods', 'Wardrobe']],

  'A yawn': ['I was what came out when she opened her mouth to say that she was wide awake.', ['Not tired', 'Just one more', 'Child'], 'ebba',
    '"That isn\'t mine," says Ebba, with both hands over her mouth. By now the baker\'s caught it, and Arvid, far down the quay.',
    'I waved to the one in the open shop, and it waved until its arm fell off. Mother says it\'s only dust in there. I know, I said.', 'Can I see the yawn? They say it\'s mine, but it isn\'t, because I don\'t do that.'],
  'The other torch': ['I\'m the one with the batteries in. He can\'t see where he dropped me, because all he\'s got with him is the other one.', ['Torch', 'Blackout'], 'arvid',
    'It works, thank you. Not over there, please, if you don\'t mind. I\'ve managed all these years not to know what that is.',
    'I used to shine it into the open shop, where the dust got up and stood there in the light. I put it in my report as moths.', 'I was told to ask here about a torch. I\'ve dropped one somewhere in the dark, and the one I\'ve got left has no batteries.'],
  "The wolf's voice": ['She does all the people in it when she reads them the one about the girl in the red hood. I\'m the one with the teeth.', ['Bedtime story', 'Growl', 'Howl', 'Wolf on the wall', 'Shadow puppet', 'Good book'], 'gunnhild',
    '"There he is! He ate me once, in rehearsal," says Gunnhild. The lamp goes out when she tries him out on good evening.',
    'My grandmother had one she wouldn\'t tell to children, about a man in a hood who sits down under a roof, sighs and says he\'s sorry.', "I've lost the wolf's voice. He sounds more and more like the grandmother."],
  'A corner of a duvet': ['She pulled from above and he pulled from below until I came off. They each thought that a monster had done it.', ['Duvet', 'Bed', 'Under the bed', 'Monster'], 'grom',
    'Do you think she wants it back? I was cold and I didn\'t like to ask. Could you ask her when I\'m not there?',
    'Mother took me to look in the open shop because I was scared of it. It was more scared than I was, behind the counter.', 'I\'ve lost a corner of a duvet. It came off in my hand, and it isn\'t even mine.'],
  'A pair of hands': ['Room four rang and room six rang. She was carrying the chart in her teeth when we could have held it for her.', ['Night shift', 'Night nurse'], 'tove',
    '"Welcome," says Tove, and shakes them both. "You take the even numbers. Room six wants turning over."',
    'The night book says: man in a hood, short of breath, told to breathe out slowly. He said that was how the last one happened.', 'I\'ve said since the autumn that I need another pair of hands. If you\'ve got one in here I\'ll take it, any size.'],
  'Sheep number 413': ['He was counting us over the fence, one at a time, and the one in front of me sat down when it was nearly my turn.', ['Insomnia', 'Sheep number 412'], 'sverre',
    'Four hundred and thirteen, I knew it. I\'ve been lying there all this time with a feeling that one of them was still out.',
    'I lay down on the floor of the open shop once and was tucked in, with something thin and grey. It came apart when I thanked it.', 'There ought to be one more after four hundred and twelve. I believe it came in here.'],
  'A Saturday night': ['He\'d put on a clean shirt and the band was about to start. Then he tried the armchair, just to see what it was like.', ['Nap', 'Armchair'], 'mads',
    'So that\'s one of those! You\'re all up when you don\'t have to be, right until I get up?',
    'When I whistle past the open shop there\'s something in there that hums along, except that it forgets the third bar.', 'Have you got a Saturday night lying about? They all talk about theirs, but I\'m in bed by then. I must\'ve dropped mine!'],
  'A smile': ['He\'d gone to meet the beast in the churchyard. I slipped out when it wagged its tail and rolled over, before he could stop me.', ['Black dog', 'Good dog', 'Werewolf'], 'ask',
    'Don\'t hold it up. Did they see? Just put it in a bag, a black one.',
    'I wrote NOBODY CARES in the dust in there. The next night it said NOBODY IS COMING BACK. I\'ve got it on my jacket now.', 'I\'m just asking if it\'s here. It was on my face for a moment. I don\'t need it back.'],
  'The ninth planet': ['I was the ninth and the furthest out, right where it\'s coldest, until they held a meeting about me.', ['Outer space', 'Planet', 'Astronomer'], 'linnea',
    'I was at that meeting. I only had my hand up to ask a question, but they counted it.',
    'The dust on the open shop\'s skylight has left a round hole that faces east. I left a star chart there, for a beginner.', 'There were nine planets when I took over but only eight after the vote. Where would a ninth one go?'],
  'An answer': ['I came once, when he\'d just shut the gate. He asks them every evening, down there, if they\'re lying comfortably.', ['Graveyard', 'Gravestone', 'Coffin', 'Grave', 'Gravedigger'], 'rolf',
    'Rolf holds it to his ear for a long time before he takes his hat off. "They are," he says, "and they thank me for asking."',
    'A man in a hood asked Grandfather to get one up again who\'d gone down for string. He had to say that we only put them down.', 'I ask them the same thing every evening, and I believe I missed an answer that may have come in here.'],
  'The invitation': ['They were one gold plate short for the christening, so I stayed in the drawer. That\'s why she slept for a hundred years.', ['Sleeping beauty', 'Spinning wheel'], 'hjordis',
    'So I was invited? Oh dear, and I was so unpleasant at that party (I\'d rehearsed it). She must be quite old by now, that girl.',
    'I left a broom in the open shop, as a kindness, and it must be a very good one. All the dust was up on the top shelf.', 'There must\'ve been an invitation with my name on it (the others all got one). Could it have come here by mistake?'],
  'The hat': ['The train doors were closing when he felt the wind in his hair. I was still at home, on top of the coat, looking like a man.', ['Coat on a chair', 'Last train'], 'selma',
    'How very odd, that\'s Edvard\'s hat, with a train ticket in the band. He only went out to see to the horse.',
    'A man in a hood asked me on the stairs if it\'s very bad to wait. One gets used to it, I said, to be polite. He was so relieved.', "Have you seen a gentleman's hat, my dear? It used to lie on a chair, where it looked so like him in the dark."],
  'What she got up for': ['She got up in her sleep because something was scratching at the door, but she forgot me on the stairs.', ['Sleepwalker', 'Black cat'], 'jorunn',
    'Jorunn keeps her eyes shut. "The cat," she says. "I was going to let the cat in." She turns round to go home and do it.',
    'I\'m told that I stand in the open shop at night. I haven\'t bought a thing, but on the counter it says OUR BEST CUSTOMER.', '"I got up for something and lost it on the way," says Jorunn, with her eyes shut. "I think it came in here."'],
  'The pea in a whistle': ['I was all the noise in his whistle, until he blew so hard at a train you could see right through that I flew out.', ['Ghost train', 'Last train', 'Mist'], 'einar',
    'Einar puts it in and blows until a window opens. "There she is," he says, and has to blow his nose.',
    'There\'s a rule in pencil: past the open shop, dead slow and no whistle. I put it there because a passenger in a hood asked for it.', 'Has a pea rolled in here? My whistle doesn\'t make a sound without it!'],

  'The rest of it': ['It said SIT in the dust on the floor, with me to come next. Then the wind got in under the door and rolled me into a ball.', ['Dust bunny', 'Word in the dust', 'Draught']],
  'The reason': ['He looked for me behind the old trunks up there when they asked him why he\'d done it. He\'d only breathed out.', ['Sigh', 'Attic']],
  'A soft click': ['I was all they heard of him, because he shut the door as gently as he could so nothing in there would blow about.', ['Door ajar', 'Keyhole']],
  'A small sorry': ['He bent down and said me, very low, to one who was asleep. It didn\'t wake, so he left a note instead.', ['Whisper', 'Silence', 'Sleep', 'Deep sleep', 'Goodnight kiss']]
},
DEEP: ['The rest of it', 'The reason', 'A soft click', 'A small sorry'],
LINES: {
  "Shift book": [[S => S.works.tied, 'Nobody is on duty. Everything is fine.'], [S => S.works.ear && S.works.ear['three!'], 'Nothing to report. The relief has stopped somewhere for the night. We\'re number three in the queue.'], [S => S.got.Satellite, 'Nothing to report. The relief is on its way, but has stopped somewhere for the night.']],
  "Satellite": [[S => S.works.ear && S.works.ear['two!'], 'Goes over every ninety minutes. You\'re number two now, but you haven\'t mentioned that to anybody.'], [S => S.works.ear && S.works.ear['three!'], 'Goes over every ninety minutes. According to that we\'re number three.']],
  "Overtime": [[S => S.works.tied, 'Stopped one morning. No more hours to be written down on this page.']],
  "Wall of lamps": [[S => S.works.tied, 'Eight of them are on. Sverre wants to know which of those eight he should be worried about.']],
  "Fuse": [[S => S.works.tied, 'Plate put out on the stairs for him, the one who went down the first evening. Warm it up if he comes.']],
  'Skeleton key': [[S => S.low.open, 'Opens every door in the house. (Also the one under your bed.)']],
  'Word in the dust': [[S => S.sib.night >= 4, 'It says SIT, and you did.'], [S => S.got['The rest of it'], 'It says SIT. And further along: WITH ME, IF YOU HAVE FIVE MINUTES.']],
  Sigh: [[S => S.sib.night >= 4, 'Nobody was in the room. He was tired.']],
  'Lit window': [[S => S.sib.night >= 4, 'There\'s one in the shop at the end of the quay, where he leans on the sill so lightly that it hardly shows in the dust.']],
  Draught: [[S => S.got['A small sorry'], 'It\'s got a word with it now, so leave the sock off the door and listen.']],
  Attic: [[S => S.got['The reason'], 'Everything you didn\'t throw away is still up here, and has been told why.']],
  'Door ajar': [[S => S.sib.night >= 4, 'A bit more. A bit more. Leave it like that, so that he can find his way in.']],
  'Dust bunny': [[S => S.sib.night >= 4, 'Distant relative of the one in the open shop. Lay a place for it at dinner.']],
  Broomstick: [[S => S.sib.night >= 4, 'Not for floors. (Dust has asked us to add that.)']],

  'Not tired': [[S => S.back['A yawn'], 'Usually said in the middle of a yawn these days.']],
  Torch: [[S => S.back['The other torch'], 'Works, like the other one. Arvid takes this one with him on his round.']],
  'Wolf on the wall': [[S => S.back["The wolf's voice"], 'Got its voice back. Does the grandmother as well, if you ask.']],
  'Under the bed': [[S => S.back['A corner of a duvet'], 'Last metre best taken in one jump. If you hear good night from down there, say it back.']],
  'Night nurse': [[S => S.back['A pair of hands'], 'Comes in at four to ask if you\'ve slept, with two more hands to tuck you in.']],
  'Sheep number 412': [[S => S.back['Sheep number 413'], 'Looks behind it as it jumps. There\'s one more to come, so don\'t stop there.']],
  Armchair: [[S => S.back['A Saturday night'], 'Green, by the stove. A baker had it last, and the shape is his.']],
  'Black dog': [[S => S.back['A smile'], 'Lies on its back by the churchyard gate and waits for Ask. Scratch it if he\'s late.']],
  Planet: [[S => S.back['The ninth planet'], 'Round, and some way off. The smallest one\'s furthest out and has got to February.']],
  Graveyard: [[S => S.back['An answer'], 'Quiet, apart from the one who says yes thank you when Rolf shuts the gate.']],
  'Sleeping beauty': [[S => S.back['The invitation'], 'Slept for a hundred years because they were one plate short. Has had flowers from the witch.']],
  Veil: [[S => S.back['The hat'], 'Worn for a long wait. Hangs on the hook in the hall, next to a hat.']],
  'Black cat': [[S => S.back['What she got up for'], 'Has been let in. Stay by the door, because it\'ll want to go out again.']],

  Bed: [[S => S.got['The right side'], 'Four legs. Stands a metre out from the wall, so that you can get up on either side.']],
  Pillow: [[S => S.got['A cool spot'], 'No need to turn it over any longer. Both sides are good.']],
  'Bedtime story': [[S => S.got['The moral'], 'Read it right to the end. There\'s one more line there that none of us had heard.']],
  'Alarm clock': [[S => S.got['The end of a dream'], 'Set for six. If she has her hand on a door when it rings, let her open it first.']],
  'Magic lamp': [[S => S.got['The third wish'], 'Has been asked for something at last, which was whether the third wish is still good. (It is.)']],
  'Hole in the floor': [[S => S.got['The marble'], 'The marble\'s been heard, so the board can be nailed down again.']],
  'Old photograph': [[S => S.got['Aunt Inger'], 'Five sisters and a dog, who has moved over to stand by Inger.']],
  'Family secret': [[S => S.got['Aunt Inger'], 'Told by Aunt Inger herself. Allow plenty of time, as she doesn\'t stop at the harbour.']],
  'Night watchman': [[S => S.got['Half past two'], 'Two o\'clock and all is well. Half past two as well, now that there is one.']],
  'Glass of water': [[S => S.got['The best excuse'], 'Last excuse of the evening, apart from the spoons, who have to be told good night too.']],
  Fridge: [[S => S.got['The last slice'], 'Lights up by itself when the door is opened, and saw who had the last slice.']],
  Cellar: [[S => S.got['The potatoes'], 'No need to send anyone down for the potatoes any more, as they\'ve come up by themselves.']],
  Nightmare: [[S => S.got['The trousers'], 'Legs running as before, but with his trousers on.']],
  UFO: [[S => S.got['The fourth farmer'], 'The farmers who saw it ran. The fourth went along and says the seats were good.']],
  Wardrobe: [[S => S.got['The back wall'], 'Goes no further in than the coats. The snow has been swept out.']]
}
},
{
  // three pages that nobody has written: they ask you, and you say what it should be able to do
  BENCH: {
    'Shift plan': {
      cost: 300, make: 'Real rocket', page: 'From high enough up you\'d be able to see how far the relief\'s got.',
      ask: ['What can bang hard enough, over and over, with all of it going the same way?', 'What shuts tight enough to keep the air in all the way up?', 'What tells it when to go?'], plain: ['Something that runs on small bangs and pushes hard.', 'Something with a lid or a door that shuts tight.', 'Numbers said aloud, backwards.'], groups: [['Engine'], ['Fridge', 'Lunch box', 'Thermos', 'Coffin'], ['Countdown']],
      done: 'They count, and for once they get past one. Something red goes up by the church clock and comes down in the pond. Going up is easy, says Linnea. It has to stay there.',
      else: [
        [[0, 1], ['Alarm clock', 'Time clock', 'Twelve strokes', 'Grandfather clock', 'Fire alarm'], 'It went off without telling anyone beforehand. Mads has lost his eyebrows, but all the buns were done at once.'],
        [[0, 2], ['Wardrobe', 'Toy chest', 'Tent', 'Under the bed', 'Duvet'], 'That was all right as long as it stood still. Rolf\'s out in the churchyard with a basket, picking up what was in it.'],
        [[1, 2], ['Bonfire', 'Matchbox', 'Giant', 'Magic lamp', 'Broomstick', 'Falling star'], 'They counted all the way down, but it never left the ground. It\'s the best stove they\'ve ever had, and people are bringing their own chairs.']
      ]
    },
    'Star chart': {
      cost: 600, make: 'Satellite', needs: 'Real rocket', page: 'The moon\'s falling like everything else, Linnea says, only it goes sideways so fast that it misses us every time.',
      ask: ['What could take it all the way up there?', 'What does it hear us with, and how do we hear it?', 'What does it see with when it\'s so dark up there?'], plain: ['Something that goes straight up with a roar.', 'Something that talks and listens with no wire.', "Something that can see when it's dark."], groups: [['Real rocket'], ['Wireless'], ['Eyes in the dark']],
      done: 'Linnea\'s told them how hard to throw it this time, so it falls without ever getting to the ground. An hour and a half later it comes up behind the church without a sound.',
      else: [
        [[0, 1], ['Black cat', 'Night watchman', 'Astronomer'], 'That was fine until the lid went on, and then you could hear them asking to be let out all the way down the street.'],
        [[0, 1], ['Lantern', 'Torch', 'Lit window', 'Magic lamp'], 'It shone so brightly that all it could see was the lot of you with a hand over your eyes.'],
        [[0, 2], ['Mother', 'Night nurse', 'Good dog', 'Keyhole', 'Echo', 'Little brother'], 'Halfway up it heard a cough from the ward and turned round to see who needed a blanket.'],
        [[1, 2], ['Hill', 'Stairs', 'Attic', 'Giant', 'Broomstick', 'Old house'], 'That\'s as high as you could get it, but it isn\'t high enough. All it can hear is the street, which can now hear itself.']
      ]
    },
    'Wall of lamps': {
      cost: 900, make: 'Network', needs: 'Hold music', after: S => !!S.works.street, wait: 'There\'s a question on the page, but Arvid\'s standing in front of it.', page: 'We\'re number three in the queue and that can take a while. Until then something ought to mind whatever\'s minding things.',
      ask: ['What can see all of them at once?', 'How do they get hold of each other?', 'What keeps count of who\'s said what?'], plain: ['Something so high up that it has the whole street under it.', 'Something you pick up and talk into.', "Something that does sums by itself and doesn't lose count."], groups: [['Satellite'], ['Telephone'], ['Calculating machine']],
      done: 'It\'s finished, and nothing happens. Sverre and his mother have sat there all these years without a lamp coming on, so he says excuse me to the first one that does.',
      else: [
        [[0, 1], ['Shift book', 'Shift plan', 'Diary', 'Good book', 'Star chart', 'Crossword'], 'It was all written down so neatly that Sverre was up all night reading it.'],
        [[0, 2], ['Whisper', 'Echo', 'Knock', 'Scream', 'Little brother', 'Footsteps'], 'They got hold of each other by shouting. The whole street knows by now what the churchyard thinks of the bakery.'],
        [[1, 2], ['Night watchman', 'Lantern', 'Lit window', 'Hill', 'Attic', 'Man in the moon'], 'It works down to the corner, but after that Arvid has to run with it.']
      ]
    }
  },
  NOTYET: ['They\'ve got something to ask you, but not yet. I think they\'re still arguing about how to put it.', 'There\'s a question on this page, only there\'s a coffee cup standing on it.', 'It says at the top that there\'s another thing to be done first. It doesn\'t say what.'],
  HITS: ['None of those three will do. They\'ve written them down in the book all the same.', 'One of those three will do, but the other two can go back on the shelf.', 'Two of those are right, and I can hear hammering already.'],

  DEAD: {
    Satellite: { "Giant's bowl": 'White, up on the hill, and as big as a barn. The giant hadn\'t finished his porridge.' },
    Network: { 'Wall of lamps': 'Sverre with a pencil, in front of a whole wall of small lamps that have never been lit.' }
  },
  BEFORE: { 'Real rocket': { 'Outer space': 'It weighs nothing at all, although the lid fell in on the way over and hasn\'t landed.' } },
  EVEN: 'Fairy lights+Night shift',

  // the street: who sits where, what can take their place, what they say, and what it does to everybody
  OWED: [60, 200, 400, 600, 800, 1000],
  POSTS: [
    { id: 'ward', who: 'tove', want: 'safe', only: ['Father', 'Mother', 'Grandfather', 'Child', 'Trainee', 'Night watchman', 'Night nurse', 'Imaginary friend', 'Bodyguard', 'Teddy bear', 'Good dog'], at: [23, 42], ask: 'Could you find me someone to sit in room four, so that he isn\'t on his own? They don\'t have to say anything.',
      owed: 'That\'s from when she came on, less the lunches.', on: 'Room four\'s got a visitor tonight. {X}, it says in the book, and Tove\'s told him that it\'s a relative.',
      rest: 'I\'m not going to sleep. I\'m going to lie here for a moment to see if the ceiling\'s clean.', dark: '"It\'s clean," says Tove from down there.',
      bad: { sleep: ['wake', 'The patient has to sit up with it, because it went to sleep. Do you have something that\'ll keep it awake?', 'They take turns. The patient does the first half of the night.'],
        pet: ['eat', 'It\'s in the bed and the patient\'s on the floor. Tove says it\'ll only get down if there\'s food.', 'It got down for the food. The patient has moved over, to make room for it when it comes back.'],
        any: ['light', 'The patient would like a light on, so that he can see who it is that\'s breathing.', 'He\'s seen who it is. He asked Tove to turn the light down again.'] } },
    { id: 'oven', who: 'mads', want: 'warm', at: [18, 68], ask: 'The oven mustn\'t go out, my grandfather lit it! It has to be something warm that sits there instead of me.',
      owed: 'That\'s for the buns at time and a half. He gets the half in buns.', on: '{X}! Mads has given it an apron and shown it where to sit.',
      rest: 'I\'ll just sit down on the flour for a moment! It isn\'t as if you can sit on flour for long.', dark: 'There was a great cloud of flour when he lay down.',
      bad: { sleep: ['loud', 'The dough\'s out of the window and halfway down the street. It would sink if you gave it something loud to be frightened of.', 'It heard that all right. The loaves are flat this week, but you can get them under the door.'],
        safe: ['trouble', 'It keeps opening the oven to see if the bread\'s all right. Could something go wrong somewhere else in the house?', 'The bread\'s risen at last because it had something else to worry about.'],
        any: ['shelter', 'It\'s so warm in the bakery that half the street\'s standing in there with their coats open, and we can\'t get at the oven. Where else could they go?', 'They\'ve got somewhere else to stand now. One of them took a loaf along.'] } },
    { id: 'line', who: 'einar', want: 'loud', at: [61, 67], ask: 'I want something loud out there! The train won\'t leave without a whistle when it goes to fetch the relief at twenty to six.',
      owed: 'He\'s written down the four minutes that he was late and taken them off.', on: '{X} on the platform, with the whistle! The whole street had its boots on at the first blow.',
      rest: 'If I keep my cap on, it isn\'t lying down.', dark: 'The last thing to go out was the brass on his cap.',
      bad: { scary: ['safe', 'The train left early because it was frightened. It won\'t come out of the woods until it feels safe.', 'It\'s come home backwards, to be on the safe side.'],
        trouble: ['write', 'It sends the train off every other minute. Could it have the times in writing?', 'The train slowed down to read it.'],
        any: ['quiet', 'It practises on the whistle all night long. Could it have something quieter to practise on?', 'It practised behind the shed, with a scarf in the whistle.'] } },
    { id: 'yard', who: 'rolf', want: 'quiet', only: ['Shadow', 'Dark figure', 'Dust bunny', 'Mouse', 'Gravestone', 'Lost child', 'Sleeping beauty', 'Man in the corner', 'Moth', 'Imaginary friend', 'Phantom', 'Black cat', 'Grandfather', 'Empty chair', 'White lady', 'The other you', 'Spider', 'The one at the back', 'Diary'], at: [90, 54], ask: 'People come and tell me things. Who could sit on the wall for me, listen to them and keep quiet about it?',
      owed: 'He didn\'t ask for it himself. The bill was lying in his hat, in very old handwriting.', on: 'There\'s a new one on the wall tonight. {X}, if you want to talk to it. A widow\'s told it where the money is.',
      rest: 'I\'ve stood in a hole for thirty years. I\'d like to know what it\'s like to lie next to one.', dark: '"Leave the gate," says Rolf. "They like it ajar."',
      bad: { scary: ['safe', 'The whole churchyard has climbed up on the wall. They won\'t go down there again until they feel safe.', 'The oldest went down first and called up that it was all right.'],
        pet: ['eat', 'It\'s run off with a bone and the owner would like it back. Give it something else to eat.', 'He\'s got it back, with tooth marks that he\'s quite proud of.'],
        any: ['write', 'It\'ll have to be settled in writing. There are a couple of widows who\'ve been telling it about the same husband.', 'They have him every other week.'] } },
    { id: 'phone', who: 'ask', want: 'wake', only: ['Child', 'Little brother', 'Baby', 'Night watchman', 'Night nurse', 'Baker', 'Gravedigger', 'Astronomer', 'Trainee', 'Night shift', 'Zombie', 'Prowler', 'Alarm clock', 'Man in the moon'], at: [45.5, 56], ask: 'There\'s a phone in the lodge that hasn\'t rung yet. Someone\'s got to be awake if it does.',
      owed: 'He\'d written the hours down very small, under a drawing of a skull.', on: 'It says "{X}" on the door of the lodge now. It hasn\'t taken its eyes off the phone.',
      rest: 'I\'m asleep already. You can go.', dark: '"Good night," he said, before he could stop himself.',
      bad: { scary: ['pretty', 'The phone won\'t come out of the drawer, because of how it says good evening. Could it have some flowers, or something nice?', 'It\'s come out again, with its back to the room.'],
        trouble: ['quiet', 'The whole street wants some quiet. It\'s tired of waiting for the phone, so it rings people up instead.', 'It\'s stopped ringing people up. Sverre answered, and he wouldn\'t hang up.'],
        any: ['sleep', 'It needs some sleep. It\'s filled a pad with messages from ringing in its own ears.', 'It\'s had a lie-down. Most of the messages turned out to be nothing important.'] } },
    { id: 'dome', who: 'linnea', cost: 300, want: 'travel', only: ['Sleepwalker', 'Night watchman', 'Astronomer', 'Trainee', 'Grandfather', 'Child', 'Prowler', 'Good dog'], at: [83.5, 35.5], needs: 'Satellite', ask: 'It comes over every ninety minutes and looks down at us. I\'d like someone to look back who doesn\'t mind walking.',
      owed: 'That\'s for the chair. She\'s on her third.', on: 'From window to window, all night long: {X}. There\'s a path in the dust already.', dark: 'Her lamp\'s been out since she got the job.' },
    { id: 'wall', who: 'sverre', want: 'light', at: [59, 40.5], ask: 'There are four hundred lamps and someone has to see that they\'re all out. It\'s dark in there, so it\'ll want a light to write by.',
      owed: 'It\'s his and his mother\'s. She never came down to sign for hers.', on: '{X}, Sverre wrote. He showed it where the pencil is, and what a lamp looks like when it isn\'t on.',
      rest: 'I count when I\'m lying down as well. I can\'t help it.', dark: '"{N}," says Sverre. He\'s waiting for you to say the next one.',
      bad: { pretty: ['scary', 'They want frightening home, the ones who come in to look at it when they should be watching the wall.', 'They all went home at once, except for one who\'s hiding behind the wall.'],
        hot: ['quiet', 'Something quiet, please, that Sverre won\'t take for a lamp coming on. He\'s up and down all night when it crackles.', 'He\'d got his hopes up for a moment.'],
        any: ['write', 'It saw one of them come on. Sverre wants that in writing, with the time.', 'He\'s got it in writing. Under cause it says that the door was open.'] } }
  ],
  // the captain has seen from the boat what the street is waiting for: [name, is it still to be done, what he says]. The first one that is left is the one he talks about, and his rumours lead there. l(x): something that the page about x asks for is missing. lit(): there is a window left to see to
  AHEAD: [
    ['Night shift', S => !S.got['Night shift'], 'The whole street\'s asking for what\'s in the crate he\'s got on board now, he says, so he\'d start with that one.'],
    ['came', S => !S.works.came, 'There\'s a nurse outside your door who wants a word, he says. You get out to her by the lamp beside your shelf.'],
    ['Shift plan', S => !S.got['Shift plan'], 'They\'ve asked him how far it is to the relief, and he hasn\'t got a chart for that. He thinks the street ought to have something down on paper first, and he\'s heard a rumour about it.'],
    ['rocket', (S, l) => !S.got['Real rocket'] && l('Shift plan'), 'They\'ve got a question for you about getting high up. Something it asks for isn\'t on your shelf yet, he says, and he\'s heard a rumour about it.'],
    ['rocket now', S => !S.got['Real rocket'], 'Everything they need for getting high up is lying on your shelf, he says. The question\'s waiting out in the street.'],
    ['Star chart', S => !S.got['Star chart'], 'Linnea\'s told him about a star that won\'t stay where it is. She\'d need it on paper before anyone believes her, and he\'s heard a rumour about how that\'s done.'],
    ['satellite', (S, l) => !S.got.Satellite && l('Star chart'), 'He\'s looked at Linnea\'s question and then at your shelf, and there\'s something you haven\'t got yet. He\'s heard a rumour about it.'],
    ['satellite now', S => !S.got.Satellite, 'He\'s been along your shelf with Linnea\'s question in his hand, and he says it\'s all there.'],
    ['windows', (S, l, lit) => lit(), 'He steers by the stars and he can\'t see enough of them for all those lamps. He\'d like the rest of the street to get some sleep, he says, even if you have to sell a few things first to pay for the overtime.'],
    ['arvid', S => !S.works.street, 'Arvid keeps walking past the boat without saying anything. The captain thinks it\'s you he wants to talk to.'],
    ['listen', S => !S.got['Hold music'], 'The thing that goes over the church is talking to somebody, he says. If you listen to it often enough it\'ll say who.'],
    ['Wall of lamps', S => !S.got['Wall of lamps'], 'Sverre\'s got a question for you as well, but it\'s about something you haven\'t got on your shelf. The captain\'s heard a rumour about it.'],
    ['network', (S, l) => !S.got.Network && l('Wall of lamps'), 'Sverre\'s question asks for something you haven\'t got yet, he says, and he\'s heard a rumour about it.'],
    ['network now', S => !S.got.Network, 'You could answer Sverre\'s question tonight, he says, if you can pay for it.'],
    ['ring', S => !S.works.tied, 'They\'re all up again because they don\'t know who\'s minding whom. He\'d go out in the street and draw it for them, he says, with a line from one window to the next.'],
    ['own', S => !S.lampOn, 'There\'s one lamp left in the street, and he can see it from the boat. He doesn\'t like to say whose it is.']
  ],
  // what it hears. Each letter has its place on the path across the sky
  EAR: [
    { id: 'gate', text: 'You have arrived. You have arrived. You have arrived.', after: ['Arvid puts the cups out for whoever it is that\'s arrived.', 'Einar goes out to look and finds a small tin hut on wheels in a field, with a birch growing up through the roof. He shuts the door after him to give it some peace.'] },
    { id: 'egg', text: 'There is one egg left. Shall I order eggs? There is one egg left.', after: ['Mads has already called up yes to it.', 'He puts a tray of thirty outside the door in case they come for them. When he looks again there are still thirty.'] },
    { id: 'mum', text: 'Reminder. Today at three. Ring Mum.', after: ['Since it doesn\'t say whose, Tove goes down to the lodge when it\'s time and lifts the receiver.', '"Hello, Mum," she says, and after a while she says that she\'s eating properly.'] },
    { id: 'three', text: 'You are number three in the queue. Please hold the line.', make: 'Hold music', after: ['There\'s a short tune after it, and then the same short tune.', 'When the captain says that they were number four at sea, the whole street gets up to put its good clothes on.', 'Not one of them asks what the queue\'s for.'] },
    { id: 'two', text: 'You are number two in the queue. Please hold the line.', when: 'tied', after: ['You\'re the only one in the street who can hear it.', 'You hold the line.'] }
  ],
  EARHOW: 'It comes up behind the houses on the left and goes over the church. Keep your finger on the light all the way across and you\'ll hear what it says, as long as the sky\'s dark enough up there.', EARMISS: 'It went over without you this time, so you\'ve still got your money. Try to keep your finger on the light.', EARNOW: 'Keep your finger on the light.',
  EARLIGHT: 'It\'s too light down here for the rest of it, so the meter gives you your coin back.',
  // the first thing it sends
  ABOVE: ['The first thing it sends down is a picture. It comes one line at a time and takes half the night.', 'It\'s dark. It\'s just as dark when Sverre turns it the other way up.', 'Then Linnea finds a light in it, and then another one. There are four of them and they\'re a long way apart. "That one\'s us," says Einar.', 'There is a fifth, by the sea. It is brighter than the four together. It goes up a hill in rows.', 'Sverre counts it through the glass. One thousand four hundred and twelve.', '"That is them," says Tove. "That is the day shift. They have stopped for the night." She puts on coffee.', '"They will be tired when they get here," says Einar. "It would be nice if it minded itself by then."', 'The captain has read the paper over your shoulder. He asks if anybody needs a hand with the cups.'],
  // the door, the first evening
  RELIEF: ['A nurse is standing in the door with her coat on.', '"Are you the relief?" she says. "You\'re late. It doesn\'t matter. Everybody is."', 'She looks at the shelf, and at you, and takes her coat off again. "Well," she says. "You\'re here now."'],
  // money from the other tills
  FETCH: { ask: 'You\'ve got money in the tills in the city and at sea. The captain can fetch half, three coins there for one here. The one at home he won\'t touch, because it gets counted.', go: 'Let him fetch it', away: 'He\'s rowed off with the big bucket.', back: 'The captain puts the bucket on your counter. There\'s {n} in it, and he rowed all the way with it between his knees.' },
  ERRANDS: [
    { p: 'sverre', want: 'Countdown', when: S => S.got['Sheep number 412'], pays: 50, text: 'I count sheep on duty and I very nearly dropped off, which isn\'t allowed. Is there a way of counting that keeps you awake?', yes: 'The other way, of course. Four hundred and twelve. Four hundred and eleven.', news: 'He\'s got down to three. He doesn\'t like the look of what comes next.' },
    { p: 'tove', want: 'Lunch box', when: S => S.got['Shift plan'] && S.got.Fridge, pays: 60, text: 'My sister keeps her lunch in her coat pocket. I want one of those with a lid that stays shut when she drops it on the stairs.', yes: 'Now that\'s what I call shut. You could fire it out of a chimney.', news: 'The cheese was as good as new when she threw it down the stairs to try it.' },
    { p: 'linnea', want: 'Star chart', when: S => S.got['Real rocket'], pays: 90, text: 'One of the stars moves, and I haven\'t told anyone. I\'d like it on paper so that it isn\'t only me who\'s seen it.', yes: 'It wanders! That\'s where it was on Monday, and that\'s where it is tonight.', news: 'Einar asked if it was running late when she told him about it.' },
    { p: 'sverre', want: 'Wall of lamps', when: S => S.got.Satellite, pays: 130, text: 'My wall\'s come down on the left and half the lamps have gone with it. I\'ll need a new one, with room for four hundred.', yes: 'Four hundred, and all of them out. That\'s a good one.', news: 'He\'s hung up the new wall and counted it twice.' }
  ],
  // who lives where: the window or the house on the painting that stands behind them on the page about the street, in per cent
  HOMES: { tove: [23, 41.5], mads: [18, 67.3], einar: [61, 66.7], rolf: [90, 53.3], ask: [45.5, 55.6], linnea: [83.5, 34.5], sverre: [59, 39.7], arvid: [27, 79], ebba: [61.5, 23.6], selma: [46.9, 29], gunnhild: [27.8, 27.2], grom: [18, 28.6], hjordis: [71.8, 36], jorunn: [52.7, 25.7], collector: [8, 32.4], dust: [12, 86] },
  // where things stand on the street: per cent from the left, from the top, and how wide
  VIEW: [['Giant\'s bowl', 66, 31, 13], ['Real rocket', 78, 49.5, 8], ['Full moon', 16, 24, 9], ['Last train', 48.5, 76.6, 13], ['Black cat', 29, 80, 5], ['Sheep number 412', 74, 62, 6], ['Bonfire', 45, 86, 7], ['Moth', 50, 50, 4]],
  // the words of the page
  STREET: {
    sign: 'The street',
    lead: ['There\'s a lamp in every window but Linnea\'s. She\'s seen a couple of stars since she was small, not counting the one that turned out to be room nine.', 'With one window dark, Linnea\'s found a star and written down the time.', 'The second window\'s dark, and so are some on the hill that were waiting to see who\'d go first. Linnea\'s found more stars tonight than she was told there were.', 'There\'s something long and pale right across the sky that\'s still there when Linnea\'s cleaned the lens twice.', 'Linnea\'s had to go home for a larger book.', 'People stop on the corner to look up and ask each other who put them on.', 'There are so many stars now that you can see your own feet. Linnea\'s come down to ask if they\'re there for the rest of you as well.'],
    missing: 'You can see your own feet by the stars now. The first one that Linnea found hasn\'t come back. She\'s written down the time.', later: 'It\'s on its way, she says, but it\'s got a long way to come.',
    busy: ['{P} lifts the hand that isn\'t on the lamp.', '{P} nods at you. {He} has to go on nodding for as long as the lamp\'s lit.', '{P} can\'t come to the window just now. {He}\'s already in it, buttoning up a coat.'],
    settle: 'To settle the overtime', left: '{P} puts on coat and boots to wait on the step. It\'ll be a bit more next time, {he} says, that\'s how it is with overtime.', poor: 'You haven\'t got what the book says you owe them, which puts you in the same boat as the rest of the street.', waits: '{P}\'s already standing in the doorway with a coat on and nobody to take over, so you\'ll have to see to that first.', none: '{P} says that {he} couldn\'t leave the {x} on duty by itself.',
    paid: '{P} counts it and has one arm in the coat already.',
    thumb: 'Put your thumb on the wheel. Turn it down while I breathe out and keep still while I breathe in, or I\'ll notice and get up.', off: 'You can let go now and I won\'t notice.', stir: ['I wasn\'t asleep.', 'Is it six?', 'Who\'s there?', 'I was only resting them.', 'Is it the relief?'], up: 'That\'s {n} for the oil. {P} has turned up the lamp again to make coffee.',
    helps: ['Sverre\'s tied one for you. "I\'ve had plenty of time to look at them," he says.', 'Sverre\'s tied half of them for you. It was no trouble, he says, he was up.'],
    own: ['You hadn\'t thought that your own shop was so small from the outside.', 'The blue bead\'s still there behind the glass, which has been wiped since you left.'], arvid: 'Arvid\'s on the bench with his eyes open, counting for the second time because the first didn\'t help.',
    help: ['Turn it down when {he} breathes out and keep still when {he} breathes in.', '{P} turns it half way down for you and says that you can have the rest.', '{P} puts it out. "You look tired," {he} says.'],
    helpOf: { ask: 'He\'s only pretending. Take your thumb off for a while and wait until he breathes like somebody who\'s asleep.', einar: 'Turn it down when he breathes out and keep still when he breathes in. Every so often he holds it, to listen for the train.' },
    calm: '{X}, on the chair by the bed! It\'s made {P} so drowsy that the lamp needn\'t come down as far.', restless: 'You can hear from the stairs that {P} has had your {x}.',
    before: 'They\'ve all got up again, with every lamp in the street lit. What they\'d like to know is who minds whom. Draw a line with your finger from one window to the next until everybody has somebody.', tied: '{B} has {a} now.', tapped: '"I\'ll lie down when I know who has me," says {a}. You can draw a line from there to another window.',
    self: 'It says that everything is fine.', two: 'They both fell asleep, after writing in the book that the other one was awake.', short: 'It went well until {a} thought that {b} had it.', loose: 'Nobody has {a}. {A} hasn\'t said a word about it.', wall: 'There\'s a house in between, so you can\'t even see the smoke from there.', ring: 'It goes round once, comes back to where it began and sets off again.'
  },
  // the shift that is always signed for
  SHIFT: {
    page: ['Night 1. Got up. The church clock says four minutes past two and it is dark, so we are late. No current. Somebody has gone down to look at the fuse. The day shift were still in their chairs with the lamps off. We said that they could go home. In five minutes, they said. Relief due at six.', 'Night 2. Relief late. Stayed on.', 'Night 3. Relief late. Stayed on. The one with the fuse is not up yet.', 'Night 41. Relief late. The clock still says four minutes past two, so it cannot be long. In the meantime we go by the train.', 'Night 7 019. Took over the pencil from Mother. Relief late.', 'Night 16 803. Took over the pencil. It is a new pencil. Relief late.', 'Night {n}. A shop has come. We asked if it was the relief. It did not say no. The night was signed for before we got to it. The page is damp.'],
    first: ['The shop, the night it came. 23.40 to 06.00. 58', 'You were asleep when you came, my dear, the captain told me so. Then who signed for you, and who\'s had the money?'],
    row: 'The shop. {from} to {to}. {c}', sign: 'Where the name should be there\'s a ring of damp, like when you breathe on a window.',
    selma: 'There\'s one on this list who\'s paid every night, my dear, although I\'ve never set eyes on him. I\'ve never been paid at all. One does notice.', flour: 'Selma\'s put flour on your floor. Whoever it is, she says, he\'ll have feet.', floor: 'The floor\'s clean again, with the flour back in the bag and a peg on it.', sure: 'Then there\'s been nobody here, and that settles it.',
    strike: 'Strike it out', stand: 'Let it stand', struck: 'You draw a line through it, and by morning the page is dry.', stood: 'You let it stand, and Selma walks straight through you on her way out. Then she comes back and does it once more.', back: 'Write it in again', again: 'You write it in again. The line you drew through it had nearly gone, as if it had been rubbed at all night so that you wouldn\'t have to.',
    paid0: 'Nobody minded the shop while you were gone. There was nothing in the till for it.', lamp: 'Nobody minded the shop while you were gone. The lamp was on.'
  },
  // your own window
  OWN: ['There\'s one more. It\'s yours.', 'You put it out when you left, as you always do, so it isn\'t you who\'s lit it again. There\'s nobody in there. The wheel turns when you put your thumb on it.', 'It comes up again under your thumb, about as hard as you push it down.', 'When you let go it goes down by itself, to a blue bead at the bottom of the glass. You can just about find your way in by it.', 'It\'s come up again by itself. You\'ll have to hold it down for longer than that.'],
  // Arvid and the lamp
  LAMP: {
    ask: ['Now Arvid stops, after walking past you several times this evening.', '"I do the whole street from ten to six," he says. "It\'s got very dark lately. It was better when they were all up."', '"I\'d like a lamp," he says. "One so big that there is no more night. Then nobody would have to go round."', 'He\'s collected {n} for it in his cap, and a tooth from Ebba.', 'You\'ve lit a whole city, so you knew how it\'s done before he\'d finished asking.'],
    title: 'A lamp so big that there is no more night.', parts: ['Electricity', 'Hall mirror', 'Mast'], pays: 'It costs you nothing and he pays {n}.', small: '"Will it be seen from the dome?" Linnea',
    build: 'Build it', no: 'No', oil: 'He\'d like the money back for oil. You don\'t know what that one burns, so you give him all of it.',
    built: ['It\'s no trouble at all, and it doesn\'t take you a quarter of an hour.', 'You light it and there isn\'t a shadow left in the whole street. You can see that the church needs painting.', 'Arvid takes his cap off. "Oh," he says. "That\'s nice."', 'Then a lamp goes on, which is Tove\'s, and after that the bakery\'s, and after that all of them.', 'Linnea\'s come out on her steps in her coat to look for them. She looks up for a long time before she asks you what you\'ve done with them.', 'They won\'t lie down with that on. When they come out to ask who\'s on duty it\'s all of them.', 'In the end Arvid comes and lies down on the bench beside you, with his blanket. "Could it be a little less?" he says.', 'It\'s a very big wheel. He breathes out, and you turn.'],
    kept: ['You\'ve not seen that button before. It\'s a little stiff when you press it.', 'Arvid nods for a while. "No," he says, to hear how it sounds. "No. All right."', 'He goes round with the cap and gives it all back. It takes a while because they want to know what you said.', 'Then he\'s back, with a blanket. "Could you stand here for a bit, then?" he says.', 'So you stand there, and he lies down on the bench, just to try it, with his own lamp on the ground between you. He breathes out, and you turn.'],
    after: ['It\'s out, and he\'s got hold of your sleeve.', '"Is that all right?" he says. "What\'s that, all that up there?"', 'He counts them, up to where Sverre\'s taught him.', '"There are quite a lot of them," says Arvid. "Who looks after it?"'],
    turn: 'He goes on breathing out for as long as you go on turning.',
    grips: ['"Is that all of it?"', '"Is that all of it now?"'],
    page: ['Arvid asked for a lamp so big that there is no more night. The answer was No. Relief late.', 'Arvid asked for a lamp so big that there is no more night. Built, and turned down the same night. Relief late.']
  },
  // nobody is needed, and Sundry comes to look
  NETWORK: {
    held: ['Tove\'s lamp sinks a little, and it isn\'t you who\'s turning it.', 'Then it\'s the bakery\'s turn, and then the line\'s.', 'You\'re standing there with your thumb in the air.', '"They need nobody now," says Einar. He takes his cap off, and after a while he puts it on again.'],
    sundry: ['The captain\'s got company tonight from Sundry, in his slippers, who says that he\'s come along for the ride.', 'He looks at the wall and the wire and the dome, and at what comes over the church every hour and a half. The captain has to sit down, he takes so long about it.', '"How many?" he says. He holds up one finger.', 'You nod.', '"One was never the trouble," says Sundry.', 'He counts it, and then he counts it again, and it\'s one.', 'Then he sits down on the step with his back to it and asks if anybody\'s got some string.'],
    chair: ['There\'s a rule about everything that minds itself, and it says that somebody has to sit up with it.', 'So there\'s one chair left, and they take turns. It\'s Tove tonight, and she\'s had nine coffees.', '"It does everything by itself," says Tove. "It only needs somebody in it."']
  },
  SEES: { ward: ['phone', 'wall', 'oven'], phone: ['ward', 'oven', 'street'], wall: ['ward', 'dome', 'line'], dome: ['wall', 'yard'], yard: ['dome', 'line', 'street'], oven: ['ward', 'phone', 'street'], line: ['wall', 'yard', 'street'], street: ['oven', 'phone', 'line', 'yard'] }
},
{ name: 'The night', short: 'Night', to: 'the night', from: 'the night', FIRST: ['arvid', 'light'],
  TOW: { from: 'sea', need: 90, cost: 1200, hint: 70,
    // what he says from hint things on: the pages in the notebook at sea first (see TOW.way in sea.js), and then what has to have happened out there, in the order it can be done
    way: {
      Foghorn: ['It\'s further than anybody can shout, so he wants something on board that can talk without a thread. He\'s heard a rumour about a thing that only knows one word but can say it right across a bay.',
        'He\'d like to be able to talk to people from up there. There\'s a page in your notebook with light breeze at the top, and something it asks for isn\'t on your shelf yet. He\'s heard a rumour about it.',
        'You\'ve got everything that the page with light breeze at the top asks for, he says. He\'s been walking up and down the quay talking into his hand to practise.'],
      'Lead line': ['It gets deeper on the way than any string he\'s got, and there\'s a page about that in your notebook. You haven\'t got the thing it\'s about yet, but he\'s heard a rumour.',
        'He\'s waiting for the page with fresh breeze at the top. It asks for something that isn\'t on your shelf yet, and he\'s heard a rumour about it.',
        'He\'s had a look at your shelf, and he thinks you could do the page with fresh breeze at the top tonight.'],
      'Tide table': ['Somebody\'s got to work out the way up there, and he only does sums with herring. There\'s a page about it in your notebook but you haven\'t got the thing it\'s about. He\'s heard a rumour.',
        'It\'s the page from the very still day that he\'s waiting for, because he can\'t work out the way on his own. It asks for something you haven\'t got yet, and he\'s heard a rumour about it.',
        'The page from the very still day is the only one left, he says, and what it asks for is lying here on your shelf.']
    },
    then: [
      ['cable', S => !S.seen.cable, 'The black thing that lies out past the jetty was meant to go all the way in to land, he says. He\'d like to know who it was from, so you\'d have to find the end where it\'s torn off and send out a boat that can lift it.'],
      ['forecast', S => !S.paper.heard.forecast, 'Somebody\'s talking on your wireless and he wants to know who it is before he goes. You get more of them if you turn the dial when a boat of yours is a long way out.'],
      ['shore', S => !S.paper.shore, 'That voice comes from land, and there\'s a line on your paper that points straight at it. He won\'t leave until you\'ve had a boat in there to look.'],
      ['asked', S => !S.paper.asked, 'He\'d like to see how the machine would have gone in to that lamp. Get your paper out and ask it, he says, and he won\'t say why he wants to know.'],
      ['coat', S => !S.seen.tables, 'He isn\'t going anywhere tonight before you\'ve found that coat.'],
      ['harbours', S => !PLACE.sea.CHART.harbours.every(h => S.paper.h[h.id]), 'Somebody out there\'s still waiting for something from you, and he won\'t tow you past people who are standing at the rail and waving.'],
      ['Homecoming', S => !S.got.Homecoming, 'They\'ve been out there for so long, he says, that they don\'t know how you do it when you come home. There ought to be something on a shelf that could show them, and he\'s heard a rumour about it.'],
      ['salt', S => (S.sib.sea || 0) < 5, 'The light on the white rock hasn\'t finished talking to you, and he won\'t tow anybody away in the middle of a sentence.'],
      ['queue', S => !S.seen.queue, 'There\'s one voice on your wireless that you haven\'t heard to the end. He says that it\'s rude to leave in the middle.'],
      ['word', S => !S.seen.word, 'The crew out there is being changed today, and they\'re sitting in the boat already with their sandwiches. Get your paper out and take them along, he says.']
    ],
    wants: ['Wireless', 'Calculating machine'], say: 'It isn\'t far, as long as you sit still until he says that it\'s got to you.',
    not: 'They\'re going to ask you for something up there that you haven\'t made yet. The captain says that he doesn\'t know what it\'s called.', afar: 'He\'s measured the rope once more, and there\'s a good bit left when he gets to the sea. You\'d have to go out there first if you want to see where it ends.' },
  LEAVE: [null, ['Pillow', 'Duvet', 'Teddy bear', 'Blanket fort', 'Clean sheets', 'Pile of clothes', 'Armchair', 'Cradle', 'Bed', 'Bunk bed', 'Sofa', 'Eiderdown', 'Hammock', 'Blanket', 'Wool'], ['Sunshine', 'Sun', 'Morning', 'First light', 'Fine weather'], null] }
));
