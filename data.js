// All content lives here. One item per line:
// name | family | colour | second colour | what it is good for | recipes | line | what the icon shows
// Order is the icon order, 32 lines to a sheet. Only ever add at the end: saves and icons depend on it.
const RAW = `
Earth|earth|#8a5a34|#5f3a1f|build||Garden soil, sifted.|a round clod of brown soil with one small stone in it
Water|water|#3f9fe0|#1f6fb5|drink,clean|Fire+Ice,Fire+Snow,Sun+Ice,Sun+Snow,Fire+Snowman,Sun+Snowman|Well water, by the pail. A little hard for washing wool.|a single fat drop of blue water
Fire|fire|#f4772a|#ffc93c|warm,light,scary,hot||For the stove or the lamp, and never for the pocket.|a single orange and yellow flame
Air|air|#cfe6f2|#8fb9d1|heal||Hill air, for weak chests. Much the same as what's outside the door.|a pale blue curl of breeze
Mud|earth|#6f4a2c|#4a2e18|build|Earth+Water,Water+Dust,Rain+Earth,Rain+Dust,Water+Clay|Earth, spoiled by water. Sold wet, by the bucket.|a shiny brown splat of wet mud
Steam|air|#dfeaf0|#a9c0cc|warm,clean|Water+Fire,Fire+Rain|Will open a gummed envelope without tearing it.|a white puff rising in three wisps
Dust|earth|#c9ad84|#9c7f58|trouble|Earth+Air,Sand+Wind,Stone+Wind,Earth+Wind|Household dust, fine grade, from under the bed upstairs.|a small loose heap of beige dust with specks floating off
Smoke|air|#8d949c|#5d646c|scary|Fire+Air|Birch smoke, for herring. Open a window before you open the jar.|a dark grey rolling column of smoke
Lava|fire|#e8431f|#ffb02e|warm,light,scary,hot|Earth+Fire,Stone+Fire|Keeps a stone room warm for a week without any wood.|a glowing orange puddle with cracked black crust
Stone|earth|#8f979e|#636b73|build|Earth+Earth,Lava+Water,Lava+Air,Lava+Wind|Field stone, flat on one side, for walls and doorsteps.|a single smooth grey boulder
Clay|earth|#c07a52|#8f5232|build|Mud+Earth,Mud+Dust,Mud+Stone|Potter's clay from the river bank, takes a thumbprint very well.|a lump of orange-brown clay with a thumbprint
Brick|craft|#c4472f|#8c2c1c|build|Clay+Fire,Mud+Fire,Mud+Sun,Clay+Sun|By the hundred, some of them chipped.|one red brick at an angle
Person|folk|#e9b48f|#3b6fb0|pet|Clay+Air,Clay+Wind,Clay+Lightning|Handmade, one of a kind, with a little clay still behind the ears.|a small standing man in a blue jumper, arms at his sides
Cloud|air|#f1f6fa|#b9cfdd|sleep|Water+Air,Air+Steam,Steam+Wind,Steam+Steam|Soft, white and about the shape of a sheep.|one plump white cloud
Rain|water|#5d9fd0|#dfeaf0|drink,clean|Cloud+Water,Cloud+Cloud,Cloud+Steam|Soft water for washing hair, delivered mostly on washing days.|a small grey cloud dropping five blue drops
Lightning|fire|#ffd23c|#f29a1f|loud,light,scary,hot|Fire+Cloud,Cloud+Storm,Fire+Storm,Lava+Cloud|Very bright and very quick. Not to be kept under a tree.|a single fat yellow lightning bolt
Sand|earth|#ecca84|#c79d52|build|Stone+Air,Stone+Water,Stone+Sea,Earth+Sun|The sack's got a hole in it, so walk home quickly or bring one of your own.|a neat cone of yellow sand
Glass|craft|#bfe6ea|#6db7c2|pretty,build,sharp|Sand+Fire,Sand+Lava,Sand+Lightning,Sand+Sun|Second quality.|a clear pale blue pane of glass with one corner chipped
Sea|water|#1f78c1|#7cc8ee|travel,scary,clean|Water+Water,Rain+Rain,Water+Rain,Water+Salt|By the bucket. The rest can be collected.|a curling blue wave with a white crest
Salt|food|#f6f8fa|#b8c4cf|eat|Fire+Sea,Lava+Sea,Sea+Sun|Coarse, by the pound.|a small open bowl heaped with white salt
Wall|craft|#b9543c|#e2d6c6|build,shelter|Brick+Brick,Stone+Brick,Clay+Brick,Wood+Wood|Brick wall, straight and sound, chest high to a grown man.|a short section of red brick wall
House|craft|#d8463a|#f6f1e6|shelter,warm|Person+Wall,Wall+Wall,Brick+Person,Person+Wood,Wall+Wood,Brick+Wood,Wall+Window|Dry and roomy, though there's a draught in the hall that we've looked for and never found.|a small red wooden house with a white door and one chimney
Wind|air|#a9d5e6|#5e9fb8|loud,travel|Air+Air|Westerly, and good for drying the washing.|three bold blue swirling gusts
Mountain|earth|#7d8896|#f4f7fa|scary,travel|Stone+Stone,Stone+Earth,Stone+Lava|Granite with snow on the top, to be collected by the buyer.|one sharp grey mountain with a snow cap
Ice|water|#bfe4f5|#7fbcdc|drink|Water+Wind,Sea+Wind,Water+Snow|Lake ice, in sawdust.|a clear blue block of ice
Snow|water|#ffffff|#a8cfe6|pretty|Cloud+Ice,Rain+Ice,Cloud+Mountain,Rain+Mountain|White, light and dry. Doesn't keep indoors.|one large white six-armed snowflake
Island|earth|#e8c776|#3f9f5a|travel|Sea+Earth,Sea+Sand,Sea+Mountain|Sea on every side. Post comes once a month, weather allowing.|a tiny round island with one palm tree and a ring of water
Bottle|craft|#4f9d74|#2f6d4d|drink|Air+Glass,Glass+Wind,Water+Glass|Green glass with a cork, used. Washed twice, but smell it first.|an empty green glass bottle with a cork
Ash|earth|#a7a9ab|#6f7275|write|Fire+Dust,Lava+Person,Fire+Paper,Fire+Wood,Fire+Tree,Fire+Forest|For soap, by the pail.|a soft grey pile of ash with one glowing ember
Sun|sky|#ffc928|#f28c1a|light,warm,hot|Fire+Fire,Fire+Lava,Lava+Lava|Very large fire, best looked at through smoked glass.|a round golden sun with short triangular rays
Rainbow|sky|#e8453c|#3f8fe0|pretty,magic|Rain+Sun,Water+Sun,Glass+Sun,Cloud+Sun|Full set of colours. Pot not included.|a small thick rainbow arch ending in two little clouds
Pot|craft|#b8653f|#7c3f24|drink|Clay+Person,Clay+Clay,Clay+Lava|Holds about a gallon.|a round brown clay cooking pot with two handles
Seed|plant|#b98a4a|#5fae4a|eat||No name on the packet. The captain says it's only asleep.|one brown seed with a tiny green sprout
Grass|plant|#62b34a|#3a7f2e|sleep|Earth+Seed,Mud+Seed,Dust+Seed,Water+Seed|By the armful, for bedding.|a tuft of bright green grass
Tree|plant|#3f9a48|#8a5a34|shelter,build|Rain+Seed,Grass+Seed,Forest+Seed,Seed+Time|Young tree, knee high. Your grandchildren can have the use of it.|one round leafy green tree with a brown trunk
Flower|plant|#e8507a|#ffd23c|pretty|Sun+Seed,Sun+Grass,Rainbow+Seed,Rainbow+Grass,Rain+Grass|One is enough for a buttonhole. For an apology we'd advise a dozen.|one red flower with a yellow centre and two leaves
Wheat|plant|#e9b93f|#b88320|eat|Person+Seed,Farmer+Seed,Farmer+Grass,Sun+Farm|Shake the sheaf well before you take it indoors, on account of the mice that live in it.|three golden ears of wheat tied together
Flour|food|#f7efe0|#cdb896|eat|Stone+Wheat,Wind+Wheat,Pot+Wheat,Hammer+Wheat|Fine and white, stone-ground.|an open cloth sack of white flour
Dough|food|#f0d9ab|#cfae74|eat|Water+Flour,Rain+Flour,Flour+Milk,Flour+Egg,Water+Wheat|Still rising. Use a bowl twice as big as you think.|a soft round ball of dough with a finger dent
Bread|food|#d98f3e|#9a5a1f|eat|Fire+Dough,Sun+Dough,Lava+Dough,Oven+Dough|White loaf, baked today. Yesterday's at half price.|a crusty golden loaf with three slashes
Wood|plant|#a9703f|#74461f|build,warm|Tree+Lightning,Tree+Person,Tree+Wind,Tree+Knife,Forest+Person|Birch, well seasoned.|two cut logs with visible rings
Boat|craft|#d8463a|#f6f1e6|travel,shelter|Sea+Wood,Water+Wood,Sea+Tree,Wood+Bath|Small red rowing boat with oars and a bucket for bailing.|a small red rowing boat with two oars
Paper|craft|#fbf7ec|#cfc4a6|write|Water+Grass,Wood+Knife,Wood+Rain,Tree+Ink+x|Write your letter on one side and save the other for fish.|a single sheet of cream paper with one curled corner
Apple|food|#d8342b|#4f9a3a|eat,heal,sweet|Sun+Tree,Tree+Flower,Farmer+Tree,Garden+Tree,Tree+Snake|Red eating apples. Some have worms, and we can't see which.|one shiny red apple with a leaf
Cider|food|#e6a02e|#8a4f1a|drink,sleep,booze|Bottle+Apple,Apple+Apple,Apple+Time|Last autumn's, still cloudy, and stronger than it looks.|a wooden mug of golden cider with foam
Tea|food|#b9702e|#f6f1e6|drink,warm,heal,sleep|Flower+Pot,Grass+Pot,Flower+Steam,Grass+Steam,Flower+Water|Pour on boiling water and wait until things look a little better.|a white cup of brown tea with steam
Cactus|plant|#3f9a5a|#256b3c|sharp|Sand+Seed,Sand+Tree,Sand+Flower,Desert+Seed,Desert+Flower|Suits people who forget to water things.|a round-armed green cactus in sand
Forest|plant|#2f7f42|#1f5a30|scary,shelter|Tree+Tree,Seed+Tree,Grass+Tree|Mostly spruce. Tell them at home before you go in.|a tight group of three dark green fir trees
Egg|beast|#f6ead6|#cfb892|eat|Chicken+Chicken,Bird+Nest,Chicken+Nest|Break it into a cup first. We can't see from the outside how fresh it is.|one large speckled cream egg
Bird|beast|#3f8fe0|#ffb02e|pet,loud,music|Air+Egg,Wind+Egg,Tree+Egg,Forest+Egg,Nest+Egg|Hang the cage by a window, and cover it up at night if you like to sleep in the morning.|a small round blue bird with an orange beak
Fish|beast|#f28c3a|#c4532a|eat,pet|Water+Egg,Sea+Egg|From today's boat. Tomorrow we sell it for the cat.|one orange fish seen from the side
Snake|beast|#6fae3a|#d8c23a|scary,pet|Grass+Egg,Sand+Egg,Desert+Egg,Egg+Rope|Quite harmless when it has eaten. Lift it just behind the head.|a coiled green snake with yellow stripes
Chicken|beast|#f8f3ea|#d8342b|eat,loud,pet|Farm+Egg,House+Egg,Farm+Bird,House+Bird,Wheat+Bird|White hen and steady layer, somewhat younger than the egg.|a plump white hen with a red comb
Sheep|beast|#f4f1ea|#3a3f48|pet,sleep,warm|Cloud+Grass,Cloud+Farm,Farm+Wool,Goat+Wool|Easily mistaken for a cloud at a distance, but sound on its legs.|a round fluffy white sheep with a black face
Wool|craft|#f1e7d6|#c9b48f|warm|Person+Sheep,Sheep+Knife,House+Sheep,Farmer+Sheep,Grass+Sheep|Undyed yarn, in balls, warm even when it's wet.|a ball of cream wool yarn with a loose end
Wolf|beast|#79838f|#4c545e|scary,loud|Forest+Sheep,Forest+Dog,Forest+Night,Dog+Moon,Person+Moon|Sold as a large dog, very fond of sheep.|a grey wolf sitting, head slightly down
Dog|beast|#c98a4a|#7c4f24|pet,loud|Person+Wolf,House+Wolf,Bread+Wolf,Family+Wolf|Answers to most names if you have bread in your hand.|a happy brown dog sitting with its tongue out
Cat|beast|#e89a3f|#a85f1f|pet,sleep,sharp|House+Fish,House+Milk,Fish+Milk|Orange house cat, good mouser, has a way of coming back to the shop.|an orange cat sitting upright, looking bored
Milk|food|#ffffff|#a9c7e0|drink,sleep,heal|Pot+Sheep,Bottle+Sheep,Pot+Goat,Pot+Cow,Person+Cow,Bottle+Cow|Ewe's milk, rather thick. Shake the bottle.|a glass bottle full of white milk
Cheese|food|#f7c83c|#d1951f|eat|Salt+Milk,Sun+Milk,Mountain+Milk|Firm yellow cheese, sold by weight, holes not charged for.|a yellow wedge of cheese with holes
Bee|beast|#ffc928|#2b2b33|sharp,loud,scary|Air+Flower,Flower+Bird,Flower+Beehive,Garden+Beehive|Keep the lid on until you are well inside the garden, then take it off by the flowers.|a fat striped bee with small wings
Honey|food|#f0a41f|#b8700f|eat,heal,sweet|Flower+Bee,Pot+Bee,Bottle+Bee,Person+Beehive,Pot+Beehive|Taken from the hive late in the evening, when the bees had gone in for the night.|a clay jar of golden honey with a drip running down
Blanket|craft|#3f6fb0|#f1e7d6|warm,sleep|Wool+Wool,Wool+House,Wool+Person,Wool+Sheep|Thick wool blanket, blue, wide enough for one and a half.|a folded blue blanket with cream stripes
Candle|craft|#f6ead6|#f4a02a|light,warm,pretty|Rope+Beehive,Fire+Beehive,Wool+Beehive|Beeswax, six to the pound.|a lit cream candle in a small brass holder
Ore|metal|#6b6f78|#d99a3f|build||The captain let us have this very cheap. We ought to have asked why before he sailed.|a rough dark rock with orange metal veins
Iron|metal|#8b98a5|#5c6773|build|Ore+Fire,Ore+Lava,Ore+Oven,Ore+Volcano,Ore+Stone+x|Best Swedish.|a dull grey iron ingot
Knife|metal|#c3ced8|#74461f|sharp|Stone+Iron,Person+Iron,Fire+Iron|Sold as a cheese knife.|a small kitchen knife with a wooden handle
Sword|metal|#c9d4de|#c79d2e|sharp,scary|Iron+Knife,Knife+Knife,Hammer+Knife,Iron+Iron|Sharp on both sides, with its name engraved just under the hilt.|a short straight sword with a gold hilt
Bell|metal|#d9a02e|#96691a|loud,shiny,music|Iron+Cow,Iron+Goat,Iron+Sheep,Iron+Cat+x|Brass hand bell that carries as far as the river.|a round golden hand bell
Hammer|metal|#7b8793|#a9703f|build,loud|Wood+Iron,Tree+Iron,Viking+Iron,Lightning+Iron|Medium weight.|a sturdy hammer with a wooden handle
Rust|metal|#b85a2a|#7c3414|trouble|Rain+Iron,Water+Iron,Sea+Iron|No use known.|a corroded orange-brown bent iron gear
Gold|metal|#ffc928|#d1901a|shiny,pretty|Rainbow+Pot,Sun+Ore,Rainbow+Ore,Iron+Philosopher's stone|Found in a pot at the end of a rainbow. Weighed without the pot.|a stack of two gleaming gold bars
Ring|metal|#ffcf3f|#d8342b|shiny,pretty|Person+Gold,Family+Gold,Hammer+Gold,Diamond+Gold|One size, fits nobody. Can be altered while you wait.|a gold ring with a red stone
Crown|metal|#ffc928|#c02942|shiny,pretty|Gold+Gold,Ring+Gold,Ring+Ring|Second-hand. Fits most heads with a little padding.|a gold crown with red velvet inside
King|folk|#c02942|#ffc928|loud,shiny|Person+Crown,Village+Crown,Viking+Crown,Knight+Crown|Needs a horse.|a short stout king with a red cloak, crown and white beard
Knight|folk|#9aa7b4|#c02942|scary,sharp,shiny|Person+Sword,Iron+King,Sword+King,Person+Horse,Sword+Horse|Full armour, stiff in the knees, oil can supplied.|a small knight in grey armour with a red plume
Soap|craft|#f3b7c6|#d97f98|clean|Ash+Milk,Water+Ash,Flower+Bath|Pink soap that lasts a good deal longer if you don't leave it lying in the water.|a pink bar of soap with three bubbles
Book|craft|#2f6fb0|#f6f1e6|write,sleep|Paper+Paper,Person+Paper,Paper+Ink|Second-hand. The corner's turned down near the beginning and the rest looks new.|a thick closed blue book with a ribbon
Ink|craft|#22264a|#4f5a9a|write|Bottle+Ash,Rain+Ash,Bottle+Kraken|Black. Stains oak.|a small square ink bottle with a feather pen
Firework|fire|#e8453c|#ffd23c|loud,pretty,light,trouble,hot|Fire+Rainbow,Lightning+Rainbow,Fire+Star,Fire+Party|Light the end with the string on it, and then go and stand over there with the others.|a red paper rocket with a lit fuse and yellow stars
Moon|sky|#e8ecf2|#aab4c4|light,sleep,pretty||The captain brought it in a crate without any papers and won't say where he got it.|a pale crescent moon with small craters
Star|sky|#ffe066|#f2a01f|light,pretty,shiny|Fire+Night,Sun+Night,Moon+Night,Fire+Moon|Small from here, but very bright and entirely genuine.|one chunky five-pointed golden star
Night|sky|#28357a|#f0e6b0|sleep,scary|Air+Moon,Cloud+Moon,Earth+Moon,House+Moon,Sun+Moon|Delivered daily, free.|a dark blue rounded patch of night sky with a moon and four stars
Dream|spirit|#b78fe0|#ffd0e6|sleep,magic|Person+Night,Sheep+Night,Blanket+Night,Book+Night|Take lying down. Teeth lost in it are put back by morning.|a lilac thought bubble with a tiny golden door in it
Clock|metal|#d9a02e|#f6f1e6|write,loud|Iron+Time,Wheel+Time,Gold+Time,Bell+Time|Brass alarm clock, very loud, a little ahead of the church.|a round brass alarm clock with two bells
Owl|beast|#9a6b3f|#ffd23c|pet,write|Bird+Night,Bird+Moon,Bird+Book,Egg+Night|Barn owl, good for mice, asleep during opening hours.|a brown owl with large yellow eyes
Ghost|spirit|#eef4fa|#a9bfd6|scary,magic,trouble||One crate, sold as empty, colder than it ought to be.|a small white sheet ghost with two dark eyes
Wizard|folk|#5a4fb0|#ffd23c|magic|Person+Star,Book+Star,Book+Ghost,Person+Potion,Person+Crystal ball|Good for broken things. Write down what it was before he starts.|an old wizard in an indigo robe and pointed hat with a long beard
Witch|folk|#2f7f5a|#28243a|magic,scary,heal,trouble|Cat+Wizard,Cat+Potion,Cat+Night,Grandmother+Potion,Person+Gingerbread house|Cures warts, by appointment with the cat.|a cheerful witch in a dark green dress and wide black hat
Dragon|beast|#3f9a5a|#f4772a|scary,warm,loud,travel,magic,trouble,hot|Fire+Snake,Lava+Snake,Snake+Gold,Volcano+Egg|Heats a whole castle on about a cow a week.|a small round-bellied green dragon breathing a little flame
Golem|folk|#b07a55|#7fd6c4|magic,build,scary,pet|Clay+Ghost,Stone+Ghost,Brick+Ghost,Iron+Ghost|Think about how you put it when you give him an order, because he will do it.|a blocky clay golem with glowing teal eyes
Potion|spirit|#3fb58a|#c6f2de|heal,magic,drink,sleep,booze|Witch+Pot,Bottle+Ghost,Witch+Bottle,Wizard+Bottle,Wizard+Pot|One spoonful at bedtime. We can't say what more would do.|a round flask of bubbling teal liquid with a cork
Haunted house|spirit|#54507a|#ffd23c|scary,shelter,magic|House+Ghost,House+Witch,Castle+Ghost,Ruin+Ghost|Large house at a low rent, furnished, with company.|a crooked purple-grey house with glowing yellow windows
Phoenix|beast|#f4552a|#ffd23c|magic,warm,light,hot|Fire+Bird,Ash+Bird,Sun+Bird,Lava+Bird|Red, the size of a hen. Line the basket with tin.|a red and gold bird with flaming wings spread
Quicksilver|metal|#d5dee8|#8f9fb2|magic,shiny|Gold+Moon,Iron+Potion,Gold+Potion|Liquid metal for barometers, in a bottle with a very good cork.|a rounded wobbling blob of liquid silver with two small droplets
Philosopher's stone|spirit|#e0243f|#ffd23c|magic,shiny,heal|Potion+Quicksilver,Phoenix+Quicksilver|Turns iron into gold. The inside is mud.|a faceted glowing red gem held in a small golden claw
Swamp|earth|#5c6b3a|#3d4a25|scary|Mud+Water,Mud+Rain,Mud+Mud,Mud+Sea|Soft ground, good for frogs, and there's a boot in it somewhere that we can't get out.|a murky green puddle with two bubbles and three reeds
Fog|air|#c3ccd4|#94a1ad|scary|Earth+Cloud,Cloud+Sea,Cloud+Swamp,Smoke+Cloud|Low cloud, sold as fog, clears by mid-morning.|a low flat bank of pale grey fog in three layers
Geyser|water|#6fc3ea|#8f979e|warm,clean,loud|Steam+Stone,Steam+Earth,Steam+Mountain,Water+Volcano|Stand back on the hour.|a jet of blue water shooting out of a small grey rock mound
Volcano|earth|#6b5148|#f4552a|scary,warm,hot,loud|Mountain+Fire,Mountain+Lava,Island+Fire,Island+Lava|Best admired from the next island along.|a dark brown cone volcano with orange lava running down
Obsidian|earth|#2c2f42|#6a6f96|sharp,pretty|Lava+Rain,Lava+Ice,Lava+Snow|Volcano glass, black and very sharp, sold in a cloth.|a glossy black jagged shard of volcanic glass
Statue|craft|#c6ccd2|#959fa9|pretty,pet|Stone+Person,Stone+Knife,Stone+Hammer,Stone+King|Head and shoulders of a gentleman in stone, nose repaired.|a grey stone bust of a man on a small plinth
Snowman|folk|#ffffff|#f28c3a|pet|Person+Snow,Snow+Snow,Family+Snow,Toddler+Snow|Keep outdoors. No guarantee after March.|a snowman of two balls with a carrot nose and a red scarf
Family|folk|#e9b48f|#c9252d|loud,pet|Person+Person,Person+House,Person+Village|Sold as a set. The small ones will need new shoes by autumn.|a mother, a father and a small child holding hands
Village|craft|#d8463a|#7fbf8a|shelter|House+House,House+Family,Family+Family,Farm+Farm|A few houses round a well, with one good shop.|three small red and white houses huddled together
City|craft|#5f7ea8|#c3d3e6|loud,shelter,travel|Village+Village,House+Village,Brick+Village,Wall+Village|Large village with paved streets, where nobody waves.|a tight cluster of four tall blue and grey city buildings
Window|craft|#bfe6ea|#a9703f|light,build|Glass+Wall,Glass+House,Glass+Brick,Glass+Wood|Cleaned on the inside.|a white four-pane window with a small sill
Glasses|craft|#2b2f55|#bfe6ea|write|Glass+Glass,Glass+Book,Person+Glass,Glass+Paper|Try them on out in the yard, and see if you can count the leaves on the tree.|a pair of round black spectacles
Bath|craft|#f7f9fb|#5d9fd0|clean,warm,heal|Water+Pot,Rain+Pot,Water+Soap,Water+Person,House+Geyser|Enamelled bath on feet, a little rust round the plug.|a white claw-foot bathtub full of bubbles
Oven|craft|#b9543c|#ffb02e|warm|Fire+Wall,Fire+House,Fire+Brick,Lava+Brick,Brick+Pot|Brick oven, takes a dozen loaves at a time. We don't deliver it.|a red brick dome oven with fire in the opening
Well|craft|#8f979e|#3f9fe0|drink,clean|Water+Wall,Water+Village,Water+Rope,Water+Coin|Good deep well with a new rope, but coins thrown in can't be refunded.|a round stone well with a wooden roof and a bucket
Bridge|craft|#a7a9ab|#5d9fd0|travel,build|Wall+Sea,Brick+Sea,Rope+Wood,Island+Wall,Island+Island|Wide enough for a cart, with a low wall for leaning on.|a short grey stone arch bridge
Lighthouse|craft|#f7f9fb|#c9252d|light,shelter|Sea+House,House+Island,House+Sun,Sea+Candle,Fire+Harbour|Red and white tower with a lamp that has to be filled by hand.|a red and white striped lighthouse with a yellow beam
Desert|earth|#ecca84|#f28c1a|travel,warm|Sand+Sand,Dust+Sand,Dust+Sun|Fine sandy beach, very large, with the sea still to come.|three rolling orange sand dunes under a tiny sun
Mirage|air|#a9d5e6|#ecca84|magic|Person+Desert,Water+Desert,Air+Desert,Steam+Desert,Sun+Desert|Cold water, as seen from a distance. Can't be delivered.|a wavy see-through palm and pool floating over sand
Avalanche|water|#eef6fb|#7d8896|scary,loud|Mountain+Snow,Mountain+Ice,Snow+Bell,Snow+Drum,Snow+Trumpet|One mountainside of snow, all at once. Please don't ring the shop bell.|a roaring wave of snow and grey rocks tumbling down
Storm|air|#55637f|#ffd23c|loud,scary|Cloud+Wind,Lightning+Wind,Rain+Lightning,Rain+Wind,Cloud+Lightning|Take in the washing before you open it.|a black storm cloud with a lightning bolt and slanted rain
Tornado|air|#79838f|#4c545e|travel,scary,loud|Storm+Wind,Storm+Storm,Storm+Air,Wind+Wind|House removals, contents included. We can't promise the address.|a grey spinning funnel tornado
Moss|plant|#6fae3a|#8f979e|sleep|Stone+Grass,Stone+Seed,Grass+Statue,Grass+Fog+x|By the square foot, for roofs.|a grey stone covered in soft green moss
Mushroom|plant|#d8342b|#f6ead6|eat,magic|Seed+Swamp,Tree+Swamp,Forest+Rain,Moss+Rain,Forest+Swamp|Red with white spots. We think it's the right sort, but ask at home before you eat it.|a red toadstool with white dots
Potato|plant|#c79a5b|#8f6a38|eat|Seed+Farm,Earth+Farm,Earth+Farmer|Keep in the dark, and take the eyes out before boiling.|one lumpy brown potato
Chips|food|#ffc93c|#c9252d|eat|Potato+Fire,Potato+Oven,Potato+Knife,Potato+Lava,Potato+Salt|Hot, in paper, salt on. Buy one each.|a red paper cone of golden chips
Soup|food|#e08a3a|#f6f1e6|eat,warm,heal,drink|Pot+Potato,Pot+Chicken,Pot+Mushroom,Pot+Fish,Water+Potato,Water+Mushroom|Thick orange soup, made from what there was.|a white bowl of orange soup with a spoon
Rope|craft|#c9a36a|#8f6a38|build,travel|Grass+Grass,Wheat+Wheat,Grass+Wheat|Best hemp, by the fathom. Goes down easier than it comes up.|a neat coil of brown rope
Farm|craft|#c9252d|#e9b93f|eat,shelter|House+Grass,House+Wheat,Wheat+Village,House+Farmer,House+Cow|Sold with the animals, who'll want feeding before it's light.|a red barn with white doors and a small golden field
Farmer|folk|#e9b48f|#4f7fb0|eat,loud|Person+Farm,Family+Farm,Person+Wheat|He can tell you if it will rain, but only when he has looked at the sky himself.|a farmer in a straw hat and blue dungarees holding a pitchfork
Scarecrow|craft|#d9a84a|#7c4f24|scary|Wheat+Wood,Wheat+Blanket,Farm+Statue,Farmer+Bird|Straw on a pole, in a gentleman's coat with one button gone.|a scarecrow with a sack head and a brown hat on a wooden cross
Garden|plant|#62b34a|#e8507a|pretty|Flower+Flower,Flower+House,Flower+Village,Grass+Village|Wants weeding.|a small white picket fence with red and yellow flowers behind it
Frog|beast|#5fae4a|#2f7f42|pet,loud,magic|Egg+Swamp,Mud+Egg,Fish+Swamp,Prince+Witch|Keep damp. Has been kissed once, with no result.|a round green frog with big eyes
Duck|beast|#f7f9fb|#ffb02e|eat,pet,loud|Water+Bird,Sea+Bird,Bird+Bath,Water+Chicken|White duck, lays in the reeds, needs at least a ditch.|a white duck with an orange beak
Penguin|beast|#2b2f55|#f7f9fb|pet|Bird+Ice,Bird+Snow,Egg+Ice,Egg+Snow,Duck+Snow|Stout seabird in evening dress, for unheated rooms only.|a chubby black and white penguin with orange feet
Bear|beast|#8a5a34|#5f3a1f|scary,warm|Forest+Honey,Mountain+Honey,Forest+Beehive,Wolf+Honey|Brown bear, asleep since October. Put the honey away before he wakes.|a big brown bear sitting upright
Goat|beast|#d9d2c4|#8f979e|eat,trouble,pet|Mountain+Sheep,Mountain+Grass,Mountain+Farm,Sheep+Trouble|Has eaten the receipt, so there are no returns.|a cream goat with curved grey horns and a beard
Pig|beast|#f2a9a0|#d97f78|eat,pet,loud|Mud+Farm,Swamp+Farm,Mud+Farmer|Young sow with a good appetite, cleaner than she looks.|a round peach coloured pig with a curly tail
Cow|beast|#f7f9fb|#3a3f48|eat,loud,pet|Grass+Farm,Farm+Milk,Grass+Milk,Farmer+Milk|Dagros, four years old, two pails a day, kicks on the left.|a white cow with black patches and a bell
Horse|beast|#9a6331|#4a2e18|travel,pet|Farm+Cart,Farm+Knight,Grass+Cart,Wheat+Cart|Strong and willing, but she shies at a thin white bag that blows about in the field.|a brown horse standing with a dark mane
Whale|beast|#3b6fb0|#c3d3e6|scary,travel|Fish+Sea,Fish+Mountain+x,Fish+Island,Cow+Sea,Fish+Fish|Very large fish. Measure your pond first.|a blue whale with a spout of water
Shark|beast|#7d8f9f|#f7f9fb|scary,sharp|Sea+Wolf,Fish+Wolf,Fish+Trouble,Fish+Vampire|Smooth grey fish. Has to be fed from a boat, preferably a high one.|a grey shark with a toothy grin
Crab|beast|#d8463a|#a42f25|sharp,eat,pet|Sand+Fish,Sea+Knight,Fish+Knight|One large claw, one small, and good eating in both.|a red crab with raised claws
Snail|beast|#c98a4a|#e9d9a8|pet|Rain+Garden,Water+Garden,House+Snake|Small brown snail with own house, ordered last spring.|a snail with a brown spiral shell
Hedgehog|beast|#8a6a4a|#e9d0a8|sharp,pet|Cactus+Pig,Cactus+Cat,Cactus+Dog|Eats slugs. Handle with gloves.|a small round hedgehog with brown spines
Bat|beast|#54507a|#2b2f55|scary|Bird+Umbrella,Bird+Haunted house,Night+Haunted house,Bird+Vampire|Hangs in the loft by day. Leave a window open at dusk.|a purple-grey bat with spread wings
Nest|craft|#a9703f|#bfe4f5|shelter|Grass+Bird,Tree+Bird,Wood+Bird,Grass+Duck,Bird+Bird|One careful owner.|a twig nest with three pale blue eggs
Beehive|craft|#e9b93f|#b7791f|sweet|Bee+Bee,Wood+Bee,House+Bee,Tree+Bee,Bee+Honey|Straw hive, fully occupied, for the far end of the garden.|a golden dome beehive with a small dark entrance
Pie|food|#d98f3e|#8f2f3a|eat,sweet|Apple+Dough,Dough+Chicken,Apple+Flour,Apple+Oven,Dough+Mushroom|Let it cool before you cut it, but not on the windowsill, where we've lost several.|a golden pie with a lattice crust and steam
Pizza|food|#f2b13f|#d8342b|eat|Dough+Cheese,Bread+Cheese,Cheese+Oven,Cheese+Fire|Hot cheese on flat bread, half price, as half of it has gone missing.|one slice of pizza with cheese strings and red sausage
Sock|craft|#c9252d|#f7f9fb|warm|Snow+Wool,Ice+Wool,Wool+Family,Blanket+Knife,Grandmother+Wool|Red wool with white stripes, left foot, and there was another one when it came in.|one red knitted sock with white stripes
Ship|craft|#8a5a34|#f7f9fb|travel,shelter|Boat+Boat,Wind+Boat,Wood+Boat,Boat+Blanket,Sea+Boat|Needs a large crew, one of whom should be allowed to steer.|a wooden sailing ship with two white sails
Harbour|craft|#a9703f|#3f9fe0|travel,loud|Boat+House,Boat+Village,Ship+Village,Ship+City,Boat+Wall|Smells at low tide.|a wooden pier with a crane and a small boat
Viking|folk|#d9772b|#79838f|scary,loud,travel,trouble|Person+Boat,Sword+Ship,Boat+Sword,Boat+Knight,Boat+Hammer|Says he's come to trade. Keep the silver in the back.|a red-bearded viking with a round shield and a plain iron helmet
Umbrella|craft|#3f6fb0|#ffd23c|shelter|Rain+Blanket,Person+Rain,Rain+Mushroom|Not for use in wind.|an open blue umbrella with a wooden handle
Kite|craft|#e8453c|#3f8fe0|pretty,travel|Paper+Wind,Paper+Air,Rope+Paper,Blanket+Wind,Paper+Storm|Paper on sticks, with a ball of string. Keep away from trees.|a red and blue diamond kite with a tail of bows
Map|craft|#f0dca8|#c9252d|travel,write|Earth+Paper,Island+Paper,Sea+Paper,Mountain+Paper|Hold it with the harbour at the bottom, and the shop is the cross near the middle.|an unrolled parchment map with a red cross and a dotted path
Newspaper|craft|#e9e9e4|#55637f|write,loud|Paper+Village,Paper+City,Book+Village|Last week's, without page four. The goat is continued on page four.|a folded newspaper with grey lines and one picture block
Sugar|food|#ffffff|#cfe6f2|sweet,eat||White lump sugar, loose. Please don't mention it to the crew.|a small stack of three white sugar cubes
Caramel|food|#d98b2b|#9a5a1f|sweet,eat|Fire+Sugar,Lava+Sugar,Oven+Sugar,Sun+Sugar,Pot+Sugar|Suck, don't chew. We can't be held responsible for fillings.|two golden caramel squares, one with a wrapper
Jam|food|#c02942|#f6f1e6|sweet,eat|Apple+Sugar,Pot+Apple,Garden+Sugar,Apple+Honey|Red jam, which is all we can tell you about it, because the label came off in the damp.|a glass jar of red jam with a checked cloth lid
Ice cream|food|#ffd0c0|#d98f3e|sweet,eat|Sugar+Ice,Sugar+Snow,Milk+Snow,Milk+Ice,Sugar+Snowman|Must be eaten in the shop or on the doorstep.|a waffle cone with one white and one strawberry red scoop
Cake|food|#f6ead6|#c9252d|sweet,pretty,eat|Sugar+Dough,Sugar+Flour,Sugar+Egg,Sugar+Bread,Sugar+Wheat|Cream cake, one slice gone. Nobody has asked what the occasion is.|a cream layer cake with strawberries and one slice missing
Candyfloss|food|#bfe4f5|#f7f9fb|sweet,pretty,eat|Sugar+Cloud,Sugar+Wind,Sugar+Wool,Sugar+Sheep,Sugar+Air|Sugar and air on a stick, washes out of hair with warm water.|a big pale blue swirl of candyfloss on a stick
Dentist|folk|#f7f9fb|#3f9fe0|scary,heal|Person+Sugar,Person+Caramel,Family+Sugar,Toddler+Sugar|Painless, he says, and done while you wait.|a dentist in a white coat holding a small round mirror
Gingerbread man|folk|#b06a32|#f7f9fb|sweet,pet,eat|Person+Dough,Person+Cake,Snowman+Cake,Snowman+Dough,Golem+Sugar|Keep a hand on him.|a smiling gingerbread man with white icing buttons
Gingerbread house|craft|#a9602c|#c9252d|sweet,shelter,eat|House+Cake,House+Sugar,Wall+Cake,Village+Sugar,House+Gingerbread man|If the door is open and it smells of baking, go home.|a gingerbread house with white icing on the roof and red sweets
Rum|food|#8a4a1f|#4f9d74|drink,warm,sleep,heal,booze,trouble|Sugar+Bottle,Sugar+Boat,Sugar+Ship,Sugar+Cider,Sugar+Harbour|For cleaning wounds, one bottle to each wound.|a dark brown squat bottle with a red wax seal
Wheel|craft|#a9703f|#5c6773|travel,build|Wood+Hammer,Wood+Ring,Stone+Ring|Oak spokes, iron rim. Put a stone behind it on hills.|a wooden cart wheel with eight spokes
Cart|craft|#a9703f|#c9252d|travel|Wood+Wheel,Wheel+Wheel,Horse+Wheel,Wood+Horse|Goes behind the horse.|a small wooden cart with two wheels
Train|metal|#2f6fb0|#c9252d|travel,loud|Cart+Steam,Iron+Steam,Cart+Iron,Wheel+Steam,Wheel+Iron|Third class only, leaves when there's steam.|a small blue steam locomotive with a red front
Mirror|craft|#c9dbe8|#d9a02e|pretty,shiny|Glass+Queen,Glass+Iron,Night+Window,Glass+Quicksilver|The spots are in the glass, so there's no need to go and wash your face again.|an oval hand mirror with a gold frame
Coin|metal|#ffc928|#b97d10|shiny|Gold+King,Gold+Village,Gold+City,Gold+Paper|Can be exchanged in this shop for other coins.|one big gold coin with a crown stamped on it
Treasure|metal|#8a5a34|#ffc928|shiny,trouble,pretty|Coin+Coin,Island+Gold,Island+Coin,Island+Map,Pirate+Map,Dragon+Gold|Chest of mixed coins, wet at the bottom, owner unknown.|an open wooden chest full of gold coins
Key|metal|#d9a02e|#96691a|trouble|House+Iron,Castle+Iron,Iron+Treasure|Old brass key for a lock we can't place at the moment.|an old brass key with a round handle
Cannon|metal|#3a3f48|#a9703f|loud,scary,trouble|Iron+Firework,Iron+Volcano,Iron+Ship,Ore+Firework,Castle+Firework|Black iron, off a ship. We believe it's empty, but point it away from the shop anyway.|a black cannon on a wooden carriage
Castle|craft|#a7b0ba|#c9252d|shelter,shiny,pretty|Wall+King,House+King,Wall+Crown,House+Crown,Wall+Knight|A great many rooms and one toilet, north wing damp.|a grey stone castle with two towers and red flags
Queen|folk|#7a2f4c|#ffc928|shiny,pretty|Flower+King,Ring+King,Flower+Crown,Grandmother+Crown|Runs the whole country, as the king only signs.|a queen in a deep red dress with a gold crown
Prince|folk|#3b6fb0|#ffc928|pretty,shiny|King+Frog,Frog+Queen,King+Queen,King+Family,King+Toddler|Well brought up, but still has a taste for flies.|a young prince in a blue coat with a small crown and a green tint to his cheeks
Telescope|craft|#d9a02e|#2b2f55|travel|Glasses+Glasses,Star+Glasses,Moon+Glasses,Glasses+Ship|Brass, on a stand. Don't point it at windows after dark.|a brass telescope on a small tripod
Tune|air|#ffd23c|#c9252d|music||Hum it quietly, or the whole street will have it by evening.|one fat golden double music note
Singer|folk|#c02942|#e9b48f|music,loud|Tune+Person,Tune+Queen,Tune+Family,Tune+Farmer|Soprano. Needs honey and a quiet room beforehand.|a singer in a red dress with arms spread and mouth open
Nightingale|beast|#a87a4a|#f6ead6|music,pet|Bird+Tune,Duck+Tune,Egg+Tune,Nest+Tune,Bird+Singer|Small and brown, sings best when people are in bed.|a small brown bird singing with an open beak
Drum|craft|#c9252d|#f6ead6|music,loud|Pot+Tune,Hammer+Tune,Cow+Tune,Lightning+Tune|Calfskin on a red frame, goes slack in wet weather.|a red drum with a cream skin and two sticks
Violin|craft|#a9602c|#5f3a1f|music,pretty,loud|Wood+Tune,Tree+Tune,Forest+Tune,Rope+Tune|New strings. Allow ten years before you have people in to listen.|a brown violin with its bow
Trumpet|metal|#ffc928|#c98a1a|music,loud|Gold+Tune,Iron+Tune,Bell+Tune,Knight+Tune,Wind+Tune|Not to be tried out in the shop.|a shiny gold trumpet
Bagpipes|craft|#3f7a4f|#c9252d|music,loud,scary|Sheep+Tune,Pig+Tune,Goat+Tune,Goose+Tune|Fill the bag before you start. The noise it makes at first is quite normal.|green and red tartan bagpipes with three brown pipes
Lullaby|air|#a9bfe0|#28357a|music,sleep|Night+Tune,Blanket+Tune,Milk+Tune,Moon+Tune,Toddler+Tune|For small children, to be sung slowly and more than once.|a soft blue music note wearing a nightcap
Band|folk|#5a4fb0|#ffb02e|music,loud|Singer+Drum,Singer+Singer,Drum+Violin,Drum+Trumpet,Singer+Violin,Tune+Tune|For hire by the evening, if they're still together.|three tiny musicians with a drum, a horn and a fiddle
Opera|craft|#8f1f3a|#ffc928|music,loud,sleep|Singer+House,Singer+Castle,Singer+King,Band+Castle,Singer+City|Long, sung all the way through, and she dies at the end.|a small theatre stage with red curtains and gold trim
Party|spirit|#e8453c|#3f8fe0|music,loud,trouble|Village+Tune,House+Band,Village+Band,Family+Cake,Cider+Family,Cake+Candle|From eight o'clock. Bring a chair.|a striped party hat with streamers and confetti
Comet|sky|#bfe4f5|#f28c1a|light,scary,pretty|Star+Ice,Star+Wind,Star+Stone,Star+Snow,Star+Mountain|Comes by about once in a hundred and fifty years, so have a look at it while you can.|a glowing pale blue comet with an orange tail
Northern lights|sky|#3fb58a|#5a4fb0|pretty,light,magic|Night+Rainbow,Night+Ice,Night+Lightning,Night+Snow,Star+Rainbow|Best on a cold night with the lamp out and a hat on.|green and violet curtains of light over a dark blue hill
Rocket|metal|#f7f9fb|#c9252d|travel,loud,hot|Moon+Firework,Firework+Ship,Firework+Train,Firework+Star,Firework+Cart|Large firework with a door and one seat. Stand it upright.|a white rocket with red fins and a flame below
Astronaut|folk|#f7f9fb|#3f6fb0|travel|Person+Rocket,Viking+Rocket,Family+Rocket|White suit, glass helmet and a stone he won't sell.|a small astronaut in a white suit with a gold visor
Alien|folk|#7fd06a|#2f7f42|scary,magic|Egg+Moon+x,Egg+Star,Rocket+Egg,Star+Frog,Moon+Frog|Has come a long way and would like to speak to the cow.|a green alien with three eyes and little antennae
Trouble|spirit|#3a3f48|#e8431f|trouble,scary||Crate found open. Lid kept: it says DO NOT, then scratches, then one brown thumbprint.|a small dark scribbled cloud with two mischievous orange eyes
Thief|folk|#3a3f48|#f7f9fb|trouble,scary|Person+Trouble,Key+Trouble,House+Trouble,Night+Trouble,Person+Treasure|Count your change and then check your pockets.|a thief with a black mask, striped shirt and a sack
Pirate|folk|#c9252d|#3a3f48|trouble,scary,travel|Boat+Trouble,Ship+Trouble,Sea+Trouble,Ship+Thief,Rum+Ship|Good for the money, once he's found where he buried it.|a pirate with a black hat, eye patch and a grin
Troll|folk|#7a8f5a|#5c6b3a|scary,trouble,magic|Trouble+Mountain,Trouble+Stone,Trouble+Bridge,Trouble+Forest,Trouble+Swamp|Takes a toll at the bridge. The bridge is the council's.|a big mossy green troll with a large nose and a club
Goose|beast|#f7f9fb|#f28c3a|loud,trouble,scary,pet|Bird+Trouble,Duck+Trouble,Chicken+Trouble,Egg+Trouble|Keep the gate shut and don't turn your back on it when you go in with the bucket.|an angry white goose with an open orange beak
Fox|beast|#e87a2a|#f7f9fb|trouble,pet|Dog+Trouble,Farm+Trouble,Chicken+Thief,Dog+Thief|Not to be kept with hens, whatever it says.|an orange fox sitting with a white-tipped tail
Monkey|beast|#8a5a34|#e9c9a0|trouble,pet,loud|Tree+Trouble,Tree+Toddler,Forest+Toddler,Tree+Thief|Lively brown monkey, quick with hats.|a brown monkey hanging by one arm
Toddler|folk|#ffd23c|#3f8fe0|trouble,loud,scary,pet|Trouble+Family,Family+Milk,Family+Night|Go and look if it's been quiet for more than a minute.|a small child in yellow pyjamas holding a crayon
Lawyer|folk|#2b2f55|#c3ced8|trouble,write,loud|Paper+Trouble,Book+Trouble,Paper+Thief,Book+Thief|Charged by the hour, so keep your question short.|a lawyer in a dark suit with a briefcase
Tax|craft|#d9d2c4|#c9252d|trouble,write,scary|Trouble+King,Trouble+Coin,Trouble+Gold,Trouble+Crown,Lawyer+Coin|Due on the first of November. Pay late and they take a cow.|a long paper form with a red stamp and a coin clipped to it
Kraken|beast|#7a3f8f|#4f2a63|scary,trouble|Whale+Trouble,Rope+Whale,Sea+Dragon,Sea+Snake|Arms as long as the quay. Boats go out at their own risk.|a violet octopus monster with raised tentacles
Time|sky|#c9b48f|#5a4fb0|write||The box was sealed when it came in, and we can't say how much there is left in it.|a golden spiral with small clock ticks around it
Hourglass|craft|#d9a84a|#ecca84|write|Sand+Time,Glass+Time,Desert+Time,Bottle+Time,Sand+Clock|Runs for about an hour, a little less in dry weather.|a wooden hourglass with yellow sand
Fossil|earth|#c9ad84|#8f7a58|scary|Fish+Time,Snail+Time,Crab+Time,Dinosaur+Time,Stone+Dinosaur|Snail in stone, very old, found at the top of a hill.|a beige rock with a spiral shell fossil in it
Dinosaur|beast|#5fae4a|#c79d2e|scary,loud|Fossil+Egg,Time+Dragon,Time+Egg,Time+Snake,Fossil+Chicken|Large lizard with claws. Related to the hen, if you go far enough back.|a small friendly green tyrannosaurus with tiny arms
Grandmother|folk|#b9a6c9|#7a2f4c|warm,eat,pet,heal|Time+Person,Time+Family,Time+Queen,Family+Sock,Time+Toddler|Comes with her own chair and a low opinion of what you've been eating.|a tiny grandmother with a grey bun, shawl and knitting needles
Ruin|craft|#b0aa9c|#6fae3a|scary,pretty|House+Time,Castle+Time,Wall+Time,City+Time,Castle+Cannon,House+Cannon|Former castle, roof gone, good view from the dining room.|two broken stone columns overgrown with ivy
Diamond|metal|#bfeaf5|#5fb0d0|shiny,pretty,sharp|Time+Stone,Time+Ash,Time+Mountain,Time+Ore|Used to be coal.|a large pale blue cut diamond
Butterfly|beast|#f28c1a|#2b2f55|pretty,pet|Bee+Rainbow,Garden+Rainbow,Garden+Air|Caterpillar, after some alterations, in orange and black.|an orange and black butterfly with open wings
Mummy|folk|#e9dcc0|#8f7a58|scary|King+Time,Desert+King,Desert+Queen,King+Fossil|Keep dry, and don't read the writing on the lid aloud.|a mummy wrapped in cream bandages with one eye showing
Old cheese|food|#a89a5a|#5f8f5a|eat,scary|Time+Cheese,Time+Milk,Cheese+Swamp,Cheese+Moss,Fossil+Cheese|Reduced. Most of the rind is mould and so is most of the middle.|a brown and green mouldy cheese with stink lines
History|craft|#7a4a2c|#d9a02e|write,sleep|Time+Book,Time+Newspaper,Time+Paper,Time+Map,Ruin+Book|Many volumes in calf. One is missing, and the next goes over most of it again.|a thick old brown book with a gold clasp and torn pages
Museum|craft|#e6e0d2|#c9252d|write,sleep|Fossil+House,Statue+House,Mummy+House,Statue+City,Fossil+City|Old things under glass. Some of the labels are guesses.|a white classical building with columns and red banners
Tomorrow|spirit|#ffb98a|#5a4fb0|magic,sleep|Time+Sun,Time+Dream,Time+Night,Time+Lullaby,Hourglass+Dream|To order only, deposit required.|a sun rising out of a small purple cloud behind a door
Robot|folk|#9aa7b4|#ffb02e|pet,loud,scary|Person+Clock,Lightning+Golem,Iron+Golem,Clock+Golem|Strong and tireless, but beeps if you forget to oil its neck.|a boxy grey robot with a yellow light on its head
Genie|folk|#3f8fe0|#ffc928|magic,trouble|Ghost+Desert,Ghost+Treasure,Ghost+Rum|Used to live in a small round box, and will answer if you say its name and speak up.|a blue genie with a gold armband rising from an oil lamp
Crystal ball|spirit|#b9a6e0|#d9a02e|magic,light,pretty|Glass+Wizard,Glass+Ghost,Glass+Dream,Glass+Witch,Mirror+Ghost|Shows what's coming, upside down and rather small.|a violet crystal ball on a gold stand
Flying carpet|craft|#8f1f3a|#ffc928|travel,magic|Blanket+Wizard,Blanket+Genie,Blanket+Witch,Desert+Blanket|Red wool. Sit in the middle and hold on to the fringe.|a red carpet with gold tassels floating with a curl
Unicorn|beast|#f7f9fb|#b78fe0|magic,pretty,travel,pet,heal|Rainbow+Horse,Wizard+Horse,Dream+Horse|Feed as for a horse. Mind the point.|a white unicorn with a golden horn and lilac mane
Mermaid|folk|#3fb58a|#e87a2a|music,magic,pretty|Fish+Person,Fish+Singer,Fish+Queen,Sea+Singer|Sings very well, but you will have to give up the bath for as long as she stays.|a mermaid with orange hair and a green tail
Vampire|folk|#2b2f55|#c9252d|scary,magic|Bat+Person,Bat+Ghost,Bat+King,Bat+Castle,Bat+Wizard|Comes after dark and pays well. You have to ask him in first.|a pale vampire in a black cape with a red lining
Ragnarok|spirit|#e8431f|#2b2f55|scary,loud,trouble,hot|Wolf+Tomorrow,Viking+Dragon,Viking+Tomorrow,Dragon+Kraken,Viking+Time|On the day the wolf eats the sun, the shop will be open until six.|a dark wolf head biting a burning orange sun
The other sock|lost|#e0503c|#f7f9fb|warm||Found down behind the tub together with a good many others, and none of them match.|one red and white striped wool sock with a hole in the toe, standing up by itself
The other half|lost|#f2b84b|#c9252d|eat||Cold, but still the better half.|the other half of a round pizza, a clean straight cut down one side
The other boot|lost|#ffc928|#d99a10|||Left boot, yellow rubber, full of swamp.|one single yellow rubber boot with mud on the sole
Page four|lost|#efe6cf|#55637f|write||GOAT FOUND, it says. Continued on page five.|one loose yellowed newspaper page with a torn edge and a small drawing of a goat
The receipt|lost|#f7f3e6|#8fb9d1|write||One shop. One helper, handmade. No returns.|a long curling paper receipt with bite marks out of the side
The roof|lost|#c9252d|#8c2c1c|shelter||Red tiles and beams, a bit salty, back from the seaside.|a small red tiled house roof with no house under it, with two little wings of dust
A brilliant thought|lost|#ffe08a|#8fb9d1|magic||Write it down at once, it won't keep.|a light bulb with small legs, tiptoeing away
Eight lives|lost|#8fb9d1|#5d7fb5|pet||All from the same cat, to be fed separately.|three pale blue see-through ghost cats sitting on top of each other
The quiet|lost|#cfe6f2|#1e4aa8|sleep||If you lift the lid a little you won't hear it.|a glass jar with a cork lid, empty except for a soft pale blue glow
A reflection|lost|#bfe6ea|#2b2f55|pretty||Gentleman in evening dress. He hasn't seen it himself.|an oval hand mirror with an elegant caped figure in it, waving
The point|lost|#c3ced8|#c9252d|sharp||Small and sharp, from the middle of a very long speech.|one big steel arrowhead with a small red target behind it
Yesterday|lost|#e9d9b0|#8a5a34|sleep||Slightly used.|a torn off calendar page, a little burnt at the corner, with a small orange sunset on it
The way back|lost|#8a5a34|#62b34a|travel||A good deal shorter than the way there, same road.|a wooden signpost with one arrow that bends round and points back
Eyebrows|lost|#6b4226|#3a2418|||One pair, singed at the ends, still raised.|two thick brown bushy eyebrows floating in the air, raised, a little smoke at the tips
The right word|lost|#f7f9fb|#5a4fb0|||Found on the tip of a tongue, slightly bitten.|a white speech bubble with one small glowing golden heart shape inside it
An oar|lost|#c98a4a|#1f6fb5|||Single oar, sound, for a boat that goes in circles.|one wooden oar with a blue painted blade
The extra vote|lost|#f7f9fb|#1e4aa8|||Filled in with a very neat hand. There's no such voter in the village.|a folded white ballot paper with one neat blue cross on it, sticking out of a small box
Ring number one|lost|#ffc928|#b97d10|||Plain gold, the first of several, and the only one she looked for when it was lost.|a thin plain gold wedding ring, a little scratched, on a scrap of brown paper
An unanswered prayer|lost|#f7f9fb|#b78fe0|||Came back marked not known at this address.|a small white envelope with two tired little wings and a red stamp
The third goat|lost|#c3ced8|#79838f|||In good health, and strictly speaking the second goat.|a small grey goat with one crooked horn, looking offended
A diploma|lost|#f7f3e6|#c9252d|||Signed and stamped, to be collected by the gentleman in person.|a rolled paper diploma with a red ribbon and a cobweb on it
The singing sword|lost|#c3ced8|#3f9fe0|||Sings when drawn, and knows all the verses.|a sword standing on its point with a small open singing mouth on the blade, dripping water
A pillow|lost|#f7f9fb|#c9252d|||Goose down, with a small ship sewn in one corner. Wash by hand.|a small white pillow with a red viking ship embroidered on it
A piano key|lost|#f7f9fb|#cfd8e0|||White, from an upright piano, and it's the note that's been missing from the tune.|one single long white piano key
An hour of sleep|lost|#2b2f55|#ffe08a|||The good one, from just before it gets light.|a dark blue night cap with a yellow star on the tip, curled round a small clock face
A milk tooth|lost|#ffffff|#cfe6f2|||Very small, very white, with a little caramel on it.|one small shiny white tooth
The last screw|lost|#c3ced8|#8b98a5|||The one left over when the rest was finished.|one single shiny steel screw
Five minutes|lost|#f3e6c0|#1e4aa8|||From the day in 1887 when a man said he would only be gone for this long.|a yellowed paper note on a nail with a small round clock face drawn on it
Two cups|lost|#1e4aa8|#f7f9fb|||A pair, one of them worn thin and the other washed every day but never drunk from.|two blue and white enamel cups side by side, one chipped and one like new
A wet brush|lost|#1e4aa8|#c98a4a|||Blue paint, still wet, from putting one name in front of another.|a paint brush dripping fresh cobalt blue paint
A small clay hand|lost|#c8744a|#8a4a2a|||First attempt, thumb on the wrong side, later ones better.|a small child-sized hand made of reddish clay, standing up on its wrist, with visible fingerprints
Sundry|lost|#8a5a34|#1e4aa8|||Shopkeeper, went down for some string.|a kind old man with a white moustache, round glasses, a flat cap with a cobweb on it, a blue apron and a ball of string in his hand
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
  ['Seed', 40, 'Whatever\'s in there hardly weighs a thing and is fast asleep.'],
  ['Egg', 140, 'One side of it is warm and moves a little when you lean on it.'],
  ['Sugar', 280, 'A line of ants goes in at one corner and comes out fatter at the other.'],
  ['Ore', 480, 'It took the whole crew to get it up from the boat with a stop at every corner on the way.'],
  ['Tune', 750, 'The captain hums whenever he stands near it.'],
  ['Moon', 1250, 'There\'s light coming out between the boards, enough to read by.'],
  ['Trouble', 1900, 'The whole crate smells of herring and it says DO NOT on the lid, with the rest scratched off and a brown thumbprint next to it.'],
  ['Time', 2700, 'It was already standing on the quay when the boat came in with it.'],
  ['Ghost', 3700, 'You\'d think it was empty if it didn\'t sigh when you leave the room.']
];
ITEMS.forEach(i => { if (i.fam === 'lost') i.depth = 10; }); // these are never mixed, see below.js
deepen(START, CRATES);

// What people ask for, in their own words.
const WANTS = {
  build:['Bricks, planks, whatever you\'ve got most of, because the wind\'s had my wall down again.','I need materials for a shed that\'ll spoil the view next door.'],
  warm:['I\'m soaked through. Have you got anything warm?','My feet have been cold all winter and stamping doesn\'t do a thing.'],
  drink:['Could I get a drink? I\'ve walked over from the next valley.','Anything wet will do.'],
  light:['I\'m not going back down to my cellar in the dark after what moved in there.','I got dressed in the dark and these are my wife\'s trousers. Have you got a light for the bedroom?'],
  clean:['Yes, that smell\'s me, sorry. I\'m here about soap.','A pig sat on me and I\'d like to wash.'],
  scary:['Have you got anything horrible that would fit in a bed without being seen?','I want something in my pear tree that\'ll send those children home crying.'],
  loud:['Give me the loudest thing you have, please, for a man who sleeps like a log and has to be up at five.','Could I be louder than the rest of my family, just while we\'re eating?'],
  pretty:['It\'s our anniversary. It was, I mean. Have you got anything pretty?','Could you find me something nice for the windowsill that faces the road?'],
  travel:['How far away can I get by tonight?','What\'s the way to abroad? I\'ve told them I\'ll be there all next week.'],
  shelter:['Somewhere to live, please, until the roof\'s mended. The storm\'s had it off again.','It\'s been all right under the cart, but what would a proper roof cost?'],
  eat:['I haven\'t had any breakfast.','I\'ve got guests coming and one turnip to give them.'],
  pet:['A pet, please. A quiet one.','I\'d like an animal to look after in the evenings.'],
  sleep:['I haven\'t slept for a week.','What do you give a baby that won\'t sleep? Nothing strong. Well, what\'s the strongest?'],
  sharp:['Don\'t ask, but what have you got that cuts?','I need to get through a thick rope before the tide comes in.'],
  write:['If I\'d written it down I\'d know what I came for.','Paper, please, for a very rude note to my landlord.'],
  heal:['Do you have anything for a knee that hurts every time it\'s going to rain?','I licked something in the forest and I could do with some medicine for my tongue.'],
  shiny:['Give me something that shines more than my sister\'s necklace.','I want to look rich. Only from a distance, so it doesn\'t have to be real gold.'],
  magic:['Is there anything magic in the back, or is it only what\'s on the counter?','I\'ll need a miracle by Thursday.']
};
// What goes wrong after a sale: bought tag -> [new want, what they say, village news]
const AFTER = {
  hot:['shelter','You never said a word about the {x}, and it\'s burnt my house down. Where am I supposed to live?','burned down a house'],
  booze:['heal','My head. What do you have for the morning after the {x}?','caused a headache'],
  pet:['eat','I\'m starving. I can\'t say no to the {x}, so it\'s had my breakfast and my dinner.','emptied a pantry'],
  scary:['pet','People don\'t come round any more with the {x} there, so I\'ve been thinking of a pet.','scared off the guests'],
  loud:['sleep','I can\'t sleep with the {x} going on all night and it\'s worse with the window shut.','kept the street awake'],
  sharp:['heal','What\'ll close a cut I got from the {x}?','caused a small accident'],
  shiny:['sharp','They took my {x} while I was asleep. I want something sharp by the bed from now on.','was stolen'],
  magic:['write','I know how this sounds, but I\'d like to write down what the {x} says to me.','said something strange'],
  travel:['eat','The whole time I was away with the {x} I was thinking about what I\'d eat when I got back.','took someone abroad'],
  shelter:['light','I\'ve moved into the {x} and it\'s very nice, what I could see of it before it got dark.','got a new tenant'],
  pretty:['shiny','We seem to be engaged after I gave her the {x}. Do you have a ring, or anything that looks like one?','started an engagement'],
  build:['clean','I\'ve been building with the {x} and I\'m filthy. Where can I wash?','became a shed'],
  light:['clean','I\'ve seen my kitchen by the {x}. How can people live like that? I need soap.','revealed a filthy kitchen'],
  clean:['warm','I\'m freezing. The {x} got me clean, and wet, and then I walked all the way here.','got someone clean'],
  sleep:['loud','I\'d better have something loud to wake me, because the last time I had the {x} I slept for three days.','put someone out for three days'],
  heal:['travel','Where can I go? I\'m well again after the {x} and I can\'t sit still.','cured someone'],
  write:['travel','I\'ve been reading with the {x} about places that have the sea on both sides and I\'d like to go and see one of them.','gave someone ideas'],
  eat:['drink','The {x} went down the wrong way. Water, please.','was eaten in one sitting'],
  warm:['drink','It\'s got so warm at home with the {x} that I could drink a well.','made someone sweat'],
  drink:['travel','We leave in the morning. The voyage I agreed to when I\'d had the {x}, that one, and I\'ve nothing to travel in.','led to a rash promise']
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
  miss:['They just sit there next to each other on the tray and nothing comes of it.','Hm, I thought I heard a little cough there, but no.','They lay there until you gave up and took them apart again.','Did you see, it fizzed a bit! No, that was all.','No, nothing at all.','You\'ve stirred it both ways round now. I don\'t think stirring is what\'s missing.'],
  no:['{X}? No, that\'s no use to me for this, I\'m afraid.','I\'m going to pretend I never heard you say {x}.','I ask you a simple question and you come at me with the {x}?','{X}. Well, it\'s interesting, but it won\'t help me.','That doesn\'t help me at all, I\'m sorry to say. Could you have another look along the shelf?'],
  ok:['Yes, that\'ll do. What do I owe you?','Oh, thank you.','The {x}? I wasn\'t expecting that, but yes, it might just work.','{X}! Of course. How stupid of me.','Could you put some paper round it, please?','Go on, then, I\'ll take it.'],
  far:['{X}? You can\'t get that round here! I\'ll pay four times what you\'re asking.','I don\'t know a single person who\'s got one of those. I\'d pay four times over for it.','You must\'ve gone a long way to get hold of the {x}! I\'ll give you four times the price.','{X}? I\'ve only ever heard of it in a song and I\'d gladly pay a lot more than you\'re asking.','{X}! A real one? I\'ll pay well over the price!','I\'d give four times the price to have it in my window, if it came with you on the boat.'],
  first:['{X}! Don\'t sell it to anyone else, I\'ll pay double.','{X}! Where on earth did you get that? I\'ll pay double!'],
  love:['{X}! You do know what I like, don\'t you?','Oh, I love it, I love it, here, just take the whole purse!'],
  hate:['{X}, of all things. I\'ll take it, but you\'re only getting half.','I can\'t stand the sight of it, but I suppose it works. You can have half.'],
  bye:['I\'ll go and try the other shop, then.','Sorry, I can\'t wait any longer.','Never mind, it seems to have sorted itself out while I was waiting.','Oh, forget it! I\'ll just go home and be disappointed there.'],
  abroad:['You brought that home with you, didn\'t you? It won\'t mix with anything here in the village.','We haven\'t got anything here that goes with that. You\'d have to be back where you got it.','I leaned right in and there was nothing to see. That\'s not from round here, is it?','I think you have to be in the right harbour for that one.']
};
const PLUS = {
  build:['I\'d like some stone, quite a lot of it, without the council hearing about it.','Stone would do, or good planks. There\'s only half a bridge left down by us.','We\'ve run out of bricks for the new room.'],
  warm:['It\'s so cold at ours that my soup froze while I was looking for the spoon.','How do you keep warm in a house where you can see your own breath in bed?','There\'s a wind out there that goes straight through a coat.'],
  drink:['That salted fish has made me so thirsty I can hardly talk.','What comes in the biggest cup?','I have to drink to a man I can\'t stand tonight. What have you got that goes down quickly?'],
  light:['We need a light in the hall where I keep shaking hands with the coat stand.','A light for the stairs, please, I always miss the bottom one.','I need something to read by in the evenings.'],
  clean:['How do you get a shirt clean that\'s been on all winter?','When the goat gets up and leaves because you\'ve sat down next to her, it\'s time for a wash.','I\'ve been in the dung heap up to here. Soap, water, I don\'t care which.'],
  scary:['I\'d like to frighten a salesman who won\'t take no for an answer.','I want people a bit scared of me. Only in church, so that they\'ll move up and let me sit down.','My brother says nothing scares him. I\'d like to borrow the worst thing you\'ve got.'],
  loud:['Have you got anything really loud? They can\'t hear the choir from the back of the church.','What\'s louder than a man who\'s always right? I\'ve got an argument with him tonight.','I want them to hear me on the other side of the fjord.'],
  pretty:['My mother-in-law\'s coming and she looks at everything. I want something pretty for her to look at first.','What would look nice in a kitchen that\'s been painted brown by mistake?','She has to forgive me by six. What\'s the prettiest thing you\'ve got?'],
  travel:['I\'ve met all the people here now. How do I get somewhere else?','What\'s the fastest way home from here? I said I\'d be right back and that was in 1887.','I\'m on my way to the coast. My horse won\'t go past the gate and I\'m not walking.'],
  shelter:['We need a new roof, or a new house if that\'s cheaper.','A house, please, a small one.','Somewhere to live, please. I sold my house for a joke and the man\'s moved in.'],
  eat:['Is there anything that isn\'t porridge?','The dog got to my dinner before I did.','I was promised lunch by a man who says he never said it.'],
  pet:['I live on my own out by the lake. A dog would be nice, or just about anything that\'s alive.','I\'ve never had an animal before, so an easy one, please.','I need an animal to blame for the smell.'],
  sleep:['I\'m tired enough, it\'s only that my legs want to go out again the minute I\'ve got into bed.','I can\'t sleep when there\'s a moon. It comes right in on my pillow.','I slept so well in church on Sunday. I\'d like to be able to do it at home.'],
  sharp:['What would go through a cake this hard?','No, don\'t pull, it\'s alive, there\'s a bird stuck in my beard. You\'ll have to cut round it.','I\'m stuck in this jersey and you\'ll have to cut me out, but mind the ear.'],
  write:['Quick, I\'ve had an idea. Have you got anything to write on?','I want it down on paper, every bit of it, because he\'ll only say he never did it.','What\'s the date? And could I have that in writing?'],
  heal:['Is there a cure for backs? I bent down for my shoe and I can\'t get up again.','This wasn\'t green yesterday. Do you have some medicine I could rub on it?','It\'s only the shoulder, I lifted a cow for a bet. The doctor says to rub something on it.'],
  shiny:['What sparkles enough to get you looked at, at a wedding?','They only lend money to people who look rich already. Could I have something shiny, just to walk in with?','What do magpies like?'],
  magic:['Do you have anything that isn\'t possible?','The priest says there\'s no such thing as magic. Have you got some I could show him?','I\'m so angry with him. Can you turn people into newts, or is that just something they say?'],
  sweet:['I\'ve been good all week and I want a cake.','I\'ve got one good tooth left and it wants sugar.','I\'ve got children on my doorstep with a bag open and not a sweet in the house.','It\'s my birthday. I\'m buying myself something sweet and I\'m having it on the way home.'],
  music:['I\'d like some music for the evenings. It\'s very quiet where I live.','I want to dance. What do you have with a bit of a beat to it?','I\'m planning my funeral and I\'ve got as far as the music, if you could show me what there is.','Our choir has gone home to his mother\'s and we need some other music for the service on Sunday.'],
  trouble:['It\'s been very quiet up our way. Do you sell trouble?','He\'s getting married and I wasn\'t asked. What can I bring that\'d ruin it?','Nothing ever happens in our street.','I\'ve got the whole afternoon off and I\'d like to get my brother-in-law into trouble.']
};
Object.keys(PLUS).forEach(t => WANTS[t] = (WANTS[t] || []).concat(PLUS[t]));
Object.assign(TAGNAME, { sweet: 'sweet things', music: 'music', trouble: 'trouble' });
Object.assign(AFTER, {
  sweet:['heal','What do you have for toothache? I ate the whole {x} at once.','cost someone a tooth'],
  music:['loud','I want something louder than the {x}. They\'ve learnt the words upstairs and they sing along.','started a contest'],
  trouble:['clean','The {x} is all over the floor now, and up one wall, and it won\'t wipe off. I only turned my back for a minute.','did exactly what you would expect']
});
// a second way for each story to go wrong: [new want, line, village news]
const AFTER2 = {
  hot:['clean','The {x} has turned my ceiling black and I\'ve got to wash it.','blackened a ceiling'],
  booze:['trouble','The {x} has given me an idea that\'ll need some trouble to go with it.','gave someone an idea'],
  pet:['clean','Does anything get the smell of the {x} out of a carpet?','ruined a carpet'],
  scary:['light','Could I have a light to sleep with? The {x} looks different in the dark.','scared the owner'],
  loud:['travel','They\'ve asked me to take the {x} and go a long way away. How far can I get?','got someone asked to leave'],
  sharp:['build','What do I build a table from if I want it to stand up to the {x}?','went through a table'],
  shiny:['shelter','A house with a door that shuts, please. I\'ve got the {x} and I\'m tired of visitors.','drew a crowd'],
  magic:['scary','I\'ve hinted and hinted that he can\'t borrow the {x}, I think he\'ll have to be scared off.','made a cousin jealous'],
  travel:['warm','I still can\'t feel my toes after the {x}, you never told me how far north it goes.','took someone too far north'],
  shelter:['pet','The {x} is a bit big for me on my own. An animal would help, I think, one that takes up room.','was too big for one person'],
  pretty:['write','They want a speech from me after I gave them the {x} and I haven\'t got a thing to write it on.','made someone cry'],
  build:['sharp','The thing I built with the {x} will have to be cut in half before it\'ll go through the door.','was built indoors'],
  light:['sleep','How do you turn the {x} off at night? I\'ve put a blanket over it and I still can\'t sleep.','kept someone glowing'],
  clean:['pretty','There wasn\'t much under the dirt when the {x} had got it off. I think something pretty would help.','revealed a face'],
  sleep:['eat','I\'d like those four meals now, please, the ones I slept through after the {x}.','caused four missed meals'],
  heal:['trouble','I feel twenty after the {x}. Where do you go for trouble these days?','made someone feel twenty'],
  write:['magic','Without the {x} I\'d never have known that there was such a thing as magic. Let me have some.','raised questions'],
  eat:['sweet','That was good, the {x}. What\'s for dessert?','left room for dessert'],
  warm:['sleep','I nod off in the chair next to the {x}, and then I go to bed and lie awake all night.','made someone drowsy'],
  drink:['clean','What gets the {x} out of a wedding dress? Quickly, please, she hasn\'t seen it yet.','was spilled on a priest'],
  sweet:['loud','The children have found the {x} and if they\'re going to hear me at all I\'ll have to be louder than that.','woke up every child in the street'],
  music:['sleep','I can\'t sleep. It\'s the {x}, it keeps going round in my head.','got stuck in a head'],
  trouble:['shelter','Any roof will do that hasn\'t got the {x} under it.','made someone unwelcome at home']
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
const RIDDLES = {"Clock": "I have never seen it use its two hands to wash its own face.", "Candle": "Every evening it gets a little shorter, so that you can see to eat.", "Egg": "Whoever lives in this small white house has to break the wall to come out, as it was built without a door.", "Sea": "What is never still for a moment, and yet is always in the same place when you come down to look at it?", "Bell": "One pull on the rope, and the whole village knows that it is late for church. What is hanging at the other end?", "Cat": "It believes that you work for it. You bring it fish every day, so I do not see how it could think otherwise.", "Snowman": "By April there is nothing left of him but the hat and the scarf that the children gave him in December.", "Boat": "You sit in it with your back to where you are going. If it is wet inside as well as outside, you will have to swim home.", "Salt": "It was taken out of the sea, and if you were to put it back there it would be gone in a moment.", "Smoke": "Its father has hardly been lit in the stove before it is up on the roof, looking out over the village.", "Bridge": "It stands with one foot on each side of the river and has not taken a step. You are welcome to walk on its back.", "Well": "One person throws a wish down into it, and the next comes with a bucket and wants water from the same place.", "Potato": "In the autumn you dig up a whole family where you buried one of them in the spring.", "Sock": "There were two of them when you put them in the wash. Where does the other one go?", "Key": "Without this small thing and its few teeth you will be sleeping on your own doorstep.", "Glass": "It was sand once. Now one does not see it at all until one has walked into it.", "Book": "Each of those who have opened it will tell you that it was about himself, although it said the same to them all.", "Sheep": "You may be wearing some of it at this moment. They shave it from top to toe every spring.", "Mirror": "If you raise your right hand to greet it, it will raise its left at exactly the same moment.", "Umbrella": "How many of these have you left behind on a train because the sun came out?", "Map": "What has mountains that can be folded, and rivers that do not make your pocket wet?", "Bread": "It has been beaten, left to rise and put into the fire before you have so much as found the butter.", "Fire": "What is it that kept your grandparents warm for a whole winter, and ate their house in one night?", "Wind": "What howls without a mouth, and slammed your door just now without a hand to do it with?", "Rain": "The good and the wicked get equally wet from it, and so does whatever they have hung out to dry.", "House": "What has a mouth that is locked at night, and eyes that are washed in the spring, and people in its stomach?", "Bee": "It goes from flower to flower all summer with a sword at its side. I am told that it can only use it once.", "Nest": "It was built in a tree by a couple without hands, who moved out as soon as the children could fly.", "Snail": "However late it is, and it is always late, it can truthfully say that it has not left home.", "Owl": "Who, it asked, in the middle of the night. I gave my name, and it asked again.", "Moon": "It works at night, and by the end of the month it has nothing left. All the light it has is borrowed.", "Coin": "The king's portrait is on it, and you can have a loaf of bread for him.", "Ghost": "He can walk through any wall in the house. Why he should also want to slam the doors I could not tell you.", "Violin": "One holds it by the neck and draws a stick across it until it weeps.", "Hourglass": "What has two rooms with a narrow door between them, and is turned upside down when all have moved across?", "Crown": "There are better hats against the rain, and lighter ones too. Men have killed their own brothers to wear this one.", "Fog": "It came up from the river in the night and took all the neighbours. By ten in the morning they had been given back.", "Frog": "Who was all tail and no legs as a child, and now sits by the pond and boasts the whole night long?", "Trumpet": "Nothing comes out of this brass thing until you put your lips to it. Then they can hear you in the next village.", "Diamond": "The mountain had to sit on it for a million years before it was fit for a lady's finger.", "Kite": "What flies only for as long as you hold it back?", "Mountain": "One spends the whole day climbing it in order to look back at the place one came from.", "Ink": "With one drop of it on the right piece of paper you can be married for life.", "Goose": "Whose neck is shaped like a question mark, and who hisses when you do not know the answer?", "Star": "It has been up there all day. You will have to wait for dark if you want to see it.", "Dream": "You went to school without your trousers last night, and it did not surprise you. Where can you have been?", "Cheese": "What is sold by weight, although a good part of it is holes?", "Tornado": "It came down from a cloud on one leg, turning all the while, and took the kitchen with it when it left.", "Toddler": "The whole house does as he says, and he cannot yet say his own name. He comes up to about your knee."};
SAY.miss.push('One of them keeps rolling off the tray. I\'d call that a no.','Did it move? No, that was the draught.','You\'ve got the same two things as before, only closer together.','There was a sigh, but I\'m fairly sure that was you.','They get on well enough, but I don\'t think there\'s anything in it for you.','That\'s a pile, what you\'ve made there.','Nope.','The tray\'s gone a bit warm underneath. I wouldn\'t read too much into that.');
SAY.no.push('{X}? They did warn me about this shop and I came in anyway.','{X}? We\'ve got that at home already and it hasn\'t done a thing for this.','You\'re just guessing now, aren\'t you?','{X}? You must have me mixed up with whoever was in before.','No, have another think, I don\'t mind waiting.');
SAY.ok.push('{X}! Oh, that\'s good, that\'s really good, give it here.','I\'ll have that, thanks, and I\'m telling them at home it was my idea.','You should hear what they wanted from me last time for one that was half this size.','Done. Don\'t ask what it\'s for.','That\'s such a silly idea it might actually work.');
SAY.first.push('{X}? That\'s new to me. Shall we say double?','{X}! I thought that was only in stories. Here, you\'re having double for it.');
SAY.love.push('{X}! I take back everything I said about you on the way here.','You remembered what I like! Keep the change, all of it.');
SAY.hate.push('{X}, oh good. You can have half for it, as long as you don\'t expect me to look pleased.','{X}? All right, but I\'m only paying half and you never sold it to me.');
SAY.bye.push('Don\'t worry about it, I\'ll go home and lie down instead.','No, leave it, I\'ll see if I can borrow one.','You\'re busy, I can see that. I\'ll come back another day.','Do you know, I\'ve stood here so long I can\'t remember what I came in for.');
SAY.plain = ['Here\'s double for {x}, just to save me the trouble of going out and finding it for myself.', '{X}? I was standing in some on my way here. Never mind, have double for it.', 'I could\'ve got {x} outside for nothing, I suppose. Here\'s double for your trouble all the same.'];
SAY.riddle = ['{X} is what I was thinking of. There are not many people who get that one.','{X}, yes. I believe you have done this before.','I shall have to come back with a harder one, for that is correct, I am sorry to say.'];
SAY.near = ['Ooh, you\'re close! You want another one of the same kind.', 'That\'s the right sort of thing. Try the ones it\'s related to.', 'It\'s a relative of that one you\'re after. Try the rest of the family.'];
SAY.near.push("You're close, they've got the same nose.", "Same family, but those two aren't speaking.", "That's the right house but the wrong floor.", 'No, but I bet its cousin would.', "So close! You're knocking on the neighbour's door.", 'Warm! Now try one step to the side.', 'They only ever meet at family dinners.');
SAY.miss.push("It's gone very quiet in that tray.", 'How long were we going to give it?', "That's about what I thought, to be honest.", 'It smells a bit of something. Is that me?', "We'll say no more about that one.", "Now you've gone and bent the spoon.", "No harm done, they're both still in one piece.", "There's a bubble! Oh, it's gone.", "Well, you can't say you didn't try.", 'I think it was about to do something when you sneezed.', "I won't tell anybody you tried that.");
// Another way to something you have already. {X} and The {x} only: they have to do for a goose as well as for the northern lights
SAY.other = ['{X} again, in by the back door this time.', "So that works too! You'd better write it down.", '{X}, only the long way round.', 'You end up in the same place whichever way you go.', "Well, look at that, it's the same thing again.", "{X}! You've met before.", "You'll need a wider margin in that book.", "That's how they used to do it, I think.", '{X} again. Put it with the rest.', "{X} it is. I'd never have done it like that.", "That's one more way to get to the {x}.", "{X}? I thought you'd got that already."];
SAY.wrong = ['Would you be so kind as to hear the words once more, for I am afraid it is not that.','No, although I can see how you came to think of it.','{X}? I regret to say that the riddle would take that as an insult.','Colder.'];
// Names that are more than one thing, in every place: "The chips were good". Read by say() in engine.js
const MANY = ['Glasses', 'Chips', 'Bagpipes', 'Northern lights', 'Eight lives', 'Eyebrows', 'Five minutes', 'Two cups', 'Roadworks', 'Crumbs', 'Minutes', 'The good intentions', 'Swimming trunks', 'Fish and chips', 'Oilskins', 'Oars', 'His bearings', 'Woods', 'Fairy lights', 'Stairs', 'Ceiling stars', 'Footsteps', 'Clean sheets', 'Long fingers', 'Cold feet', 'Pyjamas', 'Twelve strokes', 'Small hours', 'Slippers', 'The potatoes', 'The trousers'];
// Secret deeds: shown only once done. [name, line, test]
const has = (S, ...x) => x.every(i => S.got[i]), nFam = (S, f) => ITEMS.filter(i => i.fam === f && S.got[i.id]).length;
const bag = (S, p) => S.folk[p] ? S.folk[p].bag : [], anyBag = (S, f) => PEOPLE.some(p => f(bag(S, p.id)));
const DEEDS = [
  ['Fire hazard','Three houses have burned down so far, all because of something that came from your shop.', S => S.news.hot >= 3],
  ['The insurance company has questions','After ten fires the man from the insurance wants to know the exact address of the shop.', S => S.news.hot >= 10],
  ['Matchmaker','Couples keep getting engaged over things they bought here in a hurry.', S => S.news.pretty >= 3],
  ['Human resources','You sold a person over the counter and he went along without a fuss.', S => S.sold.Person],
  ['Full circle','The same customer who bought a house from you also bought the thing that burned it down.', S => anyBag(S, b => b.includes('House') && b.some(x => BY[x].tags.includes('hot')))],
  ['Settled','The egg came first. You\'ve had it here on your own shelf and seen it for yourself.', S => has(S, 'Egg', 'Chicken')],
  ['On a roll','You made five new things in a row without a miss.', S => S.best >= 5],
  ['Cheating, surely','Ten new things in a row! Kaja\'s been in to ask how you do it.', S => S.best >= 10],
  ['Man of science','A hundred of your mixes have come to nothing. Most of it\'s still on the floor back there.', S => S.misses >= 100],
  ['Customer service','Most of the people who got tired of waiting and walked out have been back since.', S => S.lost >= 10],
  ['Regular','You\'ve got yourself a regular. That\'s ten things the same customer has bought from you.', S => anyBag(S, b => b.length >= 10)],
  ['Weather service','You\'ve made rain, snow, fog, a storm and a rainbow, all in the week people had washing out.', S => has(S, 'Rain', 'Snow', 'Fog', 'Storm', 'Rainbow')],
  ['Breakfast','With bread, cheese, milk, egg and jam on the shelf you could ask people in for breakfast.', S => has(S, 'Bread', 'Cheese', 'Milk', 'Egg', 'Jam')],
  ['The ark','You could really do with a mop for a shelf that\'s got twenty animals living on it.', S => nFam(S, 'beast') >= 20],
  ['Town meeting','You\'ve got fifteen people living on your shelf now.', S => nFam(S, 'folk') >= 15],
  ['Open for business','You\'ve sold fifty things over that counter.', S => S.sales >= 50],
  ['Pillar of the community','Of the two hundred things you\'ve sold, the one that did most good was probably a bar of soap.', S => S.sales >= 200],
  ['Under the mattress','It can\'t be very comfortable to sleep on a mattress with a thousand coins underneath it.', S => S.coins >= 1000],
  ['The school called','You sold a weapon to a child who\'s only just started school!', S => bag(S, 'ida').some(x => ['Knife', 'Sword', 'Cannon'].includes(x))],
  ['Crisis of faith','The nun who bought something impossible from you has had to write and ask if she may keep it.', S => bag(S, 'agnes').some(x => BY[x].tags.includes('magic'))],
  ['Royal family','You\'ve got a king, a queen and a prince now. He hasn\'t told the other two about the flies.', S => has(S, 'King', 'Queen', 'Prince')],
  ['Orchestra pit','With a violin, a trumpet, a drum and a singer, you can hear them all the way from the river!', S => has(S, 'Violin', 'Trumpet', 'Drum', 'Singer')],
  ['Three ways to skin it','After finding three ways to make the same thing you still went and found a fourth one.', S => ITEMS.some(i => i.rec.filter(k => S.mixes[k]).length >= 4)],
  ['Riddle me this','The stranger very nearly smiled at you when you got the fifth of his riddles right.', S => (S.riddles || 0) >= 5],
  ['The stranger sits down','After fifteen riddles he\'s run out of easy ones and had to sit down to think.', S => (S.riddles || 0) >= 15],
  ['Cat person','However many times you sell that cat, it\'s back on the counter in time for its supper.', S => S.sold.Cat >= 3],
  ['Trouble at home','There\'s a toddler in the shop. Put anything you\'re fond of up on the top shelf.', S => has(S, 'Toddler')],
  ['You did this','The village had managed perfectly well without a goose for all those years until you made one.', S => has(S, 'Goose')],
  ['End times','You\'ve caused the end of the world. People had been expecting it to take a lot longer.', S => has(S, 'Ragnarok')],
  ['It was mud','The finest stone there is turned out to be mud the whole way down.', S => has(S, "Philosopher's stone")]
];
// Each villager has a story in three requests. `want` lists everything that will do.
const STORIES = {
  anton: { steps: [['I need somewhere hot, and it has to be big, because the loaf I\'m going to bake is the biggest this village has ever seen.', ['Oven', 'Volcano']], ['The loaf rose and went on rising, it\'s right across the door, I had to climb out of the window, and now it wants cutting.', ['Sword', 'Knife', 'Obsidian']], ['I think that loaf should have a monument, it took the whole village a week to eat it.', ['Statue', 'Museum']]], end: "Once a year the village eats standing up, to keep the day of the loaf, when they were all too full to sit down." },
  viggo: { steps: [['I\'ve composed the greatest poem in the language and it\'s all in my head. What can I put it down on?', ['Paper', 'Book', 'Newspaper']], ['I read it to them, every verse. They asked if it couldn\'t be sung.', ['Tune', 'Violin', 'Singer', 'Nightingale']], ['Nobody came! I need an audience that stays, no, that can\'t leave.', ['Statue', 'Snowman', 'Scarecrow', 'Mummy']]], end: 'Viggo says he reads better on Thursdays now that there isn\'t a cough from the audience.' },
  ida: { steps: [['Mum says I can have a small pet. She thinks I mean a kitten or a bird. I never said that.', ['Frog', 'Snail', 'Hedgehog', 'Bat', 'Crab']], ['The biggest animal you\'ve got. No, bigger. Mine\'s lonely and it has to be a big friend, or they\'ll both be little.', ['Bear', 'Wolf', 'Cow', 'Horse', 'Whale']], ['Mum says no more animals. This is the list from school, look, and it stops at whale. What have you got that isn\'t on it?', ['Dragon', 'Dinosaur', 'Unicorn']]], end: 'The animals have the kitchen for the time being, and Ida\'s mother is staying with the aunt.' },
  gudrun: { steps: [['She\'s gone down, the ferry, and yes, I was steering. Get me a new boat, quick!', ['Boat', 'Ship']], ['How do other people find out where the land is before they\'ve hit it?', ['Lighthouse', 'Map', 'Telescope']], ['They\'re building a bridge right over my route! I want something nasty living under it.', ['Troll', 'Kraken', 'Goose']]], end: 'Gudrun knows nothing about why the bridge is closed. She\'s put on an extra ferry, for as long as it lasts.' },
  magnus: { steps: [['There\'s to be an election. I\'d like to wear something on my head which suggests that it\'s over.', ['Crown']], ['It\'s being asked what I\'ve done for the village. What\'s the biggest thing you have that people could use every day?', ['Castle', 'City', 'Lighthouse', 'Bridge']], ['It has been put to me that the other candidate is honest. Do you know of anyone who could do something about that?', ['Lawyer', 'Thief', 'Witch', 'Fox']]], end: 'The mayor was elected again, by a count that came to one vote more than there are people in the village.' },
  birte: { steps: [['I\'d like something nice for my fourth husband\'s grave, dear, that he wouldn\'t have called expensive.', ['Flower', 'Garden', 'Candle']], ['My new gentleman eats everything. What could I cook him from the forest?', ['Mushroom']], ['I\'d no idea my fifth had money, dear. Where would you lock it up?', ['Treasure', 'Castle', 'Key']]], end: 'The gentlemen in the village all say they\'ve just eaten when Birte asks them in. She\'s looking again, but there\'s no hurry, she says.' },
  agnes: { steps: [['God hasn\'t complained about how quiet the chapel is, but I\'d like something they could hear from the road.', ['Bell', 'Trumpet', 'Drum', 'Singer']], ['They came, bless them, expecting wine and finding water. What has a bit of strength in it?', ['Cider', 'Rum']], ['I met a polite man in the cellar, all white, with no feet. I\'d like to meet another, if there is one.', ['Ghost', 'Haunted house', 'Crystal ball']]], end: 'Evensong is at midnight now to suit the ones you can see through, and most of the pews are taken.' },
  old: { steps: [['You haven\'t seen my goat? She was here when I sat down.', ['Goat']], ['That\'s not my goat. She\'s cold, though, look at her. I don\'t suppose you\'d have something she could wear.', ['Sock', 'Blanket', 'Wool']], ['My own goat\'s come home and doesn\'t get on with the other, and one of them will want a house.', ['Farm', 'House', 'Village', 'Castle']]], end: 'He looks out of the window if you ask him about the third goat. The other two he\'ll tell you about all evening.' },
  holm: { steps: [['There\'s talk that I\'m not a doctor. I\'d like to look more like a man who\'s read something.', ['Glasses', 'Book']], ['One of my patients got well with no help from me at all. What medicine could I say that I\'d given him?', ['Potion', 'Tea', 'Soup', 'Honey']], ['There\'s a man on his way here who\'s been to the, the proper school for it. What\'s the fastest way out of the village?', ['Train', 'Horse', 'Rocket', 'Flying carpet', 'Ship']]], end: 'All his patients got better in the four days he was away. He says it shows the medicine needed time.' },
  solveig: { steps: [['I can make anything if you bring me the metal.', ['Iron', 'Ore', 'Gold']], ['They\'ve ordered a sword that sings. I\'ve done the sword.', ['Tune', 'Nightingale', 'Singer']], ['It sings, and it won\'t stop. Where\'s deep enough to drop it?', ['Well', 'Sea', 'Volcano', 'Swamp']]], end: 'Fru Lund says the sword\'s gone flat. You can hear it down there on quiet nights.' },
  ragnar: { steps: [['What does a guest bring to dinner? They\'d like me to leave the axe at home.', ['Cake', 'Pie', 'Flower', 'Cider', 'Jam']], ['It went well, they laughed! Now I\'d like to give a party that Odin can hear.', ['Party', 'Band', 'Bagpipes', 'Firework']], ['I want to go out to sea and on fire as my fathers did, but their ship had nowhere to sit. Have you got a better one?', ['Ship', 'Dragon', 'Ragnarok']]], end: 'We\'d waved him off at sunset and he was back for breakfast because he\'d forgotten his pillow.' },
  lund: { steps: [['Would you be so kind as to find me another instrument? It\'s been the same scale on the same piano for fifty-one years.', ['Violin', 'Trumpet', 'Drum', 'Bagpipes']], ['Send me another sort of pupil, please, the children have no talent. Fur is no obstacle, but not a dog, they join in.', ['Monkey', 'Bear', 'Owl', 'Cat', 'Fox']], ['We\'re as ready as we\'ll be. In what sort of house does one find a stage and four hundred seats, please?', ['Opera', 'Castle']]], end: 'One of the critics was bitten at the concert. The rest of them wept, and the hall was full.' },
  jonas: { steps: [['I\'m late for school, like, every day. Is there a thing that goes off in the morning and wakes just me?', ['Clock', 'Bell', 'Chicken']], ['There\'s this band on the far side of the hill. I\'d need, like, paper or whatever to ask them if I can join.', ['Ink', 'Paper']], ['The band said yes! They asked what I play and I said yes to that as well, so I\'m, like, getting an instrument.', ['Drum', 'Violin', 'Trumpet', 'Bagpipes']]], end: 'He\'s in the band. The rest of it is the echo, and they practise every evening, one on each side of the valley.' },
  kaja: { steps: [['I\'m building a thing that goes by itself and it\'s finished, it just needs something that rolls so that it can go.', ['Wheel', 'Cart']], ['What have you got that thinks? The rolling works, and it doesn\'t have to be much, a bit more than the mayor, say.', ['Robot', 'Clock', 'Owl']], ['It wants to leave and I think we should let it. What have you got that goes straight up?', ['Rocket']]], end: 'It went up one evening without a word, and since then it\'s sent her postcards with nothing on them but stamps the postman can\'t place.' }
};
// Things that happen to the whole village for a while. [what, which things fetch double]
const EVENTS = [['Wedding on Saturday', 'pretty'], ['Cold snap', 'warm'], ['Harvest supper', 'eat'], ['Best shoes on Sunday', 'shiny'], ['Choir contest', 'music'], ['Longest night', 'light'], ['Spring cleaning', 'clean'], ['Something going round', 'heal'], ['Ghost story night', 'scary'], ['Bridge is out', 'travel'], ['Drought', 'drink'], ['Hole in every roof', 'shelter'], ['Prank week', 'trouble'], ['Full moon', 'magic'], ['Baby boom', 'sleep'], ['Birthday week', 'sweet'], ['Everybody is lonely', 'pet'], ['Building fever', 'build']];
DEEDS.push(
  ['The end, for one of them', 'You saw one of them through the whole story, from the first errand to the end of it.', S => Object.values(S.folk).some(f => f.step >= 3)],
  ['The whole street', 'By now half the street has got to the end of its story, mostly thanks to you.', S => Object.values(S.folk).filter(f => f.step >= 3).length >= 7],
  ['Every last one of them', 'All of them have got to the end of a story. Some have come back to ask for another.', S => Object.values(S.folk).filter(f => f.step >= 3).length >= 14],
  ['Insurance job', 'The house they live in now came from the same shop as the fire that took the old one.', S => Object.values(S.folk).some(f => f.home === 'new')]
);
const ALONG = { any: ['Hang on, you need that yourself! You\'d better put it back under the counter.', 'I\'d hold on to that, it\'s the only one there is and you\'ve carried it all this way.'] };
SAY.story = ['{X}, yes, that\'s exactly what I needed.', '{X}! Thank you, I\'ll come and tell you how it goes.', 'That should do it. You\'ll have to come by and see for yourself.'];
SAY.notit = ['There\'s nothing wrong with the {x}, it just isn\'t what I need.', 'You weren\'t really listening, were you? Shall I tell you again what it\'s about?', 'The {x} won\'t get me out of this one, sadly. Have you got anything else back there?'];
// The second half of a picky request
const ALSO = { build: 'I want to build a wall with it when I\'m finished.', warm: 'Is it warm, at all?', drink: 'Oh, and I\'d like to drink it.', light: 'And I\'d like it to give off some light.', clean: 'Could I wash with it too, or is that asking a lot?', scary: 'And it ought to give my brother a good fright.', loud: 'Does it make a noise? It has to make a lot of noise.', pretty: 'I\'d like it to be pretty too, if there\'s a choice.', travel: 'And it has to get me out of here.', shelter: 'I\'d have to live in it, too. It does need a roof, I mean.', eat: 'And I\'d want to eat it.', pet: 'And it has to be alive. It\'s meant to be a pet.', sleep: 'It ought to help me sleep as well.', sharp: 'And sharp, please. I have some cutting to do.', write: 'My memory\'s terrible. Could I write with it as well?', heal: 'Is it any good for a chest? That would help.', shiny: 'And shiny, or she won\'t even look at it.', magic: 'And I was hoping for a bit of magic in it.', sweet: 'And sweet, please.', music: 'And I want to be able to dance to it.', trouble: 'And it should cause a bit of trouble.' };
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
