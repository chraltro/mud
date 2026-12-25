// The city: everything that belongs to it. SPOILERS. Content only, the rules are in engine.js, and places.js says how the places hang together.
// What each line of RAW holds is explained in data.js. Only ever add things at the very end: saves and icons depend on the order.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./kin.js'));
// What anybody would call white, going by its picture. The black shop won't have it on the first evening and asks for it on the second. What isn't in here is dark enough
const PALE = [
  'Form', 'Paperwork', 'Laundry', 'Invoice', 'Contract', 'Washing machine', 'Paper jam', 'Permit', 'Laundrette', 'Small print', 'Headline', 'Electricity bill', 'CCTV', 'Socket', 'Ambulance', 'Takeaway', 'Gallery', 'Timetable', 'Photo', 'Hospital', 'Doctor', 'Minutes', 'Lap dog',
  // and what comes in the trunk
  'Steam', 'Cloud', 'Salt', 'Snow', 'Flour', 'Dough', 'Paper', 'Egg', 'Chicken', 'Sheep', 'Wool', 'Milk', 'Candle', 'Moon', 'Ghost', 'Fog', 'Snowman', 'Window', 'Bath', 'Avalanche', 'Duck', 'Goat', 'Newspaper', 'Sugar', 'Cake', 'Dentist', 'Astronaut', 'Goose', 'Tax', 'Mummy', 'Museum', 'Unicorn', 'Board of teeth', 'Snake with two teeth', 'Wall snout', 'Long tooth',
  'Sea salt', 'Spray', 'Foam', 'Sea mist', 'Barnacle', 'Pearl', 'Seagull', 'Weather forecast', 'Seashell', 'Albatross', 'A reply', 'Ice floe', 'Iceberg', 'Motorboat', 'Lutefisk', 'Blizzard', 'Sail', 'Sea chart', 'Eiderdown', 'Return ticket', 'Polar bear', 'Farewell',
  'Fridge', 'Sleepwalker', 'Sheep number 412', 'Pillow', 'Pillow fight', 'Door ajar', 'Clean sheets', 'Missing hour', 'White lady', 'Warm milk', 'Mist', 'Full moon', 'Veil', 'Bone', 'Skeleton', 'Marshmallow', 'Fuse', 'The beep', 'The ward', 'Overtime', "Giant's bowl", 'Space suit', 'The dome'
];
grow('city', Object.assign({
START: ["Asphalt","Crowd","Gossip","Manual"], WIN: "Free parking",
FAM: {
  c_street: ["Street","from the pavement","earth"],
  c_ride: ["Transport","that gets you there","metal"],
  c_folk: ["People","with two legs","folk"],
  c_house: ["Buildings","that you can walk into","craft"],
  c_home: ["Home","from somebody's flat","plant"],
  c_plug: ["Machines","with a plug","fire"],
  c_talk: ["Talk","that somebody said","air"],
  c_office: ["Office","from the office","water"],
  c_money: ["Money","to do with money","metal"],
  c_food: ["Food","that you can swallow","food"],
  c_show: ["Culture","that wants an audience","sky"],
  c_day: ["Events","that takes all day","spirit"]
},
CRATES: [
  ["Money",40,"The crew won't say why they haven't trusted each other since it came on board."],
  ["Coffee",140,"The men who carried it haven't slept since."],
  ["Sausage",320,"The captain doesn't want to know why every dog in the harbour walked behind it."],
  ["Camera",560,"According to the captain you blinked when it clicked."],
  ["Saxophone",900,"It sighs when the boat leans, and some of the crew have written letters to people they used to know.","Electricity","He comes in at night so as not to be fined, and last time he hit the quay. He wants a light on it before he brings this one."],
  ["Burglar",1400,"The crates on either side of it are empty and its own lid was already open."],
  ["Monday",2600,"The whole crew called in sick the day it was to be carried aboard.","Telephone","It can't simply arrive, he says. People have to be warned first, and he isn't going to walk round to ninety families and do it."],
  ["Loophole",4200,"You've looked in it twice and found nothing, which is what the lawyers were hoping for.","Engine","It's somewhere in eleven tonnes of contract, and that's on a lorry on the quay. He asks if you know anybody who can make a lorry go."]
],
// what one thing alone turns into
ONE: {
  'Street lamp': ['Light bulb'],
  'Small talk': ['Drizzle'],
  Phone: ['Flat battery'],
  'Traffic jam': ['Car', 'Argument'],
  Lift: ['Awkward silence', 'Copper'],
  'Washing machine': ['Copper'],
  Loudspeaker: ['Magnet'],
  Radio: ['Magnet'],
  Car: ['Petrol'],
  'Tower block': ['Flat', 'Drill'],
  Flat: ['Door', 'Socket'],
  Roadworks: ['Pothole'],
  Sofa: ['Crumbs', 'Remote control'],
  Meeting: ['Cold coffee'],
  Committee: ['Another meeting'],
  Excuse: ['Lie'],
  Promise: ['Excuse'],
  Politician: ['Suit', 'Promise'],
  Printer: ['Paper jam'],
  Bank: ['Pen on a chain', 'Debt'],
  Banker: ['Suit'],
  'Waiting room': ['Old magazine'],
  'Blind date': ['Awkward silence', 'Excuse'],
  'Flat-pack shelf': ['Allen key', 'Argument'],
  'Lost property': ['Lost umbrella'],
  'Modern art': ['Rubbish', 'Idea'],
  'Forgotten statue': ['Pigeon', 'Politician'],
  Contract: ['Small print', 'Promise'],
  Insurance: ['Small print'],
  Weekend: ['Laundry', 'Hangover'],
  Monday: ['Hangover', 'Deadline'],
  Student: ['Debt', 'Laundry'],
  'Taxi driver': ['Opinion'],
  Celebrity: ['Headline', 'Secret'],
  Pensioner: ['Crumbs', 'Opinion'],
  Hotel: ['Suitcase'],
  Suitcase: ['Laundry'],
  Consultant: ['Suit', 'Invoice'],
  'Free lunch': ['Small print'],
  Telephone: ['Wire', 'Gossip'],
  'Start-up': ['Debt', 'Idea'],
  Moped: ['Bicycle']
},
RAW: `
Asphalt|c_street|#3d4147|#6b7078|build||Pour it over whatever is there already and keep people off until the morning.|a black steaming slab of fresh asphalt with one yellow stripe
Crowd|c_folk|#d9843a|#3f6fb0|loud,scary||Too many people for the space, all facing the same way.|a tight cluster of seven small round people in different colourful coats
Gossip|c_talk|#d98a3a|#7a4a8a|trouble||Passed on by mouth, mostly at the post office, and got a bit longer each time.|two heads close together, one whispering behind a raised hand
Manual|c_office|#c9c3b0|#3f6fb0|official||Found in a drawer on the third day, and followed ever since. Not to be taken home.|a thick worn grey booklet with dog-eared corners, on its cover a simple picture of a hand holding a plug
Electricity|c_plug|#ffd23a|#3f6fb0|light,scary,hot||Power for lamps and machines, out of the small holes in the wall.|a yellow spark jumping between two copper wires
Money|c_money|#5a9a5a|#d9c27a|money,shiny||Coins and notes, used.|a thick bundle of green banknotes with a paper band
Scandal|c_talk|#c4302a|#f4d35a|trouble|Crowd+Gossip,Gossip+Gossip,Secret+Politician,Gossip+Politician,Bribe+Politician,Secret+Celebrity,Gossip+Celebrity,Journalist+Bribe,Crowd+Secret,Gossip+Journalist,Rat+Restaurant,Gossip+Boss,Headline+Politician,Journalist+Numbered account|Best used on the front page while it's fresh.|a red bursting star with an open mouth and a dropped monocle
Street lamp|c_street|#2f4f4a|#ffd45a|light|Electricity+Street,Electricity+Corner,Street+Light bulb,Light bulb+Corner,Light bulb+Square,Electricity+Dark alley,Light bulb+Dark alley,Light bulb+Park,Electricity+Motorway|One to each corner, for reading door numbers and saying goodnight under.|a dark green iron street lamp with a glowing yellow globe
Coffee|c_food|#5a3522|#f6f1e6|drink,warm||Real beans, roasted and ground. One spoon to each cup and one for the pot.|a white cup of black coffee on a saucer with one curl of steam
Street|c_street|#5a6068|#e8c23a|travel|Asphalt+Asphalt,Asphalt+Corner,Asphalt+Street lamp|Road with a pavement on each side.|a short piece of grey street with a kerb and a dashed white line
Protest|c_day|#d8542b|#f4efe2|loud,trouble|Crowd+Street,Crowd+Scandal,Crowd+Complaint,Crowd+Argument,Crowd+Politician,Crowd+Opinion,Street+Complaint,Complaint+Complaint,Crowd+Strike,Crowd+Police officer|March with banners, as on page 60. Shouting included.|three raised fists holding blank white signs on wooden sticks
Phone|c_plug|#22262b|#4fa3d0|sleep|Awkward silence+Commuter,Awkward silence+Queue,Awkward silence+Waiting room,Awkward silence+Bus stop,Awkward silence+Underground|Flat and black. Hold it in one hand on the way home and stroke it with the thumb.|a thin flat black glass rectangle with rounded corners in a hand, a thumb resting on it, a faint reflection of a face
Motorway|c_street|#4a4f57|#3f9a5a|travel|Asphalt+Street,Asphalt+Car,Asphalt+Traffic jam|Wide road without crossings, where the slow lane has gone to grass.|a wide grey road with three lanes curving away between green banks
Light bulb|c_plug|#ffe08a|#b8bfc6|light,shiny|Electricity+Idea,Electricity+Basement,Idea+Idea|Clear glass with a screw fitting. Switch it off and let it cool before you change it.|a clear glass light bulb with a glowing yellow wire
Small talk|c_talk|#8fb8c9|#f4efe2|pet,sleep|Gossip+Queue,Queue+Neighbour,Gossip+Neighbour,Power cut+Neighbour,Neighbour+Lift,Bus stop+Neighbour,Neighbour+Stairwell,Drizzle+Neighbour,Coffee machine+Colleague,Coffee+Colleague,Coffee+Neighbour,Gossip+Street,Gossip+Colleague,Bus stop+Pensioner,Gossip+Café,Doorbell+Neighbour|For lifts and queues. Begin with the weather and end when the doors open.|two identical empty speech bubbles, one blue and one cream, nodding at each other
Queue|c_day|#4a78b0|#e0a03a|excuse|Crowd+Ticket machine,Crowd+Bank,Crowd+Hot dog,Bus stop+Commuter,Crowd+Post office,Crowd+Food truck,Crowd+Manual,Crowd+Refund|Single file, facing the counter. No keeping places for friends.|four small round people in a row, the last one looking at his watch
Form|c_office|#f1ead6|#3f6fb0|write,official|Manual+Manual,Manual+Pen on a chain,Manual+Stamp|Single sheet, printed on both sides, to be filled in with capital letters and a black pen.|a cream sheet with rows of empty boxes and a blue pencil across it
Cash machine|c_plug|#4a8a6a|#c9cfd6|money|Money+Street,Money+Ticket machine,Queue+Bank,Street+Bank|Put the card in, key in the number and hold your other hand over the buttons.|a green wall machine with a small screen, a keypad and a banknote coming out
Flat battery|c_plug|#c4302a|#d6dade|excuse|Phone+Helpline,Car+Monday,Phone+Power cut,Phone+Monday|Leave it on the charger overnight and take it off in the morning.|a small grey battery lying on its side with its tongue out
Traffic jam|c_day|#c4412f|#5a6068|trouble,loud,excuse|Crowd+Motorway,Motorway+Queue,Queue+Car,Motorway+Car,Car+Car,Car+Rush hour,Motorway+Rush hour,Car+Bus,Car+Roadworks,Motorway+Roadworks,Traffic light+Power cut,Motorway+Accident,Protest+Motorway,Queue+Roadworks,Motorway+Drizzle,Car+Commuter,Car+Parade|Switch off the engine and put the handbrake on.|five colourful tin cars squeezed bumper to bumper
Drizzle|c_day|#8fa9bc|#c9d6df|excuse,trouble|Laundry+Balcony,Barbecue+Weekend,Lost umbrella+Weekend|Hold out a hand to see if it can be called rain.|a flat grey cloud with many thin short blue drops
Café|c_house|#7a4a2e|#f1e0c0|drink,warm,eat,sweet,shelter|Coffee+Street,Coffee+Corner,Coffee+Corner shop,Coffee+Square|If a guest has bought one cup he may sit at the table for as long as the café is open.|a small brown café front with a round table and two chairs under an awning
Car|c_ride|#d8382b|#f6f1e6|travel,shelter|Motorway+Commuter,Street+Engine,Commuter+Loan,Engine+Money,Engine+Parking space|Family car, red, with a spare wheel under the mat in the back.|a small red family car seen from the side, two wheels, light blue windows
Excuse|c_talk|#8fae5a|#e8dcc0|excuse|Delay+Office,Delay+Boss,Telephone+Delay,Traffic jam+Office,Traffic jam+Boss,Telephone+Traffic jam,Power cut+Office,Telephone+Flat battery,Flat battery+Boss,Hangover+Office|Give one only, and give it before anybody asks.|a chewed piece of homework paper with a bite out of the corner
Argument|c_talk|#d8452b|#3f6fb0|loud,trouble|Neighbour+Neighbour,Parking space+Neighbour,Couple+Flat-pack shelf,Couple+Remote control,Bicycle+Taxi driver,Opinion+Opinion,Neighbour+Opinion,Politician+Television,Opinion+Couple,Awkward silence+Couple,Debt+Couple,Money+Couple,Lawnmower+Neighbour|Takes two. Keep the windows shut, and don't bring up what was said the last time.|two jagged speech bubbles, red and blue, crashing into each other
Headline|c_talk|#f4f0e2|#1f1f24|write,trouble|Gossip+Scandal,Scandal+Scandal,Scandal+Journalist,Scandal+Printer,Journalist+Burglary,Journalist+Bank robbery,Journalist+Politician,Journalist+Secret,Journalist+Accident,Protest+Journalist,Journalist+Strike,Journalist+Celebrity,Journalist+Election,Journalist+Minutes|Set in the largest type there is, above the fold.|a folded newspaper front page with a big grey picture of a man with a shocked open mouth
Journalist|c_folk|#a8834f|#f4efe2|write,trouble|Scandal+Telephone,Gossip+Camera,Scandal+Camera|Asks questions and writes down the answers. Names are spelled back on request.|a woman in a beige coat with a notepad, a pencil behind each ear
Corner|c_street|#8a7f73|#5a6068|travel|Street+Street,Street+Square,Street+Corner shop|Where one street meets another.|a sharp grey kerb corner with a small blue blank street sign on a pole
Square|c_street|#b9a88f|#e8dcc4|pretty|Asphalt+Crowd,Corner+Corner,Street+Fountain,Street+Forgotten statue,Street+Town hall|For markets and parades.|a round cobbled plaza seen from above with four tiny trees around it
Sausage|c_food|#b0452f|#e08a5a|eat||Pork, mostly. Fry slowly on all sides and prick it first.|one shiny brown-red sausage with string tied at the ends
Lie|c_talk|#7a4a8a|#e0b03a|excuse,trouble|Excuse+Excuse,Excuse+Secret,Excuse+Boss,Sick day+Boss,Excuse+Politician,Excuse+Couple,Telephone+Sick day|Keep it short and remember who has been told what.|a small wooden puppet head with a very long nose
Cold coffee|c_food|#7a5a44|#cfc6b8|drink|Coffee+Meeting,Coffee+Small talk,Coffee+Delay,Coffee+Queue,Coffee+Helpline,Coffee+Power cut,Coffee+Another meeting|May be poured on the plants if the owner has been called to a meeting.|a mug of brown coffee with a skin on top and a dead fly on the rim
Traffic light|c_street|#2b2f33|#e03a2f|light|Street lamp+Car,Electricity+Traffic jam,Traffic jam+Corner,Light bulb+Traffic jam,Accident+Corner,Corner+Police officer,Police officer+Street lamp|Red for stop and green for go. Hangs over the middle of the road.|a black traffic light with red, yellow and green lamps, the red one glowing
Roundabout|c_street|#4a9a55|#5a6068|travel|Car+Fountain,Motorway+Motorway,Motorway+Square,Motorway+Forgotten statue|Right of way belongs to the man who is already in it.|a round grass island with a grey ring road and one tiny red car on it
Power cut|c_day|#1f2436|#ffd45a|scary,excuse,sleep,trouble|Electricity+Electricity,Burst pipe+Electricity,Electricity+Rat,Electricity+Drill,Electricity bill+Debt,Electricity+Strike,Wire+Wire,Rat+Wire,Drill+Wire|Everything off at once, in the whole district. Procedure familiar to all residents.|a dark wall socket with a black scorch mark and one curl of smoke
Electricity bill|c_money|#f4e6a0|#e0a020|official,scary,trouble|Electricity+Invoice,Electricity+Money,Electricity+Debt,Electricity+Flat,Washing machine+Invoice,Electricity+Landlord,Invoice+Wire|First one sent the morning after, on a form printed long before.|a folded white bill with a yellow lightning bolt biting into a coin
Debt|c_money|#7a2f2a|#3a3f45|scary,trouble|Loan+Loan,Loan+Sale,Loan+Rent,Loan+Flat,Electricity bill+Rent,Invoice+Invoice,Fine+Fine,Student+Rent,Loan+Small print,Start-up+Start-up,Loan+Start-up|To be paid off in parts. Open the envelopes in the order they came.|a small man pulling a huge iron ball on a chain
Bribe|c_money|#c9a35a|#4f8f5a|trouble,money|Money+Politician,Money+Police officer,Money+Traffic warden,Money+Journalist,Money+Secret|Plain envelope with the contents counted twice.|a brown envelope with green banknote corners sticking out, passed under a table edge
Tram|c_ride|#3f7fc0|#f4efe2|travel,shelter|Electricity+Bus,Bus+Wire,Electricity+Bus stop,Street+Underground,Bus stop+Wire|Seats 40, standing 60. Get on at the rear and move down inside.|a blue and cream tram on a short piece of rail with a pole on the roof
Loudspeaker|c_plug|#7a828a|#d8452b|loud|Electricity+Concert,Electricity+Protest,Electricity+Opinion,Politician+Square,Opinion+Square,Concert+Wire|For messages to a whole square. Speak slowly, as it can be heard three streets away.|a grey horn loudspeaker on a pole with three red sound waves
Parking space|c_street|#5a6068|#ffffff|money|Street+Car,Car+Square,Car+Flat,Car+Office,Car+Corner|One car, between the white lines, for an hour at a time.|an empty grey rectangle of asphalt marked with thick white lines
Idea|c_talk|#ffd93a|#7fc4e0|excuse|Light bulb+Meeting,Light bulb+Student,Espresso+Artist,Espresso+Student|Works best in the bath, as long as there's a dry pencil within reach.|a round bald head with the top open like a teapot lid and golden light shining out
Pothole|c_street|#33373c|#7a6a58|trouble|Asphalt+Drizzle,Street+Drizzle,Asphalt+Bus,Asphalt+Burst pipe|Hole in the road, known to every driver in the district.|a jagged dark hole in grey asphalt with a little water in the bottom
Bus stop|c_street|#2f6fb0|#f0c23a|travel|Street+Queue,Queue+Bus,Street+Bus,Queue+Commuter,Street+Bench|Wait behind the post and hold out your arm when it comes so that the driver can see you.|a small glass bus shelter with a blue roof and a yellow blank sign
Complaint|c_talk|#c4702a|#f1e3c4|trouble,write|Neighbour+Drill,Telephone+Neighbour,Neighbour+Saxophone,Loudspeaker+Neighbour,Neighbour+Concert,Neighbour+Barbecue,Neighbour+Roadworks,Neighbour+Nightclub,Neighbour+Burglar alarm,Commuter+Delay,Neighbour+Rat,Crowd+Delay,Neighbour+Rubbish,Motorway+Neighbour,Neighbour+Modern art,Manual+Neighbour,Lawnmower+Weekend|Address it to whom it may concern and keep a copy for yourself.|a cream envelope with steam coming out of it and a red angry eyebrow
Neighbour|c_folk|#7fa84a|#8a5a3a|pet,loud,trouble|Gossip+Door,Balcony+Balcony,Small talk+Stairwell,Street+Small talk,Gossip+Stairwell,Gossip+Flat,Gossip+Tower block,Flat+Small talk|Takes in parcels, waters the plants in July and has a spare key to most of the building.|a man in a brown dressing gown leaning out of a green door with a newspaper
Helpline|c_talk|#4f8fb0|#e8e2d0|music,sleep|Telephone+Queue,Telephone+Complaint,Telephone+Lift music,Telephone+Waiting room,Telephone+Insurance,Telephone+Bank,Switchboard+Complaint,Switchboard+Queue|Hold the line and listen to the music. You are number forty-one.|a headset with cobwebs hanging from it
Camera|c_plug|#2b2f33|#c9a35a|shiny||With strap and lens cap. Spare caps can be had as part 88-B.|a black and brass camera with a big round glass lens
Fine|c_money|#f4e08a|#c4302a|official,trouble|Car+Traffic warden,Parking space+Traffic warden,Car+Parking meter,Form+Police officer,Car+Police officer,Bicycle+Police officer,Motorway+Camera,Motorway+Police officer,Manual+Police officer,Manual+Traffic warden|Yellow slip under the wiper, payable at the town hall by the end of the month.|a yellow slip of paper tucked under a windscreen wiper
Dark alley|c_street|#2a2f45|#6b5d7a|scary,trouble|Street+Power cut,Corner+Power cut,Street lamp+Power cut,Corner+Rubbish|Quicker than going round by the square. Keep your keys in your hand and don't stop.|a narrow gap between two tall dark brick walls with a pair of yellow eyes inside
Secret|c_talk|#4a4470|#d9a52e|trouble|Gossip+Promise,Gossip+Dark alley,Gossip+Awkward silence,Lie+Couple|For one person at a time.|a small dark blue box with a brass padlock and a light in the keyhole
Commuter|c_folk|#4a5a70|#c9a35a|travel|Crowd+Bus stop,Crowd+Tram,Crowd+Bus,Neighbour+Bus,Tram+Neighbour,Neighbour+Underground,Neighbour+Rush hour,Tram+Suit|Grey coat, season ticket and a sandwich in the left pocket.|a grey-coated man with a briefcase asleep standing up, holding a strap
Parking meter|c_plug|#6f7a85|#e0b03a|trouble|Money+Parking space,Parking space+Ticket machine,Street+Ticket machine,Car+Ticket machine|Small coins only. Runs on while you look for them.|a grey parking meter on a pole with a dome and a small red flag up
Hot dog|c_food|#c9502f|#f0c23a|eat,warm|Sausage+Sandwich,Sausage+Food truck,Sausage+Takeaway,Corner+Sausage|Eat it standing up with one hand and hold your tie in the other.|a hot dog in a bun with a zigzag of yellow mustard
Ticket machine|c_plug|#3f7fb0|#f0c23a|trouble,money|Vending machine+Underground,Money+Tram,Cash machine+Underground,Money+Underground,Money+Bus,Vending machine+Tram|Press the button for adult or child, put in the coins and wait for the paper to come out.|a blue box machine on a post with a yellow slip of paper sticking out
Neon sign|c_plug|#ff5a3a|#3fd0c0|light,pretty,shiny|Electricity+Bar,Bar+Wire,Café+Wire,Corner shop+Wire,Nightclub+Wire|New tubes are kept under part 60-R. The last letter blinks in wet weather.|a glowing orange and turquoise neon tube shaped like a cocktail glass
Espresso|c_food|#3a2116|#d9a86a|drink,warm,heal|Coffee+Coffee,Coffee+Deadline,Coffee+Barista,Coffee+Rush hour,Coffee+Coffee machine,Coffee+Monday,Coffee+Commuter,Coffee+Restaurant|Small and black. One for a tired person, none after supper.|a very small white cup of black coffee, rattling, with wide steam
Loan|c_money|#4f8f6a|#e0b03a|money|Form+Bank,Money+Bank,Bank+Couple,Bank+Student,Bank+Flat,Money+Promise,Money+Neighbour,Form+Banker,Car+Bank,Bank+Start-up|The bank's money, yours for thirty years, with interest.|a hand giving a green banknote that has a long string tied to it
Bus|c_ride|#d6452f|#f1d36a|travel,shelter|Crowd+Car,Car+Bus stop,Motorway+Bus stop,Crowd+Taxi,Bus stop+Engine,Engine+Queue,Engine+Timetable|Seats 36. Get on at the front with the right money ready, and leave by the door at the rear.|a red city bus with a row of round heads in the windows
Dandelion|c_street|#ffd02e|#4f9a3a|pretty,pet|Asphalt+Park,Drizzle+Park,Drizzle+Pothole|Grows up through asphalt without having applied for it.|one yellow dandelion growing up through a crack in grey asphalt
Small print|c_office|#d8d2c0|#6f7a85|scary|Contract+Contract,Contract+Insurance,Contract+Bank,Lie+Contract|For exceptions see section 14, which refers to section 14.|a magnifying glass over a sheet of tiny grey dots, a flea running away with one
Delay|c_day|#8a93a0|#e0b03a|excuse,trouble|Power cut+Tram,Traffic jam+Bus,Bus+Bus,Power cut+Underground,Traffic jam+Tram,Bus+Strike,Tram+Strike,Bus+Roadworks,Pothole+Bus,Tram+Monday,Bus stop+Tram|Passengers are asked to stay on the platform until further notice.|a hanging station clock with a snail crawling over its face
Corner shop|c_house|#3f8a4a|#e8453a|eat,drink,sweet,clean,heal|Money+Corner,Corner+Sale,Corner+Supermarket|Milk, string, batteries and soap until late. Knock if the door is locked.|a tiny corner shop with a green striped awning and boxes of fruit outside
Awkward silence|c_talk|#b0b8bd|#6f8290|scary,sleep|Small talk+Small talk,Lift+Colleague,Lift+Boss,Small talk+Waiting room,Small talk+Lift,Crowd+Lift,Small talk+Tram,Small talk+Bus|Lasts from the ground floor to wherever one of you is getting off.|two people looking at their own shoes, a tiny tumbleweed between them
Promise|c_talk|#e0b03a|#f4efe2|excuse|Politician+Election,Pothole+Politician,Loudspeaker+Politician,Telephone+Plumber,Burst pipe+Landlord,Lie+Politician|Give it to one person at a time and write down what it was.|a raised hand with two fingers crossed behind a little ribbon rosette
Contract|c_office|#f4efe0|#22262b|official,write|Form+Landlord,Form+Boss,Form+Pen on a chain,Form+Flat,Form+Loan,Form+Small print|Signature here, here and on the back, in ink.|a long white document with grey lines and an elegant fountain pen on it
Accident|c_day|#d9483a|#5a84b8|trouble,loud,scary,excuse|Bicycle+Beer,Moped+Pothole,Beer+Engine,Pothole+Bicycle,Roundabout+Tourist,Tram+Bicycle,Car+Moped,Moped+Tram,Beer+Moped,Moped+Tourist|Move on to the pavement, exchange names and each make a drawing of who was in the right.|two tin cars nose to nose, red and blue, bonnets crumpled, one loose wheel rolling away
Lost umbrella|c_home|#22262b|#a9703f|shelter|Drizzle+Bus,Drizzle+Taxi,Drizzle+Tram,Drizzle+Underground,Drizzle+Commuter,Drizzle+Bus stop|Black, with a wooden handle. Can be fetched on the number nine.|a folded black umbrella with a curved wooden handle on an empty red seat
Paperwork|c_office|#f4efe0|#a89a7a|write,official,sleep|Form+Form,Form+Printer,Form+Committee,Form+Contract,Minutes+Office|To be worked through from the top, which is also where the new sheets are put.|a tall leaning stack of white papers with a coffee mug on top
Roadworks|c_street|#f28a22|#f4f0e6|build,trouble,excuse,loud|Asphalt+Drill,Street+Drill,Asphalt+Pothole,Street+Pothole,Motorway+Pothole|Red lamps on both sides, planks across the hole and a spade.|an orange and white striped barrier in front of a small heap of earth with a spade
Saxophone|c_show|#d9a02e|#a86a1a|music,loud,shiny,pretty||Brass, with a dent in the bell. The case and one reed go with it.|a golden saxophone with a curved neck
Concert|c_show|#c4502f|#f4d35a|music,loud|Crowd+Saxophone,Crowd+Jazz,Loudspeaker+Jazz,Crowd+Loudspeaker,Loudspeaker+Busker,Park+Jazz,Crowd+Busker,Duet+Crowd|Coats to the left, tall people at the back.|a small stage with red curtains, two spotlights and raised hands in front
Parade|c_day|#e0b02e|#3f7fc0|loud,pretty,music|Street+Dance,Protest+Jazz,Crowd+Permit,Street+Concert|Band at the front, sweepers at the back, no parking along the route.|a tall drum major in a blue uniform with a gold baton and streamers
Bank|c_house|#b9b2a0|#4f8f5a|money|Money+Money,Money+Skyscraper,Money+Pen on a chain,Money+Office|Strong room in the basement, counters on the ground floor, loans on the first.|a small stone building with four columns and a round green coin above the door
CCTV|c_plug|#d6dade|#22262b|scary|Camera+Wire,Camera+Electricity,Camera+Burglar|Fixed under the roof and turned towards the door. The pictures are kept for a month.|a white security camera on a wall bracket with one red dot
Car park|c_house|#8a9096|#f0c23a|scary,shelter|Parking space+Parking space,Parking space+Tower block,Car+Tower block,Car+Supermarket,Asphalt+Tower block|Levels A to D. Note the level, the row and the colour before you walk away from it.|a concrete multi-storey car park with ramps and small colourful cars on each floor
Socket|c_home|#f3efe4|#8b98a5|pet|Flat+Light bulb,Radio+Flat,Flat+Flat battery,Café+Flat battery,Flat+Electrician|Pair of small holes in the wall, for plugs only. See figure 3 (missing).|a white wall socket with two round holes on a piece of striped wallpaper, a brown plug hanging beside it
Apology|c_talk|#7fae9a|#d8453a|excuse|Complaint+Helpline,Complaint+Restaurant,Scandal+Politician,Loudspeaker+Delay,Telephone+Hangover,Delay+Timetable|Ready-made, with an open line in the middle where you fill in what it was you did.|a small bunch of tired petrol station flowers with the wrapping still on
Food truck|c_ride|#3fa08a|#f0c23a|eat,travel,warm|Engine+Sausage,Engine+Kebab,Engine+Hot dog,Engine+Kebab pizza|Kitchen on wheels, with a hatch at the side.|a turquoise van with an open hatch, a striped awning and a giant sausage on the roof
Wrong number|c_talk|#2f7f8a|#f1e3c4|pet,excuse|Telephone+Apology,Telephone+Awkward silence,Telephone+Pensioner,Telephone+Beer|Say sorry, hang up and look at the number again before you ring the next one.|an old teal telephone receiver lying off the hook with a long tangled cord and a puzzled face on the earpiece
Pen on a chain|c_office|#2f4f9a|#c9cfd6|write|Form+Post office|Chain of 40 cm, for use at the counter only.|a cheap blue ballpoint pen fastened to a desk with a heavy iron chain
Strike|c_day|#c43a2f|#e6d3a8|excuse,trouble|Protest+Boss,Protest+Office,Protest+Colleague,Money+Protest|All work to stop until further notice. Warm clothes are recommended at the gate.|a burning oil barrel with three pairs of hands warming over it
Traffic warden|c_folk|#4f7a5a|#f0c23a|scary,official,trouble|Parking space+Police officer,Parking meter+Police officer,Street+Fine,Parking space+Fine,Car+Fine|Uniform, notebook, and a pencil on a string.|a thin man in a green uniform with a cap, writing on a small yellow pad
Photo|c_show|#e8e2d0|#5f8fb8|pretty|Camera+Tourist,Neighbour+Camera,Camera+Couple,Square+Camera,Camera+Celebrity,Camera+Forgotten statue,Camera+Fountain,Camera+Pensioner,CCTV+Celebrity|Colour print with a white edge. Hold it by the corners.|a white-framed snapshot of three people, one with eyes closed
Opinion|c_talk|#d8742b|#3f4a5a|trouble|Gossip+Taxi driver,Politician+Taxi driver,Roadworks+Pensioner,Headline+Neighbour,Modern art+Pensioner,Taxi driver+Modern art,Headline+Pensioner,Small talk+Beer,Gossip+Pensioner|Free of charge. Take one and leave the rest for others.|an orange megaphone made out of a rolled up newspaper
Rush hour|c_day|#e08a2e|#3f4a5a|loud,travel,scary,excuse|Commuter+Commuter,Crowd+Commuter,Crowd+Underground,Commuter+Underground,Commuter+Monday,Tram+Commuter,Commuter+Bus,Crowd+Crowd,Crowd+Traffic light,Commuter+Timetable|Twice a day, in both directions. Let people off before you get on.|a round station clock with a squash of hats and briefcases under it
Nightclub|c_house|#3a2a6a|#3fd0c0|loud,music|Bar+Dance,Crowd+Bar,Loudspeaker+Bar,Queue+Bar,Neon sign+Dance,Queue+Neon sign,Crowd+Neon sign,Concert+Bar|No entry in those shoes.|a dark purple doorway with a velvet rope and turquoise light beams inside
Suit|c_home|#3f4a5f|#c43a2f|warm|Laundry+Office,Laundry+Banker,Laundry+Politician,Commuter+Laundry,Boss+Laundry|Blue wool, lined. Spare buttons are in the inside pocket.|a dark blue suit jacket with a red tie on a wooden hanger
Celebrity|c_folk|#e0b03a|#22262b|pretty|Crowd+Camera,Headline+Film,Camera+Nightclub,Headline+Photo|Signs on the back of anything flat, but asks to be photographed from the left only.|a man in a gold jacket, huge dark glasses and an enormous hat
Politician|c_folk|#3f5fa0|#e8e2d0|loud,trouble,official|Scandal+Suit,Promise+Suit,Promise+Promise,Lie+Promise,Suit+Town hall|Shakes hands, opens bridges and speaks at length. Put any questions in writing.|a man in a blue suit with a rosette, waving, with a very wide smile
Park|c_street|#4f9f4f|#8a5a34|pretty,heal,sleep|Dandelion+Dandelion,Square+Potted plant,Square+Bench,Dandelion+Bench,Dandelion+Fountain,Square+Dandelion,Potted plant+Potted plant,Fountain+Bench|Grass, trees and a pond, open until dark.|a round green lawn with one tree and a curved path
Town hall|c_house|#c4a87a|#4f8a7a|official|Queue+Form,Square+Committee,Politician+Office|Counter open on Wednesday mornings. Bring the pink form.|a yellow stone building with a green clock tower and a flag
Out of order|c_office|#f4d35a|#c4302a|excuse,trouble|Lift+Monday,Monday+Escalator,Vending machine+Monday,Power cut+Vending machine,Power cut+Ticket machine,Coffee machine+Monday,Printer+Paper jam,Ticket machine+Monday|Hang it on the handle and take it down again when the man has been.|a yellow blank card hanging crookedly from a string, crossed by red tape
Jazz|c_show|#3a4a8a|#d9a02e|music|Saxophone+Bar,Café+Saxophone,Saxophone+Saxophone,Saxophone+Nightclub,Saxophone+Busker|For piano, bass and whoever turns up.|a blue double bass wearing a black hat and dark round glasses
Taxi|c_ride|#f5c021|#22262b|travel,shelter|Money+Car,Car+Tourist,Car+Taxi driver,Small talk+Car,Car+Nightclub,Engine+Taxi driver,Suitcase+Car|Raise one hand and say where you are going before you sit down.|a yellow taxi with a checkered stripe and a lit lamp on the roof
Sale|c_money|#d8302b|#ffffff|trouble,money|Queue+Corner shop,Queue+Supermarket,Crowd+Supermarket|All prices halved. What is left when we close goes in a box by the door.|a red price tag with a string and a pair of scissors cutting it in half
Bicycle|c_ride|#2f9a7a|#22262b|travel|Traffic jam+Commuter,Rush hour+Student,Commuter+Strike|Pump the tyres once a month and oil the chain in the spring.|a green bicycle with a front basket seen from the side
Rubbish|c_street|#3a3f45|#8fae3a|trouble|Crowd+Takeaway,Street+Takeaway,Square+Takeaway,Park+Takeaway,Street+Sofa,Street+Moving box,Crowd+Park|Sort it by kind and tie the bag well or the rats will have it all over the yard by night.|a full black rubbish bag, tied, with a banana skin on top
Flat|c_house|#c9834f|#7fb0d8|shelter|Neighbour+Door,Tower block+Door,Moving box+Door,Loan+Couple|Room and kitchen, with a lamp in each ceiling that works.|a cutaway cube room with one window, one lamp and one chair
Barista|c_folk|#6a4630|#8fae9a|drink|Coffee+Student,Coffee+Artist,Café+Student,Coffee machine+Student,Coffee+Café|Makes coffee and draws a leaf in the milk on request.|a bearded man in a brown apron pouring milk into a cup from a great height
Burglar|c_folk|#22262b|#e8e2d0|scary,trouble||Was taught at home to wipe his feet before he climbs in anywhere.|a man in a striped jumper and black eye mask with a sack over his shoulder
Magnet|c_plug|#c9252d|#c3ced8|pretty|Tourist+Corner shop|Picks up nails and holds up lists. Two of them will push each other away until you turn one round.|a red horseshoe magnet with silver tips and two small nails hanging from it
Couple|c_folk|#b0454a|#4a6a9a|pet,pretty|Blind date+Bench,Blind date+Cinema,Small talk+Blind date,Blind date+Dance,Blind date+Duet|Supplied as a pair. Not to be separated on trams or at tables.|two people sharing one very long striped scarf
Blind date|c_day|#c43a45|#f1e0c0|scary|Wrong number+Restaurant,Café+Wrong number,Awkward silence+Restaurant,Awkward silence+Cinema,Small talk+Wrong number|Carry a flower so that you can be recognised and sit where you can see the door.|a tiny restaurant table with one red rose, one candle and two very straight chairs
Insurance|c_money|#3f6fb0|#f1f4f5|official,money|Form+Burst pipe,Money+Burglary,Form+Burglary,Money+Accident,Form+Accident,Accident+Invoice|Covers fire, water and theft, and should be kept somewhere it can't burn.|a blue umbrella full of holes held over a small house
Tower block|c_house|#a89f92|#6f8fa8|shelter|Flat+Flat,Crowd+Flat,Flat+Lift,Crowd+Neighbour|Ninety families, a lift, and a hatch on every landing for the rubbish.|a plain grey apartment block with rows of small lit windows
Police officer|c_folk|#2f4f8a|#d9a52e|scary,official,loud,trouble|Telephone+Burglary,Telephone+Bank robbery,Telephone+Burglar alarm,Argument+Nightclub,Street+Burglar alarm,Complaint+Nightclub,Accident+Telephone,Argument+Street,Argument+Square|Cap, whistle and torch.|a policeman in a dark blue uniform with a gold badge and a raised white glove
Laundry|c_home|#7fb0d8|#f4efe2|clean|Coffee+Suit,Hot dog+Suit,Suit+Kebab,Flat+Student,Suit+Pigeon,Flat+Weekend|White at the bottom of the basket, colours on top, nothing left in the pockets.|a wicker basket overflowing with blue and white clothes, one sleeve hanging out
Stamp|c_office|#8a4a2a|#c43a2f|official|Form+Office,Form+Town hall,Paperwork+Office,Paperwork+Town hall|Nothing is allowed until it has been hit with this.|a wooden rubber stamp with a round knob beside a red ink pad
Taxi driver|c_folk|#c9a02e|#5a4636|travel|Opinion+Taxi,Small talk+Taxi,Gossip+Taxi,Argument+Taxi,Money+Taxi|Sit in the back, say where you're going and shut the door properly.|a man with a moustache and flat cap leaning out of a yellow car window
Bar|c_house|#5a2f3a|#e0a02e|drink,booze,music|Café+Neon sign,Crowd+Beer,Café+Beer|For people on their way home.|a dark wooden bar counter with two stools and a shelf of glowing bottles
Drill|c_plug|#f0a020|#3a3f45|loud,build,trouble,scary|Neighbour+Weekend,Electricity+Allen key,Weekend+Flat-pack shelf,Neighbour+Flat-pack shelf|Part 212, bits not included. Hold it level and mind the pipes.|an orange electric drill with a grey bit and a dust cloud
Coffee machine|c_plug|#a83a2f|#c9cfd6|drink,warm,loud|Coffee+Office,Electricity+Coffee,Coffee+Vending machine,Barista+Office|Black on the left, white on the right. To be descaled monthly (meaning unclear).|a shiny red coffee machine with a handle, a dial and a cup under the spout
Busker|c_folk|#a8623a|#4f8f8a|music,loud|Street+Saxophone,Square+Saxophone,Saxophone+Underground,Corner+Saxophone,Street+Jazz,Jazz+Underground|Plays from when the shops open until it rains. The case is for coins.|a man in a patched coat playing with an open instrument case full of coins at his feet
Pigeon|c_street|#8b93a3|#5fa88a|pet,trouble|Square+Crumbs,Street+Crumbs,Park+Crumbs,Crumbs+Bench,Sandwich+Bench,Crumbs+Balcony,Square+Sandwich,Park+Sandwich,Square+Hot dog|Grey, green at the neck, eats what is dropped.|a plump grey pigeon with a green shimmering neck, one foot raised
Supermarket|c_house|#e0542b|#f1f4f5|eat,drink,sweet,clean,heal|Corner shop+Corner shop,Corner shop+Car park,Crowd+Corner shop|Baskets by the door, trolleys for a coin, milk at the far end.|a wide low shop building with sliding doors and a full wire trolley in front
Student|c_folk|#6a8a5a|#c4702a|pet|Loan+Takeaway,Debt+Takeaway,Hangover+Deadline,Coffee+Loan,Coffee+Paperwork|Available evenings and weekends for light work and babysitting.|a boy with messy hair and a big scarf, carrying books and a pot of noodles
Election|c_day|#3f6fb0|#c43a2f|trouble,official|Politician+Politician,Form+Politician,Promise+Politician,Crowd+Promise,Politician+Door,Doorbell+Politician|Single cross, in pencil, on a paper that is folded twice.|a wooden ballot box with a folded white paper halfway into the slot
Film|c_show|#2b2f33|#d6dade|sleep|Camera+Television,Camera+Cinema,Camera+Getaway car,Idea+Camera|In colour. There is a short interval while the reel is changed.|a silver film reel with a strip of black film curling out
Lift|c_ride|#b8bfc6|#d9a52e|travel,scary|Neighbour+Awkward silence,Crowd+Awkward silence,Electricity+Tower block,Electricity+Skyscraper,Stairwell+Tower block,Skyscraper+Stairwell,Tower block+Wire,Skyscraper+Wire|If it stops between floors, press the bell and wait with the others.|open steel lift doors with a brass frame and a yellow lit cabin inside
Vending machine|c_plug|#c4392f|#7fd0e0|eat,drink,sweet,light|Electricity+Corner shop,Electricity+Sandwich,Sandwich+Ticket machine,Cash machine+Sandwich|Put the coin in, press the number and push the flap.|a red vending machine with a glass front and rows of colourful snacks
Hangover|c_day|#8fa07a|#cfd6c0|excuse|Beer+Beer,Monday+Beer,Nightclub+Beer,Bar+Beer,Beer+Weekend|For water, dry toast and a dark room.|a greenish round head with an ice bag on top and a glass of fizzing water
Artist|c_folk|#4a6a9a|#f28a22|pretty|Idea+Student,Graffiti+Gallery,Café+Idea|Works mostly at night and pays in pictures.|a thin man in a paint-stained blue smock and beret holding a brush at arm's length
Permit|c_office|#e8dcb8|#c4302a|official|Form+Stamp,Paperwork+Stamp,Town hall+Stamp,Protest+Stamp|Pin it up where it can be read from the road until the work is finished.|a rolled certificate with a big red wax seal and a ribbon
Monday|c_day|#6b7685|#c43a2f|trouble,scary||First working day of the week, when all the offices are open.|a grey wall calendar with one red square and a drooping corner
Tourist|c_folk|#4fa3c0|#f0c23a|travel,money|Crowd+Suitcase,Street+Suitcase,Crowd+Hotel,Crowd+Fountain,Crowd+Forgotten statue,Camera+Bus|Map, camera and sensible shoes.|a man in a short sleeved shirt and a straw hat with an empty camera strap, holding a large map upside down
Copper|c_plug|#c8703a|#8a4a22|shiny,money|Burglar+Tram,Burglar+Underground,Burglar+Lift,Burglar+Socket|Soft red metal that will be gone in the morning if it's left out.|a neat coil of thick shiny red-brown copper wire tied with a bit of string
Wire|c_plug|#1d2430|#c8703a|build|Electricity+Copper,Electricity+Socket,Copper+Electrician|What goes in at one end comes out at the other, without being seen on the way.|a black cable on a wooden drum with two bright copper ends sticking out
Kebab|c_food|#a9582f|#e8d3a0|eat,warm|Food truck+Nightclub,Takeaway+Nightclub,Nightclub+Sausage|Meat in bread, with everything on it if you don't say anything.|a vertical spit of brown meat with a flatbread wrap leaning on it
Banker|c_folk|#2f3a4f|#5a9a5a|money,scary|Bank+Suit,Money+Suit,Suit+Prison,Bank+Boss,Suit+Burglar,Bank+Commuter|Dark suit, by appointment. Bring your last payslips and somebody who can sign for you.|a slim man in a pinstriped suit with a green tie and a tiny safe under his arm
Moving box|c_home|#c79a62|#8a6236|build|Flat+Rent,Argument+Flat,Argument+Couple|Cardboard, marked kitchen. Books and one fork.|an open brown cardboard box with a lamp and a teddy bear sticking up
Bank robbery|c_day|#3f7a4a|#22262b|money,trouble,scary|Bank+Burglar,Cash machine+Burglar,Burglar+Banker,Bank+Burglary|Lie down when you're told to. Your place in the queue is kept.|a cloth sack bursting with green banknotes beside a black eye mask
Telephone|c_plug|#1d2430|#d9a02e|loud,pet||Talk into the lower end and listen at the upper one. It won't work the other way up.|an old black table telephone with a round dial, the receiver lying on top and a curly cord
Office|c_house|#8fa3b5|#e8dcc4|sleep|Commuter+Lift,Commuter+Skyscraper,Crowd+Skyscraper,Paperwork+Skyscraper,Commuter+Paperwork,Paperwork+Tower block,Paperwork+Paperwork|Desk, chair, lamp and a hook for the coat, one set to each person.|a row of small grey desks with partition walls and one lit lamp
Deadline|c_day|#c4302a|#22262b|scary|Monday+Boss,Contract+Monday,Promise+Monday|Date by which it has to be handed in. Write it on the wall.|a red alarm clock with a lit fuse coming out of the top
Lift music|c_show|#c9d2b8|#a8b0b8|music,sleep|Saxophone+Lift,Jazz+Lift,Lift+Radio,Jazz+Supermarket,Jazz+Waiting room,Helpline+Jazz,Duet+Lift|Soft music without words, for journeys of up to nine floors.|a small beige wall speaker with a yawning music note floating out
Barbecue|c_home|#2b2f33|#e8542b|warm,eat,hot,trouble|Sausage+Balcony,Sausage+Park,Sausage+Weekend,Park+Weekend,Petrol+Sausage|Light it in good time and don't use it indoors.|a round black kettle barbecue with glowing coals and three sausages
Dance|c_show|#c43a4a|#f4d35a|loud,pretty|Jazz+Couple,Couple+Old record,Concert+Couple,Crowd+Nightclub,Nightclub+Couple,Loudspeaker+Old record,Duet+Couple,Couple+Radio|Hold your partner with the right hand and count to yourself with your mouth shut.|a couple mid-swing, her red skirt flying and his foot on hers
Ambulance|c_ride|#f6f6f2|#e0392f|heal,loud,travel|Doctor+Engine,Engine+Hospital,Accident+Engine|Pull over to the side and let it through, even when you have right of way.|a white ambulance with a red stripe and a blue lamp on the roof
Post office|c_house|#d8382b|#f0c23a|official,write|Queue+Stamp,Corner shop+Stamp,Stamp+Moving box,Queue+Moving box|Parcels kept for a week, for people who were at home when the note said they were out.|a red letter box with a yellow horn emblem in front of a small counter window
Rat|c_street|#7a6f69|#e0b0a0|scary,pet,trouble|Rubbish+Rubbish,Rubbish+Underground,Dark alley+Rubbish,Rubbish+Tunnel,Street+Rubbish,Dark alley+Crumbs|Brown, long tail. Keep the lid on the bin.|a grey-brown rat sitting up with a slice of cheese in its paws
Radio|c_plug|#b0573a|#f1e3c4|loud,music,pet,sleep|Electricity+Jazz,Car+Jazz,Jazz+Taxi,Jazz+Wire,Headline+Loudspeaker|Pull out the aerial and turn the knob slowly until the hissing stops.|a small red table radio with a round cream dial and one antenna
Skyscraper|c_house|#5f8fb8|#c9dbe6|scary,shiny|Lift+Office,Lift+Tower block,Tower block+Tower block|Goes up for longer than the ladder does.|a tall office block with rows of blue glass windows, a flat top and one small white cloud
Television|c_plug|#5a4636|#7fc4e0|light,loud,sleep|Electricity+Film,Electricity+Cinema,Cinema+Sofa,Flat+Cinema,Film+Sofa,Camera+Radio,Radio+Photo,Radio+Film|For indoor use. There is snow on all of the channels so far.|a small old wooden television with a rounded blue screen and two antennas
Takeaway|c_food|#f1ead6|#c43a2f|eat,warm|Telephone+Flat,Telephone+Sofa,Telephone+Restaurant,Kebab pizza+Telephone,Flat+Kebab pizza,Moped+Kebab pizza,Moped+Restaurant,Doorbell+Kebab pizza|Delivered hot in a paper bag, with forks for as many people as you look like.|a white folded food carton with a wire handle and two chopsticks
Lost property|c_house|#7a6a8a|#d9a52e|shelter|Lost umbrella+Lost umbrella,Lost umbrella+Underground,Lost umbrella+Office,Underground+Suitcase,Bus+Suitcase|Describe what you've lost before you are shown the umbrellas.|a wooden shelf crammed with umbrellas, a trombone, a hat and a set of false teeth
Forgotten statue|c_street|#6f9a86|#4a5f58|scary,pretty|Square+Pigeon,Politician+Pigeon,Park+Politician|Bronze, one arm out, name worn off the plate.|a green bronze statue of a man in a long coat pointing, a pigeon on his head
Colleague|c_folk|#5f8fa8|#e0b03a|pet|Neighbour+Office,Commuter+Office,Gossip+Office,Gossip+Coffee machine|Sits opposite, takes milk and no sugar.|a smiling man in a yellow tie holding two mugs at a desk partition
Blues|c_show|#2f4f8f|#c9a35a|music,sleep|Saxophone+Monday,Saxophone+Hangover,Jazz+Monday,Jazz+Hangover,Drizzle+Jazz,Duet+Monday|Slow and low, for late in the evening, with one person singing to himself.|a blue harmonica with a single tear and a bent hat on top
Modern art|c_show|#f0c23a|#d8302b|pretty,money|Idea+Rubbish,Rubbish+Artist,Idea+Artist,Artist+Gallery|Paint and other things on wood. Tell the cleaner which wall it's on.|a banana skin on a white pedestal with a small gold frame around it
Stairwell|c_house|#b8a890|#7a5f48|shelter,scary|Power cut+Lift,Out of order+Lift,Power cut+Tower block,Power cut+Escalator,Queue+Lift|Light switch on every other landing. Prams go under the bottom step.|a spiral of beige stairs with a brown handrail seen from above
Invoice|c_money|#f1ead6|#5a7a9a|official|Money+Plumber,Form+Plumber,Money+Doctor,Money+Consultant,Consultant+Meeting,Electrician+Money|For one hour's work, parts and travel to the door.|a long curling white bill with a little hammer lying on it
Consultant|c_folk|#4a5a6a|#d9c27a|trouble|Opinion+Suit,Idea+Suit,Idea+Invoice,Money+Opinion,Money+Start-up,Start-up+Suit|Paid by the day and brings his own pointer.|a man in a light grey suit pointing at a board with one arrow, two watches on his wrist
Engine|c_ride|#8b98a5|#c9252d|loud,travel,hot||Small bangs in a closed box, one after the other, all going the same way.|a car engine out of its car: a grey block with four silver cylinder heads on top, a red fan at the front and two small puffs of smoke
Burglary|c_day|#4a4f6a|#d9a52e|trouble,scary,excuse|Flat+Burglar,Burglar+Door,Burglar+Tower block,Money+Burglar,Burglar+Office,Burglar+Hotel,Corner shop+Burglar,Bicycle+Burglar|Drawers open, silver gone, list enclosed for the insurance.|an open drawer turned upside down with one sock and a broken lock
Burst pipe|c_day|#4fa3d8|#b06a3a|trouble,excuse|Flat+Drill,Tower block+Drill,Basement+Drill,Drill+Hotel|Shut the stopcock first, which is under the sink and behind the bucket.|a copper pipe with a crack and water spraying out in three jets
Beer|c_food|#e0a02e|#ffffff|drink,booze,sleep|Money+Bar,Bar+Colleague,Commuter+Bar,Bar+Student|Serve cold.|a tall glass of golden beer with thick white foam
Sandwich|c_food|#e0b878|#6fae4a|eat|Commuter+Corner shop,Commuter+Supermarket,Commuter+Takeaway,Takeaway+Meeting|Cheese and cucumber.|a triangle sandwich with lettuce and cheese in a clear wedge packet
Cinema|c_house|#a82a2a|#f4d35a|sleep|Crowd+Television,Crowd+Film,Neon sign+Film,Film+Square|Seats 200, and no crisps after the lights have gone down.|a red theatre front with a curved canopy of yellow light bulbs
Printer|c_plug|#c9cdd0|#3f4a5a|write,loud|Electricity+Office,Office+Paper jam,Electricity+Paperwork|Paper goes in at the top and comes out with writing on it that has to be read.|a grey office printer with a sheet sticking out like a tongue and a red blinking lamp
Graffiti|c_show|#3fae5a|#e0542b|pretty,trouble,write|Street+Artist,Artist+Underground,Tram+Artist,Artist+Tunnel,Dark alley+Artist|Not to be done on walls. The one on the black shop window is written from the inside.|a brick wall with a bold green and orange swirl and a dripping spray can
Meeting|c_office|#8a6a4a|#c9d2d9|sleep,official,excuse|Small talk+Office,Idea+Office,Crowd+Office,Awkward silence+Office,Colleague+Colleague,Coffee+Boss,Office+Boss,Monday+Office,Colleague+Boss,Crowd+Idea|The manual says how a meeting is opened but not how it is closed, so it goes on.|an oval brown table seen from above with six chairs and one tired biscuit plate
Restaurant|c_house|#8a2f2a|#f4efe2|eat,warm,drink|Money+Takeaway,Café+Money,Café+Suit,Banker+Café|Table at the front, or by the kitchen door if you come without booking.|a silver dome lifted over a tiny pea on a very large plate
Petrol|c_ride|#c9252d|#ffd23a|travel,hot,trouble|Motorway+Corner shop,Motorway+Supermarket|Five litres, for engines. Keep the lid on, and keep it away from matches.|a red metal jerrycan with a yellow stripe and one drop at the spout
Paper jam|c_office|#d6dade|#c4302a|trouble,excuse|Deadline+Printer,Paperwork+Printer,Monday+Printer,Contract+Printer|One sheet, folded many times, behind flap C.|a sheet of paper crumpled like an accordion sticking out of grey rollers
Crumbs|c_food|#d8a862|#a87a3a|eat|Sandwich+Sofa,Suit+Sandwich|Brush them off by the bench, where the pigeons are.|a small scatter of golden crumbs with one ant carrying the largest
Potted plant|c_home|#4f9a4a|#b8653f|pretty,pet|Dandelion+Office,Dandelion+Flat,Dandelion+Balcony,Park+Office|Water it from below on Fridays and keep it out of the draught.|a slightly drooping green rubber plant in a brown pot
Burglar alarm|c_plug|#d8382b|#f4f0e6|loud,trouble,scary|Electricity+Burglar,Electricity+Burglary,Burglar+Wire,Burglar+Doorbell|Rings until it is switched off with the small key that hangs behind the picture.|a red alarm bell box on a wall with a flashing blue lamp
Tunnel|c_street|#6a6f76|#1f2226|travel,scary,shelter|Motorway+Drill,Motorway+Underground,Drill+Underground,Roadworks+Underground|Switch the lights on before you go in, and don't overtake.|a stone tunnel mouth with a black hole and two small headlights inside
Getaway car|c_ride|#2b2f3a|#c43a2f|travel,trouble|Burglar+Engine,Bank robbery+Engine,Burglary+Engine|Dark blue, full tank, no plates.|a whole black car seen from the side, the door standing open and three banknotes in the air over it
Sick day|c_day|#d8b04a|#f4efe2|sleep,excuse,heal|Telephone+Monday,Monday+Doctor,Monday+Answering machine|Cough before you give your name and ring from indoors.|a thermometer beside a telephone receiver and a crumpled handkerchief
Loophole|c_office|#c9b98f|#7fd0c0|official,excuse||Between a pair of commas in section 14, until somebody reads it again.|a stiff legal document with a round hole in it and a tiny man climbing through
Rubbish truck|c_ride|#4f8f3f|#f28a22|clean,loud|Car+Rubbish,Rubbish+Monday,Engine+Rubbish|Comes before anyone is up. Put the bins out before you go to bed.|a green rubbish truck with an open back and an orange lamp
Remote control|c_home|#2b2f33|#c43a2f|trouble|Television+Sofa,Argument+Television,Manual+Television|Point it at the set and press hard. Usually found down the side of the sofa.|a black remote control with colourful buttons and tape over the battery lid
Sofa|c_home|#b0573a|#7a3f2a|sleep|Flat+Television,Flat+Couple,Couple+Television|Red, with room for one lying down.|a plump rust red three-seat sofa with a dent in one cushion
Hospital|c_house|#f1f4f5|#d8382b|heal,scary|Doctor+Doctor,Accident+Ambulance,Accident+Doctor,Accident+Waiting room,Ambulance+Waiting room|Blue line on the floor for the doctor, red line for the car park.|a white building with a red cross on the front and many windows
Prison|c_house|#7a7f85|#3a3f45|shelter,scary,sleep|Burglar+Police officer,Police officer+Getaway car,Police officer+Bank robbery|Single room, central, with a view of the yard. Meals are served at fixed hours.|a square grey building with one barred window and two hands holding the bars
Laundered money|c_money|#8fd0b0|#7fb0d8|money|Money+Washing machine,Bribe+Washing machine,Banker+Washing machine|Wash at a low heat and iron it while it's still damp.|three green banknotes hanging from a washing line with wooden pegs, dripping
Doorbell|c_plug|#d9a02e|#f3efe4|loud|Electricity+Door,Wire+Door,Door+Electrician|Press once and step back so that they can see who you are from upstairs.|a round brass doorbell with a white button and two small brass bells above it
Electrician|c_folk|#3f6fb0|#ffd23a|build,light|Electricity+Plumber,Wire+Plumber,Power cut+Telephone,Electricity+Student|Has tried them all and knows which of the wires is the live one.|a man in blue overalls and thick yellow rubber gloves whose hair stands straight up
Another meeting|c_office|#9a7a5a|#7f8a95|sleep,excuse|Meeting+Meeting,Meeting+Boss,Idea+Meeting,Colleague+Meeting,Committee+Committee,Meeting+Committee,Monday+Meeting,Boss+Minutes|Called to agree on what was said in the last one.|two identical small oval tables stacked on top of each other, chairs and all
Switchboard|c_talk|#7a4a2a|#d9a02e|build|Telephone+Wire,Telephone+Office,Telephone+Tower block,Telephone+Skyscraper|Board with four hundred holes and cords for putting one caller through to another.|a brown wooden telephone switchboard full of small round holes with a few red cords plugged in
Gallery|c_house|#f4f4f0|#c43a2f|pretty|Crowd+Modern art,Tourist+Modern art,Banker+Modern art|Free entry, but bags and umbrellas have to be left at the desk.|a white empty wall with a gold frame around a fire extinguisher
Committee|c_office|#7a6a55|#c9b98f|official,sleep|Form+Meeting,Paperwork+Meeting,Stamp+Meeting,Neighbour+Meeting,Meeting+Town hall|Meets on a date to be agreed.|five round bald heads in a row behind a long table, all with their arms crossed
Bench|c_street|#3f7f4a|#a9703f|sleep|Park+Sofa,Square+Sofa,Bus stop+Sofa,Park+Pensioner,Park+Couple|Iron legs and three planks. The brass plate is polished every May.|a green wooden park bench with cast iron legs
Old magazine|c_home|#e08a5a|#7fae9a|write,sleep|Headline+Waiting room|Some pages missing and the crossword filled in, with ink.|a worn curled magazine with a faded lady in a sun hat on the cover
Waiting room|c_house|#a8c0b0|#d8b98a|sleep,scary,shelter|Queue+Sofa,Queue+Bench,Queue+Doctor,Queue+Old magazine,Queue+Hospital|Take a chair and a magazine. Your name will be called, though not for some time.|a row of three pale green chairs with a small table and a fish tank
Door|c_home|#3f7a5a|#d9a52e|shelter,build|Flat+Stairwell,Doorbell+Stairwell,Flat+Doorbell,Flat+Street|Oak, painted green. The handle turns to the left.|a green flat door with a brass letter slot and a peephole
Weekend|c_day|#ffc83a|#4fa3d0|sleep,heal|Deadline+Beer,Deadline+Sofa,Monday+Loophole|Rest on the first day. The second goes to the ironing.|a sun and a coffee cup side by side on a folded checked blanket
Engaged|c_talk|#c9252d|#1d2430|excuse|Telephone+Telephone,Telephone+Small talk,Telephone+Rush hour,Gossip+Switchboard|Short tones. Hang up and try again in a little while.|two black telephone receivers knotted together by their own curly cords
Refund|c_money|#4fa06a|#f4efe2|money|Insurance+Loophole,Invoice+Loophole,Fine+Loophole,Complaint+Loophole,Electricity bill+Loophole|Full amount, on presentation of the receipt.|a hand coming out of a counter window holding a banknote, reluctantly, with two fingers
Underground|c_ride|#5a6a7a|#e8b83a|travel,warm,shelter|Crowd+Tunnel,Electricity+Tunnel,Tram+Tunnel,Bus+Tunnel,Commuter+Tunnel,Tram+Escalator,Street+Escalator|Stand close together and look at the floor until your stop.|the round front of a grey train with two yellow lights coming out of a dark hole
Boss|c_folk|#3a3f4a|#c43a2f|scary,loud|Suit+Office,Suit+Skyscraper,Suit+Colleague|Corner office, thick carpet, a telephone of each colour.|a large man in a grey suit leaning back with his shoes on a desk
Answering machine|c_plug|#4a525a|#c9252d|excuse,write|Telephone+Old record,Telephone+Suitcase,Telephone+Weekend|Speak after the tone. Say your name, your number and whatever it was you rang about.|a small grey box with a cassette window, one red lamp and a black telephone receiver leaning against it
Minutes|c_office|#f3efe4|#8a4a22|official,sleep|Meeting+Pen on a chain,Meeting+Manual,Printer+Meeting,Committee+Pen on a chain|Everything said at the meeting, in order, up to the last item, which is still open.|a tall narrow notebook with a brown coffee ring on the cover and a pencil on a string
Suitcase|c_home|#8a5230|#d9a52e|travel|Tourist+Moving box,Moving box+Hotel,Laundry+Tourist,Moving box+Weekend|Brown leather, with straps and a label on the handle that hasn't been filled in.|a brown leather suitcase with brass corners and a sleeve sticking out
Balcony|c_house|#c9583a|#8a93a0|pretty|Flat+Bench,Flat+Barbecue,Flat+Potted plant|Railing, one chair and a box of earth. Rugs are to be shaken before breakfast.|a small iron balcony with a folding chair and a flower box
Fountain|c_street|#7fc4e0|#b9b2a5|pretty,drink,clean,shiny|Square+Burst pipe,Street+Burst pipe,Park+Burst pipe|Leak in the middle of the square, approved for lunch.|a round grey stone fountain with one blue jet of water
Plumber|c_folk|#3f7fb0|#c9833a|build|Telephone+Burst pipe,Neighbour+Burst pipe,Invoice+Burst pipe,Basement+Burst pipe|Boots, wrench and a bag of washers.|a man in blue overalls with a big red wrench, sucking air through his teeth
Laundrette|c_house|#7fc0d8|#f1f4f5|clean,warm|Washing machine+Washing machine,Street+Washing machine,Queue+Laundry,Street+Laundry|Open all night. Bring your own soap, as what is put out is gone by the morning.|a row of three round washing machine doors in a pale blue wall with a bench
Numbered account|c_money|#c9cfd6|#3f8f5a|money|Bank+Loophole,Loophole+Laundered money,Bribe+Loophole,Money+Loophole|Known by a number only, and the bank hasn't got a list.|a steel safe door with a dial, standing on a small snowy mountain top
Hotel|c_house|#a8743f|#d9a52e|sleep,shelter|Flat+Tourist,Tower block+Tourist,Tourist+Skyscraper,Flat+Suitcase,Tower block+Suitcase|Clean beds, made every morning in case of guests.|a brass reception bell in front of a board with rows of hanging keys
Pensioner|c_folk|#a8a08a|#7a4a5a|pet|Pigeon+Bench,Complaint+Bench,Opinion+Bench,Pigeon+Crumbs|Let her sit down first, and she'll tell you about the funeral and then about the bus.|an old lady in a mauve hat with a wheeled shopping bag and a paper bag of crumbs
Landlord|c_folk|#7a5a3a|#d9a52e|scary,trouble|Neighbour+Rent,Door+Rent,Tower block+Rent,Flat+Banker|Lives on the ground floor, collects in person and has all of the keys but one.|a stout man in a brown waistcoat with a huge ring of keys and an open palm
Doctor|c_folk|#f1f4f5|#4fa3a0|heal,scary|Student+Hospital,Student+Ambulance,Sick day+Waiting room|Say where it hurts and for how long. Bring what you have taken for it.|a woman in a white coat with a stethoscope and a round mirror on her forehead
Flat-pack shelf|c_home|#dcc08a|#a9834f|build|Moving box+Allen key,Flat+Allen key,Supermarket+Allen key,Manual+Moving box,Manual+Supermarket|Put it together as in figures 1 to 9 and screw it to the wall before you load it.|a crooked pale wooden bookshelf with one plank upside down
Basement|c_house|#4a4f57|#8a6a4a|shelter,sleep,scary|Stairwell+Stairwell,Stairwell+Town hall,Stairwell+Tunnel,Rat+Stairwell|Deep, dry and quiet, with no reception.|a short flight of stone steps going down to a heavy grey door with a small dark window
Allen key|c_home|#aab2b9|#6f7a85|build|Flat-pack shelf+Flat-pack shelf|Six-sided and bent at one end. Keep it, as there will be more shelves.|a small bent steel six-sided key shaped like a corner
Free lunch|c_food|#e0b878|#4fa06a|eat|Restaurant+Loophole,Sandwich+Loophole,Takeaway+Loophole,Hot dog+Loophole,Loophole+Kebab pizza|Sandwich, apple and a talk about pensions.|a golden tray with a sandwich, an apple and a slip of paper torn in half
Moped|c_ride|#2f8f8a|#d9a02e|travel,loud,trouble|Bicycle+Engine,Engine+Student,Engine+Takeaway|One seat, and a box behind it for deliveries. A helmet has to be worn.|a small teal moped with a round headlamp and a cloud of blue smoke behind it
Lawnmower|c_ride|#3a8f4a|#c9252d|loud|Engine+Park,Engine+Neighbour,Dandelion+Engine|Keep your feet well back and pick up the stones first.|a green lawnmower with a red motor and a spray of cut grass
Timetable|c_office|#f3efe4|#3f6fb0|travel,official||Written by two men in one night. The times in it are the times it comes.|a tall white board on a blue pole covered in neat rows of small dots, a clock without numbers on top
Escalator|c_ride|#7a838c|#e0a62e|travel|Electricity+Stairwell,Stairwell+Underground,Lift+Stairwell,Stairwell+Supermarket,Stairwell+Wire|Stand on the right and hold the rail.|a short grey escalator with black handrails and yellow step edges
Miracle|c_day|#ffe27a|#7fb8e0|heal|Engine+Traffic jam,Tram+Timetable,Plumber+Weekend|Not covered by this manual. Tell the caretaker, and stay for as long as it lasts.|a small red car with a golden glow round it and four tiny people cheering out of its windows
Kebab pizza|c_food|#d9a02e|#c9252d|eat,warm||Dough from Anton's recipe, meat and onions from the van.|a round pizza with melted cheese and slices of sausage, one slice pulled a little way out
Rent|c_money|#8a5a3a|#5a9a5a|scary|Money+Flat,Money+Landlord,Flat+Landlord,Monday+Landlord,Door+Landlord|Half your wages, on the first of the month.|a tiny house with an open mouth for a door, swallowing a banknote
Clue|c_street|#1f1f24|#f4efe2|scary|Police officer+Burglary,Burglary+Detective,Bank robbery+Detective,Rubbish+Detective,Camera+Detective,Burglary+CCTV|Single black footprint, found on the pavement.|one black footprint on a grey paving stone, with a brass magnifying glass lying beside it
Washing machine|c_plug|#f1f4f5|#5fa8d0|clean,loud|Electricity+Laundry,Electricity+Laundrette,Flat+Laundry,Flat+Laundrette,Laundry+Laundry|Put a wedge under the left foot (part 9) or it will walk when it spins.|a white washing machine with a round window full of blue foam
Old record|c_show|#22262b|#c4502f|music|Jazz+Pensioner,Jazz+Moving box,Blues+Pensioner|Scratched in the best place. Those who know it well hum the scratch along with the rest.|a black record with an orange centre half out of a worn square sleeve
Start-up|c_office|#e0567a|#3f6fb0|money,trouble||Name, logo and a director aged eleven. Product to follow.|a cardboard box used as a desk with a potted plant, a paper flag and a very small swivel chair
Lap dog|c_home|#e6d2b0|#c43a2f|pet,loud|Celebrity+Rat,Pensioner+Rat,Celebrity+Suitcase|Comes with its own raincoat and has to be carried on the escalator.|a tiny fluffy cream dog with a red bow, held on a tasselled cushion
Duet|c_show|#7a4a8a|#d9a02e|music||Saxophone at one end of the line, humming at the other.|a golden saxophone with its bell pressed to a black telephone receiver, small round notes floating between them
Detective|c_folk|#8a7048|#3a3f45|scary|Police officer+Clue,Journalist+Clue,Clue+Clue,Suit+Clue|Hat, notebook and bad shoes.|a man in a crumpled trench coat and hat bending over with a magnifying glass
Free parking|c_street|#2f6fd0|#ffd45a|money|Parking space+Miracle,Parking meter+Miracle,Car park+Miracle,Traffic warden+Miracle|All day, right outside, for whoever gets there first.|an empty white-lined parking space glowing with golden light, a small choir of pigeons above
The plot|lost|#4a4f5a|#c9ccd2|sleep,scary||The man in the coat, from the beginning.|a silver film reel with the black film strip pulled out and tangled into a big knot
Somebody's patience|lost|#f2c14e|#8a5a34|sleep||Worn so thin that you can see your hand through it.|a yellow rubber band stretched very long and thin between two wooden pegs, about to snap
The thirteenth floor|lost|#9aa5b1|#ffd76a|shelter,scary||Between twelve and fourteen. The tenants came out when they heard the lift stop.|one single storey of a grey block of flats with a bare slab under it and one over it, six windows lit in yellow
The right exit|lost|#1f6fb5|#f7f9fb|travel||Third on the right, signposted.|a round blue road sign on a post with one white arrow bending off to the side
The third thing|lost|#d9a84a|#2b2b30|light||It was batteries.|a brown paper shopping bag with two small copper and black batteries sticking out at the top
A whole afternoon|lost|#ffc928|#8fb0c4|warm,pretty||Dry, sunny and unused, from the middle of May.|a big golden sun trapped behind a lowered pale blue window blind, shining out between the slats
The deposit|lost|#4f9a5a|#cfe6c8|money||Full amount, less the filling of one small hole.|a thick bundle of green banknotes with one small round hole drilled straight through the middle
The last digit|lost|#eab898|#1e4aa8|excuse||A seven that came to look like a one from dancing.|an open hand, palm up, with a row of small blue ink smudges across it, the last one smeared out
The empty seat|lost|#1f6fb5|#c3ced8|sleep||Blue, with good springs. May be sat in even if others are standing.|one empty blue tram seat with a shiny steel handle on its corner and a small sag in the cushion
One percent|lost|#e0503c|#c3ced8|excuse||Enough for one more sentence if you leave out hello.|a glass battery that is almost empty, with one thin glowing red stripe at the very bottom
The stream|lost|#4fb0e0|#8b98a5|drink,clean,pretty||Cold and clear. The road is only on top of it.|clear blue water running out of a round grey pipe, with a small silver fish and two green reeds
A clean conscience|lost|#ffffff|#8fc4e8|sleep||As good as new from only being worn on Sundays.|a spotless white shirt on a wooden hanger, freshly ironed, with one bright sparkle on the chest
The good intentions|lost|#f7f9fb|#3fa35a|excuse||Used for a week in January and kept dry since.|a pair of brand new white running shoes in an open green shoebox
That man's name|lost|#f7f9fb|#c9252d|pet||Espen, as you'd have known if you had asked him in the first week.|a white name badge with a red top edge and a steel clip, completely blank
A sense of humour|lost|#e0302a|#1f2f5f|heal||Very dry after so long in a drawer.|a round red clown nose sitting on the front of a flat navy uniform cap
The short cut|lost|#8f4a34|#ffd76a|travel||Four minutes faster than the square if you mind the bins.|a narrow dark gap between two tall brick walls with warm yellow light at the far end and one round dustbin
The meaning of life|lost|#fbf7ec|#8a5a34|write||One napkin, legible down to the word therefore and brown from there.|a folded white paper napkin with faint blue scribbles and one big brown ring from a cup across the middle
An honest day's work|lost|#8a6a4a|#f2b233|build||Used once, on a Monday. The yellow gloves are included.|a spade with a muddy blade standing upright, a pair of worn yellow work gloves hanging over its handle
The second shoe|lost|#7a4a2c|#3a2418|loud||Brown, a man's, with a heavy heel.|one big heavy brown leather shoe falling heel first, with two short lines in the air above it
The urgent message|lost|#f3e6c0|#8a93a0|write||Extremely urgent, with breadcrumbs in the fold.|a tiny rolled up paper tied with red string to an orange pigeon leg with a little grey feather at the top
The punchline|lost|#9a5f34|#f7f9fb|loud,heal||Is funnier when he tells it and does the horse.|the head of a laughing brown horse with big teeth and a white napkin tied round its neck
The school bag|lost|#d23c2e|#f2c14e|write||Red, with both straps. The homework in it is done and was due three years ago.|a small red school bag with brown straps and a spotted old banana sticking out of the pocket
The true story|lost|#efe6cf|#2b2f38|write,trouble||Handle with care. It's all true and there are names in it.|a thick bundle of yellowed pages tied with string, almost hidden under a very large black hat
The boiler room key|lost|#6f7780|#f28c1a|warm||The only key on the ring without a label.|one old dark iron key with a round head, its teeth glowing orange as if it were hot
The blue note|lost|#1e4aa8|#7fb2ea|music,pretty||Hard to find because it lies in between the keys.|one shiny cobalt blue music note with its stem bent over like a tired flower
The whole truth|lost|#d9a02e|#f7f9fb|scary||Short enough for the back of an envelope if you leave out the reasons.|a pair of brass scales with one tiny white pebble in the left pan, and that pan all the way down
The 8.14|lost|#f2c230|#5a6570|travel||On time, with a window seat kept for him and one for his father.|a small yellow old tram with its front lamp lit and cobwebs hanging from its roof
The masterpiece|lost|#c98a4a|#3f8fe0|pretty,money||Mixed materials. The coffee filter is part of it.|a wobbly tower of a dented tin can, a bent fork and an old light bulb tied with blue string, on a white pedestal
The opening day|lost|#d9a02e|#c9252d|pretty||A Tuesday, with clean shutters and a good morning that had been practised.|a round brass shop bell with a big red ribbon bow on top and one black fingerprint on its side
The first handshake|lost|#f7f9fb|#22242a|warm||Still remembered by the one who held out his hand.|a small white lady's glove lying flat, with four black finger marks across the back of it
A goodnight|lost|#f2b84b|#4a4f5a|sleep||Unused. Kept ready at the same door every evening.|a lit candle in a small brass holder standing on a grey stone doorstep
The goodbye|lost|#f7f9fb|#9fb4c8|travel||It would have taken less than five minutes.|a white handkerchief waving in the air all by itself, with no hand holding it
`
},
{ PEOPLE: [
  { id: 'berit', name: 'Berit', job: 'traffic warden', love: 'official', hate: 'excuse', look: 'a stern woman of fifty with short iron grey hair under a flat navy cap with a yellow band, a navy uniform coat, a silver whistle on a cord, reading glasses low on her nose' },
  { id: 'osman', name: 'Osman', job: 'drives a taxi at night', love: 'warm', hate: 'travel', look: 'a kind man of fifty five with a grey moustache, tired eyes, a brown leather jacket over a knitted green jumper, a flat grey cap' },
  { id: 'frida', name: 'Frida', job: 'barista, doctor of philosophy', love: 'write', hate: 'money', look: 'a young woman with a messy dark bun with a pencil stuck through it, big round black glasses, a mustard yellow jumper and a dark green apron' },
  { id: 'stian', name: 'Stian', job: 'consultant', love: 'money', hate: 'build', look: 'a smooth man of thirty five with slicked back blond hair, very white teeth, a sharp light blue suit without a tie, a small earpiece in one ear' },
  { id: 'fru_lie', name: 'Mrs Lie', job: 'third floor, hears everything', love: 'clean', hate: 'loud', look: 'a small old woman with tight white curls, a lilac dressing gown, a drinking glass held to one ear, narrow suspicious eyes' },
  { id: 'knut', name: 'Knut', job: 'feeds the pigeons', love: 'pet', hate: 'trouble', look: 'a round old man with rosy cheeks, a wild white beard, a big moss green coat, and a grey pigeon sitting on his brown hat' },
  { id: 'tariq', name: 'Tariq', job: 'kebab, open till five', love: 'eat', hate: 'heal', look: 'a cheerful man of forty with a black beard, a white paper hat, a red and white striped apron, a gold chain, one eyebrow up' },
  { id: 'milo', name: 'Milo', job: 'eleven, has a business', love: 'shiny', hate: 'clean', look: 'a boy of eleven with brown skin and short curly black hair, a much too large grey suit jacket, a red clip-on tie, a missing tooth and a very confident look' },
  { id: 'ingrid', name: 'Ingrid', job: 'journalist', love: 'trouble', hate: 'sleep', from: 8, look: 'a sharp woman of forty with a straight red bob, a beige trench coat with the collar up, a green scarf, a pen behind one ear' },
  { id: 'bosse', name: 'Bosse', job: 'caretaker, comes up when he has to', love: 'build', hate: 'pretty', from: 12, look: 'a heavy bald man of sixty with a big ginger moustache, blue overalls, a huge ring of keys on his chest and a toothpick in the corner of his mouth' },
  { id: 'nadia', name: 'Nadia', job: 'saxophone, fourth floor', love: 'music', hate: 'official', from: 17, look: 'a woman of thirty with brown skin and a big cloud of black curls, large gold hoop earrings, a purple velvet jacket, eyes half closed' },
  { id: 'ragnhild', name: 'Ragnhild', job: 'judge, retired, collects excuses', love: 'excuse', hate: 'shiny', from: 23, look: 'a tall elegant woman of seventy five with a silver page cut, a black coat with a stiff white collar, a string of pearls, one eyebrow raised as if you had just said something' },
  { id: 'thorvald', name: 'Thorvald', job: 'waiting for the tram, as his father did', love: 'light', hate: 'shelter', from: 30, look: 'a thin man of seventy with a long face and a long grey beard, a faded yellow raincoat with the hood down, moss on one shoulder and a tiny snail on the other, patient eyes' },
  { id: 'vilde', name: 'Vilde', job: 'artist, misunderstood', love: 'scary', hate: 'eat', from: 38, look: 'a pale young woman with a blunt black fringe and one long blue strand, a paint-stained white shirt, dark red lipstick, looking slightly past you' },
  { id: 'soot', name: 'Soot', job: 'the black shop', love: 'clean', hate: 'pretty', from: 1e9, look: 'a small creature made of nothing but soot, clearly not a human being: one round fuzzy pitch black ball, no skin, no hair, no ears, no nose, two very big round white eyes with small black pupils, a small dark grey apron, a few loose flakes of soot around it' },
  { id: 'inspector', name: 'The inspector', job: 'from the council', love: 'official', hate: 'trouble', from: 1e9, look: 'an extremely thin grey man in a grey hat and a grey coat with a clipboard held to his chest, a face as smooth as a stone, tiny eyes very close together' }
] },
{
  STORIES: {
    berit: { steps: [
      ['The car on the pavement outside the bakery was there before the bakery was. I\'d like something to put under its wiper.', ['Fine', 'Complaint', 'Form', 'Invoice']],
      ['The man in the car outside the bakery has asked my name. I need something for under the wiper that isn\'t a fine.', ['Dandelion', 'Photo', 'Apology']],
      ['He\'s taking me out in that car if he has to push it himself. Where could we stop without my having to write us up?', ['Parking space', 'Car park', 'Free parking', 'Parking meter']]
    ], end: 'Berit and the man in the car were married in a bus lane, at an hour when it was free. The fine she wrote them is framed in the hall.' },
    osman: { steps: [
      ['A young man\'s asleep in my back seat. What could I hold under his nose to wake him gently?', ['Coffee', 'Espresso', 'Cold coffee', 'Hot dog', 'Kebab', 'Sausage', 'Takeaway', 'Kebab pizza']],
      ['He can\'t remember where he lives. It\'s high up, he says, and there\'s a drill going on the floor above. Where would that be?', ['Tower block', 'Stairwell', 'Flat', 'Skyscraper']],
      ['He lives in my own building, right above me, and in all these years we\'d never met. We\'d like something to sit on.', ['Sofa', 'Bench', 'Suitcase', 'Moving box']]
    ], end: 'On Sundays Osman and the neighbour sit there till one of them has to be driven home. It\'s one floor up, or one floor down.' },
    frida: { steps: [
      ['A customer asked me what\'s good. He meant the cakes, but I\'ve got to get it down on paper.', ['Form', 'Pen on a chain', 'Paperwork', 'Printer', 'Old magazine']],
      ['He read what I wrote and left his job. Now his whole office wants a copy, and I can\'t write it out that many times.', ['Printer', 'Headline', 'Journalist']],
      ['Hundreds of people have read my paper and left their jobs. What comes every month and frightens them back to work?', ['Rent', 'Electricity bill', 'Debt', 'Landlord', 'Invoice']]
    ], end: 'His colleagues went back to work. He still comes in every morning for the usual, and Frida, who questions everything, hasn\'t asked him what that is.' },
    stian: { steps: [
      ['My mother\'s coming to see where I work, which is a table in a café. We\'re looking for a door with my name on it.', ['Office', 'Bank', 'Skyscraper', 'Door']],
      ['My mother\'s so proud of the office that she wants to meet the people I work with. We\'d need some of those before lunch.', ['Colleague', 'Committee', 'Meeting', 'Boss', 'Consultant', 'Start-up', 'Student', 'Neighbour', 'Pensioner', 'Busker']],
      ['She stayed on. She\'s head of department now, and she\'s booked a talk with me about what I do. I need to get out of it.', ['Excuse', 'Lie', 'Another meeting', 'Sick day', 'Loophole', 'Meeting', 'Delay', 'Traffic jam', 'Strike', 'Accident', 'Power cut', 'Paper jam', 'Hangover', 'Burst pipe', 'Engaged']]
    ], end: 'Stian\'s mother had to let him go in the end. She did it on a Friday and had made him a packed lunch.' },
    fru_lie: { steps: [
      ['There\'s a form for complaints, isn\'t there? It\'s the saxophone on the fourth floor, every evening at seven.', ['Complaint', 'Form', 'Pen on a chain', 'Paperwork', 'Printer']],
      ['She\'s stopped. Now I can hear the clock. Have you got anything with a tune in it for my bedside table?', ['Old record', 'Lift music', 'Jazz', 'Blues', 'Radio', 'Duet']],
      ['It isn\'t the same without her. I\'ll have to say sorry, and I\'ve had no practice. Do you sell one ready-made?', ['Apology', 'Potted plant', 'Dandelion']]
    ], end: 'Every evening at seven Mrs Lie sits on the top step with her glass, and if you ask, she\'s waiting for the lift.' },
    knut: { steps: [
      ['There\'s been a pigeon on my hat since Easter, because he takes me for a statue. I\'d like to get him a real statue.', ['Forgotten statue']],
      ['He\'s brought a wife back, and she won\'t live on a hat. They\'d want something with a view and room for the pair of them.', ['Flat', 'Balcony', 'Tower block', 'Skyscraper']],
      ['They had a look at it and came back, and now there\'s an egg in my hat. I\'ll need leave to keep it on at the funeral on Friday.', ['Permit', 'Loophole', 'Stamp', 'Town hall', 'Form', 'Contract']]
    ], end: 'The egg in Knut\'s hat hatched during the last hymn. The priest calls it the nicest funeral he\'s had.' },
    tariq: { steps: [
      ['A man hugged me over the counter and asked me to his wedding, and then he was gone. Who\'d know who he was?', ['Neighbour', 'Gossip', 'Taxi driver', 'Journalist', 'Town hall', 'Detective', 'Police officer', 'CCTV', 'Camera']],
      ["It's at the town hall, Saturday at two, and I've only got aprons. What do people wear to a wedding?", ['Suit', 'Laundry', 'Lost property']],
      ['The groom looked me up and down and asked if I was with the band. What could I bring along that he\'d know me by?', ['Kebab', 'Takeaway', 'Food truck', 'Kebab pizza', 'Barbecue']]
    ], end: 'The groom took one bite and shouted Tariq\'s name across the whole town hall. Tariq\'s between the pair of them in all the pictures.' },
    milo: { steps: [
      ['I sell places in queues and I\'m sold out. I need more people to stand in line.', ['Queue', 'Sale', 'Post office', 'Ticket machine', 'Crowd', 'Delay', 'Commuter', 'Tourist', 'Student', 'Pensioner', 'Neighbour', 'Couple']],
      ['The people who work for me want more money. What do offices give you when they don\'t want to pay you more?', ['Promise', 'Meeting', 'Another meeting', 'Coffee machine', 'Free lunch', 'Apology']],
      ['The bank tells Gran, and Mum washes the sock it\'s in. Can you have an account without your name on it?', ['Numbered account']]
    ], end: 'Milo wrote the number on his hand so that he wouldn\'t forget it. His mother gave him his bath on Sunday.' },
    ingrid: { steps: [
      ['That black shop was shut before my grandmother was born, and there\'s still a light on at night. Who pays for it?', ['Electricity bill', 'Landlord', 'Invoice']],
      ['It\'s paid every month, in black coins. I can\'t sit up every night, and I want to see who comes to that door.', ['CCTV', 'Camera']],
      ['I\'ve got it on film, the door opening and a cake of soap going in. Where in the paper do you put a thing you don\'t want read?', ['Small print', 'Paperwork', 'Old magazine', 'Contract', 'Manual']]
    ], end: 'It was printed at the very bottom in tiny letters. The morning after there was a black coin on Ingrid\'s doormat.' },
    bosse: { steps: [
      ['The lift doesn\'t go, and I\'m waiting for a spring for the gate. I need something to hang on the door meanwhile.', ['Out of order', 'Excuse', 'Apology', 'Neon sign', 'Promise', 'Delay']],
      ['Two people have been stuck in that lift since June, and they\'ve never been introduced. What do strangers say to each other?', ['Small talk', 'Drizzle', 'Gossip', 'Headline', 'Old magazine', 'Weekend']],
      ['The two in the lift have put up curtains and don\'t want to come out. They\'ve asked me what it costs a month.', ['Rent', 'Contract', 'Invoice', 'Landlord']]
    ], end: 'Bosse has given them his word that the lift won\'t be mended. They rent it as one room with a view of every floor.' },
    nadia: { steps: [
      ['My drummer\'s got a proper job, in an office. I need something in the next room that thumps all evening.', ['Neighbour', 'Drill', 'Washing machine', 'Roadworks', 'Loudspeaker', 'Engine', 'Nightclub', 'Concert', 'Dance', 'Radio', 'Printer']],
      ['That\'s the best beat I\'ve ever had. Now we need to play somewhere that opens when the others close.', ['Bar', 'Nightclub']],
      ['A man in a suit bought my tune and he won\'t say what for. Where do they play the kind of music you don\'t notice?', ['Lift music', 'Lift', 'Helpline', 'Supermarket']]
    ], end: 'Nadia\'s tune plays in the lift in four hundred buildings, and she takes the stairs in all of them.' },
    ragnhild: { steps: [
      ['I\'ve collected four thousand excuses and the traffic drawer is still thin. What keeps people sitting in their cars?', ['Traffic jam', 'Roadworks', 'Delay', 'Rush hour', 'Strike', 'Accident']],
      ['I once sent a man to prison for saying that his dog had parked there, and now I\'d like to see a dog try.', ['Lap dog']],
      ['The dog got in and took the wheel. So I sentenced that man for telling the truth, and I have to find him. Who finds people?', ['Detective', 'Police officer', 'Journalist']]
    ], end: 'The man has been found and cleared of everything, and the dog is serving the sentence.' },
    thorvald: { steps: [
      ['The sign has said two minutes since my father stood here. How does one ring about that, without making a fuss?', ['Helpline', 'Telephone', 'Wrong number', 'Electrician', 'Town hall', 'Phone', 'Switchboard']],
      ['It came yesterday, and I was so surprised that I let it go. People don\'t believe me. I\'d like some proof the next time.', ['Camera', 'Photo', 'CCTV', 'Journalist']],
      ['I took a picture of it. On the front it says where the tram goes, and it goes here. I\'ve arrived, so I\'ll need a room.', ['Hotel', 'Flat', 'Waiting room']]
    ], end: 'Thorvald thought it was very nice and stayed for a couple of nights, and now he\'s waiting for the tram home.' },
    vilde: { steps: [
      ['The cleaner has thrown out my exhibition, which was the one in the black bags. Where do they take those?', ['Rubbish', 'Rubbish truck', 'Lost property']],
      ['I couldn\'t see which bags were mine, so I\'ve hung them all up. Who can make a long speech that says nothing?', ['Politician', 'Consultant', 'Taxi driver', 'Artist']],
      ['The cleaner did a floor and they all like it better than my pictures. Where does one show a floor?', ['Gallery']]
    ], end: 'The cleaner\'s showing there until March. Vilde does the floors, and has been told that they\'re too personal.' }
  },

  QUIP: {
    berit: {
      'Parking meter': 'The only colleague I\'ve got who\'s never off sick.', Pothole: 'I report it every autumn, with measurements.', Excuse: 'Say that again slowly, please, so I get the spelling right.',
      Ambulance: 'I gave this one a little longer because it was flashing.', Bicycle: 'I\'ve had to buy string for those because they don\'t have a wiper.', Apology: 'At Christmas I open the drawer and read all the ones I\'ve had in writing.', 'Traffic warden': 'That\'s my sister. She\'s the strict one.', Manual: 'I\'m the one with the cap on page nine of that. I\'ve followed it to the letter.', Engine: 'So now they\'ll be able to drive off while I\'m still writing.',
      'Getaway car': 'It was standing in a loading bay. The men had stockings on their heads and got the same fine as you would.', Promise: 'That black shop has said five minutes since my grandmother had this street. She used to stand there with her watch out.', 'Free parking': 'Would you mind if I sat down for a moment and read the sign again?'
    },
    osman: {
      Taxi: 'I\'ve only just got out of one of those.', Sofa: 'I sit all night for a living, and it\'s never next to anybody.', Monday: 'My passengers are very quiet that morning, and they ask me to go the long way round.', Kebab: 'There\'s most of one of these down the back of my seat already.',
      Secret: 'People tell me all sorts from the back because they think I\'m part of the car.', Engine: 'I\'ve pushed that car home every morning since I got the licence. My knees would like to come in and thank you themselves.', Moped: 'He overtook me the first evening he had it, and waved.', Timetable: 'Thorvald did the letters and I did the numbers, over a pot of coffee.', 'Rush hour': 'That\'s when I go to bed.', Couple: 'They used one seat between them and didn\'t say a word the whole way.',
      'Awkward silence': 'I\'d call that a good passenger.', 'Taxi driver': 'I know most of them and I couldn\'t tell you how tall any of them is.', Laundrette: 'I drove a child there one night who was covered in coal dust, and my back seat\'s been black ever since.'
    },
    frida: {
      Espresso: 'Do you want it made or explained, with all those people waiting?', 'Cold coffee': 'How long did I go on answering you? It was hot when I began.', Money: 'I taught a whole term on what that is, and I never did get paid for it.', Idea: 'I had one of those once, and I lost it somewhere in the middle of my thesis.',
      'Small print': 'They ask you to leave the bank if you read all of that out loud in the queue.', Barista: 'You\'ll have to ask him what his thesis was about before he\'ll give you any milk.', Student: 'Could you move the crisps? I was one of those for a very long time.', Paperwork: 'All those pages and not one footnote! How do they sleep at night?',
      'Vending machine': 'It does what I do all day and it\'s never been asked what it studied.', Boss: 'I gave him a reading list when he told me to smile at the customers.', Phone: 'They look down into these and see themselves. That\'s a chapter, at the very least.', Telephone: 'They ring up and ask if we\'re open, and I ask them what they mean by open.'
    },
    stian: {
      Consultant: 'We\'ve met. We agreed to do it again.', Idea: 'Funny, we were just about to have that one ourselves.', 'Flat-pack shelf': 'Mine\'s in the hall, still in the box, which we call the early phase.', Apology: 'We write a lot of these for clients without using the word sorry.',
      Plumber: 'So he mends it and then he just goes home? Who advises him?', Suitcase: 'Mine\'s empty. I only have it for walking fast with.', 'Another meeting': 'Put me down for that and don\'t tell me what it\'s about.', 'Free lunch': 'We\'ve had a lot of those, and we billed the client for every one.',
      Minutes: 'Could you check whether I\'m in there anywhere? I\'d feel better if I weren\'t.', 'Start-up': 'He\'s eleven and I\'ve asked him for a job.', Loophole: 'I\'ve lived in one of those for years.'
    },
    fru_lie: {
      Drill: 'I\'ve counted the holes he\'s made up there. I\'ve yet to hear him hang anything on them.', Saxophone: 'So that\'s what she has up there. I\'d thought it would be bigger.', Secret: 'I know that one already, but do go on.', Neighbour: 'That\'ll be the second floor, with the slippers and the bad left knee, won\'t it?',
      'Washing machine': 'Is that on thirty? I can hear it should\'ve been sixty.', Couple: 'Why have they gone so quiet? I liked it better when they argued.', Stairwell: 'I wash it on Saturdays and can tell you by Sunday who\'s been out late.', Burglar: 'I heard him try my door the other night and I heard him think better of it.',
      Laundry: 'Who is it that takes the soap from the cellar at night? I\'ve put out a towel as well now.', 'Power cut': 'Will there be another one, do you think? They all came out on the stairs and talked last time.',
      Telephone: 'They tell me to speak up, me, after a whole life of keeping my voice down so I could hear.', Doorbell: 'They all sound alike now. I used to know who it was by the feet.', Engaged: 'It says they\'re busy, but I can hear them through the wall, so I ring again when he\'s put it down.', Duet: 'I only hum. I\'ve never told anyone that I sing.'
    },
    knut: {
      Pigeon: 'That\'s Gerd. She doesn\'t often go out on her own.', Crumbs: 'Put them down slowly and step back a bit, would you?', Wire: 'They all face the same way on it, do you see? They\'ve had nowhere to do that before.', Rat: 'The rat has the bench when it\'s wet and I have it when it\'s dry.',
      'Forgotten statue': 'The birds don\'t know who he was either, but they do like his shoulders.', 'Modern art': 'The best one my birds have made of those is on the front of the bank if you\'re going past.', Bench: 'There\'s room on one of these for me and sixty pigeons.', 'Traffic warden': 'She walks round my birds when they\'re out on the pavement and makes the others do it too.',
      Phone: 'The birds had a go at one of those. I did tell you it was no good, didn\'t I, Gerd?', Square: 'There\'s a couple of hundred live here. The one who sits on the step of the black shop used to be white.'
    },
    tariq: {
      Kebab: 'Who made that? You\'ve got to lean right over the counter, or you\'ll have the sauce down your shirt.', 'Hot dog': 'The hot dog man boils these in plain water, and he\'s got a house with a garden.', Student: 'I give him extra at closing time and don\'t mention that he\'s a vegetarian.', Weekend: 'That\'s when people I\'ve never met hug me.',
      Restaurant: 'They go round asking how it was. You can see how it was on people\'s chins.', 'Kebab pizza': 'There\'s a baker I\'ve never seen who does the bread for these and I can tell from the dough when he\'s slept badly.', Hangover: 'I know this one. He was at my counter last night and had everything on it.', Permit: 'Mine\'s hung behind the grill for so long that you can see the wall through it.',
      Doctor: 'He tells the whole queue not to eat this, with his mouth full.', Money: 'Do you need a library card? I\'ve got a drawer full from people who couldn\'t find their money.'
    },
    milo: {
      Money: 'My tooth went when I bit one of those to see if it was real.', Laundry: 'Did Mum send you?', Loan: 'My gran gave me one. She thinks it was a birthday present.', Suit: 'Have you got it a lot bigger than that? I\'m not going to pay again when I\'ve grown.', Fountain: 'You\'d be amazed what\'s lying at the bottom of those. Hold my shoes.',
      Banker: 'Why do they give you a balloon when you\'ve come about a mortgage?', Telephone: 'How long will you be? There\'s a queue, and I\'ve sold it.', Magnet: 'You can use that in the fountain, on a string.', 'Neon sign': 'What does it cost with my name on? And if it only says Mil?', Tourist: 'Is he back again? I\'ve already sold him the way to the station and the way home from it.',
      'Start-up': 'I\'m the director. Stian gets the coffee until we find out what he\'s good at.', 'Ticket machine': 'Could you stand it outside the black shop? People can pay one to knock and double if it goes quiet in there.'
    },
    ingrid: {
      Politician: 'He waves to me every morning from the town hall steps. The day he doesn\'t, I\'m going in there.', Journalist: 'Which paper\'s he from and what\'s he got? Did he go out by the back?', Headline: 'How much for a story to go under it?', Rat: 'That\'s the front page on a quiet day and a bit under the crossword when there\'s an election on.',
      Celebrity: 'Do you know how many extra papers we sold the day he bought a sandwich?', Secret: 'How do you spell the name you never told me?', Weekend: 'They put out the bad news then because they think I\'m asleep.', 'Old magazine': 'The piece about curtains is mine from when I was young and wrote what I was told to.',
      'Small talk': 'So what do you do? And how long have you known about the money?', Clue: 'The police say it\'s a child who\'s been playing with coal. Where in this city would a child get coal?', 'Answering machine': 'People will tell that box things they wouldn\'t tell me if I bought them lunch.', Telephone: 'I used to have to go out in the rain to be told to go away.'
    },
    bosse: {
      'Burst pipe': 'I\'d have to shut the main valve to stop that and the main valve\'s under it.', Lift: 'What floor were you thinking of? Down I can do, that\'s only weight, but up wants a new pulley.', Plumber: 'He\'d be here the same day, and then the tenants would start expecting it of me.', 'Light bulb': 'I\'ve put the cellar bulb on the list. The list\'s in the cellar, and I\'d need a bulb to read it.',
      'Flat-pack shelf': 'There\'s a wall on the second floor I put up with those. I wouldn\'t lean on it.', 'Allen key': 'There isn\'t a thing in this building it fits.', Complaint: 'You can put it in the box by the door but there\'s no bottom in it until the plywood comes.',
      Drill: 'You can\'t use that while I\'m under the boiler, and I\'m under it after lunch.', Electrician: 'He\'d want to see the fuse box, and I\'ve got my lunch in there.', Basement: 'There was a meeting down there once. People don\'t go down any more.', Wire: 'Is that what goes in my pipe? I\'ve been dusting it for thirty years.', Landlord: 'He wants the key to the black shop. I\'ve got one, but there\'s another in the lock on the inside.'
    },
    nadia: {
      Saxophone: 'Mine\'s got the dent on the other side. You get them from doors.', 'Lift music': 'I knew that one when it was wild and they hadn\'t taken the drums out.', Blues: 'I\'ve tried to play this on a good day and it comes out like something for a parade.', Jazz: 'A man at the front asked me when I\'d be starting, and I was halfway through the second set.', 'Burglar alarm': 'That\'s a B flat and it came in too early.',
      Permit: 'I\'ll get a permit for that corner when the rain does.', 'Awkward silence': 'Don\'t fill it. I\'ve waited all evening for one of those.', Busker: 'He plays mine twice as fast as I do because he\'s paid by the song.', Neighbour: 'Mine bangs on the ceiling with a broom, and she hasn\'t once been off the beat.',
      Form: 'I drew a saxophone where it said profession, and they wrote back and asked if I was a plumber.', Stairwell: 'You don\'t get an echo like that in the concert hall.', Duet: 'She comes in on the second beat every time and I still don\'t know her name.', Engine: 'It keeps time all day long. I don\'t trust that in a musician.'
    },
    ragnhild: {
      Excuse: 'Very well made, but I\'ve already sent flowers to that grandmother\'s funeral three times.', 'Sick day': 'A dry cough, a short pause and only then the sniff. That man has practised at home and I\'d give him nearly full marks.', Lie: 'They look at my shoes while they\'re telling me one of those.', Burglar: 'Good evening, Roar. How is your mother?', Loophole: "I left one of these in a judgment once, and the man was out by lunchtime.",
      'Police officer': 'I taught him to knock. He used to come straight into my courtroom with his cap on.', Delay: 'A man once told me it was leaves on the line, in February. I\'m not ashamed to say that I clapped.', Prison: 'I\'ve recommended it to a great many people, and I\'m told that the porridge is poor.', 'Small print': 'Whoever wrote this hoped that I\'d left my glasses at home.',
      Bribe: 'I let him count it all out and then I wrote him a receipt.', Engaged: 'It\'s the first new excuse in years, and I\'d heard it from half the town before lunch.', Minutes: 'You\'ll find everything in here except what happened.'
    },
    thorvald: {
      Tram: 'No, no, that\'s the one going the other way.', 'Bus stop': 'It\'s very nice, but I\'m with the tram. I wouldn\'t like it to think I\'d changed my mind.', Delay: 'I wouldn\'t use a word like that about it.', Telephone: 'I promised to ring when I got there.', Timetable: 'I only did the letters on that. The times are Osman\'s, and I wouldn\'t want to hold him to them.', Bus: 'That\'s kind of you but the tram and I have been through so much together.',
      Bicycle: 'I\'d have lost my place if I\'d gone and got one of those.', Monday: 'They run more often on those, I believe.', Taxi: 'I pretended to be a lamp post when one of them stopped for me.',
      'Lost umbrella': 'That was my father\'s. He didn\'t put it up, because it was only two minutes.', 'Street lamp': 'That one and I keep each other company at night.'
    },
    vilde: {
      'Modern art': 'That\'s one of mine from when I was happy and I don\'t want it shown.', Artist: 'We shared a studio till I couldn\'t stand the people coming in to buy his boats.', 'Flat battery': 'That\'s how I feel after an opening. How long can you leave it on the table for me?', Tourist: 'He asked me where the toilet was. It\'s the best question I\'ve had about my work all year.',
      Gallery: 'They hung mine upside down in there once and it was better.', Photo: 'Something must have happened to these people for all of them to be smiling.', 'Power cut': 'I had an opening during one of those and I still don\'t know who left.', Rubbish: 'Don\'t touch that until I know if it\'s finished.',
      Socket: 'Doesn\'t it look like my father, with those eyes and no mouth?', 'Flat-pack shelf': 'That\'s held together by tension, in the classical sense. There\'s also a screw missing at the back.', Graffiti: 'I\'ve tried for years to get a black like the one in that shop window and I can\'t see how they do it.'
    }
  },

  RARE: {
    p: 'inspector', from: 25, every: 22, pays: 90, any: ['Permit', 'Form', 'Stamp', 'Paperwork', 'Contract', 'Insurance', 'Invoice', 'Loophole', 'Electricity bill', 'Minutes', 'Small print'],
    text: [
      'It has been noted that this building wasn\'t in the street on Tuesday. Might I be shown a paper about that?',
      'There\'s another shop in this street with the same sign over the door as yours. Papers, please.',
      'The people in here have been counted twice, with a different result each time. Could I see their papers, please?',
      'The line on my form for whoever stands behind the counter is still empty. Would there be any papers?',
      'I was here last week as well and you didn\'t look up. This time I\'d like to see some documents.',
      'What have you got in the way of papers for the bell over your door?',
      'I\'ve got this address down as a bus stop and I\'d need to see it in writing if that\'s wrong.',
      'We\'ve had a letter praising this shop and I\'ve been sent to look into it. May I see a document?',
      'Is there a paper that lets your awning hang out over the council\'s pavement?',
      'Don\'t get up. I only need something with a number at the top and a line at the bottom.',
      'Might I see something that\'s been signed?',
      'Any paper will do as long as there\'s a stamp on it.',
      'I\'m looking for the paper that says your chimney may smoke.',
      'I\'ve been told that you sell things here but I haven\'t seen it on paper.',
      'This shop came by water, according to the neighbours. There must be a document about that.',
      'Your doorstep isn\'t on the drawing. What do you have that says it\'s there?'
    ],
    yes: ['This is in order, which I don\'t get to say very often.', 'It\'s correct on every single line, and I\'ll have to go home and think about that.', 'Good. I\'ll put you down as existing.', 'Thank you. I\'ll be reading this again tonight with a biscuit.'],
    no: ['I can\'t file that.', 'I\'ve turned it over and there\'s no stamp on the back either.', 'We\'ll say I haven\'t been shown that.', 'It\'s very nice. I can\'t find any section numbers on it.'],
    news: ['He\'s filed it under yes, in a very thin folder.', 'He couldn\'t find a thing wrong with it and went home early.', 'Afterwards he went over to the black shop, wrote something down and crossed it out again.', 'He\'s made a copy of it to keep in his hat.'],
    wait: 'He wants to see something official. He\'s holding his pen just above the paper while he waits.'
  },

  HELLO: 'There are four new things on the shelf, and one of them\'s the manual this whole city was put together from. Tap two of them to mix.',
  FIRSTTIP: 'The money\'s different here, but what you had at home is still there.',
  road: 'It\'s two days by rope. He was fined there once for lying still.',
  CROSSING: 'The village shrinks until it fits in one pane of the window. On the second night you see the city before the shore, all those windows high up and not one of them lit.',
  ARRIVE: 'The captain ties you up at a bus stop. People sit in cars and trams that don\'t move, looking at what pulled you here. One gets out, and at once there is a queue.',
  BACK: [
    'There\'s a car parked where the shop used to be. The man in it sees the rope and what\'s on the end of it, and he gets out and pushes.',
    'The queue starts exactly where your door is. It looks as if it\'s been standing here the whole time.',
    'The fine for leaving is on the door, and on the back of it in pencil it says welcome home.',
    'They dug up the street while you were gone. It\'s going to be finished by a Tuesday, they say, but not which one.',
    'You\'ve missed the smell of rain and coffee and wet stairs a little, and even the way people cross the street without saying hello.'
  ],
  WON: 'It was on the last page of the manual, where people took it for a joke. Now it\'s right outside your door with a crowd round it, and so far they haven\'t dared to use it.'
},
{
  TAGNAME: { official: 'official things', excuse: 'excuses', money: 'things worth money' },

  WANTS: {
    build: ['There\'s a corner of our kitchen that\'s never been finished, and I\'m doing it myself. What do I need?', 'What do you need to start building in a back yard? Don\'t tell Olsen, it\'s his sun.', 'I took down a wall in the flat and the rest of the flat came with it, so now I\'ve got to build it up again.', 'There\'s going to be a nursery at our place and I\'ve never built a thing. What do I start with?', 'What\'ll I need if I rip out our bathroom and put in a new one?', 'They\'ve broken the bench I sit on. I thought I\'d build a better one, so what do I need?'],
    warm: ['The radiators go off on the first of April. Have you seen it out there? It\'s snowing!', 'The landlord says the draught\'s good for us, but I\'d sooner be warm.', 'I\'ve been waiting on a corner for a man who never came, and I\'m frozen stiff.', 'I already sleep in my coat. What do you have that\'s warmer?', 'I\'ve been handing out leaflets all day and I can\'t feel my fingers.'],
    drink: ['I\'m thirsty and our water\'s brown this week.', 'I ate a whole bag of salted nuts on the bus. Water, anything!', 'We\'re about to carry a sofa up to the top floor, and we\'d like a drink first.', 'Could I have something to drink before I read out the accounts?', 'I\'ve been talking to my aunt for two hours and my mouth\'s like paper. What have you got to drink?', 'I\'ve been standing out there since this morning and I haven\'t had a drop to drink.'],
    light: ['I need something to see the keyhole by.', 'Our kitchen gets the sun for a week in June. What do I do the rest of the year?', 'I was reading by my neighbour\'s candle and now he\'s gone to bed.', 'I went down to the cellar for my skis in the dark and came up with these. I\'d better have a light.', 'I shave in the dark. You can see that, can\'t you?'],
    clean: ['My husband\'s been under the car and then he\'s been everywhere. I want it all clean, him included.', 'How do you get clean again when you\'ve sat under the pigeons?', 'The bin bag burst on the bus and I\'d like to wash everything I\'ve got on.', 'My wife\'s home tomorrow and I\'ve had a party. What gets a whole place clean?', 'I slept on the floor of the night bus, and I\'d like to be clean before I get home.'],
    scary: ['How do I frighten off a whole queue? They\'re all in there looking at my flat.', 'Could you frighten my nephew out of wanting to work for the council?', 'What would scare a grown man out of my spare room? He\'s my brother.', 'I start as a doorman tonight, and I\'m told that I look kind. I need something to frighten people with.', 'Go on, frighten me. I take the night bus.'],
    loud: ['What do you have that\'s louder than a man in clogs?', 'I tried to sell my old lamps on the square and you couldn\'t hear me. The potato man, you could hear.', 'My husband chews. What have you got that\'s louder?', 'It says in the minutes that I was absent. I was there! How do I make more noise?', 'I can\'t get a soul to look up at that counter without ringing a bell, and there isn\'t a bell.'],
    pretty: ['I gave my wife an extension lead for our anniversary. What should I have got her?', 'My aunt says there isn\'t a beautiful thing in this whole city, and she\'s on her way over.', 'It\'s been grey for so long that I\'ve forgotten what a beautiful thing looks like. What have you got?', 'I\'m meeting my daughter at the station, and I\'d like the first thing she sees here to be beautiful.', 'I look out on a wall that\'s been grey since it was built. Have you got anything lovelier to look at?'],
    travel: ['There\'s a map on the corner with a red dot on it and I don\'t want to be at the dot any more.', 'I\'ve lived here all my life and I\'d like to see if there\'s anything else. How do you get out of the city?', 'I\'d like to go away. What do you suggest?', 'I owe money on every floor of that building. Have you got a back door, or something with wheels?', 'I\'ve been on the bus all day and this is where it stops. I live at the other end.'],
    shelter: ['I\'m between flats at the moment and it\'s started raining.', 'I\'ve stood in line for a room to let all day, and now it\'s pouring. Where can I get in?', 'It\'s raining, and the builders have taken our roof off and gone for lunch.', 'What does it cost to get in out of the rain?', 'It\'s started raining and I\'ve only got the one coat. Is there anything I can stand under?', 'My flatmate\'s met a very nice girl, and I\'ve been walking about in the rain. Where can I go?'],
    eat: ['We\'ve got a table at the restaurant on Friday. What do people eat on a Tuesday?', 'My lunch has been sent in for approval, so I\'ll need something to eat till they\'ve got to it.', 'What do you have to eat for a person who\'s sat next to a man with a hot dinner all the way from the park?', 'I\'d like some food to go with the jar in my fridge.', 'Is there food in here? Proper food, I mean, I\'ve had all the free samples.'],
    pet: ['I know hundreds of people by sight and I\'d like to have one to talk to.', 'When the landlord\'s gone it\'s so quiet in the house that I talk to the kettle. I\'d like some company.', 'The children come on Sundays. Have you got anything for the other days that wants feeding and talking to?', 'I\'ve laid the table for two again and there\'s only me. I could do with some company.', 'I said good morning to a man on the tram and he got off. Have you got one who says it back?'],
    sleep: ['There\'s dancing above me and a drill underneath me, and I\'ve got to be up at five.', 'I\'ve read the tax rules from beginning to end and I\'m still awake.', 'The queue for the first tram stands outside my bedroom and talks about how it slept.', 'I\'d like to sleep tonight, please.', 'I can\'t sleep. When I count sheep they get on at the wrong stop.'],
    write: ['I want a notice up where the one who took my bicycle will read it.', 'I want to write back to the council, and win.', 'My boss has just promised me a raise. Quick, how do I get that in writing?', 'We\'ve agreed that it never happened, and I\'d like to have that in writing.', 'My sister won\'t hear a word of it, so I\'ll have to put it in writing.'],
    heal: ['What do you have that\'ll keep me going until the doctor can see me in March?', 'My back\'s gone. It\'s the chair.', 'I was only a little poorly until I sat in the waiting room. How do I get well from this?', 'It hurts just here. No, lower. I got it when I opened the letter from the bank.', 'I\'ve been breathing this city for thirty years. Is there anything I can take for my chest?'],
    shiny: ['The Hansens are very pleased with their letterbox, now that it\'s polished. What shines more than that?', 'I\'ve got a school reunion, and I\'ve told them I\'ve done well. What do you have that glitters?', 'What have you got that glitters?', 'My sister only looks at things that shine. What could I show her?', 'It\'s been such a dull year. Do you have anything with a real shine to it?'],
    music: ['We\'ve pushed the kitchen table up against the wall, and now we need some music.', 'The only man here who can play at a wedding is asleep under the table. We need music, quickly.', 'I only know one song and I\'ve sung it.', 'Can you play anything? It\'s supposed to be a party.', 'I\'ve paid for the lessons and now I need something to dance to.'],
    trouble: ['I\'d like the man who\'s parked in my space to regret it.', 'My ex has opened a café and it\'s full. What would empty it?', 'Could something go wrong for Brekke, who got the job I wanted in the housing association?', 'My brother-in-law has bought a better car than mine. What do you have that he wouldn\'t like?', 'Could something be done about the couple above us, who haven\'t had a single quarrel?'],
    money: ['I\'ve bought a flat and now I can\'t afford a chair to put in it.', 'My wages went on the twelfth and it\'s only the twentieth.', 'How do people pay for a coffee here? My father bought a boat for that.', 'The bank wants its money back on Monday. Have you got any?', 'We were splitting the bill and the others all went to the toilet.'],
    official: ['They won\'t believe that I\'m me. What do you have that\'s official?', 'There\'s a window that I\'ve put in without asking, and I\'d like something official about it, dated yesterday.', 'My neighbour\'s put up a sign that says private. What do I need if mine\'s going to count?', 'They won\'t let me in without something official, and they won\'t tell me what.', 'According to the council I\'m a garage. I need papers.'],
    excuse: ['I\'m late. What do I say?', 'What\'s a good reason not to have visited my mother in August?', 'I\'d told her I\'d be there, and I was at the swimming baths. What do I say kept me?', 'What are people saying these days when the report\'s due and they\'ve only got the title?', 'How do I get out of a committee that I said yes to at a party?', 'Give me a reason why we can\'t have the residents\' meeting at my place.'],
    sweet: ['I gave up sugar yesterday and I\'d like it back now.', 'The firm was a hundred today and we all got a raisin. Do you have any proper sweets?', 'I promised her an ice cream if she walked the whole way. She\'s walked the whole way.', 'I could smell the bakery from the bus and I\'ve been thinking about buns ever since.', 'A dentist\'s moved in downstairs. Chocolate, please.']
  },

  ALSO: {
    build: 'And could you mend a fence with it?', warm: 'And does it keep you warm until the bus comes?', drink: 'And you\'ve got to be able to drink it.', light: 'And could it light up the hall as well?', clean: 'And will I be any cleaner afterwards?',
    scary: 'It should scare the landlord a little, too.', loud: 'And make it loud enough for the fourth floor.', pretty: 'And pretty, please. My sister\'s coming.', travel: 'And I\'d like it to get me out of this street.', shelter: 'And does it keep the rain off?',
    eat: 'It has to count as food. I\'m calling it lunch.', pet: 'And I\'d like it to sit beside me in the evenings.', sleep: 'I\'d like to be able to fall asleep to it as well.', write: 'And could I have that in writing?', heal: 'My back\'s bad. It ought to do that some good, too.',
    shiny: 'And it should glitter, if it can.', music: 'We\'d like to dance to it in the kitchen as well.', trouble: 'And it\'s got to annoy my sister-in-law.', money: 'There should be some money in it for me, too.',
    official: 'And it\'s got to be official, or they\'ll send it back.', excuse: 'I\'ll be needing it as an excuse on Monday as well.', sweet: 'And I\'d like it sweet. I\'ve just walked past a bakery.'
  },

  AFTER: {
    hot: ['shelter', 'I left the {x} on when I went to work. Do you know of a flat?', 'burned down a flat', '', ['Petrol']],
    booze: ['music', 'After the {x} I said I\'d play at a wedding. Which instrument is easiest?', 'booked a band that does not exist'],
    pet: ['official', 'My landlord\'s found out that I\'ve got company, and he wants to see a permit for the {x}.', 'was not mentioned in the lease', '', ["That man's name"]],
    scary: ['shelter', 'He got such a fright from the {x} that he ran off with my keys. I\'ll need a roof over me till he dares to come back.', 'sent somebody running with the wrong keys'],
    loud: ['build', 'You can hear the {x} right through my bedroom wall. What do I need to build a thicker one?', 'called for a thicker wall'],
    shiny: ['clean', 'The pigeons have found the {x}. What takes pigeon off?', 'became popular with the pigeons', '', ['Money', 'Light bulb']],
    travel: ['warm', 'The {x} got me all the way to the harbour in nothing but my shirt. Do you have a blanket?', 'took a customer out without a coat', '', ['Corner', 'Roundabout', 'Lift', 'Escalator']],
    shelter: ['official', 'The post office says the {x} isn\'t an address. I need a paper from the town hall that says it is.', 'became somebody\'s address', '', ['Flat', 'Tower block', 'Hotel']],
    pretty: ['build', 'She was so happy about the {x} that she\'s moved in with all of her books, and I\'ve got to put up shelves.', 'moved two people in together', '', ['Couple', 'Celebrity', 'Artist']],
    build: ['heal', 'I built a balcony with the {x}. Do you have anything for a leg?', 'led to a balcony, for a short time'],
    light: ['official', 'The town hall can see the {x} from their side of the square and wants to know who approved it.', 'could be seen from the town hall', '', ['Electrician', 'The third thing']],
    clean: ['write', 'After the {x} I was so clean that the address on my hand was gone. Do you have a pencil?', 'made an address disappear', '', ['Rubbish truck']],
    sleep: ['excuse', 'The {x} worked so well that I fell asleep in the middle of the talk. How do I explain that when I was the one giving the talk?', 'put a customer to sleep in the middle of a talk', '', ['Prison', 'Hotel']],
    heal: ['excuse', 'How do I put it to my boss that the {x} has made me well? I\'m on sick leave until August.', 'cured somebody on sick leave'],
    write: ['trouble', 'I\'ve tried a polite note, with help from the {x}, but the pram\'s still in the hall, so now I\'d like to be a nuisance.', 'started a war in the laundry room', '', ['Graffiti', 'Headline']],
    eat: ['scary', 'I\'ve had hiccups since the {x}. Could you jump out at me?', 'gave somebody the hiccups'],
    warm: ['excuse', 'What do I tell them at work? The {x} was so nice and warm that I never got any further.', 'made a customer late for work'],
    drink: ['travel', 'I\'ve been drinking all day, thanks to the {x}, and the nearest toilet\'s on the other side of town. Is that your bicycle?', 'sent a customer across town in a hurry', '', ['Café', 'Restaurant']],
    trouble: ['pretty', 'The {x} ended up at the wrong house, with an old couple who\'d done no harm. What\'s nice to give them?', 'hit the wrong people'],
    money: ['shelter', 'Word\'s got out about the {x}, so I need to live somewhere my cousins won\'t look.', 'brought a customer a lot of new cousins'],
    official: ['money', 'It turns out there\'s a fee for the {x}, and I can\'t pay it.', 'came with a fee', '', ['Electricity bill', 'Fine']],
    excuse: ['official', 'I blamed the {x} and now my teacher wants that in a letter from the council.', 'had to be documented', '', ['Excuse', 'Lie', 'Apology', 'Idea', 'The good intentions', 'Hangover', 'Loophole']],
    music: ['pretty', 'I\'d like to buy flowers for the woman below me, who taps along to the {x} on the radiator.', 'made somebody stamp in time', '', ['Parade', 'Helpline', 'Nightclub']],
    sweet: ['money', 'I lost a filling in the {x} and the dentist\'s sent me the bill. Could you lend me part of it?', 'cost somebody a filling']
  },

  AFTER2: {
    hot: ['excuse', 'What do I say to all the neighbours who are out in the street in their nightclothes because of the {x}?', 'put ninety families out in the street'],
    booze: ['travel', 'How do I get home from here? I woke up in the wrong flat after the {x}.', 'put somebody to bed in the wrong flat'],
    pet: ['sleep', 'I sat up half the night with the {x}, and now I can\'t get to sleep.', 'kept a customer up half the night'],
    scary: ['light', 'I\'ve burnt every candle in the house since the {x}, and it\'ll be dark again soon.', 'used up a box of candles'],
    loud: ['pet', 'The neighbours moved out because of the {x} and I haven\'t got anyone to talk to.', 'emptied a stairwell', '', ['Neighbour', 'Accident']],
    shiny: ['money', 'Everyone at the table had heard about the {x}, and the waiter put the whole bill in front of me.', 'left somebody with the bill'],
    travel: ['shiny', 'The {x} took me straight into an opening night and I was the only one who didn\'t glitter.', 'led to an opening night', '', ['Suitcase', 'Timetable', 'The goodbye']],
    shelter: ['eat', 'I\'ve got the {x} to live in now and there isn\'t a kitchen. Do you have anything you can eat cold?', 'took in somebody hungry', '', ['Door', 'Flat', 'Tower block', 'Prison', 'Café']],
    pretty: ['money', 'The landlord\'s seen the {x} and put up the rent.', 'raised the rent', '', ['Parade', 'Dance', 'Photo', 'Graffiti', 'A whole afternoon', 'The opening day']],
    build: ['excuse', 'I was up building with the {x} on a Sunday morning and the whole yard\'s waiting for me to explain myself.', 'led to a lot of hammering on a Sunday'],
    light: ['sleep', 'I\'d be asleep if Mr Dahl across the street didn\'t read by my {x} and shout over when it\'s a good bit.', 'lit up somebody else\'s evening', '', ['Electrician', 'The third thing']],
    clean: ['official', 'Can I get new papers here? I don\'t look like my passport any more after the {x}.', 'made a photo out of date'],
    sleep: ['travel', 'I was so drowsy after the {x} that I fell asleep on the tram. Where am I, and how do I get back?', 'took a customer well past the right stop'],
    heal: ['eat', 'Do you have a sausage? I\'ve been so healthy since the {x}.', 'led to lettuce'],
    write: ['official', 'The {x} was a great help with the letter, but the council\'s sent it back because there isn\'t a stamp on it.', 'led to a letter with no stamp on it', '', ['Graffiti', 'Headline']],
    eat: ['clean', 'I had my mouth full from the {x} on a full tram. How do you get it out of another man\'s shirt?', 'left a stain on a stranger\'s shirt'],
    warm: ['drink', 'The whole stairwell\'s heard about the {x}, and now they all want to come in and get warm. What do you pour for that many?', 'got a whole stairwell in from the cold', '', ['Suit', 'Underground']],
    drink: ['sleep', 'I was wide awake all night after the {x}.', 'kept a customer up all night', '', ['Corner shop', 'Supermarket', 'Fountain', 'The stream']],
    trouble: ['travel', 'They know it was me who was behind the {x}. What leaves first?', 'led straight back to the customer'],
    money: ['pretty', 'The {x} got me a flat in a nicer street, and now mine\'s the one with the ugly hall.', 'moved somebody to a nicer street', '', ['Ticket machine', 'Refund', 'Sale', 'Bank']],
    official: ['loud', 'I turned up with the {x} and they made me chairman. What do you bang on the table with?', 'made a customer chairman', '', ['Town hall', 'Post office', 'Election', 'Meeting', 'Committee']],
    excuse: ['heal', 'My boss believed me about the {x} and told me to stay at home, and now I\'ve really come down with something.', 'earned a customer a day at home', '', ['Excuse', 'Lie', 'Idea']],
    music: ['excuse', 'I hummed all the way through a funeral, and it\'s the fault of the {x}. What\'s a good excuse?', 'led to some humming at a funeral'],
    sweet: ['scary', 'Every child in the building knows about the {x}. What are children afraid of these days?', 'filled a staircase with children']
  },

  // Nothing on wheels goes anywhere before there is an Engine, and nothing with a plug works before there is Electricity. These wait until then
  WHILE: [
    [S => S.got.Engine, /\b(night )?bus\b|on a full tram|on the tram|the first tram|as far as the tram|whose tram|trams have stopped|the car drove off|a better car|parked in my space|I drove a fishing|because I'm driving|drive her to the sea|drove over my hat|and needn't brake|a driver's wife|I take a nurse home/],
    [S => S.got.Electricity, /a drill underneath me|inside of the printer|the printer's at the other end/]
  ],
  EVENTS: [
    ['Everybody is renovating', 'build'], ['It is November', 'light'], ['Derby on Sunday', 'loud'], ['War on the stairs', 'trouble'], ['The week before payday', 'money'], ['Red carpet in the rain', 'shiny'],
    ['No water until Friday', 'drink'], ['The radiators are off', 'warm'], ['The tram is full', 'travel', '', S => S.got.Engine], ['The council is coming', 'official'], ['The clocks went forward', 'sleep'], ['The boss is back', 'excuse'],
    ['Rain from the side', 'shelter'], ['Nobody says good morning', 'pet'], ['Spring is on Thursday', 'pretty'], ['Flu on the number nine', 'heal', '', S => S.got.Engine], ['The jazz people are awake', 'music'], ['The bins are on strike', 'clean'],
    // these three only when it has just been invented
    ['It came out of the wall', 'sleep', 'Electricity'], ['Home, in case it rings', 'music', 'Telephone'], ['Everybody is out driving', 'shelter', 'Engine']
  ],

  // The city was put back together out of manuals. Every machine is there, and none of them does anything before you have invented what it needs: what is said about it until then
  DEAD: {
    Electricity: {
      'Street lamp': 'One on every corner, as described. A man walks round at dusk and nods to each of them.',
      'Light bulb': 'Hangs in the kitchen, where the caretaker changes it every spring.',
      'Traffic light': 'The man in the red hat who stands beside it keeps the yellow one and the green one in a bag.',
      Lift: 'The family on the second floor got in, turned round and faced the door. After a while they got out again and walked up.',
      Escalator: 'The shoppers stand still on it, to the right, with one hand on the rail and the bags on the step below.',
      Television: 'The family had moved the sofa so that there was room for all of them in the glass.',
      Radio: 'One in every kitchen, with a cloth on top and a photo on the cloth.',
      'Washing machine': 'The clothes go in for just over an hour and are then hung up to dry on the line in the yard.',
      'Coffee machine': 'Next year\'s budget was settled in front of it while the department waited for a cup.',
      'Ticket machine': 'It takes the coin.',
      Drill: 'The owner holds it against the wall and makes the noise himself, and the neighbours have complained.',
      Printer: 'The secretary puts a sheet in at the top, waits, and takes the same sheet out at the bottom.',
      Loudspeaker: 'A man stands behind it and shouts.',
      'Parking meter': 'It says four minutes past two, and that\'s when your time runs out.',
      Tram: 'The passengers get on in the morning, sit for as long as the journey takes and get off again at the same stop.',
      Underground: 'Packed in the mornings, with standing room only, and at the same platform throughout.'
    },
    Engine: {
      Car: 'Washed on Saturdays and sat in for a while afterwards with the window down.',
      Bus: 'The driver takes the fares, sits down at the wheel and eats his sandwich until they get off.',
      Taxi: 'The passenger gets out and pushes. The fare\'s the same.',
      'Rubbish truck': 'It goes down the street on Tuesdays, pulled by half of the men and pushed by the other half.'
    }
  },
  // these do well enough without, but there is more to say afterwards
  BEFORE: {
    Electricity: {
      'Cash machine': 'There\'s a man inside it, who looks the other way while you whisper your number.',
      Cinema: 'Full house on Friday. The audience looked at the bare wall until the interval and then had ice cream.',
      Skyscraper: 'The lower floors are let. The upper ones can be seen from the street.',
      Flat: 'Room and kitchen. The bulb in the ceiling is included in the rent.',
      Socket: 'The plug is put in every morning and taken out at night.'
    },
    Engine: {
      'Traffic jam': 'It\'s been standing out there since the Saturday, and the places in it are inherited.',
      'Bus stop': 'Roof, bench and queue are in place. The bus is due, according to the manual.',
      'Parking space': 'It\'s been taken by the same car all along, which is fined for it once a day.',
      Supermarket: 'All the tins are dusted at night and put back with the label to the front.',
      Roadworks: 'The hole\'s being kept open until there is some traffic to keep it open for.',
      'Rush hour': 'The whole pavement walks very fast to the tram so as to get a seat.'
    }
  },
  // mixes that need a machine but do not need it to work
  EVEN: `
Light bulb+Street,Corner+Light bulb,Light bulb+Square,Dark alley+Light bulb,Light bulb+Park,Asphalt+Car,Lift+Neighbour,Coffee machine+Colleague,
Crowd+Ticket machine,Money+Ticket machine,Car+Queue,Car+Motorway,Car+Car,Car+Rush hour,Bus+Car,Car+Roadworks,
Car+Commuter,Police officer+Street lamp,Car+Street,Car+Square,Car+Flat,Car+Office,Car+Corner,Bus+Queue,
Bus+Street,Car+Traffic warden,Car+Parking meter,Car+Police officer,Crowd+Tram,Bus+Crowd,Bus+Neighbour,Neighbour+Tram,
Neighbour+Underground,Suit+Tram,Parking space+Ticket machine,Street+Ticket machine,Car+Ticket machine,Money+Tram,Cash machine+Underground,Money+Underground,
Bus+Money,Bank+Car,Car+Crowd,Bus stop+Car,Crowd+Taxi,Colleague+Lift,
Boss+Lift,Lift+Small talk,Crowd+Lift,Small talk+Tram,Bus+Small talk,Drizzle+Tram,Drizzle+Underground,Car+Tower block,
Car+Supermarket,Flat+Light bulb,Flat+Radio,Parking meter+Police officer,Car+Fine,Crowd+Underground,
Commuter+Underground,Commuter+Tram,Bus+Commuter,Car+Money,Car+Tourist,Car+Taxi driver,Car+Small talk,Flat+Lift,
Opinion+Taxi,Small talk+Taxi,Gossip+Taxi,Argument+Taxi,Money+Taxi,Saxophone+Underground,Jazz+Underground,Bus+Camera,
Burglar+Tram,Burglar+Underground,Burglar+Lift,Commuter+Lift,Rubbish+Underground,Car+Jazz,Jazz+Taxi,Camera+Radio,
Lost umbrella+Underground,Suitcase+Underground,Bus+Suitcase,Coffee machine+Gossip,Artist+Underground,Artist+Tram,Motorway+Underground,Roadworks+Underground,
Car+Rubbish,Sofa+Television,Flat+Television,Couple+Television,Tram+Tunnel,Bus+Tunnel,Escalator+Tram,
Escalator+Street,Washing machine+Washing machine,Street+Washing machine,Stairwell+Underground,Lift+Stairwell,Queue+Lift,Lift+Office,Lift+Tower block,
Electricity+Bus,Drizzle+Bus,Drizzle+Taxi,Crowd+Television,Car+Nightclub,Asphalt+Street lamp,Car+Street lamp,
Light bulb+Traffic jam,Manual+Television,Loudspeaker+Politician,Loudspeaker+Neighbour,Headline+Loudspeaker,Awkward silence+Underground`,
  WONDER: {
    'Phone+Socket': 'It\'s been plugged in all this time and it\'s still just as black.',
    'Copper+Magnet': 'The magnet doesn\'t care for copper, but there\'s a tickle in your fingers when you move one past the other. It goes away when you hold still.',
    'Phone+Phone': 'You lay them face to face. They\'re quite dark, and you still have a feeling that something was said.',
    'Meeting+Phone': 'Before the meeting begins the phones go in a box by the door. It\'s on the agenda, without a reason.',
    'Basement+Phone': 'The manual says there\'s no reception in places like this, but not what it was that they didn\'t receive.',
    'Basement+Manual': 'You\'re to check the reception before you begin, according to the manual. The caretaker\'s looked for it on every floor.',
    'Copper+Socket': 'You hold it up to the small holes and it would fit. It looks as if it\'s been in there before.'
  },

  SAY: {
    dead: ['I don\'t think any of those work, you know, whatever it says about them in the manual.', 'We\'ve got one already and it doesn\'t do anything either.', 'I know what it\'s supposed to do, but I\'ve never in my life seen one do it.', 'That\'s a lovely one! Such a pity they don\'t work.', 'I can\'t use that, it doesn\'t work.'],
    asleep: ['That might well have come to something if the {x} worked.', 'There\'s a drawing of that in the manual! It doesn\'t say what you do when the {x} won\'t go.', 'It needs the {x} to do its part, and the {x} hasn\'t worked for as long as I\'ve lived here.', 'There\'s nothing wrong with the idea, only with the {x}.', 'Oh, that would\'ve been it! What a shame about the {x}.'],
    miss: ['I thought for a moment you had it. You could always try one of them with something else.', 'You put them next to each other and they stayed where you\'d put them.', 'No, that\'s not it either, is it?', 'Nothing came of that.', 'You can hold them together for as long as you like, I\'ve got all day.', 'Was that it? I\'ve been standing on my toes to see!', 'That isn\'t in the manual. At least I\'ve never seen a page with a picture of it.', 'You turned them both round and tried again and got the same as before.', 'If that was supposed to do something, it might be one of those that need a stamp first.', 'One of them fell on the floor and I picked it up and put it back for you.', 'You\'d have to ask at the town hall why those don\'t go together, I only live here.', 'They don\'t fit, whichever way up you hold them.', 'That was a lot of noise for nothing.', 'Ah, what a shame! I really thought you had it that time.', 'No. Don\'t mind me, I\'m only waiting.', 'I\'ve tried that one at home, and it doesn\'t work there either.'],
    no: ['{X}? I\'m sorry, but that isn\'t what I\'ve been queuing for.', 'I\'m not getting on the tram with the {x}!', '{X}? Is there anybody else here I could speak to?', 'I\'ve nowhere to put the {x} and it isn\'t what I asked for.', '{X}? I get quite enough of that at home without paying for it.', 'They tried to give me the {x} at the council too.', 'My parking\'s running out and you want to talk to me about the {x}?', 'Do I look like a person who goes home with the {x}?', 'If it\'s all right with you I\'ll put the {x} back down here.', 'You looked so sure of yourself that I nearly said yes.', '{X}? Then I might as well go back to the post office and ask them again.', 'When I pointed just now it wasn\'t at the {x}.'], // the four that were here from the beginning
    love: ['{X}! That\'s going where they can see it from the tram.', '{X}! I\'ll be walking home the long way round with that.', 'Nothing as nice as this ever gets as far as our street. Here, you can have the whole purse!', '{X}! Take all I\'ve got, I can walk to work until I\'m paid.', 'I\'d been saving up for something else, but I can start on that again tomorrow.', '{X}! Wait till I tell my sister!'],
    hate: ['{X}. I moved right across town to get away from that. You\'re not having more than half for it.', 'Half, and if anybody asks I found it at the bus stop!', '{X}. You can have half if you promise not to tell them about it at work.', 'I only pay half for things I have to hide when people come round.', 'It\'ll do the job, I suppose. I\'ll give you half and sit in another room while it\'s working.', 'So it\'s come to the {x}, has it? I\'m not giving you more than half for that.'],
    bye: ['I\'d rather wait for that shop across the street to open!', 'I gave up my seat on the tram to come in here, and I\'d only just got it.', 'They\'re quicker than this at the town hall!', 'If I\'d applied for it I\'d have been turned down by now.', 'Never mind, I\'ve got to get to work.', 'You\'ll be hearing from me in writing.', 'It\'d be less trouble just to move house.', 'I\'m going outside for a bit of air. Shout if you find something.'],
    abroad: ['That one isn\'t from here, so I don\'t think you\'ll get it to go with any of ours.', 'One of those came with you on the boat and it doesn\'t mix with things from here.', 'That one has to be sold as it is because it won\'t mix with anything from the city.', 'That\'s from another harbour, I can smell it. There won\'t be anything about it in our manual.', 'There\'s nothing in the manual about things from other harbours.', 'It came all that way in your trunk and there isn\'t a thing here it goes with.', 'You tried the one you brought with one of ours and got nothing.']
  },

  ALONE: {
    itch: 'There\'s something loose in there.', did: 'came apart in the machine',
    // people are not taken apart. They leave behind what they came with
    folk: { itch: 'There\'s something there that\'d come off in the machine.', did: 'had to leave everything in the machine', rumour: 'He saw it go through somebody\'s pockets once and give them back.', none: ['There was nothing in the pockets but a hand.', 'It went through the coat twice and gave it back.', 'All it got out of there was a sigh.'], again: ['Those pockets are empty already.', 'It\'s been through that coat before.'] },
    nudge: 'There\'s nothing left to mix. There\'s a machine, though, for anything that rattles when you pick it up.',
    rumour: 'He saw one go into the machine once and had to look away.',
    none: ['It came out just as it went in, all in one piece.', 'The machine opened it and closed it again.', 'The one screw that came out of it turned out to belong to the machine.', 'You look inside twice and there\'s nothing there.', 'It won\'t come apart, whichever way you turn it.', 'That\'s as small as it gets, by the look of it.', 'It\'s had the dust shaken off it, and that\'s all.', 'You tried it from both ends without getting anything loose.', 'There was a lot of turning and nothing came of it.', 'It\'s the same stuff all the way through.', 'It went round twice and came out a bit warmer than it went in.', 'The machine wants a bigger screwdriver for this one. There isn\'t a bigger one in the city.', 'You got it back with a slip of paper that said nothing to remove.', 'It was very quiet in there for a long time before it came out again, still in one piece.'],
    again: ['This one\'s been through the machine before. You can save your money.', 'Everything loose came out the first time it was in there.', 'There\'s nothing more to get out of it.', 'You don\'t have to pay for this one again. It\'s been done.'],
    abroad: ['It\'s from another harbour and it won\'t go in under the lid.', 'They don\'t have the parts for this one here.', 'The machine only does things from this city. It says so on the front in small letters.', 'The machine pushed it out again at the same end.'],
    what: 'It takes things apart, one at a time. Pick up something that rattles and then tap the machine.',
    working: 'It\'s going round. Something\'s rattling.', poor: 'The coins have to go in first.'
  }

},
{
  RIDDLES: {
    Asphalt: 'What is poured out hot, rolled flat and then walked on by a whole city for years?',
    Electricity: 'I put a finger to one of the two small holes in a wall, and something came out and ran all the way up to my shoulder.',
    Crowd: 'I counted two thousand elbows in it. Each of their owners assured me that he was only passing through.',
    Gossip: 'At the first door in the street it said that she had a cough. By the time it came to the last one she was dead.',
    Money: 'The whole city gets up early to earn it, and goes out in the evening to be rid of it again.',
    Coffee: 'One does not say good morning to people here until they have had theirs. It is black, and some of them take milk.',
    Form: 'I was asked for my name, for my name in capitals, and for my name again on the back. I signed it and was told to wait.',
    Queue: 'I joined it at the tail this morning, as one should, and by closing time I had got as far as the middle.',
    'Street lamp': 'You will find one on every corner, standing on one leg with its head bent. It is after dark that they are wanted.',
    'Cash machine': 'It lives in a wall and asks you for a secret number. If you remember it rightly, you are handed what was your own already.',
    Neighbour: 'Through the wall you have learned his cough, his music and when he takes his bath, but not his name.',
    Phone: 'It is flat and black and fits in the hand. The whole tram sits with bent heads and looks down into it.',
    'Power cut': 'It came in the middle of supper, and you felt your way to the candles. When it was over, every clock in the house was wrong.',
    Argument: 'You lost it last night at the table. This morning you have thought of what you should have said, and you are winning it alone in the bath.',
    'Light bulb': 'Look up, and you will see it hanging by a cord from the ceiling, made of glass and with nothing in it but a hair.',
    'Small talk': 'Two people may keep it up from the ground floor to the ninth without telling each other anything. It is mostly weather.',
    Secret: 'The lady to whom you passed it on yesterday has given her word not to pass it on, as you did yourself last week.',
    'Cold coffee': 'You made it yourself and were about to lift the cup when a colleague came in and asked you something.',
    Dandelion: 'What will you have a hundred of next year if you blow on it today?',
    'Traffic light': 'What stands at the crossing with three eyes, one above the other, and has grown men waiting in front of it?',
    Tram: 'The driver in front has no steering wheel. One could not have it turn down a side street if one begged him.',
    Roundabout: 'The driver took me round it several times, because I had only said straight on and one has to choose a way out.',
    'Wrong number': 'You came running with wet hair because it rang, only to hear that the caller wished to speak to another family altogether.',
    Helpline: 'A pleasant voice there thanks you for waiting, plays you a tune, and thanks you again when you have waited through the tune.',
    Stamp: 'Its face is of rubber, and it strikes the paper only once. After that you are permitted to do what you asked for.',
    'Coffee machine': 'You put a cup under its nose and press a button, and it coughs until the cup is full.',
    Television: 'The family sits in a row on the sofa and looks at it the whole evening, and it is the only one in the room that talks.',
    Drizzle: 'Those who are out in it will tell you that it is not raining. I have asked several, and they were wet to the skin.',
    Debt: 'You borrowed money to be rid of it. Now you have more of it than you had before you borrowed.',
    Fine: 'You are given one for standing still too long, and if you stay there to complain about it you are given another.',
    Bus: 'It comes in to the kerb with forty people in it if you hold out your arm, and it can drive round a hole in the road, as the tram cannot.',
    Apology: 'It was very handsome for as long as it lasted, until he came to the word but and took all of it back.',
    Strike: 'What succeeds only if all those who take part in it do nothing at all?',
    CCTV: 'From under the roof it saw all that the thief did and said not a word. The police were shown it the next morning.',
    Pothole: 'If you stop and look down into it you will see that there is nothing there at all, except perhaps a piece of a wheel.',
    Radio: 'I could hear a gentleman reading the news in it. When I looked behind it to thank him I found only dust.',
    Taxi: 'The lamp on its roof tells you that it is free. You will find out whether that is so when you get out again.',
    Photo: 'You only closed your eyes for a moment. On this small piece of paper they have been closed for years.',
    'Parking meter': 'It sells minutes to those who have to leave something standing in the street and gives nothing back for the ones they do not use.',
    Burglar: 'He prefers to call when you are away from home. He brings an empty bag with him, and it is not empty when he leaves.',
    Promise: 'What does one give to another person and then have to keep oneself?',
    Cinema: 'Two hundred strangers have paid to sit in the dark together and look at a wall.',
    Excuse: 'In none of those I have heard was it the fault of the speaker, however late he came.',
    Graffiti: 'The artist has signed it on the wall in letters a yard high. The police would be grateful to anyone who can read the name.',
    'Paper jam': 'The printer had taken two sheets at once. I was allowed to open the lid and pull, and I got half a letter out.',
    'Pen on a chain': 'Of all that they keep in the bank, the gold included, the one thing they have chained is what you sign your name with.',
    Bicycle: 'It carries you for as long as you keep your feet going round. I stopped to greet a lady, and we both fell over.',
    Lift: 'You step into a very small room and at once turn round to face the door. I once stood the other way, and people got out.',
    Pigeon: 'It nods politely at every word you say for as long as there is bread left in the bag.',
    Kebab: 'It has turned round in front of the fire all day and grown quite thin by midnight, which is when the queue forms.',
    Tunnel: 'Daylight comes in at both ends of this hole. Those who drive through it are asked to light their lamps.',
    'Car park': 'They walk up one floor of it and down another with a key in their hand, looking for what they left there this morning.',
    'Lost umbrella': 'You had it with you when the rain began, and if the rain had lasted until you got off the bus you would have it still.',
    'Small print': 'I took it for a line drawn under the letter and thanked them for drawing it so straight. It was writing, and it has cost me a good deal.',
    'Forgotten statue': 'He has stood on the square with one arm out since before you were born, and the name has been worn off his plate.',
    'Lift music': 'While you stood and watched the numbers of the floors you learned to hum the whole of it by heart.',
    Monday: 'It comes round every seven days, always on the morning after the one when you could stay in bed.',
    Rat: 'It is said to be the first to leave a sinking ship. In town it lives behind the bins and comes out when you have gone in.',
    'Rubbish truck': 'Before any of you are up it has had its breakfast out of your bins, outside every house in the street.',
    Takeaway: 'You did not cook it, and there will be no plates to wash. A young man brought it to your door in a paper bag.',
    Barbecue: 'The gentleman who lights it out of doors in the summer would not dream of cooking indoors.',
    Opinion: 'A gentleman on the tram gave me his without being asked. I said that I had one already, and he told me that mine was wrong.',
    'Bank robbery': 'I went in to ask about a loan and found all of the customers lying on the floor. A gentleman in a stocking asked me to do the same.',
    Prison: 'Every door in that house is locked, and the porter has all the keys. The people who live there have been asked to stay.',
    Underground: 'A great many people are standing under your feet at this moment. They are in good health and would like to sit down.',
    Tourist: 'He is the only one in the street who looks up at the houses. That is why you walked into him.',
    'Lost property': 'All that is kept there belongs to other people. They have been told where to come, and they buy a new one instead.',
    'Old record': 'There is one single line drawn on it, round and round. If you follow it to the middle you will have heard a whole orchestra.',
    'Burst pipe': 'What makes it rain on the third floor of a house while the sun is shining on the roof?',
    Crumbs: 'They lie in the chair after you have left it. One can see from them what you had, and that you did not use a plate.',
    Door: 'What do people knock on, kick and slam, and then hold open for a lady?',
    Hangover: 'You paid for it last night, glass by glass, to have it delivered when you lift your head this morning.',
    Loophole: 'My lawyer showed it to me in the contract, and that same afternoon he climbed out through it himself.',
    'Sick day': 'You will be given one if you ring them before eight and remember to cough between the words.',
    Weekend: 'One opens it with a beer and closes it with an iron. There are two days of it, if you do not sleep through one of them.',
    Deadline: 'What have you known about since March and will begin on tonight, because it is tomorrow at nine?',
    'Flat-pack shelf': 'It came in forty parts with a drawing. I have put it up against the wall, and some of the parts are still in my pocket.',
    'Blind date': 'Two people sit down at a table, each with a flower and a good reason to leave early. They have not met before.',
    Hotel: 'They gave me a key with a number on it, a very small soap, and a bed that had been made by a stranger.',
    Sofa: 'I sat down on it to take my shoes off and woke up the next morning, and it had kept the coins out of my pocket.',
    Bench: 'While you eat your lunch you are leaning against a man\'s name on a small plate that has been screwed to its back.',
    'Awkward silence': 'What can two people make together without saying a word, and would both give a good deal to be rid of?',
    Balcony: 'Where in your own flat can you be rained on, with the neighbours looking on from theirs?',
    'Washing machine': 'One large round eye is all the face it has. If you wait in front of it for long enough, your own trousers will look out at you.',
    Insurance: 'You hope with all your heart that you will not be given what you pay for so faithfully every year.',
    Rent: 'It is due on the first of every month for the same four walls, which are still not yours after thirty years.',
    Plumber: 'He lies down under your sink, draws in his breath through his teeth, and tells you what it will cost.',
    'Waiting room': 'Each of those who sit along the walls there is hoping that the next name called will be his own.',
    Suitcase: 'You have folded up all that you need and shut the lid on it. Now it stands in the hall and waits for you to go.',
    Refund: 'What are you given at the counter if the trousers do not fit and you have kept the receipt?',
    Accident: 'Two gentlemen got out in the middle of the road and gave each other their names. Their cars were shorter than when they set out.',
    'Allen key': 'You will find that it is bent, has six sides and came with the shelf. I believe that you have ten more of them in the drawer.',
    Doctor: 'Many people ask how you are. This one also writes down the answer, and then asks you to put out your tongue.',
    Ambulance: 'What does the whole street make way for, hoping not to be given a ride in it?',
    'Remote control': 'Whoever has it in his hand decides what the whole family is to look at this evening.',
    'Old magazine': 'Every one of the hundreds of people who have read it put it down when the doctor was ready.',
    Manual: 'It lies at the bottom of the box and explains how the thing is to be used. Most people read it once the thing has stopped.',
    Magnet: 'I laid it down beside a nail, and the nail got up and went over to it. I have since moved my keys.',
    Socket: 'There are two small holes low down in your wall. I have waited beside them with a piece of cheese, and it is not a mouse.',
    Wire: 'Without opening a door it has been through every room in the house, being longer than the street and thinner than your finger.',
    Telephone: 'You hold it to your ear and talk to it as to an old friend. The others in the room hear only half of the conversation.',
    Engine: 'It does the work of forty horses and drinks more than they would. I offered it hay.',
    Petrol: 'The car will not move without it, and you must not light your pipe anywhere near it.',
    Doorbell: 'What do you press with one finger out here to make a lady get up from her chair in there?',
    Minutes: 'You may read there what each of the members said and in which order. What they ought to have said is not in it.',
    Basement: 'The whole house stands on top of it, and it has no window to look out of. People go down there when the heating fails.',
    Lawnmower: 'It eats as it walks, the whole summer through, and leaves everything that it has eaten lying behind it.',
    Timetable: 'It hangs on its post and stays where it is while it tells you to the minute when all the others are leaving.',
    'Kebab pizza': 'It is round, it came in a square box, and it has meat and onions on it that were meant to go into a piece of bread.',
    'Answering machine': 'When you go out it stays at home and asks those who ring to be so kind as to speak after the tone.',
    Switchboard: 'All that is said in the city passes through one of the four hundred holes in this board. Whoever has the cord decides who shall speak to whom.',
    Copper: 'It is as red as a fox when it is new, and when it has lain on a roof for a hundred years it is green.',
    Moped: 'Four streets are awake when the boy of seventeen who owns it comes home on it at night.'
  },
  PAIR: {
    'Street+Neighbour': 'Isn\'t that the one from your building? I think he wants you to wave back.', 'Money+Debt': 'It went straight in and you can\'t tell the difference.', 'Neighbour+Small talk': 'We\'ve done the weather and we\'ve done the wet stairs and I don\'t know what comes after that.', 'Phone+Commuter': 'It\'s been in his hand since the harbour. I\'ve no idea what he thinks it\'s doing.', 'Bank+Bank': 'There\'s only the one queue in there since they merged, and it\'s twice as long as it was.',
    'Lift+Lift': 'Both of those are going down and you want to go up.', 'Door+Queue': 'Whoever\'s in there has locked it and gone very quiet, so I\'d try the one at the café.', 'Door+Sofa': 'You\'ve tilted it and turned it and taken the legs off. Where did you put the legs?', 'Flat+Park': 'That\'s a lot of grass to carry up to the fifth floor.', 'Bar+Telephone': 'It\'s behind the bar and you can\'t hear a word on it for the singing.',
    'Couple+Small talk': 'You\'d think they\'d have more to say to each other, wouldn\'t you? It was mostly about milk.', 'Electricity+Sofa': 'The back goes up and down if you hold the button in.', 'Electricity+Flat-pack shelf': 'With a light on it you can see how crooked it is.', 'Electricity+Lift music': 'It\'s a bit louder than it was, that\'s all.',
    'Electricity+Flat battery': 'It got warm in your hand and that was all it did.', 'Office+Roundabout': 'Oh, I\'ve worked in places like that, round and round and back to the same desk.', 'Stairwell+Money': 'You dropped a coin. We stood and listened to it going all the way down to the cellar.', 'Jazz+Queue': 'The man at the counter has put down his pen to listen. I\'m next, but I can wait for the end.', 'Jazz+Moving box': 'That record was at the bottom of the box and you\'ve sat down to listen instead of packing.',
    'Lost umbrella+Monday': 'Of course it\'s raining! And your umbrella\'s still lying on the number nine.', 'Lost umbrella+Street': 'Just take it! If they wanted it they\'d have come back by now.', 'Idea+Debt': 'What if you borrowed a bit more, just to get going?', 'Corner+Sandwich': 'You ate it standing up against the wall.',
    'Monday+Strike': 'The boss had to open up by himself and none of us had told him where the light switch is.', 'Monday+Sick day': 'It\'s amazing how much better you feel once it\'s ten past nine!', 'Coffee+Debt': 'You owe for that one as well! I\'d drink it slowly.', 'Commuter+Student': 'That one\'s only on his way home to bed and I\'ve got to be at work for seven.', 'Tourist+Tourist': 'What do they want with a picture of the boiler room door?',
    'Street+Street lamp': 'There\'s one there already, right where it is in the drawing.', 'Asphalt+Motorway': 'There\'s more of it than there was and it\'s just as full.', 'Protest+Loudspeaker': 'I got as far as what do we want, and then it went krrrsh.', 'Street+Scandal': 'Excuse me, could you move over a bit? I can\'t see from here.', 'Car+Traffic light': 'Go on, it\'s been green for a bit.',
    'Drizzle+Café': 'Half of those tables haven\'t got a cup on them. We\'re only in here to get dry.', 'Neighbour+Car': 'Is that next door, washing his again? Don\'t let him see the state of yours.', 'Money+Fine': 'Don\'t put your purse away yet, there\'s another one under the wiper.', 'Money+Parking meter': 'It took the coin and went on counting.', 'Crowd+Accident': 'There were so many people in front of me that I didn\'t see a thing.', 'Crowd+Concert': 'If he doesn\'t play that song soon we\'ll all have to run for the last tram without hearing it.',
    'Crowd+Drizzle': 'Mind your eyes! All those umbrellas are just the wrong height.', 'Gossip+Lie': 'You\'ve gone and mixed them up, and now I can\'t tell which one was true.', 'Gossip+Corner': 'Hang back a minute, if we go round now they\'ll change the subject.', 'Asphalt+Gossip': 'You dropped it for a moment and it\'s gone already.', 'Asphalt+Money': 'That\'s my taxes, that is! They\'ll only dig it up again in the spring.',
    'Asphalt+Coffee': 'I\'d make a note of which one you\'ve been drinking, because I can\'t see any difference.', 'Asphalt+Sausage': 'Give it a wipe, it was hardly on the ground at all.', 'Asphalt+Form': 'Half of it stayed on the road when you pulled.', 'Asphalt+Phone': 'Face down, of course! It was black before, so I don\'t suppose it matters.', 'Asphalt+Neighbour': 'He only ever sweeps his own half of it, have you noticed?',
    'Asphalt+Light bulb': 'Pop! You\'ll want shoes on out there for a while.', 'Asphalt+Politician': 'He\'s gone right into it in his good shoes and it won\'t be dry before the morning.', 'Asphalt+Café': 'You can have your soup out on the pavement now if you don\'t mind half the street in it.', 'Asphalt+Scandal': 'You can still feel the bump where they covered it up.', 'Asphalt+Dandelion': 'You can still see a bit of yellow if you know where to look.',
    'Asphalt+Power cut': 'You\'ll have to put one foot out in front of you and feel for where the pavement ends.', 'Asphalt+Monday': 'Do they have to do that just as we\'re all going to work?', 'Asphalt+Saxophone': 'Have you got a coin for her? I\'ve only got a note.', 'Electricity+Sausage': 'It jumped right off the plate and it\'s gone quite black on the inside.', 'Electricity+Café': 'There isn\'t a socket free in there. They\'ve all plugged in those flat black ones of theirs.',
    'Electricity+Cold coffee': 'Well, it\'s hot again. I can\'t say it tastes any better for having been through that twice.', 'Electricity+Traffic light': 'That\'s red, yellow and green at the same time, so I don\'t know what you want me to do.', 'Electricity+Politician': 'Keep that away from him, he\'s only just finished.', 'Electricity+Dandelion': 'All the fluff came off it with a small bang.', 'Electricity+Pigeon': 'I\'ve seen it sit on that wire from morning to night and nothing ever happens to it.',
    'Electricity+Drizzle': 'Stand back! You don\'t want to be holding that in the rain.', 'Electricity+Monday': 'It\'s gone very dim. I expect that\'s all of us getting up at once.', 'Electricity+Form': 'It burned a small hole in the line where you\'d written your name.', 'Electricity+Neighbour': 'I\'d ask next door why your meter goes round like that when you\'ve got the lamp switched off.', 'Electricity+Street lamp': 'You could read a number plate at the other end of the street.',
    'Electricity+Car': 'I didn\'t hear that coming at all! You\'ll have to put a bell on it.', 'Electricity+Scandal': 'Oh! Turn it off, turn it off, he hasn\'t got his trousers on!', 'Electricity+Secret': 'The loudspeaker on the square crackled and then it said the whole thing out loud.', 'Electricity+Tram': 'It\'s gone off down the street without the driver.',
    'Electricity+Light bulb': 'Look at that, it actually works!', 'Electricity+Power cut': 'It all came back on just as you\'d got the candle to burn.', 'Electricity+Electricity bill': 'The lamp you\'re reading that by goes on the next one!', 'Electricity+Saxophone': 'It gave out one very long note and your hair\'s still standing up.', 'Crowd+Café': 'There\'s one free table in there and I think I can see why when I look at the chair.',
    'Crowd+Phone': 'That\'s one for each of them and not a single one that does anything.', 'Crowd+Street lamp': 'What are we all waiting for? I only stood here because of the light.', 'Crowd+Small talk': 'And have you come far? It\'s a pity about the weather, isn\'t it?', 'Crowd+Dandelion': 'They walked all over it on the way to work.', 'Crowd+Burglar': 'Feel in your pockets, he went straight through the middle of us.',
    'Crowd+Monday': 'There\'s no room for your elbows on that one, so I\'m waiting for the next.', 'Crowd+Celebrity': 'Who is it? I can only see the top of his head.', 'Crowd+Free lunch': 'Even the tray\'s gone!', 'Crowd+Coffee': 'You haven\'t got cups for all of them. I\'d shut the door before they smell it on the stairs.', 'Crowd+Money': 'Don\'t hold it up like that! Put it away, they\'ve seen it.', 'Crowd+Sausage': 'You\'ll have to cut it up very small if it\'s to go round all of us.',
    'Crowd+Corner': 'I\'ve been trying to get across for a while and they just keep coming round it.', 'Crowd+Queue': 'Excuse me, is this the end of it?', 'Crowd+Protest': 'Half the ones shouting were only on their way to the shops!', 'Crowd+Power cut': 'Stop pushing, I can\'t tell which way I\'m facing!',
    'Crowd+Cash machine': 'I could see your number all the way from back here.', 'Crowd+Electricity bill': 'If we all pay a bit each it\'s not so bad. Who\'s had the most baths?', 'Crowd+Light bulb': 'It\'s the other way round, that one. Shall I hold the chair?', 'Crowd+Traffic jam': 'I walked all the way up to the front to see what it was and it\'s only more cars.', 'Crowd+Bribe': 'You\'d need a lot more envelopes than that.',
    'Crowd+Loophole': 'There\'s room for one more in there if you breathe in and hold the briefcase over your head.', 'Gossip+Form': 'In capital letters and with a copy for the archive? It\'s hardly worth telling after that.', 'Gossip+Sausage': 'The butcher knows who\'s buying for two again. He only tells you if you take the big one.', 'Gossip+Street lamp': 'You could at least have moved out of the light with that.', 'Gossip+Protest': 'There weren\'t four thousand of them, I was there! There were about forty.',
    'Gossip+Power cut': 'Go on, I can hear you just as well in the dark.', 'Gossip+Argument': 'I don\'t know whose side we\'re on yet, because I\'ve only heard hers.', 'Gossip+Traffic jam': 'It came past us through the car windows a while ago, and we\'re still here.', 'Gossip+Police officer': 'Not now, he\'s listening.', 'Gossip+Helpline': 'I don\'t think she\'s allowed to talk about that, but she did want to know what his wife said.',
    'Gossip+Burglar': 'I hope you didn\'t tell him who\'s away for the weekend.', 'Gossip+Lift': 'They always go quiet when I get in!', 'Gossip+Square': 'It went all the way round the square and came back to the bench you were sitting on.', 'Gossip+Roundabout': 'It came round again and now there\'s a dog in it.', 'Gossip+Wrong number': 'You don\'t know any of those people! So what did she say?',
    'Gossip+Headline': 'If it\'s in the paper it can\'t be true. And I\'d just told my mother!', 'Gossip+Complaint': 'We all know that handwriting from the notice in the laundry room.', 'Gossip+Tram': 'Not so loud, the man behind you hasn\'t turned a page since we got on!', 'Gossip+Detective': 'Did he write that down? I was only saying what I\'d heard.', 'Gossip+Coffee': 'Sit down, sit down, and shut the door first!',
    'Gossip+Bank': 'I only heard half of it, but I\'ve been in and taken my money out to be on the safe side.', 'Gossip+Telephone': 'You were on it for so long that the rest of us have sat down on the stairs.', 'Gossip+Secret': 'Well, that\'s that, then. I\'ll try not to tell anybody I meet before dinner.', 'Gossip+Dandelion': 'One puff and it was all over the neighbourhood.', 'Gossip+Small talk': 'I only came down for milk. Is it shut already?',
    'Gossip+Corner shop': 'She weighs your tomatoes while she tells you who else is having tomatoes.', 'Gossip+Cold coffee': 'It was such a good one that I let mine go cold.', 'Gossip+Monday': 'I was off last week, so you\'ll have to tell me what I missed.', 'Money+Sausage': 'Well, yes, that\'s how you buy a sausage.', 'Money+Street lamp': 'I\'ve looked for the slot on those as well. It can\'t be free, can it?',
    'Money+Argument': 'It was about the money all along.', 'Money+Electricity bill': 'You paid it? They\'ve sent a man round to see if you\'re well.', 'Money+Corner shop': 'You went in for change and came out with a cabbage.', 'Money+Dandelion': 'I don\'t think you can pay a dandelion to go away.', 'Money+Traffic jam': 'He\'s had the money and we haven\'t moved an inch.', 'Money+Cold coffee': 'It costs the same as a hot one.',
    'Money+Complaint': 'He\'s put it in his pocket and he\'s still complaining!', 'Money+Monday': 'I\'m not paid until Friday. Could you lend me some of that?', 'Money+Saxophone': 'That was the cheerful one you just paid for.', 'Money+Coffee': 'It\'s gone up again since yesterday.', 'Money+Form': 'Pin it on at the top where they\'ll see it.',
    'Money+Scandal': 'For that much he never saw a thing!', 'Money+Telephone': 'You paid for a few minutes and spent most of them telling her who it was.', 'Money+Cash machine': 'I didn\'t know you could put it back in again.', 'Money+Small talk': 'You can\'t ask him what he earns! Say something about the rain.', 'Money+Power cut': 'You counted it again in the dark and got a different sum.',
    'Money+Bribe': 'You can\'t get the envelope to shut.', 'Money+Sale': 'You\'ve saved so much on it that there\'s nothing left.', 'Coffee+Form': 'That brown ring will pass for a stamp on the second floor once it\'s had time to dry.', 'Coffee+Sausage': 'I\'ve been on nights and I could marry you for one of those.', 'Coffee+Street lamp': 'That\'s you awake for the rest of the night.', 'Coffee+Protest': 'Two with milk and one without, please. We\'ll shout again afterwards.',
    'Coffee+Headline': 'You\'d read it to the end before you found out that the paper was from last week.', 'Coffee+Car': 'The holder in there was made for a smaller cup.', 'Coffee+Complaint': 'It was too hot when you wrote that and it\'s too cold by the time they\'ve read it.', 'Coffee+Motorway': 'I can see from your trousers that there\'s nowhere to put the cup down at that speed.', 'Coffee+Bank': 'The coffee\'s free in there as long as you sit down and let them talk about loans.',
    'Coffee+Cold coffee': 'You\'ve got lukewarm in both cups.', 'Coffee+Police officer': 'That\'s very kind of you, he looked frozen.', 'Coffee+Burglar': 'He took it black, and then he took the cup!', 'Coffee+Pigeon': 'It\'s walking round and round in a circle, ever so fast.', 'Coffee+Hangover': 'Don\'t let anyone talk to you until you\'ve finished it!', 'Coffee+Scandal': 'Wait till I\'ve swallowed before you tell me things like that!',
    'Coffee+Phone': 'Right across the glass! That\'s the first time I\'ve seen anything on one of those.', 'Coffee+Traffic jam': 'You\'d finished the cup and we hadn\'t moved.', 'Coffee+Bus stop': 'They won\'t let you on with a cup and the sign says there\'s one due.', 'Coffee+Saxophone': 'She plays the same tune, only faster.', 'Coffee+Dandelion': 'Before the crates came that\'s what they made it out of. I never heard of anyone who asked for more.',
    'Street+Form': 'There goes your form! Quick, before it\'s down the drain.', 'Street+Phone': 'He walked into the lamp post, said sorry to it and went on stroking.', 'Street+Roundabout': 'You came out on the same street you went in by.', 'Street+Pigeon': 'The pigeon went over on the crossing.',
    'Street+Politician': 'He was on his way over to shake hands with you until he saw that I was standing here too.', 'Street+Café': 'There\'s a chair out on the pavement, so it must be spring.', 'Street+Sausage': 'There it goes! You\'d never think a sausage could roll that far.', 'Street+Sale': 'The racks are out on the pavement and there\'s a man trying on trousers in the rain.',
    'Street+Hot dog': 'Lean forward! Have you never eaten one of those standing up?', 'Street+Traffic jam': 'You\'d have to climb over the cars to get across!', 'Street+Monday': 'Half the shops are shut today. I should\'ve looked before I came out.', 'Form+Scandal': 'You can\'t put his real name on that, put down that it was a gentleman.', 'Form+Sausage': 'Under contents you can just write various, I think.',
    'Form+Telephone': 'Could you say that again, only slower, the pen\'s running out on me.', 'Form+Power cut': 'You\'ve got candle wax all over it. You\'d better get a new one.', 'Form+Argument': 'You\'ll need the two of them to sign it on the same day.', 'Form+Small talk': 'There\'s a box for remarks if you want to put in something about the weather we\'ve been having.', 'Form+Secret': 'You can\'t write that you\'d rather not say! That\'s the line for your name.',
    'Form+Dandelion': 'It\'s left yellow all over the paper. Will they take it like that?', 'Form+Complaint': 'That\'s the right form, only they want it on the other green.', 'Form+Idea': 'It has to fit on the one line and it mustn\'t touch the edges.', 'Form+Protest': 'If they wait for that to be stamped they\'ll have to do their shouting in the snow.', 'Form+Burglar': 'He\'s got as far as occupation and now he wants to know what the rest of us usually put.',
    'Form+Saxophone': 'I\'d put it down as luggage, it\'s cheaper than instrument.', 'Form+Neighbour': 'Is it the tree he\'s complaining about? It doesn\'t reach his side at all.', 'Form+Motorway': 'Does it say where it\'s going to go? Not through my allotment, I hope.', 'Form+Bribe': 'You\'re meant to put it under the form, not on top.', 'Form+Camera': 'They won\'t have them if you\'re smiling. I had to go back and do mine again.',
    'Form+Monday': 'They don\'t open until Wednesday, you know.', 'Form+Loophole': 'Are you allowed to write in the bit they\'ve left out?', 'Scandal+Sausage': 'It turned out to be horse.', 'Scandal+Small talk': 'No! And he always seemed so polite.', 'Scandal+Apology': 'He\'s terribly sorry that it came out.', 'Scandal+Monday': 'I\'ve forgotten what it was about. Wasn\'t there one last week as well?',
    'Scandal+Old magazine': 'She was married to him? I\'ve sat in that waiting room for years and never got to that page.', 'Scandal+Neighbour': 'So that\'s what all the noise was.', 'Scandal+Secret': 'The secret was a good deal worse.', 'Scandal+Cold coffee': 'It was a lot hotter this morning.', 'Scandal+Loophole': 'So he can\'t be punished for it? Then I don\'t see why it\'s in the paper.', 'Scandal+Burglar': 'I thought it\'d be silver he got out of the safe.',
    'Queue+Argument': 'He says he only wants to ask about something.', 'Queue+Secret': 'It got up to the counter a long time before you did.', 'Queue+Bribe': 'I don\'t know how you got to the front so quickly, but you\'ve gone red in the neck.', 'Queue+Police officer': 'No, officer, I was behind this gentleman the whole time.',
    'Queue+Bus stop': 'A boy says that he can see the bus and now we\'re all standing with our backs to the counter.', 'Queue+Sausage': 'The smell\'s got as far as us at the back, and it isn\'t fair.', 'Queue+Café': 'Is that table free? I\'ll hold it and you get the cups.', 'Queue+Small talk': 'Yes, it is long, isn\'t it? We said that last time as well.', 'Queue+Queue': 'Which one of these is for stamps?',
    'Queue+Corner': 'If they\'d told us that it went on round the corner I would never have joined it.', 'Queue+Protest': 'Are we storming it one at a time, or how do you want to do it?', 'Queue+Power cut': 'I\'m keeping hold of the coat in front of me until the light comes back, whoever it is.', 'Queue+Camera': 'You\'ve got a very good picture of the backs of our heads.', 'Corner+Argument': 'They\'re still at it round there. Is there another way to the tram?',
    'Corner+Street lamp': 'The one leaning on it with his collar up? He\'s only waiting for his dog to finish.', 'Corner+Burglar': 'I looked round it just when he did, and I don\'t know which of us got the bigger fright.', 'Café+Argument': 'Could you two do that outside? I\'m trying to read.', 'Café+Sausage': 'In there it has a longer name and costs twice as much.',
    'Café+Power cut': 'I can hardly see what I\'m eating, but I must say it\'s very nice in here with the candles.', 'Café+Protest': 'Could you hold my sign while I get the soup?', 'Café+Rat': 'I think I\'ll have mine to take away, something ran over my foot just now.', 'Café+Café': 'There\'s another one next door. It has the same cake, the same chairs and the same draught.', 'Café+Burglar': 'Where did you put your bag? It was under the table just now.',
    'Café+Cold coffee': 'You\'re allowed to take it back and say that it\'s cold.', 'Street lamp+Street lamp': 'That\'s a bit close, there\'s a tree in between them in the drawing.', 'Street lamp+Neighbour': 'He\'s got that shining in on him all night, so it\'s no wonder he\'s short with people.', 'Street lamp+Dandelion': 'You can see all the greenfly on it by this light.',
    'Street lamp+Dark alley': 'With a light in there you can see that those eyes only ever belonged to a cat.', 'Street lamp+Electricity bill': 'I\'ve a feeling we\'re the ones who pay for that one!', 'Street lamp+Lap dog': 'He\'s lifted his leg on it, I\'m afraid.', 'Street lamp+Couple': 'Let\'s go round the other way. We can\'t stand here and watch.', 'Street lamp+Burglar': 'He walks round the light as if it was a puddle.',
    'Cash machine+Argument': 'It\'s no use hitting it, I\'ve tried that.', 'Cash machine+Power cut': 'It went dark with your card still in it.', 'Cash machine+Pensioner': 'Give her time! She\'s found her glasses, it\'s only the card she can\'t find.', 'Cash machine+Small talk': 'It told you to have a nice day and you said thank you, the same to you.',
    'Sausage+Sausage': 'With one in each hand you can\'t get at your money.', 'Sausage+Neighbour': 'That\'s him at the door with a plate already!', 'Sausage+Power cut': 'When the light came back the sausage was gone and we were all of us chewing.', 'Sausage+Police officer': 'Give him a bite, he hasn\'t had his dinner.', 'Sausage+Politician': 'That\'s the fifth one he\'s had to eat for the cameras and he\'s gone a bit grey.',
    'Sausage+Lap dog': 'The dog had it before you\'d even put the plate down.', 'Sausage+Burglar': 'There was a sausage there a minute ago.', 'Sausage+Doctor': 'I always tell her that it depends on the week when she wants to know how many I have.', 'Sausage+Post office': 'Is that yours? They\'ve been smelling it down in the sorting office for days!', 'Sausage+Loophole': 'By law it\'s bread.',
    'Sausage+Stamp': 'If you fry it the blue comes off.', 'Sausage+Saxophone': 'That\'s the wrong one, you\'re blowing into your lunch!', 'Sausage+Argument': 'Mustard on top, surely? I\'ve never heard of putting it underneath.', 'Sausage+Camera': 'You\'ve tried it from every side and it still looks like a sausage.', 'Sausage+Secret': 'Don\'t ask him what\'s in it if you want to finish it!', 'Sausage+Sale': 'You only wanted the one. What are you going to do with a whole box and all these dogs?',
    'Neighbour+Electricity bill': 'I don\'t know how he can tell that yours is higher unless he\'s held it up to the light.', 'Neighbour+Dandelion': 'He says it came over from your side of the yard.', 'Neighbour+Wrong number': 'If you can hear it ringing through the wall it\'s only the flat you\'ve got wrong.', 'Neighbour+Sale': 'He got the same one for half of that!', 'Neighbour+Burglar': 'They\'ve been in at his as well? Then I\'m the only one left on this floor.',
    'Neighbour+Loan': 'That\'s your ladder he\'s got out there on his balcony!', 'Neighbour+Argument': 'Listen, he\'s turned the tap off so that he can hear them better!', 'Neighbour+Secret': 'He told me about that at Easter.', 'Neighbour+Protest': 'He\'s all for it as long as they do it in another street.', 'Neighbour+Monday': 'He must\'ve found a job, he\'s got his best shoes on.',
    'Protest+Bank': 'It\'s shut for lunch, so we\'ll have to come back and shout at two.', 'Protest+Traffic light': 'Wait for the green one, there\'s children at the back!', 'Protest+Tram': 'The driver\'s shouting along with them, he can\'t get past anyway!', 'Protest+Politician': 'The one at the front who\'s waving to us has just asked me what it\'s all about.', 'Protest+Power cut': 'You can hear that they\'re angry, you just can\'t see what about!',
    'Protest+Drizzle': 'The paint\'s run on yours and I can\'t see what it is we want any more.', 'Protest+Protest': 'You lot go round the block, we were here first!', 'Protest+Argument': 'I can hold the stick while the rest of you work out what it\'s going to say on the sign.', 'Protest+Camera': 'Wait, hold it up straight! I want to get what it says.',
    'Phone+Dandelion': 'You held the one up in front of the other and for some reason it looked right.', 'Telephone+Politician': 'Did you give him your number? He\'ll ring every time there\'s an election.', 'Phone+Fountain': 'It\'s gone straight to the bottom and I haven\'t brought a net.', 'Phone+Underground': 'The whole carriage sat bent over them as if they were in church.',
    'Phone+Cinema': 'You sat and stroked that thing all through the film and I had to tell you who did it.', 'Telephone+Journalist': 'You can hear the pencil going at the other end. I\'d spell that name for her.', 'Telephone+Argument': 'He\'s ringing her back to tell her that he\'s hung up!', 'Telephone+Secret': 'Speak up, we can\'t hear you back here!', 'Phone+Traffic light': 'Tap him on the shoulder, it\'s gone green.',
    'Phone+Burglar': 'What does he want with a whole sack of those when none of us knows what to do with one?', 'Telephone+Saxophone': 'You held it up to the music and whoever\'s at the other end hasn\'t said a word since.', 'Motorway+Small talk': 'He\'s told me which exit he\'d have taken as well, and I just nodded.', 'Motorway+Bicycle': 'He rings his bell every time he changes lanes.',
    'Motorway+Dandelion': 'Are you allowed to pick those on the motorway?', 'Bank+Argument': 'Don\'t raise your voice in there! They\'ll only put a fee on that as well.', 'Bank+Power cut': 'The vault\'s open! Don\'t look at me, I haven\'t seen anything.', 'Bank+Small talk': 'He asked how the children were and what they earn.', 'Bank+Secret': 'There\'s a whole cellar full of those behind a door as thick as my arm is long.',
    'Bank+Pigeon': 'It walked straight in past the rest of us.', 'Power cut+Power cut': 'Did that do anything? I can\'t see my own hand.', 'Power cut+Light bulb': 'You changed the bulb and sat there under it for a bit before you thought of the fuse.', 'Power cut+Electricity bill': 'It was the cheapest evening you\'ve had all year and you spent it looking for matches.', 'Power cut+Argument': 'I think that\'s the coats she\'s shouting at in there.',
    'Power cut+Burglar': 'You both stood quite still in the hall and waited for the light to come back on.', 'Power cut+Television': 'Have you still got that pack of cards?', 'Power cut+Couple': 'Are you two holding hands over there, or whose is this?', 'Power cut+Camera': 'That one came out quite black.', 'Power cut+Saxophone': 'I can\'t see who\'s playing. I threw him a coin and it hit somebody.',
    'Power cut+Monday': 'Is it this dark because it\'s early or because it\'s gone again?', 'Power cut+Corner shop': 'We\'ll have to help her eat the ice cream before it melts, there\'s a whole box of it.', 'Argument+Argument': 'That\'s louder, but I still don\'t know what it\'s about.', 'Argument+Small talk': 'I only said that it was warm in here and now the two of them won\'t speak to me.',
    'Argument+Traffic jam': 'We can all hear you out here, you know.', 'Argument+Secret': 'It came out in the middle of a sentence about the dishes.', 'Argument+Dandelion': 'He\'s picked her a flower! Well, he\'s picked her a dandelion.', 'Argument+Lift': 'I\'ll wait for the next one, thank you.', 'Argument+Sale': 'Let go, you\'ll stretch it! There\'s another one just like it on the rail.',
    'Argument+Saxophone': 'I was on her side until it got to the slow bit.', 'Argument+Bus stop': 'If you\'d walked you\'d have been home by now.', 'Argument+Electricity bill': 'Who left the light on in the cellar? I didn\'t know they had a cellar!', 'Argument+Camera': 'They did smile until it clicked, I\'ll give them that!', 'Argument+Burglar': 'Shh, there\'s someone in the flat. Keep shouting so he doesn\'t notice.',
    'Argument+Loophole': 'He said he was sorry and he left out what for!', 'Light bulb+Politician': 'What\'s he promising us those for when we\'ve got them already?', 'Light bulb+Committee': 'That\'s better, now you can see which ones are asleep.', 'Light bulb+Light bulb': 'You switched one of them off again when you saw the dust.', 'Light bulb+Burglar': 'That gave him such a fright that he\'s dropped one of his gloves.',
    'Light bulb+Monday': 'It went with a little pop before you\'d even found your socks.', 'Small talk+Burglar': 'If you can keep him talking I\'ll run down and get Bosse.', 'Small talk+Monday': 'Have you done something with your hair?', 'Small talk+Doctor': 'You met her at a party and told her about your knee.', 'Small talk+Secret': 'She only asked if he\'d had a nice weekend and he went red to the ears.',
    'Small talk+Traffic jam': 'You\'ve wound the window down! His name\'s Geir, he\'s been next to us for ages.', 'Small talk+Power cut': 'Has yours gone too? I thought it was only us on the third floor.', 'Traffic jam+Traffic jam': 'Well, now you can\'t get out either way.', 'Traffic jam+Dandelion': 'You could walk up and pick it, you\'ve got plenty of time.', 'Traffic jam+Parking meter': 'It\'s the only thing in the street that\'s moving.',
    'Traffic jam+Politician': 'He was here just now in the bus lane and said that he\'d be doing something about it.', 'Traffic jam+Parking space': 'There\'s one over there, but you\'ll never get across to it in this.', 'Traffic jam+Getaway car': 'Look on the back seat of that one. Is that the bank\'s sack?', 'Traffic jam+Saxophone': 'I was just going to use the horn when he got up on the roof of his car and played.',
    'Traffic jam+Monday': 'I\'d have been quicker on foot. I can see my office from here.', 'Secret+Secret': 'That\'s another one I\'ll have to forget.', 'Secret+Couple': 'Don\'t tell me, tell her.', 'Secret+Saxophone': 'You can hear in the slow bit that there\'s somebody she isn\'t going to tell us about.', 'Cold coffee+Cold coffee': 'You\'ve talked for so long that you\'ve both let it go cold. Shall I pour it out?',
    'Cold coffee+Potted plant': 'Don\'t give it that! Oh, well, it seems to like it.', 'Cold coffee+Barista': 'Pour it out quick, he\'s looking.', 'Cold coffee+Student': 'He\'s drinking it! I don\'t even think it was his.', 'Bribe+Bribe': 'I\'d only hand him the one to begin with.', 'Bribe+Traffic warden': 'I\'d go home and wait for the letter now that she\'s put it in a bag with a number on.',
    'Bribe+Camera': 'It\'s a good picture of you all, only you\'re every one of you looking at the envelope.', 'Complaint+Monday': 'Your handwriting\'s a good deal neater on that one than it was on the last.', 'Complaint+Politician': 'His secretary\'s the one who has to sit and read them all, poor thing.', 'Complaint+Landlord': 'I\'m afraid it\'s under the short leg of his table, folded up small so that it doesn\'t rock.',
    'Traffic light+Traffic light': 'We could just go, they\'re both red and there\'s nothing coming.', 'Traffic light+Police officer': 'The light says go and he says stop!', 'Traffic light+Bicycle': 'It\'s red for you as well, you know!', 'Traffic light+Pensioner': 'You\'ll have to stop on the island with her and do the rest of it on the next green one.',
    'Traffic light+Getaway car': 'Get the number, quick, before it goes green!', 'Traffic light+Loophole': 'If you\'re already moving, yellow counts as green, I think.', 'Bus stop+Dandelion': 'That wasn\'t there when we got here, was it?', 'Bus stop+Weekend': 'It says that there\'s a bus on certain Sundays.', 'Bus stop+Burglar': 'You\'ll get that television wet if you stand out there with it.',
    'Sale+Sale': 'If it\'s half price and then half price again, can\'t I just take it?', 'Sale+Suit': 'All that money off! It\'s a pity it doesn\'t go round you.', 'Sale+Burglar': 'Well, it did say everything must go!', 'Electricity bill+Electricity bill': 'That one\'s for the electricity and that one\'s for sending you the first one.', 'Electricity bill+Burglar': 'He took the lot and left you that!',
    'Politician+Drizzle': 'There\'s a man holding an umbrella over him and getting soaked.', 'Politician+Idea': 'He\'ll want it on a poster, so you\'d better get it down to a few words before he sees it.', 'Politician+Loophole': 'That\'s never going to be wide enough for him.', 'Camera+Camera': 'You took a picture of the one with the other. It came out better than the ones you took of us.', 'Camera+Police officer': 'The best bit of the film is the one where he tells you to turn that off.',
    'Camera+Pigeon': 'You\'ve got a whole roll of pictures of where it was a moment ago.', 'Camera+Café': 'That ice cream\'s running down your sleeve.', 'Camera+Phone': 'It has a little round glass on the back of it, just like the one on your camera.', 'Camera+Saxophone': 'It\'s such a good picture that you can nearly hear it.', 'CCTV+Burglar': 'He gave it his left side, he\'s been filmed before.',
    'Journalist+Journalist': 'Two of them? What have you done?', 'Journalist+Police officer': 'He said no comment and she\'s got half a page out of it.', 'Tram+Tram': 'Have you noticed that they always ring the bell when they pass each other on that corner?', 'Tram+Car': 'Whose car is that? You can\'t park on the rails!',
    'Tram+Pensioner': 'You can have my seat, I\'m getting off soon anyway.', 'Tram+Traffic light': 'It\'s got a light of its own and the driver\'s the only one who knows what it means.', 'Square+Drizzle': 'You might think we were somewhere else when it\'s shiny like that, if it wasn\'t for the statue.', 'Roundabout+Roundabout': 'It\'s a figure of eight and that\'s the same man coming round again.', 'Roundabout+Taxi': 'We\'ve been past that statue a few times now and I bet it\'s all going on the bill.',
    'Roundabout+Argument': 'Could one of you please just take an exit!', 'Roundabout+Politician': 'There, that one! Oh, he\'s missed it.', 'Headline+Dandelion': 'You\'ve got pollen on the front page.', 'Ticket machine+Tourist': 'You have to press the green one and then the other green one. Here, let me.', 'Car+Couple': 'There\'s room in the back for two more. Where are you off to?', 'Car+Sofa': 'It fits if you leave the driver at home.',
    'Car+Pigeon': 'You\'d only just washed it!', 'Car+Flat battery': 'It coughed once. He wants the rest of us to get out and push.', 'Wrong number+Wrong number': 'Try it with a seven at the end, that wasn\'t it either.', 'Wrong number+Police officer': 'It was the wrong number, but he\'s got a few questions for you since you\'ve rung anyway.',
    'Police officer+Police officer': 'One of them\'s enough, thank you. It was only a bicycle.', 'Police officer+Saxophone': 'I don\'t know if you need a permit for that, but it does make it hard to walk past.', 'Police officer+Loophole': 'I\'d go now, while he\'s still reading it.', 'Flat battery+Flat battery': 'Still black, both of them.', 'Flat battery+Helpline': 'They asked if you\'d tried plugging it in, which you\'ve done every night of your life.', 'Espresso+Espresso': 'I had a double one of those once and cleaned a stairwell where I don\'t even live.',
    'Espresso+Pensioner': 'She painted the kitchen before it got light!', 'Helpline+Helpline': 'They\'ve each put the other one on hold.', 'Helpline+Monday': 'It\'s always like that when they\'ve been away for the weekend. Did you get a number?', 'Helpline+Pensioner': 'Now she wants to know how his mother is. We could be here for a while.', 'Post office+Post office': 'I\'ve been to that one, and now they say it\'s back at the one I came from.',
    'Rush hour+Rush hour': 'The morning one was still going when the afternoon one came.', 'Idea+Boss': 'By lunchtime he\'d thought of it himself.', 'Roadworks+Roadworks': 'You could get a whole tram down there.', 'Roadworks+Dandelion': 'It\'s gone, they had it up with the first spade.', 'Roadworks+Monday': 'They haven\'t turned up, so I could\'ve slept until eight.',
    'Dark alley+Dark alley': 'There\'s another one leading off it, even darker than that one.', 'Dark alley+Couple': 'Oh, I\'m so sorry, we didn\'t see you there.', 'Election+Election': 'I\'ve still got the posters up from the last one.', 'Election+Pigeon': 'The pigeon got four votes.', 'Commuter+Weekend': 'I saw him in his hall with his coat on, and I didn\'t like to tell him what day it was.',
    'Commuter+Saxophone': 'He\'ll miss his tram if he stays to hear the end of it, and he\'s always on that tram.', 'Concert+Taxi': 'There\'s only the one, and the drums are in it.', 'Concert+Awkward silence': 'Are we supposed to clap now?', 'Saxophone+Drizzle': 'You couldn\'t have ordered better weather for it.', 'Saxophone+Pigeon': 'It nods along, only a little bit behind.',
    'Saxophone+Burglar': 'It honked on the very first step, and that\'s how they got him.', 'Burglar+Burglar': 'Bolt the door, there\'s another one of them!', 'Burglar+Sofa': 'That won\'t go out the way he came in.', 'Burglar+Lap dog': 'Good dog! It\'s got him by the trousers.', 'Burglar+Flat-pack shelf': 'If he takes the box he\'ll find there\'s a screw missing, the same as the rest of us did.',
    'Burglar+Pensioner': 'I heard she got him with her stick.', 'Burglar+Suitcase': 'Excuse me, but that\'s my case, it\'s got my initials on it.', 'Burglar+Prison': 'I hope that lock\'s a better one than the one on my door.', 'Burglar+Monday': 'He must\'ve come while you were at work.', 'Burglar+Loophole': 'So it isn\'t a break-in if the door was open?',
    'Burglar alarm+Queue': 'I lost my place when we all jumped.', 'Monday+Monday': 'I think you should ring the police about that.', 'Monday+Park': 'There\'s a man on the bench with a briefcase. I don\'t think he\'s told them at home yet.', 'Monday+Miracle': 'The tram came, the lift worked and there was still coffee left when I got up there.', 'Loophole+Loophole': 'You could nearly walk upright through that.',
    'Loophole+Parking space': 'You\'re allowed to park there if you\'re a lorry and it\'s February!', 'Loophole+Prison': 'He was out again before they\'d even found him a pillow!', 'Pigeon+Pigeon': 'One of them found a chip and now you can\'t see the square any more for pigeons.', 'Pigeon+Rat': 'There\'s enough there for both of them.', 'Pigeon+Lift': 'I can\'t think why it didn\'t fly, it\'s only going up to the ninth.',
    'Pigeon+Tourist': 'He\'s got one on his head and he wants me to take the picture before it moves.', 'Pigeon+Sandwich': 'That was your sandwich! I\'d hold on to the bag.', 'Rat+Rat': 'There was a pair of them a moment ago and I can\'t count them any more.', 'Rat+Lift': 'It\'s on my shoe! Press the button, press any of them!', 'Rat+Landlord': 'He\'s put pets welcome in the advert.', 'Nightclub+Pensioner': 'She got in! They wouldn\'t have me, and I\'ve got nearly the same shoes.',
    'Tower block+Saxophone': 'Most of the ninety families have shut the window again.', 'Boss+Boss': 'Which of you do I ask about my holiday?', 'Printer+Boss': 'He\'s stuck his own name on every door on the floor! Which one of them\'s the toilet?', 'Escalator+Escalator': 'I\'m sure that was Erik on the one going down.', 'Door+Allen key': 'That\'s the wrong sort of hole, that key\'s for furniture!',
    'Allen key+Allen key': 'You\'ll need a drawer for those soon. Mine\'s full and I\'ve never bought a single one of them.', 'Door+Door': 'You opened it and there was another door.', 'Consultant+Consultant': 'They\'ve already asked for a bigger room.', 'Doctor+Plumber': 'When they both look at a pipe like that and say hm it\'s going to cost you!', 'Plumber+Plumber': 'That\'s two of them to pay, and it\'s still dripping.', 'Forgotten statue+Police officer': 'None of us knows the name, so he\'s just written statue.',
    'Forgotten statue+Traffic warden': 'You could do him first, he\'s been there a lot longer than I have.', 'Blind date+Blind date': 'Are you Marit? Then who\'s that over there with the rose?', 'Sofa+Remote control': 'It\'s gone down between the cushions again.', 'Television+Television': 'It might be snowing a bit harder on the left one, but I can\'t see much on either of them.', 'Drill+Drill': 'You can shake hands through that now. Which of you is going to fill it in?',
    'Drill+Hangover': 'That was only the first hole, and he\'s had his breakfast and everything.', 'Hangover+Parade': 'It\'s turned into your street, I\'m afraid.', 'Weekend+Weekend': 'By the third day off in a row you\'ll be cleaning the oven, you wait and see.', 'Weekend+Sofa': 'I only sat down for a minute as well, and now I\'ve got to iron a shirt for the morning.', 'Weekend+Blues': 'You can\'t sing the blues after a weekend like that. What rhymes with barbecue?', 'Graffiti+Graffiti': 'You can\'t read either of them now.',
    'Modern art+Moving box': 'I\'d ask before I threw anything out, because one of those is only what the other came in.', 'Gallery+Pensioner': 'I think you should show her the card before she says any more, it\'s her own grandchild\'s.', 'Clue+Landlord': 'He took one look at it and one at his keys and said that he had to be going.', 'Clue+Street': 'There\'s only the one and it\'s pointing across the street.',
    'Clue+Doctor': 'It\'s a child\'s foot, she said. Then she looked again and went and washed her hands twice.', 'CCTV+Laundrette': 'At ten past three the soap goes out of the door. I\'ve made him play it back a few times.', 'Landlord+Rent': 'He counted the money and took a long look at the wallpaper.', 'Barbecue+Stairwell': 'I could hear the windows being shut one after the other all the way up the stairwell.', 'Barbecue+Laundry': 'The shirts are dry, but they smell of lunch.',
    'Stairwell+Sofa': 'Those of us who live above the third floor have to climb over it with the shopping.', 'Student+Student': 'I\'ve lent them some butter, because all they had between them was an onion.', 'Student+Restaurant': 'I suppose you can just read it and give it back, but I wouldn\'t have dared to.', 'Couple+Couple': 'Shall we sit together, the four of us? There\'s a table at the back.',
    'Pensioner+Pensioner': 'They\'re comparing operations. I think the lady with the stick is winning.', 'Accident+Politician': 'He can\'t be hurt, he\'s shaking hands with all of them.', 'Accident+Neighbour': 'That\'s his fence, and he\'d only just finished painting it.', 'Accident+Insurance': 'Don\'t go telling them it was your fault before you\'ve read what it says on the back.', 'Kebab+Kebab': 'The first one seemed like a good idea too.',
    'Parking space+Bicycle': 'There\'s one bicycle in it, right in the middle.', 'Sick day+Colleague': 'You met him on the beach and you\'ve both agreed that it was a couple of other people.', 'Awkward silence+Awkward silence': 'I don\'t know what to say either.', 'Old magazine+Old magazine': 'The crossword is half done in both of them and it\'s the same person who\'s done it.', 'Photo+Photo': 'It\'s the same three people forty years later, and the one at the end hasn\'t changed at all.',
    'Insurance+Miracle': 'I\'ve had that letter too. It only says that they don\'t pay out for acts of God.', 'Free parking+Car': 'Now that he\'s got it in there he\'s going everywhere by bus so he doesn\'t have to move it.', 'Free parking+Free parking': 'A pair of them? I\'ll have to fetch my brother, or he\'ll never believe me.', 'Manual+Pigeon': 'There goes chapter two, for the nest.', 'Manual+Phone': 'They\'ve swiped at it for three generations because that\'s what the manual says you do with it.',
    'Manual+Scandal': 'There was a page about that once, but it\'s been cut out very neatly along a ruler.', 'Manual+Small talk': 'It\'s got the weather in it as well! Mild for the time of year, it says.', 'Manual+Politician': 'So that\'s where he\'s got all those long words from.', 'Manual+Dandelion': 'You\'ve pressed it flat in the chapter about lawns.', 'Manual+Traffic jam': 'All it says is to allow extra time.',
    'Manual+Tower block': 'Turn the page, there\'s more of it. And more on the next one.', 'Manual+Sausage': 'It says to remove the film before use, and I\'ve always eaten it.', 'Manual+Saxophone': 'That\'s a help, it tells you which end to blow in.', 'Manual+Drizzle': 'The pages have gone all wavy and you can\'t read the bit about what to do when it rains.', 'Manual+Monday': 'I always lose my place over the weekend.', 'Manual+Lift': 'You\'re not supposed to lean on the door, it says, and we all do.',
    'Manual+Light bulb': 'So that\'s what the glass pear was! It\'s got lines coming out of it all the way round in the drawing that we took for dirt.', 'Manual+Socket': 'It says that there should be a third hole. Have you got a third hole?', 'Manual+Engine': 'It coughed all over the page and the only word you can still read on it is careful.', 'Manual+Couple': 'They\'ve got as far as the drawing with the two arrows and one of them\'s gone out for a walk.',
    'Manual+Tourist': 'It isn\'t a map, but he\'s found the toilet on it all the same, so I let him keep it.', 'Manual+Rat': 'It\'s eaten as far as the index.', 'Manual+Power cut': 'If you hold it closer to the match you can nearly read it, but mind your sleeve.', 'Manual+Fountain': 'It says waterproof on the back. I don\'t think they meant the book.', 'Manual+Idea': 'The page they\'ve left for that at the back is still empty.',
    'Magnet+Magnet': 'They kept pushing each other away until you turned one of them round. You won\'t ever get them apart again.', 'Magnet+Money': 'It won\'t pick up a single one. I\'d have a closer look at those coins.', 'Magnet+Allen key': 'It jumped right out of your hand. That\'s the most use I\'ve ever seen anybody get out of one.', 'Magnet+Bicycle': 'You\'ll have to carry them home together, it\'s got hold of the frame and I can\'t shift it.', 'Copper+Copper': 'That\'s worth twice as much. Don\'t leave it lying outside the door while you\'re in there.',
    'Copper+Police officer': 'He wants to know where you got it from. He\'s got some of it round his own wrist, for the arthritis.', 'Copper+Traffic warden': 'She\'s given it a ticket just for lying there!', 'Copper+Pigeon': 'It\'s been trying to get off the ground with that, but it\'s too heavy.', 'Copper+Drizzle': 'It\'ll be green by the end of the week.', 'Wire+Pigeon': 'There\'s a long row of them up there already and they\'re all facing the same way.',
    'Wire+Dandelion': 'The drum went right over it and it\'s got itself rolled up in there with the wire.', 'Socket+Socket': 'It\'s like being stared at by a couple of pigs, isn\'t it?', 'Socket+Neighbour': 'His is right behind yours. You can hear him putting the plug in.', 'Socket+Rat': 'It put its nose in one of the holes and went off to look for another way.', 'Socket+Pigeon': 'It stood in front of it for a long time and nodded.', 'Telephone+Pigeon': 'You\'ll be needing fewer pigeons.',
    'Telephone+Bus stop': 'There\'s one at the bus stop. When it rang we all looked down the road.', 'Telephone+Stairwell': 'There\'s one on the landing now. If it rings, whoever\'s nearest gets it.', 'Telephone+Phone': 'That one\'s got a cord on it, and the old one hasn\'t got a thing. I still couldn\'t tell you what it\'s for.', 'Telephone+Basement': 'Somebody down there picked it up and listened and then put it back again very quietly.',
    'Telephone+Lift': 'There\'s one ringing in the lift. You\'ll have to shout down to them, they\'re between floors.', 'Engine+Coffee': 'It went better for about a minute.', 'Engine+Sofa': 'I thought it was you who was steering!', 'Engine+Fountain': 'You can feel it all the way over here! They\'ll have to close the square.', 'Engine+Pigeon': 'It went straight up, and I can only just see it now.', 'Engine+Saxophone': 'You can\'t hear a note with that thing running. She says it\'s an F, only it isn\'t a good one.',
    'Engine+Monday': 'You might have to give it a kick, it\'s been standing in the cold all weekend.', 'Engine+Engine': 'What did you say? You\'ll have to turn one of them off!', 'Engine+Laundry': 'I think you\'ll find it in the next street, nice and dry.', 'Engine+Meeting': 'I\'ve never seen a meeting move before. It got all the way out into the corridor.', 'Engine+Door': 'How are you supposed to get out of that? It goes round and round!', 'Petrol+Petrol': 'Let\'s all just stand still and put that pipe out.',
    'Petrol+Coffee': 'They were in the same sort of cup, so have a sniff at it first.', 'Petrol+Neighbour': 'I wouldn\'t lend him any of that. That\'s his own hose he\'s got with him.', 'Basement+Basement': 'There\'s a door down here, with another lot of stairs behind it!', 'Basement+Dandelion': 'It\'s gone quite white from being down there all this time.',
    'Basement+Crowd': 'Move down, please, there\'s more of us on the steps!', 'Basement+Potted plant': 'It lost all its leaves down there.', 'Minutes+Minutes': 'All this one says is that the last one was read out and approved!', 'Minutes+Rat': 'It\'s eaten item five!', 'Minutes+Meeting': 'It took them two hours to read them out and approve them.', 'Minutes+Coffee': 'There was a ring on that page already.',
    'Moped+Neighbour': 'Don\'t start it up now, he works nights.', 'Moped+Traffic warden': 'It was gone before she\'d found her pen.', 'Lawnmower+Dandelion': 'That\'s only the top off it. You have to get the root up or you\'ll be doing it again next week.', 'Lawnmower+Sofa': 'It has a parting down the middle.', 'Timetable+Tram': 'It came exactly when it says there that it comes.',
    'Timetable+Drizzle': 'I can\'t tell you if that\'s a one or a seven, the ink\'s run.', 'Kebab pizza+Restaurant': 'The cook came out, had a look, took his hat off and asked if he could have a slice.', 'Kebab pizza+Tourist': 'I told him that it comes from here and he\'s still looking for it on the map.', 'Start-up+Banker': 'He wants to see a business plan, so I hope you can draw.',
    'Duet+Neighbour': 'That\'s the one from the fourth floor, isn\'t it? She\'s very good.', 'Duet+Telephone': 'There\'s a breath at the other end and then it goes on.', 'Doorbell+Pensioner': 'She\'s got the coffee on before it\'s finished ringing.', 'Doorbell+Doorbell': 'Quick, down the stairs before they open!', 'Electrician+Pigeon': 'I\'d like to know what they\'re both looking at. Only one of them\'s getting paid for it.',
    'Answering machine+Pensioner': 'She\'s been talking to it about her hip all this time and it hasn\'t interrupted her once.', 'Answering machine+Politician': 'That\'s the whole tape full.', 'Switchboard+Small talk': 'You put the one who\'d said it was mild through to the one who\'d said it was damp.'
  },
  DEEDS: [
    ['Big city', 'That\'s your first sale here and they didn\'t even say hello!', S => S.sales >= 1],
    ['Good morning', 'All that with the offices not open yet: Monday, drizzle, a delay, the rush hour and cold coffee.', S => has(S, 'Monday', 'Drizzle', 'Delay', 'Rush hour', 'Cold coffee')],
    ['Productivity', 'After both meetings, the paper jam and the minutes there wasn\'t any time left to make anything.', S => has(S, 'Meeting', 'Another meeting', 'Paper jam', 'Minutes')],
    ['Balanced diet', 'You don\'t own a plate, so it\'s been a hot dog, a kebab, a takeaway, a sandwich and a kebab pizza.', S => has(S, 'Hot dog', 'Kebab', 'Takeaway', 'Sandwich', 'Kebab pizza')],
    ['Season ticket', 'You\'ve got a tram, a bus, a taxi, a bicycle and the underground and still can\'t get away!', S => has(S, 'Tram', 'Bus', 'Taxi', 'Bicycle', 'Underground')],
    ['Early night', 'A nightclub, a beer, a kebab and a taxi home. No wonder there was a hangover after that.', S => has(S, 'Nightclub', 'Beer', 'Kebab', 'Taxi', 'Hangover')],
    ['A love story', 'First it was a blind date, then a couple, a sofa and a shelf. Then they needed a moving box.', S => has(S, 'Blind date', 'Couple', 'Sofa', 'Flat-pack shelf', 'Moving box')],
    ['Back to normal', 'The paper wrote about him, so he resigned, and then he was elected again the same week.', S => has(S, 'Scandal', 'Headline', 'Election', 'Apology')],
    ['Follow the money', 'Part of the money went on a bribe and the rest in the wash. It\'s in an account with no name.', S => has(S, 'Bank robbery', 'Bribe', 'Laundered money', 'Numbered account')],
    ['Gerd', 'That pigeon was Knut\'s already.', S => S.folk.knut.bag.includes('Pigeon')],
    ['Age limit', 'An eleven-year-old had a beer off you and sold it on before supper!', S => S.folk.milo.bag.includes('Beer')],
    ['Under new management', 'Milo\'s bought a bank and opens it when he\'s home from school.', S => S.folk.milo.bag.includes('Bank')],
    ['Exclusive', 'So you sold Ingrid a scandal, and now it\'s in the paper with your name in it.', S => S.folk.ingrid.bag.includes('Scandal')],
    ['The third floor answers', 'Mrs Lie has bought a drill from you. She uses it early, before the man above her is awake.', S => S.folk.fru_lie.bag.includes('Drill')],
    ['Reinforcements', 'Berit has got herself another traffic warden to share the square with.', S => S.folk.berit.bag.includes('Traffic warden')],
    ['The back seat', 'Osman bought a taxi driver from you. He sat in the back himself and was driven home.', S => S.folk.osman.bag.includes('Taxi driver')],
    ['Second opinion', 'The consultant you sold to Stian has the desk next to his now.', S => S.folk.stian.bag.includes('Consultant')],
    ['Is there a doctor here', 'You sold Frida a doctor without knowing that she\'s a doctor herself, of another kind.', S => S.folk.frida.bag.includes('Doctor')],
    ['The man they sent for', 'Bosse would like that sign that says out of order for all the other floors as well!', S => S.folk.bosse.bag.includes('Out of order')],
    ['A letter for the fourth floor', 'The complaint that Nadia bought from you turned out to be about Nadia.', S => S.folk.nadia.bag.includes('Complaint')],
    ['Fresh air', 'Tariq bought a lawnmower for his dandelion.', S => S.folk.tariq.bag.includes('Lawnmower')],
    ['For the collection', 'Ragnhild gives marks to the excuses she buys here.', S => S.folk.ragnhild.bag.filter(x => BY[x] && BY[x].tags.includes('excuse')).length >= 3],
    ['Somewhere to stand', 'Thorvald has put his new bus stop right beside the tram stop.', S => S.folk.thorvald.bag.includes('Bus stop')],
    ['Early period', 'Vilde bought back one of her own works and hung it with its face to the wall.', S => S.folk.vilde.bag.includes('Modern art')],
    ['From start to finish', 'You\'ve sold the same person a car and then the fine to go with it!', S => Object.values(S.folk).some(f => f.bag.includes('Car') && f.bag.includes('Fine'))],
    ['Next, please', 'One of the people standing in the queue has bought it from you.', S => S.sold.Queue],
    ['Home delivery', 'The burglar you sold already had the address.', S => S.sold.Burglar],
    ['No returns', 'One of your customers has bought a Monday.', S => S.sold.Monday],
    ['Reorganisation', 'It\'ll be a while before anyone at the office goes in to look for the boss you sold.', S => S.sold.Boss],
    ['Peace and quiet', 'The neighbour you sold has been replaced.', S => S.sold.Neighbour],
    ['Service charge', 'You took money for a refund!', S => S.sold.Refund],
    ['As described', 'The manual was sold to a customer who came back to ask which page to begin on.', S => S.sold.Manual],
    ['On the house', 'They paid you for a free lunch.', S => S.sold['Free lunch']],
    ['Both ends of the job', 'You sold the pothole and then the roadworks to mend it.', S => S.sold.Pothole && S.sold.Roadworks],
    ['Between you and me', 'You\'ve sold that secret three times now, and each time as a secret.', S => S.sold.Secret >= 3],
    ['The number nine', 'That umbrella keeps coming back on the bus.', S => S.sold['Lost umbrella'] >= 3],
    ['Poor grandmother', 'There\'s a grandmother in that excuse you keep selling who\'s been buried every time.', S => S.sold.Excuse >= 3],
    ['Bad wiring', 'After all those burnt flats the firemen nod to you in the street.', S => S.news.hot >= 3],
    ['Last orders', 'A number of bad evenings in this city began with a bottle from your counter.', S => S.news.booze >= 5],
    ['No warranty', 'The warranty came off first.', S => Object.keys(S.was).length >= 1],
    ['Team building', 'You put the boss in the machine and he came out just the same, only louder!', S => S.was.Boss],
    ['Of little faith', 'You tried to take a miracle apart to see how it was done. There weren\'t any screws in it.', S => S.was.Miracle],
    ['Loose parts', 'After all you\'ve had through that machine, the shelf rattles every time the door shuts.', S => Object.keys(S.was).length >= 40],
    ['Green all the way', 'Seven in a row is further than any driver in this city has got without a red light.', S => S.streak >= 7],
    ['Two hundred down the drain', 'You could apply for a grant with that many failed mixes.', S => S.misses >= 200],
    ['Try across the street', 'Those who left to ask at the other shop found it closed.', S => S.lost >= 15],
    ['Turn left at the shop', 'People give directions by your shop now.', S => S.sales >= 100],
    ['Good customer', 'The man at the bank has found you a better chair.', S => S.coins >= 2000],
    ['Two Mondays', 'You had a Monday on the shelf on a Monday.', S => S.got.Monday && new Date().getDay() === 1],
    ['Open till five', 'You had the shop open in the middle of the night. The others were all in the queue for kebab.', S => S.got.Kebab && new Date().getHours() > 1 && new Date().getHours() < 5],
    ['Same hood', 'He asked you a riddle in the middle of the city and not one person turned to look at the hood.', S => S.folk.stranger.bag.some(x => BY[x] && BY[x].fam.startsWith('c_'))],
    ['Papers', 'The paper that the inspector was asking for was here and there was nothing wrong with it!', S => S.folk.inspector.bag.length >= 1],
    ['Some tools included', 'You got the manhole open with the little bent key that came free with a shelf.', S => S.low.open],
    ['Excuse me, is this yours', 'They\'d given up looking for it by the time you came and handed it back.', S => Object.keys(S.back).length >= 1],
    ['Without a form', 'All of them got their things back without having to fill in or sign anything at all.', S => Object.keys(S.back).length >= 14],
    ['Last stop', 'You stayed on to the end of that story when most people would have got off.', S => ['berit', 'osman', 'frida', 'stian', 'fru_lie', 'knut', 'tariq', 'milo', 'ingrid', 'bosse', 'nadia', 'ragnhild', 'thorvald', 'vilde'].some(p => S.folk[p].step >= 3)],
    ['On first names', 'Now that you\'ve heard every one of them to the end, they hold the door for you!', S => ['berit', 'osman', 'frida', 'stian', 'fru_lie', 'knut', 'tariq', 'milo', 'ingrid', 'bosse', 'nadia', 'ragnhild', 'thorvald', 'vilde'].every(p => S.folk[p].step >= 3)],
    ['Let there be', 'It got dark as usual and you could still see without a candle!', S => S.got.Electricity],
    ['Hello', 'Two people have talked to each other without being in the same room!', S => S.got.Telephone],
    ['After you', 'At the back they didn\'t believe it when the traffic moved.', S => S.got.Engine],
    ['Eleven houses', 'They\'ve all got the same one, so it\'s fair.', S => S.works && Object.keys(S.works.q).length >= 1],
    ['The whole city', 'People have given up looking at the wire that goes to every door in the city.', S => S.works && Object.keys(S.works.q).length >= 6],
    ['Between six and seven', 'You had to choose who\'d sit in the dark. I wouldn\'t have wanted to do it.', S => S.works && S.works.dark],
    ['Through', 'You put the call through.', S => S.works && Object.keys(S.works.done).length >= 1],
    ['Ten good calls', 'After all those calls you know things about people here that you\'d better keep to yourself.', S => S.works && Object.keys(S.works.done).length >= 10],
    ['Nobody there', 'You put a caller through to the lamp that has no name under it.', S => S.works && S.works.none],
    ['Any other business', 'You\'ve read the minutes as far as they go.', S => S.works && S.works.min >= 4],
    ['Black coin', 'They took what you left on the doorstep over there and put a black coin in its place.', S => (S.sib.city || 0) >= 1],
    ['The same size', 'Your own hand fits in the print on that doorstep.', S => (S.sib.city || 0) >= 3],
    ['Right outside', 'You haven\'t got a car to put in the only free parking in the city.', S => S.got['Free parking']],
    ['You could have kept it', 'Sold! There was a van in the space before you\'d got back to the counter.', S => S.sold['Free parking']]
  ],
  MADE: {
    'Power cut': 'night flicker', 'Light bulb': 'glow', 'Tram': 'sparks', 'Traffic light': 'flicker', 'Roadworks': 'quake', 'Dark alley': 'night', 'Drill': 'quake', 'Accident': 'quake', 'Drizzle': 'rain', 'Neon sign': 'glow flicker', 'Photo': 'flash', 'Celebrity': 'flash', 'Parade': 'confetti', 'Barbecue': 'sparks', 'Underground': 'wind quake',
    'Nightclub': 'night confetti', 'Getaway car': 'wind', 'Rubbish truck': 'quake', 'Burglar alarm': 'flash', 'Burst pipe': 'rain', 'Washing machine': 'quake', 'Hangover': 'fog', 'Weekend': 'glow', 'Miracle': 'glow confetti', 'Free parking': 'fireworks confetti'
  }
},
{
KEY: 'Allen key',
UNLOCK: [
  ['Allen key', 'So that\'s what it\'s for! The key and the hole in the lid have the same number of sides.'],
  ['', 'You turn the key as far as it goes, and then you can feel the lid being pushed from the other side.', { low: 60 }],
  ['', 'The air\'s warm and smells of wet umbrellas, small change and the insides of pockets. A long way off you can hear humming, the sort people do in lifts.'],
  ['', 'There are twelve steps down, and you don\'t have to feel for a single one of them in the dark.', { hold: 1500 }]
],
HATCH: [
  [S => S.low.open, ['The queue down there ends at the bottom step.', 'You leave the lid ajar so as not to be rude.']],
  [S => S.got['Allen key'], ['The hole in the lid has six sides. You own a thing with six sides that you\'ve never known what to use for.', 'While you\'re looking from the lid to the shelf there\'s a cough from underneath.']],
  [S => S.sales > 40, ['You knock, and a voice says it\'s occupied.', 'A voice down there is reading out numbers, very slowly. You haven\'t been given one.', 'It\'s quiet for as long as you stand on the lid. When you step off, it rattles.']],
  [() => 1, ['At home this was a wooden hatch. Here it\'s cast iron, and the city has screwed it down.', 'It won\'t move. In the middle of the lid there\'s a small hole, the same shape as the head of a bolt.', 'A tram stands up the street, and when its doors bang you can feel it in the lid.']]
],
DOWN: {
  first: 'Everything the city has lost is down here, and it talks. Tap what you think this one was with and send it down on the rope. If you\'re right, it\'ll take hold and come up.',
  beam: 'Last seen with whom?',
  quiet: 'Nothing you own is known down here. Come back when you\'ve got more on the shelf.',
  none: ['It comes up again just as it was. There\'s a number tied to it now.', 'It\'s been turned over and sent back up. There\'s a thumbprint on the bottom.', 'There was a small tug on the rope. That was only the underground, where people were changing seats.', 'It comes back up, and far down you can hear a voice say next.', 'You can hear it being passed from hand to hand. Then it\'s passed all the way back again.', 'It\'s been put back on the rope, folded.', 'That\'s a nice one, says a voice down there, but it isn\'t mine.', 'All you get is a throat being cleared, down below.', 'It comes up with a scarf round it.', 'It hangs there until you remember that there was a form for this.', 'It was held up to the lamp down there for a while, and then there was a tug on the rope.', 'It goes quiet down there.'],
  again: ['That one\'s been seen to already, and the answer was quite clear.', "It's been down there once already and it still smells of other people's coats."],
  up: ['It\'s got hold of the rope.', 'A voice down there says: mine.']
},
LOST: {
  'The plot': ['It was dark. She asked who the man in the coat was, and while he was telling her he lost me too.', ['Film', 'Cinema', 'Television']],
  "Somebody's patience": ['You\'re number forty-one, said the voice in his ear, with nice music behind it. I left him when he got to thirty-eight.', ['Helpline', 'Lift music', 'Waiting room', 'Queue', 'Phone', 'Telephone']],
  'The thirteenth floor': ['Why don\'t I have a button? We can hear them going past when they\'ve pressed twelve or fourteen.', ['Lift', 'Tower block', 'Skyscraper', 'Hotel']],
  'The right exit': ['He was counting the ways out as he went round when his wife said something, and I\'m the one he missed.', ['Roundabout', 'Motorway', 'Car', 'Traffic jam']],
  'The third thing': ['He went in for three things and came out with two of them and a tent.', ['Supermarket', 'Corner shop']],
  'A whole afternoon': ['The sun was out. Nine people went in to agree on something and pulled down the blinds.', ['Meeting', 'Another meeting', 'Committee']],
  'The deposit': ['What\'s one small hole in a wall? They wouldn\'t give me back to him when he moved out.', ['Drill', 'Landlord', 'Flat', 'Rent', 'Moving box']],
  'The last digit': ['She wrote her number on his hand, all eight of us, and they danced for so long that I came off.', ['Wrong number', 'Dance', 'Nightclub', 'Phone', 'Telephone']],
  'The empty seat': ['Why didn\'t either of them take me? You have it, no, you, they said, and stood there until it was time to get off.', ['Bus', 'Rush hour', 'Commuter', 'Underground', 'Tram']],
  'One percent': ['There used to be a hundred of us in there. I ran out when he\'d got as far as saying there was one thing he\'d never told her.', ['Phone', 'Flat battery', 'Telephone', 'Secret']],
  'The stream': ['Do they know I\'m under here? I was running through first when they put a hard black lid on me to walk on.', ['Asphalt', 'Street', 'Square']],
  'A clean conscience': ['He needed both hands for the envelope, a thick brown one. That\'s when he put me down.', ['Bribe', 'Laundered money', 'Numbered account']],
  'The good intentions': ['He cycled to work every single morning from the first of January until the ninth, when it rained a little.', ['Bicycle', 'Drizzle', 'Car']],
  "That man's name": ['They\'ve worked side by side for years and talked about the weather. It\'s too late for him to ask now.', ['Small talk', 'Colleague', 'Office', 'Coffee machine']],

  'A sense of humour': ['She had me until her first day in uniform, when a man said he\'d only parked there for a minute and she wrote it down.', ['Fine', 'Parking space', 'Parking meter', 'Traffic warden', 'Car'], 'berit',
    'Ha! Was that me? I\'ll have to report that.',
    'Who gets our oldest fine? A man in a hood breathed into the black shop\'s cold chimney all night and gave his name as Nobody.', 'Has my sense of humour been handed in? It was parked quite legally when it was taken.'],
  'The short cut': ['He always said it was four minutes faster and turned in where it was darkest, until one day they\'d put up a sign.', ['Dark alley', 'Taxi', 'Taxi driver'], 'osman',
    'Four minutes a night for ten years comes to ten days that I could\'ve spent in bed.',
    'The log book from the horse days has a man in a hood, from the black shop to the harbour, asking how long five minutes is.', 'You haven\'t seen a short cut, have you? I turned in one night with a fare in the back and it wasn\'t there.'],
  'The meaning of life': ['She had the whole of me down on a napkin when a customer put his cup on it, a large one with milk.', ['Coffee', 'Café', 'Cold coffee', 'Espresso', 'Barista', 'Coffee machine', 'Idea'], 'frida',
    'Is that my handwriting? I was so close, and then he wanted it with oat milk.',
    'There never was a name on the black shop\'s sign. They looked at the wood after I\'d written four hundred pages about which one.', 'Have you been handed a napkin? They cleared the table and it\'s got the meaning of life on it, in my handwriting.'],
  "An honest day's work": ['He still brings me up at dinners. He tried me once, one summer, in a hole in the road with a helmet on.', ['Roadworks', 'Pothole', 'Drill'], 'stian',
    'Oh, that\'s heavier than I remember. Is there anybody who could hold it for me?',
    'If we look at the black shop\'s books, it\'s one day, eleven customers, eleven refunds for black marks and no complaints since.', "You wouldn't have an honest day's work in the back? My father keeps asking about the one I had."],
  'The second shoe': ['We\'re a pair. The man who lives above her has only dropped one of us so far and she\'s lying there waiting.', ['Neighbour', 'Tower block', 'Flat'], 'fru_lie',
    'There, that was number two. Thank you. Now I can turn over.',
    'I\'ve never once heard the tap over in the black shop. Every night they unwrap a cake of soap, sniff at it and wrap it up again.', 'You haven\'t got a shoe here, have you? The man upstairs has dropped one and I\'m waiting for the other.'],
  'The urgent message': ['I was tied to a leg and we flew all night, until a man in the park opened a bag of bread.', ['Pigeon', 'Park', 'Bench', 'Crumbs'], 'knut',
    'Send help before Thursday, it says. And you didn\'t think to mention it, did you, old girl?',
    'The pigeons like the black shop\'s chimney. It\'s warm without any smoke. One fell in once and came out wiped, only blacker.', 'Has a message turned up? It was an urgent one that a pigeon had on its leg in my father\'s time.'],
  'The punchline': ['He was standing there with the sausages and he\'d got as far as the horse asking for the bill when they wanted onions.', ['Hot dog', 'Kebab', 'Food truck', 'Sausage', 'Barbecue'], 'tariq',
    'And the waiter says your wife\'s paid! It isn\'t even good. I\'ve stood here for years with my mouth open for that.',
    'It says ONE. NO WHITE SAUCE on the black glass. I leave it on the step and it\'s back in the morning, whole, with a black coin.', 'Have you seen the end of a joke? The horse asks for the bill, and then what?'],
  'The school bag': ['How do you forget a bag? He stands in line for people for money and put me down while he sold a man his place.', ['Queue', 'Ticket machine', 'Post office'], 'milo',
    'What am I offered for a banana? It\'s been in here since I was eight.',
    'The writing on the black window\'s exactly as high as I can reach, so he\'s eleven. Gran says it was just as high when she was.', 'I\'ve lost my school bag. There\'s no hurry, except Mum\'s asking what was in it.'],
  'The true story': ['She had me all ready for the front page when a famous man was seen without his hat.', ['Celebrity', 'Headline', 'Journalist'], 'ingrid',
    'They printed the hat instead. It\'s all here, the names, the dates and the money.',
    'The papers called them a gang, eleven people who left the black shop with one black hand each and said they\'d only shaken hands.', 'Has a true story come in? It was ready for the front page and I\'m the only one who\'s noticed that it\'s gone.'],
  'The boiler room key': ['He stood at the locked door in the basement and tried all of us. Then he hung up a note and went home.', ['Door', 'Out of order', 'Stairwell', 'Basement', 'Allen key'], 'bosse',
    'Don\'t tell the tenants, will you? I\'ve been saying since October that cold water\'s good for the skin.',
    "The old sweep's book says the empty shop had a clean chimney and small black footprints, from the fireplace to the counter.", 'It\'s about the key to the boiler room. I haven\'t lost it. I was only wondering if you\'d found it.'],
  'The blue note': ['It was late and she\'d closed her eyes and played her way up to me. That\'s when they found the broom on the floor below.', ['Saxophone', 'Jazz', 'Blues', 'Neighbour'], 'nadia',
    'There you are. I\'ve been playing round you for years and they call it my style.',
    'Who is it that hums along in the black shop when I play? It\'s low and a bit cross, as if the other three are late for rehearsal.', 'Have you come across a blue note? I had it on Sunday and I\'ve looked under the bed.'],
  'The whole truth': ['He was going to tell me before the election. Afterwards he told a shorter one instead.', ['Politician', 'Election', 'Lie'], 'ragnhild',
    'May I hold it for a moment? In all those years on the bench I never once saw it whole.',
    'Back in 5 minutes, it says, and the ink\'s been blown onto the paper, letter by letter. A man who takes such trouble means it.', 'I was always promised the whole truth and I\'ve only been given half. You wouldn\'t have all of it, would you?'],
  'The 8.14': ['I was on time that day. His father bent down to tie a lace and we drove off without him, all of us, on our rails.', ['Tram', 'Bus stop', 'Bus', 'Timetable'], 'thorvald',
    'My father only saw the back of that one. I\'m afraid I can\'t take it with the next one due any minute.',
    'I know how they feel in the black shop. Every five minutes they wipe a hole in the window, look both ways and close it again.', 'It\'s only about the 8.14, which my father just missed. I don\'t want to trouble you if it hasn\'t turned up.'],
  'The masterpiece': ['I was a heap on the floor with a small sign beside it. She spent years on me and the cleaner had me out in no time.', ['Modern art', 'Rubbish', 'Artist', 'Gallery'], 'vilde',
    'It had more context in the bin.',
    'That window\'s the best picture in the city. COME IN has been written there and blacked out thousands of times, unsigned.', 'If a heap of rubbish has come in here, it\'s my masterpiece.'],

  'The opening day': ['I was new once. The shutters went up, the whole street pushed to get in, and when they came down again I was over.', ['Crowd', 'Sale']],
  'The first handshake': ['He held out a black hand across the counter and she took it. Her white glove was put in the wash over and over.', ['Washing machine', 'Laundry', 'Laundrette']],
  'A goodnight': ['They stop under the lamp in this street in pairs, late in the evening, and say me at every door but one.', ['Street lamp', 'Couple', 'Blind date']],
  'The goodbye': ['He didn\'t know how to say me, so he gave her his word that he\'d be right back.', ['Promise', 'Excuse', 'Delay', 'Lie', 'Apology']]
},
DEEP: ['The opening day', 'The first handshake', 'A goodnight', 'The goodbye'],
LINES: {
  Landlord: [[S => S.sib.city >= 4, 'Has found the key to the shop with the black windows. Asks for the rent, all of it.']],
  Clue: [[S => S.sib.city >= 4, 'Black footprints, down the whole length of the street and home again.']],
  Laundrette: [[S => S.sib.city >= 4, 'Open all night. All of the soap has been paid for in black coins, of which one is kept.']],
  Graffiti: [[S => S.sib.city >= 4, 'Written with a finger on the inside of a shop window across the street. Reads OPEN, with no mistakes.']],
  Laundry: [[S => S.sib.city >= 4, 'One best shirt with a black handprint on it. Not to be washed out, at the owner\'s request.']],
  Door: [[S => S.sib.city >= 4, 'Has been opened from the inside, by the person who was standing behind it.']],
  Supermarket: [[S => S.got['The third thing'], 'One customer has come out with a tent and all three things on his list.']],
  Roundabout: [[S => S.got['The right exit'], 'Empty since the last man found his exit. People still wave at it on the way past.']],
  Lift: [[S => S.got['The thirteenth floor'], 'Also stops between twelve and fourteen, where people get in with cake.']],
  Helpline: [[S => S.got["Somebody's patience"], 'You are number thirty-seven. Callers report that they don\'t mind waiting.']],
  'Wrong number': [[S => S.got['The last digit'], 'Wrong by one digit. The two of them have two children.']],
  Meeting: [[S => S.got['A whole afternoon'], 'May be held outdoors. Nine people tried it in the sun and called it the best one this year.']],
  Cinema: [[S => S.got['The plot'], 'Seats two hundred, in the dark. All of them know who did it.']],
  'Flat battery': [[S => S.got['One percent'], 'One percent. Was held to an ear for a whole night until a breath was heard in it.']],
  Bus: [[S => S.got['The empty seat'], 'Forty seats. One passenger sat down next to another without any complaint being received.']],
  Street: [[S => S.got['The stream'], 'Water can be heard under it at night by lying down on it. Passers-by will ask if you are ill.']],
  Bribe: [[S => S.got['A clean conscience'], 'Counted twice by the person who got it, then sent back.']],
  Bicycle: [[S => S.got['The good intentions'], 'Was fetched again by the same man, on a wet day in March. He has not mentioned it to anybody.']],
  Colleague: [[S => S.got["That man's name"], 'Answers to Espen. Say it in the morning once he has put down his cup.']],
  'Traffic warden': [[S => S.back['A sense of humour'], 'Stands behind the same tree as before. Has been heard to say boo.']],
  'Dark alley': [[S => S.back['The short cut'], 'Used as a short cut again by one taxi a night, with its lights off so that people can sleep.']],
  'Café': [[S => S.back['The meaning of life'], 'One cup lasts four hours, or longer for those who read the napkins.']],
  Roadworks: [[S => S.back["An honest day's work"], 'Five men and one spade, held at present by the man with the very white teeth.']],
  'Tower block': [[S => S.back['The second shoe'], 'Ninety families. Two thuds at half past ten, after which all of them sleep.']],
  Pigeon: [[S => S.back['The urgent message'], 'Can fly anywhere, on written request.']],
  Kebab: [[S => S.back['The punchline'], 'Served with the one about the horse, which can\'t be left out. Sauce is optional.']],
  Queue: [[S => S.back['The school bag'], 'Slower than the one beside it. For a place in that one, ask Milo.']],
  Headline: [[S => S.back['The true story'], 'Was true. A correction has been printed, about a hat.']],
  'Out of order': [[S => S.back['The boiler room key'], 'Repaired. The man who was sent for had been in the building since June.']],
  Saxophone: [[S => S.back['The blue note'], 'Sounds as if it has just been found. All the notes are there.']],
  Election: [[S => S.back['The whole truth'], 'All candidates state that they won. Those who said it to Ragnhild said it under oath.']],
  Tram: [[S => S.back['The 8.14'], 'Stops for Thorvald, who says thank you and waits for the next one.']],
  'Modern art': [[S => S.back['The masterpiece'], 'Back on the floor, by agreement with the cleaner. Please walk round it.']],
  'Street lamp': [[S => S.sib.city >= 4, 'For saying goodnight under. One more person in this street has somebody to say it to.']],
  Crowd: [[S => S.sib.city >= 4, 'Everybody in it has one black hand and is waving with it.']],
  Promise: [[S => S.got['The goodbye'], 'Valid. The person who gave it did mean it when he said it.']]
}
},
{
  // What has to be invented here before the machines work. needs: what must be on the shelf before the page makes sense.
  // ask: the page out of the manual, with holes burnt in it. groups: one thing out of each. else: near misses, [which groups were right, what stood in for the third, what came of it]
  BENCH: {
    Socket: { cost: 40, make: 'Electricity', page: 'Page twelve', title: 'How the light is made', first: 'At the top there\'s a small drawing of two round eyes in a wall, and the page is about what\'s behind them. You don\'t have a pair of those.',
      ask: ['Take a thing that goes round by itself (not supplied).', 'Let it turn past a thing that pulls without hands.', 'Then wind something red and soft round the whole of it, three hundred times.'],
      plain: ['Something that turns by itself and keeps on turning.', 'Something that pulls iron towards it.', 'A soft red metal that you can wind like thread.'],
      groups: [['Steam engine'], ['Magnet'], ['Copper']],
      done: 'You wind until it\'s dark, and then you shut the lid and let the steam in. Your window goes white. There\'s a shout in the house next door, and then in the next.',
      else: [
        [[1, 2], ['Bicycle'], 'There was light for as long as he pedalled. He lives on the third floor and had only come down for his post.'],
        [[1, 2], ['Crowd', 'Queue', 'Commuter'], 'It shone while they pushed it round, but they hadn\'t got a hand free to do anything with it.'],
        [[1, 2], ['Rat'], 'It ran until lunch, with a glow, before it found out what it was being paid.'],
        [[0, 1], ['Wire', 'Pen on a chain', 'Allen key'], 'Something moved and then it didn\'t. You were close, you can smell it.']
      ] },
    Phone: { cost: 220, make: 'Telephone', needs: 'Wire', page: 'Page forty', title: 'How to talk to a person who is not there', first: 'At the top there\'s a drawing of a flat black stone and a hand that won\'t let go of it. You don\'t have one of those.',
      ask: ['You will need something that goes in at one end and comes out at the other.', 'Add something that is loud even when there is no man behind it.', 'Last of all, have something to say.'],
      plain: ['Something long that runs from one house to the next.', 'Something that makes a voice louder than it was.', 'Something that people say to each other.'],
      groups: [['Wire'], ['Loudspeaker'], ['Gossip', 'Small talk', 'Secret', 'Opinion', 'Lie', 'Promise', 'Apology', 'Excuse', 'Complaint', 'Argument', 'Scandal', 'Headline', 'Idea']],
      done: 'You say it into one end and run round the block to the other to hear if it\'s come. It has! It sounds like you, only further away.',
      else: [
        [[0, 1], ['Awkward silence'], 'You said nothing into one end. At the other end they listened for a long time and said nothing back.'],
        [[0, 2], ['Radio'], 'It crackled nicely. It had been doing that before you said anything, too.'],
        [[0, 2], ['Rat', 'Pigeon'], 'It ran as far as the corner with what you\'d said and came back without it.'],
        [[1, 2], ['Laundry', 'Copper'], 'It works between the kitchen and the hall, where you could hear each other before.']
      ] },
    Car: { cost: 520, make: 'Engine', needs: 'Electricity', page: 'Page two hundred and four', title: 'How to get away', first: 'At the top there\'s a drawing of a very small room on four wheels with a pleased-looking man inside it. You don\'t have one of those.',
      ask: ['Use what is left at the bottom of the tank.', 'Set fire to it, a very little at a time, with something that comes out of the wall.', 'Do this inside the thing that goes round by itself, only in a smaller size.'],
      plain: ['Something you pour in a tank, and that burns at once.', 'Something that makes a spark.', 'Something big that turns wheels round already.'],
      groups: [['Petrol'], ['Electricity'], ['Steam engine']],
      done: 'It bangs twice, shakes and loses a hubcap, and then it keeps running. The crowd moves back on to the pavement, all except one, who gets in.',
      else: [
        [[1, 2], ['Coffee', 'Espresso', 'Cold coffee'], 'It got to the corner in no time and then couldn\'t keep still at the crossing.'],
        [[1, 2], ['Beer'], 'It went twice round the square and stopped in a flower bed.'],
        [[1, 2], ['Drizzle', 'Fountain'], 'It rose about a hand into the air and came down again, wet.'],
        [[0, 1], ['Bicycle', 'Washing machine', 'Drill'], 'It was so fast that the bonnet\'s on the roof of the bank.']
      ] }
  },
  NOTYET: ['You turned the page the other way up, and every other word on it is still the word for something you haven\'t made yet.', 'It says at the top that you have to see page twelve first.', 'The full stops are about all you can make out so far!'],
  HITS: ['None of those belong on the page.', 'One of those belongs on the page and the other two don\'t.', 'Two of those are right, and the third one\'s standing in a hole that was meant for something else.'],

  // Somebody asks for just the thing that brings the lights nearer
  ERRANDS: [
    { p: 'fru_lie', want: 'Socket', when: S => S.sales > 5, pays: 40, text: 'There\'s a small face in my wall, down by the floor, and it looks lonely. Do you have another one to go beside it?', more: ['The face by my skirting board\'s been on its own since I moved in. Have you got one like it, with two small round eyes?', 'I\'m still looking for one of those small faces for the wall, to go beside mine.'], yes: 'That\'s the one. I\'ll put it down low, next to mine.', news: 'She says good morning to both of the faces in her wall now.' },
    { p: 'milo', want: 'Magnet', when: S => S.sales > 8, pays: 60, text: 'I\'ve got a plan with spoons and I need one of those things on the refrigerator that hold on without hands.', more: ['What do they call that thing on the refrigerator that holds the shopping list up?', 'String\'s no good for the spoon plan. I need the thing that metal jumps on to all by itself.'], yes: 'It\'s taken my keys. This is going to be good.', news: 'His mother\'s asked for her spoons back.' },
    { p: 'bosse', want: 'Copper', when: S => S.sales > 11, pays: 60, text: 'How much red, soft stuff have you got? Page twelve wants it by the metre, out of machines I\'m only allowed to dust.', more: ['I can\'t get on with page twelve until I\'ve got some of that red metal you can bend with your fingers.', 'I\'m not allowed to unwind what\'s inside the machines, so I\'ll have to buy it. It\'s a soft red metal and comes in metres.'], yes: 'That\'s the stuff! Page twelve says three hundred times round, so I\'d better take all you\'ve got.', news: 'He\'s taken the backs off the machines so that he can dust them on the inside.' },
    { p: 'osman', want: 'Wire', when: S => S.got.Electricity, pays: 90, text: 'What would I carry it home in? I can see from the taxi that it shines at your place, but not in my kitchen.', more: ['I tried to carry some light home in a bucket with a lid on. What does it run in, between one house and the next?', 'I\'d need something long that the light could follow me home in.'], yes: 'And it runs through there without dripping?', news: 'He\'s looked into both ends of the wire and says it\'s empty.' },
    { p: 'tariq', want: 'Petrol', when: S => S.got.Electricity && S.got.Car, pays: 110, text: 'The burner in my van\'s gone out. It runs on what they keep in the tank of a car, the kind that takes your eyebrows off.', more: ['I can\'t grill without something to burn. What do they fill cars with? It comes in a red can and it stinks!', 'Have you got any of that smelly stuff out of a car\'s tank yet? My burner\'s still cold.'], yes: 'That\'s the smell! Stand back while I light it.', news: 'The grill\'s going again, and he\'s moved the red can to the other end of the van.' },
    { p: 'berit', want: 'Switchboard', when: S => S.got.Telephone, pays: 130, text: 'They have to be kept apart, all those telephones on one wire. I picked up mine and a man asked for fish.', more: ['I rang the fire station and got a wedding. We need a board with a hole for every telephone and cords to put in them.', 'I want every telephone in the street to go through one place, where they can be let on in the right order.'], yes: 'One at a time, then. I\'ll let them know.', news: 'She\'s written out queue tickets for the telephone, a set for each household.' }
  ],

  // The wire. want: what they ask for. lit: when the light comes. bad: what came of what you gave them, by its tags, the last one for everything else: [the tag that mends it, the letter, how it ended]
  QUARTERS: [
    { id: 'street', name: 'Your own street', cost: 120, want: 'light', not: ['Electrician', 'Electricity'], at: [700, 132], dark: 'There are eleven houses here. There\'s also a black shop, which hasn\'t asked for anything.',
      lit: 'It goes from door to door, and in every window there\'s a person with a finger on the wall, turning it off and on.', ask: 'There\'s a wire to each house now and nothing at the end of it. It should be something that shines, and the same for all.', took: 'Mrs Olsen has been to see all the others and says that hers is the same.',
      bad: { loud: ['sleep', 'We\'re very grateful for the {x}. There\'s one in every house and they buzz, and we haven\'t slept.', 'The lamps go off early now and there\'s snoring as far as the corner.'],
        any: ['pretty', 'Thank you for the {x}. We can see right into each other\'s front rooms now, and we\'d like something nice in there for the others to look at.', 'Olsen waves across the street in the evenings, and yesterday Hansen waved back.'] } },
    { id: 'block', name: 'The tower block', cost: 300, want: 'travel', only: ['Bicycle', 'Moped', 'Tram', 'Bus', 'Car', 'Taxi', 'Getaway car', 'Food truck', 'Ambulance'], at: [200, 132], dark: 'Ninety families live on top of each other. The ones at the top haven\'t been down since the wedding.',
      lit: 'You can follow it from the street, floor by floor. It takes a while over the thirteenth and then it goes on up.', ask: 'The whole block would like to go somewhere, and it\'s too far to walk. Is there something on wheels for each of us?', took: 'There\'s one for each family now, parked all the way round the building.',
      bad: { loud: ['build', 'We\'re very pleased with the {x}, but we all start ours at the same time and now there\'s a wall to mend.', 'It\'s holding. The pictures have gone up again, a bit lower.'],
        shelter: ['excuse', 'Thank you for the {x}. We\'ve slept so well in it that we haven\'t been to work for days. What do we tell the office?', 'The office believed it, because the manager had used the same one himself.'],
        any: ['official', 'We\'ve all been out with the {x}, and in the dark on the stairs every door looks the same. Could the town hall give us a paper to put on each?', 'There\'s a paper on every door now. The family from the sixth would rather stay where they ended up, on the eighth.', ['Permit', 'Form', 'Paperwork', 'Contract', 'Invoice', 'Electricity bill', 'Minutes', 'Manual', 'Insurance']] } },
    { id: 'square', name: 'The square', cost: 550, want: 'music', at: [545, 150], dark: 'It\'s a whole square without a sound in it, and a statue pointing at it.',
      lit: 'It goes once round the square and up the statue\'s leg, and it turns out he\'s been pointing at a lamp.', ask: 'The chairs have been put out on the square, because there\'s supposed to be music in one.', took: 'It\'s in front of the statue, with the chairs round it, and the front row\'s been taken.',
      bad: { sleep: ['loud', 'The {x} was so beautiful that the whole square\'s asleep. What could be heard all the way to the back?', 'The whole square woke up at once and clapped.'],
        loud: ['official', 'Thank you for the {x}. The town hall can hear it too, and now they\'d like to see a permit.', 'It\'s legal now and just as loud as before.', ['Permit', 'Form', 'Stamp', 'Contract', 'Paperwork', 'Loophole']],
        any: ['sleep', 'We\'re still dancing to the {x} and can\'t find the end. Is there something that\'ll send us to sleep?', 'They sat down in the middle of a step and slept where they sat, and the chairs are still out.'] } },
    { id: 'offices', name: 'The offices', cost: 900, want: 'drink', at: [880, 132], dark: 'At the end of every corridor, on every floor, there\'s a machine with people standing round it.',
      lit: 'It goes up floor after floor, and people look down at their desks and see for the first time what\'s on the paper.', ask: 'The manual says there\'s something to drink at the end of the corridor. Accounts has been standing there since the Saturday.', took: 'There\'s one at the end of every corridor now, and a queue.',
      bad: { booze: ['excuse', 'Thank you for the {x}. It was a very honest meeting, and by Monday a few of us need a reason for what we said.', 'The one who proposed got a yes, and the others have got their desks back.'],
        warm: ['sleep', 'Thank you for the {x}. We\'ve been awake for days and made a plan for everything, and now we\'d like to lie down.', 'The offices slept until Tuesday, and the plan can\'t be found.'],
        any: ['pretty', 'The {x} was very good. There\'s a wet ring on every paper in the building now, and we\'d like something nice to put over them.', 'The rings have been framed and hung along the corridor. Vilde\'s been to see them twice.'] } },
    { id: 'park', name: 'The park', cost: 2100, want: 'pretty', not: ['Park', 'Square', 'Balcony', 'Gallery', 'Couple', 'Magnet'], at: [1080, 100], dark: 'People say there\'s a park in there. It\'s pitch dark from the afternoon on.',
      lit: 'There were more trees than they\'d thought, with a lamp under each one now, and one of them was a man.', ask: 'It\'s all grass and trees, now that you can see it. The gardener would like something pretty to put under the lamps.', took: 'There\'s one under every lamp and the ducks have walked round all of them.',
      bad: { shiny: ['trouble', 'Thank you for the {x}. It glitters so much that every magpie in the city has moved in, and they\'ve had my glasses. I\'d like to get back at them.', 'The magpies have moved out to the motorway, and they left the glasses.'],
        pet: ['clean', 'The {x} likes it here. We put out one for each bench and now there are hundreds. How do we get the benches clean again?', 'The benches are clean again, and there\'s a sign on each of them that says it\'s for sitting on.'],
        any: ['scary', 'The {x} is lovely, and the park\'s full of people looking at it day and night. Could it be a bit frightening after ten?', 'After ten there\'s something in the bushes. It\'s Bosse, and he\'s paid by the hour.'] } },
    { id: 'hall', name: 'The town hall', cost: 3400, want: 'official', only: ['Permit', 'Form', 'Paperwork', 'Contract', 'Invoice', 'Electricity bill', 'Minutes', 'Manual', 'Insurance'], at: [1205, 132], dark: 'They close at three in there in winter, because they can\'t see the forms any more.',
      lit: 'It goes up through the rooms and down to the cellar. A lamp comes on over a door that\'s never been opened from this side.', ask: 'The wire\'s in. Now the town hall wants a paper that says so, and they\'ll see to the stamp themselves.', took: 'It was handed from room to room, and when it had been stamped in the last one they unlocked the cellar.', bad: null }
  ],
  GIVE: 'Pick one kind of thing, and they\'ll each get one.', WRONG: ['It\'s been passed round and it\'s come back to you.', 'The whole lot of them shook their heads and you could feel the draught.', 'Thank you, but that isn\'t what was asked for.', 'There\'s a note with it that says it\'s been considered.'],
  MENDED: 'Will this help? It\'s got to work for all of them.',
  // the wheel that turns it all, when four of them pull at it at once
  PULL: { title: 'It blinks', text: 'The whole city blinks in the evening, when people come home and switch on. One part of it has to go dark for an hour a day, or you build a bigger wheel.', wheel: 2600, bigger: 'You\'ve built a wheel as big as the shop, and the city shines all evening. There\'s been one complaint, about the draught.',
    off: { street: 'It had to be your own street, because you couldn\'t ask it of the others. There are candles on the front steps, and people sit there and talk.', block: 'The whole block\'s in the dark for an hour. On the stairs people say good evening to whoever it is, to be on the safe side.', square: 'As soon as the square goes dark, every couple in the city is there.',
      offices: 'The offices go dark at six now, and people have started going home when the day\'s over.', park: 'The park goes dark for an hour every evening, and the benches aren\'t where they were afterwards.' }, change: 'Give the hour to another part of town' },
  HOME: { cost: 1500, title: 'A wire home', text: 'The captain says he can lay it over the side as he goes, if you\'ll find him a hand to hold the drum.', done: 'It goes out of the back door, across the quay and down into the water. It comes up in a village where they never asked for it.', after: 'There\'s a wire home now, all the way along the bottom of the sea.' },

  // The exchange. from: whose lamp it is. home: needs the wire home. ok: who it is for, and what came of it. make: something no mix can make
  CALLS: [
    { id: 'tram', from: 'thorvald', say: 'I really don\'t want to be a bother. Would there be anyone who knows when it goes?', ok: { osman: 'Osman knew when everything goes and Thorvald wrote it down. They were still talking when it got light.' }, make: 'Timetable', no: { berit: 'She\'d worked out how long he\'s been standing there and what it comes to.', stian: 'Stian said it\'s about the journey, and Thorvald said he\'d noticed.' }, hint: 'There\'s one who drives about all night and still knows what time it is.' },
    { id: 'drill', from: 'fru_lie', say: 'It\'s drilling again now, can you hear it? Put me through to whoever\'s doing it.', ok: { bosse: 'He said it wasn\'t him, so she held the receiver out of the window. He said he\'d put it down.' }, no: { nadia: 'She said she only plays in the evenings, and they said good evening to each other for the first time.' }, hint: 'You want the man with a drill and a boiler suit.' },
    { id: 'idea', from: 'milo', say: 'I\'ve got a very good idea and I need it said so that grown-ups give me money. He can have a tenth.', ok: { stian: 'Stian said it back to him in other words, and Milo told him to stop while it was still true.' }, make: 'Start-up', no: { frida: 'He\'s still on the line, because she asked him what he meant by idea.', ragnhild: 'She listened to the end and told him what he\'d have got for it.' }, hint: 'He\'s got very white teeth. You\'ll find him where the meetings are.' },
    { id: 'tune', from: 'nadia', say: 'I\'ve got half a tune here. The other half needs to be hummed, quite low, by a person who\'s a bit cross.', ok: { fru_lie: 'It was quiet for some time. Then the other half came, low and a bit cross, exactly where it had to be.' }, make: 'Duet', no: { berit: 'Berit blew her whistle and Nadia stopped playing.', thorvald: 'He hummed what he knew of it and he\'s waiting for the second verse.' }, hint: 'Try the floor below, where they\'ve heard all of it already.' },
    { id: 'fine', from: 'berit', say: 'A car has stood in the same place since the Saturday and I\'ve fined it daily. I need a person who can pass sentence.', ok: { ragnhild: 'It came to the car, the street and most of the bank. Berit had to sit down when Ragnhild let him off.' }, no: { stian: 'He offered to add it up, for a third of it.', milo: 'He asked if the car was for sale.' }, hint: 'Who do we have that used to pass sentence for a living?' },
    { id: 'meaning', from: 'frida', say: 'What\'s it all for? I don\'t mean the coffee. I\'d like to ask a person who hasn\'t read anything about it.', ok: { knut: 'Crumbs, he said. She\'s written it down and is thinking of starting again from there.', thorvald: 'One waits, he said, and it\'s quite nice. She was quiet for so long that he thought it had come.' }, no: { stian: 'He wanted to know what her budget was.', milo: 'He said it depends who\'s buying.' }, hint: 'There\'s a man in the park who isn\'t unhappy about anything.' },
    { id: 'bell', from: 'bosse', say: 'Who rings my bell at seven every evening and runs? I\'d like a word with him.', ok: { milo: 'Milo said it had been a free trial and that it would cost from Monday.' }, no: { fru_lie: 'She could describe the shoes. She told him twice that she couldn\'t say whose they were.' }, hint: 'You\'re looking for quick, short legs.' },
    { id: 'yes', from: 'stian', say: 'I agree with you completely, and now I need a person who\'ll agree with me. It doesn\'t matter what about.', ok: { knut: 'Knut asked the pigeons and they nodded, all sixty of them.' }, no: { ragnhild: 'No, said Ragnhild.', frida: 'Yes and no, she said, and then she explained the no.' }, hint: 'Who do we know with a great many friends who all nod?' },
    { id: 'excuse', from: 'ragnhild', say: 'I\'m one excuse short. I\'d like it to be one that the man believes himself.', ok: { thorvald: 'He was sorry he couldn\'t come to the telephone, because it was due any minute. She\'s given it a drawer of its own.' }, no: { ingrid: 'She only had true ones.' }, hint: 'How about the man at the tram stop?' },
    { id: 'ears', from: 'ingrid', say: 'You know who hears everything in this town, don\'t you? I\'d like one who can\'t keep it in.', ok: { fru_lie: 'Mrs Lie began on the ground floor and has got as far as the third.', osman: 'He never listens, he said. Then he told her about his passengers, hats and all, without the names.' }, no: { bosse: 'He hasn\'t heard a thing. He was lying under a boiler.' }, hint: 'Who would have a glass against the wall at this hour?' },
    { id: 'silence', from: 'vilde', say: 'I\'m making a work about silence and I need to hear what nobody\'s saying.', ok: { nobody: 'She listened right through to the end of it. She\'s painted it now, and it\'s one black square.' }, no: { knut: 'He kept as quiet for her as he could and all she got was pigeons.' }, hint: 'Have you seen that there\'s a lamp on the board with no name under it?' },
    { id: 'bread', from: 'tariq', home: 1, say: 'I\'ve got meat, I\'ve got onions, I\'ve got a queue and I\'m out of bread. They bake air here. Is there no baker anywhere?', ok: { anton: 'Anton had to sit down when he heard how they bake in town. Then he told Tariq how you make a dough, and Tariq put everything he had on top of it.' }, make: 'Kebab pizza', no: { frida: 'She\'s got one biscuit that she wouldn\'t eat herself.' }, hint: 'You\'ll find him at the other end of the wire home.' },
    { id: 'law', from: 'magnus', home: 1, say: 'It has been put to me that I\'m speaking into a phone. There\'s a law against that, and it\'s mine, so I wish to report it.', ok: { berit: 'She took his name while he spelled it for her. Neither of them can remember enjoying a conversation more.', ragnhild: 'He hadn\'t got an excuse when she asked for it. She gave him a few to choose from.' }, no: { milo: 'He asked what it was worth to him to keep quiet about it.' }, hint: 'The uniform with the notebook, I should think.' },
    { id: 'morning', from: 'gudrun', home: 1, say: 'I only wanted to say good morning! It doesn\'t matter who to!', ok: { any: '"GOOD MORNING," said Gudrun. It was quiet for a bit. Then it came back from every floor, and from out in the street as well.' }, no: {}, hint: 'Anybody.' },
    { id: 'goat', from: 'old', home: 1, say: 'Who\'s that? You\'ll have to speak up. The goat would like to know if there\'s any grass where you are.', ok: { knut: 'There\'s a park, said Knut, and the goat was put on. They understood each other at once.' }, no: { vilde: 'She asked if the goat was free on Thursday and whether it minded paint.' }, hint: 'Who have we got that sits on the grass?' },
    { id: 'red', from: 'kaja', home: 1, say: 'How do you get light into a wire? I\'ve tried string, so the good news is I know it isn\'t string.', ok: { bosse: 'When he heard himself explain it to her he understood it too, and went down to have a look at the wheel.' }, no: { stian: 'He told her it was mostly about the string.' }, hint: 'There\'s a man who\'s dusted those machines for thirty years.' },
    { id: 'window', from: 'lund', home: 1, say: 'Would you be so kind as to hold the receiver out of the window? One can hear that there\'s a person playing.', ok: { nadia: 'Nadia played it to the end. "Again," said Fru Lund, "from the second bar, and this time mean it."' }, no: { fru_lie: 'Mrs Lie held it out of the window. The rest of the call was about broom handles.' }, hint: 'Who lives on the fourth floor and plays?' },
    { id: 'ghost', from: 'ida', home: 1, say: 'Is it a big city? Can I talk to a frightening person in it?', ok: { vilde: 'Vilde read to her from her diary. Ida asked for one more before bedtime.', nobody: 'She asked if anybody was there, and it took a long time before nobody answered. She\'d like to do it again tomorrow.' }, no: { berit: 'She was told that it\'s past her bedtime and what the fine is.' }, hint: 'The one with paint on her hands, perhaps. She hasn\'t said a cheerful thing all week.' },
    { id: 'doctor', from: 'holm', home: 1, say: 'I\'m a doctor, in a manner of, well, I\'m a doctor. I\'d like to ask a colleague, quite by the way, what that is.', ok: { frida: '"So am I," said Frida. They\'ve agreed not to tell anyone else.' }, no: { ragnhild: 'She asked him to say that once more, slowly, under oath.' }, hint: 'She studied for years and years. These days she makes the coffee.' }
  ],
  NOBODY: 'There was nobody there. They had a long talk and would still like to speak to a person.', NOLAMP: 'It\'s the only one without a name under it, and it\'s always lit. When you put yourself through it\'s quiet, and you can hear that the line is open.',
  NOTTHEM: ['They talked about the weather until there wasn\'t any more of it.', 'That was the wrong one, and it took them a while to say so.', 'They didn\'t let on that they know each other from the lift.', 'It rang for a long time, and then a child said that they were all out.', 'It took them half an hour to hang up.'],
  WELL: 'You pull out the cord and the lamp goes dark. You\'re the only one who knows both ends of it.', QUIET: ['There aren\'t any lamps lit. If you put your ear to the holes you can hear the underground and a door that bangs.', 'It\'s quiet on the board just now.'],
  // the first time anybody rings from home
  FIRSTCALL: ['The lamp that says Home is lit, and there\'s only you to put it through to.', 'You pick it up and say nothing, as you\'ve always done.', '"Hello?" says a voice. "Who\'s that?" There\'s a clock ticking at the other end, and at your end there\'s nothing at all to hear.', '"Ah," says Sundry. "There you are."', '"It\'s raining here and the goose is well," he says. "I only wanted to hear if you were there."'],
  LASTCALL: ['The lamp that says Home is lit, and it\'s very late.', '"I\'ve been thinking about that meeting," says Sundry. "I never went back, you know. Did they get as far as item six?"', 'You say nothing, and he listens to that for a while.', '"That\'s good to hear," he says, and he sounds like a man who\'s been told he can put down something heavy. "That\'s all right, then."', 'He\'s hung up before you\'ve had time to say nothing again.'],

  SELF: 'That\'s their own lamp, and they\'ve wished themselves a good evening.', TALKED: 'Between two people', HUNGUP: 'You hang up. The lamp goes out a little later than the others do.',
  MADEIT: 'It works', PAID: 'People pay to come and see it.', NOWIRE: 'It shines at your place, but it stops at the door. It needs something to run in.', FIRSTWIRE: 'The city begins right outside the door, and you\'ve got a wire.', DOOR: ['A light under a door', 'At the bottom of the cellar steps there\'s a lamp over a door now. You can hear a voice behind it, reading aloud.'], MORELEAVES: 'It stops in the middle of the table. The man with the hat has the rest.', CARRIED: 'It\'s been written down that there were no objections. You didn\'t make a sound.',
  // What you have at home and never understood, under its right name here: what the tray says the first time, and what the book says at home afterwards
  TWINS: {
    'Light bulb': ['Glass pear', 'You\'ve got one like it at home, in your left ear.', 'It\'s a light bulb. Half the village wears them as earrings.'],
    'Parking meter': ['Iron flower', 'You thought the one at home was a flower. You\'ve been watering it.', 'It\'s a parking meter, and it ran out at four minutes past two.'],
    'Traffic light': ['Three-eyed lantern', 'People stop in front of the one you\'ve got at home, too.', 'So it\'s a traffic light. They\'ve been waiting for the green one!'],
    Socket: ['Wall snout', 'You\'ve got one at home and you\'re still looking for the pig it came off.', 'It\'s a socket. There wasn\'t a pig.'],
    Phone: ['Flat black stone', 'You\'ve got one like it at home. Anton cools his bread on it, which the form for these says nothing about.', 'It\'s a phone. Anton still cools his bread on it.'],
    'Allen key': ['Bent key', 'The one you\'ve got at home came with a shelf. It hasn\'t opened anything yet.', 'It\'s an allen key. There was one in every house, and in every house there was a shelf.']
  },
  // The first evening
  LIGHT: [
    { cls: 'black', text: 'You wind until it\'s dark, and then you shut the lid and let the steam in.', hold: 1100, low: 1 },
    { photo: 'lit', cam: [.2, .37, 2], text: 'Your window goes white. There\'s a shout in the house next door, and then in the next.', hold: 1500 },
    { photo: 'lit', cam: null, text: 'They\'ve come out on the balconies, all of them, and they don\'t say anything. They look at each other. They\'re a good deal older than they\'d thought.', hold: 2400 }
  ],

  // The minutes. The inspector hands over one leaf for every paper that is in order
  MINUTES: [
    ['Items 1 and 2', ['1. Opening. The meeting was opened at nine o\'clock by whoever came first. There are eleven present, and twelve chairs. It was noted that there is no reception down here. It was noted that this is why we are down here.', '2. Coffee. It was cold. Proposal: that it be served warm. Carried, with one against.']],
    ['Items 3 and 4', ['3. The last minutes were read out and approved. That took until eleven.', '4. Report. It has now also taken over the', 'and has never once asked for anything. Nobody can say when we last did any of it ourselves. It was thanked. It asked us what for.'], 'ring'],
    ['Item 5', ['5. 14:00. Break. Five minutes.', 'Everybody stayed where they were, because of the chairs.']],
    ['Item 6', ['6. Whether two would be better than one.', 'Apologies from Sundry. He has said what he thinks. It is on the lid.', 'Under discussion.'], 'hands']
  ],
  HANDED: 'He takes a sheet of paper out of his hat and gives it to you. It\'s a copy, he says, because the original\'s still going on.',
  MEETING: [
    { photo: 'meeting', cam: [.5, .16, 1.9], text: 'You open the door at the bottom of the town hall. There\'s a lamp over the table now, and not one of them looks up at it.', hold: 1500 },
    { photo: 'meeting', cam: [.17, .38, 2.2], text: 'They sit in the chairs of the ones who began. One of them is a girl whose feet don\'t reach the floor.', hold: 1600 },
    { photo: 'meeting', cam: [.86, .4, 2.2], text: '"Under discussion," says the one with the pencil, and writes it down. "Can anybody remember two of what?" They can\'t, and that\'s written down too.', hold: 1800 },
    { photo: 'meeting', cam: [.5, .29, 2.4], text: 'There are twelve chairs and eleven people. In front of the empty one there\'s a cup of coffee and a card with a name on it. It says Sundry.', hold: 2000, low: 1 },
    { photo: 'meeting', cam: null, text: 'They look at you and wait for something to be said. You say nothing. "No objections," says the one with the pencil.', hold: 2200 }
  ],
  // the box, the earrings, the stone that rang and the poster
  BOX: [
    { photo: 'box', cam: [.5, .47, 1.25], text: 'When the shop lifts there\'s a dry square on the quay where it stood. In the middle of it is a crate that\'s been under your floor the whole time.', hold: 1500 },
    { photo: 'box', cam: [.46, .53, 1.9], text: 'It\'s full of flat black stones in rows, ninety of them, all alike. Every one of them has been wiped.', hold: 1700 },
    { photo: 'box', cam: null, text: 'They look like the one you\'ve had on your bench. You take the crate along, because it would\'ve been odd to leave it.', hold: 1300 }
  ],
  EARRINGS: [
    { photo: 'earrings', cam: [.2, .66, 1.9], text: 'It comes up out of the water in the evening and goes in under the first door in the village. The baker\'s just sat down.', hold: 1500 },
    { photo: 'earrings', cam: [.62, .3, 1.9], text: 'The baker holds the end of it up to his ear to hear what it says, and his ear lights up. Then it goes from door to door, up the whole hill.', hold: 1700 },
    { photo: 'earrings', cam: null, text: 'So they weren\'t earrings, then. The whole village has kept them in.', hold: 2400 }
  ],
  STONE: [
    { cls: 'black', text: 'That night there\'s a light behind the counter. It\'s coming out of the crate, where one of the stones is shining and shaking against the others.', hold: 1700, low: 1 },
    { cls: 'black', big: 'Mum', text: 'There\'s writing on it in small square letters. Fourteen missed.', hold: 1900 },
    { cls: 'black', text: 'You hold your thumb on it, the way they do. It gets darker, and then it\'s a stone again.', hold: 1500 },
    { photo: 'poster', cam: [.56, .2, 3], text: 'It had been lying on a sheet of paper that covers the bottom of the crate. There\'s a knight on it, with a hot dog.', hold: 1600 },
    { photo: 'poster', cam: null, text: 'You spell your way through it. You can read all the words, and you go on standing there.', hold: 2600 }
  ]
},
{ name: 'The city', short: 'City', to: 'the city', from: 'the city', FIRST: ['osman', 'light'],
  TOW: { from: 'home', need: 60, cost: 500, wants: 'Steam engine', say: 'It\'s a couple of days by rope. He says it smells of sausage there and that none of the lights are on.', not: 'He\'s tried it with oars and got as far as the end of the quay. He needs an engine, and reckons there\'s enough old iron for one out at the empty houses.' },
  // what will do on the doorstep of the black shop: anything that is not white, then something white, then something of your own
  LEAVE: [{ not: PALE }, [...PALE, 'Laundered money'], ['Mud', 'Clay', 'Earth'], null],
  // where things stand on the land: pavement 92, road below 80, lawn 60 to 100 between 990 and 1170, canal below 70 from 1190
  SHOPAT: [720, 40], PLOTS: [[800, 92, 54], [642, 92, 54], [852, 92, 54], [590, 92, 54], [904, 92, 54], [538, 92, 54], [956, 92, 54], [486, 92, 54], [434, 92, 54], [1206, 92, 54], [382, 92, 54], [1258, 92, 54], [330, 92, 54], [278, 92, 54]],
  /* The same rows as VIEW in view.js, with the extras named at awayHTML there. The pavement in front of the lawn is at 40, and the window hides what is below 16.
     Some rows lean on another: the arms of the protest end behind the crowd, and the police officer has no legs, so he stands at the very edge of the window */
  VIEW: [
    ['Drizzle', 664, 176, 56, 'drift', 'It isn\'t much in the way of rain but it does get in at the collar.', { g: 'sky', more: [[312, 184, 42], [1156, 178, 58]] }],
    ['Skyscraper', 348, 104, 124, '', 'If you get lost, just walk towards that one.', { g: 'far' }],
    ['Town hall', 172, 102, 104, '', 'Take something to eat with you if you\'re going in there.', { g: 'far' }],
    ['Tower block', 560, 104, 94, '', 'Take the stairs up there at six o\'clock and you\'ll know what all of them are having for dinner.', { g: 'far', more: [[454, 104, 82], [1086, 104, 90]] }],
    ['Car park', 850, 104, 88, '', 'I had to wait until they\'d all gone home before I found mine up there.', { g: 'far' }],
    ['Hospital', 1232, 100, 90, '', 'Use the side door if you\'re only visiting. They put you to bed if you come in at the front.', { g: 'far', pad: 14 }],
    ['Motorway', 1380, 96, 120, '', 'That\'s the road out. I\'ve been meaning to see where it goes.', { g: 'far', pad: 20 }],

    ['Neon sign', 280, 144, 34, 'glow', 'That thing turns my whole bedroom orange! I\'ve written to them about it.', { flat: 1 }],
    ['Burglar', 1040, 129, 30, 'walk', 'He always goes home over the roofs so as not to wake people up.', { d: 60, t: 9 }],
    ['Bank', 38, 90, 62, '', 'They\'re ever so friendly in there when it\'s you that\'s bringing the money.'],
    ['Corner shop', 100, 90, 56, '', 'He doesn\'t mind if you feel the oranges first.'],
    ['Café', 160, 90, 58, '', 'Buy one cup and you can sit there till they close.'],
    ['Cinema', 222, 90, 64, '', 'Is that crisps I can hear? It must\'ve gone quiet in there.', { pad: 7 }],
    ['Neighbour', 1078, 102, 34, '', 'Say good morning to him or he\'ll think something\'s happened.'],
    ['Supermarket', 1314, 90, 64, '', 'The trolley they\'ve left outside is always the one with the wheel.', { pad: 8 }],
    ['Nightclub', 1366, 90, 50, '', 'Stand still for a second. Can you feel it in the pavement?'],
    ['Food truck', 1412, 86, 48, '', 'I asked about the big one on the roof but it isn\'t for sale.'],

    ['Street lamp', 356, 84, 42, '', 'That\'s a good one to stand under when you\'re looking for your keys.', { more: [[564, 84, 42], [930, 84, 42], [1232, 84, 42]], off: 'There\'s a man who comes round at dusk to nod to that one.' }],
    ['Traffic light', 146, 76, 40, '', 'It\'s gone red again. You could\'ve got over if you\'d run.', { off: 'You only have to stop if the man in the red hat\'s there. I think he\'s gone to lunch.' }],
    ['Parking meter', 304, 84, 28, '', 'Have you got anything smaller? It spits these ones out.', { more: [[408, 84, 28]], off: 'Make sure you\'re back by four minutes past two. It\'s always four minutes past two on that one.' }],
    ['Ticket machine', 878, 84, 28, '', 'Only press it once, or you\'ll be travelling as two adults.', { off: 'I put a coin in that one and I\'m still waiting for the ticket.' }],
    ['Tourist', 268, 48, 32, '', 'I\'ve turned his map round for him twice already and he keeps turning it back.'],
    ['Rubbish', 460, 84, 26, '', 'Don\'t put yours there as well, that\'s how it starts.', { more: [[512, 84, 22]] }],
    ['Rat', 148, 28, 18, '', 'That\'s good cheese it\'s got, the kind with holes in.'],

    ['Tram', 412, 64, 64, 'walk', 'Don\'t run for it. It\'s the same one that comes back the other way.', { left: 1, d: 510, t: 44, off: 'Go in and sit down for as long as you\'d have been travelling. That\'s what the others do.' }],
    ['Bus', 484, 46, 58, 'walk', 'Sit anywhere you like except at the front, that seat\'s taken.', { d: -70, t: 22, pad: 29, off: 'He won\'t be going before he\'s had his sandwich.' }],
    ['Taxi', 868, 47, 46, 'walk', 'I waved at him to stop and he waved back.', { left: 1, d: 80, t: 13, pad: 10, off: 'I took that one home the other day and I\'ve still got a bad back.' }],
    ['Moped', 990, 22, 34, 'walk', 'There goes somebody\'s dinner! You can smell it from here.', { left: 1, d: 160, t: 9, pad: 9 }],
    ['Debt', 40, 50, 42, 'walk', 'It was a lot smaller when he signed for it.', { left: 1, d: 70, t: 60, pad: 28 }],
    ['Roundabout', 205, 20, 84, '', 'He\'s got right of way as long as he never comes out.', { pad: 19 }],
    ['Accident', 306, 22, 58, '', 'Have you seen the drawings they\'ve done? It\'s the other one\'s fault in both of them.', { pad: 15 }],
    ['Roadworks', 366, 36, 42, '', 'They can\'t have gone far without the spade.'],
    ['Pothole', 416, 24, 34, '', 'They filled it in last spring with the same stuff that came out of it.', { flat: 1, pad: 10 }],
    ['Traffic jam', 530, 22, 66, '', 'Ask the one at the front what it\'s all about. He\'s the only one who can see anything.', { pad: 16 }],
    ['Square', 600, 18, 88, 'flat', 'Don\'t try to get across it on a market day.', { z: 205 }],
    ['Fountain', 600, 30, 46, '', 'There\'s a boy who comes by and fishes all the coins out again.'],
    ['Queue', 644, 38, 46, '', 'You\'d better get in behind them, even if it is your own shop.', { pad: 24 }],
    ['Dandelion', 686, 22, 20, '', 'I don\'t know how many times they\'ve poured asphalt over that one.', { flat: 1, more: [[1112, 36, 16]] }],
    ['Parade', 846, 18, 32, 'walk', 'I think the others turned off at the crossing and he hasn\'t looked round yet.', { d: -176, t: 40 }],
    ['Protest', 816, 62, 40, '', 'Now that I\'ve read all the signs I think I\'m for it.'],
    ['Crowd', 812, 34, 46, '', 'What are they all looking at? I stood in there for a good while and never found out.', { pad: 14 }],
    ['Parking space', 880, 20, 62, '', 'You can stand there yourself for an hour if you\'ve paid. I\'ve looked it up.', { flat: 1, pad: 27 }],
    ['Traffic warden', 922, 26, 34, '', 'He\'ll want to know how long you\'ve been standing there.'],
    ['Strike', 952, 24, 34, '', 'They\'ll let you warm your hands as long as you don\'t offer to do any work.'],
    ['Police officer', 464, -1, 46, '', 'I think he means us. We\'d better stay where we are for a bit.'],

    ['Park', 1018, 84, 70, '', 'That\'s where we all go with our sandwiches when it\'s dry.', { more: [[1148, 88, 58]] }],
    ['Forgotten statue', 1050, 72, 46, '', 'Whatever it is he\'s pointing at must\'ve been pulled down.'],
    ['Blind date', 1079, 72, 32, '', 'They\'ve both been past to see if the other one was there.', { pad: 8 }],
    ['Bench', 1130, 72, 34, '', 'Sit at this end, there\'s a nail in the other one.', { pad: 24 }],
    ['Barbecue', 1167, 76, 28, '', 'You\'d better turn the one at the back. They\'ve all gone off to look for the mustard.'],
    ['Pensioner', 1105, 56, 32, '', 'Sit down next to her if you\'ve got the time. It was a lovely funeral.'],
    ['Pigeon', 1136, 57, 15, '', 'It\'ll have the rest of your roll if you put it down for a second.', { more: [[778, 141, 13], [1182, 139, 13]] }],
    ['Bus stop', 1016, 40, 48, '', 'I sit in there sometimes when it\'s windy without wanting a bus at all.', { pad: 13 }],
    ['Timetable', 984, 42, 42, '', 'That one\'s right! I\'ve stood here with a watch and checked.'],
    ['Commuter', 1049, 40, 32, '', 'Leave him, he\'ll wake up when it\'s his stop.'],
    ['Busker', 1078, 40, 34, '', 'He\'ll play what you ask for if you hum it to him first.'],
    ['Artist', 1166, 40, 36, '', 'What colour would you say the canal was? He\'s been standing there asking people.'],

    ['Burst pipe', 1316, 44, 46, '', 'You may as well fill your kettle while they\'re looking for the stopcock.', { flat: 1 }],
    ['Bicycle', 1222, 44, 38, 'bob', 'That looks like my bicycle! I only left it for a minute.', { wet: 1, pad: 52 }],
    ['Sofa', 1376, 32, 46, 'bob', 'I\'d have had that one if they\'d asked me first.', { wet: 1, pad: 46 }],
    ['Suitcase', 1268, 28, 26, 'bob', 'I\'d have sent it back to him if he\'d only written his name on the label.', { wet: 1, pad: 30 }]
  ] }
));
