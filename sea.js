// The sea: everything that belongs to it. SPOILERS. Content only, the rules are in engine.js, and places.js says how the places hang together.
// What each line of RAW holds is explained in data.js. Only ever add things at the very end: saves and icons depend on the order.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./kin.js'));
// what is too wet for the white shop. Everything else will do in the basket
const WET = [
  'Tide', 'Skerry', 'Wave', 'Ocean', 'Tide pool', 'Archipelago', 'Ebb', 'Spray', 'Reef', 'Current', 'Sea glitter', 'Foam', 'Seaweed', 'Plankton', 'Sea mist', 'Herring', 'Whirlpool', 'Rogue wave', 'Shrimp', 'Sideways rain', 'Dead calm', 'Seabed', 'The deep', 'Cliff', 'Waterspout', 'Eel', 'Shoal', 'Sandbank', 'Mussel', 'Flying fish', 'Swimmer', 'Hurricane', 'Jellyfish', 'Ginger beer', 'Lobster', 'Sea cave', 'Seal', 'Flounder', 'Oyster', 'Fjord', 'Octopus', 'Skinny-dipper', 'Sea anemone', 'Pickled herring', 'Cod', 'Raft', 'Jetty', 'Oil slick', 'Dolphin', 'Humpback', 'Desert island', 'Pufferfish', 'Salmon', 'Icicle', "Davy Jones' locker", 'Sea turtle', 'Lutefisk', 'Umbrella drink', 'Message in a bottle', 'A reply', 'Fish soup', 'Trawler', 'Anglerfish', 'Ice floe', 'Motorboat', 'Otter', 'Iceberg', 'Rescue', 'Old boot', 'Blizzard', 'Buoy', 'One that got away', 'Bait', 'Eider', 'Walrus', 'Sailing boat', 'Narwhal', 'Rower', 'Draugen', 'Sea serpent', 'Cod liver oil', 'Ferry', 'Tall ship', 'Whale song', 'Icebreaker', 'Tugboat', 'North Pole', 'Grog', 'Swordfish', 'Aquavit', 'Starfish', 'Coral', 'Sea urchin', 'Barnacle', 'Hermit crab', 'Fiddler crab', 'Diver', 'Deck mop', 'Submarine', 'Wreck', 'Siren',
  // and what comes in the trunk
  'Water', 'Mud', 'Steam', 'Cloud', 'Rain', 'Sea', 'Ice', 'Snow', 'Cider', 'Tea', 'Milk', 'Ink', 'Potion', 'Quicksilver', 'Swamp', 'Fog', 'Geyser', 'Snowman', 'Bath', 'Well', 'Avalanche', 'Storm', 'Soup', 'Frog', 'Fish', 'Whale', 'Shark', 'Ship', 'Harbour', 'Island', 'Rum', 'Ice cream', 'Kraken', 'Mermaid',
  'Coffee', 'Cold coffee', 'Espresso', 'Drizzle', 'Pothole', 'Burst pipe', 'Beer', 'Fountain', 'Petrol', 'Washing machine', 'Laundered money',
  'Glass of water', 'Warm milk', 'Cocoa', 'Ninth coffee', 'Mist', 'Wet bed'
];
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
    ['Herring', 40, 'Every cat on the quay has been after this one since it got wet at the corner.'],
    ['Twine', 140, 'When it rolled off the boat, light as anything, we had quite a job catching up with it.'],
    ['Doubloon', 280, 'There\'s hardly any weight in it, but every boat I met wanted to know where it was going.'],
    ['Coconut', 480, 'It sloshes when you tip it. You\'re to keep your head out from under it, the label says.'],
    ['Boat engine', 750, 'Most of the men let go of it when it coughed.'],
    ['Icicle', 1250, 'Keep it out of the sun. It was a good bit longer when we left.', 'Wireless', 'He won\'t go that far north until he can call home from there.'],
    ['Bad omen', 1900, 'I\'ve pushed that one here with an oar because the crew wouldn\'t touch it.'],
    ['Concertina', 2700, 'Something in there breathes when you pick it up and groans when you put it down.', 'Sonar', 'The way in with that one\'s full of rocks, he says, and he\'s waiting until he can hear how deep it is.'],
    ['Longing', 3700, 'It doesn\'t weigh a thing, but the boat leaned over to that side the whole way.', 'Calculating machine', 'That one\'s in the hold of a wreck that only comes up at the lowest water of the year, if you can tell him when that is.']
  ],
  RAW: `
Tide|s_water|#2f86b8|#9fd3e6|clean,travel||Goes out twice a day and always comes back.|a blue sheet of water sliding up over yellow sand with a thin white edge
Skerry|s_ground|#7f8a92|#4f5a63|build||Grey rock with some moss on it, dry at high water. Room for one small house if it's bolted down.|a low rounded grey rock sticking out of flat blue water
Breeze|s_weather|#cfe8ec|#7fb6c4|travel||When the door closes behind you and nobody is there, this is what it was.|a pale blue curl of wind lifting one small white feather
Sunshine|s_weather|#ffd23f|#f39a1e|warm,light,pretty||Good for drying fish, on the days when there's enough of it to go round.|a yellow sun peeking over a cloud with three broad beams
Wave|s_water|#2b78b5|#e6f5fa|clean|Tide+Breeze,Breeze+Ocean,Dead calm+Motorboat|Blue with a white top, about knee high.|one curling blue wave with a white crest, about to fall over
Ocean|s_water|#164f86|#3d93c9|clean,scary|Tide+Tide,Tide+Sea salt,Fjord+Long voyage,Iceberg+Equator|Cut by the block. Not for drinking, however long you've been out.|a square block of deep blue water cut out like a slice of cake, tiny waves on top
Tide pool|s_water|#3f9fb5|#7f8a92|clean,pretty|Tide+Skerry,Skerry+Ebb,Ebb+Reef,Tide+Warm rock|Water changed twice a day when the tide comes in.|a small round pool of turquoise water in a grey rock, one orange starfish at the bottom
Sea salt|s_food|#f4f7f9|#b9c7d1|heal,clean|Tide+Sunshine,Tide pool+Fine weather,Sunshine+Spray,Tide pool+Warm rock,Warm rock+Ebb,Tide pool+Beach fire,Fine weather+Swimmer|What stays behind on the rock when the sea has gone out and the sun has dried it.|a small wooden scoop with a heap of coarse white salt crystals
Archipelago|s_ground|#7f9a6a|#2f86b8|travel,pretty|Skerry+Skerry,Skerry+Ocean,Skerry+Desert island,Desert island+Desert island|Five small islands with one house between them, so they're sold together.|five small grey-green islands in blue water, one tiny red cabin
Warm rock|s_ground|#c08a62|#8a5c40|warm,sleep,heal,build|Skerry+Sunshine,Skerry+Fine weather,Sunshine+Cliff,Pebble+Beach fire,Sunshine+Pebble|Smooth granite, out of the wind and warm until late in the evening. The towel means that it's taken.|a smooth sloping red-brown rock with a folded towel and a small sun above
Gale|s_weather|#6f8796|#c3d3da|loud,scary,travel|Breeze+Breeze,Ocean+Headwind,Headwind+Headwind|Open it out of doors only, and hold on to your hat while you do.|three hard grey swirls of wind blowing a brown hat away
Fine weather|s_weather|#7cc4ea|#ffd23f|warm,pretty|Breeze+Sunshine,Sunshine+Sea mist,Breeze+Sea mist,Sunshine+Sideways rain|If the barometer points to the sun after breakfast, the nets can be hung out to dry.|a barometer with a brass rim, its needle pointing at a small sun
Sunburn|s_beach|#e2553d|#f6d9b8|trouble|Sunshine+Sunshine,Sunshine+Warm rock,Sunshine+Passenger,Sunshine+Swimmer,Sunshine+Deckchair,Sunshine+Skinny-dipper,Sunshine+Rower,Sunshine+Castaway,Passenger+Equator|Red, on one side only, from a cloudy day.|a round red man's back with the white outline of a vest on it
Ebb|s_water|#8fb7c4|#c9ad7a|trouble||Lowest when the moon is full.|wet rippled sand with a small wooden boat lying on its side, water far behind
Sunset|s_weather|#f0803c|#5a4a8a|pretty,light||Every evening from the end of the jetty, weather allowing.|half an orange sun sinking into dark blue water with a golden stripe
Spray|s_water|#dff1f7|#6fb0cf|trouble|Skerry+Wave,Wave+Motorboat,Skerry+Rogue wave,Headwind+Wave,Wave+Jetty,Wave+Reef,Wave+Warm rock,Gale+Foam|Cold and salt, in small drops, as far up as the kitchen window.|a fan of white water drops bursting up behind a grey rock
Reef|s_ground|#4f8f8a|#e08a4a|sharp,trouble|Skerry+The deep,Coral+Coral,Skerry+Coral,Seabed+Coral,Ocean+Coral|Sharp rock just under the surface, not on the chart. Go round it on the outside.|a jagged orange and green reef just under a thin blue waterline
Current|s_water|#1f6fa0|#59b3cc|travel,trouble|Tide+Ocean,Tide+Archipelago,Tide+Ebb|Runs north along the shore at walking pace. When you row across, aim south of the jetty.|a thick blue ribbon of water bending like an arrow, a small leaf riding on it
Sea glitter|s_water|#ffe58a|#3b8fc4|shiny,pretty|Sunshine+Wave,Sunshine+Ocean,Wave+Fine weather,Sunshine+Dead calm,Ocean+Sunset,Tide+Sunset,Wave+Sunset,Ocean+Midnight sun,Tide+Midnight sun,Wave+Midnight sun|Only for looking at.|blue ripples covered in small golden four-pointed sparkles
Foam|s_water|#ffffff|#a9d2de|clean|Breeze+Wave,Tide+Wave,Wave+Beach,Beach+Rogue wave|White, very light, doesn't keep.|a soft heap of white bubbles on wet sand
Seaweed|s_life|#5a7a2f|#8fa84a|eat,heal|Sunshine+Tide pool,Sunshine+Seabed,Fishing rod+Reef|Good on the potato patch. Harmless if it touches your leg while you're swimming.|a brown-green branch of bladderwrack with round bubbles on it
Plankton|s_life|#8fc97a|#2f7f8a|eat,light|Humpback+Packed lunch,Sea glitter+Sunset|Small live things of all sorts, by the bucket. It's what shines round the oars on dark nights.|a round drop of green-blue water with six tiny funny creatures inside
Sea mist|s_weather|#cdd8dc|#93a5ad|scary,sleep|Fine weather+Iceberg,Warm rock+Spray,Dead calm+Fjord|When you can't see your own oars any longer, sit still and listen for the horn.|a bank of white mist with only the top of a mast sticking out
Herring|s_life|#a9bfcc|#4f738a|eat||Fat, fresh, by the crate.|one slim silver-blue fish seen from the side
Whirlpool|s_water|#1f6f95|#d6eef4|scary,trouble|Current+Current,Current+Reef,Skerry+Current|Goes round like a bath with the plug out. Keep a mile off in anything with oars.|a round blue spiral of water going down like in a sink
Rogue wave|s_water|#123f6b|#bfe0ea|scary,trouble|Wave+Wave,Wave+Ocean,Wave+Gale,Ocean+Gale,Tide+Gale,Wave+Hurricane|As high as the mast, and from the wrong side, on a quite ordinary day.|one huge dark blue wave towering over a tiny white boat
Shrimp|s_life|#f08a5a|#f9d3b4|eat|Tide pool+Plankton,Net+Ebb,Tide pool+Seaweed,Net+Seaweed,Tide pool+Net|Boiled on board and sold by the pint. Peeling them takes longer than eating them.|one curled orange shrimp with long feelers
Starfish|s_life|#ee7f35|#b9501f|pretty,pet,luck|Tide pool+Ebb,Ebb+Seabed,Herring+Medal|Said to bring luck when it hangs over the door. Smells for the first month.|one plump orange starfish with small white dots
Holiday|s_beach|#4fb7cf|#ffcf4a|sleep,travel,heal|Sunshine+Beach,Fine weather+Beach,Sunshine+Fine weather,Warm rock+Fine weather,Archipelago+Fine weather,Sunshine+Archipelago,Fine weather+Passenger,Beach+Passenger,Warm rock+Beach towel,Beach+Umbrella drink,Sunshine+Umbrella drink,Sunshine+Palm,Sunshine+Hammock,Palm+Hammock,Umbrella drink+Hammock,Deckchair+Umbrella drink,Beach+Deckchair,Deckchair+Parasol,Parasol+Beach towel,Beach+Palm,Fine weather+Longing,Sunshine+Longing,Passenger+Palm,Palm+Desert island,Fine weather+Sailing boat,Fine weather+Beach towel|Two weeks at sea, all meals included. Sit on the lid to get it shut.|an overfull turquoise suitcase with a yellow sleeve and a flipper sticking out
Grit|s_drift|#d9bd86|#a98a55|build,trouble,clean|Wave+Pebble,Current+Pebble,Coral+Wave,Rogue wave+Pebble|By the shoeful, for icy steps and dirty pans. Keep it well away from the sandwiches.|a small spilled heap of coarse yellow and brown grains beside a tipped over shoe
Coral|s_life|#e8663f|#f6b58a|pretty,sharp|Reef+Plankton,Sunshine+Reef,Reef+Sea anemone|Grows about a finger's width in a year.|a branching orange-red coral on a small grey stone
Sideways rain|s_weather|#9db4c0|#5f7a8a|drink,clean|Gale+Sea mist,Gale+Spray,Sea mist+Headwind,Spray+Headwind,Spray+Hurricane|An umbrella is no help when it comes from underneath as well.|a grey cloud blowing long slanted blue drops sideways into a small open umbrella
Barnacle|s_life|#cfcbbd|#8d8a7c|sharp,trouble|Skerry+Seashell,Skerry+Tide pool,Mussel+Raft,Seashell+Tall ship,Seashell+Sailing boat,Seashell+Humpback|Sold together with the bit of wood they're sitting on.|three small white volcano-shaped barnacles on a piece of brown wood
Dead calm|s_weather|#a9cbd6|#e7f1f3|sleep|Ocean+Fine weather,Tide+Fine weather,Fjord+Fine weather|Not a breath from any side. Sails no use, oars extra.|a white sailing boat with a limp sail on water as flat as a mirror
Seabed|s_ground|#b59a6a|#2f5f7f|scary|Ocean+Ebb,Grit+The deep,Sandbank+The deep,Pebble+The deep,Ebb+The deep,Ocean+Anchor,The deep+Anchor,Sonar+Ocean,Sonar+The deep|Sand and mud, with a good deal of cutlery in it, all the way out under the big ship.|a strip of rippled sand under dark blue water with a plate, a spoon and a shell on it
The deep|s_water|#0e2a4a|#2f5f86|scary|Ocean+Ocean,Ocean+Whirlpool,Ocean+Lead line|When the whole line has run out and the lead hasn't touched, this is what you've got.|a dark blue well of water seen from above with two faint yellow eyes far down
Pebble|s_drift|#a3adb3|#6d777e|build|Wave+Cliff,Beach+Cliff,Current+Cliff|Grey with a white stripe.|one smooth oval grey stone with a white stripe around it
Cliff|s_ground|#8a8f88|#5d6b4f|scary,build|Warm rock+Fjord,Rogue wave+Warm rock|Steep, grey, no railing.|a steep grey cliff with a tuft of green grass on top and white foam below
Passenger|s_folk|#f2b6a0|#f7e7b0|trouble|Holiday+Jetty,Holiday+Tall ship,Holiday+Long voyage,Holiday+Ocean|Born aboard, in the cabin that was booked by his grandfather, who came for two weeks.|a man in a straw hat and a ship blanket with a cabin key on a string round his neck
Twine|s_gear|#c9a56a|#8f6f3f|build||When a parcel has to be tied up, somebody always has to go and fetch some.|a round ball of brown twine with a loose end
Pearl|s_drift|#f7f4ee|#c5cbd6|shiny,pretty,luck|Grit+Oyster,Pebble+Oyster,Oyster+Diver,Grit+Mussel,Grit+Seashell|Began as a grain of sand that the oyster couldn't get out. Small flaw on the underside.|one large round white pearl with a soft shine on a small blue cushion
Seagull|s_fur|#f7f9fb|#8d9aa5|loud,trouble|Beach+Herring,Skerry+Herring,Jetty+Herring,Beach+Cod,Beach+Fish and chips,Jetty+Fish and chips,Passenger+Fish and chips,Beach+Packed lunch,Beach+Shrimp sandwich,Jetty+Packed lunch|Free with any order of fish.|a white and grey seagull standing on a post with a chip in its yellow beak
Waterspout|s_weather|#5f86a0|#dce9ef|scary,loud|Gale+Whirlpool,Breeze+Whirlpool,Ocean+Hurricane,Hurricane+Whirlpool|Twisted column of sea water, as high as the clouds, with some fish in it.|a tall thin twisting column of blue water between a grey cloud and the sea
Light on the rock|s_yarn|#ffe28a|#33475f|light,scary,magic|Skerry+Sunset,Skerry+Beach fire,Cliff+Beach fire,Skerry+Storm lantern,Skerry+Lighthouse keeper,Cliff+Storm lantern|Two short, one long, every night from dusk. No record in the books of who ordered it.|a dark rock at dusk with one small house and a single bright yellow window
Postcard|s_beach|#6fbfe0|#f0a03c|write,pretty|Sunset+Passenger,Sunset+Holiday,Fjord+Passenger,Archipelago+Passenger,Sunset+Fjord,Fjord+Holiday,Cliff+Holiday,Fjord+Midnight sun,Holiday+Longing,Sunset+Palm,Sunset+Desert island,Sunset+Sailing boat,Holiday+Sweetheart|Sunset on the front, and the stamp as well, because the back's full. Goes as soon as there's a post.|a small card with a painted orange sunset and a blue stamp in the corner
Beach|s_ground|#f0d391|#3f9fc4|sleep,pretty|Grit+Grit,Tide+Grit,Wave+Grit,Grit+Pebble,Pebble+Pebble,Grit+Sandbank,Ebb+Sandbank,Tide+Sandcastle,Wave+Sandcastle|By the yard, raked. The outer half is taken back at high water.|a curved strip of yellow sand between green grass and blue water
Eel|s_life|#4a5240|#8a9070|eat,scary|Old boot+Seabed,Old boot+Bait,Old boot+Seaweed|Hold it just behind the head if you can find it.|one long dark green eel curled in an S shape
Shoal|s_life|#8fb4c9|#2f5f86|eat,pretty|Herring+Herring,Ocean+Herring,Current+Herring,Cod+Cod,Salmon+Salmon,Ocean+Net,Net+Fisherman,Sonar+Fisherman,Sonar+Trawler|Small silver fish, all facing the same way, sold by the hundred.|a round cloud of about twelve small silver fish all facing the same way
Sandbank|s_ground|#e2c482|#5aa9c2|trouble|Ocean+Grit,Grit+Current,Grit+Ebb,Beach+Hurricane|Lies a little further off than the mark on the chart, which is where it was in the spring.|a low yellow hump of sand in blue water with a tiny boat stuck on it
Mussel|s_life|#2f3f5f|#e08a3a|eat,sharp|Tide pool+Jetty,Seashell+Fish soup,Jetty+Seashell|Blue, by the bucket. Throw away the ones that don't open in the pot.|a half open blue-black mussel with orange inside
Flying fish|s_life|#4f9fd6|#cfe9f4|eat|Herring+Seagull,Wave+Herring,Gale+Herring,Waterspout+Herring,Hurricane+Herring,Herring+Albatross|Leave a lamp on deck at night, and there'll be enough for breakfast in the morning.|a blue fish with wide wing-like fins leaping over a wave
Driftwood|s_drift|#b7a68f|#85745f|float,build,warm|Gale+Beach,Rogue wave+Jetty,Hurricane+Jetty,Gale+Raft,Wave+Raft,Rogue wave+Raft,Reef+Raft,Wave+Wreck,Beach+Wreck,Hurricane+Raft,Current+Beach,Palm+Hurricane|Bleached and dry, no bark, enough for one evening's fire.|a bleached grey-brown twisted branch with one sprig of seaweed
Parasol|s_beach|#f2c230|#3f8fc0|shelter,pretty|Sunburn+Sail,Sunshine+Sail,Sunburn+Deckchair,Sunburn+Holiday,Sunburn+Beach|Blue and yellow. Dig the pole well down, or you'll be rowing after it.|an open yellow and blue striped beach parasol stuck in sand
Weather forecast|s_yarn|#a9d3ef|#ffd23c|write,luck||Saturday: fine, light breeze, good visibility, and a good day to be outdoors.|a small sheet of paper with a sun and a little cloud drawn on it in ink, blank otherwise
Swimmer|s_folk|#f2c09a|#c9362c|loud|Tide+Passenger,Ocean+Passenger,Wave+Passenger,Tide pool+Passenger,Passenger+Jetty,Passenger+Swimming trunks,Rogue wave+Rower,Passenger+Lifebuoy|Red cap and blue lips. Says it's lovely once you're in.|a man with a red bathing cap up to his chest in water, blue lips and a stiff smile
Doubloon|s_drift|#ffc930|#b98312|shiny,luck||Real gold, heavy for its size, with a king on one side and a ship on the other.|one thick uneven gold coin with a worn ship stamped on it
Seashell|s_life|#f2dcc0|#c98a5a|pretty,luck|Ebb+Beach,Tide pool+Beach,Beach+Mussel,Mussel+Seagull,Beach+Oyster|If you hold it to your ear you'll hear the sea, even with the sea right beside you.|one cream fan-shaped seashell with brown stripes
Hurricane|s_weather|#55657a|#aebccb|scary,loud,trouble|Gale+Gale,Gale+Equator,Gale+Storm warning,Gale+Waterspout|Large, blue and white, round, with a hole in the middle where it's quite calm.|a grey spiral of cloud seen from above with a small round eye in the middle
Amber|s_drift|#e39a26|#a9621a|shiny,pretty,luck|Sunset+Pebble,Sunset+Sea glass,Driftwood+Pebble|Clear gold, the size of a plum, with a mosquito inside.|a clear golden lump of amber with a tiny black mosquito inside
Jellyfish|s_life|#7fc0d8|#c9e6ee|scary,trouble|Current+Parasol,Ocean+Parasol,The deep+Parasol,Current+Sea anemone|Clear blue, without brain or heart, to be lifted with tongs.|a see-through blue jellyfish with long thin threads
Ginger beer|s_food|#d9a44a|#4f8f5f|drink,heal|Foam+Lime,Cabin boy+Grog,Cabin boy+Aquavit|If it's been shaken on the way, let it stand for a while and point it out to sea.|a green glass bottle with white foam pouring out of the neck
Lobster|s_life|#2f4f7f|#c9402c|eat,sharp|Lobster pot+Fisherman,Lobster pot+Reef,Ocean+Lobster pot,The deep+Lobster pot,Seabed+Lobster pot,Sunburn+Passenger,Bait+Lobster pot|Blue until it's been boiled. Carry it by the back, and mind the big claw.|a dark blue lobster with two big claws raised, one of them turning red
Storm warning|s_weather|#c9362c|#3a4654|scary|Gale+Weather forecast,Gale+Lighthouse keeper,Hurricane+Weather forecast,Gale+Bad omen,Hurricane+Lighthouse keeper,Gale+Foghorn,Gale+Wireless,Hurricane+Wireless|Comes over the wireless the day before. Hoist the black ball and tie up the boat.|a mast with a black ball and a black cone hoisted, a red lamp on top
Sea cave|s_ground|#5f6670|#2b323c|shelter,scary|Tide+Cliff,Rogue wave+Cliff,Ebb+Cliff,Cliff+Smuggler|Can only be rowed into when it's low water.|a dark arched opening in a grey cliff with blue water running in
Seal|s_fur|#8f9aa3|#5a646e|pet|Swimmer+Herring,Skerry+Shoal,Warm rock+Shoal|Grey, fat and healthy. Can't be got off the rock before the tide takes it.|a chubby grey seal lying on a rock with its tail up and big black eyes
Sea urchin|s_life|#4a3f6a|#7f74a0|sharp,trouble|Reef+Swimmer,Reef+Passenger,Skinny-dipper+Reef|Purple, with spines all the way round, to be handled with a thick glove and kept wet.|one round dark purple ball covered in long spikes
Flounder|s_life|#a88a5a|#d9c79c|eat|Sandbank+Herring,Sandbank+Cod,Seabed+Cod,Seabed+Herring|Flat, because it lives on the bottom, with both eyes on the side that's up.|a flat oval brown fish with both eyes on the same side
Oyster|s_life|#a9a79b|#e9ecec|eat,luck|Seashell+Pearl,Mussel+Pearl,Seabed+Mussel,Seabed+Seashell|Eaten raw, with lemon. Look inside before you swallow, in case of a pearl.|an open grey rough oyster with shiny white inside and a wedge of lemon
Fjord|s_ground|#3f7f6f|#2a5f8f|pretty|Cliff+Cliff,Ocean+Cliff,The deep+Cliff|Takes a whole day to row if you stop for lunch.|two steep green mountainsides with a narrow strip of blue water between them
Sea glass|s_drift|#7fc9ae|#bfe6d8|pretty,luck|Grit+Ginger beer,Wave+Ginger beer,Beach+Ginger beer|Green, white and blue, from old bottles, with no sharp edges left.|three smooth frosted pieces of glass in green, blue and white
Coconut|s_food|#7a5230|#f7f3e8|eat,drink,float||Hairy on the outside, with milk in it. Open it over a cup.|one hairy brown coconut cut open with white inside, a half beside it
Lead line|s_gear|#8b98a5|#e9d9b0|travel|The deep+Twine,Anchor+Twine,Twine+Sonar,Sandbank+Twine|Lead and twenty fathoms of line, with a coloured rag tied on at every fathom.|a heavy grey lead weight on a coiled line with small coloured rags tied to it at even distances
Beach fire|s_beach|#f47f2a|#7a5230|warm,light,hot|Beach+Driftwood,Sunshine+Driftwood,Driftwood+Storm lantern,Sunset+Driftwood,Driftwood+Lamp oil,Beach+Storm lantern|Driftwood in a ring of stones, good for coffee and hard on the eyes.|a small orange fire on crossed grey sticks in a ring of stones
Palm|s_beach|#4fa04a|#a9784a|shelter,pretty|Beach+Coconut,Grit+Coconut,Sunshine+Coconut,Sandbank+Coconut,Coconut+Desert island|Not to be sat under when the coconuts are ripe.|a leaning palm tree with green leaves and two brown coconuts
Octopus|s_life|#c8552f|#e99a6a|scary,trouble,pet|Eel+Eel,Eel+Jellyfish,Eel+Knot|Orange, clever, all arms present. Found on the outside of its jar.|an orange-red octopus with a clever look holding a jar in one arm
Skinny-dipper|s_folk|#f2c09a|#8fae5a|scary,trouble|Sunset+Swimmer,Swimmer+Midnight sun,Swimmer+Grog,Swimmer+Aquavit,Swimming trunks+Seagull,Swimmer+Umbrella drink,Swimming trunks+Rogue wave|Grown man without his clothes. Please bring a towel when you collect him.|an embarrassed man on a beach holding a big bunch of green seaweed in front of himself
Hermit crab|s_life|#d9713a|#efd6ae|pet|Shrimp+Seashell,Tide pool+Seashell,Seashell+Lobster,Tide pool+Old boot|Put a bigger shell beside it when it looks cramped.|a small orange crab peeping out of a cream spiral shell
Sandcastle|s_beach|#e9c67c|#c9362c|pretty|Grit+Passenger,Grit+Holiday,Sandbank+Holiday,Grit+Bucket and spade,Beach+Bucket and spade,Sandbank+Bucket and spade|A few towers and a flag, good until high water.|a yellow sandcastle with four towers and a small red paper flag
Sea anemone|s_life|#e0692f|#f4b06a|pretty,pet|Skerry+Jellyfish,Tide pool+Jellyfish,Coral+Jellyfish,Seabed+Jellyfish,Tide pool+Deck mop|Opens when there's shrimp in the water.|an orange sea anemone with many wavy fingers on a grey stone
Cormorant|s_fur|#2b3338|#5f6f5a|scary,pet|The deep+Seagull,Seabed+Seagull,Diver+Seagull,Seagull+Oil slick|Stands with its wings out until they're dry.|a black bird on a rock with both wings spread wide open
Pickled herring|s_food|#9fb7c4|#e8ecea|eat|Sea salt+Herring,Herring+Barrel,Herring+Aquavit,Herring+Packed lunch|With onion, by the jar.|a glass jar with silver herring pieces, onion rings and red berries
Boat engine|s_gear|#d9462f|#4a5058|loud,travel||Pull the cord hard, and swear if you like. It starts on the ninth pull.|a small red outboard engine with a grey propeller and a puff of smoke
Cod|s_life|#a89a6a|#6f6a48|eat|Ocean+Fishing rod,The deep+Fishing rod,Seabed+Fishing rod,Ocean+Bait,Ocean+Fisherman,The deep+Fisherman,The deep+Bait,Fishing rod+Bait,The deep+Net,The deep+Trawler|Best from January to March. Save the liver for the children.|a fat olive-brown spotted fish with an open mouth and a little beard on its chin
Shrimp sandwich|s_food|#f3a77c|#f6e7b8|eat|Shrimp+Holiday,Shrimp+Packed lunch,Shrimp+Ship's biscuit,Shrimp+Ferry|Shrimps, mayonnaise and dill, with bread somewhere underneath.|a slice of bread with a tall heap of small orange shrimps, mayonnaise and dill
Net|s_gear|#5f8a7a|#c9a56a|trouble|Knot+Knot,Twine+Knot,Shoal+Twine,Twine+Fisherman,Herring+Twine|Green, tarred, by the fathom, with cork floats and one hole about the size of a seal.|a green fishing net hanging in a bunch with three brown cork floats
Raft|s_boat|#a88352|#6f8fa0|float,travel,build|Driftwood+Driftwood,Ocean+Driftwood,Tide+Driftwood,Driftwood+Knot,Driftwood+Barrel,Driftwood+Castaway|A few logs and some rope, for one person in calm weather.|five logs tied together with rope floating on blue water
Diver|s_folk|#c98a3a|#3f5f7f|scary|The deep+Swimmer,Seabed+Swimmer,Oyster+Swimmer,Pearl+Swimmer,Swimmer+Wreck,Swimmer+Diving helmet,Sailor+Diving helmet,Passenger+Diving helmet,Swimmer+Submarine|Complete with copper helmet and lead boots, air supplied by pump from above.|a heavy diver in a grey canvas suit with a copper helmet and lead boots
Sea chest|s_drift|#7a4f2c|#c9962f|trouble|Driftwood+Doubloon,Barrel+Doubloon,Doubloon+Doubloon,Wreck+Doubloon,Diver+Wreck,Beach+Treasure map,Treasure map+Desert island,Bucket and spade+Treasure map,Sea cave+Treasure map,Seabed+Wreck,Compass+Treasure map,Doubloon+Buccaneer|Brass bands, rope handle, locked, and sold without the key. It takes two men to lift.|a closed brown wooden chest with brass corners and a rope handle
Knot|s_gear|#d1b07a|#8a6a3c|luck,trouble|Twine+Twine,Twine+Sailor,Twine+Cabin boy,Octopus+Twine,Eel+Fishing rod,Twine+Tall ship,Twine+Dinghy|Ready-tied. Allow a whole winter if you want it undone.|one fat complicated knot on a piece of brown rope
Jetty|s_ground|#a98458|#5f8ba0|build|Skerry+Driftwood,Fjord+Driftwood,Beach+Raft,Skerry+Raft|Planks on posts, with an iron ring at the end for whatever comes in.|a short wooden jetty on posts over blue water with one iron ring at the end
Oil slick|s_drift|#2b2b33|#6f8fb0|trouble|Ocean+Boat engine,Tide+Boat engine,Reef+Motorboat,Reef+Trawler|Black, with all the other colours in it, spilled at the quay by one engine.|a black shiny puddle with a rainbow shimmer and one sad drop beside it
Dolphin|s_life|#6f9fc0|#dfeaf1|pet,travel,pretty|Wave+Shoal,Flying fish+Humpback,Flying fish+Seal|Follows the boat as far as the last skerry. The smile is how the mouth is made.|a grey-blue dolphin jumping in an arch
Humpback|s_life|#2f4a66|#c3d0da|scary,travel,music|The deep+Shoal,Spray+Spyglass,Spray+The deep|Blue-black, white under the tail, breath like a herring barrel.|a dark blue whale tail with white patches standing up out of the water
Swimming trunks|s_beach|#e36a2e|#2f6fa0|trouble|Holiday+Swimmer,Passenger+Skinny-dipper,Skinny-dipper+Customs officer,Skinny-dipper+Sail|Orange, with anchors, bought for the two weeks, with string where the elastic was.|orange swimming trunks with small blue anchors drying on a line
Beach towel|s_beach|#3fa58f|#f4efe2|warm,sleep,clean|Beach+Swimmer,Swimmer+Sail,Warm rock+Swimmer,Swimmer+Deckchair,Beach+Eiderdown|Striped and thick, for lying on first and drying off with after you've been in the water.|a folded turquoise and white striped towel with fringes
Desert island|s_ground|#f0d08a|#4fa04a|sleep|Skerry+Palm,Sandbank+Palm,Ocean+Palm,Castaway+Palm,Skerry+Coconut|Sand, one palm tree, room for one person lying down.|a tiny round yellow island with one palm tree and nothing else, in blue water
Sonar|s_gear|#1f6fb5|#9fd8c4|loud||Send one word down and wait for it to come back. The longer it takes, the deeper it is.|a round green glass dial in a brass ring with three pale rings on it and one bright dot
Lobster pot|s_gear|#a98a5a|#4a5f6a|eat|Driftwood+Net,Lobster+Net,Lobster+Twine,Seabed+Net|Sink it overnight with a fish head inside.|a half-round wooden cage with netting and a rope on top
Pufferfish|s_life|#e9c65a|#8f7a3a|scary,trouble|Herring+Sea urchin,Cod+Sea urchin,Sea urchin+Shoal|Round when it's frightened. Let it calm down before you try to wrap it.|a perfectly round yellow fish with short spikes and an offended face
Anchor|s_gear|#4a5560|#8f9aa3|luck|Pebble+Twine,Pebble+Knot,Seabed+Twine,Pebble+Dinghy|Cast iron, sound, with a length of rope. Tie the other end to the boat first.|one dark grey iron anchor with a piece of rope through the ring
Mast|s_gear|#a9703f|#f2ede2|build,travel|Oars+Sail,Wreck+Sail,Driftwood+Sailing boat,Palm+Sail|Straight pine, rope on both sides, lookout near the top, no ladder.|a tall wooden ship mast with a crossbar, two ropes and a small platform near the top
Bucket and spade|s_beach|#e34b35|#ffcf3f|build|Holiday+Sandcastle,Sandcastle+Cabin boy,Sandcastle+Passenger|Red tin bucket and a yellow spade. The sand has to be damp or the tower won't stand.|a red tin bucket with a yellow spade standing in it
Tide table|s_gear|#f7f3e8|#3f7fa0|write|Tide+Logbook,Ebb+Logbook,Tide+Sea chart,Ebb+Sea chart,Calculating machine+Tide,Calculating machine+Ebb|Find the day and read across. It's been right to the minute since the machine did it.|a thin open booklet with rows of small blue waves instead of letters and a string through one corner
Pilot|s_folk|#28357a|#f7f9fb|travel||Knows the way in past every rock on the coast. White cap, own boat.|a straight-backed man in a dark blue coat with brass buttons, a white cap under his arm and a coffee cup in his hand
Puffin|s_fur|#2f3640|#f08a2a|pet,pretty|Cliff+Seagull,Cliff+Parrot,Seagull+Parrot|Lands hard because the wings are on the small side.|a small black and white puffin with a big orange striped beak
Deckchair|s_beach|#d94a3a|#f4efe2|sleep,trouble|Driftwood+Holiday,Driftwood+Beach towel,Driftwood+Hammock|Handed down from grandfather to grandson, along with the place by the rail.|a red and white striped deckchair standing slightly crooked
Salmon|s_life|#ef8a5f|#7f93a0|eat|Fjord+Fishing rod,Fjord+Net,Fjord+Fisherman,Fjord+Shoal,Fjord+Flying fish,Fjord+Bait|Caught halfway up the waterfall where it was born.|a silver salmon with an orange belly leaping up a small waterfall
Icicle|s_water|#cfeaf6|#7fb8d8|sharp,shiny,drink||Hang it on the north side if you want it to last until spring.|one long pointed pale blue icicle with a drop at the tip
Davy Jones' locker|s_yarn|#2f4a55|#8fae9a|scary|Sea chest+Bad omen,The deep+Bad omen,Seabed+Bad omen,The deep+Sea chest,Seabed+Sea chest,The deep+Wreck|Green iron, door off one hinge, with all you've ever dropped over the side in it.|a rusty green metal cupboard on the seabed with a crooked door, a skeleton hand and a lost watch
Sea turtle|s_life|#5a8f5a|#b9a05a|pet,travel|Hermit crab+Long voyage,Seal+Seashell,Seashell+Long voyage|Over a hundred years old, shell in good order, always on the way somewhere.|a green sea turtle with a brown patterned shell, swimming
Castaway|s_folk|#d99a6a|#a98a5a|scary|Passenger+Desert island,Sailor+Desert island,Swimmer+Desert island,Buccaneer+Desert island,Sailor+Wreck,Dead calm+Raft,Swimmer+Raft,Raft+Sailor,Captain+Mutiny,Dinghy+Mutiny,Raft+Palm,Skerry+Swimmer,Desert island+Message in a bottle,Current+Swimmer|Thin, bearded, very talkative, with a coconut he calls by name.|a thin man with a very long beard and torn trousers holding a coconut under his arm
Lutefisk|s_food|#eef0dc|#c9cfa4|eat,scary|Jellyfish+Stockfish,Cod+Jellyfish,Tide pool+Stockfish,Foam+Stockfish|Boil it briefly and serve it with peas. It's meant to wobble.|a white plate with a wobbling see-through pale fish portion and green peas
Fisherman|s_folk|#e0a57a|#d9b03a|eat|Passenger+Fishing rod,Jetty+Fishing rod,Fishing rod+Dinghy,Fishing rod+Sailor,Herring+Dinghy,Net+Dinghy,Shoal+Net,Passenger+Oilskins,Rower+Fishing rod,Rower+Net|Quiet man with a pipe. Good place for cod known, location refused.|a bearded fisherman in a yellow rain hat with arms folded and a pipe
Wireless|s_gear|#8a5a34|#ffd23c|loud,magic,music||Same set as in the kitchens in the city, only with a voice in it.|a wooden box with a round cloth grille, one big brass dial without numbers and a wire going up out of it
Umbrella drink|s_food|#ff9f3a|#e2432f|drink,pretty,booze|Parasol+Coconut,Parasol+Pineapple,Parasol+Lime,Parasol+Grog,Parasol+Ginger beer,Pineapple+Lime,Coconut+Pineapple,Ginger beer+Pineapple,Pineapple+Grog,Coconut+Grog,Coconut+Lime,Holiday+Coconut,Holiday+Pineapple|Orange, with a cherry. Drink it before the sun gets to the ice.|an orange drink in a round glass with a tiny paper umbrella and a red cherry
Message in a bottle|s_drift|#6fae8a|#f3e9c9|write|Ginger beer+Castaway,Postcard+Castaway,Postcard+Ginger beer,Postcard+Aquavit,Ocean+Castaway,Castaway+Longing,Aquavit+Castaway|Cork good, paper dry, one line in pencil: To whoever finds this. Is it Tuesday?|a corked green bottle with a rolled up cream paper inside, floating
Midnight sun|s_weather|#ffb53a|#6f8fc0|light,pretty,magic|Sunshine+Sunset,Sunshine+North Pole,Sunset+North Pole,Sunset+Iceberg|Lit all night from May to July.|a round orange sun resting on a dark blue sea behind a black mountain, a clock beside it
Stockfish|s_food|#d9c48f|#9a8455|eat,build|Breeze+Cod,Sunshine+Cod,Gale+Cod,Warm rock+Cod,Driftwood+Cod,Cod+Twine|Cod, hung up in March and taken down in June. Soak it for a week before you boil it.|two stiff yellow-brown dried fish tied together at the tails hanging from a wooden pole
Albatross|s_fur|#f4f5f2|#5a626b|luck,travel|Ocean+Seagull,Seagull+Tall ship,Seagull+Bad omen,Seagull+Long voyage|Put it out in a good wind and don't sit up waiting for it to come back.|a large white bird with very long narrow dark-tipped wings, gliding
Wreck|s_drift|#6f5a48|#4f7f85|scary,trouble,build,shelter|Skerry+Sailing boat,Reef+Sailing boat,Hurricane+Sailing boat,Rogue wave+Sailing boat,Skerry+Tall ship,Reef+Tall ship,Hurricane+Tall ship,Tall ship+Iceberg,Skerry+Trawler,Sailing boat+Siren,Tall ship+Siren,Captain+Siren,Whirlpool+Tall ship,Whirlpool+Sailing boat,Whirlpool+Trawler,Sailing boat+Iceberg,Reef+Bad omen,Skerry+Bad omen,Hurricane+Trawler,Iceberg+Trawler,Tall ship+Sea serpent,Seabed+Motorboat|For firewood, nails and shelter. According to the map there was water enough.|half a broken brown wooden ship with ribs showing, lying on a rock
A reply|s_drift|#f3e9c9|#c9362c|magic|Ocean+Message in a bottle,Tide+Message in a bottle,Message in a bottle+Sweetheart,Message in a bottle+Word from land,Wireless+Message in a bottle|Sealed with red wax, wet at the edges: Received. It is Wednesday. Who are you?|a small opened cream letter with a red wax seal sticking out of a wet green bottle neck
Lamp oil|s_drift|#d9a441|#5c6773|light,warm,hot|Barrel+Oil slick,Oil slick+Storm lantern,Cod liver oil+Storm lantern,Barrel+Cod liver oil,Lighthouse keeper+Barrel|By the can, each good for seven lamps for one night. The captain has a standing order.|a dented brass oil can with a long thin spout and one golden drop at the end of it
Smuggler|s_folk|#4a4f45|#c08a4a|trouble,scary|Sea cave+Sailor,Sea cave+Fisherman,Sea cave+Doubloon,Sea cave+Aquavit,Sea cave+Barrel,Sea cave+Customs officer,Barrel+Customs officer,Customs officer+Aquavit|Delivers after dark, by the cave. Leave the money under the flat stone.|a man in a dark coat and pulled down hat carrying a small barrel, finger to his lips
Fish soup|s_food|#f0c987|#e07a3a|eat,warm,heal|Mussel+Cod,Shrimp+Cod,Cod+Ship's cook,Mussel+Ship's cook,Stockfish+Ship's cook,Shrimp+Ship's cook,Herring+Ship's cook,Salmon+Ship's cook,Shoal+Ship's cook,Flounder+Ship's cook|If there's an eye in yours it only means that the fish was fresh.|a blue enamel bowl of creamy orange soup with a shrimp and a fish tail sticking up
Fish and chips|s_food|#e0a040|#f3efe2|eat,warm|Cod+Ginger beer,Holiday+Cod,Beach fire+Cod|In a paper cone, with salt and vinegar.|a paper cone with golden chips and a piece of battered fish
Treasure map|s_drift|#e3c78a|#c9362c|travel,trouble|Sea chart+Doubloon,Sea chart+Buccaneer,Doubloon+Desert island,Buccaneer+Sea chest,Postcard+Buccaneer|Hard to use because whoever buried the chest couldn't draw.|a burnt-edged brown parchment with a dotted line and a red cross
Submarine|s_boat|#e0b030|#5f6a72|travel|The deep+Motorboat,The deep+Boat engine,Diver+Boat engine,Motorboat+Diving helmet,Humpback+Boat engine|Yellow, very cramped, with one round window. Shut the hatch before you go down.|a small round yellow-grey submarine with a periscope and one porthole
Storm lantern|s_gear|#d9462f|#ffd87a|light,warm,hot|Gale+Beach fire,Storm warning+Beach fire,Beach fire+Sea glass,Hurricane+Beach fire|Red tin and thick glass, burns all night on a cup of oil.|a red metal storm lantern with a yellow flame behind glass
Trawler|s_boat|#2f6f8f|#c9502f|travel,float,loud|Net+Boat engine,Net+Motorboat,Fisherman+Motorboat,Fisherman+Boat engine,Shoal+Motorboat,Shoal+Boat engine|Easy to find in fog if you listen for the gulls.|a stout blue and red fishing boat with a net hanging from a crane at the back
Anglerfish|s_life|#4a3f45|#ffe07a|scary,light|Cod+Storm lantern,Herring+Storm lantern,The deep+Storm lantern,Bait+Storm lantern,Shoal+Storm lantern,Flounder+Storm lantern|Keep your fingers away from the little lamp.|a dark brown round fish with huge teeth and a small glowing lamp on its forehead
Seasickness|s_yarn|#9fbf6a|#e8d9b0|trouble|Rogue wave+Passenger,Passenger+Dinghy,Wave+Ferry,Rogue wave+Ferry,Passenger+Trawler,Fish and chips+Ferry,Gale+Trawler,Rogue wave+Trawler,Lutefisk+Rogue wave|Stand at the rail on the side where the wind is behind you.|a round light green face with puffed cheeks leaning over a white railing
Ice floe|s_ground|#e6f4f9|#6fa9c9|float|Icicle+Icicle,Tide+Icicle,Wave+Icicle,Fjord+Icicle,Current+Icicle,Raft+Icicle,Ocean+Blizzard,Dead calm+Icicle,Fjord+Blizzard|Holds a grown man if he stands in the middle and it isn't later than April.|a flat white and pale blue slab of ice floating in dark water
Foghorn|s_gear|#c9502f|#d9a02e|loud,scary,music|Sea mist+Boat engine,Sea mist+Lighthouse keeper,Sea mist+Ferry,Sea mist+Concertina,Sea mist+Buoy|One long blast every minute for as long as you can't see the jetty.|a big red and brass horn on a small white tower with sound rings
Pineapple|s_food|#f0b52e|#4f8f3f|eat,pretty|Sea urchin+Coconut,Sea urchin+Palm,Umbrella drink+Palm|Yellow inside, prickly to carry.|one golden pineapple with a green leafy crown
Bad omen|s_yarn|#3a3a48|#a9b0c0|scary,trouble,magic||Not to be taken on board on a Friday.|a black bird sitting on an empty rocking chair on a ship's deck
Packed lunch|s_food|#d9b98a|#8fb0a0|eat|Ship's cook+Rower,Ship's cook+Fisherman,Ship's cook+Passenger|Brown bread and brown cheese, in a red tin that stays dry in an open boat.|a tin lunch box with two slices of brown bread with brown cheese and greaseproof paper
Parrot|s_fur|#d9382c|#2f8fc0|loud,pet,pretty|Seagull+Palm,Seagull+Buccaneer,Seagull+Desert island,Puffin+Buccaneer,Puffin+Palm|Careful what you say when it's in the room.|a red parrot with blue and yellow wings sitting on a wooden perch
Barrel|s_gear|#9a6a3a|#5f6a72|build,float|Driftwood+Ginger beer,Driftwood+Pickled herring,Driftwood+Grog,Driftwood+Aquavit|Oak, thirty gallons, iron hoops. Fill it with water first so that the staves swell.|one brown wooden barrel with dark iron hoops
Motorboat|s_boat|#f4f4ef|#d9462f|loud,travel,float|Dinghy+Boat engine,Raft+Boat engine,Sailing boat+Boat engine,Oars+Boat engine|White with a red stripe, fast, heard from a good way off.|a small white motorboat with a red stripe, nose up, foam behind
Otter|s_fur|#8a6242|#cdb08c|pet|Ocean+Ship's cat,Seal+Ship's cat,Fjord+Ship's cat|Eats lying on its back in the water, so let it finish the mussel before you pick it up.|a brown otter floating on its back with a mussel on its belly
Fishwife|s_folk|#d98a6a|#3f7f8f|loud,trouble|Jetty+Cod,Jetty+Shoal,Fisherman+Sweetheart,Herring+Foghorn,Cod+Foghorn|Clean apron, rolled-up sleeves, loud voice. Shouts the price before you've asked for it.|a stout woman with a headscarf and apron holding up a big fish and shouting
Iceberg|s_ground|#cfe6f2|#3f7fa8|scary,trouble,float|Ocean+Icicle,Ice floe+Ice floe,Cliff+Icicle,The deep+Ice floe,Ocean+Ice floe,Cliff+Ice floe|White on top and blue underneath, with most of it underneath.|a white iceberg with a small tip above the water and a huge blue lump below
Lifebuoy|s_gear|#f0672f|#f7f4ea|float|Swimmer+Buoy,Twine+Buoy,Buoy+Rescue,Barrel+Rescue|Cork, orange and white, to be thrown a little past him so that he drifts onto it.|one orange and white ring lifebuoy with a rope around it
Rescue|s_yarn|#f0672f|#ffd87a|heal,warm|Castaway+Lifeboat,Castaway+Ferry,Castaway+Trawler,Tall ship+Castaway,Castaway+Motorboat,Lifebuoy+Castaway,Captain+Castaway,Castaway+A reply,Castaway+Message in a bottle,Message in a bottle+Lifeboat,Swimmer+Lifeboat,Swimmer+Twine,Wreck+Lifeboat,Gale+Lifeboat,Rogue wave+Lifeboat,Storm warning+Lifeboat,Castaway+Sailing boat,Castaway+Dinghy,Castaway+Wireless,Wireless+Wreck|Get hold of the wrist, because a wet hand slips. Blankets and coffee are down in the cabin.|a hand in a yellow sleeve pulling another wet hand up over the edge of a boat
Fishing rod|s_gear|#a9743a|#5f8ba0|eat|Driftwood+Twine,Twine+Oars,Twine+Bait|Bamboo, with line, hook and a red and white float.|a bent brown fishing rod with a line and a small red and white float
Old boot|s_drift|#5f4a35|#3f7f78|trouble|Seaweed+Fishing rod,Sandbank+Fishing rod,Seaweed+Bait,Fishing rod+Wreck|Left foot, from the bottom of the harbour, laces good.|a wet brown leather boot hanging on a fish hook, dripping, with seaweed on it
Blizzard|s_weather|#dce7ee|#8fa5b5|scary,trouble|Breeze+Icicle,Gale+Icicle,Hurricane+Icicle,Sideways rain+Icicle,Gale+North Pole,Sea mist+Icicle|Hold on to the rope between the house and the shed.|a swirl of white snow and grey wind around a half buried signpost
Oilskins|s_gear|#f2c02e|#c08f1a|shelter,warm|Sideways rain+Fisherman,Sideways rain+Sail,Sideways rain+Sailor,Sideways rain+Captain,Spray+Fisherman,Spray+Sailor,Gale+Fisherman|Yellow, oiled twice, with hat. Still tacky under the arms.|an empty yellow raincoat and rain hat hanging on a peg
Buoy|s_gear|#e2432f|#f4efe2|float,loud|Anchor+Barrel,Twine+Barrel,Anchor+Lifebuoy,Barrel+Reef|Red and white, with a bell on top that rings when there's a swell.|a red and white striped cone buoy with a bell on top, tilting in the water
Diving helmet|s_gear|#c07a3a|#5f7f8a|shiny,scary|Sea glass+Diver,Sea glass+Barrel,Diver+Barrel|Copper, with one small round window. Goes on with an eighth of a turn.|a round copper diving helmet with a small round window and bolts
One that got away|s_yarn|#3f6f86|#a9c4cf|scary|Cod+Fish story,Fisherman+Fish story,Fishing rod+Fish story,Humpback+Fishing rod,Eel+Fish story,Fisherman+Eel,Humpback+Fish story|Comes as a broken line and a good view of the tail.|a snapped fishing line and a huge blue tail disappearing in the water
Sail|s_gear|#f5efdf|#c9b48a|travel,shelter|Beach towel+Twine,Beach towel+Fishing rod,Breeze+Hammock,Raft+Hammock|Cut from a double bedsheet and hemmed at home, for light winds.|one triangular cream sail full of wind on a short mast
Dinghy|s_boat|#3f8f6f|#f4efe2|float,travel,shelter|Raft+Oars,Driftwood+Oars,Jetty+Fjord,Driftwood+Fisherman|Goes on a rope behind the big boat. Bail it out before you get in.|a small round green rowing dinghy with a white rim
Calculating machine|s_gear|#6f7a80|#e9b93f|write,magic||Brass and grey steel with a crank, fed with all that the boats have called out.|a big brass and grey machine of cogwheels and pulleys with a crank at the side and a small window with a paper strip coming out
Bait|s_gear|#c97a55|#7a8f9a|trouble|Shrimp+Fishing rod,Mussel+Fishing rod,Shrimp+Fisherman,Mussel+Fisherman,Herring+Fishing rod|Half a shrimp on a hook. Works better the worse it smells.|a shiny fish hook with half a shrimp on it
Log line|s_gear|#c98a4a|#e9d9b0|travel|Knot+Sailing boat,Knot+Current,Knot+Tall ship,Knot+Logbook|Line on a reel with a knot at every length, to be counted as they run out over the stern.|a wooden reel of thin rope with knots in it at even distances and a small flat wooden board at the end
Eider|s_fur|#f1f1ea|#2f3a40|pet,warm|Puffin+Eiderdown,Seagull+Eiderdown,Archipelago+Seagull|Says ooh if you come too near the nest.|a plump black and white duck with a pale green neck floating on water
Walrus|s_fur|#a87f63|#f2ead8|loud,scary|Seal+Ice floe,Seal+Icicle,Seal+Iceberg,Seal+Foghorn|Brown and wrinkled, with long tusks, whiskers and a strong smell of mussels.|a big brown walrus with two long white tusks and a thick moustache
Fish story|s_yarn|#8fb4c9|#e0a57a|trouble|Fisherman+Fisherman,Fisherman+Grog,Passenger+Fisherman,Fisherman+Sailor,Sailor+Sailor,Fisherman+Sea serpent,Fishing rod+Fisherman,Sailor+Sea serpent,Fisherman+Siren,Captain+Sea serpent,Fisherman+Cod,Fisherman+One that got away,Holiday+Fisherman|Grows a few inches every winter if it's told now and then.|two hands held very far apart with a tiny silver fish between them
Concertina|s_gear|#b5402f|#e9d9b0|music,loud||Pull, push and press the buttons. One of them sticks in wet weather.|a six-sided red and brass concertina, half open
Hammock|s_gear|#e0c48a|#6f9a8a|sleep|Net+Sailor,Net+Palm,Twine+Palm|Green and cream stripes. Hang it high, because it sinks when you get in.|a striped green and cream hammock hanging between two posts with a round bulge in it
Spyglass|s_gear|#b9812c|#4f3a28|shiny|Sea glass+Captain,Sea glass+Sailor,Sea glass+Sea glass,Sea glass+Buccaneer|If the ship looks further off than it did before, you're holding it the wrong way round.|a brass and leather spyglass pulled out to full length
Customs officer|s_folk|#2f4a6f|#d9b03a|write,scary,trouble|Jetty+Smuggler,Smuggler+Ferry,Sea chest+Jetty,Jetty+Aquavit,Ferry+Aquavit|Opens all boxes on the quay, by hand, one at a time. Have the lid off when he comes.|a stern man in a dark blue uniform and cap looking into a suitcase with a torch
Lighthouse keeper|s_folk|#e0ab80|#3a5f7a|light|Fisherman+Storm lantern,Sailor+Storm lantern,Light on the rock+Sailor,Light on the rock+Fisherman|Comes with jumper, keys and oil can. Keeps the five lamps on this coast, but not the sixth.|a thin old man in a dark blue jumper with a ring of keys and an oil can
Oars|s_gear|#c08a4a|#d9462f|travel,build|Driftwood+Dinghy,Driftwood+Rower,Dead calm+Dinghy,Dead calm+Sailing boat,Dinghy+Headwind|Red blades, leather on the handles, by the pair. Length to fit the green dinghy.|two crossed wooden oars with red blades
Ship's cat|s_fur|#6f6a66|#f2ede2|pet,luck,sleep,warm|Herring+Trawler,Herring+Tall ship|Kept for the rats. Don't give it fish until it's been round the hold.|a grey striped cat with a white chest asleep in a coil of rope
Word from land|s_yarn|#e9b93f|#7a5230|luck||Came in over the wireless. The whole quay's heard that it came, and they're all guessing what it said.|a small paper speech bubble cut out of newspaper with a yellow glow round it and no letters
Sailing boat|s_boat|#f5f2e8|#2f6fa0|float,travel,pretty|Raft+Sail,Sail+Dinghy,Driftwood+Sail,Holiday+Sail|Duck when it turns.|a small blue sailing boat with one white sail heeling over
Eiderdown|s_fur|#f3ead9|#8fb0c4|warm,sleep|Eider+Hammock,Beach towel+Eider,Eider+Blizzard|Filled with down from the nests when the young have flown. Leaks at one corner.|a thick puffy cream quilt with one small feather sticking out
Narwhal|s_life|#8fa9b8|#f0e8d4|sharp,magic|Dolphin+Icicle,Dolphin+Cutlass,Dolphin+Swordfish,Humpback+Swordfish,Swordfish+Ice floe|Put a cork on the point before you carry it through a door.|a grey-blue spotted small whale with one long twisted cream tusk
Sailor|s_folk|#f0b48a|#24466f|loud,trouble,travel|Passenger+Sailing boat,Passenger+Sail,Swimmer+Sailing boat,Sailing boat+Fisherman,Sail+Rower,Passenger+Tall ship,Tall ship+Cabin boy,Sailing boat+Cabin boy,Captain+Cabin boy,Knot+Cabin boy,Cabin boy+Long voyage,Passenger+Tattoo,Cabin boy+Tattoo|Walks as if the quay was rolling when he's been more than a month at sea.|a young sailor in a blue and white striped shirt and round white cap
Deck mop|s_gear|#d9d3c3|#8a6a3c|clean|Octopus+Driftwood,Foam+Cabin boy,Cabin boy+Seasickness,Driftwood+Jellyfish|Cotton head, long handle. Rinse it in fresh water or it goes stiff.|a mop with a brown handle and grey stringy head in a tin bucket
Rower|s_folk|#f0b48a|#2f6f9f|travel|Oars+Dinghy,Passenger+Oars,Swimmer+Oars,Swimmer+Dinghy,Oars+Sailor,Octopus+Oars|Strong back, sore hands, paid by the trip.|a sweating man with his back turned forward, pulling two oars in a narrow boat
Draugen|s_yarn|#3f5a4a|#e0b02e|scary,magic|Dinghy+Bad omen,Fisherman+Bad omen,Oilskins+Bad omen,Rower+Bad omen,Seaweed+Oilskins,Fisherman+Ghost ship,Sailor+Ghost ship,Captain+Ghost ship|In yellow oilskins, rowing half a boat. Not to be waved to.|a dark figure in yellow oilskins with seaweed for a face, rowing half a boat
Headwind|s_weather|#9fb6c2|#e5edf0|trouble|Breeze+Rower,Breeze+Oars,Gale+Rower,Gale+Oars|Straight from the front, both on the way out and on the way home.|a puffing grey cloud face blowing straight at a tiny rowing boat
North Pole|s_ground|#f4f8fb|#d9462f|travel|Iceberg+Iceberg,Ice floe+Polar explorer,Iceberg+Polar explorer,Blizzard+Polar explorer,Compass+Ice floe,Compass+Iceberg,Compass+Icicle,Compass+Polar explorer|Walk until the needle points straight down and then look for a pole with stripes on.|a red and white striped pole with a gold ball on top standing in white snow
Rubber duck|s_drift|#ffd02e|#f08a2a|float,pet|Eider+Buoy,Eider+Lifebuoy|One of thirty thousand from a container that went over the side.|one bright yellow rubber duck with an orange beak
Sea serpent|s_life|#3f8f6a|#cfd98a|scary,magic|Eel+Bad omen,Fish story+Bad omen,Octopus+Bad omen,Humpback+Bad omen|Green, with two humps, or four according to the vicar.|a green sea serpent with three humps above the water and a small surprised head
Cod liver oil|s_food|#e6b23a|#5f7f5a|heal|Cod+Scurvy,Cod+Oil slick,Cod+Cabin boy|One spoonful every morning from September to April, and then a bit of bread.|a brown medicine bottle with a yellow oil drop on a big spoon and a small fish beside it
Ferry|s_boat|#f4f4ef|#2f7f4f|travel,float|Fjord+Motorboat,Passenger+Motorboat,Archipelago+Motorboat,Jetty+Motorboat|Leaves on Saturday at ten past two. If you've got luggage, be on the quay a bit before.|a chunky white and green car ferry with an open bow
Harpoon|s_gear|#a98a5a|#8b98a5|sharp,scary|Twine+Cutlass,Driftwood+Cutlass,Fishing rod+Cutlass,Driftwood+Swordfish,Humpback+Fisherman,Twine+Swordfish|Iron point, ash shaft. Make sure you aren't standing in the rope.|a long wooden harpoon with a barbed iron tip and a coil of rope
Tall ship|s_boat|#7a4f2f|#f2ead4|float,travel,pretty|Sail+Sail,Sail+Sailing boat,Mast+Mast,Sailing boat+Figurehead|Cream sails and a great many ropes, all of them with names.|a big brown wooden ship with three masts full of cream sails
Polar explorer|s_folk|#6f5a48|#e6eef3|travel|Captain+Ice floe,Captain+Iceberg,Passenger+Ice floe,Passenger+North Pole,Sailor+North Pole,Captain+Blizzard,Sailor+Blizzard,Sailor+Ice floe,North Pole+Long voyage,Passenger+Blizzard|Feed him well before he goes and make sure that he's got the flag with him.|a man in a big brown fur hood with icicles in his beard, holding ski poles
Captain|s_folk|#e6ab80|#1f2f4a|loud,scary,travel|Sailing boat+Sailor,Tall ship+Sailor,Sailor+Ferry,Sailor+Compass,Sailor+Medal,Sailor+Logbook,Sailor+Sea chart,Sailor+Spyglass|Blue coat with gold buttons. Not to be woken unless there's water in the cabin.|an old captain with a white beard, a dark blue cap and gold buttons
Whale song|s_yarn|#2f5f8f|#a9d0e0|music,sleep|Humpback+Concertina,Humpback+Shanty,Humpback+Longing,Humpback+Siren,Humpback+Foghorn,Sonar+Humpback|Very low and very slow. Can be heard by the next one hundreds of miles away.|a blue whale with its mouth slightly open and three soft round sound rings drifting away
Lifeboat|s_boat|#f0672f|#f7f4ea|float,shelter,travel|Dinghy+Lifebuoy,Lifebuoy+Motorboat,Motorboat+Rescue,Dinghy+Rescue|Orange, covered, launched from the rails in any weather.|a covered orange lifeboat with a white stripe and a rope along the side
Cabin boy|s_folk|#f0bd96|#6f8fa8|loud,clean|Passenger+Deck mop,Sailor+Deck mop,Captain+Deck mop,Tall ship+Deck mop|Small, barefoot and quick up the mast. The shirt was the smallest one we had.|a small boy in a far too big striped shirt, bare feet, saluting
Ghost ship|s_boat|#9fc0b5|#4a5f6a|scary,magic,travel|Tall ship+Bad omen,Sailing boat+Bad omen,Wreck+Bad omen,Sea mist+Bad omen,Sea mist+Wreck,Sea mist+Tall ship,Tall ship+Draugen,Trawler+Bad omen,Ferry+Bad omen,Sailing boat+Draugen|Found adrift, kettle still warm, table laid for one more than the crew.|a pale green see-through sailing ship with torn sails on a patch of mist
Icebreaker|s_boat|#c9362c|#f4f4ef|loud,travel,float|Motorboat+Ice floe,Motorboat+Iceberg,Boat engine+Ice floe,Boat engine+Iceberg,Ferry+Ice floe,Tugboat+Ice floe,Motorboat+North Pole,Trawler+Ice floe|Red, broad, with a bow of thick steel for going straight ahead.|a heavy red ship with a white top pushing through cracked ice
Tugboat|s_boat|#c9402c|#2f3f4f|travel,float|Twine+Motorboat,Motorboat+Wreck,Tall ship+Motorboat|Small, but has once pulled a whole shop here from the city.|a small sturdy red tugboat with a black funnel and tyres along the side
Buccaneer|s_folk|#c9362c|#2b2f38|scary,trouble,loud|Sailor+Doubloon,Tall ship+Doubloon,Captain+Parrot,Sailor+Parrot,Tall ship+Parrot,Sailor+Cutlass,Cutlass+Wooden leg,Wooden leg+Parrot,Captain+Treasure map,Sailor+Treasure map,Captain+Doubloon|Works for a share of whatever is found. Keep the spoons locked up.|a grinning man with a red headscarf, gold earring and a striped sash
Shanty|s_yarn|#c9832f|#24466f|music,loud|Sailor+Concertina,Tall ship+Concertina,Grog+Concertina,Fisherman+Concertina,Captain+Concertina,Buccaneer+Concertina,Jetty+Concertina,Concertina+Longing,Parrot+Concertina|For hauling on ropes. Pull on the last word of every line.|three small sailors with open mouths pulling on the same rope in a row
Return ticket|s_drift|#e9d9b0|#c9472f|travel,write||Valid on Sunday if you can still read it.|a small stiff cream coloured ticket with one corner clipped and a red stripe
Ship's biscuit|s_food|#cfa866|#94733c|eat,build|Pebble+Ship's cook,Grit+Ship's cook,Packed lunch+Tall ship,Packed lunch+Sailor,Packed lunch+Long voyage,Packed lunch+Ship's cook|Baked twice, keeps for years. Soak it before you bite.|one round hard yellow-brown biscuit with holes and a bite mark that failed
Ship's cook|s_folk|#e8b48c|#f4f4ef|eat,scary|Beach fire+Sailor,Fish soup+Sailor|Large man with his own spoon and two recipes, both of them soup.|a fat cook with a white hat, a wooden spoon and a tattoo on his arm
Logbook|s_gear|#2f4a5f|#e9dcbb|write,sleep|Postcard+Captain,Captain+Long voyage,Captain+Fish story,Postcard+Long voyage,Captain+Weather forecast|One line a day, in ink. Forty days of water so far, and one page missing.|a thick dark blue book with a brass anchor on the cover and a wet corner
Polar bear|s_fur|#f7f6ee|#c9d6de|scary,warm|Seal+North Pole,Seal+Blizzard,Walrus+North Pole|White, apart from the nose, and very hard to find in snow.|a large white polar bear holding one paw in front of its black nose
Compass|s_gear|#c9962f|#f3ead2|travel,shiny|Sea mist+Sailor,Sea mist+Captain,Sea mist+Sea chart,Captain+North Pole,Sea chart+North Pole|Points north if you keep it away from the knife in your pocket.|a round brass compass with a red and white needle, lid open
Wooden leg|s_yarn|#b07a42|#6f4a28|build|Driftwood+Buccaneer,Humpback+Captain,Captain+Harpoon,Buccaneer+Harpoon,Sailor+Harpoon|Oak, with a leather cup, for the right leg. How the old one went depends on who's asking.|one turned wooden peg leg with a leather cup on top
Jig|s_yarn|#e0a03a|#2f6f8f|music,loud|Wooden leg+Concertina,Passenger+Concertina,Holiday+Concertina,Sailor+Shanty,Grog+Shanty,Wooden leg+Shanty,Beach+Concertina,Midnight sun+Concertina|Keep the arms folded and let the legs get on with it until the tune is over.|a sailor dancing with folded arms and one leg kicked high, sweat drops flying
Longing|s_yarn|#6f8fb5|#f0c08a|trouble||By the window, weight unknown. Worst in the evenings and when there's music.|a small lit window with a curtain and an empty chair turned towards the sea
Sea chart|s_gear|#efe3bd|#5f9fb5|write,travel|Ocean+Captain,Archipelago+Captain,Reef+Captain,Sandbank+Captain,Skerry+Captain,Captain+Compass,Lead line+Captain,Lead line+Fjord,Pilot+Archipelago|Go slowly where there's nothing drawn.|a rolled out cream chart with blue coastlines, a pair of brass dividers on it
St Elmo's fire|s_yarn|#6fb8ff|#4a3a7a|light,scary,magic|Storm lantern+Bad omen,Mast+Bad omen|Blue, cold, seen at the top of the mast when there's thunder about.|the top of a dark wooden ship's mast with small cold blue flames at the tips
Fiddler crab|s_life|#e39a2f|#3f6f8f|pet,sharp|Hermit crab+Concertina,Hermit crab+Shanty,Hermit crab+Jig|One claw very large, the other hardly worth boiling.|an orange crab with one giant claw held like a violin under its chin
Signal flag|s_gear|#ffd23c|#1f4fa8|pretty|Beach towel+Mast,Beach towel+Oars,Swimming trunks+Mast,Beach towel+Sailor|Look it up before you hoist it. This one means that you're on fire.|a square flag in yellow and blue halves flying from a short stick
Medal|s_yarn|#ffc930|#2f6fa0|shiny,luck|Captain+Rescue,Sailor+Rescue,Rescue+Rower,Rescue+Fisherman,Rescue+Lifeboat|Gold star on a blue and white ribbon, for jumping in after a man.|a star-shaped gold medal on a blue and white ribbon
Tattoo|s_yarn|#2f5f8f|#e6ab80|pretty,write,luck|Anchor+Sailor,Octopus+Sailor,Sailor+Sweetheart,Sailor+Grog,Anchor+Captain,Buccaneer+Sweetheart,Anchor+Buccaneer|Anchor and heart, done freehand. Look at the spelling before you pay for any writing.|a thick bare upper arm with a blue anchor and a red heart drawn on it
Cutlass|s_gear|#cfd8de|#c9962f|sharp,shiny,scary|Sailor+Buccaneer,Captain+Buccaneer,Buccaneer+Customs officer,Buccaneer+Swordfish|Oil it now and then or it'll stick in the sheath.|a short wide curved sword with a brass hand guard
Siren|s_yarn|#3f9f9a|#e0b06a|music,scary,magic,pretty,trouble|Reef+Shanty,Skerry+Shanty,Skerry+Sweetheart,Reef+Sweetheart,Skerry+Figurehead|Long green hair, golden comb and a very good voice, with a pair of wax earplugs.|a woman with long dark green hair sitting on a rock, singing, with bird wings and a golden comb
Grog|s_food|#a9622a|#d9c08a|drink,warm,sleep,booze|Sailor+Barrel,Barrel+Buccaneer,Captain+Barrel,Fisherman+Barrel,Tall ship+Barrel,Sailor+Lime,Sailor+Aquavit,Lime+Aquavit|Hot, in a tin mug, with a slice of lime.|a dented tin mug with steaming brown drink and a slice of lime
Swordfish|s_life|#3f6f9f|#c9dbe6|sharp,scary,eat|Herring+Cutlass,Cod+Cutlass,Shoal+Cutlass,Salmon+Cutlass,Flounder+Cutlass|Carry it with the point in front and go slowly round corners.|a blue fish with a very long pointed sword for a nose
Sweetheart|s_folk|#c9462f|#f2c9a0|pretty|Sailor+Longing,Captain+Longing,Postcard+Longing,Sunset+Longing,A reply+Longing,Buccaneer+Longing,Lighthouse keeper+Longing|Comes down to the quay in her red dress when there's a sail in sight, in case it's him.|a woman in a red dress and wind-blown brown hair waving a white handkerchief
Lime|s_food|#8fc53a|#d7eaa0|heal|Ship's cook+Scurvy,Grog+Scurvy,Desert island+Scurvy,Umbrella drink+Scurvy|Small, green, sour, against scurvy.|one bright green lime with a cut half showing its segments
Scurvy|s_yarn|#b9a24a|#7a5a3a|scary,trouble|Sailor+Ship's biscuit,Ship's biscuit+Buccaneer,Dead calm+Sailor,Dead calm+Tall ship,Sailor+Long voyage,Ship's biscuit+Long voyage|Loose teeth, sore legs, bad temper. Comes from living on biscuit.|a yellowish smiling mouth with only three teeth left and one tooth falling
Aquavit|s_food|#e9c25a|#9a6a3a|drink,warm,booze|Barrel+Long voyage,Pickled herring+Grog,Lutefisk+Grog|Tastes best when it's been across the equator and back in the barrel.|a clear bottle of golden spirit with a sprig of dill and one tiny stemmed glass
Long voyage|s_yarn|#3f7fa0|#e9d9b0|travel|Ocean+Tall ship,Ocean+Sailing boat,Tall ship+Compass,Tall ship+Sea chart,Sailing boat+Sea chart,Sailing boat+Compass,Captain+Sea chart,Headwind+Sailing boat,Headwind+Tall ship,Ocean+Longing,Sailing boat+Longing,Ocean+Farewell,Ocean+Emigrant,Captain+Logbook,Sea chart+Compass,Tall ship+Farewell,Sailing boat+Farewell|Take a book for when you've heard all the stories on board.|a wooden globe with a small ship on it and a dotted line going all the way round
Homecoming|s_yarn|#f0b04a|#7a4f35|warm,shelter|Rescue+Longing,Long voyage+Longing,Rescue+Sweetheart,A reply+Sweetheart,Longing+Emigrant,Compass+Longing,Castaway+Sweetheart,Medal+Sweetheart|If it's been a long time, the dog may be the only one who knows you.|an open house door with warm yellow light and a sea bag on the step, a brown dog jumping
Figurehead|s_drift|#c98a5a|#2f7f9f|pretty,luck|Driftwood+Sweetheart,Tall ship+Sweetheart,Driftwood+Siren|To be bolted on under the bowsprit, looking forward. Paint her every spring.|a carved wooden lady with a blue dress and yellow hair from the bow of a ship
Emigrant|s_folk|#7a6a55|#b9c4c9|travel|Passenger+Longing,Ferry+Longing,Fisherman+Longing,Tall ship+Longing,Passenger+Long voyage,Fjord+Longing|One trunk, one cheese and a ticket for one way. Travels on the lower deck.|a man in a brown coat and cap sitting on a wooden trunk with a small bundle
Farewell|s_yarn|#f4f1e6|#6f8fa8|travel|Jetty+Emigrant,Sweetheart+Emigrant,Tall ship+Emigrant,Ferry+Emigrant,Ferry+Sweetheart,Jetty+Sweetheart,Long voyage+Sweetheart,Sailing boat+Sweetheart|You wave from the end of the jetty until you can't see them any longer.|a white handkerchief waving from a hand over the end of a wooden jetty
Mutiny|s_yarn|#c9362c|#3a3f48|loud,trouble,scary|Sailor+Captain,Captain+Scurvy,Dead calm+Captain,Captain+Captain,Fish soup+Fish soup,Lutefisk+Captain,Lutefisk+Sailor,Captain+Cutlass,Fish soup+Long voyage|Usually starts in the galley. Watch out when it's soup for the third day running.|a captain's blue hat being lifted off by three raised fists, one holding a spoon
Equator|s_yarn|#f0a02e|#2f8fa8|warm|Sunshine+Long voyage,Sunburn+Long voyage,Sunshine+Sea chart|Runs right round at the widest place. The line on the chart can't be seen from the boat.|a small globe wearing a thick golden belt round the middle with a buckle
Edge of the world|s_yarn|#2f5f7f|#cfe6ee|scary,magic|Sea serpent+Long voyage,Sea chart+Sea serpent,Bad omen+Long voyage|The sea goes over here, day and night. Turn back as soon as you can hear it.|a flat disc of blue ocean with water pouring off the rim and a tiny ship turning round
The horizon|s_yarn|#ffd9a0|#2f6fa0|magic,pretty|Edge of the world+Longing,Edge of the world+Emigrant|Blue, quite straight, always the same distance away.|a thin glowing golden line between blue sea and pale sky, held in two cupped hands
The innocent shark|lost|#8b99a3|#dfe6ea|pet||Never bit anyone. It was a deckchair.|a small grey toy shark standing on its tail, fins folded, looking deeply hurt
The best chip|lost|#f2c14b|#c98a2a|eat||The last one in the paper, still on the little wooden fork, with one bite gone.|one fat golden chip on a small wooden fork, a little bite out of the top
Day twelve|lost|#efe6cf|#3f7f6f|write,scary||Whatever came by that day took a bite out of the log and left some of its suckers in it.|a loose yellowed logbook page with a big round bite out of the side and three green sucker marks
The plug|lost|#2f343a|#9aa5ad|trouble||Don't pull it before you know what's on the other end of the chain.|a big black rubber bath plug with a heavy rusty anchor chain
The actual length|lost|#9fb6c4|#c98a4a|trouble||Four inches if you include the tail.|a very small silver fish lying at one end of a very long plain wooden ruler
The last long summer|lost|#e0503c|#ecca84|warm,pretty||Small red sandal, full of sand, still warm, smelling of sun cream and wet wool.|one small red child's sandal full of yellow sand, with a daisy stuck in it
The line|lost|#d9402f|#3f8fc0|travel||Thinner than it looks on the map. The whole ship had been looking out for something wider.|a thin red thread wound round a small blue globe, the loose end hanging down
The crew|lost|#bcdce8|#5d8fb0|loud,scary||Very pale men with spoons who'd only gone up on deck to have a look.|five small pale blue see-through sailors in a row, each holding a soup spoon
The eighth sea|lost|#2f7fa8|#f7f9fb|clean||Quite small, with a tide of its own, in an enamel bowl.|a small blue sea with one white wave and one tiny island, inside an enamel washing-up bowl
A heart|lost|#d9302f|#8f1f1f|pretty||Runs down if it isn't wound up every evening.|a round red tin heart with a brass wind-up key in its side
The pillowcase|lost|#f7f9fb|#3f7fc0|sleep||Blue stripes, one of a set. The sheet that goes with it was made into a sail.|a white pillowcase with blue stripes, hanging from a clothes line by two wooden pegs
Good advice|lost|#ffd23c|#f29a1f|heal||One large bottle of sun cream, full, seal not broken.|a fat yellow tube of sun cream, quite full, with a small orange sun on it
The other 29 999|lost|#ffd02e|#f2922a|pet,loud,float||To be kept together. They all want to hear how it went for the one that got out.|a high heap of small yellow rubber ducks, all looking the same way
Verse twenty-three|lost|#f3e6c0|#d9402f|music,loud||About a lobster, as far as one can tell. Not to be sung when the vicar is on the quay.|a rolled up sheet of yellowed paper with a red lobster claw sticking out of the end
The fortieth herring|lost|#a9bfcc|#3f6f8f|luck||Slipped off the table when she looked up, with its things in a red spotted cloth.|a silver herring standing on its tail, with a small red bundle on a stick over its shoulder
The last match|lost|#d9302f|#e3c08a|light,warm||Quite dry, from being kept in the lining of a cap.|one big wooden match with a round red head, standing upright, not lit
The X|lost|#d9302f|#ecca84|trouble||Put it down where you want people to dig.|two rough planks nailed together in a slanting cross, painted bright red, sand on them
His dignity|lost|#f7f9fb|#23272e|pretty||Stiff collar and red bow tie, wet through but still standing up by themselves.|a stiff white shirt collar with a black bow tie, dripping, standing upright on its own
What she said|lost|#f7f9fb|#d98a3a|loud||Shouted three times from the quay, the last time so loud that the big ship said yes.|a white speech bubble with a small steaming plate of dinner in it, water dripping from its edge
The key to room six|lost|#d9a441|#8a6a2a|shelter,shiny||On a chain of brass beads, to stop guests from taking it home.|an old iron key chained to a shiny brass ball as big as an apple
A pinch of nutmeg|lost|#8a5a34|#c3ced8|eat||Grated over the soup when it's off the fire.|a round brown nutmeg leaning on a tiny silver grater
A reason to stay in|lost|#c9472f|#4f7f5a|warm,sleep||Slippers and a warm stove, both in perfect order, walked past every morning.|a pair of worn red checked slippers in front of a small black glowing stove
His bearings|lost|#b9c4cc|#d9302f|travel,shiny||A little to the right of where he'd have sworn they were.|a thick shiny ring of steel balls, a ball bearing, with a red compass needle in the middle
A good omen|lost|#f7f9fb|#ffd23c|luck||One long white feather, the only one of its kind that's been reported.|one very long white feather standing upright, with a small golden sun shining on its tip
The name of a whale|lost|#2f6fa8|#d9a441|shiny||Blue collar, very large, with a tag in the shape of a whale. The name's on the back.|an enormous blue dog collar with a brass tag in the shape of a whale
The H in Mother|lost|#2f5fa0|#d9402f|write,pretty||Goes between the T and the E. She'd noticed, and said it was lovely all the same.|a blue and red tattoo heart with a ribbon across it, and a hole in the middle of the ribbon
Thursday|lost|#d9a441|#f7f9fb|luck||One day out of a calendar that doesn't say which year.|a brass speaking trumpet with one small white calendar leaf fluttering out of the wide end
Lesson two|lost|#f2822a|#f7f9fb|float||Comes straight after lesson one. The teacher stayed in the water until it got dark.|one orange blown-up swimming armband with a silver whistle hanging from it
A postscript|lost|#efe6cf|#8a5a34|write||Goes at the bottom, under the name. It says that you may sit down while you wait.|a torn strip of yellowed paper with a small drawing of a wooden chair on it
The sixth minute|lost|#d9a441|#f7f9fb|shiny||Stopped, stiff with salt, and exactly the same length as the five before it.|an old brass pocket watch, open, half covered in a crust of white salt crystals
The other end|lost|#e3cfa0|#1e4aa8|build||There isn't a mark on it because nobody has held it.|the loose end of a thick pale rope, quite clean, bound with blue thread, rising up like a snake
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
        ['They\'ve given me a week off and my hands won\'t lie still. I want fish, the whole crate if you\'ve got it.', ['Herring', 'Cod', 'Shoal', 'Salmon', 'Flounder', 'Flying fish', 'Eel']],
        ['My hands are at the sofa now that I\'ve run out of fish. What do you have that\'s hard to open?', ['Oyster', 'Mussel', 'Coconut', 'Knot', 'Sea chest', 'Lobster']],
        ['My hands have gone quiet and lie in my lap all evening. I\'d like company, the sort you can hold.', ['Sweetheart', 'Otter', "Ship's cat", 'Seal', 'Fisherman', 'Sailor', 'Castaway', 'Lighthouse keeper', 'Rower', 'Octopus']]
      ],
      end: 'Borghild\'s back at the table. How\'s she meant to keep up when one of her hands is always being held?'
    },
    aslak: {
      steps: [
        ['I kept the light for thirty years and still get up at two. I\'d like something here at home to light.', ['Driftwood', 'Beach fire', 'Storm lantern', 'Lamp oil']],
        ['Clear night, light wind, and there\'s a boat in my garden that was steering by it. How do I warn the next one?', ['Foghorn', 'Buoy', 'Storm warning', 'Fishwife']],
        ['There\'s one lamp too many out there, now that I\'ve got time to count them. I\'d like to see it up close from my garden.', ['Spyglass']]
      ],
      end: 'Aslak watched until morning as a gull in an apron trimmed the wick of the sixth lamp.'
    },
    petra: {
      steps: [
        ['I\'m going to be a pirate. I can do the walk already, so it\'s only the bird on the shoulder I haven\'t got.', ['Seagull', 'Puffin', 'Cormorant', 'Albatross', 'Eider', 'Parrot']],
        ['Me and the bird need somewhere to hide until the headmaster\'s finger is better.', ['Sea cave', 'Desert island', 'Wreck', 'Barrel', 'Lifeboat']],
        ["We buried Mum's silver like you're supposed to. The vicar's coming to dinner and none of us knows where it is.", ['Treasure map', 'Bucket and spade']]
      ],
      end: 'Petra\'s mum has put the forks back in the drawer together with a crown that she doesn\'t want mentioned.'
    },
    konrad: {
      steps: [
        ['It keeps raining on the sunbathing. The staff are very good about towels, but I would like to see a bit of sun.', ['Sunshine', 'Fine weather', 'Midnight sun']],
        ['What do you have in the way of shade for a man who\'s done on the one side and due to be turned?', ['Parasol', 'Palm', 'Sail', 'Beach towel']],
        ['I\'ve only got holiday clothes, and so had my father. What do people wear out here when they live here?', ['Oilskins', 'Old boot']]
      ],
      end: 'Konrad\'s handed in the cabin key and thanked the staff, but he\'s kept the ticket.'
    },
    sigge: {
      steps: [
        ['My wife\'s told me which pretty thing she wants from the bottom. I nodded, and then I took the helmet off.', ['Pearl', 'Seashell', 'Starfish', 'Coral', 'Sea anemone', 'Sea glass']],
        ['It was the wrong one. My wife\'s explaining it to me again, so I\'d like her to have something loud to do it with.', ['Foghorn', 'Concertina', 'Fishwife', 'Parrot', 'Buoy', 'Boat engine', 'Wireless', 'Seagull', 'Cabin boy', 'Shanty', 'Sonar', 'Storm warning', 'Walrus']],
        ['It was the bins she meant, I hear her fine now. How do I get her to hear the whale who sings down there?', ['Whale song', 'Humpback', 'Wireless', 'Sonar', 'Diving helmet', 'Submarine', 'Seashell']]
      ],
      end: 'Sigge and his wife go down to the jetty in the evening to listen to the whale, so the bins haven\'t been out since May.'
    },
    dagny: {
      steps: [
        ['I need something to dry my stairs with. The gentleman in room four has paid, but he drips on them all night.', ['Deck mop', 'Beach towel']],
        ['The gentleman upstairs is still cold with every blanket I own on top of him. He\'d like one with more duck in it.', ['Eiderdown', 'Eider']],
        ['My wet gentleman\'s left. I\'d like a light to put in his window so that he can find his way back to it.', ['Storm lantern', 'Light on the rock', 'Anglerfish', 'Midnight sun', "St Elmo's fire"]]
      ],
      end: 'You can\'t have room four in the winter however full the house is. Dagny hums when she\'s wiping down the stairs.'
    },
    isak: {
      steps: [
        ['Do you have salt? It\'s for a passenger. That soup\'s been on the stove since my grandmother\'s day and he says it needs some.', ['Sea salt']],
        ['There\'s something down in the soup that\'s got hold of my ladle. I\'m not putting my hand in there. How do I fish it out?', ['Fishing rod', 'Net', 'Lobster pot', 'Harpoon', 'Bait', 'Diver']],
        ['It was an octopus, and he\'s been seasoning that soup for years. Who\'ve you got that can cook when he has his day off?', ["Ship's cook", 'Cabin boy', 'Octopus', 'Fishwife']]
      ],
      end: 'Isak\'s stove has never worked. He found that out when he went to turn it down for the octopus, who has the white hat now and a contract to go with it.'
    },
    edel: {
      steps: [
        ['Give me a fish. It\'s for a wet head with whiskers that\'s started swimming beside me.', ['Herring', 'Cod', 'Shoal', 'Salmon', 'Flounder', 'Flying fish']],
        ['The seal\'s called Gunnar and that\'s a moustache. He\'s over eighty, he ate the fish raw and I owe him a hot dinner.', ['Fish soup', 'Fish and chips', 'Lutefisk', 'Lobster']],
        ['Gunnar\'s proposed to me. He has to swim with me a whole winter first, and he sinks. What do you have to hold him up?', ['Lifebuoy', 'Lifeboat', 'Rescue', 'Rubber duck', 'Barrel', 'Buoy', 'Driftwood', 'Raft']]
      ],
      end: 'Edel and Gunnar were married in the sea up to their necks, with the vicar standing on the ice.'
    },
    bull: {
      steps: [
        ['I went out for milk and potatoes, turned left and came home several years later. What do I put that down on for my wife?', ['Postcard', 'Logbook', 'Sea chart', 'Message in a bottle']],
        ['She\'s read it twice and believes every word. It\'s only the milk she asks about. I never saw a cow the whole way round!', ['Coconut']],
        ['She says that milk was worth the wait. We\'re going back together for some more, in something with a sail on if you have one.', ['Sailing boat', 'Tall ship', 'Sail']]
      ],
      end: 'Bull and his wife got talking and came home a month later without the milk.'
    },
    tordis: {
      steps: [
        ['I\'ve told them all there\'ll be a storm on Tuesday. It\'s Tuesday now and they\'re hanging out their washing. Do you have one?', ['Gale', 'Hurricane', 'Storm warning', 'Waterspout', 'Rogue wave', 'Blizzard']],
        ['They believe every word I say now. I\'ve said a stranger will come up out of the sea on Friday, so I\'ll need one.', ['Diver', 'Castaway', 'Skinny-dipper', 'Siren', 'Draugen', 'Swimmer']],
        ['What could pass for the end of the world? I\'ve told them it\'s on Sunday and they\'ve sold their boats.', ['Edge of the world', "St Elmo's fire", 'Sea serpent', 'Midnight sun', 'Ghost ship', 'Hurricane', 'Waterspout', 'Rogue wave', 'Whirlpool']]
      ],
      end: 'The world ended on Sunday as Tordis had said it would, though they\'d like longer notice another time.'
    },
    ulrik: {
      steps: [
        ['The last lobster on the big ship is Torleif. They\'d swap him for another dinner, and I\'d like one that hasn\'t had a mother.', ['Seaweed', 'Coconut', 'Pineapple', "Ship's biscuit", 'Packed lunch']],
        ['Torleif lives in my bath now, but he\'s shy, I think, when I brush my teeth. He ought to have something he can back into.', ['Old boot', 'Barrel', 'Sea chest', 'Diving helmet', 'Sea cave', 'Wreck']],
        ['Torleif\'s a mother. I\'ve been saying he the whole time. I\'ll need a book that takes nine thousand names, if there is one.', ['Logbook']]
      ],
      end: 'Ulrik\'s named nearly half of them, if you count the few thousand that are only called Torleif.'
    },
    baltasar: {
      steps: [
        ['A sailor asked me for MOTHER and they tell me it says MOTOR. I\'ll need a picture to go on top, the sort that sailors have.', ['Tattoo', 'Anchor', 'Sailing boat', 'Tall ship', 'Sweetheart', 'Siren', 'Octopus']],
        ['His mother came to complain and she\'s still here. She wants a whale right across her back, so I need a bigger needle.', ['Harpoon', 'Swordfish', 'Narwhal', 'Cutlass', 'Sea urchin']],
        ['I\'ve put MARY ME across my chest for her and she says her name\'s Gerd. I\'d better ask with something small and shiny.', ['Pearl', 'Amber', 'Sea glass', 'Doubloon', 'Medal']]
      ],
      end: 'Gerd said yes. Baltasar\'s been at his chest again, which says MARYED TO GRED now.'
    },
    maren: {
      steps: [
        ['I\'d like to sit down after six years on the jetty looking out for one particular ship.', ['Deckchair', 'Warm rock', 'Barrel', 'Sea chest', 'Hammock']],
        ['People pat my arm and tell me he\'ll come. I\'m out there to see that he doesn\'t. Could you get the wind against him?', ['Headwind', 'Gale', 'Hurricane', 'Storm warning']],
        ['I\'ve slept so well since I worked out that he isn\'t coming. I\'d still like to sit out there, with some music.', ['Concertina', 'Shanty', 'Jig', 'Whale song', 'Siren', 'Wireless', 'Seashell', 'Humpback']]
      ],
      end: 'You have to come early if you want a seat next to Maren on the jetty. Sigge\'s been twice for the music.'
    },
    odd: {
      steps: [
        ['I\'ve built two hundred boats and I haven\'t been out in one of them. Could you find me a man who\'ll try this one?', ['Sailor', 'Fisherman', 'Rower', 'Captain', 'Cabin boy']],
        ['It floats, and next time I\'m to come along. Is there something I could hold on to while I learn to swim?', ['Lifebuoy', 'Rubber duck', 'Buoy', 'Driftwood']],
        ['I got my head under with my eyes open and I\'d no idea there was all that. I want to build a boat for down there.', ['Submarine', 'Diving helmet']]
      ],
      end: 'Odd\'s new boat sank on its first day out, the way it was meant to, with Odd in it.'
    }
  },
  QUIP: {
    borghild: {
      Herring: 'I do forty of those a minute. Put it down there and look at your watch.',
      Shoal: 'Put them on the table with the tails to me.',
      Pufferfish: 'One nick in the wrong place and that\'s the whole table dead. I\'ll do it for you, but I\'m not staying to eat.',
      Swordfish: 'It\'s brought its own knife, so it can take the far end of the table and start on the cod.',
      Cutlass: 'Whoever had this last pressed too hard on the left.',
      Pearl: 'One of those took the edge off my knife once.',
      Siren: 'I only do the half that\'s fish.',
      Salmon: 'He\'s come up a whole waterfall, and then he gets me. I don\'t keep him waiting.',
      Sweetheart: 'I\'d have to wash my hands first. I\'m not done here until the bell goes.'
    },
    aslak: {
      'Light on the rock': 'That one was never mine. I had five to see to, but I get six whenever I count them from here.',
      'Lighthouse keeper': 'I can see from here that the new man does the glass from left to right.',
      Foghorn: 'Is it switched off? I still only talk in the gaps, after living next to one.',
      'Midnight sun': 'You don\'t light the lamp when it\'s like that. I used to paint the railing instead.',
      Sunset: 'That\'s when I go up to the lamp. I was looking for the stairs just now, in a house that has only the one floor.',
      'Ghost ship': 'She went by every other Friday without lights. I wrote her down each time, and they wrote back that I should get more sleep.',
      Anglerfish: 'He keeps a light as well, to get them to come in. Mine was to keep them off.',
      Fishwife: 'I moved out to a rock to get away from that.',
      'Sea mist': 'I had that round the lighthouse for a fortnight and ended up talking to it.',
      'Boat engine': 'I could tell whose boat it was by the oars, in the dark. With those they all sound the same.',
      'Lamp oil': 'Strain it through a stocking before you fill the lamp, or the glass is black by midnight.'
    },
    petra: {
      Parrot: 'I\'ll teach it all my bad words and then it can say them at school and it won\'t be me.',
      Buccaneer: 'Did you have to write to them to get the job and say how old you were?',
      Cutlass: 'Can I hold it if I\'ve got a plaster on already?',
      'Treasure map': 'How did they make it look so old? I did one with gravy and the dog ate the island.',
      'Rubber duck': 'You can\'t squeeze him when the crew are looking, he\'s the first mate.',
      'Wooden leg': 'Do I have to lose one of mine first, or can I just have it?',
      'Beach towel': 'I don\'t need that, pirates just drip until they\'re dry.',
      'Cod liver oil': 'I\'ve got a plank at home and I\'d rather walk that.',
      'Customs officer': 'Do you only look in pockets, or is it boots as well? I\'m just asking.',
      Scurvy: 'How much is it? If your teeth fall out you don\'t have to brush them.'
    },
    konrad: {
      Sunburn: 'Would you say it\'s turning brown yet, or had I better give it another week?',
      'Fish and chips': 'I have this at a quarter past twelve. The young lady has the vinegar on before I\'ve said a word.',
      Passenger: 'I met him in a queue once and I\'ve been meaning to ask him what it was for.',
      'Sideways rain': 'They\'ve moved the sunbathing indoors for today. One lies in the corridor, in the usual order.',
      Jellyfish: 'Could one of the staff see to it? I\'ll wait up on the jetty until it\'s gone.',
      Postcard: 'Mine are in the drawer behind my father\'s, in the right order, for when there\'s a post.',
      'Sea cave': 'Is it one of the excursions? I\'d only like to be sure that the boat comes back for one.',
      Puffin: 'Could you get it to stand still a moment? I\'m painting it and I\'ve only the beak left to do.',
      Lutefisk: 'They told me it was a speciality. I noticed that the waiter stayed to watch.',
      Deckchair: 'There\'s one just like it by the funnel that was my father\'s. I can very nearly get it up by myself.'
    },
    sigge: {
      Foghorn: 'Did you say something?',
      Cod: 'Did you want Odd? He\'s down in the boatyard.',
      Buoy: 'A boy? No, it was girls we had, both times.',
      Shanty: 'I rowed all the way out to them last time because I thought they were calling for help.',
      Doubloon: 'That one was lying at twenty fathoms. I left it there because of what was holding on to it.',
      'Diving helmet': 'Has it been looked into? There was a crab in the last one and I didn\'t find out until I was down.',
      'Rubber duck': 'It won\'t stay down. I\'ve tried it with a stone.',
      'Whale song': 'Can you hear him as well? I thought it was only me.',
      "Davy Jones' locker": 'My watch is in there, third shelf on the left, if you\'re going down.',
      'Old boot': 'The right one\'s lying off the skerry with an eel in it.',
      'Lead line': 'That thing came down on my helmet off the point. I gave it a tug so they\'d have something to write down.'
    },
    dagny: {
      Seal: 'Has it booked? There\'s only the attic left.',
      "Ship's cat": 'I don\'t have animals upstairs. That one only goes up there because of the mice.',
      Passenger: 'Breakfast\'s until nine and he came down at four minutes past. I gave it to him in the kitchen.',
      'Beach towel': 'That\'s one of mine, it says BATH on it in red.',
      'Cabin boy': 'Let me see your hands, both sides. I\'ll want a look behind those ears before you sit down on any chair of mine.',
      Fishwife: 'I put her at the back of the house and had complaints about her from the front.',
      Eiderdown: 'Do you eat in bed? You can\'t get crumbs out of one of those.',
      Walrus: 'He can have the downstairs room, because I\'ve had one bed through the ceiling already.',
      'Hermit crab': 'He\'s brought his own room with him, but he\'ll pay for breakfast like the rest of them.',
      'Skinny-dipper': 'That one hasn\'t got a pocket on him. Where\'s he going to keep the key?',
      Concertina: 'I sat down on one of those in the dark once and had every door in the house open.'
    },
    isak: {
      'Fish soup': 'Take your coat off and sit down, and then I\'ll tell you what\'s wrong with it.',
      Seasickness: 'It was the waves, and they say it was my soup!',
      'Cod liver oil': 'I\'ve only just forgiven my mother for that, she gave it to me by the spoonful.',
      Lutefisk: 'Could you put that in the cupboard for me, the one that\'s outside? I keep it for things like that.',
      Siren: 'She can sing as much as she likes in my galley if she\'ll peel potatoes at the same time.',
      "Ship's cook": 'He\'s got two recipes and they\'re both soup? Then we\'ll get on.',
      "Ship's biscuit": 'My father\'s old one holds the galley door.',
      'Sea serpent': 'How long does one of those need in the oven? It isn\'t in any of my books.',
      Pineapple: 'I put that on a dinner once. One of them wrote home about it and another one asked for his money back.',
      Seagull: 'Is that the one who always comes back for more? I wish I had a few passengers like him.'
    },
    edel: {
      'Ice floe': 'Is there a dry bit? I need to put my towel down.',
      Icicle: 'I had one of those on my nose when I came out this morning.',
      Swimmer: 'Up to the knees is only paddling. Send him to me and I\'ll have him in to the chin.',
      Eiderdown: 'Take that away, I knew a man who got used to one.',
      Walrus: 'We swim the same stretch and he won\'t move over for me.',
      'Cod liver oil': 'I have that on my porridge and you should too, you\'re a bad colour.',
      'Skinny-dipper': 'Good morning, Egil! I thought it was you, from the back.',
      Scurvy: 'Give him a lime and then send him down to me. I\'ll see to the rest of him.',
      'Warm rock': 'I took a seat on one of those once and was no use for the rest of the day.'
    },
    bull: {
      Compass: 'I had one of those with me the whole way round and took it for a clock that had lost a hand.',
      'Sea chart': 'So that\'s what that was called! I said good morning to it for a whole week.',
      Parrot: 'He calls me Margit. I\'ve asked him about it and he only says it again, a bit louder.',
      Equator: 'I\'ve been across that more times than I needed to. I\'d left my hat on the other side.',
      Iceberg: 'We\'ve met, and I had the right of way, but there was no telling it that.',
      'Packed lunch': 'Is that one with egg? Mine was, and it was only meant to last me until two.',
      'Sea cave': 'Does it go right through? I went into one to get out of the rain once and came out at the back of some other place.',
      Emigrant: 'I took a man like that across once. He asked me what the place was called, and I had to say that I didn\'t know either.',
      'Desert island': 'I lived on the front of one for a good while before I found the hotel at the back. I rang, but they must\'ve been at lunch.',
      Anchor: 'I let ours go in the first week, and it was a lovely throw, only I hadn\'t tied it to anything.',
      'Edge of the world': 'Oh, that. You just keep to the left of it.'
    },
    tordis: {
      Seagull: 'Did it come from the left, and had it eaten? I can\'t tell you what it means before I know that.',
      'Bad omen': 'I know. It\'s been in my kitchen since Tuesday.',
      Knot: 'There\'s a wind in that, don\'t undo it in here.',
      "Ship's cat": 'She went across in front of me and back again, so I had to go home and look it up.',
      'Fine weather': 'I don\'t trust that. It\'s always lovely the day before.',
      'Wooden leg': 'I touch that for luck whenever he comes by. He says the table would do just as well.',
      Ferry: 'I won\'t say a word about the ferry, they\'ve had it all from me in writing.',
      'Light on the rock': 'Haven\'t they told you what it says? I got tired of going round telling them, it\'s the same every night.',
      Albatross: 'Don\'t shoot it, whatever it does. My uncle shot one and had to go to church with it round his neck.',
      'Old boot': 'Get that off the table, quick, and turn round where you\'re standing!'
    },
    ulrik: {
      Shoal: 'If you\'d give me a moment I\'ll just say hello to Anders, and Anita, and I think that\'s Arne behind her.',
      'Fish soup': 'I\'m afraid I knew all of them.',
      'Lobster pot': 'I let them out at night, if you wouldn\'t mind not telling the men whose pots they are.',
      'Hermit crab': 'There\'s my other shoulder if he\'d like it. Of course he may just want to stay in.',
      Jellyfish: 'People always show me where she stung them and they never ask how she is.',
      'Sea urchin': 'That\'s Solfrid. She\'s very easy to get on with once you know where to hold her.',
      Stockfish: 'Is that, oh no, is that Sven?',
      Anglerfish: 'That\'s her husband, the small thing hanging under her stomach.',
      'Sea turtle': 'I asked her how old she was in the spring. I think she\'s about to answer.',
      Eel: 'He won\'t say where he goes in the spring. I don\'t like to press him.'
    },
    baltasar: {
      Anchor: 'That\'s what I do best. There isn\'t a letter in it.',
      Sweetheart: 'I put her name on a man\'s arm once and I do hope I heard it right.',
      Tattoo: 'That\'s one of mine, isn\'t it? What does it say there?',
      Postcard: 'What a lovely picture! And then they\'ve gone and written all over the back of it.',
      Logbook: 'I\'ve been all through it and there isn\'t a single picture.',
      'Message in a bottle': 'What a nice clear hand he\'s got! I\'d have him do my lettering for me, if I knew where he was.',
      'Sea urchin': 'How still can you sit? With all those needles I\'d have you done in no time.',
      Figurehead: 'She\'s got lovely shoulders and there\'s room for a swallow on the left one, if she\'d like that.',
      Octopus: 'He could have a different sweetheart on every one of those arms if he\'d only sit still for it.',
      Siren: 'I\'ve done her on I don\'t know how many sailors. I always give her a kinder nose.'
    },
    maren: {
      'Tall ship': 'How many masts is that? His had one less.',
      'Message in a bottle': 'I can see it isn\'t from him, there\'s only the one page. He\'d have wanted a good deal more room for himself.',
      Shanty: 'There isn\'t a second voice in that one. He always sang it.',
      Siren: 'Could you send her some flowers from me, in case she\'s met him?',
      Homecoming: 'Not today, thank you. I\'ve just got the kitchen the way I like it.',
      Sweetheart: 'Don\'t tell me you\'re waiting for him too? Come and sit by me, there\'s several of us.',
      Longing: 'People who mean well have given me a whole drawer of that already.',
      Farewell: 'That was a nice day, the day he left.',
      'Fish soup': 'People bring me that because I look so sad. I\'ve a whole shelf of their pots to give back.',
      'Light on the rock': 'Does that show them the way in? I\'d sooner have it off, if it\'s all the same to you.',
      Rescue: 'They offered to go out and look for him. I said they\'d better wait for a nicer day, and it was lovely out.'
    },
    odd: {
      Raft: 'Who lashed this together? I\'d like a word with him, on land.',
      Driftwood: 'Those are my nails. That was a boat of mine once, in larch.',
      Wreck: 'I told them oak. They wanted it in pine.',
      Tide: 'Which way\'s it going? I\'ll stand on the other side.',
      'Tide pool': 'Which end\'s the deep one?',
      Lifebuoy: 'I\'ll take it for the stairs. I\'ve got one in the bath already and one by the bed.',
      Submarine: 'And it comes up again afterwards? I\'ve only ever built them to stay up.',
      Ferry: 'I\'ve painted her bottom since I was a boy, but there\'s always something to see to when they ask me aboard.',
      Swimmer: 'How\'s he doing that, lying right on top of it? There\'s no keel on him and no ballast.',
      Grog: 'Not for me, thanks. I like to know where the floor is.'
    }
  },
  RARE: {
    p: 'draug',
    from: 25,
    every: 22,
    pays: 90,
    any: ['Sunshine', 'Warm rock', 'Fine weather', 'Sunburn', 'Driftwood', 'Beach fire', 'Beach towel', 'Eider', 'Eiderdown', 'Fish and chips', 'Fish soup', 'Lamp oil', 'Oilskins', 'Storm lantern', 'Aquavit', 'Grog', 'Polar bear', 'Equator', 'Sweetheart', 'Homecoming'],
    text: [
      'Good evening, and I\'m sorry about the floor. Would you have something warm? I\'ve been out for rather a long time.',
      'My boat\'s outside. There\'s only half of it, so it shouldn\'t be in the way. Could I trouble you for something warm?',
      'I\'ll stay here by the door, if I may. I can\'t seem to get warm.',
      'I saw your light from below and came up. Is there anything warm here that I could hold for a while?',
      'What month is it now? Well, never mind that. I\'d like to get warm, please.',
      'I knocked at the guest house first, but the lady there had just done the stairs. Might you have something warm?',
      'Don\'t mind the seaweed, it comes off by itself. It\'s only something warm I\'m after.',
      'I used to have a stove and a wife who looked after it. Now I\'d be happy with anything that\'s warm.',
      'They row a good deal faster when I say good evening to them out there, so I thought I\'d ask ashore. Is there anything warm?',
      'You wouldn\'t have a thing that\'s been lying in the sun, would you? I\'d like to put my hands on it.',
      'I was told that one gets used to the cold. Something warm, please, if it isn\'t too late to change my mind.',
      'Could I have something warm to take down with me? It needn\'t last longer than the walk home.',
      'Is it the custom here to wring oneself out before coming in? I\'ve only come for something warm.',
      'I can wait until the others have been served. It\'s something warm, when you have a moment.',
      'I had my good jersey on when I went out, and it\'s still on, but it doesn\'t help any more. What do you have that\'s warm?',
      'My sister always said I\'d catch my death without a scarf. What\'s warm in here, if I may ask?',
      'Would you be so kind as to put something warm on the counter and go back a step? People generally like to.'
    ],
    yes: ['Oh. That\'s what it was like.', 'Thank you. I can feel it, in this hand at least.', 'You\'re very kind. I won\'t shake hands, if you don\'t mind.', 'I\'d forgotten that it tickles.', 'Do keep the change. I haven\'t had any use for it where I\'ve been lying.', 'I believe that\'s my left foot, which I haven\'t heard from in years.', 'May I stand here and hold it for a bit before I go down again?', 'I\'ll keep it inside my jacket, where it\'s driest.', 'Thank you very much. I\'ll try not to put it out.'],
    no: ['Thank you, that\'s very nice. I\'m afraid it\'s just as cold as I am.', 'Oh, we have that at home. It drifts by.', 'I\'m sorry, I did say warm. It doesn\'t come out very clearly with the water in.', 'No, thank you. I\'d only make it wet.', 'It\'s kind of you, but I\'ve had my hand on it for a while and nothing happens.', 'I\'m afraid the cold comes straight through that one.', 'Would you have one that\'s been nearer the fire?', 'I was hoping for something more like a stove or a blanket.'],
    news: ['He stood at the end of the jetty holding it out in both hands, and there was steam coming off him.', 'He took it with him down the steps. The puddle he left was still warm in the morning.', 'The mitten he left on the quay to dry in the spring is still dripping.', 'He paid in coins that we couldn\'t read and had dried every one of them first.', 'The ice had melted in a ring round the half of a boat he came in.', 'The cats on the quay follow him as far as the last step now that he\'s warm enough to lie on.', 'He said good night to everyone on the quay by name, and to a few who aren\'t there any more.', 'He hung his jacket on the nail by the door to dry and thanked the nail when he came back for it.'],
    wait: 'He\'s standing very still and trying to drip in just the one place.'
  },
  FIRST: [
    'dagny',
    'light',
    'There\'s been a boat lying out there since the Saturday. They could do with a light so they can see what\'s in their sandwiches.'
  ],
  HELLO: 'There are four things on the shelf, three of them still damp. Tap two of them to mix.',
  FIRSTTIP: 'There was a boat lying out there when you came, and there still is.',
  road: 'It\'s three days, straight out, so tie down anything you\'re fond of.',
  CROSSING: 'The land gets thinner and then it\'s gone. A gull flies alongside and looks in at the food. By the second night all you can see is one light, a long way off, that blinks.',
  ARRIVE: 'Eleven houses, a jetty and a lot of rocks. The people on the quay have watched you coming since yesterday, and when you open the door they look past you for someone else.',
  BACK: [
    'The men on the quay look up when the rope goes tight. One of them gets a hand out of his pocket, and after a while he puts it back.',
    'The tide\'s out, so you\'re stuck in the mud a little way off. They hand you a cup of coffee across it.',
    'The windows are white with salt before the rope\'s off. The shelf is as you left it, apart from the crab.',
    'Your place at the quay has been kept by a barrel and a dog who takes a while to wake.',
    'The light on the rock goes round as far as your window and stops. When it sets off again it\'s going a good deal faster.',
    'The boats are lying where you left them, except that one has moved over a bit for a gull.'
  ],
  WON: 'It\'s on your shelf, a long way off. Skipper Bull\'s been in to have a look behind it.',

  // What they want, and what comes of it
  TAGNAME: { float: 'things that float', luck: 'things that bring luck' },
  WANTS: {
    clean: ['They won\'t have me in the house until I\'ve washed off the bait.', 'I\'d better have a wash now that they\'ve put me in a boat of my own.', 'How do I get clean after standing next to that dead whale when it burst?', 'These fish scales won\'t come off my arms.', 'My good jersey needs washing. I lay down where the gulls had been.'],
    travel: ['Now that I\'ve said goodbye to them all I really will have to leave.', 'I want to be gone from this island before the doctor opens his boathouse.', 'I only came down here on the Saturday to wave off the ferry, but by now I\'d sooner be going somewhere myself.', 'I\'d like to see this island from the outside.', 'I\'d like to be somewhere else when my old captain rows over to talk about the time we ran aground.'],
    build: ['The sea\'s had my jetty again. Yes, I\'m building it in the same place, that\'s where the boat is.', 'I\'ve run out of stones for my wall, so now I\'m building on with whatever I can get.', 'The pig isn\'t fussy, so I can build the sty out of nearly anything that\'ll stand up.', 'Do you have anything to prop up a boathouse with? I can\'t stay in there pushing all day.', 'What could I build a henhouse out of that won\'t blow away?'],
    warm: ['I\'m freezing with everything I own on.', 'Could I stand by your stove for a bit?', 'I\'ve got to stand out there all night in a coat the wind goes straight through.', 'My ears haven\'t thawed since that swim.', 'My hands are so cold that they\'ve frozen to the rail twice on the way here.'],
    light: ['I walked off the end of the quay last night because I couldn\'t see it.', 'There\'s no window in my boathouse, so I need a lamp to paint by.', 'Our jetty needs a light on it before the doctor comes tonight.', 'I\'d like to shine a light on whatever it is that\'s been knocking on my hull.', 'That light on the rock stops at your window every time. Mine\'s pitch dark.', 'The sun\'s gone for the winter. What do you do for light out here?'],
    pretty: [
      'How do I make my house prettier when there\'s a ship full of people looking at it?',
      'My sister\'s seen the boat I named after her. I\'d better find her something that\'s nice to look at.',
      'I look out at grey sea and a grey rock. Is there anything that comes in a nice colour?',
      'They\'ll all row past our place when word comes. What could we do to make it look its best?',
      'My daughter\'s getting married on the quay, and it looks like a quay. How do we make it lovely?'
    ],
    loud: ['I shouted to the pilots that I was sinking and they waved. Next time they\'re going to hear me.', 'I\'ve been doing the foghorn by mouth since it broke.', 'What do they hear best in a fog? I was out there shouting for help the whole night.', 'The gulls on my roof start screaming before it\'s light. Tomorrow I\'m starting before they do, and louder.', 'What\'s the loudest thing you have? My brother on the next island makes out that he can\'t hear me.'],
    scary: ['I\'ve tried being nice, so now I\'m going to frighten the children off my jetty.', 'I want the man who empties my lobster pots at night to get the fright of his life.', 'He\'s only waiting for word like the rest of us, so I can\'t throw that guest of mine out. Could I frighten him a little?', 'Our watchman keeps falling asleep, so I\'m going to creep up on him with the worst thing you\'ve got.', 'I\'d like to have my beach to myself. What are people most afraid of out here?'],
    eat: ['There\'s nothing to go with the potatoes.', 'I\'ve had nothing since yesterday except the bait.', 'There\'s one sausage left and we\'re saving it. Is there anything we could have for dinner in the meantime?', 'I\'m so hungry that the gulls are keeping their distance.', 'What do you feed a whole crew that\'s come in from the sea and sat down in your kitchen with their knives out?'],
    heal: ['The doctor\'s boat had only just left when I fell off the roof.', 'I\'ve been so poorly that they can hear me on the big ship. What\'ll put me right?', 'I haven\'t been right since I went over the side with the anchor.', 'My stomach\'s been bad ever since I swallowed all that sea water.', 'I can\'t row home like this, I\'ve been all faint since a lobster got hold of my hand.'],
    trouble: ['There\'s a man who\'s tied up in my place at the quay, and I hope you\'ve got something nasty I can put in his boat.', 'I want something to happen to the jetty next to ours. They\'re telling people it\'s the best one to wait on.', 'I want my partner to be sorry he sold our boat when half of it was mine.', 'I want their big reception spoilt. They\'ve been practising the song again.', 'There\'s a bar in my neighbour\'s new boat. I\'d like him to have some bother with it.'],
    sleep: ['I keep nodding off at the wheel, so I\'d better sleep before I sail.', 'I don\'t get any sleep because the man in the bunk above me rows in his.', 'How do people sleep here in the summer?', 'I tried counting waves to get to sleep, but there\'s always another one coming.', 'They gave me the day watch straight after the night watch. Let me sleep, and don\'t tell them where I am.'],
    sharp: ['I\'ll have a go at the rope round my propeller with anything that\'s sharp.', 'I can\'t get out of these wet boots unless I go in from the side with something sharp.', 'This rope\'s so swollen that I\'ll have to saw at it with something jagged.', 'The captain\'s got a boil, and I\'ve drawn the short straw. I\'m to come back with something sharp.', 'Whatever\'s hanging on to my anchor might let go if it was pricked hard enough.'],
    shiny: ['The ring\'s gone off the end of the jetty and the vicar\'s waiting. We\'ll take anything that glitters.', 'I want to look at something that glitters. It\'s been grey out there since the spring.', 'After diving for gold all summer I can\'t go home with just a fork, so I\'d like to buy something that shines.', 'How do I get to shine like the mate does in his gold stripes, when all I\'ve got on my sleeve is a patch?', 'What glitters from a long way off? They\'re to see from the big ship that we\'re doing well here.'],
    drink: ['I rowed the whole way over without my water bottle.', 'There\'s a herring living in my water butt, so I\'ve had nothing to drink.', 'I\'m too thirsty to row all day to get to the nearest pub.', 'We\'ve got guests and glasses and nothing to pour.', 'Water, please, or anything wet. I\'ve been eating stockfish.'],
    shelter: ['I need to get in somewhere now that my roof\'s gone out past the lighthouse.', 'How do I get in out of the weather, now that the room I took by the sea has the sea in it?', 'They\'re putting the boat back in the water, and I\'ve had everything I own lying dry under it.', 'The guest house is full and it\'s coming down in buckets. How do I keep dry tonight?', 'It rains from the side out here, did you know that? I\'m wet right through, and I\'ve nowhere to go in.'],
    luck: ['I said a word on board that you mustn\'t say at sea. What brings the luck back?', 'The ship\'s cat has walked off, so we\'ll have to get our luck from somewhere else.', 'All my boats have sunk so far. I\'m taking some luck along in this one.', 'When does a man\'s luck turn? Even the gulls don\'t bother with my boat any more.', 'That sky\'s my fault, I whistled on deck. What do I touch to undo it?'],
    music: ['There\'s a dance in the boathouse, but so far we\'ve just been standing there because nobody plays anything.', 'We need a song to haul to, so that we all pull at the same time.', 'What do you dance to at a wedding on board, where you mustn\'t whistle?', 'What could I play to the one who hums out on the rock at night?', 'My gramophone plays the sea whatever I put on. I\'d like to hear a tune again.'],
    pet: ['After a week alone in the boat I\'d fallen out with myself. Next time I\'m bringing an animal.', 'I\'ve had a bucket for a first mate until now, and it isn\'t much company.', 'That gull only comes to me for the bread. Is there a pet that stays when there isn\'t any?', 'I could do with some company on watch at night, where there\'s only me and the lamp.', 'I\'d like a friend to wait with. I\'d be happy with a crab.'],
    float: ['I don\'t mind what my next boat is, as long as it floats.', 'I\'ve been treading water all morning. Is there anything I could hold on to?', 'What would keep a man of my size up out there?', 'What\'ll I float on when the last bit of the jetty goes, the bit I live on?', 'I need something that floats, my boat\'s filling up out there while we talk.'],
    magic: ['There\'s been a man round who\'s counted everything in the fjord. I\'d like to slip in a thing that can\'t exist.', 'I\'ve looked at the sea all my life and it\'s only ever been fish. Couldn\'t there be a miracle, a small one?', 'My sister\'s seen a marvel out there and won\'t talk about anything else. I want one of my own.', 'Just once I\'d like one of the noises in the night to turn out to be magic. It\'s always the wind.', 'The vicar says there\'s an explanation for everything. Do you have anything there isn\'t one for?'],
    write: ['I promised to write home while I was away. What do people write on out here?', 'She can\'t read signal flags. I\'ll have to write her a letter instead.', 'We\'ve got to get it written down where we are, because our captain keeps it all in his head.', 'I\'d better get it down on paper while I still know what I saw, or they won\'t believe me at home.', 'My neighbour says the rock\'s his. I want a paper that says it\'s mine.']
  },
  ALSO: {
    clean: 'And I\'d like to smell better afterwards.',
    travel: 'And it has to get me off this island.',
    build: 'And it has to hold when the sea leans on it.',
    warm: 'And could it be warm? I came by water.',
    light: 'And I\'ll be steering by it at night.',
    pretty: 'And it should look good from the water.',
    loud: 'And they have to hear it out at the pilots\'.',
    scary: 'And the gulls have to be afraid of it.',
    eat: 'And it\'s to go with potatoes.',
    heal: 'And is it good for you? The doctor asked.',
    trouble: 'And it should make them swear on the next jetty.',
    sleep: 'And then I want to nod off.',
    sharp: 'And will it go through rope?',
    shiny: 'And I want it shinier than a herring.',
    drink: 'And can I drink it before we land?',
    shelter: 'And the rain mustn\'t get in, not from the side either.',
    luck: 'And it has to bring luck, we\'re sailing on a Friday.',
    music: 'And can you hum it while you row?',
    pet: 'And can you teach it its name?',
    float: 'And does it float? I drop things.',
    magic: 'And I don\'t want to find out how it\'s done.',
    write: 'And there should be something to read on it.'
  },
  AFTER: {
    hot: ['shelter', 'There\'s only the chimney left of my house after the {x}. Do you have a roof I could live under?', 'left a chimney where there was a house'],
    booze: ['heal', 'After the {x} I can hear every gull on the coast inside my head.', 'gave somebody a headache with gulls in it'],
    clean: ['warm', 'The {x} got me clean all right, and now I can\'t stop shivering.', 'left somebody clean and blue', '', ['Sea salt', 'Beach towel', 'Grit']],
    travel: ['eat', 'I lost the {x} on the way out and rowed for two days without anything to eat.', 'got lost two days from land', '', ['Holiday', 'Long voyage', 'Farewell', 'Raft', 'Dinghy', 'Motorboat', 'Sailing boat', 'Lifeboat', 'Oars', 'Rower']],
    build: ['pretty', 'The house holds now that I\'ve mended it with the {x}, but it looks dreadful. What could I hang on the front of it?', 'held up a house and ruined a view', '', ['Skerry', 'Cliff', 'Bucket and spade', 'The other end']],
    warm: ['drink', 'I\'ve sweated so much with the {x} that I could drink the harbour.', 'made somebody warm enough to wring out', '', ['Homecoming', 'Rescue', 'The last long summer']],
    light: ['sharp', 'With the {x} I could see what\'s been knocking on my hull. Do you have a harpoon, or a big knife?', 'showed somebody what was knocking'],
    pretty: ['music', 'It was the {x} that did it. She said yes! All we\'re short of now is a band.', 'led to a wedding on a Saturday', '', ['Sweetheart', 'Siren', 'A tear']],
    loud: ['sleep', 'I haven\'t slept since I got the {x}, because the noise goes on all night and the wall\'s thin.', 'kept two islands awake', '', ['Mutiny']],
    scary: ['pet', 'The {x} frightened off my guest all right, but the dog went with him, so I\'ll be wanting another dog.', 'scared off a man with a ticket'],
    eat: ['drink', 'What do I give the trawler crew to drink now that they\'ve eaten all of the {x}?', 'fed the whole quay', '', ['Fishing rod', 'Lobster pot', "Ship's cook", 'Fisherman', 'The best chip']],
    heal: ['music', 'My leg\'s all right again after the {x}. Do you have a tune I could try it out to?', 'got somebody back on their feet'],
    trouble: ['travel', 'They know it was me who sent the {x}. When does the next boat go?', 'led straight back to the buyer'],
    sleep: ['loud', 'What would wake a man? Thanks to the {x} he\'s slept right through the tide.', 'made somebody miss a tide'],
    sharp: ['heal', 'The {x} was sharper than I thought. Don\'t look at it, just help me tie something round.', 'left somebody counting to nine'],
    shiny: ['trouble', 'A gull\'s gone off with the {x}. I\'d like to get my own back on it.', 'left with a gull', '', ['Sea glitter', 'Diving helmet', 'Spyglass', 'Cutlass']],
    drink: ['clean', 'The man next to me needs a wash as badly as I do since the {x} came up again when the boat turned.', 'came back up on the way home', '', ['Icicle']],
    shelter: ['warm', 'My feet are like ice. The {x} keeps the rain out, but it doesn\'t do a thing about the wind.', 'gave somebody a roof and a draught', '', ['Oilskins', 'Homecoming']],
    luck: ['float', 'The {x} worked! I\'ll need another boat, because I caught so much fish that the old one sank under me.', 'filled a boat until it sank'],
    music: ['build', 'The jetty broke while we were dancing to the {x}. What do you mend that sort of thing with?', 'brought down a jetty'],
    pet: ['eat', 'I share my dinner with the {x} every night, so I\'m still hungry when I get up from the table.', 'got the better half of every dinner', '', ['Rubber duck', 'The innocent shark', 'The other 29 999']],
    float: ['travel', 'I went for a swim and the {x} drifted off. I\'ve got to get after it before it\'s round the point.', 'left without its owner'],
    magic: ['shiny', 'I\'ve been told that the {x} works better if you\'ve got something on you that glitters.', 'worked better with a bit of gold about', '', ['Edge of the world', 'The horizon', 'Midnight sun', 'A reply']],
    write: ['trouble', "My neighbour's written on the {x} that the rock's his. What could I do to spoil it for him?", 'started a quarrel about a rock', '', ['Customs officer']]
  },
  AFTER2: {
    hot: ['float', 'Do you sell boats? The {x} burnt straight through the bottom of mine with us in it.', 'burned a hole in a boat'],
    booze: ['clean', 'After the {x} I woke up with a tattoo that says Leif. How do you wash those off?', 'led to a tattoo that says Leif'],
    clean: ['pet', 'Since the {x} took the smell of fish off me the cat\'s moved in next door, so I\'ll need another one that purrs.', 'cost somebody a cat', '', ['Grit']],
    travel: ['float', 'The {x} got me halfway and I had to swim the rest, so now I want a boat that goes all the way.', 'got somebody exactly halfway', '', ['Archipelago', 'North Pole', 'Holiday', 'Farewell']],
    build: ['scary', 'How do I frighten off the people who keep landing on the landing I built with the {x}?', 'led to a new landing with far too many people on it', '', ['Jetty', 'Wooden leg', 'The other end']],
    warm: ['clean', 'None of us knew that I smelled until the {x} thawed me out.', 'thawed somebody, smell and all', '', ['The last long summer', 'Rescue']],
    light: ['build', 'A boat came straight for the {x} and never saw my house until it was in the kitchen. I need stones for a new wall.', 'brought a boat into a kitchen'],
    pretty: ['eat', 'So many people came round to look at the {x} that they\'ve emptied my pantry.', 'drew a crowd that stayed for lunch', '', ['Sunshine', 'Fine weather', 'Sweetheart']],
    loud: ['travel', 'It was the {x} that woke up the big thing under the jetty. How far away can I get before it\'s found its feet?', 'woke something under the jetty'],
    scary: ['luck', 'After the {x} I don\'t feel safe at home. What do people hang over the door to keep bad luck out?', 'led to a horseshoe over a door'],
    eat: ['sleep', 'I\'m so full of the {x} that I can\'t get up again. Could I sleep here?', 'fed somebody until they lay down', '', ['Fishing rod', 'Lobster pot', "Ship's cook", 'Fisherman', 'The best chip']],
    heal: ['trouble', 'I\'m expected to carry again now that the {x} has got me well. I\'d like something bad to happen to those crates.', 'cured somebody in time for the reception'],
    trouble: ['write', 'The {x} went too far. I\'d rather write and say sorry than do it to their faces.', 'called for a written apology'],
    sleep: ['warm', 'I haven\'t been warm since the {x} put me to sleep on the beach and the tide came in over me.', 'put somebody to sleep below the tide line', '', ['Beach', 'Logbook']],
    sharp: ['float', 'I tried the {x} on a bit of rope and there was a boat at the other end. Mine. Have you got another?', 'set a boat free', '', ['Reef', 'Sea urchin', 'Icicle', 'Narwhal']],
    shiny: ['luck', 'A wet man came to the door and wanted the {x} back. What brings luck in a case like that?', 'turned out to belong to somebody wet', '', ['Sea glitter', 'Icicle']],
    drink: ['loud', 'We\'ll need something louder, because you never heard us when we drank your health with the {x}.', 'went down to a cheer that didn\'t carry', '', ['Icicle']],
    shelter: ['eat', 'My sister\'s family heard about the {x} and moved in. I\'ve got nothing in the house to feed them with.', 'turned out to have room for a sister\'s family', '', ['Oilskins']],
    luck: ['pet', 'I win at cards every time with the {x}, so they\'ve stopped playing with me. Would a dog mind losing?', 'won every game of cards on the island', '', ['Word from land']],
    music: ['travel', 'The {x} makes me so homesick that I\'ve got to get away, and I was born here.', 'made somebody homesick at home', '', ['Jig', 'Foghorn']],
    pet: ['sleep', 'I don\'t get any sleep since the {x} moved into my bed.', 'got the bed', '', ['Starfish', 'Sea anemone', 'Dolphin', 'Rubber duck', 'The innocent shark']],
    float: ['magic', 'I was adrift on the {x} for days and saw the strangest things. How do I get to see them again?', 'kept somebody afloat for nine days', '', ['Coconut', 'Rubber duck']],
    magic: ['luck', 'Every compass on the boat points at me since I got the {x}. I want my old luck back.', 'turned every compass on the quay'],
    write: ['light', 'I looked up from the {x} last night and there was a light on that rock. I\'ll need a lamp if I\'m going out tonight to look.', 'raised a question about the rock', '', ['Customs officer']]
  },
  // Until word comes they all wait for it, and afterwards there are four thousand new neighbours on the quay
  WHILE: [[S => !S.seen.word, /^(I only came down here on the Saturday to wave|How do I make my house prettier when there's|They'll all row past our place when word|He's only waiting for word like the rest of|There's one sausage left and we're saving it|I.ve been so poorly that they can hear me on the big|I want something to happen to the jetty next|I want their big reception spoilt\. They've|What glitters from a long way off\? They're to|I'd like a friend to wait with\. I'd be happy)|for when word comes|they.ve never been robbed/]],
  MORE: [[S => S.seen.word, {
    eat: ['What do I give the people who queue outside my kitchen at six? It isn\'t a buffet.', 'What can I put on the table for the new neighbours? The smokehouse is empty.'],
    build: ['I\'ll need anything that stays where you put it, because I\'ve promised walls to the people sleeping under the sail.', 'How do you put up a house for a couple who\'ve brought their piano ashore?'],
    warm: ['Our lodgers came ashore dressed for dancing. How do I get them warm again?', 'I\'m freezing because I\'ve given away every blanket we had.'],
    drink: ['The coffee ran out when the last of them moved in. I\'ll drink whatever there is.', 'The new street\'s drunk our well dry. What else do you have that\'s wet?'],
    sleep: ['The family in my loft are so careful not to wake me that I lie there listening to it.'],
    shelter: ['The boat needs a roof now that my boathouse is full of people.'],
    light: ['There\'s light over every door in the new row except mine. How am I to find the keyhole?', 'Do you have a lamp for our street? We didn\'t have a street before.'],
    loud: ['They can\'t hear me call them in any more for all the noise in the new street.'],
    heal: ['What do I give a lodger who went for a swim in his dinner jacket and hasn\'t been well since?'],
    travel: ['It\'s got so crowded here that I\'d rather be off to where there\'s only water all round me.'],
    pretty: ['The lady next door lays out silver for a fried herring. How do we make it look as nice at our place?'],
    music: ['The band lives over the smokehouse now. Do you have a tune they don\'t know?'],
    sharp: ['Do you have anything sharper for my new neighbour, who\'s trying to gut a cod with a cake fork?'],
    write: ['I\'ve used up the back of the door on the neighbours\' names. Where else do people write things?'],
    clean: ['The queue for the washhouse goes round the point, so I\'ll have to get clean some other way.'],
    pet: ['The children next door don\'t know a soul here yet. Who could I introduce them to?'],
    scary: ['There are grandchildren in my hayloft and they aren\'t afraid of me. What would they be afraid of?'],
    trouble: ['Could a few things go wrong with that new street? It\'s right across my view.'],
    luck: ['I need some luck before tonight. I owe my boathouse to the ship\'s croupier.'],
    shiny: ['There are ladies on this quay with diamonds on. Do you have anything that would hold its own?'],
    float: ['I\'ll get about on anything that stays on top of the water, now that I\'ve let my boat to a retired couple.'],
    magic: ['The ship\'s magician lives with us now. I\'d like him to see a real wonder, because he says he never has.']
  }]],
  EVENTS: [
    ['The ferry has not left', 'travel'],
    ['Fog since Monday', 'loud'],
    ['The herring is in', 'clean'],
    ['Dark by two', 'light'],
    ['They are waving from the big ship', 'pretty', '', S => !S.seen.word],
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
    asleep: ['The {x} would do for that if word had come from land, which it hasn\'t.', 'Leave the {x} alone for now. We\'re still waiting for word about that one.', 'You won\'t get anywhere with the {x} yet. The {x} has to wait for word like the rest of us.', 'I think you\'re right about that one, only the {x} isn\'t working yet.', 'My brother\'s tried that with the {x} as well. He\'s going to try again when there\'s word.'],
    dead: ['That\'s a fine {x}, but it doesn\'t do anything yet, so I\'ll leave it with you.', 'I\'ll have one of those as soon as it works.', 'My father had one of those. He never got his to work either.', 'There\'s one hanging in the boathouse at home that\'s been waiting for word longer than I have.', 'Will it do anything if I shout at it? Then I\'d better leave it here.'],
    miss: [
      'They went round the tray a couple of times and ended up back where you\'d put them.',
      'The only thing that moved was a gull on the roof.',
      'They lay next to each other until I got tired of looking. You can have them both back.',
      'I had to fish one of them up from the bottom for you.',
      'All we got out of shaking them was sand on the counter.',
      'There\'s no wind in that one, I\'m afraid.',
      'They bobbed up and down for a bit before they lay still.',
      'The counter got a wet ring on it. I can\'t see that anything else happened.',
      'They both got wet, so I\'ve wiped them off and put them back.',
      'I thought it was moving. It was the sea going past under the floor.',
      'If this was a logbook I\'d have written that down as nothing.',
      'What kind of knot was that? They came apart as soon as you let go.',
      'I could smell something there until the door opened.',
      'The man who shouted "Nearly!" is standing outside with a fishing rod.',
      'You could try them the other way round, but I don\'t think that\'ll help either.',
      'There was one bubble. I\'ve been waiting for another, but I think that was it.'
    ],
    no: [
      'I\'ve got no use for the {x} this close to land. Ask me again if you hear I\'ve drifted off.',
      'There\'s a man still sitting out there on a rock somewhere because he trusted the {x}.',
      '{X}! All we got back when my grandfather went out with one of those was his hat.',
      'I think you\'ve been out here too long. Listen, and I\'ll tell you once more.',
      '{X}? I don\'t know what I was hoping that was, in this light.',
      'The wind must have taken half of what I said if you think I asked for the {x}.',
      'I\'d sooner swim home than go back with the {x}.',
      '{X}? You can throw that back.',
      'We tried the {x} the winter the boat froze in. I don\'t want to go through that again.',
      'They\'d lock the door on me if I came home with the {x}.',
      'I don\'t want the {x}. I\'d only have to row back here with it tomorrow.',
      'Have I rowed all this way for the {x}?'
    ], // the four that were here from the beginning
    love: ['{X}! You can have the boat as well as the money.', 'I\'d have swum over here if I\'d known that you had the {x}. Take what you like for it.', '{X}. Don\'t say anything for a moment, I\'d just like to stand here and look.', 'You must have seen me rowing in and known straight away.', '{X}. I\'d hug you if I wasn\'t soaked through.', 'We haven\'t had anything as good as this ashore since we found that crate of oranges.'],
    hate: ["{X}? You're getting half, because I'll have to carry it home at arm's length.", 'Half is what I pay for things that are going behind the nets in the boathouse.', '{X}. Here\'s half. I\'ll have to tell them at home that it washed up.', 'Of all the things in the sea it had to be the {x}. I\'m giving you half.', 'I\'m not paying more than half for a thing I\'d throw back if I didn\'t need it.', '{X}. That\'s what I was afraid of. You can have half for it.'],
    bye: ['I\'ve got to go out with this tide.', 'Never mind, I\'ll go and ask on the ferry.', 'I could have rowed to the big ship and back in the time I\'ve stood here.', 'Don\'t bother. It\'s blown over by itself.', 'I\'m going home. I\'ve got a view of the water from there as well.', 'I\'ll have to go, that\'s my boat drifting past the window.', 'I\'ve stood here so long that my boots have dried. I\'ll be getting along.', 'That\'s all right, don\'t worry about it. We\'re used to waiting out here.'],
    abroad: [
      'It hasn\'t got its sea legs yet, coming from another harbour.',
      'That one came in your trunk. It won\'t go with anything out here.',
      'You\'d do better with that where you got it.',
      'I don\'t know what that is, sorry.',
      'It\'s only here on a visit, so I wouldn\'t count on it for anything.',
      'One of them\'s from out here, but the other\'s never seen salt water. You can tell.',
      'That\'s a land thing you\'ve got there. You\'ll have to sell it or take it home with you.'
    ],
  },
  ALONE: {
    itch: 'It smells of salt.',
    did: 'went over the side',
    nudge: 'There\'s nothing left to mix. One of the things on the shelf still smells of salt, though, and there\'s a net in the boat.',
    rumour: 'He\'s seen that one go over the side. He won\'t say what came up instead.',
    how: 'It smells of salt. That\'s one for the net, so open the paper while you\'re holding it and tap a boat that\'s lying out there.',
    cast: 'Down it goes. They\'ll keep an eye on the line for you.',
    wait: ['You can\'t hurry a net that\'s only just gone down.', 'The line\'s moving a little about halfway down, though there isn\'t any wind.', 'It\'s nearly there. You can feel it on the line when the tide\'s about to turn.'],
    none: [
      'It comes up the way it went down, only wetter.',
      'A crab had got hold of it and let go when it saw the boat.',
      'It\'s the same thing with a limpet on it that won\'t come off.',
      'There\'s some sand in it now, if you were short of sand.',
      'It came up just the same, in a tangle that took longer to undo than the tide took to turn.',
      'Something had been nibbling at one corner.',
      'Well, it\'s been rinsed.',
      'It came loose and floated up before they\'d got the net in.',
      'It went all the way to the bottom and back without changing a bit.',
      'It was lying in the middle of a net full of weed, just as they\'d let it down.',
      'They must have plenty of those down there already.',
      'It came up with a neat little label tied to it and is otherwise what it was.',
      'All there is to show for it is a new knot in the net, a better one than yours.',
      'You haul for a long time and get up what you had already.'
    ],
    again: ['That\'s still wet from the last time it went over the side.', 'You\'ve tried that one already, so it\'ll only come up the same again.', 'There\'s nothing more to be had out of that one.', 'Once was enough for that one.'],
    abroad: ['You promised to bring that one home dry.', 'It can\'t swim, because it\'s never had to where it comes from.', 'That\'s luggage and stays on board.', 'It\'s from another harbour, and it\'s going back there without any salt on it.'],
    nobody: 'There isn\'t a boat out there to look after it.'
  },
  ODD: [
    ['The shop dipped on one side just then as if we\'d got a customer, but the door never opened.', 'quake'],
    ['There are wet footprints on the floor from the door to the counter and none that go back again.'],
    ['All the gulls on the roof took off at once without a sound out of a single one of them.', 'wind'],
    ['The light from the rock came in and went along the shelf as slowly as if it was reading the labels.', 'flicker'],
    ['When you hold the shell on the counter up to your ear somebody says "Yes?"'],
    ['A foghorn sounded. It was a while before it was answered from further out.', 'fog'],
    ['A seal went along the window from the first price tag to the last.'],
    ['The jars on the shelf rang one after the other, from left to right, when something large swam by under the shop.', 'quake'],
    ['The tide went out so far for a moment that you could see the top of some stairs.'],
    ['A man out there in a boat took off his glove and held out his hand to the snow. It lasted a minute.', 'snow'],
    ['The spray has dried on the window in lines that look like very neat handwriting from the counter.', 'wind'],
    ['A rowing boat drifted past the window. You waved back before you saw that it was empty.', 'fog'],
    ['All the ropes along the quay creaked at the same time, though there hasn\'t been any wind since noon.'],
    ['There was a green light under the shop that went all the way out to the rock before it was put out.', 'glow'],
    ['The bell over the door rang. The puddle on the mat was on its way out again when you looked up.'],
    ['The barometer fell off the wall a minute before the rain came.', 'rain'],
    ['In this calm you can see another shop under this one, upside down, with the light on.', 'glow'],
    ['A voice out on the water read your sign aloud, slowly, and then you heard the oars again.']
  ],
  ERRANDS: [
    { p: 'edel', want: 'Dinghy', when: S => S.sales > 9, pays: 45, text: 'I swim out every morning and hang on to the side of whoever\'s lying there. They think it\'s time I got a small boat of my own.', more: ['The fishermen say I pull them off course when I hang on. I want a little rowing boat of my own to hang on to.', 'Do you have one of those small boats that get towed behind the big ones? I\'d like it to hold on to when I\'ve swum out.'], yes: 'Good, now I can say good morning sitting down.', news: 'She has a boat of her own now and swims beside it.' },
    { p: 'aslak', want: 'Foghorn', when: S => S.sales > 14, pays: 40, text: 'There used to be a cow out on the rock with such a deep voice that the boats kept off. I\'d like to hear her again.', more: ['Fog since dusk, and nothing calls from the rock any more. It was one long deep note every minute, to keep the boats off.', 'What is there that stands on a rock and bellows when it\'s foggy? I\'ve been told by now that it can\'t have been a cow.'], yes: 'That\'s her.', news: 'He went out when it got dark to say good night to the foghorn.' },
    { p: 'odd', want: 'Mast', when: S => S.got.Sail, pays: 60, text: 'The hull\'s done, and now they want the tall thing in the middle to hang the sail on. I can\'t stand heights, so I don\'t do those.', more: ['There\'s a sail lying over my new boat like a tablecloth. What do you hang one of those on?', 'The owner\'s been down to ask where the tall bit is, the one that stands up in the middle. Have you got one?'], yes: 'That\'s a good straight one. Could you hold the ladder?', news: 'He\'s up his first mast, holding on with both arms, so they\'re sending his tools up to him on a string.' },
    { p: 'sigge', want: 'Lead line', when: S => S.got.Wireless, pays: 90, text: 'What do they need me for, if there\'s a thing that can tell how deep it is without going down?', more: ['They say there\'s a weight on a string that can do my job. I want to see it before I hand in my helmet.', 'How deep is it, they ask me, and I go down and look. What\'s this they\'ve got with a lump of lead at the end?'], yes: 'It says nine. I could\'ve told them that!', news: 'He raced it to the bottom and won.' },
    { p: 'borghild', want: 'Trawler', when: S => S.got.Sonar, pays: 130, text: 'There\'s a black thing on the bottom as thick as my arm, and the crew had to let go of it. I\'ll need a boat that can lift it.', more: ['That thing on the bottom won\'t come up for oars. I need one of the big fishing boats, the kind with a winch.', 'The lads have let go of it twice more. What do they use to haul up a whole net of cod? That\'s the boat I want.'], yes: 'That\'ll do. It\'s got the shoulders for it.', news: 'She had the winch running before they\'d finished tying it up.' },
    { p: 'bull', want: 'Log line', when: S => S.got.Sonar, pays: 110, text: 'I\'ve been round the whole world, and my wife says I\'ve rounded it up. What do you measure that sort of thing with?', more: ['My wife wants to know how far it was, in figures. How does a ship measure that? I always went by how hungry I was.', 'How do they count how far a ship\'s gone? It\'s got knots in it, I know that much, and you throw it out at the stern.'], yes: 'So you count the knots, and then there has to be a man who lets go.', news: 'He measured the way out to the shed with it. It was a good deal shorter than he\'d told us.' }
  ],

  // What sleeps until it has had word, and the pages of the notebook
  DEAD: {
    Wireless: { 'Storm warning': 'Comes the day after the storm. People are grateful for it even so.', Lifeboat: 'Goes out when word is sent and gets a coat of paint while it waits. You can see your face in it.' },
    Sonar: { 'Treasure map': 'Has a cross on it. If you row out there, it\'s all water.', Submarine: 'Goes down very well, but you can\'t see a thing from it when you\'re there, so it comes up again.' },
    'Calculating machine': { 'Tide table': 'Was right on the Saturday. It\'s been out by a little more every day since then, so bring a pencil.' },
    'Word from land': { 'Beach towel': 'Put out on the Saturday to keep the best place, which it\'s still doing.', 'Return ticket': 'Valid on Sunday, and it\'s been Saturday so far.', Ferry: 'Leaves at ten past two, but by the clock on board it\'s only four minutes past.', Pilot: 'Knows the way in. He keeps his cap on in case it\'s today.', Farewell: 'Known by heart on the quay, for when there\'s a person who\'s leaving.' }
  },
  EVEN: 'Gale+Storm warning,Beach fire+Storm warning,Castaway+Lifeboat,Warm rock+Beach towel,Parasol+Beach towel,Fine weather+Beach towel,Shrimp+Ferry,Driftwood+Beach towel,Wave+Ferry,Rogue wave+Ferry,Fish and chips+Ferry,Sea mist+Ferry,Castaway+Ferry,Beach towel+Twine,Beach towel+Fishing rod,Smuggler+Ferry,Ferry+Aquavit,Beach towel+Eider,Sailor+Ferry,Ferry+Bad omen,Ferry+Ice floe,Pilot+Archipelago,Beach towel+Mast,Beach towel+Oars,Beach towel+Sailor,Ocean+Farewell,Tall ship+Farewell,Sailing boat+Farewell,Ferry+Longing,Ferry+Emigrant,Ferry+Sweetheart',
  PAPERS: ['Pilot', 'Return ticket', 'Weather forecast', 'Word from land'],
  NOTYET: ['You\'ve read it twice, but something in it hasn\'t been made yet.', 'The page is stuck to the next one with salt. It\'ll come loose when you know a bit more.', 'Every other word on it is a thing that hasn\'t been on your shelf.', 'It looks as if it was written in a boat. You\'ll have to find out some more before you can guess the rest.'],
  HITS: ['None of those belong here.', 'One of those belongs on this page.', 'Two of those are right.'],
  BENCH: {
    Foghorn: {
      cost: 150,
      make: 'Wireless',
      title: 'The notebook, light breeze',
      page: 'It only ever says the one thing.',
      ask: ['Take the thing people speak into. It wants a thread to run along, longer than any we\'ve got.', 'Put it up high, where there\'s nothing in the way.', 'Feed it on what comes out of the wall, or on the blue light that sits up in the rigging when there\'s thunder.'],
      plain: ['Something you talk into so that they can hear you far away.', 'Something that stands high above everything round it.', 'Something that crackles and gives light without burning.'],
      groups: [['Telephone'], ['Mast', 'Tall ship', 'Cliff'], ['Electricity', "St Elmo's fire"]],
      done: 'You shout into it and nothing comes back. When you stop shouting there\'s a voice in it from a long way out, and it\'s been talking the whole time. The sets in the city only ever play tunes.',
      else: [
        [[0, 1], ['Storm lantern', 'Light on the rock', 'Lamp oil'], 'They talk into it and wave the lamp, and a lamp across the water waves back. What they\'ve agreed on we don\'t know.'],
        [[0, 1], ['Seagull', 'Albatross', 'Puffin'], 'You tie it to a gull, which flies off with the word. By evening the whole roof\'s saying it.'],
        [[0, 2], ['Twine', 'Fishing rod', 'Knot'], 'It works until the string stops.'],
        [[1, 2], ['Seashell'], 'You can hear the sea in it. You could do that before you started.']
      ]
    },
    'Lead line': {
      cost: 420,
      make: 'Sonar',
      needs: 'Wireless',
      title: 'The notebook, fresh breeze',
      page: 'A string and a lump of lead, and all it gives you is one answer. You\'ve got to be there yourself to ask.',
      ask: ['Take the one that can talk without a thread.', 'Let it sing the way they do down there, since you don\'t see them running into things.', 'Give it an ear that can stand the pressure.'],
      plain: ['Something that sends a voice out with no wire.', 'Something that sings under water, or the song itself.', 'Something hollow to listen with in deep water.'],
      groups: [['Wireless'], ['Whale song', 'Humpback', 'Dolphin'], ['Diving helmet', 'Seashell']],
      done: 'It says one word, downwards, and goes quiet. After a couple of seconds the same word comes up again, a bit tired, and that\'s how you know how deep it is.',
      else: [
        [[0, 2], ['Foghorn', 'Boat engine', 'Concertina'], 'Every fish in the bay came up to see what the noise was. People are paying to stand on the jetty and look.'],
        [[0, 2], ['Fishwife'], 'She got an answer that she won\'t repeat.'],
        [[0, 1], ['Sea cave'], 'It answers in your own voice, only a bit late. There are people coming in the evenings to tell it things.'],
        [[1, 2], ['Fisherman'], 'He knows what\'s down there and he always did. What he\'d like to hear is who\'s asking.']
      ]
    },
    'Tide table': {
      cost: 900,
      make: 'Calculating machine',
      needs: 'Sonar',
      title: 'The notebook, on a very still day',
      page: 'This has been worked out by hand, one line for each tide, up to the middle of a Saturday. That\'s where he stopped and put the lid on the ink.',
      ask: ['It has to be given everything that\'s called out, wherever it\'s called from.', 'Run a line through it with a mark at every length, so that it can count.', 'And it has to write down what it comes to.'],
      plain: ["Something that hears what's going on a long way off.", 'Something made of rope that sailors count their speed with.', 'Something on paper that a captain fills in as he goes.'],
      groups: [['Wireless', 'Sonar'], ['Log line'], ['Logbook', 'Sea chart']],
      done: 'The line runs over its wheels all night while you give it everything your boats have called out. In the morning there\'s a strip of paper on the floor with a number on it that you hadn\'t asked for.',
      else: [[[0, 1], ['Fishwife'], 'She does it faster in her head, and tells you what she thinks of you as she goes along.'], [[1, 2], ['Octopus'], 'It counts very quickly until it runs out of arms.'], [[0, 2], ['Parrot'], 'It says the question back to you, louder. Skipper Bull wrote it down as the answer.'], [[0, 1], ['Fish story', 'One that got away'], 'It came to four. It had grown a good deal by the time you\'d found a pencil.']]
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
    Twine: 'That\'s coffee you can smell out here, from further north.',
    Doubloon: 'A lamp on a rock further out blinked at them, two short, one long. They didn\'t know what to answer.',
    Coconut: 'There\'s a band playing out here, a long way off, the same song over and over.',
    'Boat engine': 'You can hear a voice reading out numbers in the fog further north. It says thank you after each one, though there\'s nobody answering.',
    Icicle: 'What shines in there isn\'t just the one lamp. They tried counting them and had to give up.',
    'Bad omen': 'The gulls have turned back, so there can\'t be any crumbs further in.',
    Concertina: 'The one at the oars says you don\'t need to call out the depth along here because it\'s nine all the way.',
    Longing: 'One of them would like to lie here for a bit before they row home.'
  },
  HARBOURS: {
    pilots: {
      name: 'The pilots',
      want: 'warm',
      not: ['Equator', 'Polar bear'],
      found: ['"Are you a ship?" asks the first of seven men in white caps in an open door. "Well, then we\'ll wait a little longer."'],
      ask: 'They keep the door open so as not to miss a ship, and it\'s freezing. Could all seven have the same to keep warm with?',
      given: 'They take off their mittens, all of them at once.',
      bad: {
        hot: ['clean', 'The pilots\' {x} smokes, and we had all our sheets out to dry on that side. How do we get that many sheets white again?', 'The band played while they hung the sheets out again, all white.'],
        sleep: ['loud', 'We used to whistle, and a pilot would come out and wave. Since they got the {x} he doesn\'t hear us any more.', 'He came out with his cap on back to front, saw how many were waving and went in again.'],
        any: ['light', 'The pilots have shut the door since they got the {x}, and we used to see their lamp through it at night. Could we have a light of our own out here?', 'There\'s a light on deck every evening now, and the whole rail says good night to it.']
      },
      gift: 'One of them\'s coming along with you, and he\'s brought his own cap.',
      want2: 'clean',
      again: 'If word\'s come there\'ll be ships, and we\'d like to be clean when they get here.',
      again2: ['drink', 'We all had a wash after we\'d seen the pilots have one, so there\'s nothing left to drink in the tank.', 'They\'ve drunk it and gone back to queuing for the buffet, which ended on day nine.'],
      well: ['They sat down at last, one at a time, with the oldest first.']
    },
    ship: {
      name: 'The big ship',
      want: 'music',
      found: ['Four thousand and eleven people line the rail, three generations of them, with the grandchildren in front.'],
      ask: 'The band only knows eleven songs, and it\'s been playing them since the Saturday. Could we have something else to listen to?',
      given: 'The {x} went on until it got light, and then one of them remembered that people used to clap.',
      bad: {
        loud: ['build', 'They stamp in time to the {x} and our barometer jumps, so that\'s a storm every day. We need a thing to prop it up with.', 'The barometer hangs still now. The storm outside the window is a real one.'],
        sleep: ['loud', 'The {x} they play over there puts us to sleep and we\'ve missed the night reading. What would you wake a whole ship with?', 'They\'re awake. For tomorrow\'s weather they\'ve put down probably.'],
        any: ['music', 'We only get half of the {x} over here because the wind takes the rest. Could we have something of our own to listen to?', 'They\'ve got their own now, and they leave the window shut.']
      },
      gift: 'They had one to spare. There hasn\'t been much of a call for them.',
      want2: 'pretty',
      again: 'We\'re all going ashore on Saturday. Is there anything we could do about how we look?',
      again2: ['sharp', 'They threw all their old bunting overboard when they got the {x}, and it\'s wound itself round our anchor chain. We need something to cut it with.', 'They came loose, and dropped the anchor again as soon as they\'d got over the shock.'],
      well: ['They\'ve held a vote on which of the eleven songs to give up, now that they\'ve got something else.']
    },
    weather: {
      name: 'The weather ship',
      want: 'pet',
      found: ['Eight people write down the weather every three hours. They\'ve said it into a box two hundred and four thousand times by now.'],
      ask: 'Did you hear a thank you? And could they have some company? It\'s been the same crew since the Saturday.',
      given: 'They\'ve written down what it weighs and given it the best bunk.',
      bad: {
        loud: ['sleep', 'They\'ve got the {x} on the weather ship and it says something at night. We can\'t sleep for wondering what it wants.', 'They were asleep the last time we looked, standing in a row with the door open.'],
        scary: ['luck', 'The {x} has scared a man off the weather ship. He\'s in our hall in his boots and won\'t go back without something for luck.', 'He went back in a cap he\'d borrowed.'],
        any: ['write', 'Could we have the weather on paper instead? What they send us now is how the {x} has slept.', 'They read it out to each other and looked out of the window to see if it was right.']
      },
      want2: 'write',
      only2: ['Logbook', 'Postcard', 'Sea chart', 'Treasure map', 'Weather forecast', 'Tide table', 'Return ticket'],
      again: 'Every reading since the Saturday is ready to be handed in, and there\'s no paper left for the last page.',
      again2: ['light', 'Could we get a light in here? We can\'t see out of the window for the reports they\'ve left with us.', 'They\'ve got to the twentieth year in the reports, when it was mostly windy.'],
      well: ['When they see you they say nine degrees, which is how they say good morning.']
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
      then: 'It\'s raining while they all write it down: fine, light breeze, good visibility. "That\'s word from land," says Skipper Bull. "That\'s what it sounds like."'
    },
    queue: { after: 'forecast', text: 'You are number four in the queue. Please hold the line.', then: '"Number four," says Aslak. "I\'ve put it in the book with the hour next to it."' }
  },
  CABLE: {
    tap: 'It\'s been here longer than the jetty has. The children dry their towels on it.',
    piece: 'Something black\'s lying down there, and it goes on.',
    end: 'It\'s been torn off here. The end of it points to the north-west.',
    far: 'Here\'s the other end, which goes in towards the land.',
    lifted: "They've got it up and stand there holding it. The rest of the way takes new cable, and you pay for that as it goes over the side, about four thousand shells if you keep it straight.",
    hold: 'They stand there and hold it.',
    words: 'BACK IN 5 MINUTES.',
    after: ['It\'s been lying in there the whole time on its way out, and it\'s addressed to everybody.', 'All along the quay the caps come off. "Five minutes," says Skipper Bull. "Well, then there\'s no hurry."', 'There\'s more. A name begins and then it goes quiet, because it\'s broken again further in where a boat can\'t go.'],
    tray: 'It came to {n} shells a word. Baltasar\'s bought the old piece, which is copper, and he\'s going to write on it. +900'
  },
  PING: { some: 'It answers sooner than it should, so there must be something standing down there. You put a cross on the paper.', none: 'It takes its time about answering because it\'s such a long way down.' },
  FIVE: [
    'They\'re from the front of the rail and have come ahead to look at the houses. Every one of them has a light in it, they say, and not a curtain drawn.',
    'They\'ve chosen theirs already, the third from the left at the top. You\'d have a good view from there.',
    'They called up the hill to ask if it was convenient and didn\'t hear a no.',
    'A man goes from lamp to lamp up there in the evening without going in anywhere.',
    'One of them\'s hungry. You hear it from the others.'
  ],
  WAITS: {
    short: ['They\'ve folded their hands.', 'They\'re sitting still and looking over at your lamp.'],
    mid: ['The sandwiches are gone and the paper\'s been folded up to use again.', 'The gulls have all been given names by now. A couple of them answer to it.'],
    own: {
      borghild: 'Everything that came near the boat has been gutted, so now she\'s doing the oars.',
      aslak: 'He counts the lamps on the land at night. It\'s the same number the whole week and then there\'s one more.',
      petra: 'She\'s claimed the water round the boat and told the gulls how far they can come.',
      konrad: 'He asks when lunch is, as he did yesterday. The others would miss it if he didn\'t.',
      sigge: 'He didn\'t hear you say wait. He\'s doing it because the others are.',
      dagny: 'She\'s made the beds, which isn\'t easy in a rowing boat that hasn\'t got any.',
      isak: 'He says the soup will be ready when word comes.',
      edel: 'The others lost count of how many times she\'s swum round the boat. It\'s warmer on the left, she says.',
      bull: 'His watch is in his pocket because it was only making the others nervous.',
      tordis: 'There\'s a gull sitting on a plank out there. That means there\'s no hurry, she says.',
      ulrik: 'He\'s been introduced to the family of a snail on the hull.',
      baltasar: 'He\'s written WIAT on the inside of the boat in case any of them should forget.',
      maren: 'She doesn\'t mind, she says, because the last time she had to do it standing up.',
      odd: 'He hasn\'t let go of the edge. He says it\'s because it\'s such a very well made edge.'
    },
    long: 'The boy at the oars has grown. They\'ve had to let down the sleeves of his oilskins.'
  },
  STOPS: {
    edge: 'There\'s no more paper that way.',
    dark: 'They\'ve turned the boat round to look at you because they can\'t see your lamp any more.',
    nobody: 'They won\'t go ashore there because nobody lives there.',
    land: 'It\'s too shallow for them to go any further in.',
    poor: 'There\'s nothing left in the purse to pay them with, so they\'ve stopped right there.',
    poorcable: 'There isn\'t enough in the purse for any more cable until you\'ve sold something. They\'ll hold the end of it for as long as that takes and say it\'s no trouble.'
  },
  YARD: { title: 'At the slip', BIGGER: 'Another boat', FURTHER: 'Send it further', ELSE: 'What else is there?', send: 'They\'ll be gone for a while. You choose what they bring back.' },
  FIT: {
    dinghy: { name: 'one more boat', cost: 250, ask: 'A man\'s standing on the quay already with his own oars.', done: 'That makes one boat more, and there\'s a crew sitting in it while the paint dries.' },
    trawler: { name: 'a winch, a warp and four men', cost: 900, ask: 'It takes up all of the slip, so you have to climb over it to get to the workshop.', done: 'The men who\'ve come to look at the winch have brought their own mugs. It\'s got your engine in it, so it\'ll take a while.' }
  },
  FROM: {
    home: ['They want to know when you\'re coming back. We told them we hadn\'t had word about that.', 'Anton\'s sent bread for you, and there was more of it when we left.', 'Your shop\'s shut, but the door handle\'s been dusted.'],
    city: ['Thorvald sends his regards from the stop, where he\'s still waiting.', 'They gave us a form to fill in to say that we\'d been there. We had to go back and hand it in.', 'The first night we could still see the city from the boat, lit up all the way out to the bridge.'],
    night: ['We waited for it to get light so we could unload, and in the end we did it in the dark.', 'They were very pleased to see us until they heard that we\'d only come with a crate.', 'A lady in a window waved at us to be quiet. We\'d only been breathing, but the whole boat was at it.']
  },
  SHORE: [
    { photo: 'lamps', cam: [0.5, 0.44, 1.7], text: 'They pulled the boat up on the stones and didn\'t say anything for a while.' },
    { photo: 'lamps', cam: [0.4, 0.4, 1.5], text: 'There\'s a street that goes straight up the hill, with a lamp at every door.' },
    { photo: 'lamps', cam: [0.35, 0.36, 1.9], text: 'But there weren\'t any doors, and {P} thinks they\'re doing the houses last.' },
    { photo: 'lamps', cam: [0.6, 0.36, 1.7], text: 'The lamps had been filled to last the one night. They took it to mean that they were expected.' },
    { photo: 'lamps', cam: [0.5, 0.4, 1.4], text: 'They left a crate of herring on the stones to say thank you.' }
  ],
  WORDNEWS: {
    dagny: 'She\'s aired all nine rooms to have them ready for the four thousand people who are coming.',
    bull: 'He came in the good coat, which has a button missing, and held his hand over the place.',
    baltasar: 'He painted WELCMOE on the jetty from one end to the other.',
    tordis: 'She doesn\'t know what the word was. She thinks that Dagny knows. Dagny thinks it\'s Skipper Bull who does.'
  },
  TABLES: {
    before: [
      { cls: 'black', text: 'There\'s nothing on the shelf in your size, so he\'s brought a coat and another to go on top. You\'re to sit in the middle with your feet up. He\'s noticed that you don\'t care for water.' },
      { cls: 'black', text: 'He rows all the way without looking over his shoulder.', hold: 900 },
      { photo: 'laid', cam: [0.28, 0.3, 1.9], text: 'He knocks before he goes in and takes off his cap. "One does," he says.' },
      { photo: 'laid', cam: [0.5, 0.62, 1.8], text: 'The table\'s laid with a flat black stone beside every plate.', hold: 1200 },
      { photo: 'laid', cam: [0.5, 0.6, 1.4], text: '"They\'d sat down," says the captain. "I haven\'t found out what it was they were waiting for."', hold: 1200 },
      { photo: 'laid', cam: [0.3, 0.45, 1.8], text: 'One of the forks is lying crooked. He puts it straight, as he does in every house.' },
      { photo: 'laid', cam: [0.78, 0.38, 2], text: 'There\'s jam in the cupboard. He reads the label, puts the jar in a crate and nails down the lid. "It is still good," he says. "Somebody ought to have it."', hold: 1200 },
      { photo: 'lamps', cam: null, text: 'Behind the houses is the hill with the lamps. "There\'s one for each table," he says. "I didn\'t want to split them up."', hold: 1500 },
      { photo: 'lamps', cam: null, text: 'One thousand four hundred and twelve. He began forty years ago with a coal shovel and does one a week when the ground lets him.', hold: 1500 }
    ],
    wick: 'The one at the end isn\'t lit. He gives you the matches.',
    longer: 'It wants a little longer.',
    after: [{ photo: 'lamps', cam: [0.5, 0.14, 1.9], text: 'You can see the boats from up here, lying out there in the dark with their oars in. "Some nights they wave," says the captain. "I wave back."', hold: 1500 }, { cls: 'black', text: 'He rows home without a light, because there isn\'t any oil left.', hold: 1200 }]
  },
  WORD: [
    { photo: 'fleet', cam: [0.5, 0.72, 1.7], text: 'They had not been told to.', hold: 1500 },
    { photo: 'fleet', cam: [0.5, 0.22, 1.8], text: 'The big ship let down its steps, and four thousand and eleven people came ashore, the oldest first.', hold: 1500 },
    { photo: 'fleet', cam: [0.5, 0.6, 1.9], text: 'There are eleven houses here. By the evening they were building the twelfth.' },
    { photo: 'fleet', cam: null, cls: 'end', text: 'Dagny asks what the word was. "Supper," says Borghild.', hold: 1800 }
  ],
  ABOARDSHIP: {
    oil: 'The deck\'s stacked with cans of lamp oil, and his only lamp isn\'t lit.',
    herring: 'The empty herring crate on his deck has been washed.',
    line: 'He looks at the line on your paper for a while. "That\'s a good line," he says, and then he asks who drew it.',
    crates: 'The captain sells sealed crates that he\'s sealed himself, and you don\'t ask him where he\'s been any more.',
    cans: ['Put two hundred cans of lamp oil on the quay', 2150]
  },
  TOOFAR: 'He won\'t put it down where they can\'t see a lamp. There\'s one that blinks out on the rock, he says, but so far there\'s been no answer from the other side.',
  LAMP: 'The lamp',
  RING: 'The ring',
  END: 'The cable',
  ONEBOAT: 'The small boat',
  FIRSTBOAT: 'There it is. They\'ve seen you too.',
  TAPBOAT: '"Are you the word?" says Borghild. She looks up at the sign, sees that you\'re a shop and sits down again. "Then we\'ll wait."',
  FINGER: 'Put a finger on the boat.',
  SEEBLINK: 'They saw it blink back at you. From now on they\'ll go as far as that one shines.',
  OAR: 'We\'ve dropped an oar! Take your finger away while we fish it up.',
  OARUP: 'They\'ve got the oar back and are sitting with both of them pulled in until you\'re ready.',
  FETCHED: 'They stand on the jetty with their knees bent because they\'ve been in the boat so long. They haven\'t been fetched before.',
  NOTEBOOK: 'There\'s a notebook under the thwart, wrapped in oilcloth, and you can tell from the handwriting when it was blowing.',
  LETGO: 'They\'ve pulled in the oars to wait for word.',
  MOTOR: ['They\'ve put her out of gear and are eating their sandwiches.', 'They wait, with the engine running.', 'They\'ve switched off so that they can hear if you say anything.'],
  PUTIN: ['They\'ve pulled the oars in again.', 'They wait.', 'They sit there and look at you.'],
  CRUNCH: '"{calls}" Then there was a rock, and it\'s called {rock} now.',
  LEADLINE: 'They\'ve got a lead on board and throw it where you point when they\'re lying still.',
  KNOWN: 'They know about that one and go round it.',
  FREE: 'They know this water by heart. They won\'t take anything for it.',
  PAYS: 'From now on they want three shells for every boat length where people haven\'t rowed before.',
  OUT: 'He won\'t take a full boat in between the rocks, so he\'s put the crate down where there\'s water enough and drawn a ring round it on your paper.',
  STILLOUT: 'The crate\'s still lying where he put it, inside a ring that he\'s gone over once more with the pencil.',
  HEPAYS: 'He pays them until it\'s on the quay and doesn\'t ask where they\'ve been with it.',
  BOXED: 'They have to row round the crate now that it\'s on board, right in the middle.',
  FLOATS: 'The crate\'s floating where you lost it.',
  CUTNET: 'They had to cut the net loose to get off it.',
  AWAY: 'They\'re out past the edge of the paper with the {x} and won\'t be home for a while.',
  LANDED: 'It\'s on the quay',
  FIVEFAR: 'They\'re too far out to hear you.',
  FIVEEAT: 'He took a very small piece so as not to be rude and then passed it back. He says he can wait.',
  ASHORE: 'They aren\'t in any hurry to row home, but they\'d like to be asked about it.',
  JOY: 'The word was all round the quay in a quarter of an hour. +300',
  GOODLINE: 'That\'s a good line you\'ve got there, and I wouldn\'t have dared to draw it.',
  HOME: ['They\'ve pulled the boat up.', 'They\'re home, but they\'re staying in the boat for a bit in case there\'s more.'],
  THERE: 'The lamps are burning, but there isn\'t anybody coming out.',
  WOKEN: 'Go in and look at the shelf',
  ABOARD: 'The {x} is on board.',
  HATES: '{P} looks at the {x} and stays on the quay, so you\'ll have to put another one of them in the bow.',
  NOTTHAT: 'Leave that one here, because it\'s asleep and would only get wet.',
  HAS: 'The {x} is on board.',
  EMPTY: 'There\'s room for something in the middle.',
  NETASK: 'They can let the {x} down in the net and keep an eye on it.',
  FISHING: 'They\'ve gone fishing.',
  PLATES: 'There are plates on the middle thwart now.',
  SEARCH: 'Look under the thwart',
  LOAD: 'What should they take with them?',
  BOW: 'Whoever sits in the bow calls out how deep it is. They\'ve each got their own way of saying it.',
  INFRONT: '{P} sits in the bow.',
  ROCK60: ['To ask about a rock', 'They all know that one except you.'],
  ROCKPAY: 'They all bend over it. "We\'ve always wondered what that one was called."',
  BRING: 'They can bring one thing back. Which one?',
  SAILED: 'They\'ve rowed out over the bottom edge of the paper.',
  SHIPBACK: 'They\'re back, and they\'ve got the {x} with them.',
  UNLOADED: 'The {x} is on the shelf now.',
  DIAL: 'It hisses. Turn it.',
  DIALEND: 'It ate the shell and went quiet in the middle of a word.',
  ASKFIRST: 'Ask the machine what it has so far',
  ASKMORE: 'Point at something on the paper.',
  LIGHT: [
    'On the other side there\'s a light that\'s lit every night, though nobody lives there.',
    'Tordis says it\'s a good sign but not what it\'s a sign of.',
    'It goes out in the morning, a bit at a time, from the left.',
    'One more of them is lit than last week.'
  ],
  // when everything is done except the shop across the water
  ONLYDOOR: 'They\'re all sitting with their backs to you tonight, looking at the light on the white rock.',
  LEAD: ['The water\'s just as it was.', 'It\'s quiet out there.', 'You haven\'t had any calls.'],
  CHANGE: 'It is Sunday. The crew out there is to be changed. They are sitting in the boat already, with their sandwiches.',
  LETTER: 'There\'s a letter on the paper.',
  BROUGHT: 'You\'ve got the {x} in your hand. Tap a boat.',
  JAM: 'There\'s a jar of jam on the step with August on the label.',
  QUIET: ['There\'s nobody waiting out there any more.'],
  EMPTYSEA: 'The paper\'s empty, but you can hear the oars for a while yet.',
  COAT: ['He asks if you\'ve got a coat.', 'Look for one'],

  // Riddles, pairs, deeds
  RIDDLES: {
    Tide: 'The moon draws it up over the beach twice a day, as one does with a blanket. Between times you may walk out and look for mussels.',
    Breeze: 'It has turned the pages of my book for me all afternoon on the beach, always a little before I had finished reading them.',
    Wave: 'After travelling for a thousand miles over the open sea it falls flat on its face in front of your feet and runs back again.',
    Ebb: 'Your boat is lying exactly where you tied it up last night. It is the water that you will have to go and look for.',
    Sunset: 'It comes at the end of the day, all red, and lasts for as long as it takes to fold the chair and find the lamp.',
    Foam: 'A wave wears it like a collar until it reaches the sand. On a glass of beer it lasts no longer than the first sip.',
    Grit: 'What is that crunching in the sandwich I brought with me to the beach?',
    Pebble: 'What did the sea spend ten thousand years on making round for you to throw across the bay?',
    Sunburn: 'What did you get for nothing today by lying so long on your stomach that your back is now on fire?',
    'Dead calm': 'The sail hangs straight down. The captain has tried both whistling for it and swearing at it, with the same result.',
    Whirlpool: 'You may go round and round in it without touching the rudder. I would advise you to leave before you get to the middle.',
    Hurricane: 'They had given it a lady\'s name, so I had expected a visit. It came in the night and left with the roof.',
    Headwind: 'With this in my face I rowed all morning and ended up a little behind the place where I had started.',
    Fjord: 'The sea has put one long arm in between the mountains, where the cows stand on both sides and look down at it.',
    'Midnight sun': 'I asked a man why he was cutting his hedge at two in the morning. He pointed up at the sky and said that he could see to do it.',
    Icicle: 'It hangs from the edge of the roof and grows downwards all winter. On the first warm day it drips on your neck.',
    Iceberg: 'What you see of it is about a tenth. The captain who thought that he had gone round it found the rest.',
    'North Pole': 'If you stand just there, whichever way you turn to go home, you will be walking south.',
    Equator: 'It goes round the world at the very thickest part. The sailors told me to lift my feet when we came to it.',
    Seashell: 'The one who lived in it has moved out. If you put your ear to the door you can still hear the sea in there.',
    Barnacle: 'It has been four times round the world without moving an inch. When the ship is in port the captain has it scraped off.',
    Oyster: 'It works for years on a piece of jewellery only to be swallowed whole by a man with a slice of lemon.',
    Pearl: 'Taken out of a shell at the bottom of the sea, it now sits in a row with its sisters round a lady\'s neck.',
    Starfish: 'If it loses one of its five arms it simply grows another. I asked it, for private reasons, how that is done.',
    'Sea urchin': 'You will find it with your foot while you are bathing. It takes a pair of tweezers and a patient friend to be rid of it.',
    Coral: 'At the bottom of a warm sea it grows like a red bush, as hard as stone, and lives on what drifts past.',
    Amber: 'It ran down the trunk of a tree one warm day, a very long time ago, just as a mosquito had sat down there to rest.',
    'Sea glass': 'Thrown away as a bottle, it lay on the beach for twenty years until a lady had it set in a ring.',
    Driftwood: 'What had leaves when it left home, and came ashore here many years later as white as a bone?',
    Herring: 'It comes by the barrel, silver and salt, and is eaten with potatoes on more days of the week than one had hoped.',
    Shoal: 'A thousand of them turn to the left at the same moment without any one of them having given the order.',
    Cod: 'You were given a spoonful of his liver every morning as a child. I believe that you have still not forgiven him.',
    'Flying fish': 'It leaps out of the water to get away from those who would eat it. Up there the gulls are waiting with the same idea.',
    Flounder: 'Since it lies flat on the bottom all day, both of its eyes have moved round to the side with a view.',
    Eel: 'It looks like a snake and goes better with butter. The fisherman had it in both hands until he wished to show it to me.',
    Salmon: 'It goes up the waterfall that everything else goes down, because it was born at the top and means to be married there.',
    Pufferfish: 'Be careful not to frighten it. You will have twice as much of it in the boat with the spikes out on all sides.',
    Jellyfish: 'What can give you a burn that lasts for a week, being made almost entirely of water?',
    Octopus: 'It would need four pairs of gloves if it were to go out in this weather.',
    Lobster: 'Who goes into the pot blue and comes out of it red?',
    'Hermit crab': 'Who moves into the house that another has left and looks for a larger one as soon as he has grown?',
    Anglerfish: 'It sits in the dark at the bottom of the sea holding out a small lamp for those whom it means to eat.',
    Humpback: 'Longer than your jetty and very fond of singing, it lives on things so small that you would not see them on your plate.',
    Narwhal: 'Its only tooth is longer than you are. A king once paid gold for one, having been told that it came from a unicorn.',
    Seagull: 'It stands on one leg on your roof at four in the morning and screams at the herring boats.',
    Puffin: 'Who goes about in a black coat and a white shirt all week with a nose from the carnival?',
    Seal: 'On the rock it lies about like a sack of wet flour. In the water it puts its head up and looks at you with the eyes of a dog.',
    Walrus: 'He has grown a large moustache in the hope that you will not notice the two teeth for which there is no room in his mouth.',
    Parrot: 'He told me that I was a pretty boy. A moment later he said the same to the captain and to the coffee pot.',
    'Beach towel': 'You lie on it in the sun and dry yourself with it afterwards, so that most of the beach comes home with you.',
    Sandcastle: 'You defended it the whole day with a moat and a small flag. While you were at supper it was taken by the sea.',
    Deckchair: 'You may sit in it for as long as you like if you can first find out how the canvas and the four sticks belong together.',
    Parasol: 'You put it up because it is not raining. When the rain comes you take it down and run indoors.',
    Postcard: 'It tells those at home how lovely it is here in the few words that there is room for beside the stamp.',
    'Umbrella drink': 'It comes in a glass with a straw and a cherry, and carries a small umbrella however fine the day is.',
    Stockfish: 'It used to swim, and has since hung on a rack in the wind for so long that the cook goes at it with a hammer.',
    Lutefisk: 'It was a good swimmer once and after that as hard as a plank. Now it trembles on the plate when you sit down to eat it.',
    Coconut: 'There is hair on the outside of it and milk on the inside. When I asked to see the cow they pointed to the top of a tree.',
    Pineapple: 'It comes to the table in a suit of armour with a green crown on its head to be cut in slices and eaten.',
    Knot: 'What was a good piece of rope and gets worse the harder you pull at it?',
    Net: 'It lets the whole sea through and keeps the fish.',
    Anchor: 'When you have found a place where you would like to stay you throw it overboard. Do see to it that the rope is tied first.',
    'Fishing rod': 'A patient man sits at one end of it all day in the hope that there is a fish at the other.',
    Bait: 'What is it that looks like dinner and is served on a hook?',
    'Old boot': 'What is it that you have pulled up after a whole day\'s fishing, in size nine?',
    Sail: 'It hangs there quite limp until the wind takes hold of it. After that the whole boat has to go along.',
    Oars: 'Two of them will take you across the water. With only one you will get to know the place where you are.',
    Lifebuoy: 'There is a large hole in the middle of it. If you should fall overboard, that is where they want you.',
    Compass: 'All four directions are painted on it in a fine hand. However much you shake it, it will choose the same one.',
    'Treasure map': 'It shows ten paces from the palm tree and then a cross. The only thing left out is the name of the island.',
    Foghorn: 'You will hear it only when there is nothing to see, and then once a minute, from the direction that you ought not to sail in.',
    Hammock: 'What bed hangs between two trees and turns you out on the other side if you get in too quickly?',
    Concertina: 'What breathes in and out on a sailor\'s knee the whole evening without being alive?',
    'Message in a bottle': 'The sender put a cork in it and threw it into the sea. It had neither a stamp nor an address.',
    Figurehead: 'She stands at the very front of the ship with the whole sea in her face. The course has not been discussed with her.',
    Submarine: 'It went down with every man on board. I was still in mourning when they came up again with coffee in their cups.',
    Ferry: 'It goes to the other side and comes back again, all day long. Those who run down to it with their bags have just missed it.',
    Tugboat: 'The largest ship in the harbour goes out on a rope behind this one, which is the smallest.',
    Icebreaker: 'It is a ship for those who wish to sail where others walk. The seals can hear it coming from a long way off.',
    'Ghost ship': 'It came out of the mist with every sail set and passed us quite close. The man at the wheel whom we waved to was not there.',
    Rower: 'Who comes to see you with his back turned and out of breath?',
    Diver: 'He puts on shoes of lead and a copper hat in the morning so that he will not come up again before the work is done.',
    Captain: 'If the ship should sink, he must wait until all of the others have left it. For that he has been given the largest cabin.',
    'Lighthouse keeper': 'Who climbs all those stairs every evening to light a lamp that he himself will not be reading by?',
    'Skinny-dipper': 'Who goes bathing and leaves all of his clothes on the beach, down to the last sock?',
    Castaway: 'He would give you his whole island, with a view of the sea on every side, for a single plank.',
    Siren: 'Every sailor who has heard her sing is lying at the foot of the rock where she sits.',
    Mutiny: 'What have they all agreed on, from the first mate to the cook, without asking the captain?',
    Tattoo: 'It hurt, and there is a spelling mistake in it. The sailor will have it on his arm for as long as he lives.',
    Seasickness: 'Whoever has it holds on to the rail with both hands and does not wish to be told what there is for dinner.',
    Longing: 'You did not pack it, and yet there is more of it on board for every mile. One notices it most when the others have gone to bed.',
    'The horizon': 'What can you see from every beach in the world and never come an inch closer to?',
    Mast: 'It stood in a forest once and had birds in it. Now it stands in the middle of a boat and wears a sheet.',
    'Signal flag': 'It can only speak when the wind is blowing and only to people who are much too far away to be shouted at.',
    'Lead line': 'It is let down over the side until it touches the bottom, and is pulled up again to tell the captain how deep it is.',
    Wireless: 'Turn the knob and a gentleman in the box will tell you about the weather. He cannot hear you if you ask him to say it again.',
    Passenger: 'Who pays to come along, does none of the work on board and would like a word with the captain about the weather?'
  },
  PAIR: {
    'Tide+Tide pool': 'The pool was full before I\'d turned round.',
    'Foam+Tide': 'You can see from the white line how far up it got.',
    'Current+Tide': 'They\'re both heading out past the headland, so I wouldn\'t take the dinghy out just now.',
    'Seaweed+Tide': 'The seaweed stood up as soon as there was water round it.',
    'Sideways rain+Tide': 'You can\'t get any wetter than that, so you might as well stay out.',
    'Herring+Tide': 'The herring went out with it before I could get the lid back on the bucket.',
    'Holiday+Tide': 'You\'ll want to move that blanket, because the line of seaweed is how far up the water comes.',
    'Postcard+Tide': 'That was the first post to leave here since the Saturday.',
    'Tide+Twine': 'You can\'t tie that up. It goes out at ten past four whatever knot you use.',
    'Bad omen+Tide': 'The water took it out with it. You\'ll have it back in the morning.',
    'Sea mist+Tide': 'You can hear the water coming in, but I couldn\'t tell you how far up it\'s got.',
    'Sunburn+Tide': 'We can\'t get him out of there. He says it only hurts when the air gets at it.',
    'Swimming trunks+Tide': 'The trunks you\'d hung on the rail to dry went out past the jetty a while ago.',
    'Tide+Reef': 'That\'s the reef gone under.',
    'Tide+Pebble': 'The pebble went up the beach with the water and came down again with it.',
    'Tide+Sandbank': 'I put my boat on top of that once because you can\'t see it when the water\'s in.',
    'Tide+Rogue wave': 'I\'ve got it in both boots. That was a good deal more than the tide.',
    'Hurricane+Tide': 'Dagny\'s moved all the shoes to the top of the stairs because the water\'s in the hall.',
    'Storm warning+Tide': 'We all had to move our coffee when it came up one step more than it usually does.',
    'The deep+Tide': 'A few feet more on top won\'t make much difference down there.',
    'Tide+Whirlpool': 'The tide has to go round that to get to the beach.',
    'Dead calm+Tide': 'It\'s coming in on tiptoe today, there\'s hardly a mark on the water.',
    'Sea cave+Tide': 'If there\'s anybody in the cave they\'ll have to wait until about ten past four to get out.',
    'Fjord+Tide': 'It goes right up to the farms at the end, turns round and comes out again.',
    'Shrimp+Tide': 'The shrimp that came in with one lot of water left with the next.',
    'Mussel+Tide': 'You can get a knife in when it opens but you\'ve got to be quick about it.',
    'Starfish+Tide': 'The starfish is holding on to the jetty with every arm it\'s got while the water pulls at it.',
    'Swimmer+Tide': 'He thinks he\'s got faster. I won\'t tell him it\'s the tide.',
    'Jetty+Tide': 'We\'ve got it up to the fourth step on the ladder now.',
    'Raft+Tide': 'You can have the raft back when the tide turns, now that it\'s gone out with it.',
    'Deckchair+Tide': 'The man in it goes on reading with the water up to the seat. I\'ve shouted, but it must be a good book.',
    'Skinny-dipper+Tide': 'He went in at high water, so he\'s got half a mile of mud to wade back through.',
    'Bucket and spade+Tide': 'You got a good few buckets of it out of the way before the rest came in.',
    'Beach towel+Tide': 'One corner\'s wet already. You\'ll have to move it up again.',
    'Light on the rock+Tide': 'The light\'s going round much too fast out there now that the water\'s up to the doorstep.',
    'Foam+Skerry': 'The foam left a white edge all the way round.',
    'Fjord+Skerry': 'They\'re always late out here because they have to row round that.',
    'Seabed+Skerry': 'What you can see is only the top bit, because the rest goes down further than you\'d think.',
    'Skerry+Sideways rain': 'The sheep always know which side of it to stand on.',
    'Seagull+Skerry': 'The gulls have been sitting on it again. That was grey when you took it out.',
    'Seal+Skerry': 'The seal got up on that rock in the end. I\'ve watched it try a few times.',
    'Skerry+Twine': 'That\'s a good knot, but the rock wasn\'t going anywhere.',
    'Ferry+Skerry': 'It ran aground there once, gently, and nobody got off. They had not been told to.',
    'Motorboat+Skerry': 'Only the paint went. He\'ll get home all right.',
    'Mussel+Skerry': 'You\'ll need a knife if you want the mussel back now that it\'s fastened itself on.',
    'Parasol+Skerry': 'Where are you going to stick that? It\'s solid rock.',
    'Reef+Skerry': 'You can only see the one. You\'ll have to take my word for the other.',
    'Archipelago+Skerry': 'I hope they hadn\'t finished the chart.',
    'Pebble+Skerry': 'In a few thousand years they\'ll be the same size.',
    'Skerry+Storm warning': 'That rock has been through worse. I\'d worry about the boats.',
    'Hurricane+Skerry': 'I\'ve never seen that rock so clean.',
    'Dead calm+Skerry': 'There\'s one the right way up and one upside down, with no telling where they meet.',
    'Sea mist+Skerry': 'I was looking straight at it when it went.',
    'Cliff+Skerry': 'I should think that one fell off the other one.',
    'Seaweed+Skerry': 'That rock\'s like soap when there\'s seaweed on it.',
    'Barnacle+Skerry': 'You\'ve put it back where it was sitting.',
    'Skerry+Passenger': 'The passenger got off there without looking. The boy\'s gone out in the dinghy to fetch him.',
    'Holiday+Skerry': 'What do you do there for the rest of the week when you\'ve walked round it?',
    'Skerry+Skinny-dipper': 'He had to sit up there to get his breath back because it was further than it looked.',
    'Beach towel+Skerry': 'You\'ll want a stone on each corner, because there\'s always a bit of wind out there.',
    'Deckchair+Skerry': 'There isn\'t a flat place on that whole rock where you could put a chair down.',
    'Sea salt+Skerry': 'The salt dried in a very tidy heap.',
    'Light on the rock+Skerry': 'The light came round as far as that one, stopped for a bit and went on again.',
    'Breeze+Current': 'With the wind going one way and the water going the other you\'d better leave the boat in.',
    'Beach+Breeze': 'With all that sand coming in under the door we\'ll have the beach in here by the spring.',
    'Breeze+Cliff': 'All the sheep up there have turned round.',
    'Breeze+Storm warning': 'The warning blew off the wall when you opened the door.',
    'Breeze+Holiday': 'You put your jumper on over your swimming things and stay where you are.',
    'Breeze+Passenger': 'The passenger had to run the length of the deck after his ticket.',
    'Breeze+Swimmer': 'He won\'t come up because it\'s warmer under the water than it is on top of it today.',
    'Breeze+Jetty': 'The planks creak like that when there\'s a bit of wind.',
    'Breeze+Sideways rain': 'Now some of it\'s coming from underneath.',
    'Breeze+Herring': 'They can smell what you\'re having all the way up at the guest house.',
    'Breeze+Fish and chips': 'They went cold before I could find the vinegar.',
    'Breeze+Seagull': 'The gull\'s hanging right outside the window without moving a wing.',
    'Breeze+Dinghy': 'That was your knot, wasn\'t it? The dinghy\'s over on the other side by now.',
    'Breeze+Concertina': 'You\'d better put the strap on, because it hums by itself when the wind gets into it.',
    'Breeze+Longing': 'You stood in the door until you were cold because it smelled of somewhere else.',
    'Breeze+Sail': 'It filled straight away. All you need now is a boat to go under it.',
    'Breeze+Seashell': 'The wind got a note out of the shell.',
    'Breeze+Fjord': 'The wind smells of hay when it\'s been all the way in to the farms.',
    'Breeze+Swimming trunks': 'The trunks filled out on the line until you\'d think there was a man in them.',
    'Breeze+Sea salt': 'The wind left the salt in a nice straight line.',
    'Breeze+Tide pool': 'The shrimps went in under the stones when you blew on it.',
    'Archipelago+Breeze': 'If I had the day off I\'d sail round the lot of them and have coffee on every jetty.',
    'Breeze+Grit': 'There\'s sand in the butter now.',
    'Breeze+Warm rock': 'The rock cooled off, so there\'s room for us on it again.',
    'Breeze+Sunburn': 'He wants you to go on standing there with the door open.',
    'Breeze+Sunset': 'You\'d better go in and get the jumpers.',
    'Breeze+Rogue wave': 'You might as well blow at a cow.',
    'Breeze+Hurricane': 'The first one shut the door for me. The second one went off with it.',
    'Breeze+The deep': 'There\'s no wind down there, however hard you blow.',
    'Breeze+Dead calm': 'They all looked up at the sail out there when that bit of air came by.',
    'Breeze+Sea cave': 'The cave hums when the wind\'s in that corner.',
    'Breeze+Skinny-dipper': 'He came up to feel how warm it was and went straight under again.',
    'Breeze+Sandcastle': 'With the flag moving it looks like a proper castle.',
    'Breeze+Parasol': 'Duck! Oh, it\'s all right, it went past.',
    'Breeze+Deckchair': 'The chair folded up by itself with your coffee on it.',
    'Beach towel+Breeze': 'It blew over on the people next to you, so you\'ll have to go and say good morning.',
    'Beach fire+Breeze': 'Every time it goes out there\'s a new man who knows how it\'s done.',
    'Breeze+Raft': 'The raft moved. We\'ll be there by the autumn if this keeps up.',
    'Breeze+Light on the rock': 'The light stopped. It does that sometimes when there\'s a bit of wind.',
    'Fjord+Sunshine': 'The far side has got the sun now. We\'ll have it here after dinner.',
    'Grit+Sunshine': 'You can\'t stand on that with bare feet. You find out when you\'re halfway down to the water.',
    'Storm warning+Sunshine': 'With that sky? I\'ve hung my washing out.',
    'Seagull+Sunshine': 'From when you see its shadow on the ground you\'ve got about a second.',
    'Seal+Sunshine': 'It\'s having the other side done now.',
    'Raft+Sunshine': 'There\'s no shade on a raft, so they\'re taking turns at standing up.',
    'Sea glass+Sunshine': "The ship's cat has been at that green spot on the wall twice.",
    'Bad omen+Sunshine': 'In this light it\'s only easier to see.',
    'Sea cave+Sunshine': 'The crabs all come out on the floor for the few minutes a day when the sun gets in there.',
    'Parasol+Sunshine': 'The shade has moved over to the neighbours.',
    'Sandcastle+Sunshine': 'One of the towers went as soon as it had dried out.',
    'Jetty+Sunshine': 'The planks are so hot that you have to cross them on your toes.',
    'Sea salt+Sunshine': 'It\'s glittering so much that I can\'t look straight at it.',
    'Ebb+Sunshine': 'I\'d keep the door shut until the water\'s back, because what you can smell is the seabed.',
    'Foam+Sunshine': 'You can hear it popping if you stand still.',
    'Rogue wave+Sunshine': 'It\'s beautiful with the sun through it, but I\'d still run.',
    'Hurricane+Sunshine': 'You\'ve got about twenty minutes of lovely weather in the middle of it.',
    'Sunshine+The deep': 'It doesn\'t get far. I\'ve had my whole head under to look.',
    'Seaweed+Sunshine': 'Now that the seaweed\'s gone crisp you can put it on the table and say you meant it to.',
    'Shrimp+Sunshine': 'You\'ve got about an hour before those are worse than the herring.',
    'Mussel+Sunshine': 'I wouldn\'t eat it now that it\'s opened by itself.',
    'Amber+Sunshine': 'With the sun behind it you can see every leg on the mosquito.',
    'Holiday+Sunshine': 'In weather like this they all come in here to ask what there is to do.',
    'Beach fire+Sunshine': 'You can\'t see the flames in this light until you sit down in them.',
    'Beach towel+Sunshine': 'The towel dried so stiff that you could stand it in a corner.',
    'Sunshine+Swimming trunks': 'He says it\'s the sun that\'s made them smaller.',
    'Jellyfish+Sunshine': 'There\'s only a wet patch left of it. It still stings, if you were thinking of walking there.',
    'Herring+Sunshine': 'There are more cats outside the door than I knew we had.',
    'Light on the rock+Sunshine': 'You can\'t see from here if it\'s on, but I\'m sure it is.',
    'Dead calm+Wave': 'They were still talking about that one wave on board at supper.',
    'Sandbank+Wave': 'The wave fell over before it got to us because it\'s so shallow out there.',
    'Seabed+Wave': 'You wouldn\'t feel much of that one on the bottom.',
    'Archipelago+Ocean': 'I\'ve counted them twice this year without getting the same number.',
    'Fjord+Ocean': 'It\'s the same water in there, only you can hear yourself talk.',
    'Ocean+Sea mist': 'You can\'t see it any longer, but it sounds quite close.',
    'Ocean+Sideways rain': 'It hasn\'t gone up a single step on the ladder for all the rain that\'s come down in it.',
    'Ocean+Raft': 'I wouldn\'t go out on all that with a few logs.',
    'Dinghy+Ocean': 'I wouldn\'t go further out than you can see the shop. It\'s gone sooner than you\'d think.',
    'Oars+Ocean': 'After an hour\'s rowing the jetty was still right there behind you.',
    'Ocean+Old boot': 'The other one\'s out there somewhere.',
    'Ebb+Wave': 'It broke so far out that you could hardly hear it.',
    'Deckchair+Wave': 'The sea has put it up for you. I\'ve never managed one of those myself.',
    'Jellyfish+Wave': 'I think he got that in the face.',
    'Shrimp+Wave': 'Did you see that? It went by with all its legs going.',
    'Mussel+Wave': 'It stayed shut with the wave going right over it.',
    'The deep+Wave': 'A fathom down you wouldn\'t hear any of that.',
    'Ocean+Sandcastle': 'You\'ll want to build that further up the beach.',
    'Jetty+Ocean': 'It goes out a good way, but after that you\'ll need a boat.',
    'Ocean+Swimming trunks': 'They stayed on when he jumped in, but only because of the string.',
    'Tide pool+Wave': 'There\'s a different crab in there every time I look.',
    'Sea salt+Wave': 'The salt went back in the sea. I don\'t think you\'ll get hold of it again.',
    'Rogue wave+Wave': 'You can\'t see the little one, it\'s right behind the big one.',
    'Sea cave+Wave': 'It booms like that in the cave when there\'s a swell.',
    'Fjord+Wave': 'By the time it gets to the farms at the far end you could float a saucer on it.',
    'Seashell+Wave': 'The wave took back the shell you\'d only just picked up.',
    'Seaweed+Wave': 'First it all leans over to the left. Then it all comes back and leans to the right.',
    'Holiday+Wave': 'All you\'ve got left of the picnic is the lid.',
    'Skinny-dipper+Wave': 'He came up on the other side of it with seaweed on his head.',
    'Beach towel+Wave': 'It\'ll take the both of us to wring that out, because it weighs more than you do now.',
    'Beach fire+Wave': 'After that hiss I couldn\'t see a thing for steam.',
    'Bucket and spade+Wave': 'I\'d come back when the tide\'s turned, because the sea fills it in as fast as you can dig.',
    'Seagull+Wave': 'I\'d be sick if I had to sit on top of that going up and down like the gull.',
    'Light on the rock+Wave': 'That went right up the wall out there. I heard a window shut.',
    'Ocean+Sea salt': 'You\'ve put a spoonful back. It won\'t taste any different, but it was a nice thought.',
    'Ocean+Tide pool': 'That\'s gone back where it came from. The shrimps will be all over the harbour by now.',
    'Ocean+Warm rock': 'I think there was a man lying on that.',
    'Ocean+Pebble': 'Plop. You\'ll have that back on the beach in a few thousand years.',
    'Ocean+Seashell': 'You held it to your ear, but you could hear the sea from here as it was.',
    'Ocean+Swimmer': 'I can\'t tell any longer if he\'s waving or swimming.',
    'Beach towel+Ocean': 'You can\'t dry that up with a towel.',
    'Bucket and spade+Ocean': 'I\'d sit down before I worked out how many buckets that is.',
    'Light on the rock+Ocean': 'Two short, one long, though I can\'t see a boat out there that it could be for.',
    'Warm rock+Warm rock': 'You tried them both and went back to the first one.',
    'Beach+Warm rock': 'You have to be up early to get the one good rock down there.',
    'Herring+Warm rock': 'The herring\'s cooking on that. You\'d better turn it over.',
    'Pebble+Tide pool': 'I think you hit the crab.',
    'Mussel+Pebble': 'That one\'s too big for it. You could try it with something smaller.',
    'Sandbank+Swimmer': 'He\'s standing up in the middle of the fjord because it only comes to his knees out there.',
    'Cod+Tide pool': 'You\'d better put the cod back where it was, because it can only just turn round in there.',
    'Seagull+Tide pool': 'There were shrimps in there a moment ago.',
    'Grit+Sea salt': 'You\'ll be picking at that for the rest of the week.',
    'Sea salt+Swimmer': 'He\'s had a mouthful of that already.',
    'Archipelago+Jetty': 'Every island wants a jetty. When they rowed out to vote on it there was nowhere to tie up.',
    'Skinny-dipper+Warm rock': 'He lay down on it to dry. He\'ll be asleep before the tide turns.',
    'Deckchair+Warm rock': 'You only need the one of those to sit on.',
    'Tide pool+Tide pool': 'You can join them up with one scrape of your heel.',
    'Swimmer+Tide pool': 'It\'s only a few strokes across. He does it there and back until he\'s cold.',
    'Skinny-dipper+Tide pool': 'He\'s only getting the sand off his feet in there.',
    'Bucket and spade+Tide pool': 'The children had the shrimps up in the bucket and gave them names before putting them back.',
    'Humpback+Tide pool': 'You\'ll only get the nose in.',
    'Octopus+Tide pool': 'The octopus isn\'t hungry any more now that it\'s been round to all the others.',
    'Sea salt+Sea salt': 'You\'ll never get that back into two heaps.',
    'Sea salt+Sunburn': 'You could hear that all along the quay.',
    'Sea salt+Sideways rain': 'There\'s less of it than there was, though you ran in with your arms round it.',
    'Light on the rock+Sea salt': 'The light found the salt and stayed on it for quite a while before it went on.',
    'Cod+Sea salt': 'That\'ll keep until Easter.',
    'Fish and chips+Sea salt': 'That\'s enough now. You can\'t get it off again once it\'s on.',
    'Icicle+Sea salt': 'All that\'s left is a puddle that tastes of salt.',
    'Archipelago+Archipelago': 'That\'s one more list for the same boat.',
    'Archipelago+Swimmer': 'If he\'s going to swim round the lot of them we\'d better send a boat after him with his clothes.',
    'Archipelago+Sea mist': 'They were all there when it came in. I counted them.',
    'Archipelago+Ferry': 'It was going to call at every one of them. The timetable\'s still up on all the jetties.',
    'Beach+Grit': 'Thank you for putting it back.',
    'Gale+Grit': 'That takes the paint off a door.',
    'Grit+Swimming trunks': 'He\'ll find out on the way home.',
    'Beach towel+Grit': 'You gave that a good shake. The people behind you have had to move.',
    'Boat engine+Grit': 'The engine\'s cough isn\'t from the damp this time.',
    'Grit+Shrimp sandwich': 'That isn\'t the shell you\'re chewing on.',
    'Passenger+Warm rock': 'The passenger fell asleep on that with his shoes on.',
    'Sunburn+Warm rock': 'He was up off that again before I could say anything to him.',
    'Holiday+Warm rock': 'You dropped off. I didn\'t like to wake you, you looked so comfortable.',
    'Sideways rain+Warm rock': 'There\'s steam coming off it.',
    "Ship's cat+Warm rock": 'The cat\'s lying on the one dry place left out there.',
    'Walrus+Warm rock': 'There was room for the whole lot of us on that before it came up.',
    'Fine weather+Fine weather': 'If it\'s like this tomorrow as well I\'m painting the boat.',
    'Fine weather+Reef': 'You can see all the way down to it today. You can even read the names on some of the boats.',
    'Dead calm+Gale': 'If you want both at once I know which one I\'d put my money on.',
    'Gale+Passenger': 'It dropped just when he\'d leaned right out on it with his arms spread.',
    'Gale+Seagull': 'The gull\'s flying as hard as it can, backwards.',
    'Gale+Fish and chips': 'You\'ve still got the paper.',
    'Gale+Twine': 'There was nothing wrong with the knot. It was the post that gave way.',
    'Deckchair+Gale': 'There goes your chair, end over end down the beach. I\'m not running after it.',
    'Sea mist+Passenger': 'The passenger walked into the mast in that, so he\'ll need something cold for his forehead.',
    'Reef+Sea mist': 'That bump was the reef.',
    'Sea mist+Sunset': 'I suppose it\'s gone down in there somewhere. Do we clap?',
    'Boat engine+Dead calm': 'They heard the first eight pulls all over the fjord before it started on the ninth.',
    'Concertina+Dead calm': 'If we had any wind we could get away from that.',
    'Seagull+Waterspout': 'You could hear the gull all the way up, until it came out at the top.',
    'Swimmer+Waterspout': 'He was put down on the other side of the fjord with his cap still on.',
    'Gale+Hammock': 'He went twice round the posts in that. Have you got a knife?',
    'Ferry+Gale': 'The notice says the ferry\'s cancelled, so now at least we know why.',
    'Gale+Tall ship': 'All of her ropes came loose at the same time, which is a few hundred.',
    'Gale+Sailing boat': 'I wouldn\'t call that sailing. They\'re only holding on.',
    'Rogue wave+Tall ship': 'For a moment up there they could all see home.',
    'Gale+Skinny-dipper': 'He\'s in behind the boathouse until it drops. I\'ll take a blanket out to him.',
    'Fine weather+Oilskins': 'I\'d keep them on. The last time I hung mine up it poured.',
    'Gale+Pebble': 'It rolled over once, and that was all.',
    'Gale+Swimmer': 'He\'s shouting something to us, but I can only see his mouth moving.',
    'Gale+Sandcastle': 'There\'s a sort of a hill left.',
    'Gale+Parasol': 'They won\'t catch that this side of the headland, however many of them run after it.',
    'Gale+Swimming trunks': 'They went over the church, fairly high up.',
    'Gale+Jetty': 'There are a few planks gone, so you\'ll have to feel your way if you go out there in the dark.',
    'Captain+Gale': 'He\'s tied himself to the wheel. I hope that isn\'t a granny knot.',
    'Gale+Holiday': 'That\'ll be another day of playing cards, then. The ace of clubs is still missing.',
    'Gale+Light on the rock': 'The light out there goes on just as usual with every shutter on the quay banging.',
    'Fine weather+Sunset': 'It\'s a bit much, isn\'t it? You could put that on a postcard.',
    'Fine weather+Rogue wave': 'Turn round!',
    'Fine weather+Storm warning': 'You\'ve got until after lunch. I\'d see to the boats before the washing.',
    'Fine weather+Swimming trunks': 'There are more white legs on that beach than there are stones.',
    'Deckchair+Fine weather': 'There was a cloud by the time you\'d got it up.',
    'Captain+Fine weather': 'He tapped the barometer, which still says the same.',
    'Fine weather+Fisherman': 'The fishermen want a bit of cloud, or the cod can see the line.',
    'Fine weather+Motorboat': 'It was nice and quiet here.',
    'Hurricane+Hurricane': 'There\'s another one behind it, so you\'d better come down here under the counter with me.',
    'Holiday+Hurricane': 'I\'d go and ask for my money back if I knew where the office had got to.',
    'Hurricane+Passenger': 'The passenger came in sideways and has got hold of the stove.',
    'Beach towel+Hurricane': 'That\'ll be halfway to the big ship by now.',
    'Holiday+Storm warning': 'What a shame, when you\'d only just got the chairs out.',
    'Captain+Storm warning': 'He told me about that yesterday, because he\'d felt it coming in his knee.',
    'Storm warning+Storm warning': 'If they\'ve sent that out twice I\'m going down to put another rope on the boat.',
    'Storm warning+Passenger': 'The passenger\'s gone down to bring his deckchair in. He\'ll want help with the folding.',
    'Dead calm+Dead calm': 'I can hear them having their dinner on the other side of the fjord.',
    'Dead calm+Rower': 'Only the man with the oars is getting anywhere today. The rest are sitting out there whistling.',
    'Dead calm+Pebble': 'Seven jumps! Did you see that?',
    'Dead calm+Sail': 'You may as well hang your shirts on it while it\'s like that.',
    'Net+Sea glitter': 'There was a whole netful of it right until you lifted it out of the water.',
    'Sea mist+Swimmer': 'I\'d go on talking to him so that he can find his way in.',
    'Rower+Sea mist': 'He rows with his back to it anyway.',
    'Jetty+Sea mist': 'That jetty stops rather suddenly, so you\'d better count the planks.',
    'Sea mist+Seagull': 'That went right over our heads, by the sound of it.',
    'Cliff+Sea mist': 'I\'d stand still if I were you until I\'ve come over and got you.',
    'Light on the rock+Sea mist': 'You can\'t see anything but the light now. I could have sworn it was further off than that.',
    'Parasol+Sideways rain': 'That\'s kept one of your elbows dry.',
    'Beach fire+Sideways rain': 'You can stop blowing on it, it went out a while ago.',
    'Sandcastle+Sideways rain': 'Well, there\'s water in the moat now.',
    'Postcard+Sideways rain': 'All you can read on it now is the stamp.',
    'Sideways rain+Umbrella drink': 'That\'s more rain than drink by now. I\'d put my hand over it.',
    'Rogue wave+Rogue wave': 'I\'ve got the till up here with me. There\'s room for you on the counter as well.',
    'Rogue wave+Sandcastle': 'What sandcastle?',
    'Fisherman+Rogue wave': 'They won\'t believe a word of that one when he gets home with it.',
    'Ebb+Passenger': 'Have you got a plank to lay out to the passenger, who\'s stuck in the mud to his knees?',
    'Dinghy+Ebb': 'The dinghy\'s lying on its side in the mud, so you won\'t be going anywhere until half past nine.',
    'Ebb+Ebb': 'It went out so far that a man found his watch, stopped at four minutes past two.',
    'Ebb+Swimmer': 'He goes on swimming, though there\'s hardly enough water to cover him.',
    'Ebb+Jetty': 'The ladder doesn\'t go down that far. You\'ll have to jump the last bit.',
    'Ebb+Mussel': 'You won\'t get that open before the water\'s back.',
    'Cod+Ebb': 'You can just walk out and pick that one up.',
    'Ebb+Sandcastle': 'There\'s time for another tower, the tide won\'t be back before the evening.',
    'Ebb+Light on the rock': 'When the water went down there was a door standing open out there. It\'s shut now.',
    'Current+Raft': 'You\'re making very good speed. I don\'t know where to, but you are.',
    'Current+Rubber duck': 'That\'s the second time that\'s gone past the window.',
    'Current+Message in a bottle': 'That\'ll be out past the skerries by tonight.',
    'Dinghy+Whirlpool': 'You can stop rowing, you\'ll only go round faster.',
    'Compass+Whirlpool': 'North was over there a moment ago. It\'s behind you now.',
    'Passenger+Whirlpool': 'The passenger\'s been round in that a few times and needs a chair that stands still.',
    'Whirlpool+Whirlpool': 'There\'s a gull sitting between them on a bit of water that isn\'t moving at all.',
    'The deep+The deep': 'Did you feel that in the floor? I think something turned over down there.',
    'Rubber duck+The deep': 'The duck comes up every time you let go of it.',
    'Captain+The deep': 'He held on to the rail with both hands while he looked at it.',
    'Doubloon+The deep': 'That was real gold, you know.',
    'Foam+Foam': 'I was just going to show you when it went.',
    'Spray+Spray': 'You took a step back there. You don\'t like getting wet, do you?',
    'Spray+Passenger': 'It got him from behind. He\'d only moved over there to get away from the last one.',
    'Beach+Sandbank': 'The water in between is just a little deeper than your boots.',
    'Beach+Seaweed': 'I raked that yesterday.',
    'Beach+Storm warning': 'They\'ve all packed up and gone home except for one father who wants to finish his tunnel.',
    'Beach+Dead calm': 'You can hear them turning the pages down there.',
    'Cliff+Fjord': 'There\'s a farm halfway up that. I\'d love to know how they got the cow there.',
    'Sea cave+Passenger': 'The passenger\'s in there shouting his own name. We could leave him to it for a bit.',
    'Beach+Blizzard': 'You won\'t need the parasol.',
    'Cliff+Puffin': 'There\'s one in every hole up there, so I wouldn\'t put my hand in.',
    'Anchor+Seabed': 'I think that\'s got hold of something. You could give the rope a pull and see.',
    'Beach+Beach': 'That\'s twice as far to carry the chairs.',
    'Beach+Sandcastle': 'We all walked round it, but then the little brother came.',
    'Beach+Parasol': 'The parasol leans a bit, but if you touch it now you\'ll have to dig all over again.',
    'Beach+Humpback': 'Get a bucket! We\'ve got to keep her wet until the tide comes in.',
    'Beach+Seal': 'Is that one at the end a seal? It\'s got a towel over it.',
    'Beach+Jellyfish': 'It\'s still got its sting, even if it looks like jam.',
    'Beach+Iceberg': 'At least there\'s ice for the drinks.',
    'Beach+Doubloon': 'If you put your foot on that the others won\'t see it.',
    'Beach+Pebble': 'You\'ll never find that one again.',
    'Beach+Sea mist': "I don't think that's your towel. Yours was further along, with the stripes.",
    'Cliff+Sunset': 'The grass goes further out than the rock does, so could you all come back a bit?',
    'Cliff+Swimmer': 'He went in from the beach after all, once he\'d been up there and seen over the edge.',
    'Fjord+Fjord': 'Which of them is it that\'s on the postcards?',
    'Fjord+Swimmer': 'It\'s no warmer in there in August than it is at Christmas.',
    'Fjord+Sea serpent': 'Dagny sees that one whenever she\'s got a room free.',
    'Sea cave+Sea cave': 'I\'ve been through there. You come out on the other side of the headland with your boots full.',
    'Sea cave+Storm lantern': 'There are a lot of eyes in there, now that you hold it up.',
    'Sandbank+Sandbank': 'They\'ve moved since the last time, so you may as well throw that chart away.',
    'Ferry+Sandbank': 'The ferry\'s aground. They\'re so comfortable on board that we can leave it until high water.',
    'Reef+Reef': 'The boat has to go right round the outside of those.',
    'Ferry+Reef': 'They\'ll have to put that down as a stop.',
    'Reef+Sea chart': 'The hand was shaking when that one was drawn in.',
    'Rescue+Skinny-dipper': 'He thanked them all by name once they\'d got a blanket round him and some coffee in him.',
    'Swimmer+Polar bear': 'I\'ve never seen him do the crawl before.',
    'Deckchair+Holiday': 'Once you\'re down in one of those you\'ll need a hand to get out again.',
    'Holiday+Raft': 'That was the cheap one, was it?',
    'Parasol+Passenger': 'His feet are sticking out in the sun. Do you think he\'s asleep?',
    'Herring+Passenger': 'He wanted it without the head on, so you\'ll have to do that for him.',
    'Sea chart+Passenger': 'He\'s got it upside down.',
    'Midnight sun+Passenger': 'The passenger can\'t sleep in that light, so I\'ve lent him a sack for the window.',
    'Coconut+Passenger': 'He\'s trying to get into it with a pair of nail scissors. Could you lend him a hammer?',
    'Sunset+Sunset': 'Again? Then I suppose I\'ll have to cook another dinner.',
    'Beach fire+Sunset': 'Oh no, he\'s brought the guitar.',
    'Skinny-dipper+Sunset': 'He goes in about this time every day before he comes up here for something hot.',
    'Jetty+Sunset': 'The shop isn\'t going anywhere, so you can go out there and sit down for a bit.',
    'Seagull+Sunset': 'We\'d all gone quiet when it flew across the middle of that and screamed.',
    'Light on the rock+Sunset': 'It was lit before the sun was quite down. I can\'t remember it ever being late.',
    'Sunburn+Swimmer': 'He turned back when the water got up to the red bit.',
    'Beach towel+Sunburn': 'He\'d rather you patted him dry.',
    'Sunburn+Sunburn': 'There\'s another one under it, now that it\'s peeling.',
    'Holiday+Holiday': 'Another two weeks? Who\'s got the key to your house all this time?',
    'Passenger+Passenger': 'They\'ve got the cabins next to each other, as their grandfathers had.',
    'Passenger+Swimmer': 'That one\'s only ever looked at it from the rail.',
    'Bucket and spade+Passenger': 'You\'ll have to show him how the tower stands, because he\'s never had his hands in sand.',
    'Seagull+Passenger': 'It got him on the shoulder. They say that\'s lucky.',
    'Light on the rock+Passenger': 'In the drawing he made of it in his diary there\'s somebody standing on the step.',
    'Lutefisk+Passenger': 'I wouldn\'t tell him how it\'s made before he\'s finished what he\'s got on the plate.',
    'Swimmer+Swimmer': 'I\'ve got a coin on the one in the red cap.',
    'Beach fire+Swimmer': 'He\'s standing so close to it that there\'s steam coming off his back.',
    'Swimmer+Swimming trunks': 'It took him a quarter of an hour to get into those under a towel.',
    'Seal+Swimmer': 'The seal swam alongside him until he noticed.',
    'Jetty+Swimmer': 'It won\'t get any warmer from standing there looking at it.',
    'Seaweed+Swimmer': 'He felt that round his ankle and was halfway up the beach before I could tell him what it was.',
    'Plankton+Swimmer': 'He\'s swallowed a good few of those, but they won\'t do him any harm.',
    'Light on the rock+Swimmer': 'When he got to the rock there was a dry towel lying ready for him, but he saw nobody.',
    'Beach towel+Skinny-dipper': 'He borrowed it and hung it up to dry on your railing.',
    'Skinny-dipper+Skinny-dipper': 'They swim out together and come back one at a time.',
    'Skinny-dipper+Swimming trunks': 'They\'re a size too small for him.',
    'Seaweed+Skinny-dipper': 'He\'ll want a hand out of that. It\'s gone right round both his legs.',
    'Ferry+Skinny-dipper': 'It\'s a longer way round the ferry than you\'d think when you\'re swimming.',
    'Sea urchin+Skinny-dipper': 'Stand on one leg and hold on to me while I find the tweezers.',
    'Eider+Skinny-dipper': 'He\'d better not swim in there. She\'s got a nest just behind that stone.',
    'Skinny-dipper+Spyglass': 'Give that here.',
    'Postcard+Postcard': 'They\'ve got the same picture on, so you\'ll have to write something different on the other one.',
    'Light on the rock+Twine': 'That was a good throw. The end\'s lying right across the step out there, but nobody\'s come for it.',
    'Sandcastle+Seagull': 'What a pity that it had to be the tallest one it landed on.',
    'Sandcastle+Sandcastle': 'You\'ll run out of beach if you go on like that.',
    'Driftwood+Sandcastle': 'That plank\'s the drawbridge.',
    'Sandcastle+Seashell': 'The shell\'s the queen, by the way. I moved her and got told off for it.',
    'Bucket and spade+Bucket and spade': 'If you dig and I carry we might be done before the water\'s here.',
    'Beach fire+Beach fire': 'If you stand in the middle you can get warm on both sides at once.',
    'Beach fire+Beach towel': 'You only turned your back on it for a second. That was a good towel, too.',
    'Beach fire+Driftwood': 'That\'ll burn for a good while yet, so you can sit down again.',
    'Deckchair+Deckchair': 'I think that\'s a leg of the other one you\'ve got hold of there.',
    'Beach towel+Deckchair': 'That\'s better, because the canvas is so cold to sit on when you\'ve just been in.',
    'Captain+Deckchair': 'When the canvas split he went down with it the way a captain should.',
    'Deckchair+Iceberg': 'If you move it a bit to the left you\'ll have a better view of it.',
    'Beach towel+Beach towel': 'You\'ll have room to turn over if you put them side by side.',
    'Swimming trunks+Swimming trunks': 'You\'ll have one pair to dry while you wear the other.',
    'Light on the rock+Light on the rock': 'Two short, one long, and then the same once more. There\'s still no answer.',
    'Light on the rock+Lighthouse keeper': 'That one isn\'t his. He said it so quietly that I had to ask him to say it again.',
    'Light on the rock+Storm lantern': 'The one out there stopped dead when you held yours up in the window.',
    'Light on the rock+Spyglass': 'The step has just been swept. The broom was still moving when I got it in the glass.',
    'Foghorn+Light on the rock': 'The light stopped when that went off. I had both hands over my ears as well.',
    'Light on the rock+Message in a bottle': 'The light went along with it past the rock for as long as it could reach.',
    'Driftwood+Light on the rock': 'The driftwood that came in at the rock last night was stacked by length this morning.',
    'Coconut+Seagull': 'It dropped that on the rocks from high up to get it open. The rock cracked.',
    'Doubloon+Seagull': 'That\'s up on the roof with my teaspoon now.',
    'Diver+Octopus': 'The octopus is turning the helmet the right way to get it off.',
    'Diver+Diver': 'You\'ll never get them up again if the hoses cross.',
    'Fisherman+Seagull': 'The same gull has gone out with him since it was a chick.',
    'Lutefisk+Lutefisk': 'You\'ve got the whole table wobbling.',
    'Humpback+Plankton': 'She only has to swim along with her mouth open.',
    'Seashell+Seashell': 'Now I\'ve got the sea in both ears.',
    'Captain+Seashell': 'He listened to that for a long while before he gave it back to me.',
    'Seaweed+Passenger': 'He trod on that at the top of the steps and came down all of them.',
    'Barnacle+Barnacle': 'I\'ve been scraping those off since the spring, so I don\'t know why you want more of them.',
    'Barnacle+Tall ship': 'That\'ll slow her down. She\'ll have to come up on land and be scraped.',
    'Oyster+Passenger': 'You should have told him not to chew.',
    'Oyster+Oyster': 'I\'d want some lemon with those, and a better knife than that.',
    'Oyster+Pearl': 'That\'s where it came from, but I don\'t think it\'ll go back in.',
    'Lime+Oyster': 'It twitched when you squeezed that on it. We don\'t have to talk about it.',
    'Pearl+Seagull': 'The gull swallowed it. I wouldn\'t let that bird out of my sight.',
    'Starfish+Starfish': 'Now you\'ve got one to hang over the back door as well.',
    'Coral+Passenger': 'He cut his hand on it. Have you got a plaster?',
    'Amber+Amber': 'There\'s a mosquito in that one as well. It must have been a bad summer for them.',
    'Amber+Beach fire': 'It\'s burning, but it does smell nice, like church.',
    'Herring+Seal': 'However many you put out they\'ll all go the same way.',
    'Seagull+Seagull': 'What are they shouting about? There isn\'t even any food here.',
    'Fish and chips+Seagull': 'You had that in your hand a second ago.',
    'Driftwood+Seagull': 'The gull sat down on that and let itself be carried out past the end of the jetty.',
    'Puffin+Puffin': 'The second one came down right on top of the first.',
    'Jellyfish+Jellyfish': 'There are a lot of them this year. I\'d wait with the swimming until they\'ve gone by.',
    'Jellyfish+Swimmer': 'Hold still, I\'ve got some vinegar here.',
    'Octopus+Octopus': 'I can\'t see which arms belong to which. Can you?',
    'Captain+Octopus': 'It\'s wearing his watch now, after shaking hands with him for rather a long time.',
    'Lobster+Lobster': 'You\'ve taken the string off. That was what the string was for.',
    'Hermit crab+Hermit crab': 'The smaller one has been turned out of its shell.',
    'Dinghy+Humpback': 'She came right up underneath you and then put you down again as gently as anything.',
    'Dolphin+Harpoon': 'No, put that down.',
    'Fishwife+Seagull': 'It flew off. I would have done the same.',
    "Seagull+Ship's cook": 'He won\'t tell me where he got hold of the chicken that\'s on the menu today.',
    'Dinghy+Iceberg': 'You\'re the one who has to move, I\'m afraid.',
    'Coconut+Coconut': 'Clop, clop, clop. I looked round for the horse.',
    'Beach fire+Icicle': 'The icicle put the fire out, so now you haven\'t got either of them.',
    'Icicle+Sunburn': 'He wants it held just between the shoulders for as long as it lasts.',
    'Net+Net': 'Now you\'ve got twice as many holes to mend.',
    'Net+Swimmer': 'You threw him back. That was decent of you.',
    'Lobster pot+Passenger': 'He got in there easily enough, but I think we\'ll have to cut him out of it again.',
    'Knot+Swimming trunks': 'You\'ll never get those off again. Which knot was that?',
    'Treasure map+Treasure map': 'You\'ll have to dig in two places now.',
    'Fishwife+Foghorn': 'What did you say? I\'ll have to wait until one of them stops for breath.',
    'Seagull+Twine': 'It\'s swallowed one end. There\'s a good deal more of it to come, if you pull slowly.',
    "Ship's cat+Twine": 'That\'s the end of that ball of twine.',
    'Boat engine+Rower': 'I said he could have that fitted on his in an afternoon, but he likes to row.',
    'Anchor+Raft': 'It\'s holding. I can still see one corner of the raft.',
    'Anchor+Anchor': 'You won\'t drift off with both of those out.',
    'Anchor+Rubber duck': 'You\'re not going to tie it to that, are you?',
    'Fishing rod+Fishing rod': 'You\'ve hooked the other line. I\'ll get it loose for you if you keep still.',
    'Fishing rod+Tide pool': 'You may as well use your hands.',
    'Fishing rod+Swimmer': 'The big one on your line is shouting at you.',
    'Old boot+Old boot': 'They\'re both left ones.',
    'Motorboat+Oars': 'He\'s kept those under the seat ever since the time he had to paddle home with his hands.',
    'Motorboat+Rower': 'He only lifted an oar and said good morning when the wash from it nearly tipped him over.',
    'Rubber duck+Rubber duck': 'That\'s two of them found. There were thirty thousand in the container.',
    'Captain+Rubber duck': 'He saluted it when it came in, because it had been out in the same storm as he had.',
    'Barrel+Barrel': 'They\'re both rolling, so I\'d stand on the stairs if I were you.',
    'Boat engine+Boat engine': 'That\'s eighteen pulls, nine for each of them.',
    'Ferry+Ferry': 'Now there are two of them that haven\'t left.',
    'Seagull+Submarine': 'It was sitting on top of that when it dived.',
    'Submarine+Submarine': 'You could hear the clang up here when they turned.',
    'Skerry+Tugboat': 'He can turn that engine off now, because the rock isn\'t going to come with him.',
    'Compass+Compass': 'You can\'t steer by either of them while they\'re lying that close.',
    'Compass+North Pole': 'It just goes round and round. I think you\'re there.',
    "Seagull+Ship's biscuit": 'It pecked at it a couple of times and gave up.',
    "Ship's biscuit+Ship's biscuit": 'You got sparks when you knocked them together.',
    'Bad omen+Bad omen': 'My father used to say that two of them cancel each other out, but he said it indoors.',
    'Concertina+Concertina': 'It doesn\'t have to be louder just because there\'s another one of them.',
    'Fisherman+Seal': 'It took the fish right off his hook.',
    'Sailor+Swimmer': 'After all those years at sea he can\'t see why you\'d get into it on purpose.',
    'Sailor+Seasickness': 'He\'s still seasick after thirty years, so he keeps a bucket by the wheel.',
    'Fish soup+Seasickness': 'Could you take that away, please? I had some for lunch.',
    'Fishwife+Fishwife': 'You can hear every word of that out on the big ship.',
    'Fish story+Shrimp': 'It was a shrimp. I was in the boat with him.',
    'Fish story+Fish story': 'It isn\'t how I remember it, though I was there for one of them.',
    'Buccaneer+Cabin boy': 'He\'ll get his parrot when he\'s finished scrubbing the deck.',
    'Customs officer+Smuggler': 'He looked in all of the barrels except the one that was sneezing.',
    'Customs officer+Ghost ship': 'He went aboard with all his forms and came back with every one of them empty.',
    'Castaway+Coconut': 'That one\'s called Harald, so I wouldn\'t crack it while he\'s looking.',
    'Castaway+Castaway': 'Well, that\'s company for him, but it doesn\'t get them off there.',
    'Parrot+Parrot': 'I wish I hadn\'t taught the first one that word.',
    'Concertina+Seagull': 'The gull answered you when you played that last bit.',
    'Polar bear+Polar explorer': 'He shouldn\'t have unwrapped his sandwiches out there.',
    'Lighthouse keeper+Midnight sun': 'He went up to light it as he always does and stood there with the match.',
    'Draugen+Passenger': 'Oh no, he\'s waved back.',
    'Bad omen+Passenger': 'He thinks it\'s part of the entertainment.',
    'Fishwife+Siren': 'The siren has packed up and gone. You can\'t sing against that.',
    'A reply+Message in a bottle': 'It\'ll be Friday by now.',
    'Longing+Longing': 'That\'s too much for one evening. Come and sit over here with us.',
    'Light on the rock+Longing': 'Two short, one long, and a good deal slower tonight than it usually is.',
    'Farewell+Farewell': 'You\'ve said goodbye twice now without either of you going anywhere.',
    'Captain+Edge of the world': 'He\'s turning the ship round very slowly so that he doesn\'t wake them up.',
    'Edge of the world+Passenger': 'He asked if there was a railing.',
    'Wireless+Fishwife': 'The needle goes right round when she stands that close.',
    'Wireless+Shanty': 'The weather ship would like that once more from the start, because they only got the end of it.',
    'Pilot+Skerry': 'He goes round that with his hands in his pockets.',
    'Pilot+Pilot': 'Each of them wants the other to go in first, and they\'ve left the door open.',
    'Captain+Return ticket': 'He turned it over and looked at the back. I don\'t think he\'d seen one before.',
    'Return ticket+Return ticket': 'You can come home twice on that, once you\'ve left.',
    'Passenger+Word from land': 'He\'d like to know if it said anything about breakfast.',
    'Word from land+Fishwife': 'They know all along the coast now that it\'s come. Did you catch what it said?',
    'Lead line+The deep': 'The line\'s run out without touching anything. Pull it up, I don\'t like it.',
    'Log line+Whirlpool': 'With all that speed you\'re back at the same buoy again.',
    'Cabin boy+Mast': 'He got up there quickly enough. I don\'t think he\'s looked down yet.',
    'Weather forecast+Sideways rain': 'You\'ll find the forecast more useful if you hold it over your head.',
    'Tide table+Dead calm': 'By the table the tide turned a while ago, but you can\'t see it on the water.',
    'Signal flag+Smuggler': 'That one means he\'s got nothing to declare. Who hoists a flag about that?',
    'Sonar+Cod': 'That was the cod, that little ping. Did you hear it?',
    'Calculating machine+Fish story': 'The sum only comes out if he had two fish and no boat.',
    'Lamp oil+Ghost ship': 'All the lamps are lit over there, so somebody\'s been round with a can.'
  },
  DEEDS: [
    ['Over the side', 'You threw a perfectly good thing over the side and went out with a net to get it back.', S => Object.keys(S.was).length >= 1],
    ['Man overboard', 'You threw a passenger over the side. He\'d like to know where he can hang his trousers.', S => S.was['Passenger']],
    ['Shipping forecast', 'You asked for a breeze and ended up with a gale, a hurricane, a rogue wave and a waterspout.', S => has(S, 'Gale', 'Hurricane', 'Rogue wave', 'Waterspout')],
    ['A day at the beach', 'Sunburn, a jellyfish, a sea urchin and a seagull, all on the one shelf.', S => has(S, 'Sunburn', 'Jellyfish', 'Sea urchin', 'Seagull')],
    ['Size nine', 'You\'ve sold the left boot to a man who didn\'t ask after the right one.', S => S.sold['Old boot']],
    ['Low season', 'The holiday went over the counter first. The sideways rain that goes with it went after.', S => S.sold.Holiday && S.sold['Sideways rain']],
    ['Two of a kind', 'The trunks went to one customer and the man who needed them to another.', S => S.sold['Skinny-dipper'] && S.sold['Swimming trunks']],
    ['Local specialities', 'There was stockfish, lutefisk, pickled herring and cod liver oil. The passenger came in, read all of the labels and went out again.', S => has(S, 'Stockfish', 'Lutefisk', 'Pickled herring', 'Cod liver oil')],
    ['A spoonful a day', 'You\'ve sold so much cod liver oil that the children on the quay cross over when they see you.', S => S.sold['Cod liver oil'] >= 3],
    ['Somebody paid for it', 'A grown man came in, paid for some seasickness and took it home with him.', S => S.sold.Seasickness],
    ['No pets', 'Dagny took an animal home to the guest house and gave it the room with the sea view.', S => ['Seal', 'Puffin', 'Cormorant', 'Eider', 'Otter', 'Octopus', 'Hermit crab', 'Sea turtle', 'Dolphin', 'Parrot', "Ship's cat", 'Fiddler crab'].some(x => S.folk.dagny.bag.includes(x))],
    ['An insult', 'You sold something warm to a woman who swims among ice floes because she likes it.', S => S.folk.edel.bag.some(x => BY[x] && BY[x].tags.includes('warm'))],
    ['Regards from her mother', 'One of these days that pirate will have a ship of her own and remember who sold her something for the bath.', S => ['Beach towel', 'Rubber duck', 'Foam'].some(x => S.folk.petra.bag.includes(x))],
    ['Career guidance', 'Petra has most of what a pirate needs now, and all of it came from your shop.', S => ['Cutlass', 'Parrot', 'Treasure map', 'Doubloon', 'Spyglass', 'Wooden leg', 'Buccaneer', 'Sea chest'].filter(x => S.folk.petra.bag.includes(x)).length >= 2],
    ['Wrong direction', 'You sold a diver something that floats.', S => S.folk.sigge.bag.some(x => BY[x] && BY[x].tags.includes('float'))],
    ['Just in case', 'Odd bought something that\'ll keep him afloat and put it under his bed.', S => ['Lifebuoy', 'Lifeboat'].some(x => S.folk.odd.bag.includes(x))],
    ['She knew', 'Tordis had the right money ready for a bad omen before you\'d said a word.', S => S.folk.tordis.bag.includes('Bad omen')],
    ['He had a name', 'Ulrik recognised the lunch you\'d sold him after the first bite.', S => ['Herring', 'Shoal', 'Cod', 'Flounder', 'Eel', 'Lobster', 'Mussel', 'Oyster', 'Shrimp', 'Salmon', 'Flying fish', 'Swordfish'].some(x => S.folk.ulrik.bag.includes(x))],
    ['The quiet coast', 'Aslak bought something loud. He can\'t hear himself say thank you.', S => S.folk.aslak.bag.some(x => BY[x] && BY[x].tags.includes('loud'))],
    ['It was out there again', 'The light on the rock that you sold to Aslak was back out there by the evening.', S => S.folk.aslak.bag.includes('Light on the rock')],
    ['A little late', 'Skipper Bull has got something that shows the way, now that he\'s home.', S => ['Compass', 'Sea chart'].some(x => S.folk.bull.bag.includes(x))],
    ['Proofreading', 'Baltasar bought something to read and went through it with a brush in his hand.', S => ['Postcard', 'Sea chart', 'Logbook', 'Message in a bottle', 'A reply', 'Tattoo'].some(x => S.folk.baltasar.bag.includes(x))],
    ['Even the cook', 'Isak eats the dinners you sell him behind the ferry, where they can\'t see their cook.', S => S.folk.isak.bag.filter(x => ['Fish and chips', 'Stockfish', 'Lutefisk', 'Pickled herring', 'Fish soup', 'Shrimp sandwich', 'Packed lunch', 'Fish soup', 'Lobster', 'Oyster', 'Shrimp', 'Mussel', 'Pineapple', 'Lime', "Ship's biscuit"].includes(x)).length >= 3],
    ['Forty a minute', 'The fish you sold Borghild was gutted, boned and in pieces before you\'d found her change.', S => ['Herring', 'Cod', 'Salmon', 'Flounder', 'Shoal', 'Flying fish', 'Swordfish', 'Eel'].some(x => S.folk.borghild.bag.includes(x))],
    ['Too late for the shade', 'Konrad bought the sunburn first and the parasol after.', S => S.folk.konrad.bag.includes('Sunburn') && S.folk.konrad.bag.lastIndexOf('Parasol') > S.folk.konrad.bag.indexOf('Sunburn')],
    ['The wrong ship', 'Maren thanked you for the ship you sold her and went back out on the jetty.', S => ['Tall ship', 'Sailing boat', 'Ferry', 'Ghost ship', 'Ferry', 'Trawler', 'Icebreaker'].some(x => S.folk.maren.bag.includes(x))],
    ['The right one', 'Maren\'s put the homecoming you sold her in the window that faces the water.', S => S.folk.maren.bag.includes('Homecoming')],
    ['Repeat business', 'You gave them scurvy first, and by the time their teeth came loose you had limes for sale.', S => S.got.Scurvy && S.sold.Lime],
    ['Before and after', 'First you sold the ship and then the wreck.', S => (S.sold['Tall ship'] || S.sold['Sailing boat']) && S.sold.Wreck],
    ['Under the counter', 'You\'ve sold the aquavit and the customs officer who was looking for it.', S => S.sold.Aquavit && S.sold['Customs officer']],
    ['Shore leave', 'With all the strong drink you\'ve sold they had to put a rail on the jetty.', S => S.news.booze >= 8],
    ['Plenty of water', 'The house burned to the ground with the whole sea lying just below it.', S => ['borghild', 'aslak', 'petra', 'konrad', 'sigge', 'dagny', 'isak', 'edel', 'bull', 'tordis', 'ulrik', 'baltasar', 'maren', 'odd'].some(p => S.folk[p].home)],
    ['Good Samaritan', 'You put a man on a desert island and then had him fetched.', S => has(S, 'Castaway', 'Rescue')],
    ['One in every harbour', 'The sweethearts you\'ve sold have been comparing letters from the same sailor.', S => S.sold.Sweetheart >= 3],
    ['It moved again', 'That\'s the same sandbank again!', S => S.sold.Sandbank >= 4],
    ['Pen friend', 'You got an answer to the letter in the bottle, and it came on a Wednesday.', S => S.got['A reply']],
    ['Nearly a pair', 'You\'ve got a wooden leg and a left boot that would just about fit the same man.', S => has(S, 'Wooden leg', 'Old boot')],
    ['Too far north', 'All that ice and no gloves on.', S => has(S, 'Iceberg', 'Walrus', 'Polar bear')],
    ['Do not wave', 'With Draugen, a siren, a sea serpent and a ghost ship on the shelf you\'d better not wave back.', S => has(S, 'Draugen', 'Siren', 'Sea serpent', 'Ghost ship')],
    ['Always cod', 'You know five ways of ending up with a cod.', S => Object.keys(S.mixes).filter(k => R[k] === 'Cod').length >= 5],
    ['Aquarium', 'With twenty live things from the sea on a dry shelf you\'d better find some buckets.', S => Object.keys(S.got).filter(x => BY[x] && BY[x].fam === 's_life').length >= 20],
    ['Full harbour', 'You\'ve got more boats than there\'s harbour.', S => Object.keys(S.got).filter(x => BY[x] && BY[x].fam === 's_boat').length >= 12],
    ['Following wind', 'Twelve in a row without touching the oars.', S => S.streak >= 12],
    ['A drop in the ocean', 'A great many of your mixes have come to nothing by now. The gulls don\'t bother to come down and look.', S => S.misses >= 150],
    ['The long way home', 'One of those who gave up on you and left had rowed all morning to get here.', S => S.lost >= 10],
    ['Green money', 'After a hundred sales this close to the sea there\'s something green growing on your shells.', S => S.sales >= 100],
    ['Buried', 'There\'s hardly a beach big enough to bury all your shells on.', S => S.coins >= 2000],
    ['Nothing more to throw', 'You\'ve thrown so much over the side that it\'ll soon be a skerry.', S => Object.keys(S.was).length >= 30],
    ['A puddle by the door', 'A man came in just to get warm. There was a puddle where he\'d stood.', S => S.seen.draug >= 1],
    ['His own hook', 'The man who comes in to get warm takes his boots off at the door now.', S => S.seen.draug >= 4],
    ['Full to the brim', 'You opened the hatch. The sea was in there already.', S => S.low.open],
    ['Beachcomber', 'Sixteen lost things, and you had to wring out every one of them.', S => Object.keys(S.got).filter(x => BY[x] && BY[x].fam === 'lost').length >= 16],
    ['Nobody dusts down there', 'There\'s more room on the bottom now that it\'s all gone home.', S => Object.keys(S.back).length >= 14],
    ['Two short, one long', 'That light has been asking the same thing every night. This time there was an answer.', S => S.sib.sea >= 1],
    ['A street in a basket', 'You can see a lamp going up and down in that street, very slowly.', S => S.sib.sea >= 3],
    ['Told on the quay', 'You know how some of the stories on this quay ended, and which of them are true.', S => ['borghild', 'aslak', 'petra', 'konrad', 'sigge', 'dagny', 'isak', 'edel', 'bull', 'tordis', 'ulrik', 'baltasar', 'maren', 'odd'].filter(p => S.folk[p].step >= 3).length >= 5],
    ['The whole coast', 'They\'ve run out of stories to tell you, so now they tell the one about you.', S => ['borghild', 'aslak', 'petra', 'konrad', 'sigge', 'dagny', 'isak', 'edel', 'bull', 'tordis', 'ulrik', 'baltasar', 'maren', 'odd'].every(p => S.folk[p].step >= 3)],
    ['Mind the edge', 'You found the edge and kept well back.', S => S.got['Edge of the world']],
    ['A little further off', 'The horizon\'s on your shelf, as far away as ever.', S => S.got['The horizon']],
    ['Not a ship', 'The pilots asked if you were a ship, which you\'ve promised to look into.', S => S.paper && S.paper.h.pilots],
    ['Named after somebody', 'Enough of the rocks have names now that the pilots can say which one they mean.', S => S.paper && Object.values(S.paper.r).filter(Boolean).length >= 5],
    ['They had saved you a sandwich', 'One of your boats sat out there waiting for you because you\'d forgotten it.', S => S.paper && S.paper.sandwich],
    ['Dry socks', 'You rowed straight to the lamp without touching anything. The pilots grew up out there and they say that it can\'t be done.', S => S.paper && S.paper.straight],
    ['Four words', 'You paid by the word for a message that was rather late in getting here.', S => S.place === 'sea' && S.seen.cable],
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
    ['Diving helmet', 'It fits into the brass ring in the hatch. You turn it an eighth of the way round and hear it click.'],
    ['', 'Under the floor there\'s only sea, black and as flat as a lid, and you stand there with one foot in the air above it. You\'ve never cared for getting wet.', { low: 1 }],
    ['Diving helmet', 'You put the helmet on. The hose should go to a man with a pump. Nobody\'s holding the end of it, but there\'s air in it all the same.'],
    ['', 'The water goes down one step ahead of you and stops. You take the step and it goes down another. That\'s how you get to the bottom, you and the water, all twelve steps.', { low: 1 }]
  ],
  HATCH: [
    [S => S.low.open, ['The water\'s standing one step down, just where it was when you left.', 'The steps are wet all the way down, so mind your feet.']],
    [S => S.got['Diving helmet'], ['The lock\'s a brass ring, as wide as a head. You\'ve got a thing on the shelf that goes round a head and has rivets on it.']],
    [S => S.sales > 40, ['It\'s locked. When it knocked from underneath you knocked back, and you were at it the whole evening.', 'With your ear to the brass ring you can hear the sea, and a cough.']],
    [() => 1, ['A hatch in the floor, wet round the edges. The lock\'s a brass ring as wide as a head.', 'The hatch is locked and slaps a bit when a boat goes past.']]
  ],
  // where things stand on the land: the boardwalk is 38 to 56, on the right it climbs to 70 and ends at 1048. A creek between 300 and 405, sand from 970, water after 1050. The shop stands where the two strips meet
  SHOPAT: [720, 42], PLOTS: [[806, 60, 54], [630, 57, 54], [858, 64, 54], [578, 57, 54], [910, 67, 54], [526, 57, 54], [962, 69, 54], [474, 57, 54], [1010, 70, 50], [428, 57, 50], [266, 57, 54], [214, 57, 54], [162, 57, 54], [110, 57, 54]],
  /* The same rows as VIEW in view.js, with the extras named at awayHTML there. The window hides what is below 16.
     Grass and rocks in front of the boardwalk at 16 to 34, the tops of the rocks behind the houses at about 100, open water in the creek from 62 to 90, the horizon at 107.
     The tide pool lies over the place where the two strips do not quite meet. The siren sits on the skerry, the polar explorer stands on the ice floe, and only the upper half of the sunset, the cliff and the fjord shows above the land */
  VIEW: [
    ['Sunshine', 850, 158, 64, '', 'You\'ll see people lying all over the rocks now that it\'s come out.', { g: 'sky' }],
    ['Breeze', 566, 176, 42, 'drift', 'You could sail in that if you had all day.', { g: 'sky' }],
    ['Gale', 1016, 180, 50, 'drift', 'That\'s my hat up there! It usually comes back when the wind turns.', { g: 'sky' }],
    ['Sideways rain', 268, 166, 52, 'drift', 'There goes another umbrella. You\'re drier without one when it\'s coming up from underneath.', { g: 'sky' }],
    ['Albatross', 1150, 196, 42, 'fly', 'I\'ve been watching that one since the boats went out and it hasn\'t flapped once.', { left: 1, d: 170, t: 28, z: 290 }],
    ['Sunset', 1334, 72, 84, '', 'Bring a jumper if you\'re going out on the jetty to watch that because it gets freezing cold the minute it\'s gone down.', { g: 'far', pad: 21 }],
    ['Cliff', 40, 80, 110, '', 'They say there\'s a lovely view from up there. I get dizzy standing on a chair.', { g: 'far' }],
    ['Fjord', 344, 74, 104, '', 'Shout something in there and you\'ll hear it again on your way home.', { g: 'far', pad: 17 }],
    ['Foghorn', 216, 98, 46, '', 'You\'d better finish what you were saying before that thing goes off again.', { pad: 12 }],
    ['Signal flag', 446, 104, 40, 'sway', 'It says that we\'re on fire, if I\'ve got the right page in the book.'],
    ['Storm warning', 792, 106, 52, '', 'I\'d tie that boat of yours twice now that the ball\'s up.', { off: 'They never know when to hoist the ball so it usually goes up the day after.' }],
    ['Mast', 946, 98, 58, '', 'I went up there for the view once and stayed until they\'d sent the boy up to get me down.'],
    ['Cormorant', 654, 107, 30, '', 'That\'s how I stand in front of the stove when I\'ve been out in the boat.'],
    ['Puffin', 30, 108, 23, '', 'You should\'ve seen it land! It went straight over on its beak.'],
    ['Herring', 314, 84, 22, 'hop', 'Get the pan out, quick!', { left: 1, pad: 55 }],
    ['Eider', 344, 66, 24, 'bob', 'It says ooh when you row past and I still turn round to see what\'s happened.', { wet: 1, pad: 24 }],
    ['Rubber duck', 368, 61, 16, 'bob', 'I got one of those in the net with the herring. The children have it in the bath now.', { wet: 1 }],
    ['Fishing rod', 336, 20, 40, '', 'The float\'s gone under again while we\'ve been standing here. Whose rod is that?', { flat: 1, pad: 8 }],
    ['Tide pool', 722, 16, 31, '', 'Put your hand in if you like, it\'s nearly warm in there.', { pad: 15, flat: 1 }],
    ['Net', 608, 22, 34, '', 'I walked into that in the dark and they had to cut me out of it.', { pad: 11 }],
    ['Sea chest', 868, 19, 32, '', 'Go on, have a look! We\'ve all been through it since the lock went.', { pad: 22 }],
    ['Octopus', 438, 20, 29, '', 'It\'s good with jars. If you\'ve got one at home that won\'t open you can bring it down here.', { pad: 9 }],
    ['Davy Jones\' locker', 236, 18, 36, '', 'I can see my other glove in there but I\'m not putting my hand in to get it.', { pad: 7 }],
    ['Hammock', 130, 19, 48, '', 'I only lay down in that for a minute after dinner and they had to tip me out for supper.', { pad: 18 }],
    ['Anchor', 58, 20, 34, '', 'Whoever that belongs to must have drifted a good way off by now.'],
    ['Seal', 934, 30, 36, '', 'That one lies there until the water comes up to its chin and then floats off without moving.', { pad: 15 }],
    ['Wreck', 1002, 18, 52, '', 'If you need nails, that\'s where the rest of us get ours.', { pad: 15 }],
    ['Holiday', 576, 44, 25, '', 'You can tell from the flippers that he\'s never been out here before.', { pad: 9 }],
    ['Seagull', 654, 44, 28, '', 'Mind your sandwich!'],
    ['Ship\'s cat', 790, 46, 28, '', 'They\'d have cast off by now if she hadn\'t been asleep on the rope.', { pad: 20 }],
    ['Bad omen', 290, 42, 36, '', 'If it\'s any comfort to you, the chair was rocking before the bird came.'],
    ['Customs officer', 846, 48, 34, 'walk', 'He went all the way through my lunch and wrote me a receipt for the egg.', { d: 60, t: 30 }],
    ['Emigrant', 100, 43, 34, 'walk', 'The boat must be late, because he\'s been along the whole quay saying goodbye and now he\'s on his way back to me.', { d: 130, t: 40 }],
    ['Cabin boy', 470, 44, 28, '', 'Salute him back or he\'ll stand there like that all day.'],
    ['Jig', 536, 44, 32, 'sway', 'They stopped playing a good while ago and I haven\'t got the heart to tell him.'],
    ['Diver', 950, 54, 36, 'walk', 'You\'d walk like that too in his boots.', { d: 40, t: 50 }],
    ['Sweetheart', 1032, 58, 34, 'sway', 'I\'m fairly sure it\'s only the post boat, but let her wave.', { pad: 7 }],
    ['Palm', 1082, 46, 66, '', 'Put something on your head before you sit down under there.'],
    ['Parasol', 1080, 26, 38, '', 'That ought to stay where it is this time. I\'ve dug it down as far as my arm goes.'],
    ['Deckchair', 1110, 28, 28, '', 'Ask him first. That chair has been in the family longer than he has.'],
    ['Sandcastle', 1140, 24, 27, '', 'If I lived in that I\'d have moved the furniture out before high water.'],
    ['Beach fire', 1052, 39, 24, '', 'You\'ll get the smoke in your eyes whichever side you sit on.'],
    ['Starfish', 1094, 17, 15, '', 'We\'ve gone in round the back ever since we hung one of those over the front door for luck.', { pad: 10 }],
    ['Hermit crab', 1116, 17, 18, 'walk', 'I left a bigger shell out for it and it\'s been all the way round it without making up its mind.', { left: 1, d: 22, t: 40, pad: 11 }],
    ['Skinny-dipper', 1176, 22, 32, '', 'His clothes went out with the tide while he was in. You haven\'t got a towel with you, have you?'],
    ['Sea cave', 1124, 88, 58, '', 'Keep your head down and you can row straight through at low water.', { wet: 1, pad: 10 }],
    ['Waterspout', 1186, 98, 76, 'sway', 'We go out with buckets when it\'s been past and pick up the fish.', { wet: 1 }],
    ['Tall ship', 1256, 98, 70, 'bob', 'There are a great many ropes on that ship and I have yet to meet a man who would own up to pulling the wrong one.', { wet: 1, pad: 10 }],
    ['Iceberg', 1422, 100, 46, '', 'Most of it is under the water. Tell them to go well round.', { wet: 1, pad: 81 }],
    ['Spray', 1150, 46, 30, '', 'Wait until it\'s drawn back and then run past.', { flat: 1, pad: 9 }],
    ['Wave', 1290, 48, 30, 'bob', 'That\'ll go straight over your boots.', { wet: 1, pad: 11 }],
    ['Skerry', 1168, 70, 52, '', 'My father used to row out to that rock with his lunch and sit there until the water was up to his knees.', { wet: 1, pad: 39 }],
    ['Siren', 1168, 86, 32, '', 'We get most of our planks from the boats that go over to tell her how well she sings.', { flat: 1, z: 232 }],
    ['Desert island', 1300, 70, 56, '', 'I walked all the way round that while the kettle was boiling.', { wet: 1 }],
    ['Castaway', 1036, 16, 27, '', 'I rowed out to fetch him and he wanted to know if there was room for the coconut too.'],
    ['Trawler', 1382, 74, 54, 'bob', 'Listen to those gulls! There\'ll be fish for dinner in every house on the quay.', { wet: 1 }],
    ['Whirlpool', 1236, 62, 50, 'flat', 'The oar going round in there used to be mine.', { z: 238 }],
    ['Dead calm', 1196, 46, 38, '', 'They were lying there when I went in to eat. You can hear them arguing about who was supposed to bring the oars.', { wet: 1 }],
    ['Submarine', 1252, 42, 40, 'bob', 'I knocked on the lid once and they asked me down for coffee, but there was only room for my legs.', { wet: 1, pad: 40, off: 'They went down once and bumped into everything. They\'re staying up here until they can see where they\'re going.' }],
    ['Humpback', 1340, 46, 40, 'bob', 'You\'ll know when it\'s breathed out if the wind\'s coming this way.', { wet: 1, pad: 13 }],
    ['Sea serpent', 1414, 50, 46, 'bob', 'The vicar was standing a bit higher up than me and he says there is another hump behind those.', { wet: 1, pad: 13 }],
    ['Dolphin', 1222, 19, 34, 'bob', 'It goes along with the boats as far as the last rock and then comes back for the next one out.', { wet: 1 }],
    ['Motorboat', 1300, 20, 40, 'swim', 'He only does that when there are people on the beach.', { wet: 1, pad: 30, d: 40, t: 14 }],
    ['Ice floe', 1400, 16, 56, '', 'Stand in the middle and you\'ll be fine as long as you don\'t mind where you get off.', { wet: 1, pad: 34 }],
    ['Polar explorer', 1390, 24, 28, '', 'He\'s walking north as fast as he can, and the ice under him is on its way south.', { z: 285 }]
  ],
  DOWN: {
    first: 'You\'re under your own floor. What people drop ends up here, and it talks. Tap what you think this one was with and send it down on the rope. If you\'re right, it holds on.',
    beam: 'Who had the other end?',
    quiet: 'It\'s quiet down here now, even the crabs. You\'ll need more things on the shelf before there\'s any use in looking.',
    none: [
      'It comes up with a crab holding on to it. That isn\'t what you were looking for.',
      'The current took it round the corner and brought it back again.',
      'A cod went for it on the way down and missed.',
      'There was a tug, and then a tug the other way, until the crabs had finished with it.',
      'The rope hums when the tide leans on it.',
      'It comes up again with a small shell tied to it.',
      'You could hear it in the rope, very faintly. No, thank you.',
      'It hung there for a while with the fish swimming round it.',
      'You thought it was a hand waving down there, but it was only weed.',
      'The rope comes up and some bubbles after it, one at a time, as if they were being counted.',
      'It was given a pat, and the rope was given a pat, and that was all.',
      'It landed on one of them, who\'s sent it back up.'
    ],
    again: ['It\'s still dripping from last time.', 'They\'ve seen that one down there already.'],
    up: ['There\'s somebody on the other end.', 'The rope goes tight because there\'s something down there holding on to it with both hands.']
  },
  LOST: {
    'The innocent shark': ['He knocks on the wood and tells them I had his leg. I was miles away when that striped thing folded up on him.', ['Deckchair', 'Wooden leg']],
    'The best chip': ['I was the last one in the paper, with salt and vinegar. Something white came down screaming when he turned to look at the view.', ['Seagull', 'Fish and chips']],
    'Day twelve': ['They wrote it all down. Day eleven, water, no wind. Day thirteen, water, no wind. What happened on me they agreed to leave out.', ['Logbook', 'Dead calm', 'Long voyage', 'Captain']],
    'The plug': ['The water\'s been going round and round since they pulled me out of the bottom of the sea to see what would happen.', ['Whirlpool', 'Seabed', 'Waterspout']],
    'The actual length': ['When he tells it he holds his arms out wide. I\'d fit between his thumb and his finger.', ['Fishing rod', 'Fisherman', 'Fish story', 'One that got away']],
    'The last long summer': ['It had towers and a moat. Then they were called in to supper, and when they came out again they weren\'t as small.', ['Sandcastle', 'Holiday', 'Beach']],
    'The line': ['We\'re crossing it now, said the captain, and with the sun right overhead they all ran to the rail to look for me.', ['Equator', 'Sunshine']],
    'The crew': ['Come up on deck, he shouted, here\'s one as high as the mast! The soup\'s still on the table where we left it.', ['Rogue wave', 'Wave', 'Ghost ship', 'Iceberg', 'Tall ship']],
    'The eighth sea': ['He drew all eight of us with the depths in. They say there are seven because he put his cup down on me.', ['Ocean', 'Sea chart', 'Captain']],
    'A heart': ['We beat. They gave us out at the start, one each, but the one with eight arms took more. One drifted past and got none at all.', ['Octopus', 'Jellyfish']],
    'The pillowcase': ['The sheet and I were a set, for the same bed, until she was hung up in a mast to see the world without me.', ['Sail', 'Eiderdown', 'Sailing boat', 'Tall ship', 'Mast']],
    'Good advice': ['He was bright red when he woke up. Put something on, they\'d told him, meaning me, but he\'d said it was cloudy.', ['Sunburn', 'Warm rock', 'Sunshine', 'Beach', 'Beach towel']],
    'The other 29 999': ['There was a box of us, all yellow, that went down in a storm. One got out and squeaked all the way up.', ['Rubber duck', 'Current']],
    'Verse twenty-three': ['There are forty of us and I\'m the one about the lobster. They only hum me when the vicar\'s on the quay.', ['Lobster', 'Shanty', 'Concertina']],
    'The fortieth herring': [
      'She guts forty of us a minute. The minute she looked up at the sea she was one short.',
      ['Herring', 'Shoal', 'Cod', 'Fishwife'],
      'borghild',
      'I wrote down forty and I knew it wasn\'t. Come here, you, it won\'t take a second.',
      'My great-grandmother left a barrel of herring on the white rock overnight. In the morning it was salted, laid in rows by size.', 'I\'d like my fortieth herring back in the bucket, please. I\'m one short.'
    ],
    'The last match': [
      'I\'m the only one left. He struck one of us every evening, up at the top of the stairs, so that the ships could see.',
      ['Light on the rock', 'Lighthouse keeper', 'Storm lantern', 'Beach fire', 'Lamp oil'],
      'aslak',
      'So there was one left. I won\'t be striking it.',
      'One June my grandfather wrote: calm on the whole coast, wind on one rock. The next night it had a lamp, and it wasn\'t his.', 'By my count there\'s a match left over from the lighthouse, and it isn\'t in the box or in my coat.'
    ],
    'The X': [
      'The map\'s quite right about me. The trouble is that he drew me in the sand with a stick and then sailed off.',
      ['Bucket and spade', 'Treasure map', 'Buccaneer', 'Sea chest'],
      'petra',
      'You had it! I\'ve dug up all of the beach, and Konrad twice.',
      'There\'s a kid in the white shop, all white, who stands indoors with an umbrella up when we swim. I think the mum\'s really strict.', 'Have you got my X? I\'ve got the whole map, but it isn\'t on the beach any more.'
    ],
    'His dignity': [
      'He ran into the water laughing, and the first wave took what he had on, and me with it. He came out behind a straw hat.',
      ['Swimming trunks', 'Skinny-dipper', 'Wave'],
      'konrad',
      'Oh, thank you. I\'ve got by on a friendly nod for so long now that I may keep it up.',
      'The staff out there have a little white statue in the window. It always faces the boat, whichever side I row past on.', 'I lost something when I was swimming. Well, the trunks, but I was thinking more of my dignity, if one of your staff has seen it.'
    ],
    'What she said': [
      'She said me from the quay, louder every time, and he stood there nodding behind the glass with brass all round.',
      ['Diver', 'Diving helmet'],
      'sigge',
      'Dinner? That\'s what she said? Oh dear, that was in March.',
      'We hang our washing on a rope I found by the white shop. It has small handprints in salt, each one smaller than the last.', 'What was it my wife said to me from the quay? I had the helmet on, so I nodded.'
    ],
    'The key to room six': [
      'He took me down to the beach and put me on one corner of it, so that it wouldn\'t blow away while he swam.',
      ['Beach towel', 'Passenger'],
      'dagny',
      'So he did have it. I had that man turn out his pockets in front of the whole breakfast room, and I\'d do it again.',
      'It\'s in the old guest book, June, room six. Under name it says Nobody. One nail, bed not slept in, ink on the ceiling.', 'I know who had the key to room six and I\'ve said so at breakfast. It still hasn\'t come back.'
    ],
    'A pinch of nutmeg': [
      'He tastes it and looks at the ceiling. The fish is right and so are the carrots, and he can\'t think what he\'s left out. It\'s me.',
      ['Fish soup', "Ship's cook"],
      'isak',
      'It\'s nutmeg! My mother told me the secret was love, so that\'s what I\'ve been putting in.',
      'We lay alongside the white shop in a fog once, and I\'m a cook, so I licked the wall. Salt, all the way in, the finest I\'ve had.', 'Sit down a moment and help me. What\'s the pinch of something that\'s missing in my fish soup?'
    ],
    'A reason to stay in': [
      'I was standing right in her doorway when she went round me for a swim, with ice on the steps and rain coming from the side.',
      ['Sideways rain', 'Icicle', 'Blizzard', 'Swimmer'],
      'edel',
      'My sister\'s never seen a seal. She had one of these for every day of the week.',
      'They must be keen swimmers on the white rock. For sixty years there\'s been a dry towel on the rail every morning, folded.', 'They\'ve all got a reason to stay in except me. If one\'s been handed in I\'ll have a look at it.'
    ],
    'His bearings': [
      'He had me until the mist came in. Then he turned left, and the next thing he saw was elephants.',
      ['Sea mist', 'Compass'],
      'bull',
      'So it was right at the lighthouse and then the smokehouse! I went left, you see, which is how you get to the elephants.',
      'My grandfather was becalmed with a man in a hood who\'d promised to be five minutes. When he sighed, the sails filled.', 'My bearings have gone missing. The last time I used them was off the lighthouse, if they\'ve been handed in.'
    ],
    'A good omen': [
      'They were all staring at something dreadful over to starboard when I came in on the widest wings there are.',
      ['Albatross', 'Bad omen'],
      'tordis',
      'A good one? I\'ve only read about them. What does one do, just stand here?',
      'Two short, one long. It means he\'ll be back any minute, my grandmother said, but it\'s every night, so I\'ve put it down as a limp.', 'I only ever see the bad omens. There\'s said to be a good one too. Would you know which side it comes in from?'
    ],
    'The name of a whale': [
      'He knows them all by name. Then a huge one came up beside the boat and breathed out, and I was gone.',
      ['Humpback', 'Whale song'],
      'ulrik',
      'Ingeborg! Of course it is. She was so nice about it when I\'d said Excuse Me to her for a whole summer.',
      'There\'s one on the white rock that sweeps, goes in when it rains and bows if I wave. I\'ve put it down as bird, large, very polite.', 'You don\'t know what she\'s called, do you, the big whale? I\'ve met her so often that I can\'t very well ask again.'
    ],
    'The H in Mother': [
      'The anchor was good, and so was the heart. Then came the writing, and he went straight from the T to the E.',
      ['Anchor', 'Tattoo', 'Sailor'],
      'baltasar',
      'So there\'s one in the middle! I\'ve got sixteen sailors to row out to now, and their mothers.',
      'My great-grandfather painted a sign for a man in a hood. "& Sundry", he wanted. And in front of that? Leave a space, he said.', 'Do you have an H? They say there\'s supposed to be one in Mother, and I\'ve done sixteen of them.'
    ],
    Thursday: [
      'She ran as far as the planks went. I\'ll be back on, he shouted, and then the ship\'s horn went off right on top of me.',
      ['Jetty', 'Foghorn', 'Farewell', 'Sweetheart'],
      'maren',
      'Thursday. He did say Thursday. And here I\'ve been, every single evening, telling people there was no hurry.',
      'The light from the rock comes round at night and stops on me, and then it goes on a bit slower, as I do with ships.', 'I\'m only curious, but which day was it? The horn blew when he told me.'
    ],
    'Lesson two': [
      'He came to the first one, in the water, and held on to the edge all through it. I\'m the next one, where you let go.',
      ['Swimmer', 'Lifebuoy', 'Swimming trunks'],
      'odd',
      'You let go? That\'s what comes next? Then I was right to go home.',
      'When our firm fitted out the white shop, the man in the hood had to have chairs explained to him.', 'I\'ve had lesson one and I held on to the edge. There\'s supposed to be a lesson two. Is it here, and how deep is it?'
    ],
    'A postscript': ['I go at the end, under the name. He only thought of me when he couldn\'t see land any more, so I\'m just the one line.', ['Postcard', 'Message in a bottle', 'A reply']],
    'The sixth minute': ['He said five and I was the next one. A head came up out in the water and somebody ran to the door. It had whiskers.', ['Seal', 'Otter', 'Walrus']],
    'The other end': ['A small one picked up an end of the string and walked off with it. I\'m the other end. He looked at his hands and sighed.', ['Twine', 'Knot']],
    'A tear': ['It was the first evening, and the sky was red. When the boat still hadn\'t come I was blinked away.', ['Sunset', 'Longing']]
  },
  DEEP: ['A postscript', 'The sixth minute', 'The other end', 'A tear'],
  LINES: {
    Tide: [[S => S.got['The sixth minute'], 'Goes out twice a day and always comes back, so it can be done.']],
    Seal: [[S => S.got['The sixth minute'], 'Grey, fat, with whiskers. Was once taken for a man coming ashore, and comes past every evening now.']],
    Breeze: [[S => (S.sib.sea || 0) >= 5, 'When the door closes behind you, it\'s Nobody. He says he\'s sorry.']],
    'Light on the rock': [[S => (S.sib.sea || 0) >= 5, 'Two short, one long, every night from dusk. It means good night.'], [S => (S.sib.sea || 0) >= 1, 'Two short, one long, every night from dusk, and it gets an answer now.']],
    'Sea salt': [[S => (S.sib.sea || 0) >= 5, 'What stays behind on the rock when the sea has gone out. Writes a very neat hand.']],
    Ocean: [[S => S.got['The eighth sea'], 'By the block, from any of the eight. The last one is missing from the old lists.']],
    Twine: [[S => S.got['The other end'], 'When a parcel has to be tied up, somebody always goes to fetch some. The other end is found.']],
    Sunset: [[S => S.got['A tear'], 'Every evening, weather allowing. Out on the rock there\'s one who looks at the floor until it\'s over.']],
    'Diving helmet': [[S => S.low.open, 'Comes off with an eighth of a turn. So does the hatch in the floor.']],
    Deckchair: [[S => S.got['The innocent shark'], 'Has bitten more people than the shark, which never bit anyone.']],
    Jellyfish: [[S => S.got['A heart'], 'Clear blue, with long threads and no brain. Was offered a heart and stung it.']],
    Whirlpool: [[S => S.got['The plug'], 'Goes round a little more slowly since the plug was found.']],
    Equator: [[S => S.got['The line'], 'Now marked with a line. Lift your feet when you cross it.']],
    'Ghost ship': [[S => S.got['The crew'], 'The crew is back at the table. The soup had gone cold and was heated up again.'], [S => S.seen.tables, 'The kettle was still warm because he\'d only just gone out with the oil.']],
    'Rubber duck': [[S => S.got['The other 29 999'], 'Yellow, seaworthy. Has had to tell all the others about it from the beginning.']],
    'Fish story': [[S => S.got['The actual length'], 'Measured at four inches with the tail. It\'s a little longer again by now.']],
    'Wooden leg': [[S => S.got['The innocent shark'], 'He leaves the shark out of it these days, so it\'s over much sooner.']],
    Logbook: [[S => S.got['Day twelve'], 'Day twelve is back in its place, but the pages on either side have been glued together.']],
    Shanty: [[S => S.got['Verse twenty-three'], 'All forty verses, now that the one about the lobster is back. Ask the vicar for the tune.']],
    Sail: [[S => S.got['The pillowcase'], 'Used to be a bedsheet, and goes home to the others for Christmas.']],
    Sunburn: [[S => S.got['Good advice'], 'Red, on one side only. The number on the bottle turned out not to be the price.']],
    Herring: [[S => S.back['The fortieth herring'], 'Silver, fat, forty to the barrel. The missing one has been put back.']],
    'Lighthouse keeper': [[S => S.back['The last match'], 'Has five lamps on this coast to see to. He knows that there\'s one match left over and he hasn\'t said a word about it.']],
    'Treasure map': [[S => S.back['The X'], 'The X is back in the right place, so there\'s a queue for it.']],
    'Swimming trunks': [[S => S.back['His dignity'], 'Orange, with anchors, bought for the two weeks. Worn with his chin up these days.']],
    'Beach towel': [[S => S.back['The key to room six'], 'Striped, and hung up to dry in room six, now that you can get in there again.']],
    'Fish soup': [[S => S.back['A pinch of nutmeg'], 'There\'s an eye in it, and a pinch of nutmeg.']],
    Compass: [[S => S.back['His bearings'], 'Points north. Skipper Bull has a look at it now before he answers.']],
    Albatross: [[S => S.back['A good omen'], 'Went over again today, and for once they took it for a good sign.']],
    Humpback: [[S => S.back['The name of a whale'], 'Answers to Ingeborg, and to Excuse Me.']],
    Tattoo: [[S => S.back['The H in Mother'], 'Anchor and heart. Mother goes underneath in blue if you ask for it, and it comes with the H now.']],
    Farewell: [[S => S.seen.word, 'You wave until you can\'t see them any longer. A few of them came back for their bags.'], [S => S.back['Thursday'], 'You wave until you can\'t see them any longer, and then you ask what day it is.']],
    Swimmer: [[S => S.back['Lesson two'], 'Red cap. Comes with a man in an orange life jacket who\'s still holding on to the edge.']],
    'Lamp oil': [[S => S.seen.tables, 'One can, seven lamps, one night. He says you can come along again if you like.']],
    'Word from land': [[S => S.seen.word, 'Has come, and is no longer asked about.'], [S => S.seen.tables, 'Burns for one night, and then it has to be filled again.']],
    'Return ticket': [[S => S.seen.word, 'Valid on Sunday, which is today.']],
    Ferry: [[S => S.seen.word, 'Left at ten past two, as it says on the board.']],
    Pilot: [[S => S.seen.word, 'Knows the way in, and has shown it to four thousand and eleven people.']],
    'Weather forecast': [[S => S.paper && S.paper.shore, 'Saturday: fine, light breeze, good visibility. Has been read out every hour since.']]
  },

  // Getting here
  TOW: {
    from: 'city',
    need: 90,
    cost: 900,
    wants: ['Telephone', 'Engine'],
    say: 'It\'s out, and then it\'s a good deal further out. He\'s packed sandwiches.',
    not: 'He wants something on board that pulls, and he wants to ring home before he goes.',
    // what he says from hint things on, about what is missing (pageway in engine.js). For each page in the manual: you have not got the thing it is about, something is missing for it, you could do it now
    hint: 70,
    way: {
      Socket: ['He won\'t go out there from a place he couldn\'t find again in the dark, so there\'ll have to be a light on here first. He\'s heard a rumour about a thing that sits in the wall by the floor.',
        'He can\'t leave before there\'s a light on here, and page twelve in your manual wants something that isn\'t on your shelf yet. He\'s heard a rumour about that.',
        'You\'ve got everything that page twelve in your manual asks for, he says, and he\'s put his sandwiches back in the cupboard until you\'ve had a go at it.'],
      Phone: ['He won\'t go that far without ringing home first. There\'s a page about how you do it in your manual, but you haven\'t got the thing it\'s about, and he\'s heard a rumour.',
        'He wants to ring home before he casts off. Page forty in your manual is waiting for something that isn\'t on your shelf yet, and he\'s heard a rumour about it.',
        'He\'s written the number down for when you\'ve finished page forty in your manual, because he thinks you\'ve got all of it lying here.'],
      Car: ['The engine you\'ve got is too heavy for a trip that long. There\'s a smaller one at the back of your manual, under a drawing of a room on four wheels, and he\'s heard a rumour about where you\'d get one of those.',
        'He wants the small engine from page two hundred and four in your manual, and there\'s still something missing for it. He\'s heard a rumour that it\'s what\'s left at the bottom of a tank.',
        'It\'s only page two hundred and four in your manual he\'s waiting for now, he says, and you could do it tonight with what\'s on your shelf.']
    },
    // what he says to whoever has gone home in the meantime
    afar: 'He\'s measured the rope again and it reaches a good bit further out than this now. It\'s from the quay in the city that he wants to try it, so you\'d have to go there first.'
  },
  LEAVE: [null, { not: WET }, ['Street', 'Dark alley', 'Motorway', 'Corner', 'Square', 'Roundabout'], null, ['Tide table', 'Calculating machine']]
});
// what the sea changes in the lines of other places
for (const [x, l] of [['Broken door', [S => S.seen.cable, 'This is the half with the handle. It says minutes on the other half.']], ['Flat black stone', [S => S.seen.tables, 'It\'s a phone. There was one lying beside every plate.']], ['Radio', [S => along(S, 'Wireless'), 'It hisses. Every three hours a voice in it says nine degrees.']]]) (LINES[x] = LINES[x] || []).unshift(l);
