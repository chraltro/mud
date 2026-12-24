// The sea: everything that belongs to it. SPOILERS. Content only, the rules are in engine.js, and places.js says how the places hang together.
// What each line of RAW holds is explained in data.js. Only ever add things at the very end: saves and icons depend on the order.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./kin.js'));
grow('sea', {
  name: 'The sea',
  short: 'Sea',
  to: 'the sea',
  from: 'the sea',
  START: ['Tide', 'Skerry', 'Breeze', 'Sunshine'],
  WIN: 'The horizon',
  FAM: {
    s_weather: ['Weather', 'from the shipping forecast', 'sky'],
    s_water: ['Water', 'made of water', 'water'],
    s_ground: ['Shore', 'you can run aground on', 'earth'],
    s_drift: ['Finds', 'that washes ashore', 'metal'],
    s_life: ['Sea life', 'that lives in the sea', 'beast'],
    s_fur: ['Fur and feathers', 'with fur or feathers', 'air'],
    s_beach: ['Beach', 'that belongs to a day at the beach', 'plant'],
    s_food: ['Food and drink', 'to eat or drink', 'food'],
    s_gear: ['Gear', 'you would find on board', 'craft'],
    s_boat: ['Boats', 'you can climb aboard', 'fire'],
    s_folk: ['People', 'with two legs, usually', 'folk'],
    s_yarn: ['Yarns', 'that sailors go on about', 'spirit']
  },
  CRATES: [
    ['Herring', 40, 'Wet at one corner. Every cat on the quay has followed it.'],
    ['Twine', 140, 'Light. It rolled off the boat, and we had to follow it for quite a while.'],
    ['Doubloon', 280, 'Hardly weighs a thing. Six people have asked where it is going.'],
    ['Coconut', 480, 'Something sloshes. The label says to keep heads out from under it.'],
    ['Boat engine', 750, 'Took four men to carry. It coughed, and then it took two.'],
    ['Icicle', 1250, 'Keep out of the sun, it says. It is a little shorter than when we left.', 'Wireless', 'He will not go that far north before he can call home.'],
    ['Bad omen', 1900, 'The crew would not touch it. I pushed it here with an oar.'],
    ['Concertina', 2700, 'Something in there breathes when it is lifted, and groans when it is put down.', 'Sonar', 'He wants to put it down where he rows himself, in the dark. He would like to know how deep it is there first.'],
    ['Longing', 3700, 'Weighs nothing. The boat still leaned towards it the whole way.', 'Calculating machine', 'It can only be fetched at the lowest water. He would like to know when that is.']
  ],
  RAW: `
Tide|s_water|#2f86b8|#9fd3e6|clean,travel||Leaves twice a day and always comes back.|a blue sheet of water sliding up over yellow sand with a thin white edge
Skerry|s_ground|#7f8a92|#4f5a63|build||Room for one house, if the house is brave.|a low rounded grey rock sticking out of flat blue water
Breeze|s_weather|#cfe8ec|#7fb6c4|clean,travel||Closes the door behind you. Nobody is there.|a pale blue curl of wind lifting one small white feather
Sunshine|s_weather|#ffd23f|#f39a1e|warm,light,pretty||Arrives the day you go back to work.|a yellow sun peeking over a cloud with three broad beams
Wave|s_water|#2b78b5|#e6f5fa|clean,travel,loud|Tide+Breeze,Breeze+Ocean,Dead calm+Motorboat|Waits until you have turned your back.|one curling blue wave with a white crest, about to fall over
Ocean|s_water|#164f86|#3d93c9|clean,travel,scary|Tide+Tide,Tide+Sea salt,Sunshine+Iceberg,Sunshine+Ice floe,Iceberg+Equator|Somebody left the whole lot running.|a square block of deep blue water cut out like a slice of cake, tiny waves on top
Tide pool|s_water|#3f9fb5|#7f8a92|clean,pretty|Tide+Skerry,Skerry+Ebb,Ebb+Reef,Tide+Warm rock|A whole ocean, if you are a shrimp.|a small round pool of turquoise water in a grey rock, one orange starfish at the bottom
Sea salt|s_food|#f4f7f9|#b9c7d1|eat,heal,clean|Tide+Sunshine,Tide pool+Fine weather,Sunshine+Spray,Tide pool+Warm rock,Warm rock+Ebb,Tide pool+Beach fire,Ocean+Ship's cook|What stays behind when the sea has gone home.|a small wooden scoop with a heap of coarse white salt crystals
Archipelago|s_ground|#7f9a6a|#2f86b8|travel,pretty|Skerry+Skerry,Skerry+Ocean,Skerry+Desert island,Desert island+Desert island|Many small islands with one shared boat and a list for who has it.|five small grey-green islands in blue water, one tiny red cabin
Warm rock|s_ground|#c08a62|#8a5c40|warm,sleep,heal|Skerry+Sunshine,Skerry+Fine weather,Sunshine+Cliff,Pebble+Beach fire,Sunshine+Pebble|The best seat on the whole coast. Taken.|a smooth sloping red-brown rock with a folded towel and a small sun above
Gale|s_weather|#6f8796|#c3d3da|loud,scary,travel|Breeze+Breeze,Breeze+Headwind,Headwind+Headwind|Has your hat now.|three hard grey swirls of wind blowing a brown hat away
Fine weather|s_weather|#7cc4ea|#ffd23f|warm,pretty|Breeze+Sunshine,Sunshine+Sea mist,Breeze+Sea mist,Sunshine+Sideways rain,Sunshine+Gale|Will be talked about for the rest of the year.|a barometer with a brass rim, its needle pointing at a small sun
Sunburn|s_beach|#e2553d|#f6d9b8|trouble|Sunshine+Sunshine,Sunshine+Warm rock,Sunshine+Passenger,Sunshine+Swimmer,Sunshine+Deckchair,Sunshine+Skinny-dipper,Sunshine+Rower,Sunshine+Castaway,Passenger+Equator|Everybody told you. You said it was cloudy.|a round red man's back with the white outline of a vest on it
Ebb|s_water|#8fb7c4|#c9ad7a|clean,trouble||The sea took a step back to get a better look at you.|wet rippled sand with a small wooden boat lying on its side, water far behind
Sunset|s_weather|#f0803c|#5a4a8a|pretty,light||Every evening, and somebody always has to run and fetch the others.|half an orange sun sinking into dark blue water with a golden stripe
Spray|s_water|#dff1f7|#6fb0cf|clean,trouble|Skerry+Wave,Skerry+Breeze,Skerry+Rogue wave,Wave+Archipelago,Wave+Jetty,Wave+Reef,Wave+Warm rock,Gale+Foam|The part of the wave that wanted to meet you.|a fan of white water drops bursting up behind a grey rock
Reef|s_ground|#4f8f8a|#e08a4a|sharp,trouble,pretty|Skerry+The deep,Skerry+Sandbank,Coral+Coral,Skerry+Coral,Seabed+Coral,Ocean+Coral|A skerry that prefers to be a surprise.|a jagged orange and green reef just under a thin blue waterline
Current|s_water|#1f6fa0|#59b3cc|travel,trouble|Tide+Ocean,Tide+Archipelago,Tide+Ebb|Knows where you are going. Has not mentioned it.|a thick blue ribbon of water bending like an arrow, a small leaf riding on it
Sea glitter|s_water|#ffe58a|#3b8fc4|shiny,pretty,light|Sunshine+Wave,Sunshine+Ocean,Wave+Fine weather,Sunshine+Dead calm,Ocean+Sunset,Tide+Sunset,Wave+Sunset,Ocean+Midnight sun,Tide+Midnight sun,Wave+Midnight sun|A million pieces of it, and you cannot pick up one.|blue ripples covered in small golden four-pointed sparkles
Foam|s_water|#ffffff|#a9d2de|clean,pretty|Breeze+Wave,Tide+Wave,Wave+Beach,Wave+Spray,Beach+Rogue wave|All that work, and it goes flat.|a soft heap of white bubbles on wet sand
Seaweed|s_life|#5a7a2f|#8fa84a|eat,heal|Sunshine+Tide pool,Sunshine+Seabed,Sunshine+Plankton|Harmless, until it touches your leg.|a brown-green branch of bladderwrack with round bubbles on it
Plankton|s_life|#8fc97a|#2f7f8a|eat,light|Ocean+Seaweed,The deep+Sea glitter|Soup that has not been told.|a round drop of green-blue water with six tiny funny creatures inside
Sea mist|s_weather|#cdd8dc|#93a5ad|scary,sleep|Breeze+Spray,Warm rock+Spray,Ocean+Beach fire,Tide+Beach fire,Dead calm+Fjord|The coast has been put away for now.|a bank of white mist with only the top of a mast sticking out
Herring|s_life|#a9bfcc|#4f738a|eat||Looks at you as if you started it.|one slim silver-blue fish seen from the side
Whirlpool|s_water|#1f6f95|#d6eef4|scary,travel,trouble|Current+Current,Ocean+Current,Current+Reef,Skerry+Current|The sea has pulled out the plug.|a round blue spiral of water going down like in a sink
Rogue wave|s_water|#123f6b|#bfe0ea|scary,loud,trouble|Wave+Wave,Wave+Ocean,Wave+Gale,Ocean+Gale,Tide+Gale,Wave+Hurricane,Wave+Storm warning|Two waves that agreed on something.|one huge dark blue wave towering over a tiny white boat
Shrimp|s_life|#f08a5a|#f9d3b4|eat|Tide pool+Plankton,Plankton+Seaweed,Tide pool+Seaweed,Seabed+Plankton,Tide pool+Net|Ten minutes of work for one bite.|one curled orange shrimp with long feelers
Starfish|s_life|#ee7f35|#b9501f|pretty,pet,luck|Tide pool+Ebb,Tide pool+Sea glitter,Sea glitter+Seabed|Five arms and nothing to wave at.|one plump orange starfish with small white dots
Holiday|s_beach|#4fb7cf|#ffcf4a|sleep,travel,heal|Sunshine+Beach,Fine weather+Beach,Sunshine+Fine weather,Warm rock+Fine weather,Archipelago+Fine weather,Sunshine+Archipelago,Fine weather+Passenger,Beach+Passenger,Warm rock+Beach towel,Beach+Umbrella drink,Sunshine+Umbrella drink,Sunshine+Palm,Sunshine+Hammock,Palm+Hammock,Umbrella drink+Hammock,Deckchair+Umbrella drink,Beach+Deckchair,Deckchair+Parasol,Parasol+Beach towel,Beach+Palm,Fine weather+Longing,Sunshine+Longing,Passenger+Palm,Palm+Desert island,Fine weather+Sailing boat,Fine weather+Beach towel|Two weeks, all meals included. It is the meals that have gone.|an overfull turquoise suitcase with a yellow sleeve and a flipper sticking out
Grit|s_drift|#d9bd86|#a98a55|build,trouble|Wave+Pebble,Current+Pebble,Gale+Cliff,Skerry+Gale|In your shoes, your sandwich and, in time, your bed.|a small spilled heap of coarse yellow and brown grains beside a tipped over shoe
Coral|s_life|#e8663f|#f6b58a|pretty,sharp|Reef+Plankton,Sunshine+Reef,Reef+Sea anemone|A whole city, and nobody has ever moved out.|a branching orange-red coral on a small grey stone
Sideways rain|s_weather|#9db4c0|#5f7a8a|drink,clean|Gale+Sea mist,Gale+Spray,Sea mist+Headwind,Spray+Headwind,Sea mist+Sea mist|On this coast it has never once come from above.|a grey cloud blowing long slanted blue drops sideways into a small open umbrella
Barnacle|s_life|#cfcbbd|#8d8a7c|sharp,trouble|Skerry+Seashell,Skerry+Tide pool,Mussel+Raft,Seashell+Tall ship,Seashell+Sailing boat,Seashell+Humpback|Chose a spot when it was young and is sticking with it.|three small white volcano-shaped barnacles on a piece of brown wood
Dead calm|s_weather|#a9cbd6|#e7f1f3|sleep,trouble|Ocean+Fine weather,Tide+Fine weather,Fjord+Fine weather|Somebody up there is holding his breath.|a white sailing boat with a limp sail on water as flat as a mirror
Seabed|s_ground|#b59a6a|#2f5f7f|sleep,scary|Ocean+Ebb,Grit+The deep,Sandbank+The deep,Pebble+The deep,Ebb+The deep,Ocean+Anchor,The deep+Anchor,Sonar+Ocean,Sonar+The deep|Everything ends up here. Nobody dusts.|a strip of rippled sand under dark blue water with a plate, a spoon and a shell on it
The deep|s_water|#0e2a4a|#2f5f86|scary,travel|Ocean+Ocean,Ocean+Whirlpool,Ocean+Anglerfish,Ocean+Submarine|It has had its lunch and it can wait.|a dark blue well of water seen from above with two faint yellow eyes far down
Pebble|s_drift|#a3adb3|#6d777e|build,pretty|Wave+Cliff,Beach+Cliff,Current+Cliff|Was a cliff once. Does not miss it.|one smooth oval grey stone with a white stripe around it
Cliff|s_ground|#8a8f88|#5d6b4f|scary,build|Skerry+Warm rock,Skerry+Beach|The country ends here without any warning.|a steep grey cliff with a tuft of green grass on top and white foam below
Passenger|s_folk|#f2b6a0|#f7e7b0|trouble,loud|Holiday+Beach,Fine weather+Holiday,Archipelago+Holiday,Holiday+Ocean|Has paid for two weeks. Nobody has told him that they are over.|a man in a straw hat and a ship blanket with a cabin key on a string round his neck
Twine|s_gear|#c9a56a|#8f6f3f|build||Somebody always goes to fetch some.|a round ball of brown twine with a loose end
Pearl|s_drift|#f7f4ee|#c5cbd6|shiny,pretty,luck|Grit+Oyster,Pebble+Oyster,Oyster+Diver,Grit+Mussel,Grit+Seashell|An irritation somebody took good care of.|one large round white pearl with a soft shine on a small blue cushion
Seagull|s_fur|#f7f9fb|#8d9aa5|loud,trouble|Beach+Herring,Skerry+Herring,Jetty+Herring,Beach+Cod,Beach+Fish and chips,Jetty+Fish and chips,Passenger+Fish and chips,Beach+Packed lunch,Beach+Shrimp sandwich,Jetty+Packed lunch|Was going to ask, but you were holding it so loosely.|a white and grey seagull standing on a post with a chip in its yellow beak
Waterspout|s_weather|#5f86a0|#dce9ef|scary,travel,loud|Gale+Whirlpool,Breeze+Whirlpool,Ocean+Hurricane,Hurricane+Whirlpool|The sky is drinking with a straw.|a tall thin twisting column of blue water between a grey cloud and the sea
Light on the rock|s_yarn|#ffe28a|#33475f|light,scary,magic|Skerry+Sunset,Skerry+Beach fire,Cliff+Beach fire,Skerry+Storm lantern,Skerry+Lighthouse keeper,Cliff+Storm lantern|Two short, one long, every night. Nobody remembers asking for it.|a dark rock at dusk with one small house and a single bright yellow window
Postcard|s_beach|#6fbfe0|#f0a03c|write,pretty|Sunset+Passenger,Sunset+Holiday,Fjord+Passenger,Archipelago+Passenger,Sunset+Fjord,Fjord+Holiday,Cliff+Holiday,Fjord+Midnight sun,Holiday+Longing,Longing+Sweetheart,Sunset+Palm,Sunset+Desert island,Sunset+Sailing boat,Holiday+Sweetheart,Cliff+Passenger|Wish you were here. The stamp is on. It only wants a post.|a small card with a painted orange sunset and a blue stamp in the corner
Beach|s_ground|#f0d391|#3f9fc4|travel,sleep,pretty|Grit+Grit,Tide+Grit,Wave+Grit,Grit+Pebble,Pebble+Pebble,Grit+Sandbank,Ebb+Sandbank,Tide+Sandcastle,Wave+Sandcastle|Where the land has given up arguing.|a curved strip of yellow sand between green grass and blue water
Eel|s_life|#4a5240|#8a9070|eat,scary|Current+Seaweed,Old boot+Bait,Old boot+Seaweed|One end of it is the front.|one long dark green eel curled in an S shape
Shoal|s_life|#8fb4c9|#2f5f86|eat,pretty|Herring+Herring,Ocean+Herring,Current+Herring,Cod+Cod,Salmon+Salmon,Ocean+Net,Net+Fisherman,Shrimp+Shrimp,Sonar+Fisherman,Sonar+Trawler|Nobody decides. They all turn.|a round cloud of about twelve small silver fish all facing the same way
Sandbank|s_ground|#e2c482|#5aa9c2|trouble,build|Ocean+Grit,Grit+Current,Grit+Ebb,Ocean+Beach,Tide+Beach,Beach+Hurricane|It was somewhere else yesterday.|a low yellow hump of sand in blue water with a tiny boat stuck on it
Mussel|s_life|#2f3f5f|#e08a3a|eat,sharp|Tide pool+Jetty,Skerry+Plankton,Jetty+Seashell|Closed.|a half open blue-black mussel with orange inside
Flying fish|s_life|#4f9fd6|#cfe9f4|travel,eat|Herring+Seagull,Wave+Herring,Gale+Herring,Waterspout+Herring,Hurricane+Herring,Herring+Albatross,Wave+Cod|It heard something behind it and has not looked since.|a blue fish with wide wing-like fins leaping over a wave
Driftwood|s_drift|#b7a68f|#85745f|float,build,warm|Gale+Beach,Rogue wave+Jetty,Hurricane+Jetty,Gale+Raft,Wave+Raft,Rogue wave+Raft,Reef+Raft,Wave+Wreck,Beach+Wreck,Hurricane+Raft,Current+Beach,Palm+Hurricane|Been everywhere. Ended up with you.|a bleached grey-brown twisted branch with one sprig of seaweed
Parasol|s_beach|#f2c230|#3f8fc0|shelter,pretty|Sunburn+Sail,Sunshine+Sail,Sunburn+Deckchair,Sunburn+Holiday,Sunburn+Beach,Sunburn+Palm|Makes a small round evening.|an open yellow and blue striped beach parasol stuck in sand
Weather forecast|s_yarn|#a9d3ef|#ffd23c|write,luck||Saturday: fine, light breeze, good visibility. A good day to be outdoors.|a small sheet of paper with a sun and a little cloud drawn on it in ink, blank otherwise
Swimmer|s_folk|#f2c09a|#c9362c|loud,pet|Tide+Passenger,Ocean+Passenger,Wave+Passenger,Tide pool+Passenger,Passenger+Jetty,Passenger+Swimming trunks,Rogue wave+Rower,Passenger+Lifebuoy|"Lovely once you are in", through blue lips.|a man with a red bathing cap up to his chest in water, blue lips and a stiff smile
Doubloon|s_drift|#ffc930|#b98312|shiny,luck||Somebody was killed for it. It buys two buns.|one thick uneven gold coin with a worn ship stamped on it
Seashell|s_life|#f2dcc0|#c98a5a|pretty,luck,music|Ebb+Beach,Tide pool+Beach,Beach+Mussel,Mussel+Seagull,Beach+Oyster|The sea left a message. You have to hold it to your ear.|one cream fan-shaped seashell with brown stripes
Hurricane|s_weather|#55657a|#aebccb|scary,loud,trouble|Gale+Gale,Breeze+Gale,Gale+Headwind,Gale+Storm warning,Gale+Waterspout|Came back for the roof.|a grey spiral of cloud seen from above with a small round eye in the middle
Amber|s_drift|#e39a26|#a9621a|shiny,pretty,luck|Sunset+Pebble,Sunset+Sea glass,Pebble+Midnight sun|There is a mosquito in it that was only going to stay a minute.|a clear golden lump of amber with a tiny black mosquito inside
Jellyfish|s_life|#7fc0d8|#c9e6ee|scary,sharp,trouble|The deep+Plankton,Ocean+Parasol,The deep+Parasol,Current+Sea anemone|No brain, no heart, and it still ruined your Saturday.|a see-through blue jellyfish with long thin threads
Ginger beer|s_food|#d9a44a|#4f8f5f|drink,heal|Foam+Lime,Cabin boy+Grog,Foam+Grog|Shake it once and it remembers.|a green glass bottle with white foam pouring out of the neck
Lobster|s_life|#2f4f7f|#c9402c|eat,sharp|Seabed+Shrimp,The deep+Shrimp,Ocean+Lobster pot,The deep+Lobster pot,Seabed+Lobster pot,Sunburn+Passenger,Bait+Lobster pot|Blue, until dinner.|a dark blue lobster with two big claws raised, one of them turning red
Storm warning|s_weather|#c9362c|#3a4654|scary,loud|Gale+Fine weather,Gale+Lighthouse keeper,Breeze+Bad omen,Gale+Bad omen,Fine weather+Bad omen,Gale+Foghorn,Gale+Wireless,Hurricane+Wireless|Three men on the quay look up and say nothing.|a mast with a black ball and a black cone hoisted, a red lamp on top
Sea cave|s_ground|#5f6670|#2b323c|shelter,scary|Tide+Cliff,Rogue wave+Cliff,Ebb+Cliff,Cliff+Smuggler|Answers when you shout. Slightly too late.|a dark arched opening in a grey cliff with blue water running in
Seal|s_fur|#8f9aa3|#5a646e|pet,float|Swimmer+Herring,Skerry+Shoal,Warm rock+Shoal|Was going to get up at eight. It is four now, and the rock is lovely.|a chubby grey seal lying on a rock with its tail up and big black eyes
Sea urchin|s_life|#4a3f6a|#7f74a0|sharp,trouble|Reef+Swimmer,Reef+Passenger,Seabed+Barnacle|Found by foot.|one round dark purple ball covered in long spikes
Flounder|s_life|#a88a5a|#d9c79c|eat|Sandbank+Herring,Sandbank+Cod,Seabed+Cod,Seabed+Herring|Somebody stepped on it once and it saw the advantages.|a flat oval brown fish with both eyes on the same side
Oyster|s_life|#a9a79b|#e9ecec|eat,luck|Seashell+Pearl,Mussel+Pearl,Seabed+Mussel,Seabed+Seashell|Expensive, and it goes down in one second.|an open grey rough oyster with shiny white inside and a wedge of lemon
Fjord|s_ground|#3f7f6f|#2a5f8f|travel,pretty|Cliff+Cliff,Ocean+Cliff,The deep+Cliff|The sea wanted to see the mountains.|two steep green mountainsides with a narrow strip of blue water between them
Sea glass|s_drift|#7fc9ae|#bfe6d8|pretty,shiny,luck|Grit+Ginger beer,Wave+Ginger beer,Beach+Ginger beer|It has forgiven everyone.|three smooth frosted pieces of glass in green, blue and white
Coconut|s_food|#7a5230|#f7f3e8|eat,drink,float||Three small eyes, and it saw you coming.|one hairy brown coconut cut open with white inside, a half beside it
Lead line|s_gear|#8b98a5|#e9d9b0|travel|The deep+Twine,Fishing rod+Pebble,Anchor+Twine,Knot+Seabed,Sandbank+Twine|Tells you how deep it is. You have to be there to ask.|a heavy grey lead weight on a coiled line with small coloured rags tied to it at even distances
Beach fire|s_beach|#f47f2a|#7a5230|warm,light,hot|Beach+Driftwood,Sunshine+Driftwood,Warm rock+Driftwood,Sunset+Driftwood,Sunset+Beach,Beach+Storm lantern|The smoke follows whoever moves.|a small orange fire on crossed grey sticks in a ring of stones
Palm|s_beach|#4fa04a|#a9784a|shelter,pretty|Beach+Coconut,Grit+Coconut,Sunshine+Coconut,Sandbank+Coconut,Coconut+Desert island|Do not nap under it with your mouth open.|a leaning palm tree with green leaves and two brown coconuts
Octopus|s_life|#c8552f|#e99a6a|scary,trouble,pet|Eel+Eel,Eel+Jellyfish,Eel+Knot|Has opened the jar from the inside.|an orange-red octopus with a clever look holding a jar in one arm
Skinny-dipper|s_folk|#f2c09a|#8fae5a|scary,trouble,pet|Sunset+Swimmer,Swimmer+Midnight sun,Swimmer+Grog,Swimmer+Aquavit,Swimming trunks+Seagull,Swimmer+Umbrella drink,Passenger+Grog|The sea kept the rest.|an embarrassed man on a beach holding a big bunch of green seaweed in front of himself
Hermit crab|s_life|#d9713a|#efd6ae|pet|Shrimp+Seashell,Tide pool+Seashell,Seashell+Lobster,Tide pool+Old boot|Is between homes.|a small orange crab peeping out of a cream spiral shell
Sandcastle|s_beach|#e9c67c|#c9362c|pretty,build|Grit+Passenger,Grit+Holiday,Sandbank+Holiday,Grit+Bucket and spade,Beach+Bucket and spade,Sandbank+Bucket and spade|Four towers, one moat and six hours.|a yellow sandcastle with four towers and a small red paper flag
Sea anemone|s_life|#e0692f|#f4b06a|pretty,pet|Skerry+Jellyfish,Tide pool+Jellyfish,Coral+Jellyfish,Seabed+Jellyfish,Tide pool+Deck mop|A flower that eats with its hair.|an orange sea anemone with many wavy fingers on a grey stone
Cormorant|s_fur|#2b3338|#5f6f5a|scary,pet|The deep+Seagull,Seabed+Seagull,Diver+Seagull,Seagull+Oil slick|Hangs itself out to dry.|a black bird on a rock with both wings spread wide open
Pickled herring|s_food|#9fb7c4|#e8ecea|eat|Sea salt+Herring,Herring+Barrel,Herring+Aquavit,Herring+Packed lunch|Has onions with it for company.|a glass jar with silver herring pieces, onion rings and red berries
Boat engine|s_gear|#d9462f|#4a5058|loud,travel||Starts on the ninth pull, just after you have sworn.|a small red outboard engine with a grey propeller and a puff of smoke
Cod|s_life|#a89a6a|#6f6a48|eat|Ocean+Fishing rod,The deep+Fishing rod,Seabed+Fishing rod,Ocean+Bait,Ocean+Fisherman,The deep+Fisherman,The deep+Bait,Fishing rod+Bait,The deep+Net,The deep+Trawler|Was asked a question and is still thinking.|a fat olive-brown spotted fish with an open mouth and a little beard on its chin
Shrimp sandwich|s_food|#f3a77c|#f6e7b8|eat,pretty|Shrimp+Passenger,Shrimp+Holiday,Shrimp+Packed lunch,Shrimp+Ship's biscuit,Shrimp+Ferry|The bread is under there somewhere, says the menu.|a slice of bread with a tall heap of small orange shrimps, mayonnaise and dill
Net|s_gear|#5f8a7a|#c9a56a|build,trouble|Knot+Knot,Twine+Knot,Shoal+Twine,Twine+Fisherman,Ocean+Twine,Herring+Twine|Two men to let it down, and four to find out what it has caught on.|a green fishing net hanging in a bunch with three brown cork floats
Raft|s_boat|#a88352|#6f8fa0|float,travel|Driftwood+Driftwood,Ocean+Driftwood,Tide+Driftwood,Driftwood+Knot,Driftwood+Barrel,Driftwood+Castaway|A floor, for people with low expectations.|five logs tied together with rope floating on blue water
Diver|s_folk|#c98a3a|#3f5f7f|travel,scary|The deep+Swimmer,Seabed+Swimmer,Oyster+Swimmer,Pearl+Swimmer,Swimmer+Wreck,Swimmer+Diving helmet,Sailor+Diving helmet,Passenger+Diving helmet,Swimmer+Submarine|Went down to see what everyone was dropping.|a heavy diver in a grey canvas suit with a copper helmet and lead boots
Sea chest|s_drift|#7a4f2c|#c9962f|trouble,luck|Driftwood+Doubloon,Barrel+Doubloon,Doubloon+Doubloon,Wreck+Doubloon,Diver+Wreck,Beach+Treasure map,Treasure map+Desert island,Bucket and spade+Treasure map,Sea cave+Treasure map,Seabed+Wreck,Compass+Treasure map,Doubloon+Buccaneer|Two socks, a tooth and a letter he never sent.|a closed brown wooden chest with brass corners and a rope handle
Knot|s_gear|#d1b07a|#8a6a3c|luck,trouble|Twine+Twine,Twine+Sailor,Twine+Cabin boy,Octopus+Twine,Eel+Fishing rod,Twine+Tall ship,Twine+Dinghy|Easy to tie. The other thing takes all winter.|one fat complicated knot on a piece of brown rope
Jetty|s_ground|#a98458|#5f8ba0|build,travel|Skerry+Driftwood,Fjord+Driftwood,Beach+Raft,Skerry+Raft|Built for whoever is coming. The gulls use it in the meantime.|a short wooden jetty on posts over blue water with one iron ring at the end
Oil slick|s_drift|#2b2b33|#6f8fb0|trouble,scary|Ocean+Boat engine,Tide+Boat engine,Reef+Motorboat,Reef+Trawler|Every colour there is, and all of them are your fault.|a black shiny puddle with a rainbow shimmer and one sad drop beside it
Dolphin|s_life|#6f9fc0|#dfeaf1|pet,travel,pretty|Wave+Shoal,Wave+Seal,Flying fish+Seal|Always smiling. It came like that.|a grey-blue dolphin jumping in an arch
Humpback|s_life|#2f4a66|#c3d0da|scary,travel,music|The deep+Shoal,The deep+Dolphin,Spray+The deep|Came up, breathed out, and you will tell your grandchildren.|a dark blue whale tail with white patches standing up out of the water
Swimming trunks|s_beach|#e36a2e|#2f6fa0|pretty,trouble|Holiday+Swimmer,Passenger+Skinny-dipper,Skinny-dipper+Customs officer,Skinny-dipper+Sail|Bought for the two weeks. They still fit, he claims.|orange swimming trunks with small blue anchors drying on a line
Beach towel|s_beach|#3fa58f|#f4efe2|warm,sleep,clean|Beach+Swimmer,Swimmer+Sail,Warm rock+Swimmer,Swimmer+Deckchair,Beach+Eiderdown|Somebody has sat down on it at last. It was a gull.|a folded turquoise and white striped towel with fringes
Desert island|s_ground|#f0d08a|#4fa04a|sleep,travel,scary|Skerry+Palm,Sandbank+Palm,Ocean+Palm,Palm+Palm,Skerry+Coconut|You may bring one book. People lie about which.|a tiny round yellow island with one palm tree and nothing else, in blue water
Sonar|s_gear|#1f6fb5|#9fd8c4|loud,scary||It asks the bottom a question and writes down when the answer comes.|a round green glass dial in a brass ring with three pale rings on it and one bright dot
Lobster pot|s_gear|#a98a5a|#4a5f6a|build|Driftwood+Net,Lobster+Net,Lobster+Twine,Seabed+Net|The way in is large and friendly.|a half-round wooden cage with netting and a rope on top
Pufferfish|s_life|#e9c65a|#8f7a3a|sharp,scary,trouble|Herring+Sea urchin,Cod+Sea urchin,Sea urchin+Shoal|Takes everything personally.|a perfectly round yellow fish with short spikes and an offended face
Anchor|s_gear|#4a5560|#8f9aa3|luck|Pebble+Twine,Pebble+Knot,Seabed+Twine,Pebble+Dinghy|For those who have finally decided.|one dark grey iron anchor with a piece of rope through the ring
Mast|s_gear|#a9703f|#f2ede2|build,travel|Oars+Sail,Wreck+Sail,Cabin boy+Sail,Sailor+Sail|Somebody has to go up it. Never the one who says so.|a tall wooden ship mast with a crossbar, two ropes and a small platform near the top
Bucket and spade|s_beach|#e34b35|#ffcf3f|build,pretty|Holiday+Sandcastle,Sandcastle+Cabin boy,Sandcastle+Passenger|The child has grown up. Father is still digging.|a red tin bucket with a yellow spade standing in it
Tide table|s_gear|#f7f3e8|#3f7fa0|write,luck|Tide+Logbook,Ebb+Logbook,Tide+Sea chart,Ebb+Sea chart,Calculating machine+Tide,Calculating machine+Ebb|Right to the minute. Nobody has thanked it.|a thin open booklet with rows of small blue waves instead of letters and a string through one corner
Pilot|s_folk|#28357a|#f7f9fb|travel,luck||Knows the way in. Nobody has been lost since he started. Nobody has come.|a straight-backed man in a dark blue coat with brass buttons, a white cap under his arm and a coffee cup in his hand
Puffin|s_fur|#2f3640|#f08a2a|pet,pretty|Cliff+Seagull,Cliff+Parrot,Seagull+Parrot|Dressed for dinner. Lands like a suitcase.|a small black and white puffin with a big orange striped beak
Deckchair|s_beach|#d94a3a|#f4efe2|sleep,trouble|Driftwood+Holiday,Driftwood+Beach towel,Driftwood+Hammock|His grandfather sat down in it. Asked to be told when it was over.|a red and white striped deckchair standing slightly crooked
Salmon|s_life|#ef8a5f|#7f93a0|eat|Fjord+Fishing rod,Fjord+Net,Fjord+Fisherman,Fjord+Shoal,Fjord+Flying fish,Fjord+Bait|Goes home to its family, uphill, through a waterfall. You said the stairs were awkward.|a silver salmon with an orange belly leaping up a small waterfall
Icicle|s_water|#cfeaf6|#7fb8d8|sharp,shiny||The drop that thought about it too long.|one long pointed pale blue icicle with a drop at the tip
Davy Jones' locker|s_yarn|#2f4a55|#8fae9a|scary,trouble|Sea chest+Bad omen,The deep+Bad omen,Seabed+Bad omen,The deep+Sea chest,Seabed+Sea chest,The deep+Wreck|Everything you ever dropped, sorted and labelled.|a rusty green metal cupboard on the seabed with a crooked door, a skeleton hand and a lost watch
Sea turtle|s_life|#5a8f5a|#b9a05a|pet,travel|Hermit crab+Long voyage,Seal+Seashell,Seashell+Long voyage|A hundred and twelve, and on its way.|a green sea turtle with a brown patterned shell, swimming
Castaway|s_folk|#d99a6a|#a98a5a|pet,scary|Passenger+Desert island,Sailor+Desert island,Swimmer+Desert island,Buccaneer+Desert island,Sailor+Wreck,Dead calm+Raft,Swimmer+Raft,Raft+Sailor,Rogue wave+Swimmer,Captain+Mutiny,Dinghy+Mutiny,Raft+Palm,Skerry+Swimmer,Desert island+Message in a bottle,Current+Swimmer,Whirlpool+Swimmer|Has named all the coconuts and fallen out with one.|a thin man with a very long beard and torn trousers holding a coconut under his arm
Lutefisk|s_food|#eef0dc|#c9cfa4|eat,scary|Jellyfish+Stockfish,Cod+Jellyfish,Tide pool+Stockfish,Foam+Stockfish|It was fine before. Then somebody had an idea.|a white plate with a wobbling see-through pale fish portion and green peas
Fisherman|s_folk|#e0a57a|#d9b03a|pet|Passenger+Fishing rod,Jetty+Fishing rod,Fishing rod+Dinghy,Fishing rod+Sailor,Herring+Dinghy,Net+Dinghy,Shoal+Net,Passenger+Oilskins,Rower+Fishing rod,Rower+Net|Knows a good place. Will take it to the grave.|a bearded fisherman in a yellow rain hat with arms folded and a pipe
Wireless|s_gear|#8a5a34|#ffd23c|loud,magic||There is one in every kitchen in the city. This one has somebody in it.|a wooden box with a round cloth grille, one big brass dial without numbers and a wire going up out of it
Umbrella drink|s_food|#ff9f3a|#e2432f|drink,pretty,booze|Parasol+Coconut,Parasol+Pineapple,Parasol+Lime,Parasol+Grog,Parasol+Ginger beer,Pineapple+Lime,Coconut+Pineapple,Ginger beer+Pineapple,Pineapple+Grog,Coconut+Grog,Coconut+Lime,Holiday+Coconut,Holiday+Pineapple|The umbrella is for the drink. You get wet yourself.|an orange drink in a round glass with a tiny paper umbrella and a red cherry
Message in a bottle|s_drift|#6fae8a|#f3e9c9|write,float|Ginger beer+Castaway,Postcard+Castaway,Postcard+Ginger beer,Postcard+Aquavit,Ocean+Castaway,Castaway+Longing,Aquavit+Castaway|To whoever finds this. Is it Tuesday?|a corked green bottle with a rolled up cream paper inside, floating
Midnight sun|s_weather|#ffb53a|#6f8fc0|light,pretty,magic|Sunshine+Sunset,Sunshine+North Pole,Sunset+North Pole,Sunset+Iceberg|Two in the morning, and a man is mowing his lawn.|a round orange sun resting on a dark blue sea behind a black mountain, a clock beside it
Stockfish|s_food|#d9c48f|#9a8455|eat,build|Breeze+Cod,Sunshine+Cod,Gale+Cod,Warm rock+Cod,Driftwood+Cod,Cod+Twine|A cod that hung about until it turned to wood.|two stiff yellow-brown dried fish tied together at the tails hanging from a wooden pole
Albatross|s_fur|#f4f5f2|#5a626b|luck,travel|Ocean+Seagull,Seagull+Tall ship,Seagull+Bad omen,Seagull+Long voyage|Has not been home for four years. Sends nothing.|a large white bird with very long narrow dark-tipped wings, gliding
Wreck|s_drift|#6f5a48|#4f7f85|scary,trouble|Skerry+Sailing boat,Reef+Sailing boat,Hurricane+Sailing boat,Rogue wave+Sailing boat,Skerry+Tall ship,Reef+Tall ship,Hurricane+Tall ship,Tall ship+Iceberg,Skerry+Trawler,Sailing boat+Siren,Tall ship+Siren,Captain+Siren,Whirlpool+Tall ship,Whirlpool+Sailing boat,Whirlpool+Trawler,Sailing boat+Iceberg,Reef+Bad omen,Skerry+Bad omen,Hurricane+Trawler,Iceberg+Trawler,Tall ship+Sea serpent,Seabed+Motorboat|The map said there was water here. There was. A little.|half a broken brown wooden ship with ribs showing, lying on a rock
A reply|s_drift|#f3e9c9|#c9362c|write,magic|Ocean+Message in a bottle,Tide+Message in a bottle,Message in a bottle+Sweetheart,Message in a bottle+Longing,Wireless+Message in a bottle|Received. It is Wednesday. Who are you?|a small opened cream letter with a red wax seal sticking out of a wet green bottle neck
Lamp oil|s_drift|#d9a441|#5c6773|light,warm,hot|Barrel+Oil slick,Oil slick+Storm lantern,Cod liver oil+Storm lantern,Barrel+Cod liver oil,Lighthouse keeper+Barrel|One can, seven lamps, one night. The captain has a standing order.|a dented brass oil can with a long thin spout and one golden drop at the end of it
Smuggler|s_folk|#4a4f45|#c08a4a|trouble,scary|Sea cave+Sailor,Sea cave+Fisherman,Sea cave+Doubloon,Sea cave+Aquavit,Sea cave+Barrel,Sea cave+Customs officer,Barrel+Customs officer,Customs officer+Aquavit|He is out for some air. The barrels needed some too.|a man in a dark coat and pulled down hat carrying a small barrel, finger to his lips
Fish soup|s_food|#f0c987|#e07a3a|eat,drink,warm,heal|Mussel+Cod,Shrimp+Cod,Cod+Ship's cook,Mussel+Ship's cook,Stockfish+Ship's cook,Shrimp+Ship's cook,Herring+Ship's cook,Salmon+Ship's cook,Shoal+Ship's cook,Flounder+Ship's cook|There is an eye in it. That means it is good.|a blue enamel bowl of creamy orange soup with a shrimp and a fish tail sticking up
Fish and chips|s_food|#e0a040|#f3efe2|eat,warm|Passenger+Cod,Holiday+Cod,Beach fire+Cod|Eat with your back to the sky.|a paper cone with golden chips and a piece of battered fish
Treasure map|s_drift|#e3c78a|#c9362c|write,travel,trouble,luck|Sea chart+Doubloon,Sea chart+Buccaneer,Doubloon+Desert island,Buccaneer+Sea chest,Postcard+Buccaneer|Whoever drew it could not draw. That is the only clue.|a burnt-edged brown parchment with a dotted line and a red cross
Submarine|s_boat|#e0b030|#5f6a72|travel,scary|The deep+Motorboat,The deep+Boat engine,Diver+Boat engine,Motorboat+Diving helmet,Humpback+Boat engine|It has one window, and something has been looking in.|a small round yellow-grey submarine with a periscope and one porthole
Storm lantern|s_gear|#d9462f|#ffd87a|light,warm,hot|Gale+Beach fire,Storm warning+Beach fire,Beach fire+Sea glass,Hurricane+Beach fire|Stays lit through any storm. Goes out when you look for the matches.|a red metal storm lantern with a yellow flame behind glass
Trawler|s_boat|#2f6f8f|#c9502f|travel,float,loud|Net+Boat engine,Net+Motorboat,Fisherman+Motorboat,Fisherman+Boat engine,Shoal+Motorboat,Shoal+Boat engine|A cloud of gulls with a boat in the middle.|a stout blue and red fishing boat with a net hanging from a crane at the back
Anglerfish|s_life|#4a3f45|#ffe07a|scary,light|Cod+Storm lantern,Herring+Storm lantern,The deep+Storm lantern,Bait+Storm lantern,Shoal+Storm lantern,Flounder+Storm lantern|Leave a light on and somebody always comes.|a dark brown round fish with huge teeth and a small glowing lamp on its forehead
Seasickness|s_yarn|#9fbf6a|#e8d9b0|trouble,scary|Rogue wave+Passenger,Passenger+Dinghy,Wave+Ferry,Rogue wave+Ferry,Passenger+Trawler,Fish and chips+Ferry,Gale+Trawler,Rogue wave+Trawler,Rogue wave+Ship's cook|The floor is going one way and breakfast the other.|a round light green face with puffed cheeks leaning over a white railing
Ice floe|s_ground|#e6f4f9|#6fa9c9|float,scary|Icicle+Icicle,Tide+Icicle,Wave+Icicle,Fjord+Icicle,Current+Icicle,Raft+Icicle,Ocean+Blizzard,Dead calm+Icicle,Fjord+Blizzard|Room for one more. There was a moment ago.|a flat white and pale blue slab of ice floating in dark water
Foghorn|s_gear|#c9502f|#d9a02e|loud,scary,music|Sea mist+Boat engine,Sea mist+Lighthouse keeper,Sea mist+Ferry,Sea mist+Concertina,Sea mist+Buoy|The loneliest cow in the world.|a big red and brass horn on a small white tower with sound rings
Pineapple|s_food|#f0b52e|#4f8f3f|eat,pretty,sharp|Sea urchin+Coconut,Sea urchin+Palm,Umbrella drink+Palm|Armoured, with a haircut.|one golden pineapple with a green leafy crown
Bad omen|s_yarn|#3a3a48|#a9b0c0|scary,trouble,magic||Everyone aboard has seen it. Everyone is whistling.|a black bird sitting on an empty rocking chair on a ship's deck
Packed lunch|s_food|#d9b98a|#8fb0a0|eat,travel|Holiday+Ship's biscuit,Passenger+Ship's biscuit,Ship's biscuit+Cabin boy|Same as yesterday. It may be yesterday's.|a tin lunch box with two slices of brown bread with brown cheese and greaseproof paper
Parrot|s_fur|#d9382c|#2f8fc0|loud,pet,pretty|Seagull+Palm,Seagull+Buccaneer,Seagull+Desert island,Puffin+Buccaneer,Puffin+Coconut,Puffin+Palm|Repeats what you said, to the person you said it about.|a red parrot with blue and yellow wings sitting on a wooden perch
Barrel|s_gear|#9a6a3a|#5f6a72|build,float|Driftwood+Ginger beer,Driftwood+Pickled herring,Driftwood+Grog,Driftwood+Aquavit|Goes downhill on its own. Uphill it wants company.|one brown wooden barrel with dark iron hoops
Motorboat|s_boat|#f4f4ef|#d9462f|loud,travel,float|Dinghy+Boat engine,Raft+Boat engine,Sailing boat+Boat engine,Jetty+Boat engine,Oars+Boat engine|He has it so he can enjoy the silence out there.|a small white motorboat with a red stripe, nose up, foam behind
Otter|s_fur|#8a6242|#cdb08c|pet,float|Ocean+Ship's cat,Seal+Ship's cat,Fjord+Ship's cat|They hold hands when they sleep, so nobody drifts off.|a brown otter floating on its back with a mussel on its belly
Fishwife|s_folk|#d98a6a|#3f7f8f|loud,trouble|Jetty+Cod,Jetty+Shoal,Fisherman+Sweetheart,Herring+Foghorn,Cod+Foghorn|Can be heard in two parishes. The fish is fresh, love.|a stout woman with a headscarf and apron holding up a big fish and shouting
Iceberg|s_ground|#cfe6f2|#3f7fa8|scary,trouble,float|Ocean+Icicle,Ice floe+Ice floe,Cliff+Icicle,The deep+Ice floe,Ocean+Ice floe,The deep+Icicle,Skerry+Blizzard|What you can see is only the polite part.|a white iceberg with a small tip above the water and a huge blue lump below
Lifebuoy|s_gear|#f0672f|#f7f4ea|float,heal|Swimmer+Buoy,Twine+Buoy,Buoy+Rescue,Barrel+Rescue|A hole somebody was kind enough to throw.|one orange and white ring lifebuoy with a rope around it
Rescue|s_yarn|#f0672f|#ffd87a|heal,loud|Castaway+Lifeboat,Castaway+Ferry,Castaway+Trawler,Tall ship+Castaway,Castaway+Motorboat,Lifebuoy+Castaway,Captain+Castaway,Castaway+A reply,Castaway+Message in a bottle,Message in a bottle+Lifeboat,Swimmer+Lifeboat,Swimmer+Twine,Wreck+Lifeboat,Gale+Lifeboat,Rogue wave+Lifeboat,Storm warning+Lifeboat,Castaway+Sailing boat,Castaway+Dinghy,Castaway+Wireless,Wireless+Wreck|Two years late, with coffee.|a hand in a yellow sleeve pulling another wet hand up over the edge of a boat
Fishing rod|s_gear|#a9743a|#5f8ba0|eat|Driftwood+Twine,Jetty+Twine,Twine+Bait|An excuse with a line on it.|a bent brown fishing rod with a line and a small red and white float
Old boot|s_drift|#5f4a35|#3f7f78|trouble|Seaweed+Fishing rod,Sandbank+Fishing rod,Seaweed+Bait,Fishing rod+Wreck|A left one. It bit straight away.|a wet brown leather boot hanging on a fish hook, dripping, with seaweed on it
Blizzard|s_weather|#dce7ee|#8fa5b5|scary,loud,trouble|Breeze+Icicle,Gale+Icicle,Hurricane+Icicle,Sideways rain+Icicle,Gale+North Pole,Sea mist+Icicle|You are standing beside your own front door.|a swirl of white snow and grey wind around a half buried signpost
Oilskins|s_gear|#f2c02e|#c08f1a|shelter,warm|Sideways rain+Fisherman,Sideways rain+Sail,Sideways rain+Sailor,Sideways rain+Captain,Spray+Fisherman,Spray+Sailor,Gale+Fisherman|Keeps the water out and the fisherman in.|an empty yellow raincoat and rain hat hanging on a peg
Buoy|s_gear|#e2432f|#f4efe2|float,loud|Anchor+Barrel,Twine+Barrel,Anchor+Lifebuoy,Barrel+Reef|Nods at everybody. Agrees with nothing.|a red and white striped cone buoy with a bell on top, tilting in the water
Diving helmet|s_gear|#c07a3a|#5f7f8a|shiny,scary|Sea glass+Diver,The deep+Diver,Seabed+Diver,Diver+Barrel|From in here everyone sounds kind.|a round copper diving helmet with a small round window and bolts
One that got away|s_yarn|#3f6f86|#a9c4cf|scary,trouble|Cod+Fish story,Fisherman+Fish story,Fishing rod+Fish story,Humpback+Fishing rod,Eel+Fish story,Fisherman+Eel,Humpback+Fish story|You should have seen it.|a snapped fishing line and a huge blue tail disappearing in the water
Sail|s_gear|#f5efdf|#c9b48a|travel,shelter|Beach towel+Twine,Beach towel+Fishing rod,Breeze+Hammock,Raft+Hammock|A bedsheet with a career.|one triangular cream sail full of wind on a short mast
Dinghy|s_boat|#3f8f6f|#f4efe2|float,travel|Raft+Oars,Driftwood+Oars,Jetty+Raft,Raft+Lifebuoy|The little boat that follows the big boat about.|a small round green rowing dinghy with a white rim
Calculating machine|s_gear|#6f7a80|#e9b93f|write,magic||It has been given everything your boats have ever called out. It did not say thank you.|a big brass and grey machine of cogwheels and pulleys with a crank at the side and a small window with a paper strip coming out
Bait|s_gear|#c97a55|#7a8f9a|trouble|Shrimp+Fishing rod,Mussel+Fishing rod,Shrimp+Fisherman,Mussel+Fisherman,Herring+Fishing rod|Looks like a free lunch. That is the whole trick.|a shiny fish hook with half a shrimp on it
Log line|s_gear|#c98a4a|#e9d9b0|write,travel|Knot+Sailing boat,Knot+Current,Knot+Captain,Knot+Logbook,Knot+Headwind|A line with a knot at every length. You count them as they run out, and then you know how late you are.|a wooden reel of thin rope with knots in it at even distances and a small flat wooden board at the end
Eider|s_fur|#f1f1ea|#2f3a40|pet,warm|Archipelago+Rubber duck,Fjord+Rubber duck,Seagull+Eiderdown,Archipelago+Seagull,Blizzard+Seagull|Says ooh to everything, as if you had told it a secret.|a plump black and white duck with a pale green neck floating on water
Walrus|s_fur|#a87f63|#f2ead8|loud,scary|Seal+Ice floe,Seal+Icicle,Seal+Iceberg,Seal+Foghorn|Looks like the uncle who owns the boat.|a big brown walrus with two long white tusks and a thick moustache
Fish story|s_yarn|#8fb4c9|#e0a57a|loud,trouble|Fisherman+Fisherman,Fisherman+Grog,Passenger+Fisherman,Fisherman+Sailor,Sailor+Sailor,Fisherman+Sea serpent,Fishing rod+Fisherman,Sailor+Sea serpent,Fisherman+Siren,Captain+Sea serpent,Fisherman+Cod,Fisherman+One that got away,Holiday+Fisherman|Grows about four inches every winter.|two hands held very far apart with a tiny silver fish between them
Concertina|s_gear|#b5402f|#e9d9b0|music,loud||Breathes in. Regrets it.|a six-sided red and brass concertina, half open
Hammock|s_gear|#e0c48a|#6f9a8a|sleep|Net+Sailor,Net+Palm,Twine+Palm|It was a net once. It still keeps what it catches.|a striped green and cream hammock hanging between two posts with a round bulge in it
Spyglass|s_gear|#b9812c|#4f3a28|travel,shiny|Sea glass+Captain,Sea glass+Sailor,Sea glass+Sea glass,Sea glass+Buccaneer|Makes trouble arrive sooner.|a brass and leather spyglass pulled out to full length
Customs officer|s_folk|#2f4a6f|#d9b03a|write,scary,trouble|Jetty+Smuggler,Smuggler+Ferry,Jetty+Doubloon,Jetty+Aquavit,Ferry+Aquavit|Anything to declare, he asks. He has only had gulls so far. They have never declared anything.|a stern man in a dark blue uniform and cap looking into a suitcase with a torch
Lighthouse keeper|s_folk|#e0ab80|#3a5f7a|light,pet|Fisherman+Storm lantern,Sailor+Storm lantern,Light on the rock+Sailor,Light on the rock+Fisherman|Has five lamps on this coast. He has never lit the sixth.|a thin old man in a dark blue jumper with a ring of keys and an oil can
Oars|s_gear|#c08a4a|#d9462f|travel,build|Driftwood+Dinghy,Driftwood+Rower,Dead calm+Dinghy,Dead calm+Sailing boat,Dinghy+Headwind|They only work as a couple.|two crossed wooden oars with red blades
Ship's cat|s_fur|#6f6a66|#f2ede2|pet,luck,sleep|Herring+Trawler,Herring+Tall ship|Employed for the rats. They have come to an arrangement.|a grey striped cat with a white chest asleep in a coil of rope
Word from land|s_yarn|#e9b93f|#7a5230|luck,loud||Everybody has heard that it has come. Nobody has heard what it said.|a small paper speech bubble cut out of newspaper with a yellow glow round it and no letters
Sailing boat|s_boat|#f5f2e8|#2f6fa0|float,travel,pretty|Raft+Sail,Sail+Dinghy,Driftwood+Sail,Holiday+Sail|You are on the wrong side of the boom. You will find out.|a small blue sailing boat with one white sail heeling over
Eiderdown|s_fur|#f3ead9|#8fb0c4|warm,sleep|Eider+Hammock,Beach towel+Eider,Eider+Blizzard|The duck was asked first. The duck said ooh.|a thick puffy cream quilt with one small feather sticking out
Narwhal|s_life|#8fa9b8|#f0e8d4|sharp,magic,travel|Dolphin+Icicle,Dolphin+Cutlass,Dolphin+Swordfish,Humpback+Swordfish,Swordfish+Ice floe|Nobody believes in it, so it stays up north and sulks.|a grey-blue spotted small whale with one long twisted cream tusk
Sailor|s_folk|#f0b48a|#24466f|loud,trouble,travel|Passenger+Sailing boat,Passenger+Sail,Swimmer+Sailing boat,Sailing boat+Fisherman,Sail+Rower,Passenger+Tall ship,Tall ship+Cabin boy,Sailing boat+Cabin boy,Captain+Cabin boy,Knot+Cabin boy,Cabin boy+Long voyage,Passenger+Tattoo,Cabin boy+Tattoo|Cannot walk straight on land. Blames the land.|a young sailor in a blue and white striped shirt and round white cap
Deck mop|s_gear|#d9d3c3|#8a6a3c|clean|Driftwood+Cabin boy,Foam+Cabin boy,Cabin boy+Seasickness,Driftwood+Jellyfish|Gets the sea off the boat with more sea.|a mop with a brown handle and grey stringy head in a tin bucket
Rower|s_folk|#f0b48a|#2f6f9f|travel|Oars+Dinghy,Passenger+Oars,Swimmer+Oars,Swimmer+Dinghy,Oars+Sailor,Octopus+Oars|Has never seen where he is going, only where he has been.|a sweating man with his back turned forward, pulling two oars in a narrow boat
Draugen|s_yarn|#3f5a4a|#e0b02e|scary,magic|Dinghy+Bad omen,Fisherman+Bad omen,Oilskins+Bad omen,Rower+Bad omen,Seaweed+Oilskins,Fisherman+Ghost ship,Sailor+Ghost ship,Captain+Ghost ship|Rows half a boat. If he waves, you do not wave back.|a dark figure in yellow oilskins with seaweed for a face, rowing half a boat
Headwind|s_weather|#9fb6c2|#e5edf0|trouble,loud|Breeze+Rower,Breeze+Oars,Gale+Rower,Gale+Oars|There on the way out. There on the way home too.|a puffing grey cloud face blowing straight at a tiny rowing boat
North Pole|s_ground|#f4f8fb|#d9462f|travel,scary|Iceberg+Iceberg,Ice floe+Polar explorer,Iceberg+Polar explorer,Blizzard+Polar explorer,Compass+Ice floe,Compass+Iceberg,Compass+Icicle,Compass+Polar explorer|From here every way is south. So is lunch.|a red and white striped pole with a gold ball on top standing in white snow
Rubber duck|s_drift|#ffd02e|#f08a2a|float,pet,clean|Eider+Cabin boy,Eider+Bucket and spade|There were thirty thousand in the container. This one kept going.|one bright yellow rubber duck with an orange beak
Sea serpent|s_life|#3f8f6a|#cfd98a|scary,magic|Eel+Bad omen,Ocean+Bad omen,Fish story+Bad omen,Octopus+Bad omen,Humpback+Bad omen|Three humps. The vicar has seen four, but it was a christening.|a green sea serpent with three humps above the water and a small surprised head
Cod liver oil|s_food|#e6b23a|#5f7f5a|heal,drink,trouble|Cod+Scurvy,Cod+Oil slick,Cod+Seasickness|You will thank your mother in forty years.|a brown medicine bottle with a yellow oil drop on a big spoon and a small fish beside it
Ferry|s_boat|#f4f4ef|#2f7f4f|travel,float|Fjord+Motorboat,Passenger+Motorboat,Archipelago+Motorboat,Jetty+Motorboat|It has been out and turned round twice, to practise. It leaves on Saturday.|a chunky white and green car ferry with an open bow
Harpoon|s_gear|#a98a5a|#8b98a5|sharp,scary|Twine+Cutlass,Driftwood+Cutlass,Fishing rod+Cutlass,Driftwood+Swordfish,Humpback+Fisherman,Twine+Swordfish|For when the fishing rod has gone very quiet.|a long wooden harpoon with a barbed iron tip and a coil of rope
Tall ship|s_boat|#7a4f2f|#f2ead4|float,travel,pretty|Sail+Sail,Sail+Sailing boat,Sailing boat+Captain,Sailing boat+Figurehead|Two hundred ropes. Each has a name and a man who is sick of it.|a big brown wooden ship with three masts full of cream sails
Polar explorer|s_folk|#6f5a48|#e6eef3|travel,scary|Captain+Ice floe,Captain+Iceberg,Passenger+Ice floe,Passenger+North Pole,Sailor+North Pole,Captain+Blizzard,Sailor+Blizzard,Sailor+Ice floe,North Pole+Long voyage,Passenger+Blizzard|Went to plant a flag. The flag is still in the hall.|a man in a big brown fur hood with icicles in his beard, holding ski poles
Captain|s_folk|#e6ab80|#1f2f4a|loud,scary,travel|Sailing boat+Sailor,Tall ship+Sailor,Sailor+Ferry,Sailor+Compass,Sailor+Medal,Sailor+Logbook,Sailor+Sea chart,Sailor+Spyglass|Goes down with the ship. Until then he goes down for a nap.|an old captain with a white beard, a dark blue cap and gold buttons
Whale song|s_yarn|#2f5f8f|#a9d0e0|music,sleep,magic|Humpback+Concertina,Humpback+Shanty,Humpback+Longing,Humpback+Siren,Humpback+Foghorn,Sonar+Humpback|He asks. Four hundred miles away, somebody answers.|a blue whale with its mouth slightly open and three soft round sound rings drifting away
Lifeboat|s_boat|#f0672f|#f7f4ea|heal,float,shelter|Dinghy+Lifebuoy,Lifebuoy+Motorboat,Motorboat+Rescue,Dinghy+Rescue|Goes out when everybody else is coming in.|a covered orange lifeboat with a white stripe and a rope along the side
Cabin boy|s_folk|#f0bd96|#6f8fa8|loud,pet,clean|Passenger+Deck mop,Sailor+Deck mop,Captain+Deck mop,Tall ship+Deck mop|Thought it would be more about parrots.|a small boy in a far too big striped shirt, bare feet, saluting
Ghost ship|s_boat|#9fc0b5|#4a5f6a|scary,magic,travel|Tall ship+Bad omen,Sailing boat+Bad omen,Wreck+Bad omen,Sea mist+Bad omen,Sea mist+Wreck,Sea mist+Tall ship,Tall ship+Draugen,Trawler+Bad omen,Ferry+Bad omen,Sailing boat+Draugen|The kettle was still warm. The table was laid for one more.|a pale green see-through sailing ship with torn sails on a patch of mist
Icebreaker|s_boat|#c9362c|#f4f4ef|loud,travel,float|Motorboat+Ice floe,Motorboat+Iceberg,Boat engine+Ice floe,Boat engine+Iceberg,Ferry+Ice floe,Tugboat+Ice floe,Tall ship+North Pole,Motorboat+North Pole,Trawler+Ice floe|Has never in its life gone round anything.|a heavy red ship with a white top pushing through cracked ice
Tugboat|s_boat|#c9402c|#2f3f4f|travel,build,float|Twine+Motorboat,Knot+Motorboat,Tall ship+Motorboat|Moves things forty times its size. Once a whole shop.|a small sturdy red tugboat with a black funnel and tyres along the side
Buccaneer|s_folk|#c9362c|#2b2f38|scary,trouble,loud|Sailor+Doubloon,Tall ship+Doubloon,Captain+Parrot,Sailor+Parrot,Tall ship+Parrot,Sailor+Cutlass,Cutlass+Wooden leg,Wooden leg+Parrot,Captain+Treasure map,Sailor+Treasure map,Captain+Doubloon|A sailor who read his contract.|a grinning man with a red headscarf, gold earring and a striped sash
Shanty|s_yarn|#c9832f|#24466f|music,loud|Sailor+Concertina,Tall ship+Concertina,Grog+Concertina,Fisherman+Concertina,Captain+Concertina,Buccaneer+Concertina,Jetty+Concertina,Concertina+Longing,Parrot+Concertina|Forty verses. You may sing the clean one.|three small sailors with open mouths pulling on the same rope in a row
Return ticket|s_drift|#e9d9b0|#c9472f|travel,write||Valid on Sunday. It has been taken out and looked at a good deal lately.|a small stiff cream coloured ticket with one corner clipped and a red stripe
Ship's biscuit|s_food|#cfa866|#94733c|eat,build,trouble|Pebble+Ship's cook,Grit+Ship's cook,Packed lunch+Tall ship,Packed lunch+Sailor,Packed lunch+Long voyage,Packed lunch+Ship's cook|Knock it on the table first, so they can move out.|one round hard yellow-brown biscuit with holes and a bite mark that failed
Ship's cook|s_folk|#e8b48c|#f4f4ef|eat,scary|Beach fire+Sailor,Fish soup+Sailor|There are two dishes. The other one is also soup.|a fat cook with a white hat, a wooden spoon and a tattoo on his arm
Logbook|s_gear|#2f4a5f|#e9dcbb|write,sleep|Postcard+Captain,Captain+Long voyage,Captain+Fish story,Postcard+Long voyage,Captain+Message in a bottle|Day forty-one. Water.|a thick dark blue book with a brass anchor on the cover and a wet corner
Polar bear|s_fur|#f7f6ee|#c9d6de|scary,warm|Seal+North Pole,Seal+Blizzard,Walrus+North Pole|Puts a paw over its nose, and then it is all snow.|a large white polar bear holding one paw in front of its black nose
Compass|s_gear|#c9962f|#f3ead2|travel,shiny|Sea mist+Sailor,Sea mist+Captain,Sea mist+Sea chart,Captain+North Pole,Sea chart+North Pole|Only ever talks about one place.|a round brass compass with a red and white needle, lid open
Wooden leg|s_yarn|#b07a42|#6f4a28|build,trouble|Driftwood+Buccaneer,Humpback+Captain,Captain+Harpoon,Buccaneer+Harpoon,Captain+Swordfish|He tells it differently every time. The leg says nothing.|one turned wooden peg leg with a leather cup on top
Jig|s_yarn|#e0a03a|#2f6f8f|music,loud|Wooden leg+Concertina,Passenger+Concertina,Holiday+Concertina,Sailor+Shanty,Grog+Shanty,Wooden leg+Shanty,Beach+Concertina,Midnight sun+Concertina|Arms folded, legs gone mad.|a sailor dancing with folded arms and one leg kicked high, sweat drops flying
Longing|s_yarn|#6f8fb5|#f0c08a|music,trouble||Fills the whole trunk. You do not remember packing it.|a small lit window with a curtain and an empty chair turned towards the sea
Sea chart|s_gear|#efe3bd|#5f9fb5|write,travel|Ocean+Captain,Archipelago+Captain,Reef+Captain,Sandbank+Captain,Skerry+Captain,Captain+Compass,Lead line+Captain,Lead line+Fjord,Pilot+Archipelago|All the places where somebody else found the bottom.|a rolled out cream chart with blue coastlines, a pair of brass dividers on it
St Elmo's fire|s_yarn|#6fb8ff|#4a3a7a|light,scary,magic|Storm lantern+Bad omen,Beach fire+Bad omen|Blue fire in the mast that burns nothing. Nobody climbs up to check.|the top of a dark wooden ship's mast with small cold blue flames at the tips
Fiddler crab|s_life|#e39a2f|#3f6f8f|pet,sharp|Hermit crab+Concertina,Hermit crab+Shanty,Hermit crab+Jig|One big claw, one small one, and he knows three tunes.|an orange crab with one giant claw held like a violin under its chin
Signal flag|s_gear|#ffd23c|#1f4fa8|write,pretty|Beach towel+Mast,Beach towel+Oars,Swimming trunks+Mast,Beach towel+Sailor|It says that you are on fire and have dangerous cargo. He only wanted to wave.|a square flag in yellow and blue halves flying from a short stick
Medal|s_yarn|#ffc930|#2f6fa0|shiny,luck|Captain+Rescue,Sailor+Rescue,Rescue+Rower,Rescue+Fisherman,Rescue+Lifeboat|For courage. He says he slipped.|a star-shaped gold medal on a blue and white ribbon
Tattoo|s_yarn|#2f5f8f|#e6ab80|pretty,write,luck|Anchor+Sailor,Octopus+Sailor,Sailor+Sweetheart,Sailor+Grog,Anchor+Captain,Buccaneer+Sweetheart,Anchor+Buccaneer|Says Mother. Spelled wrong. She cried anyway.|a thick bare upper arm with a blue anchor and a red heart drawn on it
Cutlass|s_gear|#cfd8de|#c9962f|sharp,shiny,scary|Sailor+Buccaneer,Captain+Buccaneer,Buccaneer+Customs officer,Buccaneer+Swordfish|For opening letters. And the man who brought them.|a short wide curved sword with a brass hand guard
Siren|s_yarn|#3f9f9a|#e0b06a|music,scary,magic,pretty|Reef+Shanty,Skerry+Shanty,Skerry+Sweetheart,Reef+Sweetheart,Skerry+Figurehead|Knows your name. Sings it with the stress in the right place.|a woman with long dark green hair sitting on a rock, singing, with bird wings and a golden comb
Grog|s_food|#a9622a|#d9c08a|drink,warm,sleep,booze|Sailor+Barrel,Barrel+Buccaneer,Captain+Barrel,Fisherman+Barrel,Tall ship+Barrel,Sailor+Lime,Sailor+Aquavit,Lime+Aquavit|Watered down, so that they could still stand. They sat.|a dented tin mug with steaming brown drink and a slice of lime
Swordfish|s_life|#3f6f9f|#c9dbe6|sharp,scary,eat|Herring+Cutlass,Cod+Cutlass,Shoal+Cutlass,Salmon+Cutlass,Flounder+Cutlass|Everybody ducks when it turns round.|a blue fish with a very long pointed sword for a nose
Sweetheart|s_folk|#c9462f|#f2c9a0|pretty,warm,write,pet|Sailor+Longing,Captain+Longing,Postcard+Longing,Sunset+Longing,A reply+Longing,Buccaneer+Longing,Lighthouse keeper+Longing|One in every harbour. They have met.|a woman in a red dress and wind-blown brown hair waving a white handkerchief
Lime|s_food|#8fc53a|#d7eaa0|heal,eat|Ship's cook+Scurvy,Grog+Scurvy,Scurvy+Rescue,Desert island+Scurvy,Umbrella drink+Scurvy|Saved more sailors than the navy did.|one bright green lime with a cut half showing its segments
Scurvy|s_yarn|#b9a24a|#7a5a3a|scary,trouble|Sailor+Ship's biscuit,Ship's biscuit+Buccaneer,Dead calm+Sailor,Dead calm+Tall ship,Sailor+Long voyage,Ship's biscuit+Long voyage|He is smiling. Count the teeth.|a yellowish smiling mouth with only three teeth left and one tooth falling
Aquavit|s_food|#e9c25a|#9a6a3a|drink,warm,booze|Barrel+Long voyage,Pickled herring+Grog,Lutefisk+Grog|Has been to Australia and back. You can taste that it did not like it.|a clear bottle of golden spirit with a sprig of dill and one tiny stemmed glass
Long voyage|s_yarn|#3f7fa0|#e9d9b0|travel,trouble|Ocean+Tall ship,Ocean+Sailing boat,Tall ship+Compass,Tall ship+Sea chart,Sailing boat+Sea chart,Sailing boat+Compass,Captain+Sea chart,Headwind+Sailing boat,Headwind+Tall ship,Ocean+Longing,Sailing boat+Longing,Ocean+Farewell,Ocean+Emigrant,Captain+Logbook,Sea chart+Compass,Tall ship+Farewell,Sailing boat+Farewell,Log line+Tall ship|He knew all the jokes on board by Thursday.|a wooden globe with a small ship on it and a dotted line going all the way round
Homecoming|s_yarn|#f0b04a|#7a4f35|warm,shelter,loud|Rescue+Longing,Long voyage+Longing,Rescue+Sweetheart,A reply+Sweetheart,Longing+Emigrant,Compass+Longing,Castaway+Sweetheart,Medal+Sweetheart|The dog knew him. The dog was the only one.|an open house door with warm yellow light and a sea bag on the step, a brown dog jumping
Figurehead|s_drift|#c98a5a|#2f7f9f|pretty,luck|Driftwood+Sweetheart,Tall ship+Sweetheart,Driftwood+Siren|First to arrive and last to be told why.|a carved wooden lady with a blue dress and yellow hair from the bow of a ship
Emigrant|s_folk|#7a6a55|#b9c4c9|travel|Passenger+Longing,Ferry+Longing,Fisherman+Longing,Tall ship+Longing,Passenger+Long voyage,Fjord+Longing|One trunk, one cheese and six words of English, all of them about the cheese.|a man in a brown coat and cap sitting on a wooden trunk with a small bundle
Farewell|s_yarn|#f4f1e6|#6f8fa8|pretty,trouble|Jetty+Emigrant,Sweetheart+Emigrant,Tall ship+Emigrant,Ferry+Emigrant,Ferry+Sweetheart,Jetty+Sweetheart,Long voyage+Sweetheart,Sailing boat+Sweetheart|You wave until you cannot see them, and then a little more.|a white handkerchief waving from a hand over the end of a wooden jetty
Mutiny|s_yarn|#c9362c|#3a3f48|loud,trouble,scary|Sailor+Captain,Captain+Scurvy,Dead calm+Captain,Captain+Captain,Fish soup+Captain,Lutefisk+Captain,Lutefisk+Sailor,Captain+Cutlass,Captain+Ship's cook|It started with the soup.|a captain's blue hat being lifted off by three raised fists, one holding a spoon
Equator|s_yarn|#f0a02e|#2f8fa8|warm,travel|Sunshine+Long voyage,Palm+Long voyage,Sunshine+Sea chart|We looked over both sides. No line.|a small globe wearing a thick golden belt round the middle with a buckle
Edge of the world|s_yarn|#2f5f7f|#cfe6ee|scary,travel,magic|Sea serpent+Long voyage,Sea chart+Sea serpent,Bad omen+Long voyage|The sea runs over here. Somebody must be filling it up.|a flat disc of blue ocean with water pouring off the rim and a tiny ship turning round
The horizon|s_yarn|#ffd9a0|#2f6fa0|magic,travel,pretty|Edge of the world+Longing,Edge of the world+Emigrant|You have it. It is a little further off now.|a thin glowing golden line between blue sea and pale sky, held in two cupped hands
The innocent shark|lost|#8b99a3|#dfe6ea|pet,trouble||It was a deckchair. The shark would like that in writing.|a small grey toy shark standing on its tail, fins folded, looking deeply hurt
The best chip|lost|#f2c14b|#c98a2a|eat||A little sandy, with one bite gone. He would still take it.|one fat golden chip on a small wooden fork, a little bite out of the top
Day twelve|lost|#efe6cf|#3f7f6f|write,scary||It was not water.|a loose yellowed logbook page with a big round bite out of the side and three green sucker marks
The plug|lost|#2f343a|#9aa5ad|trouble||The chain goes on and on. You have decided not to pull it.|a big black rubber bath plug with a heavy rusty anchor chain
The actual length|lost|#9fb6c4|#c98a4a|trouble||Four inches, with the tail.|a very small silver fish lying at one end of a very long plain wooden ruler
The last long summer|lost|#e0503c|#ecca84|warm,sleep,pretty||Still warm. It smells of sun cream and wet wool.|one small red child's sandal full of yellow sand, with a daisy stuck in it
The line|lost|#d9402f|#3f8fc0|travel||Thinner than on the map. That is how they missed it.|a thin red thread wound round a small blue globe, the loose end hanging down
The crew|lost|#bcdce8|#5d8fb0|loud,scary||Five of them. They only went up to have a look.|five small pale blue see-through sailors in a row, each holding a soup spoon
The eighth sea|lost|#2f7fa8|#f7f9fb|travel,clean||Quite small. It has its own tide.|a small blue sea with one white wave and one tiny island, inside an enamel washing-up bowl
A heart|lost|#d9302f|#8f1f1f|warm,heal,pretty||The jellyfish says it has managed without.|a round red tin heart with a brass wind-up key in its side
The pillowcase|lost|#f7f9fb|#3f7fc0|sleep,clean||Gets a card now and then. It is mostly wind, she says.|a white pillowcase with blue stripes, hanging from a clothes line by two wooden pegs
Good advice|lost|#ffd23c|#f29a1f|heal||Given by everybody. Never opened.|a fat yellow tube of sun cream, quite full, with a small orange sun on it
The other 29 999|lost|#ffd02e|#f2922a|pet,clean,loud||They all want to know how he is.|a high heap of small yellow rubber ducks, all looking the same way
Verse twenty-three|lost|#f3e6c0|#d9402f|music,loud||It says it is about a lobster.|a rolled up sheet of yellowed paper with a red lobster claw sticking out of the end
The fortieth herring|lost|#a9bfcc|#3f6f8f|eat,luck||It saw its chance, and it has kept its head down since.|a silver herring standing on its tail, with a small red bundle on a stick over its shoulder
The last match|lost|#d9302f|#e3c08a|light,warm||Quite dry. Somebody kept it in his cap.|one big wooden match with a round red head, standing upright, not lit
The X|lost|#d9302f|#ecca84|trouble,luck||It marks the spot. For now the spot is your shelf.|two rough planks nailed together in a slanting cross, painted bright red, sand on them
His dignity|lost|#f7f9fb|#23272e|pretty||Wet through. It still stands up by itself.|a stiff white shirt collar with a black bow tie, dripping, standing upright on its own
What she said|lost|#f7f9fb|#d98a3a|loud||Three times. The third time, somebody on the big ship said yes.|a white speech bubble with a small steaming plate of dinner in it, water dripping from its edge
The key to room six|lost|#d9a441|#8a6a2a|shelter,shiny||It has a brass ball on it, so that nobody walks off with it.|an old iron key chained to a shiny brass ball as big as an apple
A pinch of nutmeg|lost|#8a5a34|#c3ced8|eat||You grate it over at the end. His mother never mentioned it.|a round brown nutmeg leaning on a tiny silver grater
A reason to stay in|lost|#c9472f|#4f7f5a|warm,sleep,shelter||Perfectly good. She has walked past it every morning for sixty years.|a pair of worn red checked slippers in front of a small black glowing stove
His bearings|lost|#b9c4cc|#d9302f|travel,shiny||A little to the right of where he thought.|a thick shiny ring of steel balls, a ball bearing, with a red compass needle in the middle
A good omen|lost|#f7f9fb|#ffd23c|luck,magic||It has never had a visitor before.|one very long white feather standing upright, with a small golden sun shining on its tip
The name of a whale|lost|#2f6fa8|#d9a441|write,shiny||She has known it all along.|an enormous blue dog collar with a brass tag in the shape of a whale
The H in Mother|lost|#2f5fa0|#d9402f|write,pretty||She noticed at once. She said it was lovely.|a blue and red tattoo heart with a ribbon across it, and a hole in the middle of the ribbon
Thursday|lost|#d9a441|#f7f9fb|luck||There is no year on it.|a brass speaking trumpet with one small white calendar leaf fluttering out of the wide end
Lesson two|lost|#f2822a|#f7f9fb|float,heal||The teacher waited until it got dark.|one orange blown-up swimming armband with a silver whistle hanging from it
A postscript|lost|#efe6cf|#8a5a34|write||It says: you may sit down while you wait.|a torn strip of yellowed paper with a small drawing of a wooden chair on it
The sixth minute|lost|#d9a441|#f7f9fb|shiny,sleep||It looked just like the other five.|an old brass pocket watch, open, half covered in a crust of white salt crystals
The other end|lost|#e3cfa0|#1e4aa8|build||There is not a mark on it. Nobody has held it.|the loose end of a thick pale rope, quite clean, bound with blue thread, rising up like a snake
A tear|lost|#bfe0f2|#5d9fd0|shiny,pretty||Held back for a very long time, for reasons of health.|one big clear blue drop inside a small glass bottle with a cork in it
`,

  // Who lives here
  PEOPLE: [
    { id: 'borghild', name: 'Borghild', job: 'guts fish, forty a minute', love: 'sharp', hate: 'pretty', look: 'a broad strong woman of fifty with a red face, a blue and white checked headscarf, a yellow oilskin apron with a few fish scales on it, very clean hands folded' },
    { id: 'aslak', name: 'Aslak', job: 'used to keep the light', love: 'light', hate: 'loud', look: 'a quiet man of seventy with a neat white chin beard and no moustache, a dark blue cap with a small brass lighthouse on it, a thick grey roll-neck jumper, pale eyes that look far away' },
    { id: 'petra', name: 'Petra', job: 'ten, training to be a pirate', love: 'trouble', hate: 'clean', look: 'a girl of ten with tangled blond hair, a black eye patch pushed up on her forehead, a red striped jersey, a plaster on her chin and a huge grin' },
    { id: 'konrad', name: 'Konrad', job: 'passenger, in his second week', love: 'warm', hate: 'scary', look: 'a sunburnt man of fifty with a pink nose and white marks from sunglasses, a straw hat, a light blue short-sleeved shirt with small white sailing boats, a cabin key on a string round his neck' },
    { id: 'sigge', name: 'Sigge', job: 'diver, what did you say', love: 'shiny', hate: 'float', look: 'a thickset man with a brown weathered face and grey stubble, a heavy brass diving collar with rivets round his neck, one hand behind his ear, a drop of water on his nose' },
    { id: 'dagny', name: 'Dagny', job: 'runs the guest house', love: 'sleep', hate: 'pet', look: 'a strict woman of sixty with a tight grey bun, a white blouse with a brooch shaped like an anchor, a bunch of room keys, lips pressed together' },
    { id: 'isak', name: 'Isak', job: 'cook on the ferry', love: 'eat', hate: 'magic', look: 'a huge man with dark brown skin, a white cook hat that has collapsed to one side, a green neckerchief, a ladle over his shoulder, and a content smile' },
    { id: 'edel', name: 'Edel', job: 'swims every morning, all year', love: 'heal', hate: 'warm', look: 'a wiry woman of eighty with a bright orange bathing cap with rubber flowers, blue lips, a white towel round her shoulders with a little ice on it, glowing eyes' },
    { id: 'bull', name: 'Skipper Bull', job: 'been round the world, by mistake', love: 'travel', hate: 'shelter', from: 8, look: 'an old sea captain with an enormous bushy brown beard in two halves, a white captain cap a size too small, a green parrot feather stuck in it, a red nose, a navy coat with one brass button missing' },
    { id: 'tordis', name: 'Tordis', job: 'reads omens', love: 'luck', hate: 'trouble', from: 12, look: 'an old woman with long loose white hair blowing to one side, a dark green shawl, a necklace of shells and small bones, one grey eye and one brown' },
    { id: 'ulrik', name: 'Ulrik', job: 'marine biologist, knows them by name', love: 'pet', hate: 'eat', from: 17, look: 'a thin young man with a sandy beard and very big round glasses, an orange waterproof jacket, a small red crab sitting on his shoulder' },
    { id: 'baltasar', name: 'Baltasar', job: 'tattooist, cannot spell', love: 'pretty', hate: 'write', from: 23, look: 'a big bald man with a black handlebar moustache, a white vest, both shoulders covered in blue tattoos of anchors, hearts and swallows, a gold ring in one ear' },
    { id: 'maren', name: 'Maren', job: 'waits for a ship', love: 'music', hate: 'travel', from: 30, look: 'a woman of thirty with a long dark braid over one shoulder, a deep red woollen coat, a letter tucked into the collar, looking out to the side with a small calm smile' },
    { id: 'odd', name: 'Odd', job: 'builds boats, cannot swim', love: 'build', hate: 'drink', from: 38, look: 'a man of forty five with brown skin, wood shavings in his black hair, an orange life jacket over a blue work shirt, a carpenter pencil in his mouth' },
    { id: 'salt', name: 'Salt', job: 'the white shop', love: 'shelter', hate: 'drink', from: 1000000000, look: 'exactly the figure with the square ice-clear head from the attached figure sheet: a cube of pale blue white salt crystal for a head, big pale blue eyes, a perfectly buttoned pale grey apron, very upright, polite and a little sad' },
    { id: 'draug', name: 'Somebody wet', job: 'leaves a puddle', love: 'warm', hate: 'luck', from: 1000000000, look: 'a drowned fisherman: a dark dripping oilskin coat and sou-wester hat, seaweed hanging from the brim like hair, a grey green face half in shadow with two small dull glowing eyes, a barnacle on his cheek, polite' }
  ],
  STORIES: {
    borghild: {
      steps: [
        ['I have been given a week off. My hands have not understood it. They need fish, and a lot of them.', ['Herring', 'Cod', 'Shoal', 'Salmon', 'Flounder', 'Flying fish']],
        ['The fish were done by noon. Now my hands have started on the sofa. They need something that is hard to open.', ['Oyster', 'Mussel', 'Coconut', 'Knot', 'Sea chest', 'Lobster']],
        ['They have gone quiet. In the evening they just lie in my lap. I think they would like somebody to hold.', ['Sweetheart', 'Otter', "Ship's cat", 'Seal', 'Eider', 'Puffin']]
      ],
      end: 'She is back at work, and down to twenty a minute. The other hand is taken.'
    },
    aslak: {
      steps: [
        ['I kept the light for thirty years. I still get up at two every night, and there is nothing there to light.', ['Driftwood', 'Beach fire', 'Storm lantern', 'Lamp oil']],
        ['It can be seen a long way out. There are two boats in my garden and a third is coming. How do I warn it?', ['Foghorn', 'Buoy', 'Storm warning', 'Fishwife']],
        ['The boats stay away now, so I count the lamps. There is still one too many. I want to see it closer, from here.', ['Spyglass']]
      ],
      end: 'He looked until it got light. He says it was a gull. It had an apron on.'
    },
    petra: {
      steps: [
        ['I am going to be a pirate. I have practised the walk. Now I need a bird for my shoulder.', ['Seagull', 'Puffin', 'Cormorant', 'Albatross', 'Eider', 'Parrot']],
        ['The bird bit the headmaster. We are wanted now, both of us. We need somewhere to hide.', ['Sea cave', 'Desert island', 'Wreck', 'Barrel', 'Lifeboat']],
        ["We are nine now. We buried Mum's silver, like you are supposed to. She has the vicar to dinner on Sunday. Where is it?", ['Treasure map', 'Bucket and spade']]
      ],
      end: 'They dug for two days. Mum got her forks back, and a crown that she has decided not to mention.'
    },
    konrad: {
      steps: [
        ['I have paid for two weeks of summer. It has rained for eleven days. I would like to see some of it.', ['Sunshine', 'Fine weather', 'Midnight sun']],
        ['The sun came out. I fell asleep at ten and woke up at four. One side is done. I need shade before I turn over.', ['Parasol', 'Palm', 'Sail', 'Beach towel']],
        ['I have counted on my fingers. It is more than two weeks. They still make up my cabin. What do people wear when they are staying?', ['Oilskins', 'Old boot']]
      ],
      end: 'He has handed in his cabin key. He has kept the ticket.'
    },
    sigge: {
      steps: [
        ['My wife wants something pretty from the bottom of the sea. She did say what. I nodded.', ['Pearl', 'Seashell', 'Starfish', 'Coral', 'Sea anemone', 'Sea glass']],
        ['I think it was the wrong one. Her mouth has been moving all week. Give her something loud enough for me.', ['Foghorn', 'Concertina', 'Fishwife', 'Parrot', 'Buoy', 'Boat engine']],
        ['I hear her now. It was about the bins. I want her to hear the big one too, the one that sings down there.', ['Whale song', 'Humpback']]
      ],
      end: 'They sit at the end of the jetty every evening and listen to him. The bins have not been out since May.'
    },
    dagny: {
      steps: [
        ['Room four leaves wet footprints on my stairs, all night long. He has paid. I need something for the floor.', ['Deck mop', 'Beach towel']],
        ['He is no trouble. He is only cold. He has fourteen blankets on, and he asks for one with more duck in it.', ['Eiderdown', 'Eider']],
        ['He has left. The stairs are dry. I would like something in the window, so that he can find his way back.', ['Storm lantern', 'Light on the rock', 'Anglerfish', 'Midnight sun', "St Elmo's fire"]]
      ],
      end: 'Room four is not for rent in the winter. She wipes the stairs every morning, and she hums.'
    },
    isak: {
      steps: [
        ['My soup has been on since my grandmother. I just top it up. Today somebody asked for the salt.', ['Sea salt']],
        ['Something in the pot has taken the ladle. I would like it back, and I am not putting my hand in there.', ['Fishing rod', 'Net', 'Lobster pot', 'Harpoon', 'Bait', 'Diver']],
        ['We got an octopus out. He has done the seasoning for years. He wants Sundays off. Who can stand in for him?', ["Ship's cook", 'Cabin boy', 'Octopus']]
      ],
      end: 'The octopus has the white hat now, and a contract. It turns out that the stove has never worked.'
    },
    edel: {
      steps: [
        ['Every morning a wet head with whiskers swims along beside me. I would like to bring him a fish.', ['Herring', 'Cod', 'Shoal', 'Salmon', 'Flounder', 'Flying fish']],
        ['The seal is called Gunnar, he is eighty-three, and that is a moustache. He ate it raw. I owe him a hot meal.', ['Fish soup', 'Fish and chips', 'Lutefisk', 'Lobster']],
        ['He has proposed. I said he must swim with me for a whole winter first. He tends to sink. What do you have?', ['Lifebuoy', 'Lifeboat', 'Rescue', 'Rubber duck']]
      ],
      end: 'They were married in January, up to the neck. The vicar stood on the ice and kept it short.'
    },
    bull: {
      steps: [
        ['I went out for milk and potatoes, turned left and came home eleven years later. My wife wants it in writing.', ['Postcard', 'Logbook', 'Sea chart', 'Message in a bottle']],
        ['She has read it twice and she believes me. Now she asks where the milk is.', ['Coconut']],
        ['She says it was worth the wait. Now we are going back for more, both of us. We need something with a sail on.', ['Sailing boat', 'Tall ship', 'Sail']]
      ],
      end: 'They left in May and came home in June. Each of them thought that the other one had the milk.'
    },
    tordis: {
      steps: [
        ['I told everybody there would be a storm on Tuesday. It is Tuesday, and they are hanging out their washing.', ['Gale', 'Hurricane', 'Storm warning', 'Waterspout', 'Rogue wave', 'Blizzard']],
        ['Now they believe every word. I may have said that somebody strange will come up out of the sea on Friday.', ['Diver', 'Castaway', 'Skinny-dipper', 'Siren', 'Draugen']],
        ['I got carried away. The world ends on Sunday. They have sold their boats. I need something that looks like it.', ['Edge of the world', "St Elmo's fire", 'Sea serpent', 'Midnight sun', 'Ghost ship', 'Hurricane']]
      ],
      end: 'It ended at four. On Monday they all went back to work, and asked her for more notice next time.'
    },
    ulrik: {
      steps: [
        ['The big ship has one lobster left. It is Torleif. They will swap him for another dinner. Nothing that had a mother.', ['Seaweed', 'Coconut', 'Pineapple', 'Lime', "Ship's biscuit", 'Packed lunch']],
        ['Torleif lives in my bath now. He gets shy when I brush my teeth. He needs something he can back into.', ['Old boot', 'Barrel', 'Sea chest', 'Diving helmet', 'Sea cave', 'Wreck']],
        ['I owe Torleif an apology. She has had nine thousand children. I need something to write all the names in.', ['Logbook', 'Sea chart']]
      ],
      end: 'He has got to number four thousand. From three hundred on they are all called Torleif.'
    },
    baltasar: {
      steps: [
        ['A sailor wanted MOTHER on his arm. It says MOTOR. It needs a picture on top, the kind sailors have.', ['Anchor', 'Sailing boat', 'Tall ship', 'Sweetheart', 'Siren', 'Octopus']],
        ['His mother came to complain, and stayed. Now she wants a whale, all over her back. I need a bigger needle.', ['Harpoon', 'Swordfish', 'Narwhal', 'Cutlass', 'Sea urchin']],
        ['I put MARY ME across my chest for her. She says her name is Gerd. I will ask with something small and shiny.', ['Pearl', 'Amber', 'Sea glass', 'Doubloon', 'Medal']]
      ],
      end: 'She said yes. He has put it right, and now it says MARYED TO GRED. She looks at it a lot.'
    },
    maren: {
      steps: [
        ['I have stood on the jetty every evening for six years, looking out for one ship. I would like to sit down.', ['Deckchair', 'Warm rock', 'Barrel', 'Sea chest', 'Hammock']],
        ['People pat my arm. They think I miss him. I am there to see that he stays away. I want the wind against him.', ['Headwind', 'Gale', 'Hurricane', 'Storm warning']],
        ['The ship is never coming. I worked it out on Tuesday, and slept well. I am used to sitting there now. I would like some music.', ['Concertina', 'Shanty', 'Jig', 'Fiddler crab', 'Whale song', 'Siren']]
      ],
      end: 'Half the quay sits out there with her now. It is the only place where nobody asks if word has come.'
    },
    odd: {
      steps: [
        ['I have built two hundred boats and never been out in one. Somebody else has to try this one too.', ['Sailor', 'Fisherman', 'Rower', 'Captain', 'Cabin boy']],
        ['It floats. They say I should come along next time, so I have to learn to swim. I need something to hold on to.', ['Lifebuoy', 'Rubber duck', 'Buoy', 'Driftwood']],
        ['I put my head under and opened my eyes. I had no idea. I want to build a boat for down there.', ['Submarine', 'Diving helmet']]
      ],
      end: 'It sank on the first day. The whole quay clapped, and he waved through the window.'
    }
  },
  QUIP: {
    borghild: {
      Herring: 'Hello, you. One and a half seconds.',
      Shoal: 'Put it there. I will be done before the coffee is.',
      Pufferfish: 'I did one of those once. I still count my fingers.',
      Swordfish: 'It has brought its own knife. Good. Then it can help.',
      Cutlass: 'Good edge. The last owner was left-handed and nervous.',
      Pearl: 'I get two of those a year. They go out with the guts.',
      Siren: 'I only do the lower half.',
      Salmon: 'He swam all that way. I try to be quick about it.',
      Sweetheart: 'With these hands? Well. They are clean.'
    },
    aslak: {
      'Light on the rock': 'I had five lamps. I counted them twice every night, and got six.',
      'Lighthouse keeper': 'The new man. He polishes the glass from left to right.',
      Foghorn: 'Thirty years next to one of those. I still talk in the gaps.',
      'Midnight sun': 'Two months off, every summer. I never knew what to do with my arms.',
      Sunset: 'Time to go up the stairs, then. No. Not any more.',
      'Ghost ship': 'Every other Friday. I wrote it down each time. That is nine books, and nobody has sent for them.',
      Anglerfish: 'We are in the same trade. He wants them to come closer.',
      Fishwife: 'I moved to a rock to get away from that.',
      'Sea mist': 'I had two weeks of that once. In the end I laid a place for it.',
      'Boat engine': 'There used to be a silence just there.',
      'Lamp oil': 'Nobody has asked me for any. I have wondered who does get asked.'
    },
    petra: {
      Parrot: 'Can it say bad words? I can teach it. I know four.',
      Buccaneer: 'How did you get the job? Did you have to write to somebody?',
      Cutlass: 'It is fine. I have a plaster on already.',
      'Treasure map': 'Is that blood? It smells of gravy. I will say that it is blood.',
      'Rubber duck': 'He is the first mate. Do not squeeze him in front of the others.',
      'Wooden leg': 'Do I have to lose mine first?',
      'Beach towel': 'Pirates drip.',
      'Cod liver oil': 'I would rather walk the plank. I have a plank.',
      'Customs officer': 'I have nothing in my pockets. You do not need to look in my boots.',
      Scurvy: 'If they fall out you do not have to brush them. Is it expensive?'
    },
    konrad: {
      Sunburn: 'It turns brown. Give it time. It has never turned brown, but give it time.',
      'Fish and chips': 'I have had it every day since Saturday. The gull and I share now.',
      Passenger: 'What is he doing here? I thought I was the only one.',
      'Sideways rain': 'It was like this the first week. I read every book on board. Then the fire instructions.',
      Jellyfish: 'I will be on the jetty. Tell me when it has gone.',
      Postcard: 'I have written forty. They lie in the drawer in the right order, for when there is a post.',
      'Sea cave': 'I have looked at it as a cabin. It is drier than mine.',
      Puffin: 'Stand still. Stand still. Thank you. I have run out of orange.',
      Lutefisk: 'They said it was a speciality. Then they all stopped eating and watched me.',
      Deckchair: 'We know each other. Last time they had to send for Odd and a saw.'
    },
    sigge: {
      Foghorn: 'Did somebody say something?',
      Cod: 'Odd? He is down in the boatyard.',
      Buoy: 'A boy? No, we had two girls.',
      Shanty: 'Are they singing? I thought they were calling for help. I rowed out.',
      Doubloon: 'I know that one. I left it down there for a reason.',
      'Diving helmet': 'There it is. I have gone about in just the collar since Easter.',
      'Rubber duck': 'It will not go down. I have tried for an hour.',
      'Whale song': 'That one I hear.',
      "Davy Jones' locker": 'Third shelf on the left. My watch is in there.',
      'Old boot': 'I know where the right one is. An eel has it.',
      'Lead line': 'I have shaken hands with it.'
    },
    dagny: {
      Seal: 'Does it have a booking?',
      "Ship's cat": 'Not on the beds. Not under the beds.',
      Passenger: 'Breakfast is until nine. He came at four minutes past.',
      'Beach towel': 'That is one of mine. It says BATH on it, in red.',
      'Cabin boy': 'Hands out. Turn them over. Now the ears.',
      Fishwife: 'I put her in room two. They heard her in room nine.',
      Eiderdown: 'No crumbs. That is rule one. The other eleven are on the door.',
      Walrus: 'He snores. I can tell from here.',
      'Hermit crab': 'He brings his own room. He still pays for breakfast.',
      'Skinny-dipper': 'There is a dressing gown behind the door. He may keep it.',
      Concertina: 'I sat down on one in the dark, in room seven. The whole house got up.'
    },
    isak: {
      'Fish soup': 'Sit down. I will tell you what is wrong with it. Take your coat off first.',
      Seasickness: 'It is the waves. They always say it was the soup.',
      'Cod liver oil': 'My mother gave me that every morning. I forgave her last year.',
      Lutefisk: 'I have a cupboard for things like that. It is outside.',
      Siren: 'She can sing all she wants. Can she peel?',
      "Ship's cook": 'Ask him what is in it. Then watch his left eye.',
      "Ship's biscuit": 'I have one from my father. It holds the door.',
      'Sea serpent': 'I have looked in all my books. There is no recipe.',
      Pineapple: 'I put that on something once. The captain had it entered in the log.',
      Seagull: 'The only passenger who comes back for more.'
    },
    edel: {
      'Ice floe': 'Good. Somewhere to put the towel.',
      Icicle: 'I had one of those on my nose this morning.',
      Swimmer: 'To the knees does not count.',
      Eiderdown: 'Take it away. I knew a man who got used to one.',
      Walrus: 'We swim together on Thursdays. He never moves over.',
      'Cod liver oil': 'I have that on my porridge.',
      'Skinny-dipper': 'Is that Egil? I thought so. Good morning, Egil.',
      Scurvy: 'Give me that man for a week.',
      'Warm rock': 'I sat on one once. I was no use for the rest of the day.'
    },
    bull: {
      Compass: 'I had one. I took it for a clock. It was always twelve.',
      'Sea chart': 'That was Brazil? I said good morning to it for a week.',
      Parrot: 'He calls me Margit. I have never found out why.',
      Equator: 'I crossed it four times. The last time I was looking for my hat.',
      Iceberg: 'We have met. Neither of us gave way.',
      'Packed lunch': 'I had one with me. It was meant to last until two.',
      'Sea cave': 'I went into one to get out of the rain. When I came out it was Peru. They had their washing out. I waited.',
      Emigrant: 'I took one of those to America. We knocked for two days. Then he wanted to go home.',
      'Desert island': 'I was there for two years. Then I walked round it, and there was a hotel. I rang the bell. I think they are at lunch.',
      Anchor: 'I dropped ours in my first week. I had forgotten to tie it on.',
      'Edge of the world': 'Oh, that. Keep to the left.'
    },
    tordis: {
      Seagull: 'Did it come from the left? Was it hungry? These things matter.',
      'Bad omen': 'I know. I have had it in the kitchen since Tuesday.',
      Knot: 'There is a wind in that one. Do not undo it indoors.',
      "Ship's cat": 'She crossed my path, stopped, and went back. I had to look that one up.',
      'Fine weather': 'That is what it looked like the last time, too.',
      'Wooden leg': 'I touch it for luck. He is getting tired of it.',
      Ferry: 'I say nothing. I have said it to them in writing.',
      'Light on the rock': 'It says the same thing every night. I have stopped telling people what.',
      Albatross: 'Do not shoot it. My uncle did, and he had to wear it to church.',
      'Old boot': 'Off the table. Now. And turn round three times.'
    },
    ulrik: {
      Shoal: 'Anders, Anita, Arne, Astrid. Give me a moment.',
      'Fish soup': 'I knew all of them.',
      'Lobster pot': 'I row out at night and let them go. You did not hear that from me.',
      'Hermit crab': 'There is room on the other shoulder.',
      Jellyfish: 'Nobody ever asks how she is.',
      'Sea urchin': 'That is Solfrid. You just have to know where to hold her.',
      Stockfish: 'Oh no. That is Sven.',
      Anglerfish: 'She is married. He is the small thing hanging under her stomach.',
      'Sea turtle': 'She had her birthday on Monday. I was the only one there.',
      Eel: 'I have asked him where he goes in the spring. He changes the subject.'
    },
    baltasar: {
      Anchor: 'I did one of those in my sleep once. It is still my best.',
      Sweetheart: 'I put her name on him last week. I hope that was her name.',
      Tattoo: 'That is one of mine. What does it say?',
      Postcard: 'Lovely on one side. What happened to the back?',
      Logbook: 'Four hundred pages and not one picture. That poor man.',
      'Message in a bottle': 'It says HLEP. I would have written it the same way.',
      'Sea urchin': 'All those needles. I could be done by lunch.',
      Figurehead: 'Good shoulders. There is room for a swallow on that one.',
      Octopus: 'Eight arms, and nothing on any of them.',
      Siren: 'I have done her nineteen times. I always gave her a kinder nose.'
    },
    maren: {
      'Tall ship': 'Three masts. His had two. Good.',
      'Message in a bottle': 'It is not from him. He would have written more about himself.',
      Shanty: 'He used to sing the second voice. There was no second voice.',
      Siren: 'If he met her, I would like to send her some flowers.',
      Homecoming: 'No, thank you. Not today.',
      Sweetheart: 'Another one? Come and sit down, dear. There are four of us.',
      Longing: 'People keep giving me that.',
      Farewell: 'That was a lovely day.',
      'Fish soup': 'Thank you. I have five pots of it at home. People are kind.',
      'Light on the rock': 'It blinks when I come down. I nod. We have never got further than that.',
      Rescue: 'They offered to go out and look for him. I said there was no hurry.'
    },
    odd: {
      Raft: 'Who made this? I would like a word with him. On land.',
      Driftwood: 'That was a boat. I would know my own nails anywhere.',
      Wreck: 'I said oak. I said it twice. They wanted pine.',
      Tide: 'That is close enough.',
      'Tide pool': 'Does it have a deep end?',
      Lifebuoy: 'I have one at home. I have one in the bath as well.',
      Submarine: 'It goes down, and then it comes up again? Who told you that?',
      Ferry: 'I have never been on board. I have been under it, with a brush.',
      Swimmer: 'He is just lying there, on top of it. How?',
      Grog: 'No, thank you. I like to know where the floor is.'
    }
  },
  RARE: {
    p: 'draug',
    from: 25,
    every: 22,
    pays: 90,
    any: ['Sunshine', 'Warm rock', 'Fine weather', 'Sunburn', 'Driftwood', 'Beach fire', 'Beach towel', 'Eider', 'Eiderdown', 'Fish and chips', 'Fish soup', 'Lamp oil', 'Oilskins', 'Storm lantern', 'Aquavit', 'Grog', 'Polar bear', 'Equator', 'Sweetheart', 'Homecoming'],
    text: [
      'Good evening. Excuse the floor. Do you have something warm? I have been out for some time.',
      'I have left my boat outside. It is only half a boat, so it is not in the way. I would be glad of something warm.',
      'I will stay here by the door, if I may. I cannot seem to get warm.',
      'I saw your light from below. Is there anything here that is warm? I would not need it for long.',
      'What month is it? No, it makes no difference. Something warm, please.'
    ],
    yes: ['Oh. That is what it was like.', 'Thank you. I can feel it in one of my hands.', 'You are very kind. I will not shake hands.', 'I had forgotten that it tickles.', 'Please keep the change. It has been down there longer than I have.'],
    no: ['Thank you, that is very nice. It is just as cold as I am.', 'We have that at home. It floats past.', 'I am sorry to be difficult. Warm, I said. It is hard to say with water in it.', 'No, thank you. I would only make it wet.'],
    news: ['Was seen at the end of the jetty with both hands held out. There was steam.', 'Went back down the steps with it. In the morning the puddle was still warm.', 'Left one mitten to dry on the quay. That was in the spring. It is still dripping.', 'Paid with coins that nobody could read. Somebody had dried them, one by one.'],
    wait: 'He is trying to drip in only one place.'
  },
  FIRST: [
    'dagny',
    'light',
    'There is a boat out there. It has lain there since the Saturday. They need a light, to see their sandwiches by.'
  ],
  HELLO: 'Four things on the shelf, three of them damp. Tap two of them to mix.',
  FIRSTTIP: 'There is a boat lying forty strokes out. It was here before you.',
  road: 'Three days, straight out. Tie down whatever you are fond of.',
  CROSSING: 'The land gets thin, and then it stops. A gull flies alongside and looks in, to see if you are food. On the second night the window is black, apart from one light, a long way off. It blinks.',
  ARRIVE: 'Eleven houses, one jetty and a great many rocks. Everybody is standing on the quay with their hands in their pockets. They have been watching you come since yesterday. When you open the door they look past you, to see if there is anybody else.',
  BACK: [
    'Three men on the quay look up. One of them takes a hand out of his pocket. After a while he puts it back.',
    'The tide is out, so you have to wait for the last ten yards. Somebody hands you a cup of coffee across the mud.',
    'There is salt on the windows before the rope is off. The shelf is as you left it, apart from the crab.',
    'They have kept your place at the quay with a barrel and a dog. The dog takes some time to move.',
    'The light on the rock goes round, gets to your window and stops. Then it goes round again, a good deal faster.',
    'They are lying where you left them. One of them has moved over a little, to make room for a gull.'
  ],
  WON: 'It is on your shelf, and it is still a long way off. Skipper Bull has been in to look behind it.',

  // What they want, and what comes of it
  TAGNAME: { float: 'things that float', luck: 'things that bring luck' },
  WANTS: {
    clean: ['I fell in the barrel with the old bait. I want to be let indoors again.', 'I smell so much that they have asked me to wait in another boat.', 'The dead whale on the beach went off. I was standing closest.', 'I have had fish scales to the elbow since Easter. I want my arms back.', 'I lay down on the jetty for a minute. The gulls had been there first.'],
    travel: ['I said goodbye to everybody on Monday. By now I really have to leave.', 'The whole island knows what I did. Get me off it.', 'I went to wave off the ferry on the Saturday. I am still waving. I would like to get away.', 'I want to see this island from the outside for once.', 'My brother is rowing over on Sunday. I would like to be away.'],
    build: ['The sea took my jetty. I am building it again in the same place.', 'I am building a wall against the sea. The sea has heard about it.', 'I have built half a boat, and now I have run out of boat.', 'The boathouse leans. I stand in it and lean the other way. Prop it up.', 'The stairs to my boathouse now begin at step four. I need to build.'],
    warm: ['It is July, and I am wearing everything I own.', 'The only warm thing on the boat was Leif. He has moved ashore.', 'The wind goes in at one sleeve and out at the other.', 'I let them talk me into a morning swim. I still cannot feel my ears.', 'My mittens have frozen to the rail. I had to leave without them.'],
    light: ['It gets dark at two. I have walked off the quay twice this week.', 'I rowed home in the dark last night. It was the wrong island.', 'The jetty is dark, and then it stops. I need a light.', 'Something has been knocking on my hull all night. I want to see it.', 'That light on the rock stops at your window. I want one for mine.', 'The sun went down in November. I would like some of it back.'],
    pretty: [
      'Four thousand people look at my house at breakfast, from the big ship. I want it to be pretty.',
      'My boat is called Karin. Else has found out. Something pretty, quickly.',
      'I look out at a grey sea, a grey rock and Leif. Something pretty.',
      'When word comes they will all row past here. Make it look worth stopping for.',
      'I have sat at the same window for thirty years. I would like to be something to look at as well.'
    ],
    loud: ['I shouted to the pilots that I was sinking, and they waved. Next time I want to be heard.', 'The foghorn is broken. I have been doing it by mouth since Friday.', 'I shouted in the fog and nobody came. He was no help. Something louder.', 'The gulls on my roof start screaming at three. I want to start at two.', 'My brother lives on the next island. He pretends he cannot hear me.'],
    scary: ['Children jump off my jetty all day. I want them to think twice.', 'Somebody empties my pots at night. I want him to meet something.', 'A man from the big ship asks if he can stay until word comes. Scare him, kindly.', 'My cousin sleeps like a log on the night watch. Give him a fright.', 'I said I saw something terrible out there. Now they want to see it.'],
    eat: ['The potatoes are ready. There is nothing next to them.', 'I ate the bait at noon. That was on Tuesday. I need some food.', 'There is one sausage left on the ferry. We take it out at Christmas and look at it.', 'I am so hungry that the gulls are keeping their distance.', 'Six men have come in from the sea, and they are looking at my stove.'],
    heal: ['The doctor comes by boat on Thursdays. This happened on a Friday.', 'I have a cough. Last night the big ship answered it.', 'The anchor came up. My back is still down there.', 'I swallowed a good part of the fjord. It does not agree with me.', 'I felt in the pot to see if there was a lobster. There was.'],
    trouble: ['Somebody has taken my place at the quay. He says he is only waiting. So am I.', 'The next island says that theirs is the best place to wait. I want it spoiled.', 'Nothing has gone wrong out here since May. I cannot take the waiting.', 'Every evening they practise the reception on the jetty, for when word comes. I want it to go wrong.', 'My cousin has bought a boat with a bar in it. I wish him some trouble.'],
    sleep: ['I am ashore, and the bed lies quite still. I cannot sleep like that.', 'The man in the bunk above rows in his sleep. I get none.', 'The sun is up at midnight, and so are the gulls. I need to sleep.', 'I lie there and count the waves. There is always one more.', 'I had the night watch. After that they gave me the day watch.'],
    sharp: ['There is a rope round my propeller. So far the rope is winning.', 'My boots got wet, and then they dried. I need to be cut out of them.', 'My knife went over the side. The fish is still here, looking at me.', 'The captain wants a shave before we land. All we have is a spoon.', 'Something has hold of the anchor. I would like to poke it.'],
    shiny: ['The ring went off the jetty. The wedding is at two. Anything shiny.', 'I told everybody I had found treasure. They are on their way over.', 'All summer I dived for gold. I have found one fork.', 'The mate has gold stripes on his sleeve. I have a stain on mine.', 'I want them to see from the big ship that I am doing well.'],
    drink: ['I have rowed since six. The water bottle is at home on the table.', 'There is a herring in my drinking water. It looks settled.', 'The nearest beer is four hours away by boat. I am thirsty now.', 'We are going to drink to Leif tonight, and there is nothing to drink.', 'I had stockfish for lunch. Now my tongue is stockfish too.'],
    shelter: ['My roof blew over to the next island. They say it was always theirs.', 'I rented a room with a sea view. The sea has moved in.', 'I spent the winter under a boat. Now they want it in the water.', 'The guest house is full. They offered me the jetty.', 'The rain comes in from the side out here. All I have is a hat.'],
    luck: ['I said horse on board. You must never say horse on board. I need luck.', 'The cat has left the ship, and we sail tomorrow. I need some luck.', 'Three of my boats have sunk. The fourth goes in on Thursday.', 'Even the gulls have given up on my boat. I need better luck.', 'I whistled on deck, as a joke. Look at the sky now. Luck, please.'],
    music: ['There is a dance in the boathouse. So far it is people standing.', 'We all pull on the rope at different times. We need a song.', 'We have a wedding on board, and nobody is allowed to whistle.', 'Somebody out on the rock hums at night. I want something to hum back.', 'My gramophone got salt in it. It plays the sea, whatever I put on.'],
    pet: ['I was alone in the boat for a week. By Friday I had lost an argument.', 'I sail alone. The bucket has been made first mate.', 'I have fed the same gull for six years. I do not think it likes me.', 'The night watch is long. I would like somebody to sit next to.', 'Everybody has somebody to wait with. I have the jetty.'],
    float: ['My boat is lying very still. It is lying on the bottom.', 'I have been treading water since noon. Could we do this quickly?', 'Everything I own sinks. I would like one thing that stays up.', 'I live at the end of a jetty, and the jetty is getting shorter.', 'There is a hole in the boat. It is a small hole. It has been a long day.'],
    magic: ['A man has counted everything in the fjord. I want there to be one more.', 'I have looked at the sea all my life. So far it has been fish.', 'They say that somebody saw something out there. I want to have seen it too.', 'Everything out here turns out to be the wind. I want one thing that does not.', 'Everything down there has a Latin name. I want something without one.'],
    write: ['I promised to write when I got here. I have got as far as the date.', 'I said it with signal flags. He moved his boat. I need it in writing.', 'The captain wrote nothing down. Now we do not know where we are.', 'Nobody will believe where I have been. I need it written down.', 'Two of us own the same rock. I want to see it in writing.']
  },
  ALSO: {
    clean: 'And I would like to smell better afterwards.',
    travel: 'And it has to get me off this island.',
    build: 'And it must hold when the sea leans on it.',
    warm: 'And it should be warm. I came by water.',
    light: 'And the boats should be able to steer by it at night.',
    pretty: 'And I want it to look good from the big ship.',
    loud: 'And they should hear it on the next island.',
    scary: 'And the gulls should be afraid of it.',
    eat: 'And it has to go with potatoes.',
    heal: 'And it should do me good. I have promised.',
    trouble: 'And it should be able to spoil a reception.',
    sleep: 'And I want to nod off before the next wave.',
    sharp: 'And it should go through rope.',
    shiny: 'And it should glitter more than a herring.',
    drink: 'And I want to drink it before we land.',
    shelter: 'And it must keep the rain out, from the side too.',
    luck: 'And it has to bring luck. We sail on a Friday.',
    music: 'And I want to be able to hum it while I row.',
    pet: 'And it has to look up when I come in.',
    float: 'And it should float. I drop things.',
    magic: 'And the vicar should not be able to explain it.',
    write: 'And there has to be something to read on it.'
  },
  AFTER: {
    hot: ['shelter', 'The {x} got hold of the curtains. I have a chimney left, and a view.', 'left a chimney where there was a house'],
    booze: ['heal', 'The {x} was good. Now all the gulls are standing inside my head.', 'gave somebody a headache with gulls in it'],
    clean: ['warm', '{X}. It does get you clean. Out here it gets you cold as well. I am blue.', 'left somebody clean and blue'],
    travel: ['eat', '{X}, they said. They did not say four days. I have eaten my hat.', 'took somebody four days too far'],
    build: ['pretty', 'I mended the house with the {x}. It holds. On the big ship they look away.', 'held up a house and ruined a view'],
    warm: ['drink', 'The {x} warmed me until I could be wrung out. I need something to drink.', 'made somebody warm enough to wring out'],
    light: ['sharp', 'The {x} let me see what was knocking on the hull. Something sharp, please.', 'showed somebody what was knocking'],
    pretty: ['music', '{X}. That was all it took. The wedding is on Saturday, and there is no band.', 'led to a wedding on a Saturday'],
    loud: ['sleep', 'The {x} can be heard day and night. I would like to have the nights back.', 'kept two islands awake'],
    scary: ['pet', '{X}. The man in my spare room rowed back to the big ship the same evening, and the dog went with him. It is quiet.', 'scared off a man with a ticket'],
    eat: ['drink', 'The {x} fed the whole quay. Nobody thought of anything to drink.', 'fed the whole quay'],
    heal: ['music', 'The {x} got me back on my feet. The feet want to dance.', 'got somebody back on their feet'],
    trouble: ['travel', 'They know that the {x} came from me. When does the next boat go?', 'led straight back to the buyer'],
    sleep: ['loud', 'I slept so well with the {x} that I missed two meals and a tide. Wake me up.', 'made somebody miss a tide'],
    sharp: ['heal', 'The {x} was sharper than I thought. I can only count to nine now.', 'left somebody counting to nine'],
    shiny: ['trouble', 'A gull took the {x}. I know where it lives. I want to make trouble.', 'left with a gull'],
    drink: ['clean', 'The {x} stayed down until the boat turned. I need a wash.', 'came back up on the way home'],
    shelter: ['warm', 'Thanks to the {x} I have a roof. The wind got in before I did. I am cold.', 'gave somebody a roof and a draught'],
    luck: ['float', 'The {x} worked. I caught so much fish that the boat went down.', 'filled a boat until it sank'],
    music: ['build', 'We danced to the {x} until the jetty broke. We need something to build with.', 'brought down a jetty'],
    pet: ['eat', 'The {x} and I share everything. So far that means my lunch.', 'emptied a larder'],
    float: ['travel', 'I went in to get my hat, and the {x} left without me. I must get after it.', 'left without its owner'],
    magic: ['shiny', '{X}. It asked what I was giving in return. It likes things that glitter.', 'asked for something in return'],
    write: ['trouble', "{X}. Now I know that my rock is my brother's. I want to spoil it for him.", 'started a quarrel about a rock']
  },
  AFTER2: {
    hot: ['float', 'I lit the {x} on board. It burned a hole in the bottom, and the sea put it out.', 'burned a hole in a boat'],
    booze: ['clean', 'After the {x} I have a tattoo. It says Leif. I want to wash it off.', 'led to a tattoo that says Leif'],
    clean: ['pet', 'The {x} took the smell of fish off me. Now the cat has moved out.', 'cost somebody a cat'],
    travel: ['float', '{X}. That got me halfway. The rest is open water. I need something that floats.', 'got somebody exactly halfway'],
    build: ['scary', 'I built a landing with the {x}. Now people can get here. Scare them off.', 'became a landing, and then people came'],
    warm: ['clean', 'The {x} thawed me out. It turns out that I smell.', 'thawed somebody, smell and all'],
    light: ['build', 'With the {x} my house could be seen for miles. A boat came in, through the kitchen. I need a wall.', 'brought a boat into a kitchen'],
    pretty: ['eat', '{X}. Half the coast came to look. Now they have looked, and they want lunch.', 'drew a crowd that stayed for lunch'],
    loud: ['travel', 'The {x} woke something under the jetty. I would like to be somewhere else.', 'woke something under the jetty'],
    scary: ['luck', '{X}. It followed me home. I have locked the door. Something for luck, please.', 'followed somebody home'],
    eat: ['sleep', 'After the {x} I lay down on the jetty and stayed there. I may as well sleep.', 'fed somebody until they lay down'],
    heal: ['trouble', 'The {x} cured me too soon. Now I have to stand in front at the reception. Get it cancelled.', 'cured somebody in time for the reception'],
    trouble: ['write', 'The {x} went too far. I have to say sorry, and I would rather write it.', 'called for a written apology'],
    sleep: ['warm', 'Thanks to the {x} I slept until the tide came in over me. I am frozen.', 'put somebody to sleep below the tide line'],
    sharp: ['float', 'I tried the {x} on a rope. That was the rope the boat was tied with.', 'set a boat free'],
    shiny: ['luck', 'Somebody wet knocked and asked for the {x} back. Have you anything for luck?', 'turned out to belong to somebody wet'],
    drink: ['loud', 'We raised the {x} to Leif. He says he did not hear it. Something louder.', 'was raised to Leif'],
    shelter: ['eat', 'My family heard about the {x}. They have moved in, all of them, and they eat.', 'turned out to sleep twelve'],
    luck: ['pet', 'The {x} works. I win at cards every time. Nobody will play with me now.', 'won every game of cards on the island'],
    music: ['travel', 'I listened to the {x} all night. Now I want to go home, and I live here.', 'made somebody homesick at home'],
    pet: ['sleep', 'The {x} has the bed now. I have the floor. I have not slept at all.', 'got the bed'],
    float: ['magic', 'I drifted with the {x} for nine days. I saw things. I want to see them again.', 'kept somebody afloat for nine days'],
    magic: ['luck', '{X}. Since then every compass points at me. My luck has to turn.', 'turned every compass on the quay'],
    write: ['light', '{X}. So nobody is supposed to live on that rock. I need a light to go and see.', 'raised a question about the rock']
  },
  EVENTS: [
    ['The ferry has not left', 'travel'],
    ['Fog since Monday', 'loud'],
    ['The herring is in', 'clean'],
    ['Dark by two', 'light'],
    ['They are waving from the big ship', 'pretty'],
    ['New boat on a Friday', 'luck'],
    ['Storm by the weekend', 'shelter'],
    ['Seven degrees in the sea', 'warm'],
    ['Nine days without wind', 'trouble'],
    ['Everybody is seasick', 'heal'],
    ['Light all night', 'sleep'],
    ['The ice house has thawed', 'eat'],
    ['Water up to the doors', 'float'],
    ['Something in the nets', 'sharp'],
    ['Somebody found a coin', 'shiny'],
    ['Dance on the jetty', 'music'],
    ['The jetty has gone', 'build'],
    ['Everybody has been counted again', 'pet'],
    ['Word has come', 'pretty', 'Word from land']
  ],
  SAY: {
    asleep: ['The {x} would be glad to. It is only waiting to be asked by somebody on land.', 'The {x} is ready. Nobody has sent it word.', 'You look at the {x}. The {x} looks towards the land.'],
    dead: ['It is a fine {x}. What does it do? I see. And when?', 'Not before it works. I can wait. I have done it before.', 'My father had one. He is said to have had high hopes of it.'],
    miss: [
      'They drifted past each other.',
      'Nothing. A gull laughed, but gulls do that.',
      'They lay side by side for a while, and nothing bit.',
      'One of them sank.',
      'You shook them. Sand came out.',
      'No wind in it.',
      'They bobbed up and down together. It led nowhere.',
      'They turned out to share a harbour. They do not speak.',
      'Wet, both of them. Nothing else to report.',
      'The shop rocked a little. That was only the sea.',
      'Day one. Nothing.',
      'You tied them together. They came apart, and they seemed relieved.',
      'It smelled of something for a moment. Then the wind turned.',
      'Somebody outside said "Nearly". He was talking about a fish.',
      'They were gone for a while and came back separately.',
      'A bubble. You waited for another one.'
    ],
    no: [
      'I would have to be further out than this to need {x}.',
      'The last man who put his trust in {x} is still out there.',
      '{X}. My grandfather tried that. We have his hat.',
      'You have been out here too long. Listen to me again.',
      '{X}. Hold it up again. No. I had hoped it was the light.',
      'It must be the wind. I did not say {x}.',
      'I have known drowned men with better ideas than {x}.',
      '{X}. Throw it back.',
      'We tried {x} the winter the boat got stuck. Never again.',
      'If I come home with {x} they will lock the door.',
      'On the next island they would have said yes to {x}.',
      'I have rowed all this way, and you hold up {x}.'
    ],
    ok: [
      'Good. Put it in the boat. Mind the dog.',
      '{X}. That will hold until the weekend.',
      'Sold. Quickly, please. I did not tie up the boat.',
      '{X}. You could have shouted that across. I rowed for an hour.',
      'That is what my father used, and he very nearly made it.',
      'Yes. Wrap it in something dry, if you have anything dry.',
      'I will take it. If my wife rows over, I was never here.',
      'So it was {x} all along.',
      'Here is the money. It is wet, but it is money.',
      'It smells a little. So do I. Sold.',
      'That will do. Now I only have the weather to complain about.',
      'I have seen worse go to sea.'
    ],
    first: ['{X}. So that is what it looks like when it is dry. Double.', 'I have seen {x} out there. Never on a shelf. Double.', 'Nobody has ever sold me {x} before. Double.', '{X}. I will have to write home about this. Double.', 'They will row over from the next island to look at {x}. Double.', '{X}. Let me sit down first. Double.'],
    love: ['{X}! Take the money. Take the boat.', 'I would have swum here for {x}.', '{X}. Say nothing. Let me just stand here for a moment.', 'You saw me row in, and you knew.', '{X}. I could hug you. I will nod twice.', 'That is the best thing that has come ashore since the crate of oranges.'],
    hate: ["{X}. I will carry it home at arm's length. Half.", 'Half. I will keep it in the boathouse, behind the nets.', '{X}. If anybody asks, it washed up. Half.', 'Of all the things in the sea, {x}. Half.', 'I need it, so here is half. The sea will hear about this.', '{X} will do it. I was afraid of that. Half.'],
    bye: ['The tide is leaving, and so am I.', 'I will ask on the next island. They lie, but they are quick.', 'I could have rowed to the big ship and back.', 'Never mind. The sea has taken care of it.', 'I am going home to look at the water.', 'While you were thinking, my boat left.', 'I have stood here so long that something has settled on me.', 'It is all right. Out here we are used to waiting.'],
    abroad: [
      'It comes from another harbour. It has not got its sea legs yet.',
      'They do not speak the same language. One of them is mostly wet.',
      'It stands there and looks at the waves. It will not mix with anything.',
      'Nothing here knows what it is. It was sniffed at and left alone.',
      'It has only come along for the trip.',
      'One of them is from out here. It moved over a little, and that was all.',
      'It wants to know when the boat goes back.'
    ],
    far: ['{X}? Say that again, slowly. Four times the price.', 'I have been round the whole coast and never met {x}. Four times what you ask.', '{X}. I will have to build a shelf for it. Four times the price.', 'I do not know what {x} is for, but I want it before my brother does. Four times.', '{X}. Does it need water? Never mind. Four times the price.']
  },
  ALONE: {
    itch: 'It smells of salt.',
    did: 'went over the side',
    nudge: 'There is nothing left to mix. Something on the shelf still smells of salt, though, and there is a net in the boat.',
    rumour: 'He saw that go over the side once. Something else came up, and he would not say what.',
    what: 'The net has to have somebody to look after it. Hold something, open the paper and give it to a boat that is lying out.',
    cast: 'Down it goes. They will look after it.',
    wait: ['It has only just gone down. The sea does not like to be hurried.', 'Halfway. The line is moving a little, and there is no wind.', 'Nearly. The water has stopped to think about which way to go.'],
    none: [
      'It comes up the way it went down, only wet.',
      'A crab had got hold of it. The crab let go at the surface.',
      'It is the same thing as before, with a limpet on.',
      'It was down there a whole tide, and all it caught was a cold.',
      'It came up just the same, inside a tangle that took longer than the tide.',
      'Something nibbled at one corner and thought better of it.',
      'It has been rinsed. That is the best you can say.',
      'It came up before the net did. The sea was that sure.',
      'It has seen the bottom now. It goes back on the shelf without a word.',
      'The sea turned it over, looked at the underside, and put it back.',
      'Down there they have their own.',
      'It has been given a label down there. Apart from that it is what it was.',
      'There is a new knot in the net, and it is better than yours. Nothing else has changed.',
      'You haul for a long time, and then you have what you had.'
    ],
    again: ['It has been over the side once. It has not dried yet.', 'It sees the net and takes hold of the counter.', 'The sea remembers that one. It has nothing to add.', 'Once was enough for both of them.'],
    abroad: ['You promised to bring that one home dry.', 'It cannot swim. They do not teach that where it comes from.', 'That is luggage. It stays on board.', 'It is from another harbour. The sea here would not know what to make of it.'],
    nobody: 'There is nobody out there to look after it.'
  },
  ODD: [
    ['The shop rocked once, as if somebody had stepped aboard.', 'quake'],
    ['There are wet footprints from the door to the counter. There are none going back.'],
    ['All the gulls on the roof took off at once, without a sound. They never do anything without a sound.', 'wind'],
    ['The light from the rock came in, went along the shelf as if it was reading, and went out again.', 'flicker'],
    ['There is a shell on the counter. You hold it to your ear. "Yes?" says somebody.'],
    ['A foghorn sounded. Further out, something answered.', 'fog'],
    ['A seal has been looking in at the window for an hour. It seems to be reading the prices.'],
    ['Something large swam under the shop. The jars rang a little, one after the other, from left to right.', 'quake'],
    ['The tide went out further than usual. For a moment you could see some stairs.'],
    ['It snowed on the sea for a minute. A man in a boat held out his hand to see if it was real.', 'snow'],
    ['The spray has dried on the window. It almost looks like writing, and very neat.', 'wind'],
    ['A rowing boat drifted past with nobody in it. He waved.', 'fog'],
    ['All the ropes in the harbour creaked at the same time. There has been no wind since noon.'],
    ['Something shone green under the shop, all the way out to the rock. Then it was put out.', 'glow'],
    ['The bell over the door rang. When you looked up there was only a puddle, and it was leaving.'],
    ['The barometer fell. It fell off the wall, but the weather came anyway.', 'rain'],
    ['The sea is so flat that there is a shop under this one, upside down. The light is on down there.', 'glow'],
    ['Somebody out on the water read the sign aloud, slowly, and rowed on.']
  ],
  ERRANDS: [
    { p: 'edel', want: 'Dinghy', when: S => S.sales > 9, pays: 45, text: 'I swim out every morning and hang on to the side of whoever is lying there. They have asked if I could bring my own.', yes: 'Good. Now I can say good morning sitting down.', news: 'Has a boat of her own. She swims beside it.' },
    { p: 'aslak', want: 'Foghorn', when: S => S.sales > 14, pays: 40, text: 'There used to be a cow on the rock. It had a deep voice, and the boats went round it. I would like to hear it again.', yes: 'That is her.', news: 'Has said good evening to a foghorn.' },
    { p: 'odd', want: 'Mast', when: S => S.got.Sail, pays: 60, text: 'I have built two hundred boats and always stopped at the same height. There is supposed to be something further up.', yes: 'So that is where the sail goes. I have used them as lids.', news: 'Has been up his first mast since noon. They send him soup on a string.' },
    { p: 'sigge', want: 'Lead line', when: S => S.got.Wireless, pays: 90, text: 'They say there is something that knows how deep it is without going down. What do they want me for, then?', yes: 'It says nine. I could have told them that. Nobody asked.', news: 'Races the lead to the bottom every morning. He is ahead.' },
    { p: 'borghild', want: 'Trawler', when: S => S.got.Sonar, pays: 130, text: 'There is something black on the bottom, as thick as my arm. Four men had to let go of it. I need a boat that can lift.', yes: 'That will do. That one has shoulders.', news: 'Has shaken hands with the winch.' },
    { p: 'bull', want: 'Log line', when: S => S.got.Sonar, pays: 110, text: 'I have been round the world, and nobody can tell me how far that is. My wife thinks I have rounded it up.', yes: 'You count the knots. And somebody has to be the one who lets go.', news: 'Has measured the way to the shed. It is four knots. He had said six.' }
  ],

  // What sleeps until it has had word, and the pages of the notebook
  DEAD: {
    Wireless: { 'Storm warning': 'It comes the day after. People are very grateful.', Lifeboat: 'It goes out when somebody sends word. You can see your face in the paint.' },
    Sonar: { 'Treasure map': 'There is a cross on it. Where the cross is there is water.', Submarine: 'It goes down very well. It cannot see anything down there, so it comes up again.' },
    'Calculating machine': { 'Tide table': 'It was right on the Saturday. Since then it has been wrong by a little more every day.' },
    'Word from land': { 'Beach towel': 'Put out on the Saturday to keep the best place. Nobody dares to move it.', 'Return ticket': 'Valid on Sunday. So far it has been Saturday.', Ferry: 'It leaves at ten past two. The clock on board says four minutes past. It has said so for a while.', Pilot: 'Knows the way in. Has his cap on, in case it is today.', Farewell: 'Everybody has learned it by heart. They only need somebody to leave.' }
  },
  EVEN: 'Gale+Storm warning,Beach fire+Storm warning,Castaway+Lifeboat,Warm rock+Beach towel,Parasol+Beach towel,Fine weather+Beach towel,Shrimp+Ferry,Driftwood+Beach towel,Wave+Ferry,Rogue wave+Ferry,Fish and chips+Ferry,Sea mist+Ferry,Castaway+Ferry,Beach towel+Twine,Beach towel+Fishing rod,Smuggler+Ferry,Ferry+Aquavit,Beach towel+Eider,Sailor+Ferry,Ferry+Bad omen,Ferry+Ice floe,Pilot+Archipelago,Beach towel+Mast,Beach towel+Oars,Beach towel+Sailor,Ocean+Farewell,Tall ship+Farewell,Sailing boat+Farewell,Ferry+Longing,Ferry+Emigrant,Ferry+Sweetheart',
  PAPERS: ['Pilot', 'Return ticket', 'Weather forecast', 'Word from land'],
  NOTYET: ['You read it twice. There is something missing that has not been made yet.'],
  HITS: ['None of them.', 'One of them belongs.', 'Two of them belong.'],
  BENCH: {
    Foghorn: {
      cost: 150,
      make: 'Wireless',
      title: 'The notebook, wind force two',
      page: 'It can say one thing, and everybody has heard it.',
      ask: ['Take what people speak into. It wants a thread, and nobody has a thread that long.', 'Put it up high, where there is nothing in the way.', 'Feed it with what comes out of the wall, or out of the sky.'],
      groups: [['Telephone'], ['Mast', 'Tall ship'], ['Electricity', "St Elmo's fire"]],
      done: 'You shout into it. Nothing. You stop shouting, and then you can hear that somebody has been talking the whole time.',
      else: [
        [[0, 1], ['Storm lantern', 'Light on the rock', 'Lamp oil'], 'They talk into it and wave the lamp. The next island has answered with a lamp. Nobody knows what about.'],
        [[0, 1], ['Seagull', 'Albatross', 'Puffin'], 'You tied it to a gull. It flew off with the word, and now all the gulls say it.'],
        [[0, 2], ['Twine', 'Fishing rod', 'Knot'], 'It works for as far as the string goes. That was what was wrong with the last one.'],
        [[1, 2], ['Seashell'], 'You can hear the sea in it. You could before as well.']
      ]
    },
    'Lead line': {
      cost: 420,
      make: 'Sonar',
      needs: 'Wireless',
      title: 'The notebook, wind force five',
      page: 'A string and a lump of lead, for one single answer. And you have to be there to ask.',
      ask: ['Take what can speak without a thread.', 'Let it sing the way they do down there. They have never run into anything.', 'Give it an ear that can stand the pressure.'],
      groups: [['Wireless'], ['Whale song', 'Humpback', 'Dolphin'], ['Diving helmet', 'Seashell']],
      done: 'It says one word, downwards. It is quiet for two seconds. Then the same word comes up again, a little tired, and you know how deep it is.',
      else: [
        [[0, 2], ['Foghorn', 'Boat engine', 'Concertina'], 'Every fish in the bay came up to see what was the matter. People have paid to stand on the jetty.'],
        [[0, 2], ['Fishwife'], 'She got an answer. She will not repeat it.'],
        [[0, 1], ['Sea cave'], 'It answers in your own voice, a little too late. People have begun to tell it things.'],
        [[1, 2], ['Fisherman'], 'He knows what is down there. He has always known. He wants to know who is asking.']
      ]
    },
    'Tide table': {
      cost: 900,
      make: 'Calculating machine',
      needs: 'Sonar',
      title: 'The notebook, on a very still day',
      page: 'Somebody has worked all this out by hand, one line for each tide. He stopped in the middle of a Saturday and put the lid on the ink.',
      ask: ['It has to be given everything that is called out, from everywhere.', 'It has to count, and never lose its place.', 'And it has to write down what it gets to.'],
      groups: [['Wireless', 'Sonar'], ['Log line', 'Knot'], ['Logbook', 'Sea chart']],
      done: 'You let it have everything your boats have called out since you came. It takes all night. In the morning there is a strip of paper on the floor, with a number on it that you did not ask for.',
      else: [[[0, 1], ['Fishwife'], 'She does it faster in her head, and she adds what she thinks of you.'], [[1, 2], ['Octopus'], 'It counts to eight very quickly. After that it begins again.'], [[0, 2], ['Parrot'], 'It repeats the question, louder. Half the quay has taken it for the answer.'], [[0, 1], ['Fish story', 'One that got away'], 'The answer was four. While you were looking at it, it became eleven.']]
    }
  },

  // The paper. CHART is measured: do not move a rock, a ring or a harbour without running tools/check.js
  CHART: {
    w: 100,
    h: 170,
    quay: [52, 158],
    berths: [[52, 158], [40, 158], [64, 158]],
    first: [86, 130],
    salt: [58, 90],
    reach: [55, 50],
    shore: [30, 13],
    speed: { fresh: 6, shallow: 3, known: 16 },
    draught: { boat: 1, dinghy: 1, trawler: 2 },
    lay: 115,
    waiting: 4026,
    rocks: [
      [38, 146, 2],
      [34, 133, 2.5],
      [27, 128, 1.5],
      [60, 140, 2],
      [69, 133, 3],
      [56, 124, 3],
      [24, 109, 2],
      [76, 118, 2],
      [80, 110, 1.5],
      [92, 112, 2.5],
      [58, 90, 4],
      [51, 101, 2],
      [66, 99, 1.5],
      [36, 101, 3],
      [28, 92, 2.5],
      [33, 76, 3],
      [20, 76, 2],
      [8, 72, 1.5],
      [21, 60, 1.5],
      [48, 78, 2],
      [58, 70, 1.5],
      [79, 78, 3],
      [84, 62, 2],
      [60, 52, 2.5],
      [45.5, 55, 3],
      [24, 42, 2],
      [52, 40, 1.5],
      [42, 27, 2.5],
      [24, 24, 2],
      [37, 21, 1.5],
      [70, 32, 3],
      [84, 40, 2]
    ],
    put: { Twine: [22, 144], Doubloon: [42, 114], Coconut: [62, 108], 'Boat engine': [18, 96], Icicle: [38, 42], 'Bad omen': [90, 72], Concertina: [38, 66], Longing: [90, 30] },
    old: [[56, 158], [66, 147], [74, 140], [80, 126], [74, 112], [74, 94], [68, 80], [70, 60]],
    inn: [[46, 36], [43, 22], [40, 8]],
    five: [[12, 26], [16, 34], [32, 33], [52, 26], [64, 22]],
    harbours: [{ id: 'pilots', at: [18, 120], next: 'ship', pays: 160, gives: 'Pilot', after: 0 }, { id: 'ship', at: [86, 104], next: 'weather', pays: 750, gives: 'Return ticket', after: 40 }, { id: 'weather', at: [12, 62], next: 'pilots', pays: 340, after: 80 }]
  },
  CALLED: {
    borghild: ['Nine.', 'Five.', 'Three.', 'One.'],
    aslak: ['Dark.', 'Dusk.', 'I can see it.', 'I can see its face.'],
    petra: ['No bottom!', 'No bottom!', 'Some bottom!', 'BOTTOM!'],
    konrad: ['Lovely.', 'Lovely.', 'Very lovely.', 'Oh.'],
    sigge: ['(shows nine fingers)', '(shows five)', '(shows two)', '(a fist)'],
    dagny: ['Nobody living there.', 'Somebody on the ground floor.', 'They are in the attic.', 'They are at the door.'],
    isak: ['A deep pot.', 'A saucepan.', 'A frying pan.', 'A plate.'],
    edel: ['Six degrees.', 'Nine degrees.', 'Twelve degrees.', 'Fifteen!'],
    bull: ['Open sea.', 'Is that land?', 'That is land.', 'I know this place.'],
    tordis: ['Quiet.', 'A gull on the left.', 'Two gulls.', 'Three gulls.'],
    ulrik: ['Cod.', 'Flounder.', 'Crab.', 'Mussels.'],
    baltasar: ['Nien.', 'Fiev.', 'Tow.', 'Wun.'],
    maren: ['Hm.', 'Hm hm.', 'Hm hm hm.', '(she has stopped humming)'],
    odd: ['Over my head.', 'Over my head.', 'Up to my chin.', 'I could stand!']
  },
  ROCKS: {
    borghild: "Borghild's Nine",
    aslak: 'Aslak Did See It',
    petra: 'Petra Island (claimed)',
    konrad: 'Lovely',
    sigge: 'What',
    dagny: "Dagny's Step",
    isak: "Isak's Breakfast",
    edel: 'Twelve Degrees',
    bull: "Bull's Short Cut",
    tordis: 'Tordis Knew',
    ulrik: "Ulrik's Find",
    baltasar: 'Rokc',
    maren: 'No Word',
    odd: 'Odd Can Stand Here'
  },
  AGAIN: ['Again', 'And Again', 'Number Four', 'Number Five', 'Number Six', 'Number Seven', 'Number Eight', 'Number Nine', 'Number Ten'],
  NOTICED: {
    Twine: 'It smells of coffee out here. It comes from further north.',
    Doubloon: 'There is a lamp on a rock further out. It blinked at them, two short, one long. They did not know what to say.',
    Coconut: 'There is a band out here somewhere. It has stopped. It has started again. It is the same song.',
    'Boat engine': 'Somebody is saying numbers in the fog, further north. They say thank you after each one. Nobody answers.',
    Icicle: 'It is not one lamp in there. They have counted to two hundred and stopped.',
    'Bad omen': 'The gulls have turned round. There are no crumbs further in.',
    Concertina: 'The one at the oars says that he does not need the calls here. It is nine all the way.',
    Longing: 'One of them asks if they can lie here for a bit before they row home.'
  },
  HARBOURS: {
    pilots: {
      name: 'The pilots',
      want: 'warm',
      found: ['Seven men in white caps are standing in a row inside an open door, with their coats on. "Are you a ship?" says the first one. You think about it. "Then we will wait a little longer."'],
      ask: 'The door has stood open since the Saturday, in case one comes. It is not warm in there. They would like something, the same for all seven, so that nobody has a better one.',
      given: 'They take off their mittens, all seven at once.',
      bad: {
        hot: ['clean', 'The pilots have got the {x}. It smokes. We had four thousand sheets out to dry on that side. Can you get them white again?', 'They are white. They have been hung out again. The band played while they did it.'],
        sleep: ['loud', 'Every morning at eight we whistle, and a pilot comes out and waves. Since the {x} nobody has come out. We have whistled until two. Do you have something louder?', 'He came out. He had his cap on back to front. Four thousand people waved, and he went in again.'],
        any: ['shelter', 'Since the pilots got the {x} they have shut the door. We used to look in at them. Now we have only each other to look at, and there is a draught.', 'They sit behind it now. They have made a small hole in it, on the side towards the pilots.']
      },
      gift: 'One of the seven comes along. He has brought his own cap.',
      want2: 'clean',
      again: 'If word has come there will be ships. We would like to be clean when they get here.',
      again2: ['drink', 'The pilots have washed. We can see it from here. It made us think. Four thousand of us washed at once, and now the tank is empty.', 'They have drunk it. Then they queued up for it again, out of habit.'],
      well: ['They have sat down, one at a time. It took a week.']
    },
    ship: {
      name: 'The big ship',
      want: 'music',
      found: ['Four thousand and eleven people are standing along the rail in the order they got on. The ones in front are the grandchildren. The buffet came to an end on the ninth day. They still queue for it at six.'],
      ask: 'There is a band of five. They know eleven songs. They ask if you have another.',
      given: 'The {x} went on until it got light. Nobody clapped at first. They had forgotten that one does.',
      bad: {
        loud: ['build', 'On the big ship they stamp in time to the {x}, four thousand of them. Our barometer jumps. We have reported a storm every day this week. We need something to prop it up with.', 'The barometer hangs still. They looked out of the window. There was a storm as well.'],
        sleep: ['loud', 'They play the {x} over there every night, and it carries. Nobody here has been awake at three since Monday. There is no weather for Tuesday.', 'They are awake. For Tuesday they have written: probably.'],
        any: ['trouble', 'The {x} comes across the water, but the wind takes the end of it. Eight of us have had the same half song in our heads for nine days. Give us something else to think about.', 'They have quarrelled about whose turn it is to look out. It has done them good. It was blowing from the north the whole time.']
      },
      gift: 'They have one left over. Nobody has asked to go back.',
      want2: 'pretty',
      again: 'We are going ashore on Saturday, all four thousand and eleven of us. We would like to look nice.',
      again2: ['sharp', 'They have got the {x} over there, and now they are throwing out what they had before. Four thousand hats. They have wound themselves round our anchor chain.', 'They are loose. For a moment nobody knew what to do about it. Then they dropped the anchor again.'],
      well: ['They have learned the twelfth song. They have stopped playing one of the others. There was a vote.']
    },
    weather: {
      name: 'The weather ship',
      want: 'pet',
      found: ['Eight people write down the weather every three hours and say it into a box. They have done it two hundred and four thousand times. They ask you if anybody has said thank you.'],
      ask: 'They have had each other since the Saturday. They would like to have somebody else.',
      given: 'It has been given the best bunk. They have written down what it weighs.',
      bad: {
        loud: ['sleep', 'The weather ship has got the {x}. It says something at night, and we who are on duty sit and wonder what it wants. Seven of us, and nobody has slept.', 'They sleep standing up, in a row. The door is open.'],
        scary: ['luck', 'There were eight on the weather ship. Since the {x} there are seven, and the eighth is sitting in our hall with his boots on. He says that he is just going.', 'He has gone back. He borrowed a cap.'],
        any: ['write', 'They used to send us the weather. Now they only send us how the {x} has slept. Can we have it from somebody else, in writing?', 'They have it in writing. It had slept well.']
      },
      want2: 'write',
      again: 'Everything we have seen since the Saturday is ready to be handed in. It ought to be on something better than this.',
      again2: ['light', 'They have come across with their reports. We are to keep them until somebody asks. They go up to the ceiling, and they stand in front of the window.', 'They are reading them. They are at the twentieth year. On the whole it has been windy.'],
      well: ['Nine degrees, they say when they see you. It is how they say good morning.']
    }
  },
  VOICES: {
    over: { at: 'weather', text: 'Nine degrees. Light breeze from the west. Eight on board, all well. Over.' },
    forecast: {
      at: 'shore',
      after: 'over',
      gives: 'Weather forecast',
      title: 'Dagny has written it down before it comes round again',
      text: 'And now the weather for Saturday the thirteenth of August. Fine. Light breeze, good visibility. A good day to be outdoors.',
      then: 'Fine, light breeze, good visibility. Everybody has written it down. "That is word from land," says Skipper Bull. "That is what it sounds like." It is raining.'
    },
    queue: { after: 'forecast', text: 'You are number four in the queue. Please hold the line.', then: '"Four, was it?" says Skipper Bull. "Write that down. I had a cousin who hung up at number two."' }
  },
  CABLE: {
    tap: 'It was here before the jetty. The children dry their towels on it.',
    piece: 'Something black lies down there, and goes on.',
    end: 'It stops here. It has been torn off. The end points to the north-west.',
    far: 'Here is the other end. It goes in towards the land.',
    lifted: "They have got it up. It is as thick as Borghild's arm. They stand and hold it.",
    hold: 'They stand and hold it.',
    words: 'BACK IN 5 MINUTES.',
    after: ['It has been lying in there the whole time, on its way out. It is addressed to everybody.', 'Everybody on the quay takes off their caps. "Five minutes," says Skipper Bull. "Then there is no hurry."', 'There is more. A name begins. Then it goes quiet. It has broken again, further in, where no boat can go.'],
    tray: 'It came to {n} shells a word. Baltasar has bought the old piece. It is copper, and he is going to write on it. +900'
  },
  PING: { some: 'It answers sooner than it should. Something is standing down there. You put a cross on the paper.', none: 'It takes its time. It is a long way down.' },
  FIVE: [
    'They are from the front of the rail. They have come to see the houses first. There is a light in every one of them and nobody has drawn a curtain.',
    'They have chosen already. The third from the left, at the top. They will have a good view there.',
    'They called up the hill and asked if it was convenient. Nobody said no.',
    'There is a man who goes from lamp to lamp in the evening. He never goes in.',
    'One of them is hungry. The others say it for him.'
  ],
  WAITS: {
    short: ['They have folded their hands.', 'They sit still. They are very good at it.'],
    mid: ['The sandwiches have been eaten. They have kept the paper.', 'They have given the gulls names. Two of them answer.'],
    own: {
      borghild: 'She has gutted everything that came near. She has started on the oars.',
      aslak: 'He counts the lamps on the land at night. It is the same number for a week, and then it is one more.',
      petra: 'She has claimed the water between two gulls. The gulls have been told.',
      konrad: 'He asks when lunch is. He asks every day. They have become fond of it.',
      sigge: 'He did not hear you say wait. He waits because the others do.',
      dagny: 'She has made the beds. There are no beds in a rowing boat.',
      isak: 'The soup is on. It will be ready when word comes, he says.',
      edel: 'She has swum round the boat forty times. She says that it is warmer on the left.',
      bull: 'He has put his watch in his pocket. It only made the others nervous.',
      tordis: 'Three gulls on a plank. It means that there is no hurry.',
      ulrik: 'He has found a snail on the hull. He has been introduced to the family.',
      baltasar: 'He has written WIAT on the inside of the boat, so that nobody forgets.',
      maren: 'It suits her, she says. The last time she had to do it standing up.',
      odd: 'He has not let go of the edge. He says that it is a very well made edge.'
    },
    long: 'The boy at the oars has outgrown his oilskins. They have let the sleeves down.'
  },
  STOPS: {
    edge: 'There is no more paper that way.',
    dark: 'They cannot see your lamp any more. They have turned the bow and are looking at you.',
    nobody: 'Nobody lives there. They will not go ashore to nobody.',
    land: 'It gets shallow here. They go no further in.',
    poor: 'The purse is empty. They have pulled in the oars where they are.',
    poorcable: 'There is no more cable. They hold the end. They say that it is no trouble.'
  },
  YARD: { title: 'At the slip', BIGGER: 'Another boat', FURTHER: 'Send it further', ELSE: 'What else is there?', send: 'They are gone for a while. You choose what they bring back.' },
  FIT: {
    dinghy: { name: 'one more boat', cost: 250, ask: 'Somebody is standing on the quay with two oars already.', done: 'There are two of them now. The new one has not been asked to wait yet.' },
    trawler: { name: 'a winch, a warp and four men', cost: 900, ask: 'It takes up the whole slip. It has not said what it weighs.', done: 'Four men have come to look at the winch. It has your engine in it. They have brought their own mugs.' }
  },
  FROM: {
    home: ['They ask when you are coming back. We said that we had not had word.', 'Anton has sent bread. There was more when we left.', 'The door of your shop is shut. Somebody has dusted the handle.'],
    city: ['Thorvald sends his regards. He is still at the stop.', 'They had us fill in a form to say that we had been there. We had to hand it in in person.', 'It shines all the way out to the bridge. We could see it the first night.']
  },
  SHORE: [
    { photo: 'lamps', cam: [0.5, 0.44, 1.7], text: 'They drew the boat up on the stones. Nobody said anything for a while.' },
    { photo: 'lamps', cam: [0.4, 0.4, 1.5], text: 'There is a street. It goes straight up the hill, with a lamp at every door.' },
    { photo: 'lamps', cam: [0.35, 0.36, 1.9], text: 'There were no doors. {P} thinks that they are doing the houses last.' },
    { photo: 'lamps', cam: [0.6, 0.36, 1.7], text: 'The lamps are filled for one night at a time. Somebody must have known that they were coming.' },
    { photo: 'lamps', cam: [0.5, 0.4, 1.4], text: 'They left a crate of herring on the stones, to say thank you.' }
  ],
  WORDNEWS: {
    dagny: 'Has aired all the rooms. Four thousand are coming, and she has nine.',
    bull: 'Has put on the coat with the missing button. He is holding his hand over it.',
    baltasar: 'Has painted the jetty. It says WELCMOE.',
    tordis: 'Has not asked what the word was. Nobody has. Everybody thinks that one of the others knows.'
  },
  TABLES: {
    before: [
      { cls: 'black', text: 'You do not have a coat. He has brought two. You are to sit in the middle and keep your feet up. He has noticed that you do not care for water.' },
      { cls: 'black', text: 'He rows. He does not look over his shoulder once.', hold: 900 },
      { photo: 'laid', cam: [0.28, 0.3, 1.9], text: 'He knocks before he goes in. He takes off his cap. "One does," he says.' },
      { photo: 'laid', cam: [0.5, 0.62, 1.8], text: 'The table is laid for four. There is a flat black stone beside every plate.', hold: 1200 },
      { photo: 'laid', cam: [0.5, 0.6, 1.4], text: '"They had sat down," says the captain. "I have never found out what they were waiting for."', hold: 1200 },
      { photo: 'laid', cam: [0.3, 0.45, 1.8], text: 'He puts a fork straight. He does it in every house.' },
      { photo: 'laid', cam: [0.78, 0.38, 2], text: 'There is jam in the cupboard. He looks at the label, puts it in a crate and nails down the lid. "It is still good," he says. "Somebody ought to have it."', hold: 1200 },
      { photo: 'lamps', cam: null, text: 'Behind the houses is the hill with the lamps. "One for each table," he says. "I did not want to split them up."', hold: 1500 },
      { photo: 'lamps', cam: null, text: 'One thousand four hundred and twelve. He began forty years ago, with a coal shovel. He does one a week, when the ground lets him.', hold: 1500 }
    ],
    wick: 'The one at the end is not lit. He gives you the matches.',
    longer: 'It wants a little longer.',
    after: [{ photo: 'lamps', cam: [0.5, 0.14, 1.9], text: 'From up here you can see the boats. They lie out there in the dark with the oars pulled in. "Some nights they wave," says the captain. "I wave back."', hold: 1500 }, { cls: 'black', text: 'He rows home without a light. He is out of oil.', hold: 1200 }]
  },
  WORD: [
    { photo: 'fleet', cam: [0.5, 0.72, 1.7], text: 'They had not been told to.', hold: 1500 },
    { photo: 'fleet', cam: [0.5, 0.22, 1.8], text: 'The big ship let down its steps. Four thousand and eleven people came ashore in the order they got on.', hold: 1500 },
    { photo: 'fleet', cam: [0.5, 0.6, 1.9], text: 'There are eleven houses here. By the evening they had started on the twelfth.' },
    { photo: 'fleet', cam: null, cls: 'end', text: 'Dagny asks what the word was. "Supper," says Borghild.', hold: 1800 }
  ],
  ABOARDSHIP: {
    oil: 'He has taken two hundred cans of lamp oil on board. He has one lamp, and it is not lit.',
    herring: 'There is an empty herring crate on his deck. It has been washed.',
    line: 'He looks at the line on your paper for a while. "That is a good line," he says. He asks who drew it.',
    crates: 'The captain sells sealed crates. He seals them himself. You no longer ask where he has been.',
    cans: ['Put two hundred cans of lamp oil on the quay', 2150]
  },
  TOOFAR: 'He will not put it down where they cannot see a lamp. There is one on the rock that blinks, he says. Nobody blinks back.',
  LAMP: 'The lamp',
  RING: 'The ring',
  END: 'The cable',
  ONEBOAT: 'The small boat',
  FIRSTBOAT: 'There it is. They have seen you too. Nobody has waved.',
  TAPBOAT: '"Are you the word?" says Borghild. She looks at the sign. "You are a shop." She sits down again. "Then we will wait."',
  FINGER: 'Put a finger on the boat.',
  SEEBLINK: 'They have seen it blink back at you. They will go as far as that one shines.',
  OAR: 'We have dropped an oar. Take your finger away while we fish it up.',
  OARUP: 'They have it. They have pulled in both oars, and they are waiting for you.',
  FETCHED: 'They stand on the jetty with their knees bent. It is the first time that anybody has fetched them.',
  NOTEBOOK: 'Under the thwart there is a notebook in oilcloth. The handwriting gets worse when it blows.',
  LETGO: 'They have pulled in the oars. They are waiting for word.',
  PUTIN: ['They have pulled in the oars.', 'They wait.', 'They sit still.'],
  CRUNCH: '"{calls}" After that there was a rock. It is called {rock} now.',
  LEADLINE: 'They have a lead on board. They throw it where you point, if they lie still.',
  KNOWN: 'They know that one. They go round it.',
  FREE: 'They know this water by heart. They take nothing for it.',
  PAYS: 'From now on they want three shells for every boat length, where nobody has rowed before.',
  OUT: 'He does not take a full boat in between the rocks. He has put it down where there is water enough, and drawn a ring on your paper.',
  STILLOUT: 'It is lying where he put it. He has drawn the ring once more, a little thicker.',
  HEPAYS: 'He pays them until it is on the quay. He does not ask where they have been.',
  BOXED: 'They have it on board. It sits in the middle, and they row round it.',
  FLOATS: 'The crate floats. It is lying where you lost it.',
  LANDED: 'It is on the quay',
  FIVEFAR: 'They are too far out to hear you.',
  FIVEEAT: 'He has passed it back. He has taken a very small piece, so as not to be rude. He can wait.',
  ASHORE: 'They are not in a hurry to row home. They would like to be asked about it.',
  JOY: 'The word goes round the quay in a quarter of an hour. +300',
  GOODLINE: 'It is a good line, this. I would not have dared to draw it.',
  HOME: ['They have pulled the boat up.', 'They are home. They stay in the boat a little, in case there is more.'],
  THERE: 'The lamps are burning. Nobody has come out.',
  WOKEN: 'Go in and look at the shelf',
  ABOARD: 'The {x} is on board.',
  HATES: '{P} looks at the {x} and stays on the quay. Somebody else will have to go.',
  NOTTHAT: 'Not that one. It is asleep, and it would only get wet.',
  HAS: 'The {x} is on board.',
  EMPTY: 'There is room for something in the middle.',
  NETASK: 'They can let the {x} down in the net and look after it.',
  FISHING: 'They have gone fishing.',
  PLATES: 'There are three plates on the middle thwart. It looks nice.',
  SEARCH: 'Look under the thwart',
  LOAD: 'What should they take with them?',
  BOW: 'Whoever sits in the bow says how deep it is. They all say it in their own way.',
  INFRONT: '{P} sits in the bow.',
  ROCK60: ['To ask about a rock', 'Everybody knows that one. Everybody except you.'],
  ROCKPAY: 'Seven men bend over it. "We have always wondered what that one was called."',
  BRING: 'They can bring one thing back. Which one?',
  SAILED: 'They have gone out by the foot of the paper.',
  SHIPBACK: 'They are back. They have the {x} with them.',
  UNLOADED: 'The {x} lies on the shelf.',
  DIAL: 'It hisses. Turn it.',
  DIALEND: 'It has eaten the shell. It goes quiet in the middle of a word.',
  ASKFIRST: 'What do you have so far?',
  ASKMORE: 'Point at something on the paper.',
  LIGHT: [
    'A light on the other side. It is lit every night. Nobody lives there.',
    'Tordis says that it is a good sign. She does not say of what.',
    'It goes out in the morning, one bit at a time, from the left.',
    'It is lit. There is one more than last week.'
  ],
  LEAD: ['The water is as it was.', 'It is quiet out there.', 'Nobody has called.'],
  CHANGE: 'It is Sunday. The crew out there is to be changed. They are sitting in the boat already, with their sandwiches.',
  LETTER: 'There is a letter on the paper.',
  BROUGHT: 'You have the {x} in your hand. Tap a boat.',
  JAM: 'There is a jar on the step. It is jam. It says August on the label.',
  QUIET: ['Nobody is waiting out there any more.'],
  EMPTYSEA: 'The paper is empty. You can still hear the oars for a while.',
  COAT: ['He asks if you have a coat.', 'Look for one'],

  // Riddles, pairs, deeds
  RIDDLES: {
    Tide: 'Twice a day the moon pulls the blanket up, and twice a day it pulls it off again.',
    Breeze: 'It turns the pages of your book on the beach and never reads a word.',
    Wave: 'It travels a thousand miles to fall flat on its face at your feet.',
    Ebb: 'Your boat is where you left it. The sea is not.',
    Sunset: 'Everybody turns round to watch it go down, and nobody tries to save it.',
    Foam: 'A wave wears it for a second. A beer wears it until the first sip.',
    Grit: 'You never packed it in the sandwich, and it crunches.',
    Pebble: 'The sea spent ten thousand years making it round. You make it jump four times.',
    Sunburn: 'You got it for nothing by lying still, and now nobody is allowed to touch you.',
    'Dead calm': 'The sail hangs straight down, the captain is swearing, and nothing is broken.',
    Whirlpool: 'Everything that sails near it goes round and round, and none of it comes up again.',
    Hurricane: 'They gave it a nice name, like a niece, and it took the roof all the same.',
    Headwind: 'It hits you in the face all the way there. Turn round, and it gives you a push.',
    Fjord: 'A long arm of the sea, with cows looking down at it from both sides.',
    'Midnight sun': 'You can read by it at two in the morning, and nobody has lit anything.',
    Icicle: 'It hangs from the roof, it grows downwards, and in the spring it cries.',
    Iceberg: 'You see a tenth of it. The ship meets the rest.',
    'North Pole': 'Stand on it, and every wind in the world comes from the south.',
    Equator: 'It goes all the way round the world, and nobody has ever tripped over it.',
    Seashell: 'Whoever lived here has moved out. You can still hear the sea in the hall.',
    Barnacle: 'Four times round the world, under a ship, and it has never moved an inch.',
    Oyster: 'It makes jewellery, and then somebody swallows it whole.',
    Pearl: 'It came out of a shell, it never had wings, and now it sits round a neck.',
    Starfish: 'Take one of its five arms, and it will make another.',
    'Sea urchin': 'You find it with your foot, and the rest of the afternoon goes on tweezers.',
    Coral: 'It looks like a bush and it feels like a stone, and it is an animal.',
    Amber: 'It was on its way down a tree, and a mosquito happened to be sitting there.',
    'Sea glass': 'Somebody threw it away as a bottle. The sea handed it back as a jewel.',
    Driftwood: 'It used to have leaves. Then it went to sea, and it came back as white as a bone.',
    Herring: 'When it is red it is a false trail. When it is silver it is lunch.',
    Shoal: 'A thousand of them turn at the same moment, and none of them said now.',
    Cod: 'You were given a spoonful from its liver every morning, and you never said thank you.',
    'Flying fish': 'It jumps out of the water to get away from the others, and there it meets the birds.',
    Flounder: 'It lies flat on its face all day. Both its eyes have moved round to the back.',
    Eel: 'It is all neck and as slippery as soap, and a moment ago you had it in both hands.',
    Salmon: 'Everybody else goes down the waterfall. This one goes up.',
    Pufferfish: 'Frighten it, and you have twice as much of it.',
    Jellyfish: 'Nearly all of it is water, and it still burns you.',
    Octopus: 'It needs four pairs of gloves.',
    Lobster: 'It goes into the pot blue and comes out red. Nobody asks how it was.',
    'Hermit crab': 'It lives in what somebody else has left, and moves when it gets too tight.',
    Anglerfish: 'It sits in the dark holding a lamp, and it eats whoever comes to look.',
    Humpback: 'It is longer than a jetty, and it lives on the smallest things in the sea.',
    Narwhal: 'One tooth, and it is longer than you are.',
    Seagull: 'It takes your lunch, screams about it, and leaves something on your hat.',
    Puffin: 'A black coat, a white shirt, and a nose from the carnival.',
    Seal: 'The head of a dog, the body of a sack, and it claps.',
    Walrus: 'Two teeth that have never fitted in its mouth, and a moustache to hide them.',
    Parrot: 'It can talk, and it has never had anything to say.',
    'Beach towel': 'It has kept the best place on the beach since the Saturday, lying flat, with a fringe at both ends.',
    Sandcastle: 'You defend it all day with a bucket and a moat, and by evening it is flat.',
    Deckchair: 'It folds up by itself, usually with your fingers in it.',
    Parasol: 'You put it up because it is not raining.',
    Postcard: 'It says how lovely it is here, and it has never left.',
    'Umbrella drink': 'It is the only one on the beach with an umbrella, and it is wet on the inside.',
    Stockfish: 'It used to swim. Now you need a hammer to eat it.',
    Lutefisk: 'First it could swim. Then it was as hard as a plank. Now it shakes when you look at it.',
    Coconut: 'There is milk in it and hair on it, and no cow has ever heard of it.',
    Pineapple: 'It wears a crown and a suit of armour, and it is eaten in slices.',
    Knot: 'The harder you pull at it, the worse it gets, and it was your own rope.',
    Net: 'It lets the whole sea through and keeps the fish.',
    Anchor: 'It goes overboard so that the rest of you can stay where you are.',
    'Fishing rod': 'A stick, a string, and somebody hopeful at each end.',
    Bait: 'It is served on a hook, and whoever eats it is dinner.',
    'Old boot': 'You waited all day for a fish, and what you caught is a size nine.',
    Sail: 'It eats wind. When it is full, the whole boat moves.',
    Oars: 'Two of them take you across. One of them takes you round and round.',
    Lifebuoy: 'There is a hole in the middle, and that is the part that saves you.',
    Compass: 'It has four directions painted on it, and is only interested in one.',
    'Treasure map': 'It is worthless until you find the cross, and after that it is worthless again.',
    Foghorn: 'You only hear it when there is nothing to see.',
    Hammock: 'It hangs between two trees, and it is smiling.',
    Concertina: 'It breathes in, it breathes out, and it has never been alive.',
    'Message in a bottle': 'No stamp, no address, and a cork.',
    Figurehead: 'She is always first, she never steers, and she gets the whole sea in the face.',
    Submarine: 'It goes down with everybody on board, and then they have lunch.',
    Ferry: 'It is ready to leave at ten past two, and it has been ready for a very long time.',
    Tugboat: 'It is the smallest one in the harbour, and the big ones follow it on a lead.',
    Icebreaker: 'A ship that sails where other people could walk.',
    'Ghost ship': 'It comes out of the mist with every sail up, and nobody is steering.',
    Rower: 'He arrives everywhere backwards, and sweating.',
    Diver: 'He wears shoes of lead, so that he will not float away from his work.',
    Captain: 'When the ship sinks, he has to wait until everybody else has gone.',
    'Lighthouse keeper': 'He climbs two hundred steps every night to light a lamp he never reads by.',
    'Skinny-dipper': 'He has nothing to put on, and he will not come out until you have gone.',
    Castaway: 'He has a whole island to himself and would swap it for a plank.',
    Siren: 'Everybody who has heard her sing has steered straight at the rocks.',
    Mutiny: 'Everybody on board has agreed to it. Only the captain has not been asked.',
    Tattoo: 'It hurts for an hour, it is spelled wrong, and you have it until you die.',
    Seasickness: 'There is one sure cure for it. Go and stand under a tree.',
    Longing: 'The further you sail from home, the more of it there is on board.',
    'The horizon': 'You can see it from anywhere, and you have never been any closer.',
    Mast: 'It was a tree once. Now it stands in a boat with a sheet on, and sways more than it ever did.',
    'Signal flag': 'It only talks when it blows, and only to people who are too far away to hear.',
    'Lead line': 'Every time somebody wants to ask it something, he throws it away.',
    Wireless: 'Turn the knob, and there is somebody in the box. Say thank you, and he cannot hear it.',
    Passenger: 'He has paid to be here, and nobody can tell him for how long.'
  },
  PAIR: {
    'Tide+Tide pool': 'It comes to fetch what it forgot, and forgets a crab instead.',
    'Foam+Tide': 'It draws a long white line on the sand and rubs it out again.',
    'Current+Tide': 'They go out together. Only one of them comes back.',
    'Seaweed+Tide': 'It gets to its feet when the water comes in, like somebody in church.',
    'Sideways rain+Tide': 'You cannot get any wetter, so you stay.',
    'Herring+Tide': 'The herring goes out with it and promises to write.',
    'Holiday+Tide': 'You put your blanket above the line of seaweed. So that is what the line was.',
    'Postcard+Tide': 'Gone, stamp and all. It is the first post to leave here since the Saturday.',
    'Tide+Twine': 'You tie it up. It leaves at ten past four all the same.',
    'Bad omen+Tide': 'It goes out with the water, and at a quarter to eleven it is back.',
    'Sea mist+Tide': 'You can hear it coming in. You cannot hear how far.',
    'Sunburn+Tide': 'It is lovely for as long as he stays in. He is still in there.',
    'Swimming trunks+Tide': 'He left them folded at the edge of the water. That was an hour ago.',
    'Tide+Reef': 'The reef disappears. You know it is there, and that is worse.',
    'Tide+Pebble': 'Up the beach and down again. It is a little rounder than this morning.',
    'Tide+Sandbank': 'It goes under. Somebody with a boat will find it for you.',
    'Tide+Rogue wave': 'The tide steps aside and lets it through.',
    'Hurricane+Tide': 'The sea is now in the guest house. Dagny has asked what name it was.',
    'Storm warning+Tide': 'It stops one step higher than usual. Everybody moves their coffee.',
    'The deep+Tide': 'Twelve feet more, says the tide. The deep has not noticed.',
    'Tide+Whirlpool': 'The tide goes round twice and says it has an appointment.',
    'Dead calm+Tide': 'It comes in on tiptoe.',
    'Sea cave+Tide': 'The cave is full until about ten past four.',
    'Fjord+Tide': 'It goes all the way in, has a look at the cows, and comes out again.',
    'Shrimp+Tide': 'Carried in, carried out. The shrimp has stopped unpacking.',
    'Mussel+Tide': 'It opens a crack, has lunch, and shuts.',
    'Starfish+Tide': 'It holds on with four arms. It has found something to wave at.',
    'Swimmer+Tide': 'He swims in with it and tells everybody how fast he was.',
    'Jetty+Tide': 'It climbs four steps up the ladder, as usual.',
    'Raft+Tide': 'Out it goes, with nobody on it. Somebody will stand and wait for it.',
    'Deckchair+Tide': 'The water is up to the stripes. The man in it has not looked up from his book.',
    'Skinny-dipper+Tide': 'It goes out. He would like it to come back.',
    'Bucket and spade+Tide': 'You have moved twelve buckets of it. It has brought all twelve back.',
    'Beach towel+Tide': 'One corner gets wet. You move it. Then it is the other corner.',
    'Light on the rock+Tide': 'The water reaches the doorstep out there. The light goes very fast.',
    'Foam+Skerry': 'A lace collar, until the next wave.',
    'Fjord+Skerry': 'Everybody has to row round it. That is why they are late here.',
    'Seabed+Skerry': 'It has been standing on that the whole time.',
    'Skerry+Sideways rain': 'One side of it gets wet. The sheep know which.',
    'Seagull+Skerry': 'It has been painted white again.',
    'Seal+Skerry': 'It gets up there after a long struggle, and then it needs to lie down.',
    'Skerry+Twine': 'You tie it up properly, so that it will be there in the morning.',
    'Ferry+Skerry': 'It ran aground there once, gently. Nobody got off. They had not been told to.',
    'Motorboat+Skerry': 'He had seen it. He would like that to be quite clear.',
    'Mussel+Skerry': 'It holds on. It has no other plans.',
    'Parasol+Skerry': 'There is nowhere to stick it.',
    'Reef+Skerry': 'One of them is honest about it.',
    'Archipelago+Skerry': 'One more. The man who draws the charts puts down his pen.',
    'Pebble+Skerry': 'The pebble says it used to be that size.',
    'Skerry+Storm warning': 'Nine thousand years in the same place. It will be fine.',
    'Hurricane+Skerry': 'The skerry is still there afterwards. It is very clean.',
    'Dead calm+Skerry': 'Now there are two of them, and one is upside down.',
    'Sea mist+Skerry': 'It was over there. It was definitely over there.',
    'Cliff+Skerry': 'Same family. One of them fell in.',
    'Seaweed+Skerry': 'It has hair now. It takes a thousand years off.',
    'Barnacle+Skerry': 'You put it back. It had not noticed it was gone.',
    'Skerry+Passenger': 'He has never stood on one before. He asks which deck this is.',
    'Holiday+Skerry': 'A week on a rock. By Wednesday you have a favourite side.',
    'Skerry+Skinny-dipper': 'No trunks, no towel, and they have a telescope on the big ship.',
    'Beach towel+Skerry': 'You have reserved it.',
    'Deckchair+Skerry': 'It needs four flat places and has found one.',
    'Sea salt+Skerry': 'It dries on the rock. For a moment it looks as if it is sitting up.',
    'Light on the rock+Skerry': 'The light finds this one, stops, and moves on. It must have been a mistake.',
    'Breeze+Current': 'One says east and one says west. The boat stays at home.',
    'Beach+Breeze': 'The whole beach moves one step to the left.',
    'Breeze+Cliff': 'All the sheep up there turn the same way.',
    'Breeze+Storm warning': 'So it has started, somebody says. That was only the door.',
    'Breeze+Holiday': 'You put your jumper on over your swimming things and call it summer.',
    'Breeze+Passenger': 'He holds on to his hat with both hands, and that is how he drops his ticket.',
    'Breeze+Swimmer': 'He stays in. It is warmer in here, he says.',
    'Breeze+Jetty': 'It creaks as if somebody was coming. Nobody is coming.',
    'Breeze+Sideways rain': 'It was sideways already. Now some of it comes from below.',
    'Breeze+Herring': 'The whole quay knows what is for dinner.',
    'Breeze+Fish and chips': 'The gulls have got the message.',
    'Breeze+Seagull': 'It hangs outside the window without moving a feather, and looks in.',
    'Breeze+Dinghy': 'The dinghy has gone visiting. The knot was yours.',
    'Breeze+Concertina': 'It hums a little by itself. You put it back on the shelf.',
    'Breeze+Longing': 'It smells of somewhere else. You stand there until you are cold.',
    'Breeze+Sail': 'It wants to go somewhere. There is no boat under it.',
    'Breeze+Seashell': 'It whistles. You had not thought there was anybody in.',
    'Breeze+Fjord': 'It comes back out smelling of hay.',
    'Breeze+Swimming trunks': 'They fill up on the line. For a moment somebody is wearing them.',
    'Breeze+Sea salt': 'It blows over the salt for a while. You had expected more. You cannot say why.',
    'Breeze+Tide pool': 'A wrinkle on the water. Four shrimps look up.',
    'Archipelago+Breeze': 'It goes from island to island and is offered coffee on all of them.',
    'Breeze+Grit': 'It is in the butter.',
    'Breeze+Warm rock': 'Now it is a rock.',
    'Breeze+Sunburn': 'Do that again, he says. Do not stop.',
    'Breeze+Sunset': 'Somebody goes in to fetch a jumper.',
    'Breeze+Rogue wave': 'Like blowing at a cow.',
    'Breeze+Hurricane': 'They are related, and only one of them talks about it.',
    'Breeze+The deep': 'They have never heard of wind down there.',
    'Breeze+Dead calm': 'Everybody on board looks up. It was a gull.',
    'Breeze+Sea cave': 'The cave hums. It knows one note, and it knows it very well.',
    'Breeze+Skinny-dipper': 'There goes the seaweed.',
    'Breeze+Sandcastle': 'The flag moves. It is the proudest moment of the day.',
    'Breeze+Parasol': 'It went past at about head height.',
    'Breeze+Deckchair': 'It folded. Nobody had touched it.',
    'Beach towel+Breeze': 'It lands on somebody else. Now you will have to talk to them.',
    'Beach fire+Breeze': 'It has gone out twice. Everybody has explained how it is done.',
    'Breeze+Raft': 'An inch. You all cheer.',
    'Breeze+Light on the rock': 'The light stops. It is waiting to see if anybody came with the wind.',
    'Fjord+Sunshine': 'It shines on one side at a time. The other side has written it down.',
    'Grit+Sunshine': 'It is too hot to stand on. You find that out when you are halfway.',
    'Storm warning+Sunshine': 'Nobody believes it, and out goes the washing.',
    'Seagull+Sunshine': 'It has a shadow now, so you get a warning.',
    'Seal+Sunshine': 'It turns over. That was the whole working day.',
    'Raft+Sunshine': 'There is no shade on a raft. You take turns at being the shade.',
    'Sea glass+Sunshine': "There is a green spot on the wall, and the ship's cat has gone for it twice.",
    'Bad omen+Sunshine': 'It is still there. You only see it better.',
    'Sea cave+Sunshine': 'It comes in for seven minutes a day. Everybody in there knows which seven.',
    'Parasol+Sunshine': 'The shade has moved. It is on the neighbour now.',
    'Sandcastle+Sunshine': 'It dries out nicely, and then a tower goes.',
    'Jetty+Sunshine': 'The planks are hot. You cross them like a wading bird.',
    'Sea salt+Sunshine': 'It glitters, and it lies quite still, like somebody having a picture taken.',
    'Ebb+Sunshine': 'Everything that used to be wet has begun to smell.',
    'Foam+Sunshine': 'Pop. Pop. Pop.',
    'Rogue wave+Sunshine': 'Very beautiful. You ought to be running.',
    'Hurricane+Sunshine': 'Lovely in the middle, for about twenty minutes.',
    'Sunshine+The deep': 'It gets as far as the second floor.',
    'Seaweed+Sunshine': 'It has gone crisp. You put it on the table and say that it was meant to.',
    'Shrimp+Sunshine': 'You have an hour. After that it is easier to move the shop.',
    'Mussel+Sunshine': 'Open. That is a bad sign.',
    'Amber+Sunshine': 'The mosquito looks almost awake.',
    'Holiday+Sunshine': 'Everything is perfect. Somebody asks what there is to do here.',
    'Beach fire+Sunshine': 'You cannot see the flames in this light. Somebody has just found them.',
    'Beach towel+Sunshine': 'Dry, and as stiff as a door.',
    'Sunshine+Swimming trunks': 'They have shrunk, he says. It must be the sun.',
    'Jellyfish+Sunshine': 'Only a wet patch is left on the sand. The patch still stings.',
    'Herring+Sunshine': 'The cat has noticed. The cats on the next island are looking at a boat.',
    'Light on the rock+Sunshine': 'You cannot tell from here if it is on. It is on.',
    'Dead calm+Wave': 'Just the one. They talk about it on board until supper.',
    'Sandbank+Wave': 'It trips.',
    'Seabed+Wave': 'From down there it looks as if somebody is shaking out the ceiling.',
    'Archipelago+Ocean': 'It counts them every night. There is always one missing.',
    'Fjord+Ocean': 'It is the same water, with better manners.',
    'Ocean+Sea mist': 'The ocean has gone. You can hear it breathing, quite close.',
    'Ocean+Sideways rain': 'It does not get any fuller.',
    'Ocean+Raft': 'A great deal of sea, and five logs.',
    'Dinghy+Ocean': 'You can still see the shop. Then you cannot.',
    'Oars+Ocean': 'You row for an hour and turn round. There is the jetty.',
    'Ocean+Old boot': 'Somewhere out there is the right one.',
    'Ebb+Wave': 'It has to walk for half an hour before there is anybody to splash.',
    'Deckchair+Wave': 'It went out folded and came back open.',
    'Jellyfish+Wave': 'Somebody got that in the face. You do not look to see who.',
    'Shrimp+Wave': 'Ten legs, and none of them is touching the ground.',
    'Mussel+Wave': 'Four million of these so far. Still closed.',
    'The deep+Wave': 'What a fuss they make up there, says the deep.',
    'Ocean+Sandcastle': 'You may want to build that a little further up.',
    'Jetty+Ocean': 'It goes out forty feet. That leaves some.',
    'Ocean+Swimming trunks': 'He jumps in, and they stay on. There is a gull watching them.',
    'Tide pool+Wave': 'Moving day again. Everybody in there gets a new neighbour.',
    'Sea salt+Wave': 'It has gone home.',
    'Rogue wave+Wave': 'The small one stands behind the big one and makes faces.',
    'Sea cave+Wave': 'Boom, says the cave, and then it thinks of something to add.',
    'Fjord+Wave': 'By the time it reaches the farms at the end it is only being polite.',
    'Seashell+Wave': 'The wave takes it back. It was a loan.',
    'Seaweed+Wave': 'It bows to the left. It bows to the right. It is a long evening.',
    'Holiday+Wave': 'It took the whole picnic and left you the lid.',
    'Skinny-dipper+Wave': 'It lifts him up, so that everybody can see.',
    'Beach towel+Wave': 'It weighs three times as much and dries nothing.',
    'Beach fire+Wave': 'A long hiss in the dark, and then somebody says well.',
    'Bucket and spade+Wave': 'You dig. It fills it in. You dig. It will soon be dinner.',
    'Seagull+Wave': 'It sits on top, goes up and down, and thinks about chips.',
    'Light on the rock+Wave': 'It goes right up the wall out there. Somebody slams a window.',
    'Ocean+Sea salt': 'You put a spoonful back. It makes no difference, and you feel better.',
    'Ocean+Tide pool': 'It gets that piece back. It had been looking for it.',
    'Ocean+Warm rock': 'Somebody was lying on that.',
    'Ocean+Pebble': 'Plop. That one will be back in four thousand years.',
    'Ocean+Seashell': 'You hold it to your ear. The sea is in there. It is also out here.',
    'Ocean+Swimmer': 'He gets smaller and smaller. From time to time he waves.',
    'Beach towel+Ocean': 'You have tried to dry the sea. It kept the towel.',
    'Bucket and spade+Ocean': 'You work out how many buckets it would take. Then you sit down.',
    'Light on the rock+Ocean': 'Two short, one long. You look round. It must mean somebody else.',
    'Warm rock+Warm rock': 'You try the one and then the other, and end up on the first.',
    'Beach+Warm rock': 'There is one good rock on the whole beach, and somebody on it.',
    'Herring+Warm rock': 'Cooking, very slowly, on one side.',
    'Pebble+Tide pool': 'Plop. Four shrimps move house.',
    'Mussel+Pebble': 'It cannot get that one in. Something smaller, then.',
    'Sandbank+Swimmer': 'He stands up in the middle of the fjord. It makes an impression.',
    'Cod+Tide pool': 'It can turn round in there, if it does it in three goes.',
    'Seagull+Tide pool': 'There were four shrimps in there.',
    'Grit+Sea salt': 'You will be sorting that for the rest of the week.',
    'Sea salt+Swimmer': 'He has had enough of that for one morning, he says, and spits.',
    'Archipelago+Jetty': 'Every island wants one. They have rowed out to vote on it, and there is nowhere to land.',
    'Skinny-dipper+Warm rock': 'Ow. Then nothing. Then a long sigh.',
    'Deckchair+Warm rock': 'Nobody has ever needed both.',
    'Tide pool+Tide pool': 'They compare shrimps.',
    'Swimmer+Tide pool': 'Four strokes and he is across. He turns round and does it again.',
    'Skinny-dipper+Tide pool': 'It hides him up to the knees.',
    'Bucket and spade+Tide pool': 'Everybody in there has been moved, given a name and put back.',
    'Humpback+Tide pool': 'The nose fits. It says thank you, that will do.',
    'Octopus+Tide pool': 'By the evening it has sorted the others by size.',
    'Sea salt+Sea salt': 'They stand very close together and say nothing.',
    'Sea salt+Sunburn': 'You can hear it from here.',
    'Sea salt+Sideways rain': 'You run out with your arms round it. There is less of it when you get in.',
    'Light on the rock+Sea salt': 'The light finds the salt and stays there. It is quite a while before it moves.',
    'Cod+Sea salt': 'It will keep until Easter now. The cod does not see the point.',
    'Fish and chips+Sea salt': 'A little more. A little more. Now it is ruined.',
    'Icicle+Sea salt': 'You turn round, and there is a puddle with a taste.',
    'Archipelago+Archipelago': 'Now there are two lists for the boat.',
    'Archipelago+Swimmer': 'He swims from one to the next. His clothes are on the first.',
    'Archipelago+Sea mist': 'It is said to be here somewhere.',
    'Archipelago+Ferry': 'It would have stopped at all of them. The timetable is still up on every jetty.',
    'Beach+Grit': 'You have put it back. That is more than most people do.',
    'Gale+Grit': 'It takes the paint off the door.',
    'Grit+Swimming trunks': 'You will find out on the way home.',
    'Beach towel+Grit': 'You shake it out. Everybody on your left gets up.',
    'Boat engine+Grit': 'It coughs once. It takes nearly a minute.',
    'Grit+Shrimp sandwich': 'It crunches. They say that is the shell.',
    'Passenger+Warm rock': 'That was your place.',
    'Sunburn+Warm rock': 'He lies down. He gets up again, much faster.',
    'Holiday+Warm rock': 'You close your eyes for a moment, and it is Thursday.',
    'Sideways rain+Warm rock': 'Everybody has gone in. It goes on being warm for a while, for nobody.',
    "Ship's cat+Warm rock": 'There is one dry warm place on this coast, and there is a cat on it.',
    'Walrus+Warm rock': 'There was room for four.',
    'Fine weather+Fine weather': 'Two days in a row. People go out and paint things.',
    'Fine weather+Reef': 'You can see all the way down to it. You can also see whose boats they were.',
    'Dead calm+Gale': 'One of them has to leave. You would not put money on the calm.',
    'Gale+Passenger': 'He leans on it with his arms out, laughing, and then it stops.',
    'Gale+Seagull': 'It flies as hard as it can, slowly backwards.',
    'Gale+Fish and chips': 'You still have the paper.',
    'Gale+Twine': 'It was a good knot. It was the post that gave way.',
    'Deckchair+Gale': 'It goes along the beach on its own four legs, snapping.',
    'Sea mist+Passenger': 'He says that there must be a wonderful view.',
    'Reef+Sea mist': 'There is a bump. So this is where it was.',
    'Sea mist+Sunset': 'It went down somewhere in there. People clap, to be on the safe side.',
    'Boat engine+Dead calm': 'It starts on the ninth pull, and three islands know who it is.',
    'Concertina+Dead calm': 'Nobody had asked for a tune, and there is nowhere to go.',
    'Seagull+Waterspout': 'In at the bottom and out at the top, still talking.',
    'Swimmer+Waterspout': 'He comes down on the other side of the fjord, still doing the breaststroke.',
    'Gale+Hammock': 'Twice round the posts, with somebody in it.',
    'Ferry+Gale': 'Cancelled, says the board. Everybody nods. It is good to have a reason.',
    'Gale+Tall ship': 'Two hundred ropes, and all of them want something.',
    'Gale+Sailing boat': 'Nobody on board had asked to go this fast.',
    'Rogue wave+Tall ship': 'Up, and up, and for a moment they can all see home.',
    'Gale+Skinny-dipper': 'He has nothing left that it could take.',
    'Fine weather+Oilskins': 'Nobody puts them away. That is how you get rain.',
    'Gale+Pebble': 'It rolls over and faces the other way.',
    'Gale+Swimmer': 'Refreshing, he says. You have to read his lips.',
    'Gale+Sandcastle': 'By lunch it is a hill.',
    'Gale+Parasol': 'Half the beach is running after it. It is winning.',
    'Gale+Swimming trunks': 'They were last seen over the church.',
    'Gale+Jetty': 'Four planks shorter. You will find out which four.',
    'Captain+Gale': 'A bit of wind, he says. He has tied himself to something.',
    'Gale+Holiday': 'You play cards. There is a card missing.',
    'Gale+Light on the rock': 'Everything on this coast is rattling, except the light.',
    'Fine weather+Sunset': 'People who never speak are standing next to each other, not speaking.',
    'Fine weather+Rogue wave': 'Nobody is looking that way.',
    'Fine weather+Storm warning': 'You have until three.',
    'Fine weather+Swimming trunks': 'There are more knees out there than anybody was ready for.',
    'Deckchair+Fine weather': 'It takes you twenty minutes to put it up. Then there is a cloud.',
    'Captain+Fine weather': 'He does not trust it.',
    'Fine weather+Fisherman': 'Too bright, he says. Yesterday it was too dark.',
    'Fine weather+Motorboat': 'There goes the quiet.',
    'Hurricane+Hurricane': 'They have been introduced. They are using first names.',
    'Holiday+Hurricane': 'You can ask for your money back at the office. There is no office.',
    'Hurricane+Passenger': 'He looks it up in the programme. Day nine, it says. Fresh air on deck.',
    'Beach towel+Hurricane': 'That place was reserved, somebody shouts after it.',
    'Holiday+Storm warning': 'You look at the sky. You think about what you have paid.',
    'Captain+Storm warning': 'He has a knee that told him yesterday.',
    'Storm warning+Storm warning': 'Six men on the quay look up and say nothing.',
    'Storm warning+Passenger': 'It looks fine to him. He is on his way out with the deckchair.',
    'Dead calm+Dead calm': 'You can hear somebody chewing on the other side of the fjord.',
    'Dead calm+Rower': 'He goes past the sailing boats. He is taking his time about it.',
    'Dead calm+Pebble': 'Seven jumps. Nobody saw it.',
    'Dead calm+Sail': 'It hangs there like washing.',
    'Net+Sea glitter': 'It was full until you pulled it up.',
    'Sea mist+Swimmer': 'He shouts that it is lovely. You cannot tell from where.',
    'Rower+Sea mist': 'He is looking the wrong way in any case.',
    'Jetty+Sea mist': 'You walk out on it and count the planks. You turn round early.',
    'Sea mist+Seagull': 'You can hear it. It can see your sandwich.',
    'Cliff+Sea mist': 'Stop there. That will do.',
    'Light on the rock+Sea mist': 'The light is all you can see. It looks as if it has come closer.',
    'Parasol+Sideways rain': 'It keeps one elbow dry.',
    'Beach fire+Sideways rain': 'You go on blowing long after it has gone out.',
    'Sandcastle+Sideways rain': 'The moat works at last.',
    'Postcard+Sideways rain': 'The ink runs. All you can read is: wish you were.',
    'Sideways rain+Umbrella drink': 'The little umbrella has never had to do this before.',
    'Rogue wave+Rogue wave': 'You have climbed up on the counter. That was sensible.',
    'Rogue wave+Sandcastle': 'What sandcastle?',
    'Fisherman+Rogue wave': 'Nobody believes him, and for once it really was that big.',
    'Ebb+Passenger': 'He asks where you have put the water.',
    'Dinghy+Ebb': 'It is lying on its side in the mud. You will be leaving at half past nine.',
    'Ebb+Ebb': 'It goes so far out that a man finds his watch. It says four minutes past two.',
    'Ebb+Swimmer': 'He lies on his stomach in four inches of water and goes on swimming.',
    'Ebb+Jetty': 'The ladder stops halfway. The crabs down there look up.',
    'Ebb+Mussel': 'Closed until further notice.',
    'Cod+Ebb': 'It had not looked at the tide table.',
    'Ebb+Sandcastle': 'You have been given six more hours. There are plans for a cathedral.',
    'Ebb+Light on the rock': 'The water draws back. A door opens a crack out there, and shuts again.',
    'Current+Raft': 'You are making good speed towards something.',
    'Current+Rubber duck': 'There it goes past the window, for the second time. It looks well.',
    'Current+Message in a bottle': 'It is on its way. The current will not say where.',
    'Dinghy+Whirlpool': 'You row and row. The view is good, and you get all of it.',
    'Compass+Whirlpool': 'North. North. North. North.',
    'Passenger+Whirlpool': 'He asks where the queue starts.',
    'Whirlpool+Whirlpool': 'One turns left and one turns right. A gull is sitting between them, quite still.',
    'The deep+The deep': 'Something down there turned over.',
    'Rubber duck+The deep': 'It comes straight up again. It does not want to talk about it.',
    'Captain+The deep': 'Not yet, he says.',
    'Doubloon+The deep': 'You used to have a doubloon.',
    'Foam+Foam': 'You turn round to show somebody, and it has gone.',
    'Spray+Spray': 'You take a step back. You have never liked getting wet.',
    'Spray+Passenger': 'He stood well back. It had been waiting for somebody to stand there.',
    'Beach+Sandbank': 'The water between them is exactly as deep as your boots, and a little more.',
    'Beach+Seaweed': 'Somebody rakes it away at five. It is back at six.',
    'Beach+Storm warning': 'Everybody packs up, apart from a father with a spade.',
    'Beach+Dead calm': 'You can hear somebody turn a page.',
    'Cliff+Fjord': 'There is a farm halfway up. Nobody remembers how they got the cow there.',
    'Sea cave+Passenger': 'He shouts his own name. The cave gets it slightly wrong.',
    'Beach+Blizzard': 'He has it in writing that this is the season.',
    'Cliff+Puffin': 'It lives in there, behind the third door from the left.',
    'Anchor+Seabed': 'It has arrived.',
    'Beach+Beach': 'Twice as far to the water.',
    'Beach+Sandcastle': 'Everybody walks round it. One small brother does not.',
    'Beach+Parasol': 'It goes in at the fifth try and leans towards the neighbours.',
    'Beach+Humpback': 'Everybody comes with buckets. It takes all night, and it goes well.',
    'Beach+Seal': 'Nobody has noticed that one of them is a seal.',
    'Beach+Jellyfish': 'Somebody pokes it with a stick. Somebody always does.',
    'Beach+Iceberg': 'The water is a little colder than he was promised.',
    'Beach+Doubloon': 'Every man on the beach puts his foot down at the same time.',
    'Beach+Pebble': 'You will never find that one again.',
    'Beach+Sea mist': "You have found your towel. It is somebody else's.",
    'Cliff+Sunset': 'Everybody is standing a little too close to the edge.',
    'Cliff+Swimmer': 'He looks down. It is probably too cold today, he says.',
    'Fjord+Fjord': 'They want to know which one is on the postcards.',
    'Fjord+Swimmer': 'Eight degrees. In August it is also eight degrees.',
    'Fjord+Sea serpent': 'Seen there every time the guest house has a room free.',
    'Sea cave+Sea cave': 'They say the same thing to each other. One of them is slightly late.',
    'Sea cave+Storm lantern': 'You hold it up. A number of things in there close their eyes.',
    'Sandbank+Sandbank': 'They have changed places. You were looking straight at them.',
    'Ferry+Sandbank': 'It is aground. Nobody on board could see any difference.',
    'Reef+Reef': 'They wait together. It passes the time.',
    'Ferry+Reef': 'The captain has written it down as a stop.',
    'Reef+Sea chart': 'Somebody has drawn that one in afterwards, in a shaky hand.',
    'Rescue+Skinny-dipper': 'They have brought a blanket. They have also brought everybody else.',
    'Swimmer+Polar bear': 'He had no idea that he could swim like that. Nor had the bear.',
    'Deckchair+Holiday': 'You sat down in it on the first day. You will be asking for help on the last.',
    'Holiday+Raft': 'It was cheap. You can see why.',
    'Parasol+Passenger': 'He lies in the shade, all of him except the feet.',
    'Herring+Passenger': 'It looks at him for so long that he puts down his fork.',
    'Sea chart+Passenger': 'He is holding it upside down. Nobody has the heart to tell him.',
    'Midnight sun+Passenger': 'He has gone to bed four times, so as not to miss breakfast.',
    'Coconut+Passenger': 'He has been at it for an hour with a pair of nail scissors.',
    'Sunset+Sunset': 'Twice in one evening. People are cooking a second dinner.',
    'Beach fire+Sunset': 'Somebody has brought a guitar. It is too late to leave.',
    'Skinny-dipper+Sunset': 'At last it is getting dark, he says.',
    'Jetty+Sunset': 'You sit on the end with your feet hanging. The shop can wait.',
    'Seagull+Sunset': 'It flies across at exactly the right moment, and then it shouts.',
    'Light on the rock+Sunset': 'It comes on before the sun has quite finished. It has never been late.',
    'Sunburn+Swimmer': 'He goes in with a hiss.',
    'Beach towel+Sunburn': 'Do not rub. He rubbed.',
    'Sunburn+Sunburn': 'It is peeling. There is another one underneath.',
    'Holiday+Holiday': 'You have been away so long that nobody knows who has the key.',
    'Passenger+Passenger': 'They have the cabins next to each other. So had their grandfathers.',
    'Passenger+Swimmer': 'Is it cold, asks one. Lovely, says the other. They both know.',
    'Bucket and spade+Passenger': 'He says it is for the children. He has come alone.',
    'Seagull+Passenger': 'He had a sausage.',
    'Light on the rock+Passenger': 'He draws it in his diary. In the drawing somebody is standing on the step.',
    'Lutefisk+Passenger': 'He asks what it was before. You tell him. He asks why.',
    'Swimmer+Swimmer': 'They race each other back to the towels.',
    'Beach fire+Swimmer': 'He stands so close to it that he steams.',
    'Swimmer+Swimming trunks': 'He gets into them under a towel. It takes a quarter of an hour.',
    'Seal+Swimmer': 'It swims round him twice and leaves. He feels judged.',
    'Jetty+Swimmer': 'One toe. Then the ladder. Then a long speech about the temperature.',
    'Seaweed+Swimmer': 'Something touched his leg. You did not know he could run on water.',
    'Plankton+Swimmer': 'He has swallowed about nine thousand of them. So clean here, he says.',
    'Light on the rock+Swimmer': 'He got as far as the rock. A dry towel lay ready for him. He saw nobody.',
    'Beach towel+Skinny-dipper': 'Thank you, he says. Thank you. Thank you.',
    'Skinny-dipper+Skinny-dipper': 'They are looking each other very firmly in the eyes.',
    'Skinny-dipper+Swimming trunks': 'A bit late for that.',
    'Seaweed+Skinny-dipper': 'It is the best offer he has had all day.',
    'Ferry+Skinny-dipper': 'All the passengers have gone to the same side. It leans.',
    'Sea urchin+Skinny-dipper': 'He sat down.',
    'Eider+Skinny-dipper': 'Ooh, says the eider.',
    'Skinny-dipper+Spyglass': 'Give that here.',
    'Postcard+Postcard': 'Wish you were here, says one. Wish you were here, says the other.',
    'Light on the rock+Twine': 'You throw one end across. It lies there on the rock. Nobody picks it up.',
    'Sandcastle+Seagull': 'It lands on the tallest tower. There are three towers now.',
    'Sandcastle+Sandcastle': 'War. It lasts until somebody is called in for dinner.',
    'Driftwood+Sandcastle': 'It has a drawbridge now. You have to know the word.',
    'Sandcastle+Seashell': 'The seashell is the queen. You were supposed to know that.',
    'Bucket and spade+Bucket and spade': 'Two fathers. They will not be finished before dark.',
    'Beach fire+Beach fire': 'You stand in between. For once you are warm on both sides.',
    'Beach fire+Beach towel': 'You turned your back on it for a second.',
    'Beach fire+Driftwood': 'It goes on burning. Nobody has to go home yet.',
    'Deckchair+Deckchair': 'They have got hold of each other. Do not put your hand in.',
    'Beach towel+Deckchair': 'It is yours until somebody gets up even earlier.',
    'Captain+Deckchair': 'He goes down with it.',
    'Deckchair+Iceberg': 'You move it a little to the left. That is better.',
    'Beach towel+Beach towel': 'They were both here first.',
    'Swimming trunks+Swimming trunks': 'His grandfather packed two pairs, in case it turned out to be three weeks.',
    'Light on the rock+Light on the rock': 'Two short, one long. Two short, one long. Nobody has answered yet.',
    'Light on the rock+Lighthouse keeper': 'That one is not his, he says. He says it quite quietly.',
    'Light on the rock+Storm lantern': 'You hold it up in your window. The light out there stops dead.',
    'Light on the rock+Spyglass': 'A very clean doorstep, and a broom that somebody has just put down.',
    'Foghorn+Light on the rock': 'The light stops, as if somebody needed both hands for their ears.',
    'Light on the rock+Message in a bottle': 'It floats past the rock. The light follows it for as long as it can.',
    'Driftwood+Light on the rock': 'It drifts over to the rock. In the morning it has been stacked by length.',
    'Coconut+Seagull': 'It drops it on the rocks from a great height. The rocks have a dent now.',
    'Doubloon+Seagull': 'The gull bites it. It is real.',
    'Diver+Octopus': 'It would like to know how the helmet comes off.',
    'Diver+Diver': 'They talk with their hands. One of them is telling a very long story.',
    'Fisherman+Seagull': 'They have breakfast together. Only one of them was asked.',
    'Lutefisk+Lutefisk': 'They wobble in time.',
    'Humpback+Plankton': 'It opens its mouth and goes for a walk.',
    'Seashell+Seashell': 'One at each ear. Now it is coming from both sides.',
    'Captain+Seashell': 'He listens. He nods. He gives it back without a word.',
    'Seaweed+Passenger': 'He puts it on his face. There is a picture of it in the brochure.',
    'Barnacle+Barnacle': 'Neighbours for thirty years. They have never met.',
    'Barnacle+Tall ship': 'It is coming along. It has not asked where.',
    'Oyster+Passenger': 'He chewed it.',
    'Oyster+Oyster': 'Neither of them wants to be the first to open.',
    'Oyster+Pearl': 'The oyster looks at it for a long time. They grow up so fast.',
    'Lime+Oyster': 'It twitched. You both pretend that it did not.',
    'Pearl+Seagull': 'Swallowed. You will have to follow that bird.',
    'Starfish+Starfish': 'They lie down side by side. That took them most of the week.',
    'Coral+Passenger': 'He wants to take a piece of it home. It already has a piece of him.',
    'Amber+Amber': 'Two mosquitoes. They were on their way to the same party.',
    'Amber+Beach fire': 'It burns, and it smells of church. You put it out quickly.',
    'Herring+Seal': 'There was a herring. There was a second herring.',
    'Seagull+Seagull': 'Nobody can remember what the quarrel was about, and they do not stop for that.',
    'Fish and chips+Seagull': 'You had it in your hand.',
    'Driftwood+Seagull': 'It sits down on it and sails off, like somebody going to work.',
    'Puffin+Puffin': 'They have landed on each other.',
    'Jellyfish+Jellyfish': 'No brain, no heart, and they get on very well.',
    'Jellyfish+Swimmer': 'It was an accident on both sides.',
    'Octopus+Octopus': 'Sixteen arms. It is hard to say who is winning.',
    'Captain+Octopus': 'It has shaken his hand six times, and now it has his watch.',
    'Lobster+Lobster': 'They shake hands. Now they are waiting for somebody to help them.',
    'Hermit crab+Hermit crab': 'They have swapped houses. They both think they got the better one.',
    'Dinghy+Humpback': 'It came up right underneath you. It put you down again very carefully.',
    'Dolphin+Harpoon': 'Put that down.',
    'Fishwife+Seagull': 'The gull asks her to keep her voice down.',
    "Seagull+Ship's cook": 'It is chicken today, he says. He has never said that before.',
    'Dinghy+Iceberg': 'It has right of way.',
    'Coconut+Coconut': 'Clop, clop, clop. Everybody looks round for the horse.',
    'Beach fire+Icicle': 'The icicle goes, and it takes most of the fire with it.',
    'Icicle+Sunburn': 'He closes his eyes. The icicle does not last long.',
    'Net+Net': 'Twice as many holes.',
    'Net+Swimmer': 'You throw him back. He was too small.',
    'Lobster pot+Passenger': 'He got in without any trouble. Now he asks about the other thing.',
    'Knot+Swimming trunks': 'Those are never coming off again.',
    'Treasure map+Treasure map': 'Now there are two crosses, and you trust nobody.',
    'Fishwife+Foghorn': 'You can hear every door on the quay being shut.',
    'Seagull+Twine': 'One end is inside the gull. There is a good deal still to come.',
    "Ship's cat+Twine": 'Nobody will be tying anything up today.',
    'Boat engine+Rower': 'He says he does it for the exercise. He looks at it for a long time.',
    'Anchor+Raft': 'It is a good anchor. It was a good raft.',
    'Anchor+Anchor': 'Nobody is going anywhere.',
    'Anchor+Rubber duck': 'It looks down at the anchor. It looks up at you.',
    'Fishing rod+Fishing rod': 'They have caught each other.',
    'Fishing rod+Tide pool': 'They can see you. This is not fair on anybody.',
    'Fishing rod+Swimmer': 'It is a big one. It says ow.',
    'Old boot+Old boot': 'Two left ones.',
    'Motorboat+Oars': 'He has a pair on board. He does not like to talk about why.',
    'Motorboat+Rower': 'The wash nearly tipped him over. They both waved.',
    'Rubber duck+Rubber duck': 'Twenty-nine thousand nine hundred and ninety-eight to go.',
    'Captain+Rubber duck': 'He salutes it. He says it kept its head in the storm.',
    'Barrel+Barrel': 'They roll. You run.',
    'Boat engine+Boat engine': 'Eighteen pulls.',
    'Ferry+Ferry': 'They lie side by side and wait for each other to go first.',
    'Seagull+Submarine': 'It was standing on it. It took a while to notice.',
    'Submarine+Submarine': 'Each of them heard something. Neither of them has said so.',
    'Skerry+Tugboat': 'Full steam since Monday. The skerry is flattered.',
    'Compass+Compass': 'Each of them thinks that the other one is north.',
    'Compass+North Pole': 'It spins round once and sits down. Its work is done.',
    "Seagull+Ship's biscuit": 'It flew off with it, lower and lower.',
    "Ship's biscuit+Ship's biscuit": 'You knock them together. There are sparks.',
    'Bad omen+Bad omen': 'Some say that two of them cancel out. They say it from the quay.',
    'Concertina+Concertina': 'They breathe in at the same time. The room gets smaller.',
    'Fisherman+Seal': 'They want the same fish. Neither of them has blinked since noon.',
    'Sailor+Swimmer': 'The sailor watches from the rail. People do that on purpose, he says.',
    'Sailor+Seasickness': 'Thirty years, he says. Every single time.',
    'Fish soup+Seasickness': 'Please take that away.',
    'Fishwife+Fishwife': 'Three parishes.',
    'Fish story+Shrimp': 'The second time he told it, it had teeth.',
    'Fish story+Fish story': 'There is no room in here for both of them.',
    'Buccaneer+Cabin boy': 'The boy asks if there will be more about parrots.',
    'Customs officer+Smuggler': 'They went to school together. It is a long silence.',
    'Customs officer+Ghost ship': 'Nobody had anything to declare.',
    'Castaway+Coconut': 'That one is Harald. They are not speaking.',
    'Castaway+Castaway': 'Both of them look past the other one for a boat.',
    'Parrot+Parrot': 'One word, back and forth, since Tuesday.',
    'Concertina+Seagull': 'It thinks it has heard a relative.',
    'Polar bear+Polar explorer': 'Only one of them has brought lunch.',
    'Lighthouse keeper+Midnight sun': 'He has gone up all the same. He is standing there with a match.',
    'Draugen+Passenger': 'He waved. Oh no. He waved.',
    'Bad omen+Passenger': 'He finds it charming.',
    'Fishwife+Siren': 'The siren gave up first.',
    'A reply+Message in a bottle': 'It is Friday by now.',
    'Longing+Longing': 'Worst on Sundays.',
    'Light on the rock+Longing': 'Two short, one long, a good deal slower than usual.',
    'Farewell+Farewell': 'You have said goodbye twice. You are both still standing there.',
    'Captain+Edge of the world': 'He turns the ship round very slowly, so that nobody wakes up.',
    'Edge of the world+Passenger': 'He asks if there is a railing.',
    'Wireless+Fishwife': 'The other end has asked if she could move further away.',
    'Wireless+Shanty': 'The weather ship has asked for it again. They only had the end of it.',
    'Pilot+Skerry': 'He steers round it with his hands in his pockets.',
    'Pilot+Pilot': 'After you, says the first. They have been in the doorway since breakfast.',
    'Captain+Return ticket': 'He turns it over and gives it back. He has never seen one used.',
    'Return ticket+Return ticket': 'Now you can come back twice. You have not left yet.',
    'Passenger+Word from land': 'He asks if it said anything about breakfast.',
    'Word from land+Fishwife': 'Now the next three islands have heard it as well. They have asked what it was.',
    'Lead line+The deep': 'You run out of line. The one who is holding it does not say anything for a while.',
    'Log line+Whirlpool': 'You have run out of knots, and you are where you were.',
    'Cabin boy+Mast': 'He has gone up. He has not said how he means to get down.',
    'Weather forecast+Sideways rain': 'Fine, light breeze. He holds it over his head.',
    'Tide table+Dead calm': 'It says that the tide has turned. The water has not been told.',
    'Signal flag+Smuggler': 'It says that he has nothing to declare. Nobody had asked.',
    'Sonar+Cod': 'It turned round to see who had asked.',
    'Calculating machine+Fish story': 'It has asked to see the fish.',
    'Lamp oil+Ghost ship': 'All the lamps are lit in there. Somebody has been round with a can.'
  },
  DEEDS: [
    ['Over the side', 'You threw something away on purpose and came back for it.', S => Object.keys(S.was).length >= 1],
    ['Man overboard', 'You put a passenger in the net. He says that it was included.', S => S.was['Passenger']],
    ['Shipping forecast', 'You asked for a breeze. It has got a little out of hand.', S => has(S, 'Gale', 'Hurricane', 'Rogue wave', 'Waterspout')],
    ['A day at the beach', 'Sunburn, jellyfish, sea urchin and seagull. He says that it was worth the money.', S => has(S, 'Sunburn', 'Jellyfish', 'Sea urchin', 'Seagull')],
    ['Size nine', 'Somebody bought the boot. He did not ask about the other one.', S => S.sold['Old boot']],
    ['Low season', 'You have sold a holiday, and also the rain that belongs to it.', S => S.sold.Holiday && S.sold['Sideways rain']],
    ['Two of a kind', 'You have sold swimming trunks, and also a man who badly needed them.', S => S.sold['Skinny-dipper'] && S.sold['Swimming trunks']],
    ['Local specialities', 'Stockfish, lutefisk, pickled herring, cod liver oil. The passenger has asked if there is another menu.', S => has(S, 'Stockfish', 'Lutefisk', 'Pickled herring', 'Cod liver oil')],
    ['A spoonful a day', 'Three bottles of cod liver oil sold. Three children know where you live.', S => S.sold['Cod liver oil'] >= 3],
    ['Somebody paid for it', 'You sold seasickness over the counter, to a grown person, for money.', S => S.sold.Seasickness],
    ['No pets', 'There is an animal in the guest house. Dagny paid for it herself.', S => ['Seal', 'Puffin', 'Cormorant', 'Eider', 'Otter', 'Octopus', 'Hermit crab', 'Sea turtle', 'Dolphin', 'Parrot', "Ship's cat", 'Fiddler crab'].some(x => S.folk.dagny.bag.includes(x))],
    ['An insult', 'You sold something warm to a woman who swims between ice floes.', S => S.folk.edel.bag.some(x => BY[x] && BY[x].tags.includes('warm'))],
    ['Regards from her mother', 'You sold a pirate of ten something for the bath. She paid, and she will remember it.', S => ['Beach towel', 'Rubber duck', 'Foam'].some(x => S.folk.petra.bag.includes(x))],
    ['Career guidance', 'Petra is ten. She now owns two things that no pirate can do without.', S => ['Cutlass', 'Parrot', 'Treasure map', 'Doubloon', 'Spyglass', 'Wooden leg', 'Buccaneer', 'Sea chest'].filter(x => S.folk.petra.bag.includes(x)).length >= 2],
    ['Wrong direction', 'You sold a diver something that floats.', S => S.folk.sigge.bag.some(x => BY[x] && BY[x].tags.includes('float'))],
    ['Just in case', 'You sold the boat builder something to hold on to. He put it under his bed.', S => ['Lifebuoy', 'Lifeboat'].some(x => S.folk.odd.bag.includes(x))],
    ['She knew', 'You sold Tordis a bad omen. She had the money ready.', S => S.folk.tordis.bag.includes('Bad omen')],
    ['He had a name', 'You sold the marine biologist his lunch. He had known it since it was small.', S => ['Herring', 'Shoal', 'Cod', 'Flounder', 'Eel', 'Lobster', 'Mussel', 'Oyster', 'Shrimp', 'Salmon', 'Flying fish', 'Swordfish'].some(x => S.folk.ulrik.bag.includes(x))],
    ['The quiet coast', 'You sold Aslak something loud. He thanked you. You could hardly hear it.', S => S.folk.aslak.bag.some(x => BY[x] && BY[x].tags.includes('loud'))],
    ['It was out there again', 'You sold Aslak the light on the rock. In the evening he had put it back.', S => S.folk.aslak.bag.includes('Light on the rock')],
    ['A little late', 'You sold Skipper Bull something that shows the way.', S => ['Compass', 'Sea chart'].some(x => S.folk.bull.bag.includes(x))],
    ['Proofreading', 'You sold something with letters in it to a man who cannot spell.', S => ['Postcard', 'Sea chart', 'Logbook', 'Message in a bottle', 'A reply', 'Tattoo'].some(x => S.folk.baltasar.bag.includes(x))],
    ['Even the cook', 'Isak has bought three meals from you. He eats them behind the ferry.', S => S.folk.isak.bag.filter(x => ['Fish and chips', 'Stockfish', 'Lutefisk', 'Pickled herring', 'Fish soup', 'Shrimp sandwich', 'Packed lunch', 'Fish soup', 'Lobster', 'Oyster', 'Shrimp', 'Mussel', 'Pineapple', 'Lime', "Ship's biscuit"].includes(x)).length >= 3],
    ['Forty a minute', 'You sold Borghild a fish. It was in eight pieces before you had found the change.', S => ['Herring', 'Cod', 'Salmon', 'Flounder', 'Shoal', 'Flying fish', 'Swordfish', 'Eel'].some(x => S.folk.borghild.bag.includes(x))],
    ['Too late for the shade', 'You sold Konrad a sunburn, and after that a parasol.', S => S.folk.konrad.bag.includes('Sunburn') && S.folk.konrad.bag.lastIndexOf('Parasol') > S.folk.konrad.bag.indexOf('Sunburn')],
    ['The wrong ship', 'You sold Maren a ship. She thanked you and went on waiting.', S => ['Tall ship', 'Sailing boat', 'Ferry', 'Ghost ship', 'Ferry', 'Trawler', 'Icebreaker'].some(x => S.folk.maren.bag.includes(x))],
    ['The right one', 'Maren bought a homecoming. It stands in her window and faces the water.', S => S.folk.maren.bag.includes('Homecoming')],
    ['Repeat business', 'First you gave them scurvy. Then you sold them the lime.', S => S.got.Scurvy && S.sold.Lime],
    ['Before and after', 'You have sold a ship, and also what was left of one.', S => (S.sold['Tall ship'] || S.sold['Sailing boat']) && S.sold.Wreck],
    ['Under the counter', 'You sold aquavit. You also sold the man who looks under counters.', S => S.sold.Aquavit && S.sold['Customs officer']],
    ['Shore leave', 'Eight of something strong. The jetty is not as straight as it was.', S => S.news.booze >= 8],
    ['Plenty of water', 'A house has burned down forty steps from the sea.', S => ['borghild', 'aslak', 'petra', 'konrad', 'sigge', 'dagny', 'isak', 'edel', 'bull', 'tordis', 'ulrik', 'baltasar', 'maren', 'odd'].some(p => S.folk[p].home)],
    ['Good Samaritan', 'You put a man on an island and then you sent a boat. He is very grateful.', S => has(S, 'Castaway', 'Rescue')],
    ['One in every harbour', 'Three sweethearts sold. They all had the same letter with them.', S => S.sold.Sweetheart >= 3],
    ['It moved again', 'You have sold the same sandbank four times.', S => S.sold.Sandbank >= 4],
    ['Pen friend', 'Somebody wrote back. It was a Wednesday.', S => S.got['A reply']],
    ['Nearly a pair', 'You have a wooden leg and a left boot. Somewhere there is a man for this.', S => has(S, 'Wooden leg', 'Old boot')],
    ['Too far north', 'An iceberg, a walrus and a polar bear, and you came without gloves.', S => has(S, 'Iceberg', 'Walrus', 'Polar bear')],
    ['Do not wave', 'Draugen, a siren, a sea serpent and a ship with nobody on it. You did not wave.', S => has(S, 'Draugen', 'Siren', 'Sea serpent', 'Ghost ship')],
    ['Always cod', 'You know five ways to get hold of a cod. It has stopped taking it personally.', S => Object.keys(S.mixes).filter(k => R[k] === 'Cod').length >= 5],
    ['Aquarium', 'Twenty things that belong in the sea, on a dry shelf. Two of them are knocking.', S => Object.keys(S.got).filter(x => BY[x] && BY[x].fam === 's_life').length >= 20],
    ['Full harbour', 'Twelve boats. You can walk across the water now, if you jump a little.', S => Object.keys(S.got).filter(x => BY[x] && BY[x].fam === 's_boat').length >= 12],
    ['Following wind', 'Twelve discoveries in a row, and you never touched the oars.', S => S.streak >= 12],
    ['A drop in the ocean', 'A hundred and fifty mixes that came to nothing. The gulls no longer look in to see.', S => S.misses >= 150],
    ['The long way home', 'Ten people gave up on you and left. One of them had rowed for two hours.', S => S.lost >= 10],
    ['Green money', 'A hundred things sold by the sea. Something has begun to grow on your shells.', S => S.sales >= 100],
    ['Buried', 'Two thousand shells at once. You have begun to look at the beach in a new way.', S => S.coins >= 2000],
    ['Nothing more to throw', 'Thirty things over the side. The sea has asked for a break.', S => Object.keys(S.was).length >= 30],
    ['A puddle by the door', 'Somebody came in only to get warm. You did not ask how long he had been cold.', S => S.seen.draug >= 1],
    ['His own hook', 'He has been in four times. He has started hanging up his hat.', S => S.seen.draug >= 4],
    ['Full to the brim', 'You opened the hatch. The sea was already in.', S => S.low.open],
    ['Beachcomber', 'Sixteen lost things came up. You have wrung out every one of them.', S => Object.keys(S.got).filter(x => BY[x] && BY[x].fam === 'lost').length >= 16],
    ['Nobody dusts down there', 'Fourteen things have gone home. There is more room on the bottom now.', S => Object.keys(S.back).length >= 14],
    ['Two short, one long', 'Somebody has been asking every night for a very long time. You answered.', S => S.sib.sea >= 1],
    ['A street in a basket', 'Somebody is walking up and down in it, slowly, with a lamp.', S => S.sib.sea >= 3],
    ['Told on the quay', 'Five stories, all the way to the end. Two of them were even true.', S => ['borghild', 'aslak', 'petra', 'konrad', 'sigge', 'dagny', 'isak', 'edel', 'bull', 'tordis', 'ulrik', 'baltasar', 'maren', 'odd'].filter(p => S.folk[p].step >= 3).length >= 5],
    ['The whole coast', 'Fourteen stories, told to the end. They have started telling yours.', S => ['borghild', 'aslak', 'petra', 'konrad', 'sigge', 'dagny', 'isak', 'edel', 'bull', 'tordis', 'ulrik', 'baltasar', 'maren', 'odd'].every(p => S.folk[p].step >= 3)],
    ['Mind the edge', 'You found the place where the sea runs over. You did not lean out.', S => S.got['Edge of the world']],
    ['A little further off', 'You have the horizon on your shelf. It is also still out there.', S => S.got['The horizon']],
    ['Not a ship', 'Seven men have asked if you are one. You said that you would look into it.', S => S.paper && S.paper.h.pilots],
    ['Named after somebody', 'Five rocks have names. The pilots are delighted.', S => S.paper && Object.values(S.paper.r).filter(Boolean).length >= 5],
    ['They had saved you a sandwich', 'You left somebody lying out there for a hundred and fifty mixes.', S => S.paper && S.paper.sandwich],
    ['Dry socks', 'You rowed straight to the lamp and touched nothing. The pilots say that it cannot be done.', S => S.paper && S.paper.straight],
    ['Four words', 'You have paid for a message of four words. It was a little late.', S => S.place === 'sea' && S.seen.cable],
    ['Of their own accord', 'They rowed home.', S => S.place === 'sea' && S.seen.word]
  ],
  MADE: {
    Gale: 'wind',
    'Fine weather': 'glow',
    Spray: 'rain',
    'Rogue wave': 'quake rain',
    Hurricane: 'wind quake',
    Waterspout: 'wind rain',
    'Sea glitter': 'sparks',
    'Sea mist': 'fog',
    'Sideways rain': 'rain wind',
    Headwind: 'wind',
    Sunset: 'glow',
    'Light on the rock': 'night',
    'Beach fire': 'sparks',
    'Signal flag': 'confetti',
    Iceberg: 'quake',
    Blizzard: 'snow wind',
    'North Pole': 'snow aurora',
    'Midnight sun': 'glow',
    "St Elmo's fire": 'flash flicker',
    'Ghost ship': 'fog flicker',
    'Sea serpent': 'quake',
    Rescue: 'fireworks',
    'Edge of the world': 'quake night',
    Homecoming: 'glow',
    'The horizon': 'glow'
  },
  ONE: {
    Tide: ['Ebb'],
    Sunshine: ['Sunset'],
    Skerry: ['Reef'],
    Cliff: ['Pebble'],
    Grit: ['Pearl'],
    'Sea glitter': ['Plankton'],
    Seashell: ['Hermit crab'],
    Sandcastle: ['Grit'],
    Raft: ['Driftwood'],
    'Ginger beer': ['Sea glass'],
    Parasol: ['Jellyfish'],
    'Swimming trunks': ['Skinny-dipper'],
    'Rubber duck': ['Eider'],
    Net: ['Shoal'],
    Anchor: ['Barnacle'],
    'Fishing rod': ['Old boot'],
    'Old boot': ['Eel'],
    Bait: ['One that got away'],
    'Lobster pot': ['Lobster'],
    Wreck: ['Coral'],
    Stockfish: ['Lutefisk'],
    'Message in a bottle': ['A reply'],
    'Storm lantern': ['Anglerfish'],
    'Deck mop': ['Sea anemone'],
    Coconut: ['Palm'],
    'Boat engine': ['Oil slick'],
    Oilskins: ['Draugen'],
    Cutlass: ['Swordfish'],
    Harpoon: ['Narwhal'],
    Buccaneer: ['Wooden leg'],
    'Sea chest': ["Davy Jones' locker"],
    Shanty: ['Whale song'],
    "Ship's cat": ['Otter'],
    Figurehead: ['Siren']
  },

  // Under the hatch
  KEY: 'Diving helmet',
  UNLOCK: [
    ['Diving helmet', 'It goes into the brass ring in the hatch. An eighth of a turn, and something clicks.'],
    ['', 'Under the floor there is only sea, black and flat as a lid. You have one foot in the air above it. You have never cared for getting wet.', { low: 1 }],
    ['Diving helmet', 'You put the helmet on. The hose ought to go to somebody with a pump. Nobody is holding it. There is air in it all the same.'],
    ['', 'The water has a look at you. Then it goes down one step and waits. You go down like that, the two of you, a step at a time. Twelve.', { low: 1 }]
  ],
  HATCH: [
    [S => S.low.open, ['The water is standing one step down. It has kept your place.', 'Twelve steps, all of them wet. You mind your feet.']],
    [S => S.got['Diving helmet'], ['A brass ring, as wide as a head. You own something that goes round a head. It has rivets.']],
    [S => S.sales > 40, ['Locked. Something knocked from below, and you knocked back. This went on all evening.', 'You put your ear to the brass ring. It is like listening to a shell, except that somebody coughs.']],
    [() => 1, ['A hatch in the floor, wet round the edges. The lock is a brass ring, as wide as a head.', 'Locked. It slaps a little when a boat goes past.']]
  ],
  // where things stand on the land: the boardwalk is 38 to 56, on the right it climbs to 70 and ends at 1048. A creek between 300 and 405, sand from 970, water after 1050. The shop stands where the two strips meet
  SHOPAT: [720, 42], PLOTS: [[806, 60, 54], [630, 57, 54], [858, 64, 54], [578, 57, 54], [910, 67, 54], [526, 57, 54], [962, 69, 54], [474, 57, 54], [1010, 70, 50], [428, 57, 50], [266, 57, 54], [214, 57, 54], [162, 57, 54], [110, 57, 54]],
  DOWN: {
    first: 'You are under your own floor. What people drop ends up here, and it talks. Tap what you think this one was with, and send that down on the rope. If you are right, it holds on and comes up.',
    beam: 'Who had the other end?',
    quiet: 'It is quiet down here. Even the crabs have stopped. You need more things to go looking with.',
    none: [
      'It comes up with a hat on. It did not have a hat when it went down.',
      'The current took it for a walk and brought it home.',
      'A cod came over to look. The cod went away again.',
      'There was a tug, and then a tug the other way. It was two crabs, and they could not agree.',
      'The rope begins to hum. It is only the tide, leaning on it.',
      'Somebody has tied a small shell to it. That is all.',
      'Somebody down there said no, thank you. You heard it in the rope.',
      'It hung there for a while. The fish went round it, as if it were furniture.',
      'Nothing takes it. Something waves, but that is seaweed.',
      'The rope comes up. So do some bubbles, one at a time, as if somebody was counting.',
      'Something patted it, and then patted the rope, and then let go.',
      'It landed on somebody. They have sent it back.'
    ],
    again: ['It is still dripping from last time.', 'It has been down already. Everybody down there has met it.'],
    up: ['Somebody has the other end.', 'The rope goes tight. There is something on it, and it is holding on with both hands.']
  },
  LOST: {
    'The innocent shark': ['He knocks on the wood and says it was me. I was miles away. It was striped, and it folded.', ['Deckchair', 'Wooden leg']],
    'The best chip': ['I was the last one in the paper, with salt and vinegar. He turned his head to admire the view, and something white screamed.', ['Seagull', 'Fish and chips']],
    'Day twelve': ['They wrote every day down. Day eleven, water, no wind. Day thirteen, water, no wind. They all agreed to leave me out.', ['Logbook', 'Dead calm', 'Long voyage', 'Captain']],
    'The plug': ['Somebody pulled me out of the bottom of the sea, to see what would happen. The water went round and round. It still does.', ['Whirlpool', 'Seabed', 'Waterspout']],
    'The actual length': ['He holds out both arms when he tells it. I would fit between his thumb and his finger.', ['Fishing rod', 'Fisherman', 'Fish story', 'One that got away']],
    'The last long summer': ['Four towers and a moat. Then somebody called supper, and they never came out again quite as small.', ['Sandcastle', 'Holiday', 'Beach']],
    'The line': ['We are crossing it now, the captain said, and they all ran to the rail to look for me. The sun was straight above.', ['Equator', 'Sunshine']],
    'The crew': ['Come up on deck, somebody shouted, here comes one as high as the mast. We left the soup on the table. It is still there.', ['Rogue wave', 'Wave', 'Ghost ship', 'Iceberg', 'Tall ship']],
    'The eighth sea': ['He drew all eight of us, with the depths in. Then he put his cup down on me, and now they say seven.', ['Ocean', 'Sea chart', 'Captain']],
    'A heart': ['We beat. They gave us out at the start, one each. The one with eight arms took three. One drifted past and got none.', ['Octopus', 'Jellyfish']],
    'The pillowcase': ['We were a set, all for the same bed. Then the sheet was hung up in a mast, and now she has seen Africa. I have not.', ['Sail', 'Eiderdown', 'Sailing boat', 'Tall ship', 'Mast']],
    'Good advice': ['Everybody gave me to him: put something on. He said it was cloudy, and lay down, and woke at four, quite red.', ['Sunburn', 'Warm rock', 'Sunshine', 'Beach', 'Beach towel']],
    'The other 29 999': ['A whole box of us went down in a storm, all yellow. One got out and caught the current. We heard him squeak all the way up.', ['Rubber duck', 'Current']],
    'Verse twenty-three': ['There are forty of us. When the vicar is on the quay, they hum me. I am the one about the lobster.', ['Lobster', 'Shanty', 'Concertina']],
    'The fortieth herring': [
      'She guts forty of us a minute. Once she looked up at the sea, and that minute it was thirty-nine.',
      ['Herring', 'Shoal', 'Cod', 'Fishwife'],
      'borghild',
      'I wrote down forty. It was thirty-nine, and I knew it. I have carried that for thirty years. Come here, you.',
      'My great-grandmother once forgot a barrel of herring on the white rock overnight. In the morning it was salted, every single fish, lying in rows by size. She never left anything there again. She thought somebody was after her job.', 'I am one herring short. The fortieth. It is thirty years ago. You have not come across it?'
    ],
    'The last match': [
      'He struck one of us every evening for thirty years, at the top of the stairs, so that the ships could see. I was left over.',
      ['Light on the rock', 'Lighthouse keeper', 'Storm lantern', 'Beach fire', 'Lamp oil'],
      'aslak',
      'So there was one left. I am not going to strike it. I just like knowing.',
      'My grandfather kept the light. One night in June he wrote: flat calm on the whole coast, wind on one rock. He did not drink. The next evening there was a sixth lamp out there, and he wrote to the office to say it was not him. The office has not answered.', 'There ought to be one match left from the lighthouse. I have counted many times. Is it here?'
    ],
    'The X': [
      'The map is quite right about me. But he drew me in the sand, with a stick, and sailed off.',
      ['Bucket and spade', 'Treasure map', 'Buccaneer', 'Sea chest'],
      'petra',
      'You had it. I have dug up the whole beach. I have dug up Konrad, twice.',
      'There is a kid in the white shop. White all over, even the hair. When we swim it stands at the window and watches, with an umbrella up. Indoors. Nobody believes me. I think it has a really strict mum.', 'I have a treasure map, but the X is gone from the beach. Somebody has it. Is it you?'
    ],
    'His dignity': [
      'He ran into the water laughing. The first wave took what he had on, and me with it. He came out behind a straw hat.',
      ['Swimming trunks', 'Skinny-dipper', 'Wave'],
      'konrad',
      'Ah. Thank you. I have managed with a friendly nod for so long that I may keep it up.',
      'They have a little white statue in the window out at the lighthouse. I row past every Sunday, and it has always turned to face the boat. I suppose somebody does it by hand. I call that service.', 'I lost something when I was swimming. No, the trunks as well. I mean my dignity. Is it here?'
    ],
    'What she said': [
      'She said me three times from the quay, louder every time. He nodded, in there behind the glass, with brass all round.',
      ['Diver', 'Diving helmet'],
      'sigge',
      'Dinner. She said dinner. Oh dear. That was in March.',
      'There is a rope on the bottom by the white shop. Good rope, hardly used. One end is stiff with salt, and there are handprints in it, very small, each one a little smaller than the one before. I took it home. We hang the washing on it.', 'She said something to me from the quay. I had the helmet on. What did she say? Do you have it?'
    ],
    'The key to room six': [
      'At six he went down to keep the best place. He put me on one corner, so that it would not blow away.',
      ['Beach towel', 'Passenger'],
      'dagny',
      'So he did have it. I made that man turn out his pockets in front of the whole breakfast room. I would do it again.',
      'The old guest book, June, room six. Under name it says Nobody. One night, one sheet of paper, one nail. Bed not slept in, ink on the ceiling. I have never understood how my great-grandmother could send out a bill for that.', 'The key to room six has not come back. I know who had it, and I have said so at breakfast. Is it here?'
    ],
    'A pinch of nutmeg': [
      'He tastes it and looks at the ceiling. The fish is right. The carrots are right. I am missing.',
      ['Fish soup', "Ship's cook"],
      'isak',
      'Nutmeg. My mother told me the secret was love. I have been putting in love for thirty years.',
      'We lay alongside the white shop once, in fog. I put a hand on the wall, and I am a cook, so I licked my finger. Salt, all the way in, the finest I ever had. I told the mate. He asked me to stop licking houses.', 'There is something missing in my fish soup. A pinch of something. I must have lost it. Is it here?'
    ],
    'A reason to stay in': [
      'It rained from the side, and there was ice on the steps. I stood in her doorway. She went round me, to swim.',
      ['Sideways rain', 'Icicle', 'Blizzard', 'Swimmer'],
      'edel',
      'My sister had one of these for every day of the week. She was always warm and dry, and she never saw a seal.',
      'I swim out to the white rock at six every morning. There is a towel on the railing, folded and quite dry. It has been like that for sixty years, and I have never met them. It must be somebody who loves a swim.', 'Everybody has a reason to stay in. I have never found mine. Has anybody handed one in?'
    ],
    'His bearings': [
      'He had me until the mist came in. Then he turned left. Eight months later there were elephants.',
      ['Sea mist', 'Compass'],
      'bull',
      'So it was right at the lighthouse, and then the smokehouse. I went left at the lighthouse, and then it was India.',
      'My grandfather had a passenger once, in a hood, no luggage. They lay becalmed for nine days. Then the man sighed, and they did eleven knots. He was offered steady work. No, he said, somebody was waiting, he had promised five minutes.', 'I have lost my bearings. I had them as far as the lighthouse. After that it was mostly India. Are they here?'
    ],
    'A good omen': [
      'They were all staring at something dreadful to starboard. I came over on the widest wings there are.',
      ['Albatross', 'Bad omen'],
      'tordis',
      'A good one. I have only read about them. What happens now? Do I just stand here?',
      'That light goes two short, one long. My grandmother said it means he will be back any minute. But it has said so every night since I was small, and no sign is wrong for that long. So I have put it down as a limp.', 'I only ever see bad omens. There is said to be a good one. Somebody must have it. Is it you?'
    ],
    'The name of a whale': [
      'He knows them all by name. Then somebody huge came up by his boat and breathed out, and I was gone.',
      ['Humpback', 'Whale song'],
      'ulrik',
      'Ingeborg. Of course. I called her Excuse Me for a whole summer, and she was so nice about it.',
      'There is something on the white rock that I cannot place. It comes out when it is dry and goes in at the first drop. I have never seen it eat or drink. It sweeps. When I wave, it bows. I have written: bird, large, very polite.', 'There is a whale, and I have lost her name. We have met so often that I cannot ask. Do you have it?'
    ],
    'The H in Mother': [
      'The anchor was good, and so was the heart. Then came the writing. He went from the T right to the E.',
      ['Anchor', 'Tattoo', 'Sailor'],
      'baltasar',
      'So there is one in the middle. I have sixteen sailors to row out to. And sixteen mothers.',
      'My great-grandfather painted names on boats. One day a man in a hood wanted a shop sign that said "& Sundry". And in front of that? The man thought for a long time. Leave a space, he said. It is our only sign without a spelling mistake.', 'Somebody says there is an H in Mother. Then I am one short. Sixteen, in fact. Do you have one?'
    ],
    Thursday: [
      'She ran as far as the planks went. I will be back on, he shouted, and then the ship blew its horn right over me.',
      ['Jetty', 'Foghorn', 'Farewell', 'Sweetheart'],
      'maren',
      'Thursday. He said Thursday. And I have stood here every single evening, for six years.',
      'When I stand here at night, the light from the rock comes round and stops on me. It has a good look. Then it moves on, a little slower than it came. I know that look. I do it to ships.', 'He said which day he would be back, and the horn blew over it. I have lost a whole day. Is it here?'
    ],
    'Lesson two': [
      'He came to the first one, in the water, and held on to the edge the whole time. I am the one where you let go.',
      ['Swimmer', 'Lifebuoy', 'Swimming trunks'],
      'odd',
      'That is what comes next? You let go? Then I was right to go home.',
      'Our firm fitted out the white shop. A counter, thirty shelves, a lamp. The man in the hood asked what a chair was for. My great-grandfather showed him. He watched with great interest and did not order one. We put it down to religion.', 'I had lesson one, and I held on to the edge. There is said to be a lesson two. Do you have it?'
    ],
    'A postscript': ['I go at the end, under the name. He thought of me when he could no longer see land. I am one line.', ['Postcard', 'Message in a bottle', 'A reply']],
    'The sixth minute': ['He said five. I was the next one. Somebody saw a head out in the water and ran to the door. It had whiskers.', ['Seal', 'Otter', 'Walrus']],
    'The other end': ['Somebody small picked up one end of the string and walked off with it. I am the other end. He looked at his hands and sighed.', ['Twine', 'Knot', 'Tugboat']],
    'A tear': ['It was the first evening. The sky was red, and nobody came. I got as far as the corner of an eye.', ['Sunset', 'Longing']]
  },
  DEEP: ['A postscript', 'The sixth minute', 'The other end', 'A tear'],
  LINES: {
    Tide: [[S => S.got['The sixth minute'], 'Leaves twice a day and always comes back. So it can be done.']],
    Seal: [[S => S.got['The sixth minute'], 'Somebody once ran to the door for it. It has gone past every evening since.']],
    Breeze: [[S => (S.sib.sea || 0) >= 5, 'Nobody is behind it. He says he is sorry.']],
    'Light on the rock': [[S => (S.sib.sea || 0) >= 5, 'Two short, one long, every night. It means good night.'], [S => (S.sib.sea || 0) >= 1, 'Two short, one long, every night. Now somebody blinks back.']],
    'Sea salt': [[S => (S.sib.sea || 0) >= 5, 'What stays behind when the sea has gone home. It has very neat handwriting.']],
    Ocean: [[S => S.got['The eighth sea'], 'More of the same, and then one more that nobody had counted.']],
    Twine: [[S => S.got['The other end'], 'Somebody always goes to fetch some. You have found the other end of it.']],
    Sunset: [[S => S.got['A tear'], 'Every evening. Somebody out on a rock looks at the floor until it is over.']],
    'Diving helmet': [[S => S.low.open, 'An eighth of a turn. It opens floors as well.']],
    Deckchair: [[S => S.got['The innocent shark'], 'Has bitten more people than the shark. It is in writing now.']],
    Jellyfish: [[S => S.got['A heart'], 'No brain. It was offered a heart, and stung it.']],
    Whirlpool: [[S => S.got['The plug'], 'Turns more slowly now. It knows who has the plug.']],
    Equator: [[S => S.got['The line'], 'There is a line now. People trip over it.']],
    'Ghost ship': [[S => S.got['The crew'], 'Everybody is back at the table. The soup was cold.'], [S => S.seen.tables, 'The kettle was still warm. He had only been out with the oil.']],
    'Rubber duck': [[S => S.got['The other 29 999'], 'Has had to tell the whole story, from the beginning, to all of them.']],
    'Fish story': [[S => S.got['The actual length'], 'Four inches. It has already started growing again.']],
    'Wooden leg': [[S => S.got['The innocent shark'], 'He has left out the shark. It is a much shorter story.']],
    Logbook: [[S => S.got['Day twelve'], 'Day twelve is back in. Somebody has glued the pages together.']],
    Shanty: [[S => S.got['Verse twenty-three'], 'The vicar has asked for the one about the lobster.']],
    Sail: [[S => S.got['The pillowcase'], 'A bedsheet with a career. The others have asked it home for Christmas.']],
    Sunburn: [[S => S.got['Good advice'], 'There was a number on the tube. You thought it was the price.']],
    Herring: [[S => S.back['The fortieth herring'], 'Looks at you as if you had told on somebody.']],
    'Lighthouse keeper': [[S => S.back['The last match'], 'Has five lamps on this coast. He has heard that there is one match left over, and he has not asked for it.']],
    'Treasure map': [[S => S.back['The X'], 'The X is back where it should be. There is a queue.']],
    'Swimming trunks': [[S => S.back['His dignity'], 'Bought for the two weeks. These days he wears them with his chin up.']],
    'Beach towel': [[S => S.back['The key to room six'], 'You put it out at six in the morning. Dagny was already standing there.']],
    'Fish soup': [[S => S.back['A pinch of nutmeg'], 'There is an eye in it. It looks pleased.']],
    Compass: [[S => S.back['His bearings'], 'Only ever talks about one place. Skipper Bull has started to listen.']],
    Albatross: [[S => S.back['A good omen'], 'Went over again today. This time somebody looked up.']],
    Humpback: [[S => S.back['The name of a whale'], 'Goes by Ingeborg. Excuse Me is also fine.']],
    Tattoo: [[S => S.back['The H in Mother'], 'Says Mother. All of it. She cried again.']],
    Farewell: [[S => S.seen.word, 'You wave until you cannot see them. Some of them came back for their hats.'], [S => S.back['Thursday'], 'You wave until you cannot see them. Then you ask somebody what day it is.']],
    Swimmer: [[S => S.back['Lesson two'], 'There is a man in an orange life jacket holding on to the edge.']],
    'Lamp oil': [[S => S.seen.tables, 'Burns for one night. He has asked if you would like to come along again.']],
    'Word from land': [[S => S.seen.word, 'Everybody has stopped asking what it was.'], [S => S.seen.tables, 'It burns for one night and has to be filled again.']],
    'Return ticket': [[S => S.seen.word, 'Valid on Sunday. It is Sunday.']],
    Ferry: [[S => S.seen.word, 'It left at ten past two, as it says on the board.']],
    Pilot: [[S => S.seen.word, 'Knows the way in. He has shown it to four thousand and eleven people.']],
    'Weather forecast': [[S => S.paper && S.paper.shore, 'Saturday: fine, light breeze, good visibility. It has been read out every hour since.']]
  },

  // Getting here
  TOW: {
    from: 'city',
    need: 90,
    cost: 900,
    wants: ['Telephone', 'Engine'],
    say: 'Out, and then a good deal further out. He has packed sandwiches.',
    not: 'He wants something on board that pulls, and something to call home with. He does not say why.'
  },
  LEAVE: [
    null,
    ['Stockfish', "Ship's biscuit", 'Grit', 'Sea salt', 'Driftwood', 'Logbook', 'Postcard', 'Beach towel', 'Packed lunch', 'Sea chart', 'Warm rock', 'Twine', 'Amber', 'Sunshine', 'Pebble', 'Seashell', 'Compass'],
    ['Street'],
    null,
    ['Tide table']
  ]
});
// what the sea changes in the lines of other places
for (const [x, l] of [['Broken door', [S => S.seen.cable, 'The half with the handle. The other half says minutes.']], ['Flat black stone', [S => S.seen.tables, 'A phone. There was one beside every plate.']], ['Radio', [S => along(S, 'Wireless'), 'It hisses. Every three hours somebody in it says nine degrees.']]]) (LINES[x] = LINES[x] || []).unshift(l);
