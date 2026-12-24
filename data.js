// All content lives here. One item per line:
// name | family | colour | second colour | what it is good for | recipes | line | what the icon shows
// Order is the icon order, 32 lines to a sheet. Only ever add at the end: saves and icons depend on it.
const RAW = `
Earth|earth|#8a5a34|#5f3a1f|build||You start with a handful of it.|a round clod of brown soil with one small stone in it
Water|water|#3f9fe0|#1f6fb5|drink,clean|Fire+Ice,Fire+Snow,Sun+Ice,Sun+Snow,Fire+Snowman,Sun+Snowman|Wet on every side.|a single fat drop of blue water
Fire|fire|#f4772a|#ffc93c|warm,light,scary,hot||Do not put it in your pocket.|a single orange and yellow flame
Air|air|#cfe6f2|#8fb9d1|heal||You have been using it for free.|a pale blue curl of breeze
Mud|earth|#6f4a2c|#4a2e18|build|Earth+Water,Water+Dust,Rain+Earth,Rain+Dust,Water+Clay|Earth that gave up.|a shiny brown splat of wet mud
Steam|air|#dfeaf0|#a9c0cc|warm,clean|Water+Fire,Fire+Rain|Water with somewhere to be.|a white puff rising in three wisps
Dust|earth|#c9ad84|#9c7f58|trouble|Earth+Air,Sand+Wind,Stone+Wind,Earth+Wind|It was under the bed the whole time.|a small loose heap of beige dust with specks floating off
Smoke|air|#8d949c|#5d646c|scary|Fire+Air|Where there is this, there is a meeting about it.|a dark grey rolling column of smoke
Lava|fire|#e8431f|#ffb02e|warm,light,scary,hot|Earth+Fire,Stone+Fire|It was here first. It would like the place back.|a glowing orange puddle with cracked black crust
Stone|earth|#8f979e|#636b73|build|Earth+Earth,Lava+Water,Lava+Air,Lava+Wind|Patient. Good listener.|a single smooth grey boulder
Clay|earth|#c07a52|#8f5232|build|Mud+Earth,Mud+Dust,Mud+Stone|It remembers every hand that has held it.|a lump of orange-brown clay with a thumbprint
Brick|craft|#c4472f|#8c2c1c|build|Clay+Fire,Mud+Fire,Mud+Sun,Clay+Sun|Nobody has ever stopped at one.|one red brick at an angle
Person|folk|#e9b48f|#3b6fb0|pet|Clay+Air,Clay+Wind,Clay+Lightning|You breathed on some clay. This is your fault.|a small standing man in a blue jumper, arms at his sides
Cloud|air|#f1f6fa|#b9cfdd|sleep|Water+Air,Air+Steam,Steam+Wind,Steam+Steam|Looks like a sheep. Remember that.|one plump white cloud
Rain|water|#5d9fd0|#dfeaf0|drink,clean|Cloud+Water,Cloud+Cloud,Cloud+Steam|It knew you had washed the windows.|a small grey cloud dropping five blue drops
Lightning|fire|#ffd23c|#f29a1f|loud,light,scary,hot|Fire+Cloud,Cloud+Storm,Fire+Storm,Lava+Cloud|The sky pointing at someone.|a single fat yellow lightning bolt
Sand|earth|#ecca84|#c79d52|build|Stone+Air,Stone+Water,Stone+Sea,Earth+Sun|Gets everywhere. Has always been everywhere.|a neat cone of yellow sand
Glass|craft|#bfe6ea|#6db7c2|pretty,build,sharp|Sand+Fire,Sand+Lava,Sand+Lightning,Sand+Sun|Sand that saw the light.|a clear pale blue pane of glass with one corner chipped
Sea|water|#1f78c1|#7cc8ee|travel,scary,clean|Water+Water,Rain+Rain,Water+Rain,Water+Salt|Mostly unread.|a curling blue wave with a white crest
Salt|food|#f6f8fa|#b8c4cf|eat|Fire+Sea,Lava+Sea,Sea+Sun|What the sea was hiding.|a small open bowl heaped with white salt
Wall|craft|#b9543c|#e2d6c6|build,shelter|Brick+Brick,Stone+Brick,Clay+Brick,Wood+Wood|Holds up opinions about the neighbours.|a short section of red brick wall
House|craft|#d8463a|#f6f1e6|shelter,warm|Person+Wall,Wall+Wall,Brick+Person,Person+Wood,Wall+Wood,Brick+Wood,Wall+Window|It has a draught, and everybody has a theory about the draught.|a small red wooden house with a white door and one chimney
Wind|air|#a9d5e6|#5e9fb8|loud,travel|Air+Air|It has read everybody's letters and dropped them in a hedge.|three bold blue swirling gusts
Mountain|earth|#7d8896|#f4f7fa|scary,travel|Stone+Stone,Stone+Earth,Stone+Lava|Refuses to come to you.|one sharp grey mountain with a snow cap
Ice|water|#bfe4f5|#7fbcdc|drink|Water+Wind,Sea+Wind,Water+Snow|Water holding its breath.|a clear blue block of ice
Snow|water|#ffffff|#a8cfe6|pretty|Cloud+Ice,Rain+Ice,Cloud+Mountain,Rain+Mountain|Quiet. Then you have to shovel it.|one large white six-armed snowflake
Island|earth|#e8c776|#3f9f5a|travel|Sea+Earth,Sea+Sand,Sea+Mountain|Has never replied to a letter.|a tiny round island with one palm tree and a ring of water
Bottle|craft|#4f9d74|#2f6d4d|drink|Air+Glass,Glass+Wind,Water+Glass|It has held everything once. Smell it first.|an empty green glass bottle with a cork
Ash|earth|#a7a9ab|#6f7275|write|Fire+Dust,Lava+Person,Fire+Paper,Fire+Wood,Fire+Tree,Fire+Forest|Whatever it was, it is this now.|a soft grey pile of ash with one glowing ember
Sun|sky|#ffc928|#f28c1a|light,warm,hot|Fire+Fire,Fire+Lava,Lava+Lava|If you just keep adding fire.|a round golden sun with short triangular rays
Rainbow|sky|#e8453c|#3f8fe0|pretty,magic|Rain+Sun,Water+Sun,Glass+Sun,Cloud+Sun|No pot. We looked.|a small thick rainbow arch ending in two little clouds
Pot|craft|#b8653f|#7c3f24|drink|Clay+Person,Clay+Clay,Clay+Lava|Person seeks round object.|a round brown clay cooking pot with two handles
Seed|plant|#b98a4a|#5fae4a|eat||The captain says it is asleep.|one brown seed with a tiny green sprout
Grass|plant|#62b34a|#3a7f2e|sleep|Earth+Seed,Mud+Seed,Dust+Seed,Water+Seed|Lies about being taller next door.|a tuft of bright green grass
Tree|plant|#3f9a48|#8a5a34|shelter,build|Rain+Seed,Grass+Seed,Forest+Seed,Seed+Time|Took forty years. You blinked.|one round leafy green tree with a brown trunk
Flower|plant|#e8507a|#ffd23c|pretty|Sun+Seed,Sun+Grass,Rainbow+Seed,Rainbow+Grass,Rain+Grass|An apology on a stick.|one red flower with a yellow centre and two leaves
Wheat|plant|#e9b93f|#b88320|eat|Person+Seed,Farmer+Seed,Farmer+Grass,Sun+Farm|Stand still in it and it starts to whisper. It is mostly about rain.|three golden ears of wheat tied together
Flour|food|#f7efe0|#cdb896|eat|Stone+Wheat,Wind+Wheat,Pot+Wheat,Hammer+Wheat|Briefly mistaken for snow.|an open cloth sack of white flour
Dough|food|#f0d9ab|#cfae74|eat|Water+Flour,Rain+Flour,Flour+Milk,Flour+Egg,Water+Wheat|It moves when you leave the room.|a soft round ball of dough with a finger dent
Bread|food|#d98f3e|#9a5a1f|eat|Fire+Dough,Sun+Dough,Lava+Dough,Oven+Dough|The village forgives you for the lava.|a crusty golden loaf with three slashes
Wood|plant|#a9703f|#74461f|build,warm|Tree+Lightning,Tree+Person,Tree+Wind,Tree+Knife,Forest+Person|The tree has questions.|two cut logs with visible rings
Boat|craft|#d8463a|#f6f1e6|travel,shelter|Sea+Wood,Water+Wood,Sea+Tree,Wood+Bath|A house that trusts the sea.|a small red rowing boat with two oars
Paper|craft|#fbf7ec|#cfc4a6|write|Water+Grass,Wood+Knife,Wood+Rain,Tree+Ink+x|Flat tree.|a single sheet of cream paper with one curled corner
Apple|food|#d8342b|#4f9a3a|eat,heal,sweet|Sun+Tree,Tree+Flower,Farmer+Tree,Garden+Tree,Tree+Snake|Has been in some trouble before.|one shiny red apple with a leaf
Cider|food|#e6a02e|#8a4f1a|drink,sleep,booze|Bottle+Apple,Apple+Apple,Apple+Time|The apple took revenge.|a wooden mug of golden cider with foam
Tea|food|#b9702e|#f6f1e6|drink,warm,heal,sleep|Flower+Pot,Grass+Pot,Flower+Steam,Grass+Steam,Flower+Water|Solves nothing. Everyone feels better.|a white cup of brown tea with steam
Cactus|plant|#3f9a5a|#256b3c|sharp|Sand+Seed,Sand+Tree,Sand+Flower,Desert+Seed,Desert+Flower|It has been waiting for a drink since you opened.|a round-armed green cactus in sand
Forest|plant|#2f7f42|#1f5a30|scary,shelter|Tree+Tree,Seed+Tree,Grass+Tree|Too many trees to argue with.|a tight group of three dark green fir trees
Egg|beast|#f6ead6|#cfb892|eat|Chicken+Chicken,Bird+Nest,Chicken+Nest|Something is in there, making plans.|one large speckled cream egg
Bird|beast|#3f8fe0|#ffb02e|pet,loud,music|Air+Egg,Wind+Egg,Tree+Egg,Forest+Egg,Nest+Egg|Sings at four in the morning. You are always up anyway.|a small round blue bird with an orange beak
Fish|beast|#f28c3a|#c4532a|eat,pet|Water+Egg,Sea+Egg|Unimpressed.|one orange fish seen from the side
Snake|beast|#6fae3a|#d8c23a|scary,pet|Grass+Egg,Sand+Egg,Desert+Egg,Egg+Rope|All tail.|a coiled green snake with yellow stripes
Chicken|beast|#f8f3ea|#d8342b|eat,loud,pet|Farm+Egg,House+Egg,Farm+Bird,House+Bird,Wheat+Bird|This settles the question. Egg first.|a plump white hen with a red comb
Sheep|beast|#f4f1ea|#3a3f48|pet,sleep,warm|Cloud+Grass,Cloud+Farm,Farm+Wool,Goat+Wool|A cloud with legs. We told you.|a round fluffy white sheep with a black face
Wool|craft|#f1e7d6|#c9b48f|warm|Person+Sheep,Sheep+Knife,House+Sheep,Farmer+Sheep,Grass+Sheep|The sheep is cold and will remember.|a ball of cream wool yarn with a loose end
Wolf|beast|#79838f|#4c545e|scary,loud|Forest+Sheep,Forest+Dog,Forest+Night,Dog+Moon,Person+Moon|Asks after your sheep.|a grey wolf sitting, head slightly down
Dog|beast|#c98a4a|#7c4f24|pet,loud|Person+Wolf,House+Wolf,Bread+Wolf,Family+Wolf|A wolf who heard about sofas.|a happy brown dog sitting with its tongue out
Cat|beast|#e89a3f|#a85f1f|pet,sleep,sharp|House+Fish,House+Milk,Fish+Milk|It has decided this is its shop.|an orange cat sitting upright, looking bored
Milk|food|#ffffff|#a9c7e0|drink,sleep,heal|Pot+Sheep,Bottle+Sheep,Pot+Goat,Pot+Cow,Person+Cow,Bottle+Cow|From the sheep. Do not think about it.|a glass bottle full of white milk
Cheese|food|#f7c83c|#d1951f|eat|Salt+Milk,Sun+Milk,Mountain+Milk|Milk that waited for the right moment.|a yellow wedge of cheese with holes
Bee|beast|#ffc928|#2b2b33|sharp,loud,scary|Air+Flower,Flower+Bird,Flower+Beehive,Garden+Beehive|Armed gardener.|a fat striped bee with small wings
Honey|food|#f0a41f|#b8700f|eat,heal,sweet|Flower+Bee,Pot+Bee,Bottle+Bee,Person+Beehive,Pot+Beehive|Stolen, technically.|a clay jar of golden honey with a drip running down
Blanket|craft|#3f6fb0|#f1e7d6|warm,sleep|Wool+Wool,Wool+House,Wool+Person,Wool+Sheep|A sheep you can fold.|a folded blue blanket with cream stripes
Candle|craft|#f6ead6|#f4a02a|light,warm,pretty|Rope+Beehive,Fire+Beehive,Wool+Beehive|Bees, on fire, in a good way.|a lit cream candle in a small brass holder
Ore|metal|#6b6f78|#d99a3f|build||Heavy. The captain is glad to see it go.|a rough dark rock with orange metal veins
Iron|metal|#8b98a5|#5c6773|build|Ore+Fire,Ore+Lava,Ore+Oven,Ore+Volcano,Ore+Stone+x|It remembers being a hill.|a dull grey iron ingot
Knife|metal|#c3ced8|#74461f|sharp|Stone+Iron,Person+Iron,Fire+Iron|For cheese. Officially.|a small kitchen knife with a wooden handle
Sword|metal|#c9d4de|#c79d2e|sharp,scary|Iron+Knife,Knife+Knife,Hammer+Knife,Iron+Iron|It has a name. You will be told the name.|a short straight sword with a gold hilt
Bell|metal|#d9a02e|#96691a|loud,shiny,music|Iron+Cow,Iron+Goat,Iron+Sheep,Iron+Cat+x|Says one word. Means it.|a round golden hand bell
Hammer|metal|#7b8793|#a9703f|build,loud|Wood+Iron,Tree+Iron,Viking+Iron,Lightning+Iron|Everything starts to look like a nail.|a sturdy hammer with a wooden handle
Rust|metal|#b85a2a|#7c3414|trouble|Rain+Iron,Water+Iron,Sea+Iron|The rain finally won.|a corroded orange-brown bent iron gear
Gold|metal|#ffc928|#d1901a|shiny,pretty|Rainbow+Pot,Sun+Ore,Rainbow+Ore,Iron+Philosopher's stone|So there was a pot after all.|a stack of two gleaming gold bars
Ring|metal|#ffcf3f|#d8342b|shiny,pretty|Person+Gold,Family+Gold,Hammer+Gold,Diamond+Gold|One size fits nobody.|a gold ring with a red stone
Crown|metal|#ffc928|#c02942|shiny,pretty|Gold+Gold,Ring+Gold,Ring+Ring|Goes on easily. When it comes off, the head is often still in it.|a gold crown with red velvet inside
King|folk|#c02942|#ffc928|loud,shiny|Person+Crown,Village+Crown,Viking+Crown,Knight+Crown|Has already asked where his horse is.|a short stout king with a red cloak, crown and white beard
Knight|folk|#9aa7b4|#c02942|scary,sharp,shiny|Person+Sword,Iron+King,Sword+King,Person+Horse,Sword+Horse|Clanks at night.|a small knight in grey armour with a red plume
Soap|craft|#f3b7c6|#d97f98|clean|Ash+Milk,Water+Ash,Flower+Bath|Made of ash. Cleans. Do not ask.|a pink bar of soap with three bubbles
Book|craft|#2f6fb0|#f6f1e6|write,sleep|Paper+Paper,Person+Paper,Paper+Ink|Somebody has turned down the corner on page twelve, and stopped there.|a thick closed blue book with a ribbon
Ink|craft|#22264a|#4f5a9a|write|Bottle+Ash,Rain+Ash,Bottle+Kraken|The dark, but bottled.|a small square ink bottle with a feather pen
Firework|fire|#e8453c|#ffd23c|loud,pretty,light,trouble,hot|Fire+Rainbow,Lightning+Rainbow,Fire+Star,Fire+Party|The bottle had other plans.|a red paper rocket with a lit fuse and yellow stars
Moon|sky|#e8ecf2|#aab4c4|light,sleep,pretty||The captain will not say how.|a pale crescent moon with small craters
Star|sky|#ffe066|#f2a01f|light,pretty,shiny|Fire+Night,Sun+Night,Moon+Night,Fire+Moon|Very far away and still showing off.|one chunky five-pointed golden star
Night|sky|#28357a|#f0e6b0|sleep,scary|Air+Moon,Cloud+Moon,Earth+Moon,House+Moon,Sun+Moon|Free every day, and you paid for it.|a dark blue rounded patch of night sky with a moon and four stars
Dream|spirit|#b78fe0|#ffd0e6|sleep,magic|Person+Night,Sheep+Night,Blanket+Night,Book+Night|Your teeth were fine all along.|a lilac thought bubble with a tiny golden door in it
Clock|metal|#d9a02e|#f6f1e6|write,loud|Iron+Time,Wheel+Time,Gold+Time,Bell+Time|Now everyone is late.|a round brass alarm clock with two bells
Owl|beast|#9a6b3f|#ffd23c|pet,write|Bird+Night,Bird+Moon,Bird+Book,Egg+Night|Knows. Will not elaborate.|a brown owl with large yellow eyes
Ghost|spirit|#eef4fa|#a9bfd6|scary,magic,trouble||Came in a crate. The crate was empty.|a small white sheet ghost with two dark eyes
Wizard|folk|#5a4fb0|#ffd23c|magic|Person+Star,Book+Star,Book+Ghost,Person+Potion,Person+Crystal ball|Will fix it. Will also be the reason.|an old wizard in an indigo robe and pointed hat with a long beard
Witch|folk|#2f7f5a|#28243a|magic,scary,heal,trouble|Cat+Wizard,Cat+Potion,Cat+Night,Grandmother+Potion,Person+Gingerbread house|The cat did the interview.|a cheerful witch in a dark green dress and wide black hat
Dragon|beast|#3f9a5a|#f4772a|scary,warm,loud,travel,magic,trouble,hot|Fire+Snake,Lava+Snake,Snake+Gold,Volcano+Egg|There were three warnings. You mixed two of them.|a small round-bellied green dragon breathing a little flame
Golem|folk|#b07a55|#7fd6c4|magic,build,scary,pet|Clay+Ghost,Stone+Ghost,Brick+Ghost,Iron+Ghost|Very literal. Be careful what you ask.|a blocky clay golem with glowing teal eyes
Potion|spirit|#3fb58a|#c6f2de|heal,magic,drink,sleep,booze|Witch+Pot,Bottle+Ghost,Witch+Bottle,Wizard+Bottle,Wizard+Pot|Side effects include all of them.|a round flask of bubbling teal liquid with a cork
Haunted house|spirit|#54507a|#ffd23c|scary,shelter,magic|House+Ghost,House+Witch,Castle+Ghost,Ruin+Ghost|Cheap rent. Shared bathroom.|a crooked purple-grey house with glowing yellow windows
Phoenix|beast|#f4552a|#ffd23c|magic,warm,light,hot|Fire+Bird,Ash+Bird,Sun+Bird,Lava+Bird|Keeps cancelling its own funeral.|a red and gold bird with flaming wings spread
Quicksilver|metal|#d5dee8|#8f9fb2|magic,shiny|Gold+Moon,Iron+Potion,Gold+Potion|Metal that will not sit still.|a rounded wobbling blob of liquid silver with two small droplets
Philosopher's stone|spirit|#e0243f|#ffd23c|magic,shiny,heal|Potion+Quicksilver,Phoenix+Quicksilver|It was mud the whole way down.|a faceted glowing red gem held in a small golden claw
Swamp|earth|#5c6b3a|#3d4a25|scary|Mud+Water,Mud+Rain,Mud+Mud,Mud+Sea|It has your other boot.|a murky green puddle with two bubbles and three reeds
Fog|air|#c3ccd4|#94a1ad|scary|Earth+Cloud,Cloud+Sea,Cloud+Swamp,Smoke+Cloud|A cloud that came down to look at you.|a low flat bank of pale grey fog in three layers
Geyser|water|#6fc3ea|#8f979e|warm,clean,loud|Steam+Stone,Steam+Earth,Steam+Mountain,Water+Volcano|Punctual. Rude.|a jet of blue water shooting out of a small grey rock mound
Volcano|earth|#6b5148|#f4552a|scary,warm,hot,loud|Mountain+Fire,Mountain+Lava,Island+Fire,Island+Lava|The last people to live beside it had a very nice view.|a dark brown cone volcano with orange lava running down
Obsidian|earth|#2c2f42|#6a6f96|sharp,pretty|Lava+Rain,Lava+Ice,Lava+Snow|Lava, startled.|a glossy black jagged shard of volcanic glass
Statue|craft|#c6ccd2|#959fa9|pretty,pet|Stone+Person,Stone+Knife,Stone+Hammer,Stone+King|Excellent listener. Will not blink first.|a grey stone bust of a man on a small plinth
Snowman|folk|#ffffff|#f28c3a|pet|Person+Snow,Snow+Snow,Family+Snow,Toddler+Snow|Has until March.|a snowman of two balls with a carrot nose and a red scarf
Family|folk|#e9b48f|#c9252d|loud,pet|Person+Person,Person+House,Person+Village|Two people had an idea.|a mother, a father and a small child holding hands
Village|craft|#d8463a|#7fbf8a|shelter|House+House,House+Family,Family+Family,Farm+Farm|Four houses and a grudge.|three small red and white houses huddled together
City|craft|#5f7ea8|#c3d3e6|loud,shelter,travel|Village+Village,House+Village,Brick+Village,Wall+Village|A village where nobody waves.|a tight cluster of four tall blue and grey city buildings
Window|craft|#bfe6ea|#a9703f|light,build|Glass+Wall,Glass+House,Glass+Brick,Glass+Wood|You clean one side. The dirt is on the other.|a white four-pane window with a small sill
Glasses|craft|#2b2f55|#bfe6ea|write|Glass+Glass,Glass+Book,Person+Glass,Glass+Paper|Suddenly there are leaves on the trees.|a pair of round black spectacles
Bath|craft|#f7f9fb|#5d9fd0|clean,warm,heal|Water+Pot,Rain+Pot,Water+Soap,Water+Person,House+Geyser|A lake you can own.|a white claw-foot bathtub full of bubbles
Oven|craft|#b9543c|#ffb02e|warm|Fire+Wall,Fire+House,Fire+Brick,Lava+Brick,Brick+Pot|The fire may live here as long as it keeps quiet and bakes.|a red brick dome oven with fire in the opening
Well|craft|#8f979e|#3f9fe0|drink,clean|Water+Wall,Water+Village,Water+Rope,Water+Coin|Drop a coin in. It will not give change.|a round stone well with a wooden roof and a bucket
Bridge|craft|#a7a9ab|#5d9fd0|travel,build|Wall+Sea,Brick+Sea,Rope+Wood,Island+Wall,Island+Island|Two shores, finally speaking.|a short grey stone arch bridge
Lighthouse|craft|#f7f9fb|#c9252d|light,shelter|Sea+House,House+Island,House+Sun,Sea+Candle,Fire+Harbour|Winks at boats. Has never met one.|a red and white striped lighthouse with a yellow beam
Desert|earth|#ecca84|#f28c1a|travel,warm|Sand+Sand,Dust+Sand,Dust+Sun|All beach. No sea. Someone got it backwards.|three rolling orange sand dunes under a tiny sun
Mirage|air|#a9d5e6|#ecca84|magic|Person+Desert,Water+Desert,Air+Desert,Steam+Desert,Sun+Desert|You were so sure.|a wavy see-through palm and pool floating over sand
Avalanche|water|#eef6fb|#7d8896|scary,loud|Mountain+Snow,Mountain+Ice,Snow+Bell,Snow+Drum,Snow+Trumpet|Somebody yodelled.|a roaring wave of snow and grey rocks tumbling down
Storm|air|#55637f|#ffd23c|loud,scary|Cloud+Wind,Lightning+Wind,Rain+Lightning,Rain+Wind,Cloud+Lightning|The weather had something to say.|a black storm cloud with a lightning bolt and slanted rain
Tornado|air|#79838f|#4c545e|travel,scary,loud|Storm+Wind,Storm+Storm,Storm+Air,Wind+Wind|Free removal service.|a grey spinning funnel tornado
Moss|plant|#6fae3a|#8f979e|sleep|Stone+Grass,Stone+Seed,Grass+Statue,Grass+Fog+x|Grass for people in no hurry.|a grey stone covered in soft green moss
Mushroom|plant|#d8342b|#f6ead6|eat,magic|Seed+Swamp,Tree+Swamp,Forest+Rain,Moss+Rain,Forest+Swamp|Ask someone older before eating.|a red toadstool with white dots
Potato|plant|#c79a5b|#8f6a38|eat|Seed+Farm,Earth+Farm,Earth+Farmer|Has seen things. Has eyes.|one lumpy brown potato
Chips|food|#ffc93c|#c9252d|eat|Potato+Fire,Potato+Oven,Potato+Knife,Potato+Lava,Potato+Salt|Everyone says they will only have one.|a red paper cone of golden chips
Soup|food|#e08a3a|#f6f1e6|eat,warm,heal,drink|Pot+Potato,Pot+Chicken,Pot+Mushroom,Pot+Fish,Water+Potato,Water+Mushroom|What is in it? Yes.|a white bowl of orange soup with a spoon
Rope|craft|#c9a36a|#8f6a38|build,travel|Grass+Grass,Wheat+Wheat,Grass+Wheat|It goes down easier than it comes up.|a neat coil of brown rope
Farm|craft|#c9252d|#e9b93f|eat,shelter|House+Grass,House+Wheat,Wheat+Village,House+Farmer,House+Cow|Somebody has to get up at five. It is always the same somebody.|a red barn with white doors and a small golden field
Farmer|folk|#e9b48f|#4f7fb0|eat,loud|Person+Farm,Family+Farm,Person+Wheat|Says it will rain. Is right.|a farmer in a straw hat and blue dungarees holding a pitchfork
Scarecrow|craft|#d9a84a|#7c4f24|scary|Wheat+Wood,Wheat+Blanket,Farm+Statue,Farmer+Bird|Outstanding in his field.|a scarecrow with a sack head and a brown hat on a wooden cross
Garden|plant|#62b34a|#e8507a|pretty|Flower+Flower,Flower+House,Flower+Village,Grass+Village|Weeding is just choosing favourites.|a small white picket fence with red and yellow flowers behind it
Frog|beast|#5fae4a|#2f7f42|pet,loud,magic|Egg+Swamp,Mud+Egg,Fish+Swamp,Prince+Witch|Waiting for somebody important.|a round green frog with big eyes
Duck|beast|#f7f9fb|#ffb02e|eat,pet,loud|Water+Bird,Sea+Bird,Bird+Bath,Water+Chicken|Calm on top. Frantic below.|a white duck with an orange beak
Penguin|beast|#2b2f55|#f7f9fb|pet|Bird+Ice,Bird+Snow,Egg+Ice,Egg+Snow,Duck+Snow|Overdressed. Late.|a chubby black and white penguin with orange feet
Bear|beast|#8a5a34|#5f3a1f|scary,warm|Forest+Honey,Mountain+Honey,Forest+Beehive,Wolf+Honey|Wants the honey back.|a big brown bear sitting upright
Goat|beast|#d9d2c4|#8f979e|eat,trouble,pet|Mountain+Sheep,Mountain+Grass,Mountain+Farm,Sheep+Trouble|Has eaten the receipt.|a cream goat with curved grey horns and a beard
Pig|beast|#f2a9a0|#d97f78|eat,pet,loud|Mud+Farm,Swamp+Farm,Mud+Farmer|Cleaner than its reputation. Look at it, though.|a round peach coloured pig with a curly tail
Cow|beast|#f7f9fb|#3a3f48|eat,loud,pet|Grass+Farm,Farm+Milk,Grass+Milk,Farmer+Milk|Four stomachs. No plans.|a white cow with black patches and a bell
Horse|beast|#9a6331|#4a2e18|travel,pet|Farm+Cart,Farm+Knight,Grass+Cart,Wheat+Cart|Afraid of a thin white bag that blows across the field. Nobody has ever caught it.|a brown horse standing with a dark mane
Whale|beast|#3b6fb0|#c3d3e6|scary,travel|Fish+Sea,Fish+Mountain+x,Fish+Island,Cow+Sea,Fish+Fish|A fish that stopped counting.|a blue whale with a spout of water
Shark|beast|#7d8f9f|#f7f9fb|scary,sharp|Sea+Wolf,Fish+Wolf,Fish+Trouble,Fish+Vampire|Only wants to know what you taste like.|a grey shark with a toothy grin
Crab|beast|#d8463a|#a42f25|sharp,eat,pet|Sand+Fish,Sea+Knight,Fish+Knight|Never once taken the direct route.|a red crab with raised claws
Snail|beast|#c98a4a|#e9d9a8|pet|Rain+Garden,Water+Garden,House+Snake|On its way.|a snail with a brown spiral shell
Hedgehog|beast|#8a6a4a|#e9d0a8|sharp,pet|Cactus+Pig,Cactus+Cat,Cactus+Dog|Loves you. From there.|a small round hedgehog with brown spines
Bat|beast|#54507a|#2b2f55|scary|Bird+Umbrella,Bird+Haunted house,Night+Haunted house,Bird+Vampire|A mouse that got the promotion.|a purple-grey bat with spread wings
Nest|craft|#a9703f|#bfe4f5|shelter|Grass+Bird,Tree+Bird,Wood+Bird,Grass+Duck,Bird+Bird|Better insulated than your house.|a twig nest with three pale blue eggs
Beehive|craft|#e9b93f|#b7791f|sweet|Bee+Bee,Wood+Bee,House+Bee,Tree+Bee,Bee+Honey|Eighty thousand sisters. One bathroom.|a golden dome beehive with a small dark entrance
Pie|food|#d98f3e|#8f2f3a|eat,sweet|Apple+Dough,Dough+Chicken,Apple+Flour,Apple+Oven,Dough+Mushroom|The window is open. A mistake.|a golden pie with a lattice crust and steam
Pizza|food|#f2b13f|#d8342b|eat|Dough+Cheese,Bread+Cheese,Cheese+Oven,Cheese+Fire|The other half was here a minute ago.|one slice of pizza with cheese strings and red sausage
Sock|craft|#c9252d|#f7f9fb|warm|Snow+Wool,Ice+Wool,Wool+Family,Blanket+Knife,Grandmother+Wool|There were two.|one red knitted sock with white stripes
Ship|craft|#8a5a34|#f7f9fb|travel,shelter|Boat+Boat,Wind+Boat,Wood+Boat,Boat+Blanket,Sea+Boat|One man steers. The other thirty-nine would have done it differently.|a wooden sailing ship with two white sails
Harbour|craft|#a9703f|#3f9fe0|travel,loud|Boat+House,Boat+Village,Ship+Village,Ship+City,Boat+Wall|Smells of fish and plans.|a wooden pier with a crane and a small boat
Viking|folk|#d9772b|#79838f|scary,loud,travel,trouble|Person+Boat,Sword+Ship,Boat+Sword,Boat+Knight,Boat+Hammer|Only came to trade. Brought an axe to do it.|a red-bearded viking with a round shield and a plain iron helmet
Umbrella|craft|#3f6fb0|#ffd23c|shelter|Rain+Blanket,Person+Rain,Rain+Mushroom|Turns inside out when you need it most.|an open blue umbrella with a wooden handle
Kite|craft|#e8453c|#3f8fe0|pretty,travel|Paper+Wind,Paper+Air,Rope+Paper,Blanket+Wind,Paper+Storm|A bird on a leash.|a red and blue diamond kite with a tail of bows
Map|craft|#f0dca8|#c9252d|travel,write|Earth+Paper,Island+Paper,Sea+Paper,Mountain+Paper|You are here. Allegedly.|an unrolled parchment map with a red cross and a dotted path
Newspaper|craft|#e9e9e4|#55637f|write,loud|Paper+Village,Paper+City,Book+Village|Goat still missing. More on page four.|a folded newspaper with grey lines and one picture block
Sugar|food|#ffffff|#cfe6f2|sweet,eat||The captain asked you to hide it from the crew.|a small stack of three white sugar cubes
Caramel|food|#d98b2b|#9a5a1f|sweet,eat|Fire+Sugar,Lava+Sugar,Oven+Sugar,Sun+Sugar,Pot+Sugar|Goodbye to that filling.|two golden caramel squares, one with a wrapper
Jam|food|#c02942|#f6f1e6|sweet,eat|Apple+Sugar,Pot+Apple,Garden+Sugar,Apple+Honey|Fruit that signed a contract.|a glass jar of red jam with a checked cloth lid
Ice cream|food|#ffd0c0|#d98f3e|sweet,eat|Sugar+Ice,Sugar+Snow,Milk+Snow,Milk+Ice,Sugar+Snowman|You have four minutes.|a waffle cone with one white and one strawberry red scoop
Cake|food|#f6ead6|#c9252d|sweet,pretty,eat|Sugar+Dough,Sugar+Flour,Sugar+Egg,Sugar+Bread,Sugar+Wheat|Nobody has asked what the occasion is.|a cream layer cake with strawberries and one slice missing
Candyfloss|food|#bfe4f5|#f7f9fb|sweet,pretty,eat|Sugar+Cloud,Sugar+Wind,Sugar+Wool,Sugar+Sheep,Sugar+Air|A cloud with consequences.|a big pale blue swirl of candyfloss on a stick
Dentist|folk|#f7f9fb|#3f9fe0|scary,heal|Person+Sugar,Person+Caramel,Family+Sugar,Toddler+Sugar|Asks questions while your mouth is full.|a dentist in a white coat holding a small round mirror
Gingerbread man|folk|#b06a32|#f7f9fb|sweet,pet,eat|Person+Dough,Person+Cake,Snowman+Cake,Snowman+Dough,Golem+Sugar|Run.|a smiling gingerbread man with white icing buttons
Gingerbread house|craft|#a9602c|#c9252d|sweet,shelter,eat|House+Cake,House+Sugar,Wall+Cake,Village+Sugar,House+Gingerbread man|Lovely. Do not go in.|a gingerbread house with white icing on the roof and red sweets
Rum|food|#8a4a1f|#4f9d74|drink,warm,sleep,heal,booze,trouble|Sugar+Bottle,Sugar+Boat,Sugar+Ship,Sugar+Cider,Sugar+Harbour|Officially it is for the wounds.|a dark brown squat bottle with a red wax seal
Wheel|craft|#a9703f|#5c6773|travel,build|Wood+Hammer,Wood+Ring,Stone+Ring|Obvious, afterwards.|a wooden cart wheel with eight spokes
Cart|craft|#a9703f|#c9252d|travel|Wood+Wheel,Wheel+Wheel,Horse+Wheel,Wood+Horse|The horse has not been told the plan.|a small wooden cart with two wheels
Train|metal|#2f6fb0|#c9252d|travel,loud|Cart+Steam,Iron+Steam,Cart+Iron,Wheel+Steam,Wheel+Iron|Delayed.|a small blue steam locomotive with a red front
Mirror|craft|#c9dbe8|#d9a02e|pretty,shiny|Glass+Queen,Glass+Iron,Night+Window,Glass+Quicksilver|It has been working on that face all night.|an oval hand mirror with a gold frame
Coin|metal|#ffc928|#b97d10|shiny|Gold+King,Gold+Village,Gold+City,Gold+Paper|You can sell this. Think about that.|one big gold coin with a crown stamped on it
Treasure|metal|#8a5a34|#ffc928|shiny,trouble,pretty|Coin+Coin,Island+Gold,Island+Coin,Island+Map,Pirate+Map,Dragon+Gold|Belongs to somebody. Not sure who.|an open wooden chest full of gold coins
Key|metal|#d9a02e|#96691a|trouble|House+Iron,Castle+Iron,Iron+Treasure|Fits something. Not this.|an old brass key with a round handle
Cannon|metal|#3a3f48|#a9703f|loud,scary,trouble|Iron+Firework,Iron+Volcano,Iron+Ship,Ore+Firework,Castle+Firework|A very final argument.|a black cannon on a wooden carriage
Castle|craft|#a7b0ba|#c9252d|shelter,shiny,pretty|Wall+King,House+King,Wall+Crown,House+Crown,Wall+Knight|Forty rooms. One toilet.|a grey stone castle with two towers and red flags
Queen|folk|#7a2f4c|#ffc928|shiny,pretty|Flower+King,Ring+King,Flower+Crown,Grandmother+Crown|Does the actual work.|a queen in a deep red dress with a gold crown
Prince|folk|#3b6fb0|#ffc928|pretty,shiny|King+Frog,Frog+Queen,King+Queen,King+Family,King+Toddler|Still eats flies when nobody is looking.|a young prince in a blue coat with a small crown and a green tint to his cheeks
Telescope|craft|#d9a02e|#2b2f55|travel|Glasses+Glasses,Star+Glasses,Moon+Glasses,Glasses+Ship|The neighbours have bought a new sofa.|a brass telescope on a small tripod
Tune|air|#ffd23c|#c9252d|music||Now it is in your head too.|one fat golden double music note
Singer|folk|#c02942|#e9b48f|music,loud|Tune+Person,Tune+Queen,Tune+Family,Tune+Farmer|Needs honey, silence and applause.|a singer in a red dress with arms spread and mouth open
Nightingale|beast|#a87a4a|#f6ead6|music,pet|Bird+Tune,Duck+Tune,Egg+Tune,Nest+Tune,Bird+Singer|Does this for free, at four in the morning.|a small brown bird singing with an open beak
Drum|craft|#c9252d|#f6ead6|music,loud|Pot+Tune,Hammer+Tune,Cow+Tune,Lightning+Tune|A gift for children you do not live with.|a red drum with a cream skin and two sticks
Violin|craft|#a9602c|#5f3a1f|music,pretty,loud|Wood+Tune,Tree+Tune,Forest+Tune,Rope+Tune|Ten years of screaming, then this.|a brown violin with its bow
Trumpet|metal|#ffc928|#c98a1a|music,loud|Gold+Tune,Iron+Tune,Bell+Tune,Knight+Tune,Wind+Tune|There is no indoor version.|a shiny gold trumpet
Bagpipes|craft|#3f7a4f|#c9252d|music,loud,scary|Sheep+Tune,Pig+Tune,Goat+Tune,Goose+Tune|The sheep objects in B flat.|green and red tartan bagpipes with three brown pipes
Lullaby|air|#a9bfe0|#28357a|music,sleep|Night+Tune,Blanket+Tune,Milk+Tune,Moon+Tune,Toddler+Tune|You will fall asleep first.|a soft blue music note wearing a nightcap
Band|folk|#5a4fb0|#ffb02e|music,loud|Singer+Drum,Singer+Singer,Drum+Violin,Drum+Trumpet,Singer+Violin,Tune+Tune|They split up twice while you read this.|three tiny musicians with a drum, a horn and a fiddle
Opera|craft|#8f1f3a|#ffc928|music,loud,sleep|Singer+House,Singer+Castle,Singer+King,Band+Castle,Singer+City|She is dying. It will take forty minutes.|a small theatre stage with red curtains and gold trim
Party|spirit|#e8453c|#3f8fe0|music,loud,trouble|Village+Tune,House+Band,Village+Band,Family+Cake,Cider+Family,Cake+Candle|Somebody will cry in the kitchen.|a striped party hat with streamers and confetti
Comet|sky|#bfe4f5|#f28c1a|light,scary,pretty|Star+Ice,Star+Wind,Star+Stone,Star+Snow,Star+Mountain|Back in a hundred and fifty-two years. Do not wait up.|a glowing pale blue comet with an orange tail
Northern lights|sky|#3fb58a|#5a4fb0|pretty,light,magic|Night+Rainbow,Night+Ice,Night+Lightning,Night+Snow,Star+Rainbow|It is the sun, waving from work.|green and violet curtains of light over a dark blue hill
Rocket|metal|#f7f9fb|#c9252d|travel,loud,hot|Moon+Firework,Firework+Ship,Firework+Train,Firework+Star,Firework+Cart|A firework with a door in it. Point it away from the village. Too late.|a white rocket with red fins and a flame below
Astronaut|folk|#f7f9fb|#3f6fb0|travel|Person+Rocket,Viking+Rocket,Family+Rocket|Went all the way over the barn for a rock.|a small astronaut in a white suit with a gold visor
Alien|folk|#7fd06a|#2f7f42|scary,magic|Egg+Moon+x,Egg+Star,Rocket+Egg,Star+Frog,Moon+Frog|Took one look and asked for the cow.|a green alien with three eyes and little antennae
Trouble|spirit|#3a3f48|#e8431f|trouble,scary||The crate was already open. You kept the lid. It says DO NOT, then scratches, then one brown thumbprint.|a small dark scribbled cloud with two mischievous orange eyes
Thief|folk|#3a3f48|#f7f9fb|trouble,scary|Person+Trouble,Key+Trouble,House+Trouble,Night+Trouble,Person+Treasure|Check your pockets.|a thief with a black mask, striped shirt and a sack
Pirate|folk|#c9252d|#3a3f48|trouble,scary,travel|Boat+Trouble,Ship+Trouble,Sea+Trouble,Ship+Thief,Rum+Ship|Has a pension plan. It is buried.|a pirate with a black hat, eye patch and a grin
Troll|folk|#7a8f5a|#5c6b3a|scary,trouble,magic|Trouble+Mountain,Trouble+Stone,Trouble+Bridge,Trouble+Forest,Trouble+Swamp|Charges for the bridge. Does not own the bridge.|a big mossy green troll with a large nose and a club
Goose|beast|#f7f9fb|#f28c3a|loud,trouble,scary,pet|Bird+Trouble,Duck+Trouble,Chicken+Trouble,Egg+Trouble|You opened a crate of trouble and made it worse.|an angry white goose with an open orange beak
Fox|beast|#e87a2a|#f7f9fb|trouble,pet|Dog+Trouble,Farm+Trouble,Chicken+Thief,Dog+Thief|Would like to discuss your hens.|an orange fox sitting with a white-tipped tail
Monkey|beast|#8a5a34|#e9c9a0|trouble,pet,loud|Tree+Trouble,Tree+Toddler,Forest+Toddler,Tree+Thief|It is wearing your hat.|a brown monkey hanging by one arm
Toddler|folk|#ffd23c|#3f8fe0|trouble,loud,scary,pet|Trouble+Family,Family+Milk,Family+Night|Quiet now. Go and look. Go now.|a small child in yellow pyjamas holding a crayon
Lawyer|folk|#2b2f55|#c3ced8|trouble,write,loud|Paper+Trouble,Book+Trouble,Paper+Thief,Book+Thief|Reading this counts as one hour.|a lawyer in a dark suit with a briefcase
Tax|craft|#d9d2c4|#c9252d|trouble,write,scary|Trouble+King,Trouble+Coin,Trouble+Gold,Trouble+Crown,Lawyer+Coin|It found you.|a long paper form with a red stamp and a coin clipped to it
Kraken|beast|#7a3f8f|#4f2a63|scary,trouble|Whale+Trouble,Rope+Whale,Sea+Dragon,Sea+Snake|Eight arms. Zero patience.|a violet octopus monster with raised tentacles
Time|sky|#c9b48f|#5a4fb0|write||You do not remember buying it.|a golden spiral with small clock ticks around it
Hourglass|craft|#d9a84a|#ecca84|write|Sand+Time,Glass+Time,Desert+Time,Bottle+Time,Sand+Clock|Relax. No, faster.|a wooden hourglass with yellow sand
Fossil|earth|#c9ad84|#8f7a58|scary|Fish+Time,Snail+Time,Crab+Time,Dinosaur+Time,Stone+Dinosaur|Held still for the picture.|a beige rock with a spiral shell fossil in it
Dinosaur|beast|#5fae4a|#c79d2e|scary,loud|Fossil+Egg,Time+Dragon,Time+Egg,Time+Snake,Fossil+Chicken|It was a chicken. Everything was a chicken.|a small friendly green tyrannosaurus with tiny arms
Grandmother|folk|#b9a6c9|#7a2f4c|warm,eat,pet,heal|Time+Person,Time+Family,Time+Queen,Family+Sock,Time+Toddler|You look thin. Sit.|a tiny grandmother with a grey bun, shawl and knitting needles
Ruin|craft|#b0aa9c|#6fae3a|scary,pretty|House+Time,Castle+Time,Wall+Time,City+Time,Castle+Cannon,House+Cannon|Fifteen to see it. The gift shop is newer.|two broken stone columns overgrown with ivy
Diamond|metal|#bfeaf5|#5fb0d0|shiny,pretty,sharp|Time+Stone,Time+Ash,Time+Mountain,Time+Ore|Coal that said yes to everything.|a large pale blue cut diamond
Butterfly|beast|#f28c1a|#2b2f55|pretty,pet|Bee+Rainbow,Garden+Rainbow,Garden+Air|Used to be a stomach on legs.|an orange and black butterfly with open wings
Mummy|folk|#e9dcc0|#8f7a58|scary|King+Time,Desert+King,Desert+Queen,King+Fossil|Cursed. Mostly dust.|a mummy wrapped in cream bandages with one eye showing
Old cheese|food|#a89a5a|#5f8f5a|eat,scary|Time+Cheese,Time+Milk,Cheese+Swamp,Cheese+Moss,Fossil+Cheese|It moved out and got its own address.|a brown and green mouldy cheese with stink lines
History|craft|#7a4a2c|#d9a02e|write,sleep|Time+Book,Time+Newspaper,Time+Paper,Time+Map,Ruin+Book|The same thing again, with other hats.|a thick old brown book with a gold clasp and torn pages
Museum|craft|#e6e0d2|#c9252d|write,sleep|Fossil+House,Statue+House,Mummy+House,Statue+City,Fossil+City|Please do not touch. Especially you.|a white classical building with columns and red banners
Tomorrow|spirit|#ffb98a|#5a4fb0|magic,sleep|Time+Sun,Time+Dream,Time+Night,Time+Lullaby,Hourglass+Dream|Already fully booked.|a sun rising out of a small purple cloud behind a door
Robot|folk|#9aa7b4|#ffb02e|pet,loud,scary|Person+Clock,Lightning+Golem,Iron+Golem,Clock+Golem|Beeps when it is sad. It beeps a lot.|a boxy grey robot with a yellow light on its head
Genie|folk|#3f8fe0|#ffc928|magic,trouble|Ghost+Desert,Ghost+Treasure,Ghost+Rum|Used to live in a small round box, and answered if you said its name. Speak clearly. It mishears.|a blue genie with a gold armband rising from an oil lamp
Crystal ball|spirit|#b9a6e0|#d9a02e|magic,light,pretty|Glass+Wizard,Glass+Ghost,Glass+Dream,Glass+Witch,Mirror+Ghost|It says you will ask again.|a violet crystal ball on a gold stand
Flying carpet|craft|#8f1f3a|#ffc928|travel,magic|Blanket+Wizard,Blanket+Genie,Blanket+Witch,Desert+Blanket|No railing. No seats.|a red carpet with gold tassels floating with a curl
Unicorn|beast|#f7f9fb|#b78fe0|magic,pretty,travel,pet,heal|Rainbow+Horse,Wizard+Horse,Dream+Horse|A horse with a point.|a white unicorn with a golden horn and lilac mane
Mermaid|folk|#3fb58a|#e87a2a|music,magic,pretty|Fish+Person,Fish+Singer,Fish+Queen,Sea+Singer|Half of her disagrees.|a mermaid with orange hair and a green tail
Vampire|folk|#2b2f55|#c9252d|scary,magic|Bat+Person,Bat+Ghost,Bat+King,Bat+Castle,Bat+Wizard|May he come in? Think carefully.|a pale vampire in a black cape with a red lining
Ragnarok|spirit|#e8431f|#2b2f55|scary,loud,trouble,hot|Wolf+Tomorrow,Viking+Dragon,Viking+Tomorrow,Dragon+Kraken,Viking+Time|The wolf eats the sun. Shop open until six.|a dark wolf head biting a burning orange sun
The other sock|lost|#e0503c|#f7f9fb|warm||It was here all along. It has made friends.|one red and white striped wool sock with a hole in the toe, standing up by itself
The other half|lost|#f2b84b|#c9252d|eat||Cold. Still the better half.|the other half of a round pizza, a clean straight cut down one side
The other boot|lost|#ffc928|#d99a10|||Yellow. Rubber. The swamp says sorry.|one single yellow rubber boot with mud on the sole
Page four|lost|#efe6cf|#55637f|write||GOAT FOUND. Continued on page five.|one loose yellowed newspaper page with a torn edge and a small drawing of a goat
The receipt|lost|#f7f3e6|#8fb9d1|write||One shop. One helper, handmade. No returns.|a long curling paper receipt with bite marks out of the side
The roof|lost|#c9252d|#8c2c1c|shelter||It left in the night and saw the sea. It is not sorry.|a small red tiled house roof with no house under it, with two little wings of dust
A brilliant thought|lost|#ffe08a|#8fb9d1|magic||Brilliant. It is already edging towards the door.|a light bulb with small legs, tiptoeing away
Eight lives|lost|#8fb9d1|#5d7fb5|pet||All of them want feeding. One is cross with you personally.|three pale blue see-through ghost cats sitting on top of each other
The quiet|lost|#cfe6f2|#1e4aa8|sleep||Open the lid a little. There. Did you hear that? No.|a glass jar with a cork lid, empty except for a soft pale blue glow
A reflection|lost|#bfe6ea|#2b2f55|pretty||Very well dressed. Nobody ever told him.|an oval hand mirror with an elegant caped figure in it, waving
The point|lost|#c3ced8|#c9252d|sharp||Everyone missed it.|one big steel arrowhead with a small red target behind it
Yesterday|lost|#e9d9b0|#8a5a34|sleep||Slightly used. You would do it all again, but slower.|a torn off calendar page, a little burnt at the corner, with a small orange sunset on it
The way back|lost|#8a5a34|#62b34a|travel||Shorter than the way there. It always is.|a wooden signpost with one arrow that bends round and points back
Eyebrows|lost|#6b4226|#3a2418|||Singed at the ends. Still surprised.|two thick brown bushy eyebrows floating in the air, raised, a little smoke at the tips
The right word|lost|#f7f9fb|#5a4fb0|||It was on the tip of his tongue. It left a mark.|a white speech bubble with one small glowing golden heart shape inside it
An oar|lost|#c98a4a|#1f6fb5|||One. Which explains the circles.|one wooden oar with a blue painted blade
The extra vote|lost|#f7f9fb|#1e4aa8|||Very neat handwriting. Not from anyone who lives here.|a folded white ballot paper with one neat blue cross on it, sticking out of a small box
Ring number one|lost|#ffc928|#b97d10|||There have been others. This is the only one she looked for.|a thin plain gold wedding ring, a little scratched, on a scrap of brown paper
An unanswered prayer|lost|#f7f9fb|#b78fe0|||Returned to sender. The sender had moved.|a small white envelope with two tired little wings and a red stamp
The third goat|lost|#c3ced8|#79838f|||Technically the second. It is a sore point.|a small grey goat with one crooked horn, looking offended
A diploma|lost|#f7f3e6|#c9252d|||Signed, stamped and never collected.|a rolled paper diploma with a red ribbon and a cobweb on it
The singing sword|lost|#c3ced8|#3f9fe0|||It has had a long time to practise.|a sword standing on its point with a small open singing mouth on the blade, dripping water
A pillow|lost|#f7f9fb|#c9252d|||Embroidered. There is a small ship on it.|a small white pillow with a red viking ship embroidered on it
A piano key|lost|#f7f9fb|#cfd8e0|||White. The tune has had a hole in it ever since.|one single long white piano key
An hour of sleep|lost|#2b2f55|#ffe08a|||Between four and five. The good one.|a dark blue night cap with a yellow star on the tip, curled round a small clock face
A milk tooth|lost|#ffffff|#cfe6f2|||Very small. It has opinions about caramel.|one small shiny white tooth
The last screw|lost|#c3ced8|#8b98a5|||There is always one left over. This is that one.|one single shiny steel screw
Five minutes|lost|#f3e6c0|#1e4aa8|||Somebody said he would only be this long. It is dated 1887.|a yellowed paper note on a nail with a small round clock face drawn on it
Two cups|lost|#1e4aa8|#f7f9fb|||One is worn thin. The other has never been used. Both are washed.|two blue and white enamel cups side by side, one chipped and one like new
A wet brush|lost|#1e4aa8|#c98a4a|||Blue paint. Somebody once put a name in front of his own.|a paint brush dripping fresh cobalt blue paint
A small clay hand|lost|#c8744a|#8a4a2a|||The thumb is on the wrong side. He got better at it.|a small child-sized hand made of reddish clay, standing up on its wrist, with visible fingerprints
Sundry|lost|#8a5a34|#1e4aa8|||He went down for some string.|a kind old man with a white moustache, round glasses, a flat cap with a cobweb on it, a blue apron and a ball of string in his hand
`;
const FAM = {
  earth:['Earth','earthy'], water:['Water','watery'], fire:['Fire','fiery'], air:['Air','airy'], sky:['Sky','from the sky'],
  plant:['Plants','that grows'], beast:['Beasts','with a pulse'], folk:['Folk','with two legs'],
  food:['Food','edible'], craft:['Handmade','made by hand'], metal:['Metal','metal'], spirit:['Spirits','that should not exist'], lost:['Lost','that somebody lost']
};
const FAMS = Object.keys(FAM);
const ITEMS = [], BY = {}, R = {};
const key = (a, b) => BY[a].i <= BY[b].i ? a + '+' + b : b + '+' + a;
function plant(raw, at) { // reads the lines of one place
  const own = raw.trim().split('\n').map(l => {
    const [name, fam, a, b, tags, rec, line, look] = l.split('|'); if (BY[name]) throw Error(name + ' is there twice');
    const it = { i: ITEMS.length, id: name, name, fam, a, b, at, tags: tags ? tags.split(',') : [], line, look, rec: [], uses: [], depth: 99 };
    ITEMS.push(it); BY[name] = it; it._r = rec; return it;
  });
  own.forEach(it => { // "+x" marks a recipe switched off
    if (it._r) it._r.split(',').filter(r => !r.endsWith('+x')).forEach(r => {
      const [a, b] = r.split('+');
      if (!BY[a] || !BY[b]) throw Error('Unknown thing in ' + r);
      const k = key(a, b);
      if (R[k]) throw Error('Double recipe ' + k + ' for ' + R[k] + ' and ' + it.id);
      R[k] = it.id; it.rec.push(k);
      BY[a].uses.push([b, it.id]); if (a !== b) BY[b].uses.push([a, it.id]);
    });
  });
  return own;
}
// How deep something lies decides what it costs. one: the ways to make things out of a single thing
function deepen(start, crates, one = {}) {
  start.forEach(x => BY[x].depth = 0); crates.forEach(([x], n) => BY[x].depth = n + 1); let ch = 1; const put = (x, d) => { if (d < BY[x].depth) { BY[x].depth = d; ch = 1; } };
  while (ch) { ch = 0; for (const k in R) { const [a, b] = k.split('+'); put(R[k], 1 + Math.max(BY[a].depth, BY[b].depth)); } for (const a in one) one[a].forEach(x => put(x, 1 + BY[a].depth)); }
}
plant(RAW, 'home');
const START = ['Earth', 'Water', 'Fire', 'Air'];
const CRATES = [
  ['Seed', 40, 'Very light. Whatever it is, it is asleep.'],
  ['Egg', 140, 'Warm on one side. It moved.'],
  ['Sugar', 280, 'Ants have found it. All of them.'],
  ['Ore', 480, 'Took four men to carry. Two have quit.'],
  ['Tune', 750, 'The captain hums whenever he stands near it.'],
  ['Moon', 1250, 'Light comes out between the boards.'],
  ['Trouble', 1900, 'Somebody has written DO NOT on the lid. The rest is scratched off. There is a brown thumbprint beside it. It smells of herring.'],
  ['Time', 2700, 'It arrived before the boat did.'],
  ['Ghost', 3700, 'Weighs nothing. Sighs when you leave the room.']
];
ITEMS.forEach(i => { if (i.fam === 'lost') i.depth = 10; }); // these are never mixed, see below.js
deepen(START, CRATES);

// What people ask for, in their own words.
const WANTS = {
  build:['My wall fell over. I need something to build with.','I am building a shed out of spite. Materials, please.'],
  warm:['I am freezing. Fix it.','My feet have been cold since March.'],
  drink:['My throat is a road.','Something wet, please. I am not fussy.'],
  light:['My cellar is dark and something moved.','I keep putting on the wrong trousers. I need light.'],
  clean:['I smell. I have been told twice.','There was an incident with a pig. I need to get clean.'],
  scary:['I want to frighten my uncle.','Children keep stealing my pears. Scare them.'],
  loud:['My neighbour sleeps too well.','Nobody listens to me. I need something loud.'],
  pretty:['I forgot an anniversary. Something pretty. Fast.','My windowsill is depressing.'],
  travel:['I need to be somewhere else.','I told them I had plans abroad. Now I need some.'],
  shelter:['My roof left in the night.','I live under a cart. I would like to stop.'],
  eat:['I could eat a door.','My aunt is coming to dinner and I have a turnip.'],
  pet:['I would like some company. No talking.','The house is too quiet. Something alive, please.'],
  sleep:['I have been awake for nine days.','My baby thinks it is morning. It is never morning.'],
  sharp:['I need to cut something. Please do not ask.','I have a rope problem.'],
  write:['I must remember something. I forget what.','I want to leave a very rude note.'],
  heal:['My knee predicts the weather. Make it stop.','I licked something in the forest.'],
  shiny:['My sister got a necklace. Outdo it.','I want to look rich from a distance.'],
  magic:['Show me something that should not exist.','I need a miracle by Thursday.']
};
// What goes wrong after a sale: bought tag -> [new want, what they say, village news]
const AFTER = {
  hot:['shelter','The {x} works. The house is gone.','burned down a house'],
  booze:['heal','I finished the {x}. All of it. My head.','caused a headache'],
  pet:['eat','The {x} is lovely. It ate everything I own.','emptied a pantry'],
  scary:['pet','Nobody visits since I got the {x}. I am lonely.','scared off the guests'],
  loud:['sleep','I regret the {x}. I have not slept since.','kept the street awake'],
  sharp:['heal','The {x} and I had a small accident.','caused a small accident'],
  shiny:['sharp','Somebody stole my {x}. I want to be ready next time.','was stolen'],
  magic:['write','The {x} spoke to me. I need to write it down.','said something strange'],
  travel:['eat','I went off with the {x}. I am back, and starving.','took someone abroad'],
  shelter:['light','I moved into the {x}. I cannot see a thing in there.','got a new tenant'],
  pretty:['shiny','I gave away the {x}. We are engaged. Now I need a ring or something.','started an engagement'],
  build:['clean','I built it with your {x}. I am filthy.','became a shed'],
  light:['clean','Thanks to the {x} I can see my house. It is disgusting.','revealed a filthy kitchen'],
  clean:['warm','The {x} worked. I am clean, wet and freezing.','got someone clean'],
  sleep:['loud','I slept for three days with the {x}. Something must wake me.','put someone out for three days'],
  heal:['travel','The {x} cured me. I want to see the world.','cured someone'],
  write:['travel','Since I got the {x} I have been reading. It says there are other places.','gave someone ideas'],
  eat:['drink','I had the {x} in one go. Now I need something to drink.','was eaten in one sitting'],
  warm:['drink','The {x} is too good. I am sweating.','made someone sweat'],
  drink:['travel','I drank the {x} and agreed to a voyage.','led to a rash promise']
};
const PEOPLE = [
  { id:'gudrun', name:'Gudrun', job:'ferrywoman', love:'loud', hate:'pretty', skin:'#e8b08c', hair:'#d8dde2', style:'bun', top:'#1f6fb5' },
  { id:'anton', name:'Anton', job:'baker', love:'eat', hate:'clean', skin:'#f0c4a4', hair:'#6b4226', style:'baker', top:'#f6f1e6' },
  { id:'ida', name:'Little Ida', job:'aged seven', love:'scary', hate:'sleep', skin:'#f3cbb0', hair:'#d9772b', style:'plaits', top:'#3f9a5a' },
  { id:'magnus', name:'Mayor Magnus', job:'mayor, for now', love:'shiny', hate:'loud', skin:'#e9b08a', hair:'#3a3f48', style:'tophat', top:'#2b2f55' },
  { id:'birte', name:'Birte', job:'widow, thriving', love:'drink', hate:'shelter', skin:'#eac0a2', hair:'#b9a6c9', style:'scarf', top:'#7a2f4c' },
  { id:'agnes', name:'Sister Agnes', job:'nun', love:'light', hate:'magic', skin:'#a9704c', hair:'#1f2430', style:'nun', top:'#1f2430' },
  { id:'viggo', name:'Viggo', job:'poet', love:'pretty', hate:'build', skin:'#f0cbb0', hair:'#c08a3a', style:'long', top:'#5a4fb0' },
  { id:'old', name:'Old Tore', job:'has a goat', love:'warm', hate:'travel', skin:'#dca07c', hair:'#f1f3f5', style:'beard', top:'#8a5a34' }
];
const TAGNAME = { build:'things to build with', warm:'warm things', drink:'drinks', light:'light', clean:'being clean', scary:'scary things', loud:'noise', pretty:'pretty things', travel:'travel', shelter:'roofs', eat:'food', pet:'animals', sleep:'sleep', sharp:'sharp things', write:'writing', heal:'medicine', shiny:'shiny things', magic:'magic' };
const SAY = {
  miss:['Nothing. They ignore each other.','A small cough. Then nothing.','They look at you. Then at each other. No.','It fizzled, out of politeness.','Nothing happened, quite firmly.','You stirred. It judged you.'],
  no:['{X}? For that? No.','I will pretend you did not say {x}.','I asked a simple question and you said {x}.','{X}. Interesting. No.','My problem is still here, and now it has company.'],
  ok:['That will do.','Fine work. Take the money.','The {x}? I did not expect that. Sold.','{X}. Of course. Why did I not think of that.','Wrap it up.','Yes. Before I change my mind.'],
  far:['{X}? That is not from around here. Four times what you ask.','Nobody in this street has one of those. I will pay four times.','You have been travelling. So has the {x}. Four times the price.','{X}? We have a song about that. Four times the price.','{X}! The neighbours will want to come in and look. Four times.','Did it come on the boat? I thought so. It is looking around. Four times.'],
  first:['{X}. Wait until my neighbour hears about this. Double.','{X}! Where did you even get that? Double.'],
  love:['{X}! You understand me.','I love it. I love it. Take everything.'],
  hate:['{X}. Anything but that. Half price.','It solves my problem and I resent it. Half.'],
  bye:['I will ask the other shop.','I have grown old here.','Forget it. The problem left on its own.','I am going home to be disappointed there.']
};
const PLUS = {
  build:['I have started a tower. Do not tell the mayor.','The bridge is mostly gaps.','My house needs one more corner.'],
  warm:['My soup froze while I was eating it.','I can see my own breath, and I am in bed.','Winter came in and sat down.'],
  drink:['I ate the salted fish. All of it.','My cup has been empty since Tuesday.','I would like to toast somebody I dislike.'],
  light:['I have been greeting the coat stand.','The stairs won again last night.','I read in the dark. I have no idea what happened.'],
  clean:['My shirt stands up without me.','The goat moved away from me.','I fell in the thing behind the barn.'],
  scary:['A salesman keeps coming back.','I want the good seat in church.','My brother says he is afraid of nothing.'],
  loud:['The choir has no volume.','I need to win an argument tonight.','I want to be heard across the fjord.'],
  pretty:['My mother-in-law has eyes and will use them.','I painted the kitchen brown. Help.','I want to be forgiven by six.'],
  travel:['The village has become too small. I have met everyone.','I said I would be right back. In 1887.','My horse says no.'],
  shelter:['It rains more inside than outside.','A stork has taken my chimney.','I sold my house for a joke.'],
  eat:['I have had porridge for forty days.','The dog ate first today.','I was promised lunch by a liar.'],
  pet:['My only friend is a rake.','I talk to the kettle. It has started to answer.','I want somebody to blame for the smell.'],
  sleep:['I counted the sheep. They counted me.','The moon keeps looking at me.','I closed my eyes in church and it was the best day of my year.'],
  sharp:['This cake is older than I thought.','My beard has caught a bird.','I need to get out of a sweater.'],
  write:['I had a brilliant thought at breakfast. It is leaving.','Somebody must write down what he did.','I need to know what day it is.'],
  heal:['I bent down and heard a song.','It is green and it was not green yesterday.','I lifted a cow. For a bet.'],
  shiny:['I am going to a wedding to be looked at.','I want to borrow some money. First I have to look as if I do not need it.','I want magpies to respect me.'],
  magic:['I am bored of things that are possible.','The priest says no such thing exists. Prove him wrong.','I need my ex-husband to be a newt.'],
  sweet:['I was good all week. Pay me.','I have one tooth left and it wants sugar.','The children are at the door and they are organised.','It is my birthday. Nobody has said anything.'],
  music:['It is so quiet I can hear my knees.','I want to dance and the wind keeps bad time.','My funeral needs a better programme.','The choir quit. All of him.'],
  trouble:['Life has been calm. I hate it.','My brother is getting married. I was not invited.','I want something to happen on this street.','I have a grudge and a free afternoon.']
};
Object.keys(PLUS).forEach(t => WANTS[t] = (WANTS[t] || []).concat(PLUS[t]));
Object.assign(TAGNAME, { sweet: 'sweet things', music: 'music', trouble: 'trouble' });
Object.assign(AFTER, {
  sweet:['heal','I finished the {x} in one go. My tooth.','cost someone a tooth'],
  music:['loud','I love the {x}. The neighbours sing louder. I need to win.','started a contest'],
  trouble:['clean','The {x} did what you would expect. I need to clean up.','did exactly what you would expect']
});
// a second way for each story to go wrong: [new want, line, village news]
const AFTER2 = {
  hot:['clean','The {x} went everywhere. The ceiling is black.','blackened a ceiling'],
  booze:['trouble','The {x} gave me an idea. I need some trouble to go with it.','gave someone an idea'],
  pet:['clean','The {x} is part of the family. It is not house-trained.','ruined a carpet'],
  scary:['light','I scared myself with the {x}. I am not going to bed in the dark.','scared the owner'],
  loud:['travel','They asked me to take the {x} and go far away.','got someone asked to leave'],
  sharp:['build','I tested the {x} on the table. I need a new table.','went through a table'],
  shiny:['shelter','Everyone has seen the {x}. I need something with a door.','drew a crowd'],
  magic:['scary','The {x} works. Now my cousin wants one. Frighten him.','made a cousin jealous'],
  travel:['warm','The {x} took me north. Nobody said how far north.','took someone too far north'],
  shelter:['pet','The {x} is large and it echoes. Something alive, please.','was too big for one person'],
  pretty:['write','They cried when they saw the {x}. Now I have to write a speech.','made someone cry'],
  build:['sharp','The {x} is up. It does not fit through the door.','was built indoors'],
  light:['sleep','The {x} never goes out. I lie here glowing.','kept someone glowing'],
  clean:['pretty','The {x} took off the dirt and I look worse. Distract them.','revealed a face'],
  sleep:['eat','I slept through four meals thanks to the {x}.','caused four missed meals'],
  heal:['trouble','The {x} fixed me. I feel twenty. I want to do something stupid.','made someone feel twenty'],
  write:['magic','I sat up and read, thanks to the {x}. There are things that cannot be. I want one.','raised questions'],
  eat:['sweet','The {x} was good. What is for dessert?','left room for dessert'],
  warm:['sleep','The {x} is so warm I keep nodding off. Let me finish.','made someone drowsy'],
  drink:['clean','I spilled the {x}. On me, on the priest, on the dog.','was spilled on a priest'],
  sweet:['loud','The children found the {x}. I need to be louder than them.','woke up every child in the street'],
  music:['sleep','The {x} has been in my head for six days.','got stuck in a head'],
  trouble:['shelter','Because of the {x} I can no longer go home.','made someone unwelcome at home']
};
AFTER.hot[3] = 'build'; // a fourth value: the other kind of thing a sensible person would bring. A house that is gone can be built again
PEOPLE.push(
  { id:'holm', name:'Doctor Holm', job:'doctor, probably', love:'heal', hate:'trouble', skin:'#f0cbb0', hair:'#8f979e', style:'doctor', top:'#f7f9fb', from:6 },
  { id:'solveig', name:'Solveig', job:'blacksmith', love:'sharp', hate:'sweet', skin:'#c98a62', hair:'#3a2418', style:'smith', top:'#5c6773', from:13 },
  { id:'ragnar', name:'Ragnar', job:'retired from raiding', love:'trouble', hate:'write', skin:'#eab898', hair:'#d9772b', style:'viking', top:'#7c4f24', from:22 },
  { id:'lund', name:'Fru Lund', job:'piano teacher', love:'music', hate:'scary', skin:'#f3cbb0', hair:'#e2e6ea', style:'curls', top:'#2f7f5a', from:33 },
  { id:'jonas', name:'Jonas', job:'aged sixteen, awake', love:'sleep', hate:'light', skin:'#e8b08c', hair:'#2b2f55', style:'fringe', top:'#3a3f48', from:46 },
  { id:'kaja', name:'Kaja', job:'inventor, insured', love:'build', hate:'magic', skin:'#8a5a40', hair:'#1f1a18', style:'goggles', top:'#f28c3a', from:60 },
  { id:'stranger', name:'The stranger', job:'pays in full, asks in riddles', style:'hood', skin:'#cfd8e0', hair:'#28357a', top:'#28357a', from:1e9 }
);
const RIDDLES = {"Clock": "It has a face and two hands. It has never washed either.", "Candle": "It eats itself so that you can see your plate.", "Egg": "Somebody is at home. You will have to break in to find out who.", "Sea": "It never stops moving and never leaves.", "Bell": "One pull on the string, and the whole village has to stop what it is doing.", "Cat": "You feed it for years. It still thinks you work there.", "Snowman": "Born in December, dressed by children, killed by April.", "Boat": "It is dry inside only while it is wet outside.", "Salt": "It came out of the water, and water would kill it.", "Smoke": "The father is not born yet, and the son is already on the roof.", "Bridge": "It has been lying down since it was built, and everybody walks over it. It is proud of that.", "Well": "People tell it their wishes, and then they lower a bucket on them.", "Potato": "You bury one, and it comes back as a family.", "Sock": "It is born with a twin and dies alone.", "Key": "It is small, it has teeth, and it lets you into the house.", "Glass": "You notice it only when you walk into it.", "Book": "It says the same thing every time, and you tell people that it changed you.", "Sheep": "It is shaved every year and still never has a beard.", "Mirror": "It agrees with everything you do, the wrong way round.", "Umbrella": "It is yours until the sun comes out. Then it is somebody else's.", "Map": "Everything on it is in the right place, and you are still lost.", "Bread": "It rises before you do, and you hit it.", "Fire": "It warmed the first house, and it ate the second.", "Wind": "It has no mouth, and it howls. It has no hands, and it slams the door.", "Rain": "It falls on the good and on the bad, and on the washing first.", "House": "It has eyes that open and close, and it never sleeps.", "Bee": "It carries a sword and works with flowers.", "Nest": "Built without hands, sold without furniture.", "Snail": "It is always home and always late.", "Owl": "It asks the same question all night and never writes down the answer.", "Moon": "It works nights and is paid in borrowed light.", "Coin": "The king lives on it. He has been in everybody's pocket.", "Ghost": "It walks through walls and still slams doors.", "Violin": "Hold it by the neck and rub its belly until it cries.", "Hourglass": "Two rooms, one door. When everyone has moved, you turn the house over.", "Crown": "It is heavy, it is useless in the rain, and people die for it.", "Fog": "It came in the night and took the neighbours. By ten they were back.", "Frog": "As a child it was all tail and no legs. Now it sits by the pond and talks about it all night.", "Trumpet": "It is quiet until you spit in it.", "Diamond": "It took a million years and a lot of pressure, and now it sits on a finger.", "Kite": "It flies best when you hold it back.", "Mountain": "You climb it for a whole day to look at the place you came from.", "Ink": "A drop on your finger stays for a week. A drop on paper can outlive the marriage.", "Goose": "It has a neck like a question and a voice like the wrong answer.", "Star": "It comes out at night without being called.", "Dream": "You were there, you were naked, and nobody minded.", "Cheese": "The older it gets, the more it costs and the worse it smells.", "Tornado": "It came in through the kitchen, went out through the roof, and took the kitchen along.", "Toddler": "It is one metre tall and runs the house."};
SAY.miss.push('One of them left the room.','It almost did something. It was wind.','You made the same two things, but closer together.','A sigh. Possibly yours.','They shook hands and went home.','You have invented a pile.','Nope.','The tray is warm. That is all.');
SAY.no.push('{X}? My grandmother warned me about this shop.','{X}. I tried that at home. It did not help there either.','You are guessing.','{X}? Read my lips. Read my problem.','I will wait while you think again.');
SAY.ok.push('Ha! {X}. Good.','I will tell people I thought of it myself.','You do not want to know what I paid last time.','Done. Do not ask how I will use it.','That is so stupid it will work.');
SAY.first.push('{X}. New to me. I will not let it show. Double.','{X}! I thought that was only in stories. Double.');
SAY.love.push('{X}! I take back what I said about you.','You remembered. Here, take all of it.');
SAY.hate.push('Oh good. {X}. Half, and I am not smiling.','{X} it is, then. Half. Do not tell anyone I bought it.');
SAY.bye.push('I solved it by lying down.','My cousin has a shop. He also has things.','You keep mixing. I keep ageing.','I have forgotten why I came.');
SAY.plain = ['Everybody has {x}. Yours comes over a counter. Double.', '{X}. I was standing in some on the way here. Double, then.', 'I could have got {x} outside. It would not have been the same. Double.'];
SAY.riddle = ['{X}. Yes. Few get that one.','{X}. You have done this before.','Correct. I will be back with a worse one.'];
SAY.near = ['Right shelf, wrong thing.', 'The right sort. The wrong one.', 'It was a relative of this one.'];
SAY.near.push('Close. They have the same nose.', 'Same family. They do not speak.', 'Right house, wrong floor.', 'Its cousin might have.', "You are knocking on the neighbour's door.", 'Warm. Take one step to the side.', 'They know each other from funerals.');
SAY.miss.push('They have nothing to say to each other. You can hear it.', 'You waited. They waited.', 'Both of them looked at the clock.', 'It smelled of something for a moment.', 'They have agreed to forget it.', 'The spoon is bent. That is the only news.', 'You now have both of them. You had that before.', 'A bubble came up, looked round and went down again.', 'They were introduced. That was all.', 'Something was about to happen. Then you sneezed.', 'You will be the only one who knows about this.');
// Another way to something you have already. {X} and The {x} only: they have to do for a goose as well as for the northern lights
SAY.other = ['{X} again. It came in by the back door.', 'So that works too. Write it down.', '{X}, by the scenic route.', 'Another road, and the same place at the end of it.', 'It turns out they are related.', '{X}. You have met.', 'The book needs a wider margin.', "Somebody's grandmother always did it this way.", '{X}. You put it with the others.', '{X} once more. The old recipe takes it badly.', 'The {x} says it has been here before.', '{X}. Nobody had asked for one more way.'];
SAY.wrong = ['Listen to the words again.','No. But I like where your head is.','{X}? The riddle is offended.','Colder.'];
// Names that are more than one thing, in every place: "The chips were good". Read by say() in engine.js
const MANY = ['Glasses', 'Chips', 'Bagpipes', 'Northern lights', 'Eight lives', 'Eyebrows', 'Five minutes', 'Two cups', 'Roadworks', 'Crumbs', 'Minutes', 'The good intentions', 'Swimming trunks', 'Fish and chips', 'Oilskins', 'Oars', 'His bearings', 'Woods', 'Fairy lights', 'Stairs', 'Ceiling stars', 'Footsteps', 'Clean sheets', 'Long fingers', 'Cold feet', 'Pyjamas', 'Twelve strokes', 'Small hours', 'Slippers', 'The potatoes', 'The trousers'];
// Secret deeds: shown only once done. [name, line, test]
const has = (S, ...x) => x.every(i => S.got[i]), nFam = (S, f) => ITEMS.filter(i => i.fam === f && S.got[i.id]).length;
const bag = (S, p) => S.folk[p] ? S.folk[p].bag : [], anyBag = (S, f) => PEOPLE.some(p => f(bag(S, p.id)));
const DEEDS = [
  ['Fire hazard','Three houses are gone. You sold what burned them.', S => S.news.hot >= 3],
  ['The insurance company has questions','Ten fires. One shop.', S => S.news.hot >= 10],
  ['Matchmaker','Three engagements, all caused by panic buying.', S => S.news.pretty >= 3],
  ['Human resources','You sold a person. They seemed fine with it.', S => S.sold.Person],
  ['Full circle','You sold one customer a house and also the thing that burns it down.', S => anyBag(S, b => b.includes('House') && b.some(x => BY[x].tags.includes('hot')))],
  ['Settled','You have proved that the egg came first.', S => has(S, 'Egg', 'Chicken')],
  ['On a roll','Five discoveries in a row.', S => S.best >= 5],
  ['Cheating, surely','Ten discoveries in a row.', S => S.best >= 10],
  ['Man of science','A hundred mixes that did nothing.', S => S.misses >= 100],
  ['Customer service','Ten people have walked out on you.', S => S.lost >= 10],
  ['Regular','One villager has bought ten things from you.', S => anyBag(S, b => b.length >= 10)],
  ['Weather service','Rain, snow, fog, a storm and a rainbow. All your fault.', S => has(S, 'Rain', 'Snow', 'Fog', 'Storm', 'Rainbow')],
  ['Breakfast','Bread, cheese, milk, egg and jam on one shelf.', S => has(S, 'Bread', 'Cheese', 'Milk', 'Egg', 'Jam')],
  ['The ark','Twenty beasts. Nobody has cleaned.', S => nFam(S, 'beast') >= 20],
  ['Town meeting','Fifteen people live on your shelf.', S => nFam(S, 'folk') >= 15],
  ['Open for business','Fifty things sold.', S => S.sales >= 50],
  ['Pillar of the community','Two hundred things sold. The pillar is on fire.', S => S.sales >= 200],
  ['Under the mattress','A thousand coins at once.', S => S.coins >= 1000],
  ['The school called','You sold a weapon to a seven-year-old.', S => bag(S, 'ida').some(x => ['Knife', 'Sword', 'Cannon'].includes(x))],
  ['Crisis of faith','You sold something impossible to a nun.', S => bag(S, 'agnes').some(x => BY[x].tags.includes('magic'))],
  ['Royal family','A king, a queen and a prince with a secret.', S => has(S, 'King', 'Queen', 'Prince')],
  ['Orchestra pit','A violin, a trumpet, a drum and somebody to shout over them.', S => has(S, 'Violin', 'Trumpet', 'Drum', 'Singer')],
  ['Three ways to skin it','You found three ways to make the same thing. Then you found a fourth.', S => ITEMS.some(i => i.rec.filter(k => S.mixes[k]).length >= 4)],
  ['Riddle me this','Five riddles solved. The stranger almost smiled.', S => (S.riddles || 0) >= 5],
  ['The stranger sits down','Fifteen riddles. He has run out of the easy ones.', S => (S.riddles || 0) >= 15],
  ['Cat person','Three cats sold. All three came back on their own.', S => S.sold.Cat >= 3],
  ['Trouble at home','You have a toddler. Hide the crayons.', S => has(S, 'Toddler')],
  ['You did this','There was no goose. Now there is a goose.', S => has(S, 'Goose')],
  ['End times','You have caused the end of the world and it is still Wednesday.', S => has(S, 'Ragnarok')],
  ['It was mud','The whole way down.', S => has(S, "Philosopher's stone")]
];
// Each villager has a story in three requests. `want` lists everything that will do.
const STORIES = {
  anton: { steps: [['I want to bake the biggest loaf this village has seen. First, somewhere hot to put it.', ['Oven', 'Volcano']], ['It has risen. It is blocking the door. I need something that can cut it.', ['Sword', 'Knife', 'Obsidian']], ['We ate for nine days. It deserves a monument.', ['Statue', 'Museum']]], end: "The loaf is remembered every year, on the day nobody could sit down." },
  viggo: { steps: [['I have written the greatest poem in the language. It is in my head. I need something to put it on.', ['Paper', 'Book', 'Newspaper']], ['I read it aloud. They asked if it could be sung instead.', ['Tune', 'Violin', 'Singer', 'Nightingale']], ['Nobody came. I need an audience that cannot leave.', ['Statue', 'Snowman', 'Scarecrow', 'Mummy']]], end: 'He performs every Thursday. The audience has not complained.' },
  ida: { steps: [['Mum says I can have a pet if it is small. She did not say small what.', ['Frog', 'Snail', 'Hedgehog', 'Bat', 'Crab']], ['It is lonely. It needs a bigger friend.', ['Bear', 'Wolf', 'Cow', 'Horse', 'Whale']], ['Mum says no more animals. This is about something that is not on the list of animals. I checked.', ['Dragon', 'Dinosaur', 'Unicorn']]], end: 'Her mother has moved in with an aunt.' },
  gudrun: { steps: [['My ferry sank. It was old. I was steering. I need a new one.', ['Boat', 'Ship']], ['I keep finding land too late. I need to know where it is before I hit it.', ['Lighthouse', 'Map', 'Telescope']], ['They are building a bridge, right over my route. I would like something to live under it.', ['Troll', 'Kraken', 'Goose']]], end: 'The bridge is closed. She says she knows nothing about it.' },
  magnus: { steps: [['There is an election. I need something for my head that says I have already won it.', ['Crown']], ['They ask what I have done for the village. What have I done? Bring me something large.', ['Castle', 'City', 'Lighthouse', 'Bridge']], ['The other candidate is honest. I need somebody who can help with that.', ['Lawyer', 'Thief', 'Witch', 'Fox']]], end: 'He won by one vote more than there are people.' },
  birte: { steps: [['My fourth husband has passed. Something nice for the grave, please. Nothing expensive.', ['Flower', 'Garden', 'Candle']], ['I have met a man. I would like to cook him something from the forest.', ['Mushroom']], ['The fifth one turned out to have money. I need somewhere to keep it.', ['Treasure', 'Castle', 'Key']]], end: 'She is looking again. She is in no hurry.' },
  agnes: { steps: [['The chapel is so quiet. God has not complained, but I have.', ['Bell', 'Trumpet', 'Drum', 'Singer']], ['It worked too well. People came. They expect wine and I have water.', ['Cider', 'Rum']], ['There was somebody in the cellar. White, polite, no feet. I want to know if there are more.', ['Ghost', 'Haunted house', 'Crystal ball']]], end: 'Evensong is at midnight now. Attendance has doubled, depending on how you count.' },
  old: { steps: [['My goat is missing.', ['Goat']], ['That is not my goat. But she is cold, so bring her something to wear.', ['Sock', 'Blanket', 'Wool']], ['My first goat came home. They do not get along. One of them needs a place of her own.', ['Farm', 'House', 'Village', 'Castle']]], end: 'He has three goats now. He does not wish to discuss the third.' },
  holm: { steps: [['My patients do not believe I am a doctor. I need to look like I can read.', ['Glasses', 'Book']], ['One of them got better on his own. I need something that can take the credit.', ['Potion', 'Tea', 'Soup', 'Honey']], ['A real doctor is coming. I need to be further away, quickly.', ['Train', 'Horse', 'Rocket', 'Flying carpet', 'Ship']]], end: 'He was gone for four days. His patients had never been better.' },
  solveig: { steps: [['I can make anything, as soon as you bring me what it is made of.', ['Iron', 'Ore', 'Gold']], ['Somebody has ordered a sword that sings. I have the sword.', ['Tune', 'Nightingale', 'Singer']], ['It sings. It does not stop. I need somewhere deep.', ['Well', 'Sea', 'Volcano', 'Swamp']]], end: 'On quiet nights you can still hear it down there. It is a little flat.' },
  ragnar: { steps: [['I am invited to dinner. They say I cannot bring the axe. What do people bring?', ['Cake', 'Pie', 'Flower', 'Cider', 'Jam']], ['It went well. They laughed. I want to do it again, but so loud that Odin sits up.', ['Party', 'Band', 'Bagpipes', 'Firework']], ['I want to go out the way my fathers went out. But with somewhere to sit.', ['Ship', 'Dragon', 'Ragnarok']]], end: 'He sailed at sunset and was back for breakfast. He had forgotten his pillow.' },
  lund: { steps: [['I have taught the same scale on the same piano for fifty-one years. Bring me any other instrument.', ['Violin', 'Trumpet', 'Drum', 'Bagpipes']], ['The children have no talent. I will take any pupil. Fur is not a problem.', ['Monkey', 'Bear', 'Owl', 'Cat', 'Fox']], ['We are ready. I need a stage and four hundred seats.', ['Opera', 'Castle']]], end: 'The critics wept. One was bitten.' },
  jonas: { steps: [['I am late for school every day. I need something that wakes only me.', ['Clock', 'Bell', 'Chicken']], ['There is a band on the far side of the hill. I want to write and ask if I can join. With what?', ['Ink', 'Paper']], ['They said yes. They asked what I play. I said yes.', ['Drum', 'Violin', 'Trumpet', 'Bagpipes']]], end: 'He is in the band. It turned out to be an echo. They are very good together.' },
  kaja: { steps: [['I am building a thing that goes by itself. It needs to be able to go.', ['Wheel', 'Cart']], ['Now it needs to think. Not a lot. More than the mayor.', ['Robot', 'Clock', 'Owl']], ['It wants to leave. I think we should let it. Straight up.', ['Rocket']]], end: 'It sends postcards. Nobody can place the stamps.' }
};
// Things that happen to the whole village for a while. [what, which things fetch double]
const EVENTS = [['Wedding on Saturday', 'pretty'], ['Cold snap', 'warm'], ['Harvest supper', 'eat'], ['Best shoes on Sunday', 'shiny'], ['Choir contest', 'music'], ['Longest night', 'light'], ['Spring cleaning', 'clean'], ['Something going round', 'heal'], ['Ghost story night', 'scary'], ['Bridge is out', 'travel'], ['Drought', 'drink'], ['Hole in every roof', 'shelter'], ['Prank week', 'trouble'], ['Full moon', 'magic'], ['Baby boom', 'sleep'], ['Birthday week', 'sweet'], ['Everybody is lonely', 'pet'], ['Building fever', 'build']];
DEEDS.push(
  ['The end, for one of them', 'You saw one villager through to the end of their story.', S => Object.values(S.folk).some(f => f.step >= 3)],
  ['The whole street', 'Seven stories finished. You are in most of them.', S => Object.values(S.folk).filter(f => f.step >= 3).length >= 7],
  ['Every last one of them', 'Everybody here has had their ending. Some of them have asked for another.', S => Object.values(S.folk).filter(f => f.step >= 3).length >= 14],
  ['Insurance job', 'You sold the fire and then you sold the new house.', S => Object.values(S.folk).some(f => f.home === 'new')]
);
const ALONG = { any: ['You need that yourself. You put it back under the counter.', 'There is only the one, and you carried it all the way here.'] };
SAY.story = ['{X}. Yes. That is exactly it.', '{X}! I will tell you how it goes.', 'That will do it. Come and see.'];
SAY.notit = ['Nothing wrong with the {x}. It is not what I need.', 'Did you listen to any of that?', 'The {x} will not get me out of this.'];
// The second half of a picky request
const ALSO = { build: 'It has to hold up a roof.', warm: 'It should be warm, too.', drink: 'And I want to be able to drink it.', light: 'It must shine.', clean: 'And I need to be cleaner afterwards.', scary: 'And it should frighten my brother.', loud: 'And make it loud.', pretty: 'And it has to look nice.', travel: 'And it has to get me out of here.', shelter: 'And I want to live in it.', eat: 'And I want to be able to eat it.', pet: 'And it has to like me.', sleep: 'And I should fall asleep from it.', sharp: 'And it must be sharp.', write: 'And it should leave something in writing.', heal: 'And it should be good for me.', shiny: 'And it has to glitter.', magic: 'And it must be impossible.', sweet: 'And sweet, please.', music: 'And I want to be able to dance to it.', trouble: 'And it should annoy somebody.' };
function newDeeds(S) { S.deeds = S.deeds || {}; const o = DEEDS.filter(d => !S.deeds[d[0]] && (d[3] === '*' || (d[3] || 'home') === (S.place || 'home')) && d[2](S)); o.forEach(d => { S.deeds[d[0]] = 1; S.coins += 25; }); return o; }
const sheetPrompt = s => `Create one image: a sprite sheet of 32 separate game icons in a strict grid, 8 columns by 4 rows, landscape 3:2, at the largest size you can make.

Style: old painted tin toys. Chunky, simple shapes in glossy enamel paint, flat strong colours, one small highlight at the upper left, slightly darker shading at the lower right, a thin dark navy outline (#14284f) around each object. Every icon must be readable at 60 pixels. All 32 must look like they came from the same toy box, with the same line weight, the same light and the same viewing angle.

Background: one perfectly flat solid magenta (#FF00FF) everywhere, with no gradient, no texture and no shadow on it. Do not use magenta or hot pink inside any icon.

Layout: each icon is centred in its own cell, fills about 70 percent of it, and never touches or crosses into another cell. No text, no letters, no numbers, no grid lines, no frames, no borders.

The icons, left to right, top row first:
${ITEMS.slice(s * 32, s * 32 + 32).map((it, n) => (n % 8 ? '' : `Row ${n / 8 + 1}:\n`) + `${n % 8 + 1}. ${it.name}: ${it.look}`).join('\n')}

Check before you finish: exactly 32 icons, 8 per row, 4 rows, in this order.${s ? '\n\nI have attached the first sheet. Match its style exactly.' : ''}`;
const SHEETS = Array.from({ length: ITEMS.length / 32 }, (_, s) => sheetPrompt(s));
if (typeof module !== 'undefined') module.exports = { MANY, ALONG, has, nFam, plant, deepen, sheetPrompt, ITEMS, BY, R, FAM, FAMS, START, CRATES, WANTS, AFTER, PEOPLE, SAY, SHEETS, TAGNAME, key, AFTER2, RIDDLES, DEEDS, newDeeds, STORIES, EVENTS, ALSO };
