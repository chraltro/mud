// The city: everything that belongs to it. SPOILERS. Content only, the rules are in engine.js, and places.js says how the places hang together.
// What each line of RAW holds is explained in data.js. Only ever add things at the very end: saves and icons depend on the order.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./kin.js'));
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
  ["Money",40,"Since it came on board, the crew have stopped looking each other in the eye."],
  ["Coffee",140,"The two who carried it have not slept since Thursday. They feel great."],
  ["Sausage",320,"Every dog in the harbour walked behind it. The captain does not want to know."],
  ["Camera",560,"It clicked when you walked past. The captain says you blinked."],
  ["Saxophone",900,"It sighs when the boat leans. Two of the crew have written to somebody they used to know.","Electricity","He will not come in with this one after dark, and here it is always after dark. He hit the quay last time. Put a light on it."],
  ["Burglar",1400,"The lid was already open. The crates on both sides of it are empty."],
  ["Monday",2600,"The whole crew was ill the day it was carried on board.","Telephone","It cannot simply arrive, he says. Somebody has to be warned first, and he is not going to walk round to ninety families."],
  ["Loophole",4200,"You have looked twice. There is nothing in it. The lawyers are delighted.","Engine","It weighs nothing, and there is so much of it. It is on a lorry on the quay. He asks who can make a lorry go."]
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
  'Lap dog': ['Rat'],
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
Asphalt|c_street|#3d4147|#6b7078|build||There is a field under it. The field can wait.|a black steaming slab of fresh asphalt with one yellow stripe
Crowd|c_folk|#d9843a|#3f6fb0|loud,scary||Everybody in it thinks it is too full.|a tight cluster of seven small round people in different colourful coats
Gossip|c_talk|#d98a3a|#7a4a8a|trouble,loud||You did not hear this from us.|two heads close together, one whispering behind a raised hand
Manual|c_office|#c9c3b0|#3f6fb0|official,write||Found in a drawer on the third day. The city has done what it says ever since.|a thick worn grey booklet with dog-eared corners, on its cover a simple picture of a hand holding a plug
Electricity|c_plug|#ffd23a|#3f6fb0|light,scary,hot||Comes out of the wall. This time somebody knows how it got in.|a yellow spark jumping between two copper wires
Money|c_money|#5a9a5a|#d9c27a|money,shiny||You had some a minute ago.|a thick bundle of green banknotes with a paper band
Scandal|c_talk|#c4302a|#f4d35a|trouble,loud,scary|Crowd+Gossip,Gossip+Gossip,Secret+Politician,Gossip+Politician,Bribe+Politician,Secret+Celebrity,Gossip+Celebrity,Journalist+Bribe,Crowd+Secret,Gossip+Journalist,Gossip+Couple,Rat+Restaurant,Gossip+Boss,Headline+Politician,Journalist+Numbered account|Shocking, said the people who knew.|a red bursting star with an open mouth and a dropped monocle
Street lamp|c_street|#2f4f4a|#ffd45a|light|Asphalt+Electricity,Electricity+Street,Electricity+Corner,Street+Light bulb,Light bulb+Corner,Light bulb+Square,Electricity+Dark alley,Light bulb+Dark alley,Light bulb+Park,Electricity+Motorway,Street+Wire,Corner+Wire|Has seen every goodnight in this street.|a dark green iron street lamp with a glowing yellow globe
Coffee|c_food|#5a3522|#f6f1e6|drink,warm||Real beans, from somewhere over the water. They have had the cups ready all along.|a white cup of black coffee on a saucer with one curl of steam
Street|c_street|#5a6068|#e8c23a|travel|Asphalt+Asphalt,Asphalt+Corner,Asphalt+Street lamp|Dug up every spring and put back slightly wrong.|a short piece of grey street with a kerb and a dashed white line
Protest|c_day|#d8542b|#f4efe2|loud,trouble|Crowd+Street,Crowd+Scandal,Crowd+Complaint,Crowd+Argument,Crowd+Politician,Crowd+Opinion,Street+Complaint,Complaint+Complaint,Crowd+Strike,Crowd+Police officer,Crowd+Square|The manual has it on page sixty. They march past and shout page sixty.|three raised fists holding blank white signs on wooden sticks
Phone|c_plug|#22262b|#4fa3d0|sleep,pretty|Awkward silence+Commuter,Awkward silence+Queue,Awkward silence+Waiting room,Awkward silence+Bus stop,Awkward silence+Underground|Flat and black. They stroke it with one thumb all the way home. It calms them.|a thin flat black glass rectangle with rounded corners in a hand, a thumb resting on it, a faint reflection of a face
Motorway|c_street|#4a4f57|#3f9a5a|travel,loud|Asphalt+Street,Asphalt+Car,Asphalt+Commuter,Asphalt+Traffic jam|Four lanes. The grass has taken the slow one and is thinking about the next.|a wide grey road with three lanes curving away between green banks
Light bulb|c_plug|#ffe08a|#b8bfc6|light,shiny|Electricity+Idea,Flat+Idea,Idea+Idea,Dark alley+Idea|It is on. The caretaker will not touch it. The form only covers the dark ones.|a clear glass light bulb with a glowing yellow wire
Small talk|c_talk|#8fb8c9|#f4efe2|pet,sleep|Gossip+Queue,Queue+Neighbour,Gossip+Neighbour,Power cut+Neighbour,Neighbour+Lift,Bus stop+Neighbour,Neighbour+Stairwell,Drizzle+Neighbour,Coffee machine+Colleague,Coffee+Colleague,Coffee+Neighbour,Gossip+Street,Gossip+Colleague,Bus stop+Pensioner,Gossip+Café,Doorbell+Neighbour|Yes. No. You never know. That is what they say.|two identical empty speech bubbles, one blue and one cream, nodding at each other
Queue|c_day|#4a78b0|#e0a03a|sleep,excuse|Crowd+Ticket machine,Crowd+Bank,Crowd+Hot dog,Bus stop+Commuter,Crowd+Post office,Crowd+Food truck,Crowd+Manual,Crowd+Refund|It was there before the counter. They built the counter at the front of it.|four small round people in a row, the last one looking at his watch
Form|c_office|#f1ead6|#3f6fb0|write,official|Manual+Manual,Manual+Pen on a chain,Manual+Stamp|Use capital letters. Do not write below this line.|a cream sheet with rows of empty boxes and a blue pencil across it
Cash machine|c_plug|#4a8a6a|#c9cfd6|money,shiny|Money+Street,Money+Queue,Money+Ticket machine,Queue+Bank,Street+Bank|The man inside has been let out. He still knows your number.|a green wall machine with a small screen, a keypad and a banknote coming out
Flat battery|c_plug|#c4302a|#d6dade|excuse|Phone+Socket,Electricity+Phone,Phone+Power cut,Phone+Monday|They put it in the wall every night all the same. It would feel rude not to.|a small grey battery lying on its side with its tongue out
Traffic jam|c_day|#c4412f|#5a6068|trouble,loud,excuse|Crowd+Motorway,Motorway+Queue,Queue+Car,Motorway+Car,Car+Car,Car+Rush hour,Motorway+Rush hour,Car+Bus,Car+Roadworks,Motorway+Roadworks,Traffic light+Power cut,Motorway+Accident,Protest+Motorway,Queue+Roadworks,Motorway+Drizzle,Car+Commuter,Asphalt+Engine,Engine+Parade|It only lasts forty minutes these days. They miss the neighbours.|five colourful tin cars squeezed bumper to bumper
Drizzle|c_day|#8fa9bc|#c9d6df|excuse,trouble|Laundry+Balcony,Barbecue+Weekend,Lost umbrella+Weekend|People hold out a hand, look at it and go on.|a flat grey cloud with many thin short blue drops
Café|c_house|#7a4a2e|#f1e0c0|drink,warm,eat,sweet|Coffee+Street,Coffee+Corner,Coffee+Corner shop,Coffee+Square|One cup, four hours, half a novel.|a small brown café front with a round table and two chairs under an awning
Car|c_ride|#d8382b|#f6f1e6|travel,shelter|Motorway+Commuter,Money+Motorway,Commuter+Loan,Engine+Money,Engine+Parking space,Loan+Motorway|Four empty seats and somebody swearing.|a small round red tin car seen from the side
Excuse|c_talk|#8fae5a|#e8dcc0|excuse|Delay+Office,Delay+Boss,Telephone+Delay,Traffic jam+Office,Traffic jam+Boss,Telephone+Traffic jam,Power cut+Office,Telephone+Flat battery,Flat battery+Boss,Hangover+Office,Engaged+Monday|He says that the tram was late. It is standing right behind him.|a chewed piece of homework paper with a bite out of the corner
Argument|c_talk|#d8452b|#3f6fb0|loud,trouble|Neighbour+Neighbour,Parking space+Neighbour,Couple+Flat-pack shelf,Couple+Remote control,Bicycle+Taxi driver,Opinion+Opinion,Neighbour+Opinion,Politician+Television,Opinion+Couple,Awkward silence+Couple,Debt+Couple,Money+Couple,Pothole+Neighbour,Couple+Engaged,Lawnmower+Neighbour|It started with a hedge. There is no longer a hedge.|two jagged speech bubbles, red and blue, crashing into each other
Headline|c_talk|#f4f0e2|#1f1f24|write,loud|Gossip+Scandal,Scandal+Scandal,Scandal+Journalist,Scandal+Printer,Journalist+Burglary,Journalist+Bank robbery,Journalist+Politician,Journalist+Secret,Journalist+Accident,Protest+Journalist,Journalist+Strike,Journalist+Celebrity,Journalist+Election,Journalist+Minutes|A question. The answer is no.|a folded newspaper front page with a big grey picture of a man with a shocked open mouth
Journalist|c_folk|#a8834f|#f4efe2|write,trouble|Scandal+Telephone,Gossip+Camera,Scandal+Camera|A few quick questions. The third one is the real one.|a woman in a beige coat with a notepad, a pencil behind each ear
Corner|c_street|#8a7f73|#5a6068|travel|Street+Street,Street+Square,Street+Corner shop|Two streets meet here. Neither will give way.|a sharp grey kerb corner with a small blue blank street sign on a pole
Square|c_street|#b9a88f|#e8dcc4|pretty|Asphalt+Crowd,Corner+Corner,Street+Fountain,Street+Forgotten statue,Street+Town hall|A street that sat down.|a round cobbled plaza seen from above with four tiny trees around it
Sausage|c_food|#b0452f|#e08a5a|eat||Ask what is in it and the butcher looks out of the window.|one shiny brown-red sausage with string tied at the ends
Lie|c_talk|#7a4a8a|#e0b03a|excuse,trouble|Excuse+Excuse,Excuse+Secret,Excuse+Boss,Sick day+Boss,Excuse+Politician,Excuse+Couple,Telephone+Sick day|I was on my way over to you.|a small wooden puppet head with a very long nose
Cold coffee|c_food|#7a5a44|#cfc6b8|drink|Coffee+Meeting,Coffee+Small talk,Coffee+Delay,Coffee+Queue,Coffee+Helpline,Coffee+Power cut,Coffee+Another meeting|Somebody will still drink it.|a mug of brown coffee with a skin on top and a dead fly on the rim
Traffic light|c_street|#2b2f33|#e03a2f|light|Street lamp+Car,Electricity+Traffic jam,Traffic jam+Corner,Light bulb+Traffic jam,Corner+Manual,Corner+Police officer,Police officer+Street lamp|It changes by itself now. The man beside it has kept his hats.|a black traffic light with red, yellow and green lamps, the red one glowing
Roundabout|c_street|#4a9a55|#5a6068|travel|Street+Motorway,Motorway+Motorway,Motorway+Square,Motorway+Forgotten statue|One man has been in it since April. He waves.|a round grass island with a grey ring road and one tiny red car on it
Power cut|c_day|#1f2436|#ffd45a|scary,excuse,sleep|Electricity+Electricity,Burst pipe+Electricity,Electricity+Rat,Electricity+Drill,Electricity bill+Debt,Electricity+Strike,Wire+Wire,Rat+Wire,Drill+Wire,Electricity+Neon sign,Electrician+Tower block|Everything went out at once. Everybody knew exactly what to do.|a dark wall socket with a black scorch mark and one curl of smoke
Electricity bill|c_money|#f4e6a0|#e0a020|official,scary|Electricity+Invoice,Electricity+Money,Electricity+Debt,Electricity+Flat,Money+Wire,Flat+Wire,Invoice+Wire|It came the next morning. The form for it had been ready all along.|a folded white bill with a yellow lightning bolt biting into a coin
Debt|c_money|#7a2f2a|#3a3f45|scary,trouble|Loan+Loan,Loan+Sale,Loan+Rent,Loan+Flat,Electricity bill+Rent,Invoice+Invoice,Fine+Fine,Student+Rent,Loan+Small print,Start-up+Start-up,Loan+Start-up|It grows without water.|a small man pulling a huge iron ball on a chain
Bribe|c_money|#c9a35a|#4f8f5a|trouble,money|Money+Politician,Money+Police officer,Money+Traffic warden,Money+Journalist,Money+Secret|There was nothing in the envelope. He counted it twice.|a brown envelope with green banknote corners sticking out, passed under a table edge
Tram|c_ride|#3f7fc0|#f4efe2|travel,shelter|Electricity+Bus,Electricity+Crowd,Electricity+Bus stop,Bus stop+Bus stop,Commuter+Street,Bus stop+Wire,Commuter+Wire|Knows only one way home, and takes it every time.|a blue and cream tram on a short piece of rail with a pole on the roof
Loudspeaker|c_plug|#7a828a|#d8452b|loud,music|Crowd+Radio,Electricity+Concert,Electricity+Protest,Electricity+Opinion,Politician+Square,Opinion+Square,Opinion+Protest,Concert+Wire|The man behind it no longer has to shout. He moves his lips, to keep the job.|a grey horn loudspeaker on a pole with three red sound waves
Parking space|c_street|#5a6068|#ffffff|money,travel|Street+Car,Car+Square,Car+Flat,Car+Office,Asphalt+Square,Asphalt+Manual,Manual+Street,Car+Corner|You saw it first. So did he.|an empty grey rectangle of asphalt marked with thick white lines
Idea|c_talk|#ffd93a|#7fc4e0|light|Light bulb+Meeting,Light bulb+Student,Coffee+Manual,Coffee+Opinion,Manual+Student,Espresso+Student|Brilliant at half past two. Less so at breakfast.|a round bald head with the top open like a teapot lid and golden light shining out
Pothole|c_street|#33373c|#7a6a58|trouble,scary|Asphalt+Drizzle,Street+Drizzle,Asphalt+Bus,Asphalt+Burst pipe|Older than the mayor. Better known.|a jagged dark hole in grey asphalt with a little water in the bottom
Bus stop|c_street|#2f6fb0|#f0c23a|shelter|Street+Queue,Queue+Bus,Street+Bus,Queue+Commuter,Street+Bench|Two minutes. It has been two minutes since ten past.|a small glass bus shelter with a blue roof and a yellow blank sign
Complaint|c_talk|#c4702a|#f1e3c4|loud,trouble,write|Neighbour+Drill,Telephone+Neighbour,Neighbour+Saxophone,Loudspeaker+Neighbour,Neighbour+Concert,Neighbour+Barbecue,Neighbour+Roadworks,Neighbour+Nightclub,Neighbour+Burglar alarm,Commuter+Delay,Neighbour+Rat,Crowd+Delay,Neighbour+Rubbish,Motorway+Neighbour,Neighbour+Modern art,Radio+Radio,Manual+Neighbour,Engaged+Neighbour,Lawnmower+Weekend|To whom it may concern. It will not.|a cream envelope with steam coming out of it and a red angry eyebrow
Neighbour|c_folk|#7fa84a|#8a5a3a|pet,loud,trouble|Gossip+Door,Balcony+Balcony,Small talk+Stairwell,Street+Small talk,Gossip+Stairwell,Gossip+Flat,Gossip+Tower block,Flat+Small talk|Knows your bins better than your name.|a man in a brown dressing gown leaning out of a green door with a newspaper
Helpline|c_talk|#4f8fb0|#e8e2d0|music,sleep|Telephone+Queue,Telephone+Complaint,Telephone+Lift music,Telephone+Waiting room,Telephone+Insurance,Telephone+Bank,Switchboard+Complaint,Switchboard+Queue|You are number forty-one. Your call is important to somebody.|a headset with cobwebs hanging from it
Camera|c_plug|#2b2f33|#c9a35a|shiny||Say cheese. Hold it. Hold it. The cap was on.|a black and brass camera with a big round glass lens
Fine|c_money|#f4e08a|#c4302a|official,trouble|Car+Traffic warden,Parking space+Traffic warden,Car+Parking meter,Form+Police officer,Car+Police officer,Bicycle+Police officer,Telephone+Motorway,Motorway+Camera,Motorway+Police officer,Manual+Police officer,Manual+Traffic warden,Manual+Parking space|Written out while you were looking for change.|a yellow slip of paper tucked under a windscreen wiper
Dark alley|c_street|#2a2f45|#6b5d7a|scary,trouble|Street+Power cut,Corner+Power cut,Street lamp+Power cut,Corner+Rubbish|The quickest way home. So far.|a narrow gap between two tall dark brick walls with a pair of yellow eyes inside
Secret|c_talk|#4a4470|#d9a52e|trouble,scary|Gossip+Promise,Gossip+Dark alley,Gossip+Awkward silence,Lie+Couple|Told to one person at a time.|a small dark blue box with a brass padlock and a light in the keyhole
Commuter|c_folk|#4a5a70|#c9a35a|travel|Crowd+Bus stop,Crowd+Tram,Crowd+Bus,Neighbour+Bus,Tram+Neighbour,Neighbour+Underground,Neighbour+Rush hour,Tram+Suit|Has stood on the same tile for eleven years. His father had it before him.|a grey-coated man with a briefcase asleep standing up, holding a strap
Parking meter|c_plug|#6f7a85|#e0b03a|trouble,scary|Money+Parking space,Parking space+Ticket machine,Street+Ticket machine,Car+Ticket machine|You were gone four minutes. It was counting.|a grey parking meter on a pole with a dome and a small red flag up
Hot dog|c_food|#c9502f|#f0c23a|eat,warm|Sausage+Sandwich,Sausage+Food truck,Sausage+Takeaway,Corner+Sausage|A meal with one hand. The other holds your tie.|a hot dog in a bun with a zigzag of yellow mustard
Ticket machine|c_plug|#3f7fb0|#f0c23a|trouble,money|Electricity+Queue,Money+Tram,Cash machine+Underground,Money+Underground,Money+Bus,Manual+Queue,Manual+Tram|Takes your note, thinks about it, gives it back.|a blue box machine on a post with a yellow slip of paper sticking out
Neon sign|c_plug|#ff5a3a|#3fd0c0|light,pretty,shiny,loud|Electricity+Bar,Bar+Wire,Café+Wire,Corner shop+Wire,Nightclub+Wire|One letter is out. Now it says something else.|a glowing orange and turquoise neon tube shaped like a cocktail glass
Espresso|c_food|#3a2116|#d9a86a|drink,warm,heal|Coffee+Coffee,Coffee+Deadline,Coffee+Barista,Coffee+Rush hour,Coffee+Coffee machine,Coffee+Monday,Coffee+Commuter,Coffee+Restaurant|You can hear the wallpaper.|a very small white cup of black coffee, rattling, with wide steam
Loan|c_money|#4f8f6a|#e0b03a|money|Form+Bank,Money+Bank,Bank+Couple,Bank+Student,Bank+Flat,Money+Promise,Money+Neighbour,Form+Banker,Car+Bank,Bank+Start-up|The bank believes in you, with interest.|a hand giving a green banknote that has a long string tied to it
Bus|c_ride|#d6452f|#f1d36a|travel,shelter|Crowd+Car,Car+Bus stop,Motorway+Bus stop,Motorway+Tram,Crowd+Taxi,Bus stop+Engine,Engine+Queue,Engine+Timetable|It goes places now. The hen has moved up to the front, to see.|a red city bus with a row of round heads in the windows
Dandelion|c_street|#ffd02e|#4f9a3a|pretty,pet|Asphalt+Park,Drizzle+Park,Asphalt+Potted plant,Drizzle+Pothole|Went straight through the asphalt. Did not apply.|one yellow dandelion growing up through a crack in grey asphalt
Small print|c_office|#d8d2c0|#6f7a85|write,scary|Contract+Contract,Contract+Insurance,Contract+Bank,Lie+Contract|See section 14, which refers to section 14.|a magnifying glass over a sheet of tiny grey dots, a flea running away with one
Delay|c_day|#8a93a0|#e0b03a|excuse,trouble|Power cut+Tram,Traffic jam+Bus,Bus+Bus,Power cut+Underground,Traffic jam+Tram,Bus+Strike,Tram+Strike,Bus+Roadworks,Pothole+Bus,Tram+Monday,Bus stop+Tram,Tram+Underground,Electrician+Monday|The seven o'clock is now the nine o'clock. The nine o'clock is a rumour.|a hanging station clock with a snail crawling over its face
Corner shop|c_house|#3f8a4a|#e8453a|eat,drink,sweet,clean|Money+Corner,Corner+Sale,Corner+Supermarket|Sells milk, string and batteries. Knows who buys what.|a tiny corner shop with a green striped awning and boxes of fruit outside
Awkward silence|c_talk|#b0b8bd|#6f8290|scary,sleep|Small talk+Small talk,Lift+Colleague,Lift+Boss,Small talk+Waiting room,Small talk+Lift,Crowd+Lift,Small talk+Tram,Small talk+Bus|Between the second floor and the ninth.|two people looking at their own shoes, a tiny tumbleweed between them
Promise|c_talk|#e0b03a|#f4efe2|excuse|Politician+Election,Pothole+Politician,Loudspeaker+Politician,Telephone+Plumber,Burst pipe+Landlord,Lie+Politician|Sometime between eight and four.|a raised hand with two fingers crossed behind a little ribbon rosette
Contract|c_office|#f4efe0|#22262b|official,write|Form+Landlord,Form+Boss,Form+Pen on a chain,Form+Flat,Form+Loan,Form+Small print,Landlord+Manual,Boss+Manual|Sign here, here, and where your hand is shaking.|a long white document with grey lines and an elegant fountain pen on it
Accident|c_day|#d9483a|#5a84b8|trouble,loud,scary,excuse|Bicycle+Beer,Moped+Pothole,Beer+Engine,Engine+Pothole,Engine+Roundabout,Corner+Engine,Car+Moped,Moped+Tram,Beer+Moped,Moped+Tourist|Nobody was hurt. Both of them had right of way.|two tin cars nose to nose, red and blue, bonnets crumpled, one loose wheel rolling away
Lost umbrella|c_home|#22262b|#a9703f|shelter,pretty|Drizzle+Bus,Drizzle+Taxi,Drizzle+Tram,Drizzle+Underground,Drizzle+Commuter,Drizzle+Bus stop|It is on the number nine. The hen has got used to it.|a folded black umbrella with a curved wooden handle on an empty red seat
Paperwork|c_office|#f4efe0|#a89a7a|write,official,sleep|Form+Form,Form+Printer,Form+Committee,Form+Contract,Minutes+Office|The bottom sheet is warm. Something has moved in.|a tall leaning stack of white papers with a coffee mug on top
Roadworks|c_street|#f28a22|#f4f0e6|build,trouble,excuse,loud|Asphalt+Drill,Street+Drill,Asphalt+Pothole,Street+Pothole,Motorway+Pothole,Drill+Engine|Five men and one spade. They take turns looking at it.|an orange and white striped barrier in front of a small heap of earth with a spade
Saxophone|c_show|#d9a02e|#a86a1a|music,loud,shiny,pretty||Always sounds as if it has just been left.|a golden saxophone with a curved neck
Concert|c_show|#c4502f|#f4d35a|music,loud,pretty|Crowd+Saxophone,Crowd+Jazz,Loudspeaker+Jazz,Crowd+Loudspeaker,Loudspeaker+Busker,Park+Jazz,Crowd+Busker,Duet+Crowd|The tallest man in the city has the seat in front of you.|a small stage with red curtains, two spotlights and raised hands in front
Parade|c_day|#e0b02e|#3f7fc0|loud,pretty,music|Street+Protest,Street+Dance,Protest+Jazz,Crowd+Permit,Street+Concert|A traffic jam with permission.|a tall drum major in a blue uniform with a gold baton and streamers
Bank|c_house|#b9b2a0|#4f8f5a|money,official|Money+Money,Money+Skyscraper,Money+Pen on a chain,Manual+Money|Looks after your money until you need it.|a small stone building with four columns and a round green coin above the door
CCTV|c_plug|#d6dade|#22262b|scary|Camera+Wire,Camera+Electricity,Camera+Electrician|It got a very good picture of his hood.|a white security camera on a wall bracket with one red dot
Car park|c_house|#8a9096|#f0c23a|scary,shelter|Parking space+Parking space,Parking space+Tower block,Car+Tower block,Car+Supermarket,Asphalt+Tower block,Car+Park|The cars stand exactly as they do in the drawing. One of them is upside down.|a concrete multi-storey car park with ramps and small colourful cars on each floor
Socket|c_home|#f3efe4|#8b98a5|sleep|Flat+Light bulb,Tower block+Light bulb,Radio+Flat,Flat+Flat battery,Café+Flat battery,Flat+Electrician|Two holes in the wall. There is somebody at home now.|a white wall socket with two round holes on a piece of striped wallpaper, a brown plug hanging beside it
Apology|c_talk|#7fae9a|#d8453a|heal|Complaint+Helpline,Complaint+Restaurant,Scandal+Politician,Loudspeaker+Delay,Telephone+Hangover,Delay+Timetable|Ready-made. There is a gap in it where you write what for.|a small bunch of tired petrol station flowers with the wrapping still on
Food truck|c_ride|#3fa08a|#f0c23a|eat,travel,warm|Engine+Sausage,Engine+Kebab,Engine+Hot dog,Engine+Kebab pizza|A restaurant that can leave before you complain.|a turquoise van with an open hatch, a striped awning and a giant sausage on the roof
Wrong number|c_talk|#2f7f8a|#f1e3c4|pet,excuse|Telephone+Apology,Telephone+Awkward silence,Telephone+Pensioner,Telephone+Beer|She was very nice about it. They talked for an hour.|an old teal telephone receiver lying off the hook with a long tangled cord and a puzzled face on the earpiece
Pen on a chain|c_office|#2f4f9a|#c9cfd6|write,official|Form+Post office|They will lend you a million. The pen stays here.|a cheap blue ballpoint pen fastened to a desk with a heavy iron chain
Strike|c_day|#c43a2f|#e6d3a8|excuse,loud|Protest+Boss,Protest+Office,Protest+Colleague,Money+Protest,Crowd+Boss|You only notice who does the work when they sit down.|a burning oil barrel with three pairs of hands warming over it
Traffic warden|c_folk|#4f7a5a|#f0c23a|scary,official,trouble|Parking space+Police officer,Parking meter+Police officer,Street+Fine,Parking space+Fine,Car+Fine|Was behind that tree the whole time.|a thin man in a green uniform with a cap, writing on a small yellow pad
Photo|c_show|#e8e2d0|#5f8fb8|pretty|Camera+Tourist,Neighbour+Camera,Camera+Couple,Square+Camera,Camera+Celebrity,Camera+Forgotten statue,Camera+Fountain,Camera+Pensioner,CCTV+Celebrity|Twelve were taken. Your mother framed the one where you blinked.|a white-framed snapshot of three people, one with eyes closed
Opinion|c_talk|#d8742b|#3f4a5a|loud,trouble|Gossip+Taxi driver,Politician+Taxi driver,Roadworks+Pensioner,Headline+Neighbour,Modern art+Pensioner,Taxi driver+Modern art,Headline+Pensioner,Small talk+Beer,Gossip+Pensioner|Free, and there is more where that came from.|an orange megaphone made out of a rolled up newspaper
Rush hour|c_day|#e08a2e|#3f4a5a|loud,travel,scary|Commuter+Commuter,Crowd+Commuter,Crowd+Underground,Commuter+Underground,Commuter+Monday,Tram+Commuter,Commuter+Bus,Crowd+Crowd,Engine+Commuter,Crowd+Engine,Crowd+Traffic light,Commuter+Timetable|Lasts three. Nobody rushes.|a round station clock with a squash of hats and briefcases under it
Nightclub|c_house|#3a2a6a|#3fd0c0|loud,scary,music|Bar+Dance,Crowd+Bar,Loudspeaker+Bar,Queue+Bar,Neon sign+Dance,Queue+Neon sign,Crowd+Neon sign,Concert+Bar|Not in those shoes.|a dark purple doorway with a velvet rope and turquoise light beams inside
Suit|c_home|#3f4a5f|#c43a2f|warm,shiny|Laundry+Office,Laundry+Banker,Laundry+Politician,Commuter+Laundry,Boss+Laundry|For weddings, funerals and the bank.|a dark blue suit jacket with a red tie on a wooden hanger
Celebrity|c_folk|#e0b03a|#22262b|pretty,shiny,loud|Crowd+Camera,Headline+Film,Camera+Nightclub,Headline+Photo|His grandfather was on the television. He has inherited the sunglasses.|a man in a gold jacket, huge dark glasses and an enormous hat
Politician|c_folk|#3f5fa0|#e8e2d0|loud,trouble,official|Scandal+Suit,Promise+Suit,Promise+Promise,Lie+Promise,Suit+Town hall|Shakes your hand while looking for the next one.|a man in a blue suit with a rosette, waving, with a very wide smile
Park|c_street|#4f9f4f|#8a5a34|pretty,heal,sleep|Dandelion+Dandelion,Square+Potted plant,Square+Bench,Dandelion+Bench,Dandelion+Fountain,Square+Dandelion,Dandelion+Street,Square+Square|The city has been told to breathe here.|a round green lawn with one tree and a curved path
Town hall|c_house|#c4a87a|#4f8a7a|official|Queue+Form,Square+Committee,Politician+Office|Open Wednesdays, ten to ten past ten.|a yellow stone building with a green clock tower and a flag
Out of order|c_office|#f4d35a|#c4302a|excuse,trouble|Lift+Monday,Monday+Escalator,Vending machine+Monday,Power cut+Vending machine,Power cut+Ticket machine,Coffee machine+Monday,Printer+Paper jam,Ticket machine+Monday|A man has been sent for. This was in June.|a yellow blank card hanging crookedly from a string, crossed by red tape
Jazz|c_show|#3a4a8a|#d9a02e|music|Saxophone+Bar,Café+Saxophone,Saxophone+Saxophone,Street lamp+Saxophone,Saxophone+Nightclub,Saxophone+Busker|If you make the same mistake twice, it is the tune.|a blue double bass wearing a black hat and dark round glasses
Taxi|c_ride|#f5c021|#22262b|travel,shelter|Money+Car,Car+Tourist,Car+Taxi driver,Small talk+Car,Car+Nightclub,Engine+Taxi driver,Engine+Tourist|Free until you raise your hand.|a yellow taxi with a checkered stripe and a lit lamp on the roof
Sale|c_money|#d8302b|#ffffff|trouble,money,loud|Queue+Corner shop,Queue+Supermarket,Crowd+Supermarket|Nine tins, half price. They have been half price since the Saturday.|a red price tag with a string and a pair of scissors cutting it in half
Bicycle|c_ride|#2f9a7a|#22262b|travel,heal|Traffic jam+Commuter,Car+Student,Commuter+Strike|The only thing in the street that gets anywhere. People shake their heads at it.|a green bicycle with a front basket seen from the side
Rubbish|c_street|#3a3f45|#8fae3a|trouble|Crowd+Takeaway,Street+Takeaway,Square+Takeaway,Park+Takeaway,Street+Sofa,Street+Moving box,Crowd+Park|It was somebody's favourite, for six minutes.|a full black rubbish bag, tied, with a banana skin on top
Flat|c_house|#c9834f|#7fb0d8|shelter,warm|Neighbour+Door,Tower block+Door,Moving box+Door,Loan+Couple|Bright, says the advert. For once it is.|a cutaway cube room with one window, one lamp and one chair
Barista|c_folk|#6a4630|#8fae9a|drink,warm|Coffee+Student,Coffee+Artist,Café+Student,Coffee machine+Student,Coffee+Café|Has drawn a leaf in it. You will never be as calm as he is.|a bearded man in a brown apron pouring milk into a cup from a great height
Burglar|c_folk|#22262b|#e8e2d0|scary,trouble||Wipes his feet. He was brought up properly.|a man in a striped jumper and black eye mask with a sack over his shoulder
Magnet|c_plug|#c9252d|#c3ced8|build,shiny|Tourist+Money,Tourist+Corner shop,Tourist+Forgotten statue|It says Greetings from the City, and it holds up a shopping list. Put two of them together and they turn their backs.|a red horseshoe magnet with silver tips and two small nails hanging from it
Couple|c_folk|#b0454a|#4a6a9a|pet,pretty|Blind date+Bench,Blind date+Cinema,Small talk+Blind date,Blind date+Dance,Blind date+Telephone,Blind date+Duet|They walk side by side on a narrow pavement. You walk in the road.|two people sharing one very long striped scarf
Blind date|c_day|#c43a45|#f1e0c0|scary|Wrong number+Restaurant,Café+Wrong number,Bar+Wrong number,Cinema+Wrong number,Small talk+Wrong number|He looks like his photo. The photo is of his grandfather.|a tiny restaurant table with one red rose, one candle and two very straight chairs
Insurance|c_money|#3f6fb0|#f1f4f5|official,money|Money+Burst pipe,Form+Burst pipe,Money+Burglary,Form+Burglary,Money+Accident,Form+Accident,Accident+Invoice|Covers everything up to the point where it happens.|a blue umbrella full of holes held over a small house
Tower block|c_house|#a89f92|#6f8fa8|shelter,scary|Flat+Flat,Crowd+Flat,Flat+Lift,Neighbour+Flat,Crowd+Neighbour|Ninety families, and one of them has a drill.|a plain grey apartment block with rows of small lit windows
Police officer|c_folk|#2f4f8a|#d9a52e|scary,official,loud|Telephone+Burglary,Telephone+Bank robbery,Telephone+Burglar alarm,Argument+Nightclub,Street+Burglar alarm,Complaint+Nightclub,Manual+Burglar,Argument+Street,Manual+Protest,Argument+Square|Good evening, he says. You confess.|a policeman in a dark blue uniform with a gold badge and a raised white glove
Laundry|c_home|#7fb0d8|#f4efe2|clean|Coffee+Suit,Hot dog+Suit,Suit+Kebab,Flat+Student,Suit+Pigeon,Flat+Weekend,Balcony+Suit|There is a chair for the half clean ones. Everybody has the chair.|a wicker basket overflowing with blue and white clothes, one sleeve hanging out
Stamp|c_office|#8a4a2a|#c43a2f|official,write|Form+Office,Form+Town hall,Paperwork+Office,Paperwork+Town hall|The most powerful piece of rubber in the city.|a wooden rubber stamp with a round knob beside a red ink pad
Taxi driver|c_folk|#c9a02e|#5a4636|travel,loud|Opinion+Taxi,Small talk+Taxi,Gossip+Taxi,Argument+Taxi,Money+Taxi|Would have fixed the whole city by now, if it were not for the fares.|a man with a moustache and flat cap leaning out of a yellow car window
Bar|c_house|#5a2f3a|#e0a02e|drink,booze,music|Café+Neon sign,Crowd+Beer,Café+Beer|Everybody here is on the way home.|a dark wooden bar counter with two stools and a shelf of glowing bottles
Drill|c_plug|#f0a020|#3a3f45|loud,build,trouble,scary|Neighbour+Weekend,Electricity+Allen key,Weekend+Flat-pack shelf,Neighbour+Flat-pack shelf,Allen key+Wire|He has been putting up one shelf since the spring.|an orange electric drill with a grey bit and a dust cloud
Coffee machine|c_plug|#a83a2f|#c9cfd6|drink,warm,loud|Coffee+Office,Electricity+Coffee,Coffee+Vending machine,Barista+Office,Coffee+Wire|Ready in four minutes. That is not long enough to decide anything.|a shiny red coffee machine with a handle, a dial and a cup under the spout
Busker|c_folk|#a8623a|#4f8f8a|music,loud|Street+Saxophone,Square+Saxophone,Saxophone+Underground,Corner+Saxophone,Street+Jazz,Jazz+Underground|Knows four songs. You walk past in one of them.|a man in a patched coat playing with an open instrument case full of coins at his feet
Pigeon|c_street|#8b93a3|#5fa88a|pet,trouble|Square+Crumbs,Street+Crumbs,Park+Crumbs,Crumbs+Bench,Sandwich+Bench,Crumbs+Balcony,Square+Sandwich,Park+Sandwich,Square+Hot dog,Park+Square|Could fly anywhere. Walks here.|a plump grey pigeon with a green shimmering neck, one foot raised
Supermarket|c_house|#e0542b|#f1f4f5|eat,drink,sweet,clean|Corner shop+Corner shop,Corner shop+Car park,Crowd+Corner shop|You came for milk. You have a tent.|a wide low shop building with sliding doors and a full wire trolley in front
Student|c_folk|#6a8a5a|#c4702a|sleep,pet|Loan+Takeaway,Debt+Takeaway,Hangover+Deadline,Coffee+Loan,Coffee+Paperwork|Is writing about hunger. From memory.|a boy with messy hair and a big scarf, carrying books and a pot of noodles
Election|c_day|#3f6fb0|#c43a2f|trouble,official|Politician+Politician,Form+Politician,Promise+Politician,Crowd+Promise,Politician+Door,Doorbell+Politician|Everybody won, if you ask them.|a wooden ballot box with a folded white paper halfway into the slot
Film|c_show|#2b2f33|#d6dade|sleep,pretty|Camera+Television,Camera+Cinema,Camera+Getaway car,Idea+Camera|He runs through the whole city to say one sentence.|a silver film reel with a strip of black film curling out
Lift|c_ride|#b8bfc6|#d9a52e|travel,scary|Neighbour+Awkward silence,Crowd+Awkward silence,Electricity+Tower block,Electricity+Skyscraper,Stairwell+Tower block,Skyscraper+Stairwell,Tower block+Wire,Skyscraper+Wire|All eyes on the numbers, as if there will be a test.|open steel lift doors with a brass frame and a yellow lit cabin inside
Vending machine|c_plug|#c4392f|#7fd0e0|eat,drink,sweet,light|Electricity+Corner shop,Electricity+Sandwich,Sandwich+Wire,Supermarket+Wire|You can see it. You have paid for it. It is leaning on the glass.|a red vending machine with a glass front and rows of colourful snacks
Hangover|c_day|#8fa07a|#cfd6c0|sleep,excuse|Beer+Beer,Monday+Beer,Nightclub+Beer,Bar+Beer,Beer+Weekend|The curtains are very loud today.|a greenish round head with an ice bag on top and a glass of fizzing water
Artist|c_folk|#4a6a9a|#f28a22|pretty|Idea+Student,Graffiti+Gallery,Café+Idea|Is working on something. Do not ask what. He will answer.|a thin man in a paint-stained blue smock and beret holding a brush at arm's length
Permit|c_office|#e8dcb8|#c4302a|official,build|Form+Stamp,Paperwork+Stamp,Town hall+Stamp,Protest+Stamp|You may. On Tuesdays. Quietly.|a rolled certificate with a big red wax seal and a ribbon
Monday|c_day|#6b7685|#c43a2f|trouble,scary,sleep||It was here last week.|a grey wall calendar with one red square and a drooping corner
Tourist|c_folk|#4fa3c0|#f0c23a|travel,money|Crowd+Suitcase,Street+Suitcase,Crowd+Hotel,Crowd+Fountain,Crowd+Forgotten statue,Camera+Bus|It is his turn this week. He stands in the way and looks up.|a man in a short sleeved shirt and a straw hat with an empty camera strap, holding a large map upside down
Copper|c_plug|#c8703a|#8a4a22|shiny,money|Burglar+Tram,Burglar+Underground,Burglar+Lift,Burglar+Socket|Red, soft, and gone by morning if you leave it out.|a neat coil of thick shiny red-brown copper wire tied with a bit of string
Wire|c_plug|#1d2430|#c8703a|build,light|Electricity+Copper,Electricity+Socket,Copper+Electrician|It goes in at one end and comes out at the other. Nobody has seen it on the way.|a black cable on a wooden drum with two bright copper ends sticking out
Kebab|c_food|#a9582f|#e8d3a0|eat,warm|Food truck+Nightclub,Sausage+Beer,Nightclub+Sausage|A decision that is only made after two in the morning.|a vertical spit of brown meat with a flatbread wrap leaning on it
Banker|c_folk|#2f3a4f|#5a9a5a|money,scary|Bank+Suit,Money+Suit,Suit+Prison,Bank+Boss,Suit+Burglar,Bank+Commuter|Smiles with his mouth closed. He is counting.|a slim man in a pinstriped suit with a green tie and a tiny safe under his arm
Moving box|c_home|#c79a62|#8a6236|build,travel|Flat+Rent,Argument+Flat,Argument+Couple|On the lid it says kitchen. In it are books and one fork.|an open brown cardboard box with a lamp and a teddy bear sticking up
Bank robbery|c_day|#3f7a4a|#22262b|money,trouble,scary|Bank+Burglar,Cash machine+Burglar,Burglar+Banker,Bank+Burglary|Everybody down. One woman asked if she could keep her place in the queue.|a cloth sack bursting with green banknotes beside a black eye mask
Telephone|c_plug|#1d2430|#d9a02e|loud,pet||You speak into one end, and somebody far away stops what they were doing.|an old black table telephone with a round dial, the receiver lying on top and a curly cord
Office|c_house|#8fa3b5|#e8dcc4|sleep|Commuter+Lift,Commuter+Skyscraper,Crowd+Skyscraper,Paperwork+Skyscraper,Commuter+Paperwork,Paperwork+Tower block,Boss+Flat,Paperwork+Paperwork|People go there every day to answer people who go there every day.|a row of small grey desks with partition walls and one lit lamp
Deadline|c_day|#c4302a|#22262b|scary|Monday+Boss,Contract+Monday,Promise+Monday|It was set by somebody who left at three.|a red alarm clock with a lit fuse coming out of the top
Lift music|c_show|#c9d2b8|#a8b0b8|music,sleep|Saxophone+Lift,Jazz+Lift,Lift+Radio,Jazz+Supermarket,Jazz+Waiting room,Helpline+Jazz,Duet+Lift|Nobody wrote it. It has always been on.|a small beige wall speaker with a yawning music note floating out
Barbecue|c_home|#2b2f33|#e8542b|warm,eat,hot,trouble|Sausage+Balcony,Sausage+Park,Sausage+Weekend,Park+Weekend,Petrol+Sausage,Balcony+Petrol|The whole stairwell knows what you are having.|a round black kettle barbecue with glowing coals and three sausages
Dance|c_show|#c43a4a|#f4d35a|loud,pretty,heal|Jazz+Couple,Couple+Old record,Concert+Couple,Crowd+Nightclub,Nightclub+Couple,Loudspeaker+Old record,Duet+Couple,Couple+Radio|He knows one move. It is mostly elbows.|a couple mid-swing, her red skirt flying and his foot on hers
Ambulance|c_ride|#f6f6f2|#e0392f|heal,loud,travel|Doctor+Engine,Engine+Hospital,Accident+Engine,Doctor+Moped|The only car people are glad to let past.|a white ambulance with a red stripe and a blue lamp on the roof
Post office|c_house|#d8382b|#f0c23a|official,write|Queue+Stamp,Corner shop+Stamp,Stamp+Moving box,Stamp+Office|You were at home all day. The note says you were out.|a red letter box with a yellow horn emblem in front of a small counter window
Rat|c_street|#7a6f69|#e0b0a0|scary,pet,trouble|Rubbish+Rubbish,Rubbish+Underground,Dark alley+Rubbish,Rubbish+Tunnel,Street+Rubbish,Dark alley+Crumbs|Never more than two metres away. Hello.|a grey-brown rat sitting up with a slice of cheese in its paws
Radio|c_plug|#b0573a|#f1e3c4|loud,pet,sleep|Electricity+Jazz,Car+Jazz,Jazz+Taxi,Jazz+Wire,Headline+Loudspeaker|It hisses. The old ones say that this is how it used to begin.|a small red table radio with a round cream dial and one antenna
Skyscraper|c_house|#5f8fb8|#c9dbe6|scary,shiny|Lift+Office,Lift+Tower block,Tower block+Tower block|From the top you can see two other cities. There is no light in them.|a tall slim blue glass tower with a spire and a small cloud at the top
Television|c_plug|#5a4636|#7fc4e0|light,loud,sleep|Electricity+Film,Electricity+Cinema,Cinema+Sofa,Flat+Cinema,Film+Sofa,Camera+Radio,Sofa+Sofa,Cinema+Wire|It snows on all two hundred channels. They have never been so happy.|a small old wooden television with a rounded blue screen and two antennas
Takeaway|c_food|#f1ead6|#c43a2f|eat,warm|Telephone+Flat,Telephone+Sofa,Telephone+Restaurant,Kebab pizza+Telephone,Flat+Kebab pizza,Moped+Kebab pizza,Moped+Restaurant,Doorbell+Kebab pizza|Ordered for two, so they would not think he was alone.|a white folded food carton with a wire handle and two chopsticks
Lost property|c_house|#7a6a8a|#d9a52e|shelter|Lost umbrella+Lost umbrella,Lost umbrella+Underground,Lost umbrella+Office,Underground+Suitcase,Bus+Suitcase|Forty umbrellas, a trombone and one set of teeth.|a wooden shelf crammed with umbrellas, a trombone, a hat and a set of false teeth
Forgotten statue|c_street|#6f9a86|#4a5f58|scary,pretty|Square+Pigeon,Politician+Pigeon,Park+Pigeon|The plate says that he did something important. It does not say what.|a green bronze statue of a man in a long coat pointing, a pigeon on his head
Colleague|c_folk|#5f8fa8|#e0b03a|pet|Neighbour+Office,Commuter+Office,Gossip+Office,Gossip+Coffee machine|You have spent more time with him than with your mother.|a smiling man in a yellow tie holding two mugs at a desk partition
Blues|c_show|#2f4f8f|#c9a35a|music,sleep,pretty|Saxophone+Monday,Saxophone+Hangover,Jazz+Monday,Jazz+Hangover,Drizzle+Jazz,Duet+Monday|He woke up this morning. That was the first problem.|a blue harmonica with a single tear and a bent hat on top
Modern art|c_show|#f0c23a|#d8302b|pretty,money|Idea+Rubbish,Rubbish+Artist,Idea+Artist,Artist+Gallery|The cleaner threw it out on Tuesday. She was very thorough.|a banana skin on a white pedestal with a small gold frame around it
Stairwell|c_house|#b8a890|#7a5f48|shelter,scary|Power cut+Lift,Out of order+Lift,Power cut+Tower block,Power cut+Escalator,Queue+Lift|Smells of other people's onions.|a spiral of beige stairs with a brown handrail seen from above
Invoice|c_money|#f1ead6|#5a7a9a|official,write|Money+Plumber,Form+Plumber,Money+Doctor,Money+Consultant,Consultant+Meeting,Electrician+Money|One hour for the work. Three for the form.|a long curling white bill with a little hammer lying on it
Consultant|c_folk|#4a5a6a|#d9c27a|money,trouble|Opinion+Suit,Idea+Suit,Idea+Invoice,Money+Opinion,Money+Start-up,Start-up+Suit|Nobody can say who sent for him. He has the desk by the window.|a man in a light grey suit pointing at a board with one arrow, two watches on his wrist
Engine|c_ride|#8b98a5|#c9252d|loud,travel,hot||A great many small bangs, one after the other, all going the same way.|a compact car engine with silver cylinders, a red fan belt and two small puffs of smoke
Burglary|c_day|#4a4f6a|#d9a52e|trouble,scary,excuse|Flat+Burglar,Burglar+Door,Burglar+Tower block,Money+Burglar,Burglar+Office,Burglar+Hotel,Corner shop+Burglar,Bicycle+Burglar|They took everything of value. It took them two minutes.|an open drawer turned upside down with one sock and a broken lock
Burst pipe|c_day|#4fa3d8|#b06a3a|trouble,excuse|Flat+Drill,Tower block+Drill,Basement+Drill,Drill+Hotel|He only wanted to hang a picture.|a copper pipe with a crack and water spraying out in three jets
Beer|c_food|#e0a02e|#ffffff|drink,booze,sleep|Money+Bar,Bar+Colleague,Commuter+Bar,Bar+Student|Just the one, he told the dog.|a tall glass of golden beer with thick white foam
Sandwich|c_food|#e0b878|#6fae4a|eat|Commuter+Corner shop,Commuter+Supermarket,Commuter+Takeaway,Takeaway+Meeting|All the filling is at the end they show you.|a triangle sandwich with lettuce and cheese in a clear wedge packet
Cinema|c_house|#a82a2a|#f4d35a|sleep|Crowd+Television,Crowd+Film,Neon sign+Film,Film+Square|Two hundred strangers sitting in the dark, and one of them has crisps.|a red theatre front with a curved canopy of yellow light bulbs
Printer|c_plug|#c9cdd0|#3f4a5a|write,loud|Electricity+Office,Office+Paper jam,Electricity+Paperwork,Manual+Office,Paperwork+Wire|The paper comes out with something on it. They have had to start reading it.|a grey office printer with a sheet sticking out like a tongue and a red blinking lamp
Graffiti|c_show|#3fae5a|#e0542b|pretty,trouble,write|Street+Artist,Artist+Underground,Tram+Artist,Artist+Tunnel,Dark alley+Artist|Somebody writes on a shop window over there. From the inside.|a brick wall with a bold green and orange swirl and a dripping spray can
Meeting|c_office|#8a6a4a|#c9d2d9|sleep,official|Small talk+Office,Idea+Office,Crowd+Office,Awkward silence+Office,Colleague+Colleague,Coffee+Boss,Office+Boss,Monday+Office,Colleague+Boss,Crowd+Idea,Crowd+Form|It says in the manual how one is started. It does not say how one is stopped.|an oval brown table seen from above with six chairs and one tired biscuit plate
Restaurant|c_house|#8a2f2a|#f4efe2|eat,warm,drink|Money+Takeaway,Café+Takeaway,Café+Money,Café+Suit,Banker+Café|The menu has adjectives. They are charged separately.|a silver dome lifted over a tiny pea on a very large plate
Petrol|c_ride|#c9252d|#ffd23a|travel,hot,trouble|Motorway+Corner shop,Motorway+Supermarket|There was a finger of it left in the tank. It smells of going somewhere.|a red metal jerrycan with a yellow stripe and one drop at the spout
Paper jam|c_office|#d6dade|#c4302a|trouble,excuse|Deadline+Printer,Paperwork+Printer,Monday+Printer,Contract+Printer|The manual says to open flap C. There was no flap C, so they have put one in.|a sheet of paper crumpled like an accordion sticking out of grey rollers
Crumbs|c_food|#d8a862|#a87a3a|eat|Sandwich+Sofa,Suit+Sandwich|What remains of lunch. Two pigeons have been informed.|a small scatter of golden crumbs with one ant carrying the largest
Potted plant|c_home|#4f9a4a|#b8653f|pretty,pet|Dandelion+Office,Dandelion+Flat,Dandelion+Balcony,Park+Office|Lives on cold coffee and neglect.|a slightly drooping green rubber plant in a brown pot
Burglar alarm|c_plug|#d8382b|#f4f0e6|loud,trouble,scary|Electricity+Burglar,Electricity+Burglary,Burglar+Wire,Bank+Wire,Burglar+Doorbell|The whole street woke up, sighed and turned over.|a red alarm bell box on a wall with a flashing blue lamp
Tunnel|c_street|#6a6f76|#1f2226|travel,scary,shelter|Motorway+Drill,Motorway+Underground,Drill+Underground,Roadworks+Underground|Hold your breath until the other end. You are fifty-two.|a stone tunnel mouth with a black hole and two small headlights inside
Getaway car|c_ride|#2b2f3a|#c43a2f|travel,trouble,shelter|Burglar+Engine,Bank robbery+Engine,Burglary+Engine,Burglar+Moped|It waited an hour outside the wrong bank.|a black car speeding, one door open, a banknote flying out
Sick day|c_day|#d8b04a|#f4efe2|sleep,excuse,heal|Telephone+Monday,Monday+Doctor,Monday+Answering machine|The cough was good. The seagulls were a mistake.|a thermometer beside a telephone receiver and a crumpled handkerchief
Loophole|c_office|#c9b98f|#7fd0c0|official,excuse||Big enough for one man and his accountant.|a stiff legal document with a round hole in it and a tiny man climbing through
Rubbish truck|c_ride|#4f8f3f|#f28a22|clean,loud|Car+Rubbish,Bus+Rubbish,Rubbish+Monday,Engine+Rubbish|Five in the morning. Reversing. All the way.|a green rubbish truck with an open back and an orange lamp
Remote control|c_home|#2b2f33|#c43a2f|trouble,sleep|Television+Sofa,Argument+Television,Manual+Television|Found. There was a truce for one evening.|a black remote control with colourful buttons and tape over the battery lid
Sofa|c_home|#b0573a|#7a3f2a|sleep,warm|Flat+Television,Flat+Couple,Couple+Television|You sat down to take your shoes off. That was at six.|a plump rust red three-seat sofa with a dent in one cushion
Hospital|c_house|#f1f4f5|#d8382b|heal,scary|Doctor+Doctor,Accident+Ambulance,Accident+Doctor,Accident+Waiting room,Ambulance+Waiting room|Follow the blue line. It goes to the car park.|a white building with a red cross on the front and many windows
Prison|c_house|#7a7f85|#3a3f45|shelter,scary,sleep|Burglar+Police officer,Police officer+Getaway car,Police officer+Bank robbery|Small, central, no pets. The rent is very reasonable.|a square grey building with one barred window and two hands holding the bars
Laundered money|c_money|#8fd0b0|#7fb0d8|clean,money|Money+Washing machine,Bribe+Washing machine,Banker+Washing machine|Forty degrees, gentle spin. No questions.|three green banknotes hanging from a washing line with wooden pegs, dripping
Doorbell|c_plug|#d9a02e|#f3efe4|loud,pet|Electricity+Door,Wire+Door,Door+Electrician|The first night it rang, the whole street came out to see who it was.|a round brass doorbell with a white button and two small brass bells above it
Electrician|c_folk|#3f6fb0|#ffd23a|build,light|Electricity+Plumber,Wire+Plumber,Power cut+Telephone,Electricity+Student|Knows which of them is the red one. Hopes so, at any rate.|a man in blue overalls and thick yellow rubber gloves whose hair stands straight up
Another meeting|c_office|#9a7a5a|#7f8a95|sleep|Meeting+Meeting,Meeting+Boss,Idea+Meeting,Colleague+Meeting,Committee+Committee,Meeting+Committee,Monday+Meeting,Boss+Minutes|To agree on what was said in the first one.|two identical small oval tables stacked on top of each other, chairs and all
Switchboard|c_talk|#7a4a2a|#d9a02e|loud,build|Telephone+Wire,Telephone+Office,Telephone+Tower block,Telephone+Skyscraper|Four hundred holes and a handful of cords. Somebody has to decide who gets to talk to whom.|a brown wooden telephone switchboard full of small round holes with a few red cords plugged in
Gallery|c_house|#f4f4f0|#c43a2f|pretty|Crowd+Modern art,Tourist+Modern art,Banker+Modern art|A man has been admiring the wall socket for some time. It is not for sale.|a white empty wall with a gold frame around a fire extinguisher
Committee|c_office|#7a6a55|#c9b98f|official,sleep|Form+Meeting,Paperwork+Meeting,Stamp+Meeting,Neighbour+Meeting,Crowd+Paperwork,Meeting+Town hall|Seven people who can all say no.|five round bald heads in a row behind a long table, all with their arms crossed
Bench|c_street|#3f7f4a|#a9703f|sleep|Park+Sofa,Square+Sofa,Bus stop+Sofa,Park+Pensioner,Park+Couple|Dedicated to somebody who hated this view.|a green wooden park bench with cast iron legs
Old magazine|c_home|#e08a5a|#7fae9a|write,sleep|Headline+Waiting room|Twenty pages about curtains. Half the crossword is done.|a worn curled magazine with a faded lady in a sun hat on the cover
Waiting room|c_house|#a8c0b0|#d8b98a|sleep,scary|Queue+Sofa,Queue+Bench,Queue+Doctor,Queue+Old magazine,Queue+Hospital|Everybody looks up. It is never you.|a row of three pale green chairs with a small table and a fish tank
Door|c_home|#3f7a5a|#d9a52e|shelter,build|Flat+Stairwell,Stairwell+Landlord,Flat+Post office,Flat+Street|There is somebody behind it, standing very still.|a green flat door with a brass letter slot and a peephole
Weekend|c_day|#ffc83a|#4fa3d0|sleep,heal|Deadline+Beer,Deadline+Sofa,Monday+Loophole|Two days. One goes to the ironing.|a sun and a coffee cup side by side on a folded checked blanket
Engaged|c_talk|#c9252d|#1d2430|excuse,trouble|Telephone+Telephone,Telephone+Small talk,Telephone+Rush hour,Gossip+Switchboard|Everybody has rung everybody. Nobody can get through.|two black telephone receivers knotted together by their own curly cords
Refund|c_money|#4fa06a|#f4efe2|money,official|Insurance+Loophole,Invoice+Loophole,Fine+Loophole,Complaint+Loophole,Electricity bill+Loophole|You read them their own rules, out loud. They went to fetch a grown-up.|a hand coming out of a counter window holding a banknote, reluctantly, with two fingers
Underground|c_ride|#5a6a7a|#e8b83a|travel,scary,warm,shelter|Crowd+Tunnel,Electricity+Tunnel,Tram+Tunnel,Bus+Tunnel,Commuter+Tunnel,Tram+Escalator,Street+Escalator,Tunnel+Wire|A hundred people agreeing not to look up.|the round front of a grey train with two yellow lights coming out of a dark hole
Boss|c_folk|#3a3f4a|#c43a2f|scary,loud|Suit+Office,Suit+Skyscraper,Suit+Colleague|His door is always open. It is to hear better.|a large man in a grey suit leaning back with his shoes on a desk
Answering machine|c_plug|#4a525a|#c9252d|excuse,write|Telephone+Old record,Telephone+Radio,Telephone+Loudspeaker,Telephone+Weekend|Speak after the tone, it says. People clear their throats and hang up.|a small grey box with a cassette window, one red lamp and a black telephone receiver leaning against it
Minutes|c_office|#f3efe4|#8a4a22|write,official,sleep|Meeting+Pen on a chain,Meeting+Manual,Basement+Meeting,Committee+Pen on a chain|Everything that was said, in order. They have not come to the last point yet.|a tall narrow notebook with a brown coffee ring on the cover and a pencil on a string
Suitcase|c_home|#8a5230|#d9a52e|travel|Tourist+Moving box,Moving box+Hotel,Laundry+Tourist,Moving box+Weekend|It has been packed since the Saturday. You never know.|a brown leather suitcase with brass corners and a sleeve sticking out
Balcony|c_house|#c9583a|#8a93a0|pretty|Flat+Bench,Flat+Barbecue,Flat+Potted plant|One chair, one bicycle and a view of forty others.|a small iron balcony with a folding chair and a flower box
Fountain|c_street|#7fc4e0|#b9b2a5|pretty,drink,clean,shiny|Square+Burst pipe,Street+Burst pipe,Park+Burst pipe|It leaks. People eat their lunch by it.|a round grey stone fountain with one blue jet of water
Plumber|c_folk|#3f7fb0|#c9833a|clean,build|Telephone+Burst pipe,Neighbour+Burst pipe,Invoice+Burst pipe,Basement+Burst pipe|Looks at the pipe and asks who did this. It was the last plumber.|a man in blue overalls with a big red wrench, sucking air through his teeth
Laundrette|c_house|#7fc0d8|#f1f4f5|clean,warm|Washing machine+Washing machine,Street+Washing machine,Queue+Laundry,Street+Laundry|Open all night. Every morning the soap is gone.|a row of three round washing machine doors in a pale blue wall with a bench
Numbered account|c_money|#c9cfd6|#3f8f5a|money,scary|Bank+Loophole,Loophole+Laundered money,Bribe+Loophole,Money+Loophole|It has a number and no name. If you forget the number, so does the bank.|a steel safe door with a dial, standing on a small snowy mountain top
Hotel|c_house|#a8743f|#d9a52e|sleep,shelter,travel|Flat+Tourist,Tower block+Tourist,Tourist+Skyscraper,Flat+Suitcase,Tower block+Suitcase,Tourist+Door|The beds are made every morning. So far nobody has come.|a brass reception bell in front of a board with rows of hanging keys
Pensioner|c_folk|#a8a08a|#7a4a5a|pet|Pigeon+Bench,Complaint+Bench,Opinion+Bench,Pigeon+Crumbs|Has been to four funerals and a bakery today.|an old lady in a mauve hat with a wheeled shopping bag and a paper bag of crumbs
Landlord|c_folk|#7a5a3a|#d9a52e|scary,trouble|Neighbour+Rent,Door+Rent,Tower block+Rent,Flat+Banker|Cannot find the key to the shop with the black windows. Is not looking hard.|a stout man in a brown waistcoat with a huge ring of keys and an open palm
Doctor|c_folk|#f1f4f5|#4fa3a0|heal,scary|Student+Hospital,Student+Ambulance,Sick day+Waiting room|Says hm. That was not a good hm.|a woman in a white coat with a stethoscope and a round mirror on her forehead
Flat-pack shelf|c_home|#dcc08a|#a9834f|build|Moving box+Allen key,Drill+Moving box,Flat+Allen key,Supermarket+Allen key,Flat+Manual,Manual+Moving box,Manual+Supermarket|Leans a little to the left. The pictures are hung to match.|a crooked pale wooden bookshelf with one plank upside down
Basement|c_house|#4a4f57|#8a6a4a|shelter,sleep|Stairwell+Stairwell,Stairwell+Town hall,Stairwell+Tunnel,Rat+Stairwell|Deep, dry and quiet. There is no reception down there.|a short flight of stone steps going down to a heavy grey door with a small dark window
Allen key|c_home|#aab2b9|#6f7a85|build,shiny|Flat-pack shelf+Flat-pack shelf|You own eleven. You have never bought one.|a small bent steel six-sided key shaped like a corner
Free lunch|c_food|#e0b878|#4fa06a|eat|Restaurant+Loophole,Sandwich+Loophole,Takeaway+Loophole,Hot dog+Loophole,Loophole+Kebab pizza|There is no such thing. It has mustard on it.|a golden tray with a sandwich, an apple and a slip of paper torn in half
Moped|c_ride|#2f8f8a|#d9a02e|travel,loud,trouble|Bicycle+Engine,Engine+Student,Engine+Takeaway|The whole street knows when he comes home. So does the next one.|a small teal moped with a round headlamp and a cloud of blue smoke behind it
Lawnmower|c_ride|#3a8f4a|#c9252d|loud,clean,build|Engine+Park,Engine+Neighbour,Dandelion+Engine|Sunday, nine o'clock. He waves.|a green lawnmower with a red motor and a spray of cut grass
Timetable|c_office|#f3efe4|#3f6fb0|write,travel,official||Two men wrote it in one night. It says when it comes, and it comes.|a tall white board on a blue pole covered in neat rows of small dots, a clock without numbers on top
Escalator|c_ride|#7a838c|#e0a62e|travel|Electricity+Stairwell,Stairwell+Underground,Lift+Stairwell,Stairwell+Supermarket,Stairwell+Wire|It moves now. Nobody on it has had to change a thing.|a short grey escalator with black handrails and yellow step edges
Miracle|c_day|#ffe27a|#7fb8e0|shiny,heal,pretty|Engine+Traffic jam,Engine+Motorway,Ambulance+Traffic jam|The one at the front moved. People got out and held on to each other.|a small red car with a golden glow round it and four tiny people cheering out of its windows
Kebab pizza|c_food|#d9a02e|#c9252d|eat,warm||The bread came from one end of the wire and the rest came from the other.|a round pizza with melted cheese and slices of sausage, one slice pulled a little way out
Rent|c_money|#8a5a3a|#5a9a5a|scary,official|Money+Flat,Money+Landlord,Flat+Landlord,Monday+Landlord,Door+Landlord|Half of what you have, for a third of what you need.|a tiny house with an open mouth for a door, swallowing a banknote
Clue|c_street|#1f1f24|#f4efe2|scary|Police officer+Burglary,Burglary+Detective,Bank robbery+Detective,Rubbish+Detective,Camera+Detective,Burglary+CCTV|A black footprint on the pavement. Only the one.|one black footprint on a grey paving stone, with a brass magnifying glass lying beside it
Washing machine|c_plug|#f1f4f5|#5fa8d0|clean,loud|Electricity+Laundry,Electricity+Laundrette,Flat+Laundry,Flat+Laundrette,Laundry+Manual,Laundry+Laundry,Laundry+Wire|It walks when nobody is home. It has almost reached the door.|a white washing machine with a round window full of blue foam
Old record|c_show|#22262b|#c4502f|music,pretty|Jazz+Pensioner,Jazz+Old magazine,Blues+Pensioner|Scratched in the best place. You hum the scratch, too.|a black record with an orange centre half out of a worn square sleeve
Start-up|c_office|#e0567a|#3f6fb0|money,trouble||It has a name, a logo and a director aged eleven. The rest is coming.|a cardboard box used as a desk with a potted plant, a paper flag and a very small swivel chair
Lap dog|c_home|#e6d2b0|#c43a2f|pet,loud|Celebrity+Rat,Hot dog+Sofa,Rat+Sofa|Has a better raincoat than you.|a tiny fluffy cream dog with a red bow, held on a tasselled cushion
Duet|c_show|#7a4a8a|#d9a02e|music,pretty,pet||She plays into one end. Somebody hums at the other. Neither has asked who it is.|a golden saxophone with its bell pressed to a black telephone receiver, small round notes floating between them
Detective|c_folk|#8a7048|#3a3f45|scary|Police officer+Clue,Journalist+Clue,Clue+Clue,Suit+Clue|One more thing, he says, already in his coat.|a man in a crumpled trench coat and hat bending over with a magnifying glass
Free parking|c_street|#2f6fd0|#ffd45a|shiny,travel,pretty|Parking space+Miracle,Parking meter+Miracle,Car park+Miracle,Traffic warden+Miracle|All day. Right outside. Grown men have come to look at it.|an empty white-lined parking space glowing with golden light, a small choir of pigeons above
The plot|lost|#4a4f5a|#c9ccd2|sleep,scary||It was the man in the coat. She was right to ask.|a silver film reel with the black film strip pulled out and tangled into a big knot
Somebody's patience|lost|#f2c14e|#8a5a34|heal,sleep||Worn very thin. You can see your hand through it.|a yellow rubber band stretched very long and thin between two wooden pegs, about to snap
The thirteenth floor|lost|#9aa5b1|#ffd76a|shelter,scary||All of them came out when they heard the lift stop.|one single storey of a grey tower block, cut out like a slice of cake, all its small windows lit yellow
The right exit|lost|#1f6fb5|#f7f9fb|travel||Third on the left. He is going to miss the waving.|a round blue road sign on a post with one white arrow bending off to the side
The third thing|lost|#d9a84a|#2b2b30|light||It was batteries.|a brown paper shopping bag with two small copper and black batteries sticking out at the top
A whole afternoon|lost|#ffc928|#8fb0c4|warm,pretty||In May, from one till five. There is not a mark on it.|a big golden sun trapped behind a lowered pale blue window blind, shining out between the slats
The deposit|lost|#4f9a5a|#cfe6c8|money||All of it, minus one small hole.|a thick bundle of green banknotes with one small round hole drilled straight through the middle
The last digit|lost|#eab898|#1e4aa8|write||It was a seven. He danced it into a one.|an open hand, palm up, with a row of small blue ink smudges across it, the last one smeared out
The empty seat|lost|#1f6fb5|#c3ced8|sleep||Blue, with a good spring in it. People stand round it and look.|one empty blue tram seat with a shiny steel handle on its corner and a small sag in the cushion
One percent|lost|#e0503c|#c3ced8|excuse||There is exactly one sentence left in it.|a glass battery that is almost empty, with one thin glowing red stripe at the very bottom
The stream|lost|#4fb0e0|#8b98a5|drink,clean,pretty||It has been running the whole time. Nobody told it.|clear blue water running out of a round grey pipe, with a small silver fish and two green reeds
A clean conscience|lost|#ffffff|#8fc4e8|clean,sleep||As good as new. He only wore it on Sundays.|a spotless white shirt on a wooden hanger, freshly ironed, with one bright sparkle on the chest
The good intentions|lost|#f7f9fb|#3fa35a|heal||Eight days old. They are back in the box.|a pair of brand new white running shoes in an open green shoebox
That man's name|lost|#f7f9fb|#c9252d|write||Espen. It was Espen.|a white name badge with a red top edge and a steel clip, completely blank
A sense of humour|lost|#e0302a|#1f2f5f|heal||Very dry. It has been kept in the dark.|a round red clown nose sitting on the front of a flat navy uniform cap
The short cut|lost|#8f4a34|#ffd76a|travel||Four minutes faster. Mind the bins.|a narrow dark gap between two tall brick walls with warm yellow light at the far end and one round dustbin
The meaning of life|lost|#fbf7ec|#8a5a34|write||And therefore. After that it is mostly coffee.|a folded white paper napkin with faint blue scribbles and one big brown ring from a cup across the middle
An honest day's work|lost|#8a6a4a|#f2b233|build||It was a Monday. On Tuesday he had a cough.|a spade with a muddy blade standing upright, a pair of worn yellow work gloves hanging over its handle
The second shoe|lost|#7a4a2c|#3a2418|loud||Size forty-six. Thud.|one big heavy brown leather shoe falling heel first, with two short lines in the air above it
The urgent message|lost|#f3e6c0|#8a93a0|write||Extremely urgent. There is a crumb in the fold.|a tiny rolled up paper tied with red string to an orange pigeon leg with a little grey feather at the top
The punchline|lost|#9a5f34|#f7f9fb|loud,heal||It is mostly the way he tells it.|the head of a laughing brown horse with big teeth and a white napkin tied round its neck
The school bag|lost|#d23c2e|#f2c14e|write||The homework in it is done. It was due three years ago.|a small red school bag with brown straps and a spotted old banana sticking out of the pocket
The true story|lost|#efe6cf|#2b2f38|write,trouble||True from one end to the other. That was the problem.|a thick bundle of yellowed pages tied with string, almost hidden under a very large black hat
The boiler room key|lost|#6f7780|#f28c1a|warm||The only one on the ring without a label.|one old dark iron key with a round head, its teeth glowing orange as if it were hot
The blue note|lost|#1e4aa8|#7fb2ea|music,pretty||It lives between two keys. That is why it is hard to find.|one shiny cobalt blue music note with its stem bent over like a tired flower
The whole truth|lost|#d9a02e|#f7f9fb|scary||It is two lines long. Nobody comes out of it well.|a pair of brass scales with one tiny white pebble in the left pan, and that pan all the way down
The 8.14|lost|#f2c230|#5a6570|travel||On time. They have kept a window seat for him, and one for his father.|a small yellow old tram with its front lamp lit and cobwebs hanging from its roof
The masterpiece|lost|#c98a4a|#3f8fe0|pretty,money||There is a coffee filter in it. It is meant to be there.|a wobbly tower of a dented tin can, a bent fork and an old light bulb tied with blue string, on a white pedestal
The opening day|lost|#d9a02e|#c9252d|pretty,loud||It was a Tuesday. Somebody had practised saying good morning.|a round brass shop bell with a big red ribbon bow on top and one black fingerprint on its side
The first handshake|lost|#f7f9fb|#22242a|warm||It lasted two seconds. One of them remembers it.|a small white lady's glove lying flat, with four black finger marks across the back of it
A goodnight|lost|#f2b84b|#4a4f5a|sleep,warm||It has been ready every evening. It is always the same one.|a lit candle in a small brass holder standing on a grey stone doorstep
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
      ['There is a car on the pavement outside the bakery. It was there before the bakery was. I need something to put under the wiper.', ['Fine', 'Complaint', 'Form', 'Invoice']],
      ['He sits in it every morning. Today he wound down the window and asked what I am called. What do I put under the wiper now?', ['Dandelion', 'Photo', 'Apology', 'Potted plant']],
      ['He is taking me out in the car. He says he will push if he has to. Where in this city can we stop so that I have nothing to say?', ['Parking space', 'Car park', 'Free parking']]
    ], end: 'They were married in a bus lane. She wrote the fine herself. He has had it framed.' },
    osman: { steps: [
      ['Somebody has fallen asleep in the back of my taxi. I do not like to shout. What wakes a person gently?', ['Coffee', 'Espresso', 'Cold coffee', 'Radio', 'Small talk']],
      ['He cannot remember where he lives. High up, he says. Onions on the stairs and somebody drilling. Where is it?', ['Tower block', 'Stairwell', 'Flat', 'Skyscraper']],
      ['It was my own building. He lives right above me. Ten years, and we had never met. We need something to sit on.', ['Sofa', 'Bench']]
    ], end: 'They sit there every Sunday. When it gets late, one of them drives the other home. It is one floor.' },
    frida: { steps: [
      ['A customer asked me what was good. I have been thinking about it since Monday. I need to get it down on paper.', ['Form', 'Pen on a chain', 'Paperwork', 'Printer']],
      ['He read it and left his job. Now there are nine others who want it. I cannot write it out nine times.', ['Printer', 'Headline', 'Loudspeaker', 'Journalist']],
      ['Three hundred have read it and stopped going to work. What comes every month and frightens people back?', ['Rent', 'Electricity bill', 'Debt', 'Landlord', 'Invoice']]
    ], end: 'They are all back at work. The first one comes in every morning and asks for the usual. She does not ask what he means.' },
    stian: { steps: [
      ['My mother is coming to see where I work. I work in a café. I need a place with my name on the door.', ['Office', 'Bank', 'Skyscraper', 'Door']],
      ['She was so proud. Now she would like to meet the people I work with. There are no people I work with.', ['Colleague', 'Committee', 'Meeting', 'Boss', 'Consultant']],
      ['She stayed on. She is head of department now. She has asked what it is I do here, and I need to get out of it.', ['Excuse', 'Lie', 'Another meeting', 'Sick day', 'Loophole']]
    ], end: 'His mother had to let him go. She did it on a Friday, and she had made him a packed lunch.' },
    fru_lie: { steps: [
      ['Somebody on the fourth floor plays the saxophone every evening at seven. I want to complain, and in writing.', ['Complaint', 'Form', 'Pen on a chain']],
      ['She has stopped. Now all I can hear is the clock. I want something with a tune in it, for the bedside table.', ['Radio', 'Old record', 'Lift music', 'Jazz', 'Blues']],
      ['It is not the same. I must ask her to start again. I have never said sorry before. Do you sell it ready-made?', ['Apology', 'Potted plant']]
    ], end: 'She sits on the top step every evening at seven. She says she is waiting for the lift.' },
    knut: { steps: [
      ['There has been a pigeon on my hat since Easter. I think he takes me for a statue. Can you get him a real one?', ['Forgotten statue', 'Fountain']],
      ['He came back with a wife. She does not call a hat a home. Do you have something for two, with a view?', ['Flat', 'Balcony', 'Tower block', 'Skyscraper']],
      ['They chose the hat. There is an egg now. I have a funeral on Friday and need a paper that says it may stay on.', ['Permit', 'Loophole', 'Stamp', 'Town hall']]
    ], end: 'It hatched during the last hymn. The priest says it was the nicest funeral he has had.' },
    tariq: { steps: [
      ['A man hugged me at half past four and asked me to his wedding. He did not say where. Who knows such things?', ['Neighbour', 'Gossip', 'Taxi driver', 'Journalist']],
      ["Saturday, two o'clock, at the town hall. I own three aprons. What do people wear?", ['Suit', 'Laundry']],
      ['He looked at me for a long time and asked if I was with the band. I need something that he will know me by.', ['Kebab', 'Takeaway', 'Food truck']]
    ], end: 'The bridegroom took one bite, looked up and said his name. Tariq is in all the pictures.' },
    milo: { steps: [
      ['I sell places in queues. It has gone so well that I am sold out. I need more queue.', ['Queue', 'Sale', 'Post office', 'Ticket machine', 'Crowd']],
      ['I have two employees. One of them is eight. They want more money. What do grown-ups give people instead?', ['Promise', 'Meeting', 'Another meeting', 'Coffee machine', 'Free lunch']],
      ['I have eight hundred in a sock, and Mum does the washing. The bank tells Gran. Where do rich people hide theirs?', ['Numbered account']]
    ], end: 'He wrote the number on his hand, so as not to forget it. On Sunday he had to have a bath.' },
    ingrid: { steps: [
      ['That shop over there was shut before my grandmother was born, and there is still a light on at night. Who pays for it?', ['Electricity bill', 'Landlord', 'Invoice']],
      ['It is paid every month, in coins. The coins are black. I need something that can stare at a door all night.', ['CCTV', 'Camera']],
      ['I have it on film. The door opens and a cake of soap goes in. Where can I print that so that nobody reads it?', ['Small print', 'Paperwork', 'Old magazine', 'Contract']]
    ], end: 'It was printed, at the bottom, in very small letters. The next morning there was a coin on her mat. It was black.' },
    bosse: { steps: [
      ['The lift does not go. I could mend it. Or you could sell me something to hang on the door.', ['Out of order', 'Excuse', 'Apology']],
      ['That was in June. There were two people in it. They have not been introduced. What do they talk about?', ['Small talk', 'Drizzle', 'Gossip', 'Headline', 'Old magazine']],
      ['They do not want to come out any more. They have put up curtains. Now they ask what it costs a month.', ['Rent', 'Contract', 'Invoice', 'Landlord']]
    ], end: 'One room, with a view of every floor. Bosse has promised never to mend it, and he is a man of his word.' },
    nadia: { steps: [
      ['My drummer has got a proper job. I need something that thumps all evening without being asked.', ['Neighbour', 'Drill', 'Washing machine', 'Roadworks', 'Loudspeaker']],
      ['That was the best beat I have ever had. Now we need a place to play. One that opens when the others close.', ['Bar', 'Nightclub']],
      ['A man in a suit has bought my tune. He says everybody will hear it and nobody will listen. Where has it gone?', ['Lift music', 'Lift', 'Helpline', 'Supermarket']]
    ], end: 'Her tune plays in four hundred lifts. She takes the stairs.' },
    ragnhild: { steps: [
      ['I have collected four thousand excuses, sorted by year. I am still missing a really good one about traffic.', ['Traffic jam', 'Roadworks', 'Delay', 'Rush hour', 'Strike']],
      ['A man once told me that his dog had parked there. I gave him six months. I have begun to wonder. I need a dog.', ['Lap dog']],
      ['It got in at the front, looked over its shoulder and put one paw on the wheel. I have to find that man. Who finds people?', ['Detective', 'Police officer', 'Journalist']]
    ], end: 'They found him. He has been cleared of everything. The dog got six months.' },
    thorvald: { steps: [
      ['The sign has said two minutes since my father stood here. I do not want to make a fuss, but is there somebody one could ring?', ['Helpline', 'Telephone', 'Wrong number']],
      ['It came yesterday. I was so surprised that I let it go. Nobody believes me. I need proof for the next time.', ['Camera', 'Photo', 'CCTV', 'Journalist']],
      ['I have a picture of it. On the front it says where it goes. It goes here. I have arrived, then. I need a room.', ['Hotel', 'Flat', 'Waiting room']]
    ], end: 'He stayed for two nights and thought it was very nice. He is waiting for the tram home.' },
    vilde: { steps: [
      ['The cleaner has thrown out my exhibition. It was the one in the black bags. Where is it now?', ['Rubbish', 'Rubbish truck', 'Lost property', 'Modern art']],
      ['I could not see which bags were mine, so I hung them all up. Who can give a speech for an hour and say nothing?', ['Politician', 'Consultant', 'Taxi driver', 'Artist']],
      ['They all say the best thing in there is the floor. The cleaner did the floor. Where does one show a floor?', ['Gallery']]
    ], end: 'The cleaner is showing there until March. Vilde does the floors. She has been told that they are too personal.' }
  },

  QUIP: {
    berit: {
      'Parking meter': 'The only colleague I have who is never ill.', Pothole: 'It has been in the same place for seven years without paying.', Excuse: 'Say that again, slowly. I have to get the spelling right.',
      Ambulance: 'It was flashing. I gave it ten minutes.', Bicycle: 'There is no wiper on it. I have begun to bring string.', Apology: 'They go in a drawer. I read them at Christmas.', 'Traffic warden': 'My sister. She is the strict one.', Manual: 'Page nine. That one is me. I have followed it to the letter.', Engine: 'So now they can drive away from me. That is new.',
      'Getaway car': 'Two men with stockings on their heads in a loading bay. They got what everybody gets.', Promise: 'That black shop has said five minutes since my grandmother had this street.', 'Free parking': 'I have to sit down for a moment.'
    },
    osman: {
      Taxi: 'I know. I have only just got out of it.', Sofa: 'I have been sitting since yesterday evening. But never next to anybody.', Monday: 'It gets in at five past six every week and never says where it is going.', Kebab: 'Half of my back seat is made of this.',
      Secret: 'They tell me everything. They think I am part of the car.', Engine: 'I have pushed this car for ten years. My knees say thank you.', Moped: 'He overtook me on the first evening. He waved. I have thought about it a good deal.', Timetable: 'Thorvald did the letters and I did the numbers. We had coffee.', 'Rush hour': 'I go to bed when that one gets up. We nod to each other on the stairs.', Couple: 'Not a word the whole way. But they only used one of the seats.',
      'Awkward silence': 'I would call that a good passenger.', 'Taxi driver': 'I know most of them. I have never seen one standing up.', Laundrette: 'I took somebody small there one night. The back seat has been black ever since.'
    },
    frida: {
      Espresso: 'I can explain it or I can make it. There are people waiting, so choose.', 'Cold coffee': 'It was hot when I began to answer.', Money: 'I taught a whole term about that. They paid me in raisins.', Idea: 'I had one once. I wrapped four hundred pages round it so that it would not get cold.',
      'Small print': 'I read all of it once, in the queue at the bank. They asked me to leave.', Barista: 'What was your thesis about? Come on. There is always one.', Student: 'I was one for fourteen years. I still cannot walk past a bowl of crisps.', Paperwork: 'Two hundred pages and no footnotes. How do they sleep?',
      'Vending machine': 'It does what I do, and nobody asks what it studied.', Boss: 'He told me to smile at the customers. I gave him a reading list.', Phone: 'They look down into it and see themselves. I could write four hundred pages on that.', Telephone: 'They ring to ask if we are open. I ask what they mean by open.'
    },
    stian: {
      Consultant: 'We have met. We agreed to meet again.', Idea: 'I had that one too. I had it just now.', 'Flat-pack shelf': 'I have had one in the hall for six years. It is in its early phase.', Apology: 'I have written forty of these. The word sorry is not in any of them.',
      Plumber: 'So he mends it, and then he goes home? Who advises him?', Suitcase: 'There is nothing in mine. It is for walking fast with.', 'Another meeting': 'I can make that. Do not tell me what it is about.', 'Free lunch': 'I have never had one. I have only sent the bill for it.',
      Minutes: 'Where does it say what I said? Nowhere? Good.', 'Start-up': 'I am not worried. He is eleven. I have asked him for a job.', Loophole: 'I live there.'
    },
    fru_lie: {
      Drill: 'One hole on Tuesday. Two on Thursday. And he has still not hung anything up.', Saxophone: 'So that is the one. I had thought it would be bigger.', Secret: 'That one is old. But do go on.', Neighbour: 'Slippers, and a bad left knee. That is the second floor.',
      'Washing machine': 'It is on thirty. I can hear that it should have been sixty.', Couple: 'They have stopped arguing. I do not like the sound of that.', Stairwell: 'I wash it on Saturdays. By Sunday I know who has been out.', Burglar: 'He takes his shoes off in the hall. I wish the fourth floor would.',
      Laundry: 'Somebody takes the soap from the cellar at night. I have begun to put out a towel.', 'Power cut': 'Everybody came out on the stairs and talked. I have kept the candle.',
      Telephone: 'Speak up, they say. In all my years nobody has had to say that to me.', Doorbell: 'I always knew who it was by the feet. Now they all sound the same.', Engaged: 'I can hear both of them perfectly. I usually say when it is my turn.', Duet: 'I hum. I have never said that I sing.'
    },
    knut: {
      Pigeon: 'That is Gerd. She does not usually go out on her own.', Crumbs: 'Put them down slowly. Good. Now take two steps back.', Wire: 'They sit on it in a row, all of them facing the same way. They have never had anywhere to do that.', Rat: 'We have an arrangement. He has the bench on Wednesdays.',
      'Forgotten statue': 'They do not know who he was either. They say he has wonderful shoulders.', 'Modern art': 'Mine have made four of those. One of them is on the bank.', Bench: 'It seats three. Or me and sixty of them.', 'Traffic warden': 'She walks round them, and makes the others do it too.',
      Phone: 'They have tried to eat it. They were very disappointed.', Square: 'Two hundred live here. One prefers the step of the black shop. She used to be white.'
    },
    tariq: {
      Kebab: 'You hold it like this. No. Like this. You are going to need another shirt.', 'Hot dog': 'The man on the corner boils these. In water. He has a house with a garden.', Student: 'He is a vegetarian. He is here every Saturday at four, and I say nothing.', Weekend: 'Two nights a week when everybody loves me.',
      Restaurant: 'They ask the guests how it was. I can see how it was.', 'Kebab pizza': 'He does the bread, I do the rest. I have never seen his face, but I can tell when he has slept badly.', Hangover: 'I know him well. We met the evening before.', Permit: 'Mine has hung behind the grill for nine years. By now you could eat it.',
      Doctor: 'He says that nobody should eat this. He said it at my counter, with his mouth full.', Money: 'At that hour they pay with anything. I have a drawer full of library cards.'
    },
    milo: {
      Money: 'Is it real? I bit one once. That is where the tooth went.', Laundry: 'Did Mum send you?', Loan: 'I have one from Gran. She thinks it was a birthday present.', Suit: 'Do you have it bigger? I am thinking long term.', Fountain: 'Do you know how much is lying at the bottom? I do. I go on Thursdays.',
      Banker: 'Mine gave me a balloon. I had come about a mortgage.', Telephone: 'Four minutes cost two. Five cost three. After that they are in love, and then it is ten.', Magnet: 'It works in fountains.', 'Neon sign': 'What does it cost with my name on? And with only half of my name?', Tourist: 'I sold him the way to the station. Then I sold him the way back.',
      'Start-up': 'I am the director. Stian fetches the coffee.', 'Ticket machine': 'I need that by the black shop. One coin to knock. Two, if it goes quiet in there.'
    },
    ingrid: {
      Politician: 'He always waves back. The day he does not, I put on my coat.', Journalist: 'Which paper? What does he know? Which door did he leave by?', Headline: 'Is there a story under it, or does that cost extra?', Rat: 'Front page on a quiet day. Page nine when there is an election.',
      Celebrity: 'He bought a sandwich. We sold seven thousand extra papers.', Secret: 'You never told me this. How is the name spelled?', Weekend: 'That is when they announce things. They think I am asleep.', 'Old magazine': 'I wrote that. I was young, and it was about curtains.',
      'Small talk': 'And what do you do? And how long have you known about the money?', Clue: 'The police say a child, playing with coal. Where in this city is there coal?', 'Answering machine': 'People tell that box more than they ever told me.', Telephone: 'I used to have to walk to be told to go away.'
    },
    bosse: {
      'Burst pipe': 'It will stop. They have all stopped so far.', Lift: 'It goes down. Up is another department.', Plumber: 'He costs twice what I do. And then he turns up.', 'Light bulb': 'It goes on the list. The list hangs in the cellar. The bulb has gone in the cellar.',
      'Flat-pack shelf': 'Give me the instructions. I collect them. It is safer for everybody.', 'Allen key': 'Four millimetres. There is nothing in the building that it fits. I have been round.', Complaint: 'Put it in the box. There is no bottom in the box.',
      Drill: 'Never between one and three. I am lying under something then.', Electrician: 'He is not coming down into my cellar.', Basement: 'Nobody goes down there. There was a meeting once.', Wire: 'So that is what goes in the pipe. I have dusted that pipe for thirty years.', Landlord: 'He wants the key to the black shop. I have one. There is another in the lock, inside.'
    },
    nadia: {
      Saxophone: 'Who had it before? It misses somebody.', 'Lift music': 'I knew him. He used to be wild.', Blues: 'I have tried to play this on a good day. It sulks.', Jazz: 'They ask when I am going to start. I have been playing for an hour.', 'Burglar alarm': 'B flat. It came in too early, but it meant it.',
      Permit: 'For standing on a corner? And what does the rain pay?', 'Awkward silence': 'Do not fill it. I have waited all evening for one of those.', Busker: 'He plays my song faster than I do. He is paid by the song.', Neighbour: 'Mine knocks on the ceiling with a broom. She has never once been off the beat.',
      Form: 'Under profession I drew a saxophone. They wrote back and asked if I was a plumber.', Stairwell: 'The best room I have ever played in. The sound comes back smelling of onions.', Duet: 'She has never told me her name. She comes in on the second beat, every time.', Engine: 'Four in a bar, and it never gets tired. I do not trust it.'
    },
    ragnhild: {
      Excuse: 'I have that one already, but without the ferry. The ferry is good.', 'Sick day': 'A dry cough, a short pause, and then the sniff. Beautifully done.', Lie: 'I can see that it is one. It is looking at my shoes.', Burglar: 'Good evening, Roar. How is your mother?', Loophole: "I closed four of these. The fifth one paid for somebody's boat.",
      'Police officer': 'He asked if he might sit down. I retired twelve years ago.', Delay: 'Leaves on the line. In February. I stood up and clapped.', Prison: 'I have recommended it to a great many people. Some of them went twice.', 'Small print': 'Whoever wrote this was hoping that I had left my glasses at home.',
      Bribe: 'It was tried once. I let him count it all out, and then I gave him a receipt.', Engaged: 'The first new excuse in years. By noon I had heard it six times.', Minutes: 'Everything is in here except what happened.'
    },
    thorvald: {
      Tram: 'No, no. That is the one going the other way.', 'Bus stop': 'I would rather not get too comfortable. It could be here any minute.', Delay: 'Let us not use big words.', Telephone: 'I promised to ring when I got there.', Timetable: 'So it does say. I would never have asked.', Bus: 'That is kind of you. But we have been through so much, the tram and I.',
      Bicycle: 'I thought about it once. Then I would have lost my place.', Monday: 'Is it that again?', Taxi: 'One of them asked if I wanted a lift. I pretended to be a lamp post.',
      'Lost umbrella': 'That was my father\'s. He never put it up. It was only two minutes.', 'Street lamp': 'We keep an eye on each other at night. It always blinks first.'
    },
    vilde: {
      'Modern art': 'That is an early one of mine. I was happy then. Please do not show it to anybody.', Artist: 'We shared a studio. He painted boats, and people bought them. I moved out.', 'Flat battery': 'At last a portrait that looks like the sitter.', Tourist: 'He asked me where the toilet was. It is the best question I have had all year.',
      Gallery: 'They hung me upside down there once. It was better.', Photo: 'Why are they all smiling? What has happened to them?', 'Power cut': 'I had an opening during one of those. Nobody could see who left.', Rubbish: 'Do not touch it. I do not know yet if it is finished.',
      Socket: 'Two eyes and no mouth. That is my father.', 'Flat-pack shelf': 'It is only fear that holds it together. I know the feeling.', Graffiti: 'I have tried for years to get a black like that shop window. How do they do it?'
    }
  },

  RARE: {
    p: 'inspector', from: 25, every: 22, pays: 90, any: ['Permit', 'Form', 'Stamp', 'Paperwork', 'Contract', 'Insurance', 'Invoice', 'Loophole'],
    text: [
      'Good day. This building was not in this street on Tuesday. I should like to see a paper about that.',
      'There are two shops in this street with the same sign over the door. One of them is yours. Papers, please.',
      'I have counted the people in here twice and got two different numbers. Could I see their papers?',
      'On my form there is a line for whoever stands behind the counter. It is empty. Do you have papers?',
      'I was here last week too. You did not look up. This time I would like to see the documents.'
    ],
    yes: ['This is in order. That is very unusual.', 'Correct on every line. I shall have to go home and think about it.', 'Good. I shall put you down as existing.', 'Thank you. I shall read it again tonight, with a biscuit.'],
    no: ['I cannot file that.', 'I have turned it over. There is no stamp on the back either.', 'I have now not seen that.', 'It is very nice. It has no section numbers.'],
    news: ['He has filed it under yes. It is a thin folder.', 'He went through it four times and found nothing wrong. He has been given two days off.', 'Afterwards he went across to the black shop. He wrote something down. Then he crossed it out.', 'He has made a copy of it. He keeps the copy in his hat.'],
    wait: 'He wants to see something official. His pen is resting just above the paper.'
  },

  HELLO: 'Four new things on the shelf. One of them is a manual. The whole city came out of that. Tap two of them to mix.',
  FIRSTTIP: 'They use other money here. What you had at home is still at home.',
  road: 'He was fined there once, for lying still. Two days by rope.',
  CROSSING: 'The village gets smaller until there is room for all of it in one pane of the window. On the second night you see the city before you see the shore: a great many windows, a long way up, and not a light in one of them.',
  ARRIVE: 'The captain ties you up between a bus stop and a house that goes on up into the fog. There are people in the cars and people in the tram, and nothing moves. They are all looking at the thing that pulled you here. Then one of them gets out, and at once there is a queue.',
  BACK: [
    'Somebody has parked where the shop used to be. He sees the rope, and then what is on the end of it, and gets out and pushes.',
    'Nobody says that you have been away. But the queue starts exactly where the door is, so somebody must have measured.',
    'There is a fine on the door, for leaving. On the back somebody has written: welcome home.',
    'They have dug up the street while you were gone. It is to be finished by Tuesday. They have not said which.',
    'It smells of rain, coffee and wet stairs. Everybody crosses the street without saying hello. You have missed it a little.'
  ],
  WON: 'It was on the last page of the manual, and nobody had believed in it. Now it is right outside your door. There is a crowd, and it is quite silent. So far nobody has dared to use it.'
},
{
  TAGNAME: { official: 'official things', excuse: 'excuses', money: 'things worth money' },

  WANTS: {
    build: ['The kitchen has been half finished for nine years. Today I build.', 'I am building a terrace that will take all of the neighbour\'s sun.', 'I took down a wall. It held up the fourth floor. I must rebuild.', 'The flat has one room. With some work, they say, it could have three.', 'The man before me built the bathroom himself. I have to start again.'],
    warm: ['They turn off the radiators on the first of April. It is snowing.', 'The window will not shut. The landlord says ventilation. I am cold.', 'I waited for the bus in my nice shoes. My toes have stopped answering.', 'I sleep in my coat, and the coat is cold.', 'I hand out leaflets on the corner. The leaflets are frozen too.'],
    drink: ['The water in our building is brown this week. I am thirsty.', 'I said yes to the hot sauce. I need something to drink.', 'I carried a sofa up nine floors. It was the wrong door. I am thirsty.', 'I spoke for three hours at the residents\' meeting. I am quite dry.', 'They said there would be drinks at the opening. There were glasses.'],
    light: ['There is no window on our stairs. I live on the fifth floor. I think.', 'The sun reaches my kitchen on the ninth of June. I need light.', 'I read by the light of the candle next door. He has gone to bed.', 'I went down to the cellar in the dark. These are not my skis.', 'I shave by feel. Look at me.'],
    clean: ['People stand further away from me in the lift than they used to.', 'I sat down under the pigeons. I need to get clean.', 'The bin bag burst in the lift. There were seven of us. I must get clean.', 'I have a stain on my shirt and one on my record. I want to be clean.', 'I fell asleep on the night bus, on something. I need a wash.'],
    scary: ['Forty people came to see the flat I want. Scare off thirty-nine.', 'My nephew wants to work for the council. Frighten him.', 'My son is thirty-four and lives with me. Show him something scary.', 'I start as a doorman on Friday, and I look kind. Something scary.', 'I have sat in the night bus for twenty years. Nothing scares me. Try.'],
    loud: ['The man upstairs has taken up clogs. I want something louder.', 'I sell strawberries on the square. The man beside me can shout.', 'I can hear the man next door chewing. Drown him out.', 'I sat through a meeting and nobody knew I was there. Make me loud.', 'I have stood at a counter since Wednesday. They must hear me now.'],
    pretty: ['It is our anniversary. I gave her an extension lead. Something nice.', 'My aunt thinks I live in a hole. She comes at six. Something pretty.', 'She says that the city looked better in the manual. Something pretty, please.', 'I am meeting my daughter for the first time in years. Something nice.', 'My only window looks out on a wall. I want something pretty in it.'],
    travel: ['The map says: you are here. I would rather not be.', 'My father set out for the airport. This is as far as we have got.', 'Nobody in my family has been past the ring road. Get me away.', 'I owe money on every floor of that building. I must be off.', 'I have sat in the bus since Monday. I must get home.'],
    shelter: ['I have been between two flats since spring. It rains between them.', 'I queued all night for a flat. It went to the man in front of me.', 'They are renovating the building. They began with my ceiling.', 'The rent went up this morning, so I went out. I need a roof.', 'My flatmate has met somebody. I need somewhere else to stand.'],
    eat: ['We have a table at the restaurant on Thursday. What do I eat until then?', 'My lunch has been sent in for approval. I am hungry now.', 'I walked up nine floors behind somebody else\'s dinner. Feed me.', 'My fridge is a cupboard with a jar in it. I am hungry.', 'I know every free sample in this city, and they know me. Food, please.'],
    pet: ['I know eleven hundred people by sight. I would like some company.', 'There is a button by my door. I press it myself now and then. Could somebody come?', 'My children come on Sundays. Today is Monday. I need company.', 'I laid the table for two by mistake. It looked nice. Company, please.', 'I said good morning to a man in the lift. He got off. I am lonely.'],
    sleep: ['Dancing above me, drilling below me. I lie in the middle, wide awake.', 'I have tried warm milk and I have tried tax law. I am still awake.', 'They start sitting down in the tram under my window at half past four. Let me sleep.', 'My head is still at the office. The rest of me would like to sleep.', 'I count sheep. They get on at the wrong stop, and I have to start again.'],
    write: ['The whole stairwell must know who took my bicycle. In writing.', 'The council has written to me. I want to write back, and win.', 'In the lift he promised me a raise. I want it on paper.', 'It must be written down before we all agree that it never happened.', 'I want to leave a note in the laundry room. A long one.'],
    heal: ['The doctor can see me in March. I am ill now.', 'My back has taken the shape of the chair.', 'I sat in the waiting room until my shoulder stopped working. Make it better.', 'Something hurts. It began when I opened the letter from the bank.', 'I have breathed this city for thirty years. Make me well again.'],
    shiny: ['The neighbours have polished their letterbox. I have to outshine it.', 'School reunion on Friday. They think I have done well. Make me shine.', 'I am opening a car park on Friday, with scissors. I want to sparkle.', 'Nobody on the tram has ever looked up at me. I want to glitter.', 'I passed a shop window and did not notice myself. Some shine, please.'],
    music: ['A man in our office hums one note. I would like to hear the others.', 'We marry at the town hall. We have four minutes. We want music.', 'The door of the tram squeaks the start of a song. I need to hear the rest.', 'It was meant to be a party. All you hear is chewing. Music, please.', 'I have paid for dancing lessons. I still need something to dance to.'],
    trouble: ['He took my parking space. I know where he lives.', 'My ex has opened a café round the corner. I wish him trouble.', 'They picked somebody else to run our building. Make trouble for him.', 'Nothing has gone wrong in our building since April. We are uneasy.', 'The people upstairs are happy. I can hear it. Do something.'],
    money: ['I have bought nineteen square metres. Now I have no money.', 'It is the twentieth. The money left on the twelfth.', 'A coffee here costs what my father paid for a boat. I need money.', 'The bank is coming to see what I own. I need to own something.', 'We were splitting the bill. Then the others went to the toilet.'],
    official: ['I have to prove that I exist. My face was not enough.', 'I opened a window without applying. I need something with a stamp.', 'My neighbour has put up a sign. I need something more official.', 'I want to look like somebody who is allowed to be in here.', 'They have mixed up my papers. According to the council I am a garage.'],
    excuse: ['I am two hours late, and I live in the same building.', 'I was going to visit my mother. In August. What do I say?', 'They ask why I was not at the wedding. It was mine.', 'The report was due on Friday. I have a title. I need an excuse.', 'I have said yes to a seat on a committee. I was at a party. Get me out of it.', 'It is my turn to host the residents\' meeting. It must not be my turn.'],
    sweet: ['I gave up sugar on Monday. It is Tuesday, and I would like it back.', 'The firm turned fifty. We got one raisin each. Something sweet, please.', 'I promised her something sweet if she took the stairs. We live high up.', 'I can smell the bakery from the bus. If I get up, I lose the seat.', 'The dentist has moved in downstairs. I want one last sweet evening.']
  },

  ALSO: {
    build: 'And I must be able to use it when we renovate.', warm: 'And it has to keep me warm until the bus comes.', drink: 'And there has to be something to drink in it.', light: 'And it must light up the hall.', clean: 'And I want to come out of it cleaner.',
    scary: 'And it has to scare the landlord a little.', loud: 'And I want them to hear it on the fourth floor.', pretty: 'And it has to be pretty. My sister is coming.', travel: 'And I would like it to get me out of this street.', shelter: 'And it has to keep the rain off.',
    eat: 'And I am going to call it lunch.', pet: 'And I want it for company in the evenings.', sleep: 'And I should be able to nod off to it.', write: 'And I want it in writing.', heal: 'And it should be good for my back.',
    shiny: 'And it should glitter in the window.', music: 'And we have to be able to dance to it in the kitchen.', trouble: 'And it has to give the man upstairs some trouble.', money: 'And there has to be money in it.',
    official: 'And I want it official, or they will send it back.', excuse: 'And it has to work as an excuse on Monday.', sweet: 'And it should be sweet. I have walked past four bakeries.'
  },

  AFTER: {
    hot: ['shelter', 'I left the {x} on and went to work. There is no flat to come home to.', 'burned down a flat'],
    booze: ['music', 'After the {x} I promised to play at a wedding. I cannot play anything.', 'booked a band that does not exist'],
    pet: ['official', 'There is no mention of the {x} in my lease. I looked. So did the landlord.', 'was not mentioned in the lease'],
    scary: ['shelter', 'The {x} worked. He ran so fast that he took my keys. I am standing outside.', 'sent somebody running with the wrong keys'],
    loud: ['build', 'The {x} brought down a bit of my ceiling. I can see the neighbour\'s feet.', 'brought down a ceiling'],
    shiny: ['clean', 'The pigeons have found the {x}. It needs washing already.', 'became popular with the pigeons'],
    travel: ['warm', 'I went off with the {x}, and somebody went off with my coat.', 'left somebody without a coat'],
    shelter: ['official', 'I live in the {x} now. The post office says that is no address. Prove it is.', 'became somebody\'s address'],
    pretty: ['build', 'She liked the {x} so much that she moved in. We need more shelves.', 'moved two people in together'],
    build: ['heal', 'I put up a balcony with the {x}. It came down. I was on it.', 'led to a balcony, for a short time'],
    light: ['official', 'You can see the {x} from the town hall. They ask if I have applied.', 'could be seen from the town hall'],
    clean: ['write', 'The {x} took off the dirt and an address. Next time I want it on paper.', 'made an address disappear'],
    sleep: ['excuse', 'The {x} put me to sleep. I was the one giving the talk. What do I tell them?', 'put somebody to sleep in their own speech'],
    heal: ['excuse', 'The {x} made me well. I was on sick leave until August. I need a story.', 'cured somebody on sick leave'],
    write: ['trouble', 'I used the {x} for a note in the laundry room. It was corrected. This is war.', 'started a war in the laundry room'],
    eat: ['scary', 'I ran for the tram straight after the {x}. I have had hiccups since. Frighten me.', 'gave somebody the hiccups'],
    warm: ['excuse', 'The {x} was so warm that I never went to work. What do I say?', 'kept somebody home from work'],
    drink: ['travel', 'After the {x} I needed a toilet. The nearest one is across town.', 'sent somebody across town in a hurry'],
    trouble: ['pretty', 'The {x} hit the wrong people. A kind old couple. I owe them something pretty.', 'hit the wrong people'],
    money: ['shelter', 'Word got out about the {x}. I have nine new cousins. Hide me.', 'gave somebody nine new cousins'],
    official: ['money', 'The {x} turned out to be in order. There is a fee for that.', 'came with a fee'],
    excuse: ['official', 'I blamed the {x}. Now they want to see papers.', 'had to be documented'],
    music: ['pretty', 'The woman below stamps in time to the {x}. It is love. I need something pretty.', 'made somebody stamp in time'],
    sweet: ['money', 'The {x} cost me a filling. The filling cost me the rent. I need money.', 'cost somebody a filling']
  },

  AFTER2: {
    hot: ['excuse', 'The {x} filled the stairs with smoke. Ninety families want to know why.', 'put ninety families out in the street'],
    booze: ['travel', 'After the {x} I went to bed in the wrong flat. They are very kind, but I have to get home.', 'put somebody to bed in the wrong flat'],
    pet: ['sleep', 'I gave the {x} my side of the bed. I have not slept since.', 'took over one side of a bed'],
    scary: ['light', 'I have slept with a candle lit since the {x}. Last night was the last candle.', 'used up a box of candles'],
    loud: ['pet', 'The neighbours have moved because of the {x}. I miss them a little.', 'emptied a stairwell'],
    shiny: ['money', 'They think I am rich because of the {x}. I paid for dinner. Now I have nothing.', 'left somebody with the bill'],
    travel: ['shiny', 'Thanks to the {x} I ended up at an opening night. Everybody glittered but me.', 'led to an opening night'],
    shelter: ['eat', 'I have moved into the {x}. The kitchen is a picture of a kitchen.', 'took in somebody hungry'],
    pretty: ['money', 'The {x} is so pretty that the landlord has put up the rent.', 'raised the rent'],
    build: ['excuse', 'I used the {x} on a Sunday. There is a note on my door. It asks why.', 'broke the peace on a Sunday'],
    light: ['sleep', 'The man opposite reads by my {x}. He reads until four.', 'lit up somebody else\'s evening'],
    clean: ['official', 'After the {x} I no longer look like my photo. I need new papers.', 'made a photo out of date'],
    sleep: ['travel', 'Thanks to the {x} I slept in the tram until Thursday. I know everybody there now. Get me home.', 'kept somebody in the tram all week'],
    heal: ['eat', 'I have been so healthy since the {x} that I eat lettuce. Real food, please.', 'led to lettuce'],
    write: ['official', 'They have received the {x}. They want it again, with a stamp.', 'came back for lack of a stamp'],
    eat: ['clean', 'I ate the {x} standing up in the tram. Somebody sneezed. Look at my shirt.', 'ended up on a shirt'],
    warm: ['drink', 'The whole stairwell has come in to sit by the {x}. They are getting thirsty.', 'warmed up a whole stairwell'],
    drink: ['sleep', 'I emptied the {x} on Monday evening. It is Thursday and I am wide awake.', 'kept somebody up until Thursday'],
    trouble: ['travel', 'They have traced the {x} back to me. Is there a way out at the back?', 'led straight back to somebody'],
    money: ['pretty', 'The {x} got me a nicer street. The street finds my curtains ugly.', 'moved somebody to a nicer street'],
    official: ['loud', 'Since the {x} they have made me chairman. Nobody listens to a chairman.', 'made somebody chairman'],
    excuse: ['heal', 'They believed the {x}. They have sent flowers. I feel terrible.', 'earned somebody flowers'],
    music: ['excuse', 'I hummed the {x} all through a funeral. The widow would like an explanation.', 'got hummed at a funeral'],
    sweet: ['scary', 'Every child in the building has heard about the {x}. Scare them off my stairs.', 'filled a staircase with children']
  },

  EVENTS: [
    ['Everybody is renovating', 'build'], ['It is November', 'light'], ['Derby on Sunday', 'loud'], ['War on the stairs', 'trouble'], ['The week before payday', 'money'], ['Red carpet in the rain', 'shiny'],
    ['No water until Friday', 'drink'], ['The radiators are off', 'warm'], ['The tram is full', 'travel'], ['The council is coming', 'official'], ['The clocks went forward', 'sleep'], ['The boss is back', 'excuse'],
    ['Rain from the side', 'shelter'], ['Nobody says good morning', 'pet'], ['Spring is on Thursday', 'pretty'], ['Flu on the number nine', 'heal'], ['The jazz people are awake', 'music'], ['The bins are on strike', 'clean'],
    // these three only when it has just been invented
    ['It came out of the wall', 'sleep', 'Electricity'], ['Home, in case it rings', 'music', 'Telephone'], ['Everybody is out driving', 'shelter', 'Engine']
  ],

  // The city was put back together out of manuals. Every machine is there, and none of them does anything before you have invented what it needs: what is said about it until then
  DEAD: {
    Electricity: {
      'Street lamp': 'There is one on every corner, as described. At dusk a man goes round and nods to them.',
      'Light bulb': 'The caretaker changes it every spring. It has never been on.',
      'Traffic light': 'A man stands beside it with three hats. He is wearing the red one.',
      Lift: 'They get in, turn round and look at the door. After a while they get out and take the stairs.',
      Escalator: 'Stairs that everybody stands still on. Now and then somebody takes a step and looks ashamed.',
      Television: 'They sit round it every evening. It is black. The best thing in it is the family.',
      Radio: 'It stands in every kitchen. They turn it down when somebody is asleep.',
      'Washing machine': 'The clothes lie in it for an hour and ten and are taken out again. They have had a rest.',
      'Coffee machine': 'They stand round it and wait for it to be ready. That is where everything is decided.',
      'Ticket machine': 'It takes your coin. That is all, so far.',
      Drill: 'He puts it to the wall and makes the noise himself. The neighbours are used to it.',
      Printer: 'They put the paper in, hold their breath and take the paper out.',
      Loudspeaker: 'A man climbs up behind it and shouts. He says it is a great help.',
      'Parking meter': 'It says four minutes past two. That is when your time runs out, every day.',
      Tram: 'They get in at ten to eight and get out at half past. It has not moved. You have to be early for a seat.',
      Underground: 'They go down, stand very close for twenty minutes and come up again where they were.'
    },
    Engine: {
      Car: 'Four empty seats. They wash it on Saturdays. It has never been anywhere.',
      Bus: 'There is a hen living at the back. She has a season ticket.',
      Taxi: 'He sits in the front and looks in the mirror. You get out and push.',
      'Rubbish truck': 'Tuesdays at five. Six men in front of it and six behind.'
    }
  },
  // these do well enough without, but there is more to say afterwards
  BEFORE: {
    Electricity: {
      'Cash machine': 'There is a man inside. He looks the other way while you whisper the number.',
      Cinema: 'Two hundred strangers sitting in the dark. The wall is bare. Nobody wants to be the first to go.',
      Skyscraper: 'Forty floors. They use the first six.',
      Flat: 'Bright, says the advert. There is a bulb.',
      Socket: 'Two holes in the wall. The plug goes in every morning. So far nothing has come out.'
    },
    Engine: {
      'Traffic jam': 'It has been out there since the Saturday. The places in it are inherited.',
      'Bus stop': 'There has not been one yet. It says in the manual that one is due.',
      'Parking space': 'The same car has always stood in it. It is fined every day.',
      Supermarket: 'Nine tins, very straight. They are dusted at night and put back at the front.',
      Roadworks: 'Five men and one spade. They are keeping it open for the traffic.',
      'Rush hour': 'Everybody walks very fast to the tram and sits down in it.'
    }
  },
  // mixes that need a machine but do not need it to work
  EVEN: `
Light bulb+Street,Corner+Light bulb,Light bulb+Square,Dark alley+Light bulb,Light bulb+Park,Asphalt+Car,Lift+Neighbour,Coffee machine+Colleague,
Crowd+Ticket machine,Money+Ticket machine,Car+Queue,Car+Motorway,Car+Car,Car+Rush hour,Bus+Car,Car+Roadworks,
Car+Commuter,Police officer+Street lamp,Car+Street,Car+Square,Car+Flat,Car+Office,Car+Corner,Bus+Queue,
Bus+Street,Car+Traffic warden,Car+Parking meter,Car+Police officer,Crowd+Tram,Bus+Crowd,Bus+Neighbour,Neighbour+Tram,
Neighbour+Underground,Suit+Tram,Parking space+Ticket machine,Street+Ticket machine,Car+Ticket machine,Money+Tram,Cash machine+Underground,Money+Underground,
Bus+Money,Manual+Tram,Bank+Car,Car+Crowd,Bus stop+Car,Motorway+Tram,Crowd+Taxi,Colleague+Lift,
Boss+Lift,Lift+Small talk,Crowd+Lift,Small talk+Tram,Bus+Small talk,Drizzle+Tram,Drizzle+Underground,Car+Tower block,
Car+Supermarket,Car+Park,Flat+Light bulb,Light bulb+Tower block,Flat+Radio,Parking meter+Police officer,Car+Fine,Crowd+Underground,
Commuter+Underground,Commuter+Tram,Bus+Commuter,Car+Money,Car+Tourist,Car+Taxi driver,Car+Small talk,Flat+Lift,
Opinion+Taxi,Small talk+Taxi,Gossip+Taxi,Argument+Taxi,Money+Taxi,Saxophone+Underground,Jazz+Underground,Bus+Camera,
Burglar+Tram,Burglar+Underground,Burglar+Lift,Commuter+Lift,Rubbish+Underground,Car+Jazz,Jazz+Taxi,Camera+Radio,
Lost umbrella+Underground,Suitcase+Underground,Bus+Suitcase,Coffee machine+Gossip,Artist+Underground,Artist+Tram,Motorway+Underground,Roadworks+Underground,
Bus+Rubbish,Car+Rubbish,Sofa+Television,Flat+Television,Couple+Television,Tram+Tunnel,Bus+Tunnel,Escalator+Tram,
Escalator+Street,Washing machine+Washing machine,Street+Washing machine,Stairwell+Underground,Lift+Stairwell,Queue+Lift,Lift+Office,Lift+Tower block,
Electricity+Bus,Drizzle+Bus,Drizzle+Taxi,Crowd+Television,Car+Student,Car+Nightclub,Asphalt+Street lamp,Car+Street lamp,
Light bulb+Traffic jam,Manual+Television,Loudspeaker+Politician,Loudspeaker+Neighbour,Headline+Loudspeaker,Awkward silence+Underground`,
  WONDER: {
    'Copper+Magnet': 'The magnet does not care for copper. But when you move the one past the other, something tickles in your fingers. When you stop, it stops.',
    'Phone+Phone': 'You lay them face to face. They are quite dark, and still you have a feeling that something was said.',
    'Meeting+Phone': 'Everybody puts theirs in a box by the door before it begins. Nobody remembers why.',
    'Basement+Phone': 'No reception, it says in the manual. Nobody knows what it was that was not received.',
    'Basement+Manual': 'Check the reception before you begin, it says. They have looked for the reception everywhere.',
    'Copper+Socket': 'You hold it up to the two small holes. It would fit. It has fitted before.'
  },

  SAY: {
    dead: ['It does not work. None of them do. I have one at home.', 'It is a very nice one. Ours does not do anything either.', 'I know what it is. I have never seen it do it.', 'We have always had one. We dust it.', 'Does it work? No. No, they do not.'],
    asleep: ['It might have come to something, if the {x} worked.', 'It says in the manual what ought to happen now. The {x} has not read it.', 'You wait for the {x}. The {x} waits for something too.', 'Both of them look at the {x}. It is quite still.', 'This is where the {x} should have done its part.'],
    miss: ['They sat down with an empty seat between them.', 'They got off at different stops.', 'One of them took out his phone and stroked it until the other one had gone.', 'They nodded. In this city that is as far as it goes.', 'One of them held the door. The other one was too far away and had to run.', 'No. And now they have to take the lift together.', 'They agreed to have a coffee some time. They will not.', 'Each of them thought the other one was paying.', 'They are waiting for somebody who is allowed to decide.', 'Both of them studied the floor until it was over.', 'It has been passed on to another department.', 'They have lived in the same building for years. They had no idea.', 'Nothing happened. Somebody complained about the noise.', 'They both took a number. Nobody was at the counter.', 'They swapped cards. Both cards are in the bin.', 'They stepped aside for each other, to the same side, four times.'],
    no: ['{X}. I stood in a queue for this.', 'I am not getting on the tram with {x}.', '{X}. Could I speak to somebody above you?', 'I have thirty square metres. None of them is for {x}.', '{X}. I can get that by opening the window.', 'They gave me {x} at the council too.', 'My parking runs out in four minutes and you say {x}.', 'Do I look like somebody who goes home with {x}?', 'I will put {x} back down here, and we will both forget it.', 'You looked so sure, too.', '{X}. The whole stairwell will hear about this.', 'I said it slowly. I pointed. And you heard {x}.'],
    ok: ['Good. I have brought my own bag.', 'Will it fit in the lift? Never mind. Sold.', 'No receipt, please. We have not met.', 'I will say it came from somewhere expensive.', '{X}. I have asked for that at three counters.', '{X}. The neighbours have had that for years. Now we are even.', 'That is exactly what the hall has been missing.', '{X}. That was worth getting off the tram for.', 'Yes. I will carry it home under my coat.', 'That solves it. I had already written to the paper.', 'And you did not ask what it was for. I will be back.', 'I like it. Do not tell anybody, or they will put up the rent here.'],
    first: ['I did not know you could simply buy {x}. Double.', '{X}. I want to be the first in the building. Double.', '{X}? In this street? Double.', 'In a month everybody will have {x}. I have it today. Double.', '{X}. I thought they had moved that to the outskirts. Double.', '{X}, over the counter, in daylight. Double.'],
    love: ['{X}! I will put it in the window, so they can see it from the bus.', '{X}. I am walking home with this. The long way.', 'Nothing this nice has ever happened to me in this postcode.', '{X}! Take what I have. I will walk to work until the first.', 'Do not wrap it. I will hold it all the way.', '{X}. I have to find somebody and say it out loud.'],
    hate: ['{X}. I moved to this side of town to get away from that. Half.', 'Half. If anybody asks, somebody had left it on the stairs.', '{X}. Put it in a bag nobody can see through. Half.', 'I pay half for things I have to hide when people come.', 'It does the job, and I will be in another room while it does. Half.', 'So it has come to {x}. Half.'],
    bye: ['I would rather wait for the shop across the street.', 'I gave up my seat in the tram for this.', 'I have been served faster at the council.', 'I could have applied for it and been turned down by now.', 'Never mind. I got used to the motorway, I will get used to this.', 'You will hear from me. In writing.', 'I will do what everybody does here. I will move.', 'I am going to stand outside for a while and look in.'],
    abroad: ['One of them is from another harbour. The other one pretends not to notice.', 'They do not speak the same language. One of them speaks louder and louder.', 'The one from away said good morning. Nobody does that here.', 'It is new in town. It stands still in the middle of the pavement and looks up.', 'One of them comes from another harbour. The city has no form for that.', 'It has come all this way to be ignored.', 'They shook hands. The one from here counted its fingers afterwards.']
  },

  ALONE: {
    itch: 'Something rattles.', did: 'came apart in the machine',
    nudge: 'There is nothing left to mix. But some of this rattles when you pick it up, and there is a machine for that.',
    rumour: 'He has seen somebody put it in the machine. He had to look away.',
    none: ['It came out exactly as it went in. It is all one piece.', 'The machine opened it, had a look and closed it again.', 'One screw came out. It belonged to the machine.', 'There is nothing inside. The machine looked twice.', 'It would not let go of itself.', 'The machine says this is as small as it gets.', 'It came out as it was, only combed.', 'The machine tried from both ends. Nothing came loose.', 'The machine shook its head. You did not know it had one.', 'It is the same all the way through. Some things are.', 'It went round twice and came out a little warmer. That was all.', 'The machine asked for a bigger screwdriver. There is no bigger screwdriver.', 'It was returned with a small slip: nothing to remove.', 'A long silence. Then it was pushed back out, quite gently, whole.'],
    again: ['The machine has been through this one. You save your money.', 'It has seen the inside of that machine and has nothing to add.', 'There is nothing more to get out of it.', 'The machine remembers this one. It keeps the lid shut.'],
    abroad: ['It is from another harbour. It does not fit in the lid.', 'The machine does not know this make.', 'The machine only takes things from this city. It is not ashamed of it.', 'It has a smell of somewhere else. The machine pushed it back out.'],
    what: 'It takes things apart, one at a time. Pick up something that rattles, and then tap the machine.',
    working: 'It turns, and looks for the screw.', poor: 'The machine wants its coins first. It has been cheated before.'
  }

},
{
  RIDDLES: {
    Asphalt: 'It came hot, it was rolled flat, and now everybody walks on it.',
    Electricity: 'It lives in the wall behind two small holes. You only touch it once.',
    Crowd: 'Two thousand elbows, and each of them says that he is not part of it.',
    Gossip: 'It goes from door to door, and it is a little fatter at each one.',
    Money: 'You cannot eat it, wear it or sleep under it, and everybody gets up at six for it.',
    Coffee: 'Nobody in this city says good morning until they have had it.',
    Form: 'Your name goes here, and here, and in capitals there. It still does not know who you are.',
    Queue: 'It has a head, a tail and forty feet, and it hardly moves.',
    'Street lamp': 'It stands on one leg on the corner and hangs its head.',
    'Cash machine': 'It lives in a wall, asks for a secret and hands you what was already yours.',
    Neighbour: 'You know his cough, his music and his bathwater. You do not know his name.',
    Phone: 'It is flat and black, and the whole tram is looking down into it.',
    'Power cut': 'When it comes, everything stops. When it goes, all the clocks are wrong.',
    Argument: 'You win it the next morning, in the shower, alone.',
    'Light bulb': 'It hangs from the ceiling by a string, and there is nothing in it but a hair.',
    'Small talk': 'Take away the weather and there is nothing left of it.',
    Secret: 'You promised not to pass it on, and so did the person you passed it on to.',
    'Cold coffee': 'You made it yourself, an hour ago, and then somebody asked you something.',
    Dandelion: 'Blow on it, and next year there are a hundred.',
    'Traffic light': 'It has three eyes, one above the other, and grown men stop for it.',
    Tram: 'It has a driver, and it cannot get lost.',
    Roundabout: 'It has four ways out, and some people never find one.',
    'Wrong number': 'It rang, you ran for it, and it was somebody else\'s mother.',
    Helpline: 'It thanks you for waiting, so that you will go on doing it.',
    Stamp: 'Its face is made of rubber. It hits the paper once, and then you are allowed.',
    'Coffee machine': 'The whole office gathers round it to be comforted, and it is not a person.',
    Television: 'It took the place of the fire. The whole family still sits and stares into it.',
    Drizzle: 'Everybody agrees that it is not raining, and everybody is wet.',
    Debt: 'You took out a loan to get rid of it, and now there is more of it.',
    Fine: 'You get one for standing still, and another one for still standing there.',
    Bus: 'A long red room on wheels. Forty people sit in it and look at the backs of each other\'s heads.',
    Apology: 'It was going so well, until somebody said but.',
    Strike: 'It only works if nobody does.',
    CCTV: 'It saw the whole thing from up there, and all it did was remember.',
    Pothole: 'There is nothing there at all, and it can break a wheel.',
    Radio: 'It has one big round ear, and it is the one that does the talking.',
    Taxi: 'It has a lamp on the roof to tell you that it is free. Get in and see.',
    Photo: 'Somebody closed their eyes for a moment, and now they are closed for good.',
    'Parking meter': 'It sells minutes, and takes none back.',
    Burglar: 'He only visits when you are out, and he never brings anything.',
    Promise: 'First you give it. Then you have to keep it.',
    Cinema: 'You pay to sit in the dark with strangers, and all of you look the same way.',
    Excuse: 'The later you are, the better it has to be. It is never your fault.',
    Graffiti: 'It is signed, and nobody saw who did it.',
    'Paper jam': 'Nothing gets through, nobody is hurt, and all of it is flat.',
    'Pen on a chain': 'The only prisoner in the whole bank, and it has not done anything.',
    Bicycle: 'It falls over when it stands still, so you have to keep going.',
    Lift: 'You walk into it, turn round and look at the door.',
    Pigeon: 'It nods at everything you say, and it is only there for the bread.',
    Kebab: 'It turns round all day and gets thinner, and nobody wants it before two in the morning.',
    Tunnel: 'It is a hole, and it has daylight at both ends.',
    'Car park': 'People walk round in it for an hour, looking for something they put there themselves.',
    'Lost umbrella': 'You had it when the rain began. You did not have it when the rain stopped.',
    'Small print': 'It was written so that nobody would read it.',
    'Forgotten statue': 'He has been pointing at the same thing for years, and nobody has turned to look.',
    'Lift music': 'You could hum all of it, and you have never once listened.',
    Monday: 'It is the only thing in this city that has never once been late, and nobody waits for it.',
    Rat: 'It has left more ships than you have boarded.',
    'Rubbish truck': 'It has breakfast outside every house in the street, at five, going backwards.',
    Takeaway: 'There are two forks in the bag, and one person at the table.',
    Barbecue: 'It is lit out of doors, by a man who does not cook indoors.',
    Opinion: 'Everybody has one. You did not ask.',
    'Bank robbery': 'Everybody lies down on the floor, and nobody is tired.',
    Prison: 'Every door is locked, and the people who live there are the ones without a key.',
    Underground: 'A thousand people are standing beneath your feet just now, and none of them is dead.',
    Tourist: 'He is the only one who looks up, and you walk into him.',
    'Lost property': 'Everything in there belongs to somebody, and nobody comes.',
    'Old record': 'There is one single line on it, and it takes twenty minutes to reach the middle.',
    'Burst pipe': 'It is raining on the third floor, and only there.',
    Crumbs: 'They tell everybody what you had, and where you sat.',
    Door: 'It is knocked on and slammed, and it still lets people in.',
    Hangover: 'You paid for it last night, and it was delivered this morning.',
    Loophole: 'It is made of nothing at all, and lawyers live on it.',
    'Sick day': 'You get it by coughing into the telephone.',
    Weekend: 'It begins with a beer and ends with an iron.',
    Deadline: 'You have known about it since March, and it is tomorrow at nine.',
    'Flat-pack shelf': 'It came in forty parts, and you built it out of thirty-eight.',
    'Blind date': 'Two people have dressed up, and both of them have planned how to leave.',
    Hotel: 'The beds are made every day, and not one of them has been slept in.',
    Sofa: 'It has two arms and no hands, and it takes the coins out of your pocket.',
    Bench: 'Somebody\'s name is screwed onto it, and you sit down on the name.',
    'Awkward silence': 'Two people make it together without a word, and both of them want it to stop.',
    Balcony: 'It belongs to the flat, and you have to go outside to get into it.',
    'Washing machine': 'It has one round eye, and now and then your trousers look out.',
    Insurance: 'You pay for it every year, and you hope that you never get to use it.',
    Rent: 'It buys you the same four walls every month, and they are never yours.',
    Plumber: 'He looks at it, he sucks air through his teeth, and it gets expensive.',
    'Waiting room': 'Everybody in there is hoping to hear their own name.',
    Suitcase: 'All that you own is folded up in it, and it stands beside the door.',
    Refund: 'You spent it, you raised your voice, and now you have it again.',
    Accident: 'Two people swap names and addresses, and neither of them is in love.',
    'Allen key': 'It has six sides, it came with the shelf, and there are ten more in the drawer.',
    Doctor: 'The only one who asks how you are and writes down the answer.',
    Ambulance: 'Everybody makes room for it, and nobody wants a seat.',
    'Remote control': 'Whoever is holding it rules the sofa.',
    'Old magazine': 'Everybody who has ever read it was waiting for something else.',
    Manual: 'It was found in a drawer, and a whole city does as it says.',
    Magnet: 'It pulls with both arms, and it has no hands.',
    Socket: 'Two small holes in the wall. No mouse has ever lived there.',
    Wire: 'It is thinner than your finger, and it has been in every room in the house.',
    Telephone: 'You talk into one end of it, and nobody in the room answers.',
    Engine: 'It drinks, it coughs, it gets hot, and it is as strong as forty horses.',
    Petrol: 'There is one finger of it left, and nobody thirsty touches it.',
    Doorbell: 'You press on it out here, and somebody gets up in there.',
    Minutes: 'It knows what all of them said, and nobody has ever spoken to it.',
    Basement: 'The whole house stands on top of it, and nobody asks it up.',
    Lawnmower: 'It eats all summer, and spits out everything it has eaten.',
    Timetable: 'It knows when everybody is leaving, and it stays where it is.',
    'Kebab pizza': 'It came in a square box, it is round, and you eat it in triangles.',
    'Answering machine': 'It takes your calls, and it only does it when you are out.',
    Switchboard: 'It has four hundred holes, and everything that is said goes through one of them.',
    Copper: 'Thieves love it, and it is neither silver nor gold.',
    Moped: 'It is small, its owner is seventeen, and four streets know when he comes home.'
  },
  PAIR: {
    'Street+Neighbour': 'You saw each other too early. Now you have a whole block to look surprised in.', 'Money+Debt': 'It went in at one end. Nothing has come out at the other.', 'Neighbour+Small talk': 'He asks how you are. He already knows.', 'Phone+Commuter': 'He has not looked up since breakfast. There was a sunset.', 'Bank+Bank': 'They have merged. There is one queue now, and it is twice as long.',
    'Lift+Lift': 'You press both buttons. Both of them come, and both are going down.', 'Door+Queue': 'Somebody has been in there for twenty minutes. Nobody has heard the tap.', 'Door+Sofa': 'You tilt it, you turn it, you take the legs off. Now you have four legs.', 'Flat+Park': 'With a view of the park, it says. You have to stand on the sink.', 'Bar+Telephone': 'He is on his way, he says. He has said it three times.',
    'Couple+Small talk': 'Did you buy milk, she asks. Yes, he says. That was Tuesday.', 'Electricity+Sofa': 'It goes up and down now. Grandfather has been up there since noon.', 'Electricity+Flat-pack shelf': 'There is a light on it now. You can see how crooked it is.', 'Electricity+Lift music': 'It is a little louder now. Nobody in the lift has noticed.',
    'Electricity+Flat battery': 'It gets warm. That is as much as it will say.', 'Office+Roundabout': 'They have been round this before. They agree to come back to it.', 'Stairwell+Money': 'It was a coin. You can hear it all the way down to the cellar.', 'Jazz+Queue': 'The man at the counter has stopped serving, to listen. Nobody minds.', 'Jazz+Moving box': 'You found it at the bottom, and now nobody is packing.',
    'Lost umbrella+Monday': 'It is raining, of course. You know exactly where you left it.', 'Lost umbrella+Street': 'Three people walk past and look for the owner. The fourth one is dry now.', 'Idea+Debt': 'He has a plan to get out of it. It costs a little to begin with.', 'Corner+Sandwich': 'You eat it leaning on the wall. It counts as lunch.',
    'Monday+Strike': 'The boss opened up himself. He could not find the light switch.', 'Monday+Sick day': 'By ten past nine you feel much better.', 'Coffee+Debt': 'You owe for this one, too. You drink it slowly.', 'Commuter+Student': 'One of them is going to work and the other is going home. It is ten to seven.', 'Tourist+Tourist': 'They ask each other the way. They both set off, in different directions.',
    'Street+Street lamp': 'They have stood beside each other for years. Neither of them has said anything.', 'Asphalt+Motorway': 'There is more of it now. It is full already.', 'Protest+Loudspeaker': 'What do we want? Krrrsh. When do we want it? Krrrsh.', 'Street+Scandal': 'People cross over to get a better look at it.', 'Car+Traffic light': 'Somebody behind you uses the horn. It has been green for one second.',
    'Drizzle+Café': 'Nobody in there has come for the coffee.', 'Neighbour+Car': 'He washes it every Saturday, and looks at yours.', 'Money+Fine': 'Paid. There is another one under the wiper.', 'Money+Parking meter': 'It swallows, and goes on counting.', 'Crowd+Accident': 'Eleven people saw it. That makes eleven accidents.', 'Crowd+Concert': 'They came for one song. He is saving it for the end.',
    'Crowd+Drizzle': 'Umbrellas, and all of them at eye height.', 'Gossip+Lie': 'You have mixed them, and now nobody can tell which is which.', 'Gossip+Corner': 'It stops talking when you come round it.', 'Asphalt+Gossip': 'You drop it in the road. Within a minute somebody has picked it up.', 'Asphalt+Money': 'The money goes into the road. Next year the road asks for more.',
    'Asphalt+Coffee': 'They look exactly the same. You make a note of which one is for drinking.', 'Asphalt+Sausage': 'It was on the ground for four seconds. It is still for sale.', 'Asphalt+Form': 'It sticks. You now have a piece of road that has to be signed for.', 'Asphalt+Phone': 'Face down, of course. The asphalt is fine.', 'Asphalt+Neighbour': 'He sweeps his half of it.',
    'Asphalt+Light bulb': 'Pop. You will be finding pieces of it until spring.', 'Asphalt+Politician': 'He cut the tape and made a speech. It was the tape round a hole.', 'Asphalt+Café': 'Two tables on the pavement. The soup has a thin layer of street.', 'Asphalt+Scandal': 'It has been covered up. There is a bump.', 'Asphalt+Dandelion': 'They have met before. The flower won.',
    'Asphalt+Power cut': 'Black on black. You find the kerb with your knee.', 'Asphalt+Monday': 'You cannot see where the one stops and the other begins.', 'Asphalt+Saxophone': 'Somebody has put a hat down in front of it. There is a coin in the hat.', 'Electricity+Sausage': 'The sausage sat up. It will not say what it saw.', 'Electricity+Café': 'Every socket is taken. They have been since ten.',
    'Electricity+Cold coffee': 'It is hot again. It knows what it has been through.', 'Electricity+Traffic light': 'All three at once. The man has put on all three hats.', 'Electricity+Politician': 'He did not notice a thing. He went on waving.', 'Electricity+Dandelion': 'There was a small bang, and it is bald.', 'Electricity+Pigeon': 'It sits on it all day long. Nothing has ever happened.',
    'Electricity+Drizzle': 'You both take a step back.', 'Electricity+Monday': 'It has been tried. It lay down again.', 'Electricity+Form': 'There is a small hole burned through line four. That is the one with your name.', 'Electricity+Neighbour': 'He has been on your meter since the first evening. He says it was like that.', 'Electricity+Street lamp': 'It is so bright now that the whole street looks guilty.',
    'Electricity+Car': 'It makes no sound at all now. You find out when it is behind you.', 'Electricity+Scandal': 'The whole street had seen it before he had his trousers on.', 'Electricity+Secret': 'There was a crackle, and then it came out of the loudspeaker on the square.', 'Electricity+Tram': 'It has set off without the driver. Nobody on board has noticed.',
    'Electricity+Light bulb': 'It lights up. You were hoping for more, but it is very pleased.', 'Electricity+Power cut': 'They have just missed each other.', 'Electricity+Electricity bill': 'You switch on the lamp to read it. That is on it, too.', 'Electricity+Saxophone': 'One very long note. The saxophone says that it was intended.', 'Crowd+Café': 'There is one free table. There is something on the chair.',
    'Crowd+Phone': 'They have fallen into step. So have the thumbs.', 'Crowd+Street lamp': 'They stand under it and wait. Nobody has said for what.', 'Crowd+Small talk': 'Two hundred people ask each other if they have had far to come.', 'Crowd+Dandelion': 'Trodden flat. It will be up again before they are home.', 'Crowd+Burglar': 'He comes out on the other side with six wallets and says excuse me.',
    'Crowd+Monday': 'Nobody came.', 'Crowd+Celebrity': 'The hat did not help.', 'Crowd+Free lunch': 'It is gone. So is the tray.', 'Crowd+Coffee': 'There are four cups. You have never been so popular.', 'Crowd+Money': 'They have agreed to share it. It has not been seen since.', 'Crowd+Sausage': 'There is one sausage. It has become very quiet.',
    'Crowd+Corner': 'Half of them come round it from one side and half from the other. Sorry. Sorry.', 'Crowd+Queue': 'They would like to know what it is for before they join it. They have joined it.', 'Crowd+Protest': 'Some of them were only going to the shops. They are shouting too now.', 'Crowd+Power cut': 'Everybody takes hold of somebody. When the light comes back, they let go.',
    'Crowd+Cash machine': 'You cover the keys with your hand. They all look up at the sky.', 'Crowd+Electricity bill': 'They are to split it. Not one of them has ever had a hot bath, they say.', 'Crowd+Light bulb': 'It takes one of them. The rest are telling him how.', 'Crowd+Traffic jam': 'They have got out to see what is holding things up. It is them.', 'Crowd+Bribe': 'There were not enough envelopes.',
    'Crowd+Loophole': 'They went through it one at a time. The last one shut it behind him.', 'Gossip+Form': 'It has to be in capital letters. That took the fun out of it.', 'Gossip+Sausage': 'The butcher leans over. Guess who is buying for two again, he says.', 'Gossip+Street lamp': 'The lamp was there that night. It is not saying anything.', 'Gossip+Protest': 'There were forty of them. By evening there had been four thousand.',
    'Gossip+Power cut': 'It runs perfectly well without.', 'Gossip+Argument': 'Now there are sides.', 'Gossip+Traffic jam': 'It goes from car to car through the windows, and it is in town before you.', 'Gossip+Police officer': 'He cannot use it as evidence. He would like to hear it again.', 'Gossip+Helpline': 'She is not allowed to talk about that, she says. Then she says: go on.',
    'Gossip+Burglar': 'So now he knows who sleeps well.', 'Gossip+Lift': 'It stops when the doors open. It goes on when they have closed.', 'Gossip+Square': 'It goes once round the square and sits down next to you.', 'Gossip+Roundabout': 'It has been all the way round. When it gets back to you, you are in it.', 'Gossip+Wrong number': 'You do not know any of these people. You ask what happened next.',
    'Gossip+Headline': 'Now that it is in the paper, people have stopped believing it.', 'Gossip+Complaint': 'Nobody has signed it. Everybody knows the handwriting.', 'Gossip+Tram': 'The man behind you has stopped turning his pages.', 'Gossip+Detective': 'He writes it down, under probably.', 'Gossip+Coffee': 'It takes two cups, and somebody who is not there.',
    'Gossip+Bank': 'By noon everybody has taken their money out. It was meant as a joke.', 'Gossip+Telephone': 'It is two hours later, and your ear is warm.', 'Gossip+Secret': 'That is the end of that, then.', 'Gossip+Dandelion': 'One puff, and it is all over the neighbourhood.', 'Gossip+Small talk': 'It began with how are you. By closing time nobody has bought any milk.',
    'Gossip+Corner shop': 'She weighs your tomatoes and tells you who else is having tomatoes.', 'Gossip+Cold coffee': 'They forgot to drink it. It was that good.', 'Gossip+Monday': 'They say it was a day off, until somebody found the page about it.', 'Money+Sausage': 'That is how you get a sausage. You have a sausage.', 'Money+Street lamp': 'You look for the slot. There is no slot. It seems to be free, and that worries you.',
    'Money+Argument': 'Now it is about money. It was the whole time.', 'Money+Electricity bill': 'Nobody has ever paid one before. They have sent a man to see if you are well.', 'Money+Corner shop': 'You only wanted some change. You come out with a cabbage.', 'Money+Dandelion': 'It has managed without so far.', 'Money+Traffic jam': 'You offer the man in front money to move. He says he would love to.', 'Money+Cold coffee': 'Same price.',
    'Money+Complaint': 'He is still not satisfied, he says, and puts it in his pocket.', 'Money+Monday': 'You try to pay somebody to take it. They ask to see it first.', 'Money+Saxophone': 'You pay for something cheerful. It turns out the same as before.', 'Money+Coffee': 'It has gone up since yesterday. You pay. You will pay tomorrow, too.', 'Money+Form': 'There is a fee for the form. There is a form for the fee.',
    'Money+Scandal': 'For that sum he never saw a thing.', 'Money+Telephone': 'You have bought four minutes. Three of them go to saying who you are.', 'Money+Cash machine': 'You put it back in. For the first time it says thank you.', 'Money+Small talk': 'You ask what he earns. The weather stops at once.', 'Money+Power cut': 'You count it twice in the dark and get two different sums.',
    'Money+Bribe': 'The envelope will not close.', 'Money+Sale': 'You have saved so much that there is none left.', 'Coffee+Form': 'It leaves a brown ring. On the second floor that counts as a stamp.', 'Coffee+Sausage': 'Somebody who has been up all night says thank you.', 'Coffee+Street lamp': 'Neither of them is going to sleep now.', 'Coffee+Protest': 'What do we want? Two with milk and one without.',
    'Coffee+Headline': 'You have read the whole page before you see that it is Tuesday\'s.', 'Coffee+Car': 'There is a holder for the cup. It was made for a smaller cup.', 'Coffee+Complaint': 'It is too hot. You put that in writing. Now it is too cold.', 'Coffee+Motorway': 'It is in your lap.', 'Coffee+Bank': 'The coffee is free in there. It is the dearest cup in the city.',
    'Coffee+Cold coffee': 'Lukewarm. You have ruined both.', 'Coffee+Police officer': 'He insists on paying. It is awkward for both of you.', 'Coffee+Burglar': 'He takes it black. He takes the cup, too.', 'Coffee+Pigeon': 'It walks in a circle now, very fast.', 'Coffee+Hangover': 'They are fighting it out in there. You will know who won around three.', 'Coffee+Scandal': 'It came out through the nose.',
    'Coffee+Phone': 'Straight over it. It looks the same. It always looks the same.', 'Coffee+Traffic jam': 'The cup was full when you got here.', 'Coffee+Bus stop': 'You look down into the cup. When you look up, there has been a bus. So they say.', 'Coffee+Saxophone': 'The same tune, only sooner.', 'Coffee+Dandelion': 'Before the crates came they made it out of these. Nobody asked for a second cup.',
    'Street+Form': 'You need a form to walk here. He was joking, he says. Then he checks.', 'Street+Phone': 'He walked into the lamp post, said sorry to it and went on stroking.', 'Street+Roundabout': 'It leads back to the same street. You act as if you meant to.', 'Street+Pigeon': 'The pigeon uses the crossing. The people do not.',
    'Street+Politician': 'He crosses over to shake a hand, sees whose it is and crosses back.', 'Street+Café': 'They have put one chair out on the pavement. That means it is summer.', 'Street+Sausage': 'It rolls. It is surprising how far a sausage can roll.', 'Street+Sale': 'The racks are out on the pavement. A man is trying on trousers in the rain.',
    'Street+Hot dog': 'You eat it standing up, leaning forward, like somebody who has learned.', 'Street+Traffic jam': 'This used to be a street.', 'Street+Monday': 'Everybody is walking the same way. None of them wants to get there.', 'Form+Scandal': 'It has to be handed in at least two weeks before it happens.', 'Form+Sausage': 'There is one line for the contents. They have attached nine pages.',
    'Form+Telephone': 'You can do it all by telephone. They will send you a form.', 'Form+Power cut': 'You fill it in by candle. There is no box for the wax.', 'Form+Argument': 'Box seven: who started it. Both of them have filled it in.', 'Form+Small talk': 'How are you? Tick one box only.', 'Form+Secret': 'Under name you have written that you would rather not say.',
    'Form+Dandelion': 'It was turned down. It is growing anyway.', 'Form+Complaint': 'It is the right form. It is the wrong green.', 'Form+Idea': 'It has to fit on one line, and it may not touch the edges.', 'Form+Protest': 'They would like to be angry on Thursday, between two and four.', 'Form+Burglar': 'Occupation, it says. He chews the pen for a long time.',
    'Form+Saxophone': 'How sad is it, on a scale from one to five? Use a separate sheet.', 'Form+Neighbour': 'He has applied for your tree to be shorter.', 'Form+Motorway': 'It will be ready in nineteen years. That is only the form.', 'Form+Bribe': 'There is no form for that. He waits while you work it out.', 'Form+Camera': 'Look straight ahead. Do not smile. Do not look like that, either.',
    'Form+Monday': 'It is dated Tuesday. You are asked to come back when that is true.', 'Form+Loophole': 'You have filled in the part that is missing.', 'Scandal+Sausage': 'It was horse.', 'Scandal+Small talk': 'Terrible, they say. Terrible. They pull their chairs closer.', 'Scandal+Apology': 'He is truly sorry that somebody found out.', 'Scandal+Monday': 'By Tuesday there was another one.',
    'Scandal+Old magazine': 'She was married to him? To him? You have to sit down.', 'Scandal+Neighbour': 'He saw it arrive. He saw it leave, too, at half past four.', 'Scandal+Secret': 'The secret was worse.', 'Scandal+Cold coffee': 'It was hot this morning.', 'Scandal+Loophole': 'He did nothing illegal. He says it very slowly.', 'Scandal+Burglar': 'He is shocked. He had no idea that people did such things.',
    'Queue+Argument': 'He says he was only going to ask something.', 'Queue+Secret': 'It got to the counter before you did.', 'Queue+Bribe': 'You are at the front now. You can feel it in the back of your neck.', 'Queue+Police officer': 'All of them try to look innocent at the same time. It looks terrible.',
    'Queue+Bus stop': 'Somebody thought that he saw it. Now the last are first.', 'Queue+Sausage': 'The smell gets to the front long before you do.', 'Queue+Café': 'Everybody can see the man who finished his cup at half past ten.', 'Queue+Small talk': 'You have both said that it is long. There are forty minutes left.', 'Queue+Queue': 'They have got mixed up. The man at the front is also last.',
    'Queue+Corner': 'You cannot see the end of it from here. That is how they got you to join.', 'Queue+Protest': 'They storm the bank, one at a time.', 'Queue+Power cut': 'They are still standing there. You can hear them not moving.', 'Queue+Camera': 'Nine backs of heads.', 'Corner+Argument': 'Both of them stormed off round it. Both of them are standing there, waiting.',
    'Corner+Street lamp': 'A man is leaning on it with his collar up. He is waiting for his dog.', 'Corner+Burglar': 'He looks round it carefully. You are looking round it from the other side.', 'Café+Argument': 'They quarrel in whispers. Everybody is following the whispers.', 'Café+Sausage': 'It has a longer name now, and it costs double.',
    'Café+Power cut': 'They put out candles. Two people who came to break up are still there.', 'Café+Protest': 'They were going to storm the place. They are having the soup.', 'Café+Rat': 'It ran under table four. Table four was just leaving.', 'Café+Café': 'Same cake, same chairs, same man with the same novel.', 'Café+Burglar': 'He pays. He has to live here, too.',
    'Café+Cold coffee': 'They will heat it up for you. There is a price for that.', 'Street lamp+Street lamp': 'They have stood like this for years, forty metres apart.', 'Street lamp+Neighbour': 'It shines straight into his bedroom. You have heard about it.', 'Street lamp+Dandelion': 'It thinks it is noon. Nobody has the heart to tell it.',
    'Street lamp+Dark alley': 'With light it is just an alley. Two of the eyes were a cat.', 'Street lamp+Electricity bill': 'You ask who pays for that one. You do.', 'Street lamp+Lap dog': 'Yes. Of course it did.', 'Street lamp+Couple': 'It goes out for a moment. It has good manners.', 'Street lamp+Burglar': 'He walks round the light the way other people walk round a puddle.',
    'Cash machine+Argument': 'You shout at it. It asks if you would like a receipt.', 'Cash machine+Power cut': 'It went dark with your card in its mouth.', 'Cash machine+Pensioner': 'She has found her glasses. Now she is looking for the card.', 'Cash machine+Small talk': 'It wishes you a nice day. It is the longest talk you have had since Friday.',
    'Sausage+Sausage': 'One in each hand. Now you cannot get at your money.', 'Sausage+Neighbour': 'He could smell it through the wall. He has brought a plate.', 'Sausage+Power cut': 'When the light comes back there are four of you and no sausage.', 'Sausage+Police officer': 'He has not had dinner. For a moment he is almost nice.', 'Sausage+Politician': 'He eats it for the cameras. It is his fifth today.',
    'Sausage+Lap dog': 'Gone. The dog has the face of a saint.', 'Sausage+Burglar': 'He puts it in his pocket. It is for the dog, he says. You ask which dog.', 'Sausage+Doctor': 'She asks how many a week. You look at the floor.', 'Sausage+Post office': 'It came on Thursday. The whole street had known since Tuesday.', 'Sausage+Loophole': 'By law it is bread.',
    'Sausage+Stamp': 'Inspected, it says. It does not say how it went.', 'Sausage+Saxophone': 'Somebody has tried to blow into the wrong one.', 'Sausage+Argument': 'Mustard under or mustard over. They have stopped speaking.', 'Sausage+Camera': 'It does not have a good side.', 'Sausage+Secret': 'That is what it is made of.', 'Sausage+Sale': 'You came for one. You are walking home with forty, and nine dogs.',
    'Neighbour+Electricity bill': 'Yours is higher than his. How does he know that?', 'Neighbour+Dandelion': 'It has come over from your side, he says.', 'Neighbour+Wrong number': 'You can hear it ringing on the other side of the wall.', 'Neighbour+Sale': 'He got the same one for half.', 'Neighbour+Burglar': 'He did not see a thing. He can describe the shoes.',
    'Neighbour+Loan': 'He still has your ladder. You can see it from the window.', 'Neighbour+Argument': 'He has turned off the tap, so as to hear better.', 'Neighbour+Secret': 'He has known since Easter.', 'Neighbour+Protest': 'He is on their side. He would like them to do it in another street.', 'Neighbour+Monday': 'Already, he says, on the other side of the wall.',
    'Protest+Bank': 'The bank has closed for lunch. That was on Tuesday.', 'Protest+Traffic light': 'It is red. All four thousand of them stop.', 'Protest+Tram': 'It is stuck behind them. The driver has started to shout along.', 'Protest+Politician': 'He walks at the front and asks the others what it is about.', 'Protest+Power cut': 'They are still shouting. Nobody can read what they want.',
    'Protest+Drizzle': 'The signs have run. Now they want something else.', 'Protest+Protest': 'They meet in the middle and want exactly the same thing. It is very awkward.', 'Protest+Argument': 'They cannot agree on what to write on the sign.', 'Protest+Camera': 'They were just about to go home. They start again from the beginning.',
    'Phone+Dandelion': 'You hold the one up in front of the other. Nothing happens, but it felt right.', 'Telephone+Politician': 'He holds it to his ear and nods all the way past you. The cord is in his other hand.', 'Phone+Fountain': 'It went to the bottom. People threw coins after it.', 'Phone+Underground': 'Four hundred bent necks. It looks like a prayer.',
    'Phone+Cinema': 'He looks down at the small one all the way through the big one.', 'Telephone+Journalist': 'It stays between us, she says. You can hear her pencil.', 'Telephone+Argument': 'He has hung up. He rings back to say that he has hung up.', 'Telephone+Secret': 'Are you alone? Yes, you say. There are nine of you on the line.', 'Phone+Traffic light': 'The man beside it has changed his hat. Nobody saw it.',
    'Phone+Burglar': 'He took a whole sack. He does not know what they are either.', 'Telephone+Saxophone': 'You hold it up to the music. Somebody at the other end has gone quiet.', 'Motorway+Small talk': 'He tells you which exit he would have taken.', 'Motorway+Bicycle': 'He has all four lanes to himself. He rings before he changes.',
    'Motorway+Dandelion': 'It came up in the fast lane. It is in no hurry.', 'Bank+Argument': 'The bank is very sorry. There is a fee for how sorry.', 'Bank+Power cut': 'The vault is open. So far only you know.', 'Bank+Small talk': 'He asks about your children. He wants to know what they earn.', 'Bank+Secret': 'They have a whole cellar full of those.',
    'Bank+Pigeon': 'It nods at every rate they offer. They have given it a card.', 'Power cut+Power cut': 'It is impossible to see whether it worked.', 'Power cut+Light bulb': 'You change it. You sit there for a while. You change it back.', 'Power cut+Electricity bill': 'The cheapest evening of the year. Nobody enjoys it.', 'Power cut+Argument': 'They go on in the dark. One of them is shouting at the coats.',
    'Power cut+Burglar': 'He is standing completely still. So are you.', 'Power cut+Television': 'The family look at each other. The youngest has grown a beard.', 'Power cut+Couple': 'They hold hands in the dark. There are three hands.', 'Power cut+Camera': 'You have a very good picture of the dark.', 'Power cut+Saxophone': 'You cannot see who it is. Nobody asks him to stop.',
    'Power cut+Monday': 'The alarm did not go off. It is the best Monday in years.', 'Power cut+Corner shop': 'All the ice cream has to be eaten. It is a hard evening for everybody.', 'Argument+Argument': 'They agree on one thing now, and it is you.', 'Argument+Small talk': 'They have agreed to stick to the weather. They do not agree about the weather.',
    'Argument+Traffic jam': 'She has got out and walked. He can still see her. He waves.', 'Argument+Secret': 'It came out in the middle of a sentence about the dishes.', 'Argument+Dandelion': 'He has picked her one. It is a start.', 'Argument+Lift': 'They stop when Mrs Lie gets on. She rides along to the top.', 'Argument+Sale': 'Both of them have hold of the same jumper.',
    'Argument+Saxophone': 'It makes them both cry. They will carry on tomorrow.', 'Argument+Bus stop': 'Neither of them will be first to say that it is not coming.', 'Argument+Electricity bill': 'Who left the light on in the cellar? Neither of them has a cellar.', 'Argument+Camera': 'They smile until it has clicked.', 'Argument+Burglar': 'He stood behind the curtain for two hours. He thinks that she is right.',
    'Argument+Loophole': 'He did say that he was sorry. He never said what for.', 'Light bulb+Politician': 'He promises one in every window. He points at the ones that are there already.', 'Light bulb+Committee': 'They have voted for light, by four to three.', 'Light bulb+Light bulb': 'You can see everything now. You switch one of them off.', 'Light bulb+Burglar': 'He has changed it for you. He could not see what he was doing.',
    'Light bulb+Monday': 'It went at ten to seven, with a small noise.', 'Small talk+Burglar': 'Cold for the time of year, he says, with one leg through the window.', 'Small talk+Monday': 'Monday, he says. Yes, she says. Monday.', 'Small talk+Doctor': 'It is only a party, but you mention your knee. She looks for the door.', 'Small talk+Secret': 'Did you have a nice weekend, she asks. He goes red to the ears.',
    'Small talk+Traffic jam': 'You have wound down the window. His name is Geir.', 'Small talk+Power cut': 'Has yours gone, too? Yes. Mine has gone, too.', 'Traffic jam+Traffic jam': 'They have met in the middle. It is a small town now, with its own mayor.', 'Traffic jam+Dandelion': 'The man in the third car has seen it open and close.', 'Traffic jam+Parking meter': 'It is the only thing in the street that is moving.',
    'Traffic jam+Politician': 'He will do something about it, he says, from the bus lane.', 'Traffic jam+Parking space': 'Everybody can see it. Nobody can get to it.', 'Traffic jam+Getaway car': 'They are two cars behind the police. Everybody has turned off the engine.', 'Traffic jam+Saxophone': 'He is standing on the roof of his car and playing. Nobody is using the horn.',
    'Traffic jam+Monday': 'Every one of them had left early to avoid it.', 'Secret+Secret': 'They swear not to tell each other.', 'Secret+Couple': 'They have one each, and they both know both.', 'Secret+Saxophone': 'You can hear that there is somebody he is not telling you about.', 'Cold coffee+Cold coffee': 'Two cups, both forgotten. It must have been a good conversation.',
    'Cold coffee+Potted plant': 'It drinks it. It has stopped asking what it is.', 'Cold coffee+Barista': 'He has to sit down for a moment.', 'Cold coffee+Student': 'He drinks it. It might even be his.', 'Bribe+Bribe': 'They hand each other the same envelope. Both feel they did well.', 'Bribe+Traffic warden': 'It is evidence now. They have sent you a thank-you note.',
    'Bribe+Camera': 'Everybody in the picture is looking at the envelope.', 'Complaint+Monday': 'There have been several about that.', 'Complaint+Politician': 'He takes it very seriously. He hands it to a man, and the man takes it away.', 'Complaint+Landlord': 'He reads it, folds it four times and puts it under the short leg of a table.',
    'Traffic light+Traffic light': 'Both are red. Nothing is coming. You wait, in case somebody is looking.', 'Traffic light+Police officer': 'They say two different things. The whole street stands still.', 'Traffic light+Bicycle': 'It is red. The bicycle has heard about that.', 'Traffic light+Pensioner': 'She has nine seconds. She has got as far as the island.',
    'Traffic light+Getaway car': 'They have just robbed a bank, and they wait for green.', 'Traffic light+Loophole': 'It was yellow, he says. A dark sort of yellow.', 'Bus stop+Dandelion': 'It has been waiting longer than you.', 'Bus stop+Weekend': 'There is a bus on Sundays, it says. It does not say which Sundays.', 'Bus stop+Burglar': 'He is waiting with a television under his arm. People move up a little.',
    'Sale+Sale': 'Half price, and then half price again. You ask if that makes it free.', 'Sale+Suit': 'It is two sizes too small, and you saved four hundred.', 'Sale+Burglar': 'Everything must go, it said. He took them at their word.', 'Electricity bill+Electricity bill': 'One is for the electricity. The other is for sending you the first.', 'Electricity bill+Burglar': 'He took everything else.',
    'Politician+Drizzle': 'Somebody holds the umbrella. It covers one.', 'Politician+Idea': 'He remembers that idea, he says. He was against it.', 'Politician+Loophole': 'They pretend not to know each other.', 'Camera+Camera': 'They take a picture of each other. Both come out stiff.', 'Camera+Police officer': 'Turn that off, he says. It is the best line in the film.',
    'Camera+Pigeon': 'Sixty pictures of where it was a moment ago.', 'Camera+Café': 'He takes the ice cream from four sides. It was ice cream when he began.', 'Camera+Phone': 'The camera looks at it the way one looks at a grandchild.', 'Camera+Saxophone': 'There is no sound in the picture. People lean closer to it all the same.', 'CCTV+Burglar': 'He gives it his left side. Old habit.',
    'Journalist+Journalist': 'They interview each other. Neither of them answers.', 'Journalist+Police officer': 'No comment, he says. She has filled half a page with it.', 'Tram+Tram': 'They meet at the same corner every ten minutes. They ring. That is all they get.', 'Tram+Car': 'It is parked on the rails. Everybody is looking for the owner.',
    'Tram+Pensioner': 'Somebody ought to stand up. Everybody has found something to read.', 'Tram+Traffic light': 'It has a signal of its own. Nobody else has ever understood it.', 'Square+Drizzle': 'It shines. For a moment it could be somewhere else.', 'Roundabout+Roundabout': 'It is a figure of eight now. One man has been seen twice.', 'Roundabout+Taxi': 'Four times round. He wanted to be sure, he says.',
    'Roundabout+Argument': 'Nine times round. It has stopped being about the exit.', 'Roundabout+Politician': 'He has promised to take the next exit.', 'Headline+Dandelion': 'DANDELION OUT. It was a quiet day.', 'Ticket machine+Tourist': 'It has six buttons. He has pressed them all, and now he is taking a photo of the queue.', 'Car+Couple': 'Left, she says. Left. That was left.', 'Car+Sofa': 'It fits, if you leave the driver behind.',
    'Car+Pigeon': 'It was washed this morning. The pigeon had been waiting for that.', 'Car+Flat battery': 'It coughs once. Somebody has to push, and it is not the owner.', 'Wrong number+Wrong number': 'Each of them says that the other one rang. They are both annoyed.', 'Wrong number+Police officer': 'Now that you are on the line anyway, he says.',
    'Police officer+Police officer': 'They ask to see each other\'s papers.', 'Police officer+Saxophone': 'He asks whether you have permission to be that sad.', 'Police officer+Loophole': 'He reads it twice. He wishes you a good evening, slowly.', 'Flat battery+Flat battery': 'Nothing, twice.', 'Flat battery+Helpline': 'You were number two.', 'Espresso+Espresso': 'The wallpaper answers.',
    'Espresso+Pensioner': 'She has painted the kitchen. It is ten past four.', 'Helpline+Helpline': 'They have put each other on hold.', 'Helpline+Monday': 'They are closed on Mondays. You are told this after an hour.', 'Helpline+Pensioner': 'She has nothing to complain about. They ring her on Sundays now.', 'Post office+Post office': 'Each has left the other a note to say it was out.',
    'Rush hour+Rush hour': 'Now it lasts six.', 'Idea+Boss': 'By lunchtime it was his.', 'Roadworks+Roadworks': 'Ten men and two spades. The spades are leaning on each other.', 'Roadworks+Dandelion': 'They have dug round it. One of them gives it the last of his coffee.', 'Roadworks+Monday': 'Nobody has turned up. The barrier has it under control.',
    'Dark alley+Dark alley': 'You come out where you went in, and there is one more of you.', 'Dark alley+Couple': 'They thought they were alone in there.', 'Election+Election': 'The posters are glued on top of each other. He has her nose now.', 'Election+Pigeon': 'It got four votes. It had not asked for any.', 'Commuter+Weekend': 'He gets up at six, puts on his coat and stands in the hall.',
    'Commuter+Saxophone': 'He lets one tram go. In eleven years he has never done that.', 'Concert+Taxi': 'Two thousand people come out at once. There is one taxi, and it has just gone.', 'Concert+Awkward silence': 'At last somebody coughs. Everybody is grateful.', 'Saxophone+Drizzle': 'You could not have ordered it better.', 'Saxophone+Pigeon': 'It nods all the way through, just behind the beat.',
    'Saxophone+Burglar': 'He has put it back. There is no quiet way of carrying one.', 'Burglar+Burglar': 'They bump into each other in your hall. Both say sorry.', 'Burglar+Sofa': 'He was only going to sit down for a moment. You find a blanket.', 'Burglar+Lap dog': 'It is showing him where the silver is.', 'Burglar+Flat-pack shelf': 'He had a look at it. He left it where it was.',
    'Burglar+Pensioner': 'She gave him waffles and asked him to look at a lamp.', 'Burglar+Suitcase': 'He packs it for you. He folds better than you do.', 'Burglar+Prison': 'They have kept his room.', 'Burglar+Monday': 'He has taken it. Nobody has asked for it back.', 'Burglar+Loophole': 'He rings the bell now, and he has a card. It pays much better.',
    'Burglar alarm+Queue': 'Everybody jumps at once. They come down in the same order.', 'Monday+Monday': 'Two in a row. Somebody ought to ring the police.', 'Monday+Park': 'One man with a briefcase. He has not told his wife yet.', 'Monday+Miracle': 'It is still Monday. There are limits.', 'Loophole+Loophole': 'You look through it. On the other side a man and his accountant look back.',
    'Loophole+Parking space': 'It is allowed in February, for lorries, going backwards.', 'Loophole+Prison': 'He was out before lunch. He held the door for the guard.', 'Pigeon+Pigeon': 'They nod at each other until it gets dark.', 'Pigeon+Rat': 'They share the bread like two old gentlemen.', 'Pigeon+Lift': 'It is going to the ninth. It could have flown.',
    'Pigeon+Tourist': 'He has one on his head. It is the best day of his whole week.', 'Pigeon+Sandwich': 'That was the sandwich. Now it wants to see the bag.', 'Rat+Rat': 'There were two of them. That was a moment ago.', 'Rat+Lift': 'Everybody studies the numbers even harder.', 'Rat+Landlord': 'He has put it in the advert. Pets welcome.', 'Nightclub+Pensioner': 'She got in. She had the right shoes.',
    'Tower block+Saxophone': 'Ninety families open their windows. Eighty-nine shut them again.', 'Boss+Boss': 'Each is waiting for the other to fetch the coffee.', 'Printer+Boss': 'He has printed his name and put it on every door. Nobody can find the toilet.', 'Escalator+Escalator': 'One goes up and one goes down. You pass somebody you once knew.', 'Door+Allen key': 'Wrong hole. This one was made for something nearer the floor.',
    'Allen key+Allen key': 'That makes twelve.', 'Door+Door': 'You open it, and there is a door.', 'Consultant+Consultant': 'Each of them recommends the other.', 'Doctor+Plumber': 'They both look at the pipe and say hm.', 'Plumber+Plumber': 'Who did this, they ask, and point at each other.', 'Forgotten statue+Police officer': 'He asks for the name. Nobody knows. He writes that down.',
    'Forgotten statue+Traffic warden': 'He has been standing there for as long as anybody can remember. It adds up.', 'Blind date+Blind date': 'Four people, four red roses. They are all at the wrong table.', 'Sofa+Remote control': 'It has gone back in.', 'Television+Television': 'It snows on both. On the left one it is a little ahead.', 'Drill+Drill': 'They have found each other through the wall.',
    'Drill+Hangover': 'He starts at eight. He is in a wonderful mood.', 'Hangover+Parade': 'It turns into your street.', 'Weekend+Weekend': 'Four days off. On the third one you clean the oven.', 'Weekend+Sofa': 'It is Sunday evening. Where did it go?', 'Weekend+Blues': 'He feels fine, and there is no song in that.', 'Graffiti+Graffiti': 'Somebody has corrected the spelling.',
    'Modern art+Moving box': 'One of them is art and the other is what it came in. Nobody dares to ask.', 'Gallery+Pensioner': 'Her grandchild could have made that, she says. It was her grandchild.', 'Clue+Landlord': 'He looks at it, and then at his keys, and then he has to be going.', 'Clue+Street': 'There is only the one. It points across the street.',
    'Clue+Doctor': 'It is a child\'s foot, she says. She looks again. She washes her hands twice.', 'CCTV+Laundrette': 'At ten past three the soap leaves. You play it four times to be sure.', 'Landlord+Rent': 'He counts it, and then he looks at the wallpaper as if you had done something.', 'Barbecue+Stairwell': 'Nine windows are shut, one after the other.', 'Barbecue+Laundry': 'The shirts are dry. They smell of lunch.',
    'Stairwell+Sofa': 'It is stuck at the third floor. The people from the fourth have sat down on it.', 'Student+Student': 'They have put together what they have. It is an onion.', 'Student+Restaurant': 'He reads the menu like a novel, closes it and thanks them.', 'Couple+Couple': 'It was a lovely evening. They discuss the others all the way home.',
    'Pensioner+Pensioner': 'They are comparing operations. The one in the hat is winning.', 'Accident+Politician': 'He was not there. He says so before anybody has asked.', 'Accident+Neighbour': 'He heard the bang from bed. He knows exactly what he saw.', 'Accident+Insurance': 'They have asked the lamp post for its version.', 'Kebab+Kebab': 'The first one seemed like a good idea, too.',
    'Parking space+Bicycle': 'One bicycle, right in the middle.', 'Sick day+Colleague': 'You meet him at the beach. Neither of you will ever mention it.', 'Awkward silence+Awkward silence': 'Nobody mentions it.', 'Old magazine+Old magazine': 'The crossword is half done in both of them, in the same hand.', 'Photo+Photo': 'The same three people, forty years apart. One of them has not changed at all.',
    'Insurance+Miracle': 'Acts of God are not covered. This looks like one of his.', 'Free parking+Car': 'It drives in. The owner goes everywhere by bus from now on.', 'Free parking+Free parking': 'Two of them, side by side. Nobody believes you.', 'Manual+Pigeon': 'It has read the first page and nested in the rest.', 'Manual+Phone': 'The manual says: swipe. They have done it for three generations.',
    'Manual+Scandal': 'There was a page about that. It has been cut out, very neatly, along a ruler.', 'Manual+Small talk': 'Yes, it says. Mild for the time of year.', 'Manual+Politician': 'He has read it from cover to cover, and recommends the cover.', 'Manual+Dandelion': 'Press between two heavy pages, it says. It looks surprised.', 'Manual+Traffic jam': 'It says: allow extra time.',
    'Manual+Tower block': 'There is one drawing. It says repeat ninety times.', 'Manual+Sausage': 'Remove film before use. You do not remove anything.', 'Manual+Saxophone': 'It says which end. That is a help.', 'Manual+Drizzle': 'It has gone wavy. So have the instructions.', 'Manual+Monday': 'It says: repeat from page one.', 'Manual+Lift': 'If the lift does not move, it says, move calmly.',
    'Manual+Light bulb': 'It has a drawing of a glass pear with lines coming out of it. Everybody had taken the lines for dirt.', 'Manual+Socket': 'Never put anything in it, it says. And on the next page: put the plug in it.', 'Manual+Engine': 'It coughs all over chapter three. You can still read the word no.', 'Manual+Couple': 'They have come to the drawing with the two arrows. They are taking a break.',
    'Manual+Tourist': 'He holds it like a map. He has found the toilet on it.', 'Manual+Rat': 'It has got as far as the index.', 'Manual+Power cut': 'In case of darkness, it says, read page twelve.', 'Manual+Fountain': 'Waterproof, it says on the back. They mean something else.', 'Manual+Idea': 'There is an empty page at the end for that. Nobody has used it.',
    'Magnet+Magnet': 'They turned their backs on each other. You turned one of them round, and now you cannot get them apart.', 'Magnet+Money': 'It is not interested. That tells you something about the coins.', 'Magnet+Allen key': 'It leapt. You have never seen it so happy.', 'Magnet+Bicycle': 'It has stopped, and so have you.', 'Copper+Copper': 'It is worth twice as much, and gone in half the time.',
    'Copper+Police officer': 'He wants to know where you got it. He has it round his wrist, for the arthritis.', 'Copper+Traffic warden': 'She has given it a ticket. It was lying there.', 'Copper+Pigeon': 'It has made something of it. You would call it a hat.', 'Copper+Drizzle': 'By Friday it is green.', 'Wire+Pigeon': 'Forty of them, all facing the same way. The forty-first is thinking about it.',
    'Wire+Dandelion': 'You have run over it with the drum. It is up again by the time you reach the corner.', 'Socket+Socket': 'They stare at each other.', 'Socket+Neighbour': 'His is on the other side of the wall. You can hear him putting the plug in.', 'Socket+Rat': 'It looks in. Something looks out.', 'Socket+Pigeon': 'It thinks it knows that face.', 'Telephone+Pigeon': 'They are after the same job.',
    'Telephone+Bus stop': 'There is one there now. It rings. Everybody looks at the road.', 'Telephone+Stairwell': 'It rings on the third floor. You can hear all ninety families thinking about it.', 'Telephone+Phone': 'The new one has a cord. The old one has nothing, and lies there as if it knows better.', 'Telephone+Basement': 'Somebody down there lifts it, listens, and puts it back very quietly.',
    'Telephone+Lift': 'It goes on ringing between two floors.', 'Engine+Coffee': 'It ran better for about a minute.', 'Engine+Sofa': 'It goes. Nobody is steering. Everybody is comfortable.', 'Engine+Fountain': 'It is much higher now. The square is closed.', 'Engine+Pigeon': 'It is still in the air, says somebody with a telescope.', 'Engine+Saxophone': 'They are both loud, and neither will let the other finish.',
    'Engine+Monday': 'It would not start.', 'Engine+Engine': 'They are standing there shouting at each other.', 'Engine+Laundry': 'It is dry. It is also in the next street.', 'Engine+Meeting': 'For the first time it moved forward.', 'Engine+Door': 'It goes round and round. Hotels are said to like that.', 'Petrol+Petrol': 'You stand quite still, and nobody lights anything.',
    'Petrol+Coffee': 'They were in the same sort of cup. One of the cups is still full.', 'Petrol+Neighbour': 'He would like to borrow a little. He has brought a hose.', 'Basement+Basement': 'There is a door down there, and another set of stairs.', 'Basement+Dandelion': 'It is white, and three metres tall, and it has found the crack in the door.',
    'Basement+Crowd': 'They went down in alphabetical order. That is how they are told to do it.', 'Basement+Potted plant': 'It has nothing to say about it.', 'Minutes+Minutes': 'The second one says that the first one was read and approved.', 'Minutes+Rat': 'It has eaten item five.', 'Minutes+Meeting': 'Approved. That took two hours.', 'Minutes+Coffee': 'There is a ring on it. There was one there already.',
    'Moped+Neighbour': 'He has nothing against young people, he says. He says it from the window, at one in the morning.', 'Moped+Traffic warden': 'It was gone before she had found the pen.', 'Lawnmower+Dandelion': 'Quite flat. On Monday there are two.', 'Lawnmower+Sofa': 'It has a parting now.', 'Timetable+Tram': 'They have looked at each other. It was on time.',
    'Timetable+Drizzle': 'The seven and the one have run together. So have forty people.', 'Kebab pizza+Restaurant': 'The cook came out, looked at it, took off his hat and asked for a slice.', 'Kebab pizza+Tourist': 'He asks what it is called where it comes from. You say that this is where it comes from.', 'Start-up+Banker': 'They would like to see a business plan. He has drawn them a rocket.',
    'Duet+Neighbour': 'Mind the time, he shouts. Then he opens the window a little.', 'Duet+Telephone': 'Somebody breathes in. Then it goes on.', 'Doorbell+Pensioner': 'She has the coffee on before it has finished.', 'Doorbell+Doorbell': 'You ring. Somebody opens a door and finds you on both sides of it.', 'Electrician+Pigeon': 'Neither of them can say why it works.',
    'Answering machine+Pensioner': 'She has told it all about her hip. She says it is a good listener.', 'Answering machine+Politician': 'He has left a speech. It clapped in the wrong place.', 'Switchboard+Small talk': 'You put the weather through to the weather.'
  },
  DEEDS: [
    ['Big city', 'Your first sale here. Nobody said hello.', S => S.sales >= 1],
    ['Good morning', 'Monday, drizzle, a delay, the rush hour and cold coffee. It is not nine yet.', S => has(S, 'Monday', 'Drizzle', 'Delay', 'Rush hour', 'Cold coffee')],
    ['Productivity', 'Two meetings, a paper jam and the minutes. Nothing was made.', S => has(S, 'Meeting', 'Another meeting', 'Paper jam', 'Minutes')],
    ['Balanced diet', 'A hot dog, a kebab, a takeaway, a sandwich and a kebab pizza. You do not own a plate.', S => has(S, 'Hot dog', 'Kebab', 'Takeaway', 'Sandwich', 'Kebab pizza')],
    ['Season ticket', 'Tram, bus, taxi, bicycle and underground. You have not moved.', S => has(S, 'Tram', 'Bus', 'Taxi', 'Bicycle', 'Underground')],
    ['Early night', 'A nightclub, a beer, a kebab and a taxi. And then the hangover.', S => has(S, 'Nightclub', 'Beer', 'Kebab', 'Taxi', 'Hangover')],
    ['A love story', 'A blind date, a couple, a sofa, a shelf, and then a moving box.', S => has(S, 'Blind date', 'Couple', 'Sofa', 'Flat-pack shelf', 'Moving box')],
    ['Back to normal', 'He resigned on Monday and was elected on Thursday. He is sorry about both.', S => has(S, 'Scandal', 'Headline', 'Election', 'Apology')],
    ['Follow the money', 'A robbery, a bribe, forty degrees in the wash and a number with no name.', S => has(S, 'Bank robbery', 'Bribe', 'Laundered money', 'Numbered account')],
    ['Gerd', 'You sold Knut a pigeon. It was already his.', S => S.folk.knut.bag.includes('Pigeon')],
    ['Age limit', 'You sold a drink to an eleven-year-old. He has sold it on.', S => S.folk.milo.bag.includes('Beer')],
    ['Under new management', 'You sold Milo a bank. It opens after school.', S => S.folk.milo.bag.includes('Bank')],
    ['Exclusive', 'You sold Ingrid a scandal. On Friday you were in it.', S => S.folk.ingrid.bag.includes('Scandal')],
    ['The third floor answers', 'You sold Mrs Lie a drill. She begins at six.', S => S.folk.fru_lie.bag.includes('Drill')],
    ['Reinforcements', 'You sold Berit another traffic warden. By noon they had fined each other.', S => S.folk.berit.bag.includes('Traffic warden')],
    ['The back seat', 'You sold Osman a taxi driver. Now he knows what it is like.', S => S.folk.osman.bag.includes('Taxi driver')],
    ['Second opinion', 'You sold a consultant to a consultant. Both have sent you a bill.', S => S.folk.stian.bag.includes('Consultant')],
    ['Is there a doctor here', 'You sold Frida a doctor. They compared diplomas. Frida\'s is longer.', S => S.folk.frida.bag.includes('Doctor')],
    ['The man they sent for', 'You sold Bosse a sign that says out of order. He asked for ten more.', S => S.folk.bosse.bag.includes('Out of order')],
    ['A letter for the fourth floor', 'You sold Nadia a complaint. It was about Nadia.', S => S.folk.nadia.bag.includes('Complaint')],
    ['Fresh air', 'You sold Tariq a lawnmower. He owns one dandelion.', S => S.folk.tariq.bag.includes('Lawnmower')],
    ['For the collection', 'Ragnhild has bought three excuses from you. She has given them marks.', S => S.folk.ragnhild.bag.filter(x => BY[x] && BY[x].tags.includes('excuse')).length >= 3],
    ['Somewhere to stand', 'You sold Thorvald a bus stop. He has put it next to the other one.', S => S.folk.thorvald.bag.includes('Bus stop')],
    ['Early period', 'You sold Vilde one of her own works. She has turned it to the wall.', S => S.folk.vilde.bag.includes('Modern art')],
    ['From start to finish', 'The same customer has bought the car and the fine from you.', S => Object.values(S.folk).some(f => f.bag.includes('Car') && f.bag.includes('Fine'))],
    ['Next, please', 'You sold somebody the queue they were standing in.', S => S.sold.Queue],
    ['Home delivery', 'You sold somebody a burglar. He already knew the way.', S => S.sold.Burglar],
    ['No returns', 'You sold somebody a Monday. They could see what it was.', S => S.sold.Monday],
    ['Reorganisation', 'You sold the boss. Nobody at the office has asked where he is.', S => S.sold.Boss],
    ['Peace and quiet', 'You sold the neighbour. There is already a new one.', S => S.sold.Neighbour],
    ['Service charge', 'You took money for a refund.', S => S.sold.Refund],
    ['As described', 'You sold somebody the manual. They have asked where to begin.', S => S.sold.Manual],
    ['On the house', 'You sold somebody a free lunch.', S => S.sold['Free lunch']],
    ['Both ends of the job', 'You sold the pothole, and then you sold the roadworks.', S => S.sold.Pothole && S.sold.Roadworks],
    ['Between you and me', 'You have sold the same secret three times.', S => S.sold.Secret >= 3],
    ['The number nine', 'You have sold the same umbrella three times. It keeps coming back on the bus.', S => S.sold['Lost umbrella'] >= 3],
    ['Poor grandmother', 'You have sold the same excuse three times. She was buried in all of them.', S => S.sold.Excuse >= 3],
    ['Bad wiring', 'Three flats have burned down. The firemen have started to nod to you.', S => S.news.hot >= 3],
    ['Last orders', 'Five evenings have gone wrong in this city. All of them began at your counter.', S => S.news.booze >= 5],
    ['No warranty', 'You took something apart. The warranty was the first thing to come off.', S => Object.keys(S.was).length >= 1],
    ['Team building', 'You put the boss in the machine. He came out the same, only louder.', S => S.was.Boss],
    ['Of little faith', 'You tried to take a miracle apart, to see how it was done.', S => S.was.Miracle],
    ['Loose parts', 'Forty things have been through the machine. The shelf rattles when a tram goes by.', S => Object.keys(S.was).length >= 40],
    ['Green all the way', 'Seven in a row. No driver in this city has ever managed that.', S => S.streak >= 7],
    ['Two hundred down the drain', 'Two hundred mixes and nothing to show for them. You could apply for a grant.', S => S.misses >= 200],
    ['Try across the street', 'Fifteen people have left to ask at the other shop. It is closed.', S => S.lost >= 15],
    ['Turn left at the shop', 'A hundred things sold. People have started to give directions by you.', S => S.sales >= 100],
    ['Good customer', 'Two thousand at once. The man at the bank has found you a chair.', S => S.coins >= 2000],
    ['Two Mondays', 'You had one on the shelf and one outside.', S => S.got.Monday && new Date().getDay() === 1],
    ['Open till five', 'You were minding the shop at an hour when everybody else is buying a kebab.', S => S.got.Kebab && new Date().getHours() > 1 && new Date().getHours() < 5],
    ['Same hood', 'He asked you a riddle in the middle of the city, and nobody turned round.', S => S.folk.stranger.bag.some(x => BY[x] && BY[x].fam.startsWith('c_'))],
    ['Papers', 'The inspector found what he was looking for. He seemed disappointed.', S => S.folk.inspector.bag.length >= 1],
    ['Some tools included', 'You opened a manhole with something that came free with a shelf.', S => S.low.open],
    ['Excuse me, is this yours', 'You gave somebody back a thing they had stopped looking for.', S => Object.keys(S.back).length >= 1],
    ['Without a form', 'Fourteen people have their things again. None of them had to sign.', S => Object.keys(S.back).length >= 14],
    ['Last stop', 'You heard one story in this city to the end. Most people get off before that.', S => ['berit', 'osman', 'frida', 'stian', 'fru_lie', 'knut', 'tariq', 'milo', 'ingrid', 'bosse', 'nadia', 'ragnhild', 'thorvald', 'vilde'].some(p => S.folk[p].step >= 3)],
    ['On first names', 'Fourteen stories, all told to the end. Somebody held the door for you.', S => ['berit', 'osman', 'frida', 'stian', 'fru_lie', 'knut', 'tariq', 'milo', 'ingrid', 'bosse', 'nadia', 'ragnhild', 'thorvald', 'vilde'].every(p => S.folk[p].step >= 3)],
    ['Let there be', 'The evening came, and nobody lit anything, and you could see.', S => S.got.Electricity],
    ['Hello', 'Two people spoke who could not see each other. They said hello for an hour.', S => S.got.Telephone],
    ['After you', 'The traffic moved. Those at the back did not believe it.', S => S.got.Engine],
    ['Eleven houses', 'None of them has a better one.', S => S.works && Object.keys(S.works.q).length >= 1],
    ['The whole city', 'There is a wire to every door. They have stopped looking up at it.', S => S.works && Object.keys(S.works.q).length >= 6],
    ['Between six and seven', 'You decided who should have the dark.', S => S.works && S.works.dark],
    ['Through', 'You put two people through to each other, and pulled out the cord.', S => S.works && Object.keys(S.works.done).length >= 1],
    ['Ten good calls', 'You know ten things about this city that you will never tell anybody.', S => S.works && Object.keys(S.works.done).length >= 10],
    ['Nobody there', 'You put somebody through to the lamp without a name.', S => S.works && S.works.none],
    ['Any other business', 'You have read the minutes. They are not finished.', S => S.works && S.works.min >= 4],
    ['Black coin', 'You left something on a doorstep, and somebody paid for it.', S => (S.sib.city || 0) >= 1],
    ['The same size', 'You put your hand in somebody else\'s print.', S => (S.sib.city || 0) >= 3],
    ['Right outside', 'You have the only free parking in the city. You do not have a car.', S => S.got['Free parking']],
    ['You could have kept it', 'You sold the only free parking in the city.', S => S.sold['Free parking']]
  ],
  MADE: {
    'Power cut': 'night flicker', 'Light bulb': 'glow', 'Tram': 'sparks', 'Traffic light': 'flicker', 'Roadworks': 'quake', 'Dark alley': 'night', 'Drill': 'quake', 'Accident': 'quake', 'Drizzle': 'rain', 'Neon sign': 'glow flicker', 'Photo': 'flash', 'Celebrity': 'flash', 'Parade': 'confetti', 'Barbecue': 'sparks', 'Underground': 'wind quake',
    'Nightclub': 'night confetti', 'Getaway car': 'wind', 'Rubbish truck': 'quake', 'Burglar alarm': 'flash', 'Burst pipe': 'rain', 'Washing machine': 'quake', 'Hangover': 'fog', 'Weekend': 'glow', 'Miracle': 'glow confetti', 'Free parking': 'fireworks confetti'
  }
},
{
KEY: 'Allen key',
UNLOCK: [
  ['Allen key', 'The hole in the lid has six sides, and so has the key. It was never for the shelf.'],
  ['', 'Four turns. Then the lid goes up a little by itself, the way it does when somebody is helping from below.', { low: 60 }],
  ['', 'The air is warm. It smells of wet umbrellas, small change and the insides of pockets. A long way off somebody is humming the way people hum in lifts.'],
  ['', 'You count the steps on the way down. Twelve. You have counted them before, under another floor.', { hold: 1500 }]
],
HATCH: [
  [S => S.low.open, ['Twelve steps. They have started to queue down there.', 'You leave the lid ajar. It seems rude not to.']],
  [S => S.got['Allen key'], ['The hole in the lid has six sides. You own something with six sides. You have never known what it was for.', 'You look at the lid. You look at the shelf. Somebody underneath coughs.']],
  [S => S.sales > 40, ['You knock. A voice says that it is occupied.', 'Somebody down there is reading out numbers, very slowly. You have not been given one.', 'When you stand on the lid it is quiet. When you step off, it rattles.']],
  [() => 1, ['At home this was a wooden hatch. Here it is cast iron, and the city has screwed it down.', 'It will not move. In the middle of the lid there is a small hole with six sides.', 'Somebody jumps in the tram. The lid hums for some time afterwards.']]
],
DOWN: {
  first: 'Everything this city has lost is down here, and it talks. Tap what you think this one was with, and send that down on the rope. If you are right, it takes hold and comes up.',
  beam: 'Last seen with whom?',
  quiet: 'Nobody down here recognises anything you own. Come back when you have more.',
  none: ['It comes up again. Somebody has tied a number to it.', 'It was turned over, searched for a name and sent back.', 'There was a small tug. That was somebody in the underground, changing seats.', 'Nothing. Far down, a voice says next.', 'You hear it being passed from hand to hand. Then it is passed all the way back.', 'It has been put back on the rope very neatly, like a coat that did not fit.', 'That is a nice one, says somebody down there. It is not mine.', 'Down below somebody clears his throat. That is all.', 'It comes up with a scarf round it. Somebody thought it looked cold.', 'They let it hang. You have a feeling that there was a form for this.', 'They held it up to the light, what there is of it down there.', 'It goes quiet down there, the way it does in a lift.'],
  again: ['They have seen that one. They were quite clear about it.', "It has been down there once already. It still smells of other people's coats."],
  up: ['Something has taken hold.', 'Somebody down there says: mine.']
},
LOST: {
  'The plot': ['It was dark, and everybody ate popcorn. She asked who the man in the coat was. He told her, and by then he had lost me too.', ['Film', 'Cinema', 'Television']],
  "Somebody's patience": ['You are number forty-one, said the voice in his ear, and the music was nice. I left him at number thirty-eight.', ['Helpline', 'Lift music', 'Waiting room', 'Queue', 'Phone', 'Telephone']],
  'The thirteenth floor': ['They press twelve, or they press fourteen. There is no button for me. We can hear them going past.', ['Lift', 'Skyscraper', 'Hotel']],
  'The right exit': ['I am the third way out. Every day since April they push him round and round, and past me. We have started to wave.', ['Roundabout', 'Motorway', 'Car', 'Traffic jam']],
  'The third thing': ['He went in for three things. He came out with two of them, and a tent.', ['Supermarket', 'Corner shop']],
  'A whole afternoon': ['The sun was out. Nine people went in to agree on something, and the blinds were pulled down.', ['Meeting', 'Another meeting', 'Committee']],
  'The deposit': ['He was to get me back the day he moved out. Then they found one small hole in the wall.', ['Drill', 'Landlord', 'Flat', 'Rent', 'Moving box']],
  'The last digit': ['She wrote her number on his hand, all eight of us, and then they danced. One of us did not hold.', ['Wrong number', 'Dance', 'Nightclub', 'Phone', 'Telephone']],
  'The empty seat': ['There was one of me left on board that morning. You take it. No, you. They both stood until it was time to get off.', ['Bus', 'Rush hour', 'Commuter', 'Underground', 'Tram']],
  'One percent': ['There were a hundred of us in there. He said: there is one thing I have never told you. Then I ran out.', ['Phone', 'Flat battery', 'Telephone', 'Secret']],
  'The stream': ['I ran through here first. Then they put a hard black lid on me, and now everybody walks on it.', ['Asphalt', 'Street', 'Square']],
  'A clean conscience': ['It was a thick brown envelope. He needed both hands for it, so he put me down.', ['Bribe', 'Laundered money', 'Numbered account']],
  'The good intentions': ['From the first of January he cycled to work every single morning. On the ninth it rained a little.', ['Bicycle', 'Drizzle', 'Car']],
  "That man's name": ['They have worked side by side for eight years. They talk about the weather. It is too late to ask.', ['Small talk', 'Colleague', 'Office', 'Coffee machine']],

  'A sense of humour': ['She had me until her first day in uniform. He had only parked there for two minutes, he said. She wrote that down.', ['Fine', 'Parking space', 'Parking meter', 'Traffic warden', 'Car'], 'berit',
    'Ha. Was that me? I will have to report it.',
    'The oldest fine in our archive has no date on it. A man in a hood sat on the roof across the street all night, bent over a cold chimney, breathing into it. Asked for his name, he said Nobody. It is still unpaid.', 'Somebody has taken my sense of humour. It was parked quite legally. Have you seen it?'],
  'The short cut': ['Four minutes faster, he always said, and turned in where it was darkest. One day there was a sign.', ['Dark alley', 'Taxi', 'Taxi driver'], 'osman',
    'Four minutes a night, for ten years. That is ten days. I could have spent them in bed.',
    'With the licence I got a log book from the time of the horses. One winter night, one man in a hood, from that shop to the harbour. The horse did not notice him get in. He asked how long five minutes is. The driver said it depends who is waiting.', 'I had a short cut. Four minutes faster. One night it was not there any more. Is it here?'],
  'The meaning of life': ['She had written all of me on a napkin. Then a customer put his cup down on it, a large one, with milk.', ['Coffee', 'Café', 'Cold coffee', 'Espresso', 'Barista', 'Coffee machine', 'Idea'], 'frida',
    'That is my handwriting. I was so close. He wanted it with oat milk.',
    'My doctorate was about the sign on the black shop. Four hundred pages on which name wore off in front of "& Sundry". The week after, somebody examined the wood. There has never been a name there. I still got top marks. Nobody had read it.', 'I once wrote the meaning of life on a napkin, and somebody has cleared the table. Has it been handed in?'],
  "An honest day's work": ['He tried me once, one summer, in a hole in the road, with a helmet on. He still brings it up at dinners.', ['Roadworks', 'Pothole', 'Drill'], 'stian',
    'Oh. It is heavier than I remember. Is there somebody who could hold it for me?',
    'I have been through the books of the black shop. Open for one day, in my great-grandmother\'s time. Eleven customers, eleven refunds, all for black marks. Nothing sold since then, and not one complaint. I use it as an example. It is the best run shop in the street.', "I am missing an honest day's work. Only the one. My father keeps asking about it. Is it here?"],
  'The second shoe': ['We are a pair. The man who lives above her took off the first of us and let it drop. She lies awake, waiting for me.', ['Neighbour', 'Tower block', 'Flat'], 'fru_lie',
    'There. Thank you. That was number two. Now I can go to sleep. I have been lying ready since the spring.',
    'The pipe in my bathroom goes down past the black shop. Every night somebody in there unwraps a cake of soap, very slowly, sniffs at it and wraps it up again. I have never once heard the tap. I do not call that washing.', 'The man upstairs has dropped one shoe. I am still waiting for the other one. Have you got it?'],
  'The urgent message': ['I was tied to a leg, and we flew all night. Then a man in the park opened a bag of bread.', ['Pigeon', 'Park', 'Bench', 'Crumbs'], 'knut',
    'He reads it aloud. Send help before Thursday. The pigeon on his hat has found something interesting on the ceiling.',
    'The pigeons sit on the chimney of the black shop all winter. It is warm, and there has never been any smoke. One of them fell down it once. In the evening it sat on the step. Somebody had tried to wipe it clean, and only made it worse.', 'One of the pigeons had a message on its leg. It was urgent. That was in my father\'s time. Is it here?'],
  'The punchline': ['He stood there with the sausages. He had got as far as the horse asking for the bill. Then somebody wanted onions.', ['Hot dog', 'Kebab', 'Food truck', 'Sausage', 'Barbecue'], 'tariq',
    'And the waiter says: your wife has paid. That was it. Nine years I have stood here with my mouth open, and it is not even good.',
    'Some winter nights it says on the glass over there: ONE. NO WHITE SAUCE. I put it on the step. In the morning it is back, cold, with a black coin on top and fingerprints all the way round. Not one bite. I have tried with less onion.', 'I have a joke without an end. The horse asks for the bill, and then? Do you have the punchline?'],
  'The school bag': ['He stands in line for people, for money. He put me down to sell a man the place in front of him, and forgot me.', ['Queue', 'Ticket machine', 'Post office'], 'milo',
    'There is a banana in here from when I was eight. What am I offered?',
    'The writing on the black window is exactly as high up as I can reach. I have checked. So he is eleven, and he should come and work for me. Gran says it was exactly as high up when she was eleven.', 'I have lost my school bag. There is no hurry. But Mum has begun to ask what is in it.'],
  'The true story': ['She had me ready for the front page. Then a famous man was seen without his hat.', ['Celebrity', 'Headline', 'Journalist'], 'ingrid',
    'It is all here. The names, the dates, the money. They printed the hat. It was a nice hat.',
    'In my great-grandmother\'s time eleven people came out of that shop on one day, each with one black hand. The paper said it was a gang. They all swore that they had only shaken hands with the shopkeeper. I have been looking for that gang for nineteen years.', 'I had a true story ready for the front page, and now it is gone. Nobody else has noticed. Is it here?'],
  'The boiler room key': ['He stood at a locked door in the basement and tried two hundred of us. Then he hung up a note.', ['Door', 'Out of order', 'Stairwell', 'Basement', 'Allen key'], 'bosse',
    'Say nothing to the tenants. I have told them since October that cold water is good for the skin.',
    "The chimney sweep's old book hangs in there. The coldest winter, the empty shop: chimney quite clean. Small black footprints from the fireplace to the counter, none the other way. Somebody had done his job for him. That has never happened to me.", 'It is about the key to the boiler room. I have never lost it. Have you found it?'],
  'The blue note': ['It was late, and she closed her eyes and played her way up to me. Then somebody on the floor below found the broom.', ['Saxophone', 'Jazz', 'Blues', 'Neighbour'], 'nadia',
    'There you are. I have been playing round you for six years. They call it my style.',
    'When I play at night, somebody in the black shop hums along. Always the same few bars, low and a bit cross, the sort of thing that goes under a tune. It sounds like somebody who has come to a rehearsal, and the other three are late.', 'I am missing a note. A blue one. I have been playing round it for six years. Is it here?'],
  'The whole truth': ['He was going to tell me before the election. Afterwards he told a shorter one.', ['Politician', 'Election', 'Lie'], 'ragnhild',
    'Thirty-four years on the bench, and I never saw it once. May I hold it?',
    'The finest excuse in the city hangs on that door. Back in 5 minutes. I took a magnifying glass to it. No pen has touched it. The ink was blown into place, letter by letter. A man who takes such trouble means it. I would have let him off.', 'I was always promised the whole truth. I never got more than half of it. Do you have it in one piece?'],
  'The 8.14': ['I was on time that day. His father bent down to tie a lace, and we drove off, all of us, on our rails.', ['Tram', 'Bus stop', 'Bus', 'Timetable'], 'thorvald',
    'My father saw the back of that one. But I cannot leave now. The next one is due.',
    'You get to know the others who wait. In the black window somebody wipes a hole the size of an eye, looks up and down the street, and blackens it again. Every five minutes, day and night. I suppose we are waiting for the same tram.', 'I am asking about the 8.14. My father only just missed it. It has not turned up since, has it?'],
  'The masterpiece': ['I was a heap on the floor with a small sign next to it. I took her four years. The cleaner had me out in two minutes.', ['Modern art', 'Rubbish', 'Artist', 'Gallery'], 'vilde',
    'She walks round it for a long time. "No," she says. "It was better in the bin."',
    'That window is the best picture in the city. When the sun is low you can see what is under the black. COME IN, written with a finger and blacked out again, thousands of times. I have asked everywhere who it is by. Nobody knows.', 'Somebody has tidied away my masterpiece. It looks like a heap of rubbish. Has it come in here?'],

  'The opening day': ['The shutters went up. Everybody pushed to get in, and everything was new. I was over by noon.', ['Crowd', 'Sale']],
  'The first handshake': ['He held out a black hand across the counter, and she took it. Her white glove was put in the machine three times.', ['Washing machine', 'Laundry', 'Laundrette', 'Complaint']],
  'A goodnight': ['Two and two they stop under the lamp in this street, late, and say me. There is one door that has never had one.', ['Street lamp', 'Couple', 'Blind date']],
  'The goodbye': ['He did not know how to say me. So he gave her his word that he would be right back.', ['Promise', 'Excuse', 'Delay', 'Lie', 'Apology']]
},
DEEP: ['The opening day', 'The first handshake', 'A goodnight', 'The goodbye'],
LINES: {
  Landlord: [[S => S.sib.city >= 4, 'Has found the key. He would like the rent. All of it.']],
  Clue: [[S => S.sib.city >= 4, 'Black footprints, all the way down the street and home again.']],
  Laundrette: [[S => S.sib.city >= 4, 'Somebody has paid for all the soap, in black coins. They are keeping one.']],
  Graffiti: [[S => S.sib.city >= 4, 'Somebody writes on a shop window over there. OPEN. The finger did not slip.']],
  Laundry: [[S => S.sib.city >= 4, 'There is a black handprint on the best shirt. He has asked them not to wash it.']],
  Door: [[S => S.sib.city >= 4, 'There was somebody behind it, standing very still. Now it is open.']],
  Supermarket: [[S => S.got['The third thing'], 'You went in for three things. You have three things. And a tent.']],
  Roundabout: [[S => S.got['The right exit'], 'It is empty. People still wave, from habit.']],
  Lift: [[S => S.got['The thirteenth floor'], 'It stops between twelve and fourteen now. Somebody gets in with cake.']],
  Helpline: [[S => S.got["Somebody's patience"], 'You are number thirty-seven. You are quite all right with that.']],
  'Wrong number': [[S => S.got['The last digit'], 'Wrong by one digit. They have two children.']],
  Meeting: [[S => S.got['A whole afternoon'], 'Nine people went out and sat in the sun. It was the best one this year.']],
  Cinema: [[S => S.got['The plot'], 'Two hundred strangers sitting in the dark. All of them know who did it.']],
  'Flat battery': [[S => S.got['One percent'], 'One percent. He held it to his ear all night. Somebody breathed in.']],
  Bus: [[S => S.got['The empty seat'], 'Somebody sat down next to somebody. It went fine.']],
  Street: [[S => S.got['The stream'], 'If you lie down on it at night, you can hear the water. People will ask if you are ill.']],
  Bribe: [[S => S.got['A clean conscience'], 'He counted it twice, and then he sent it back.']],
  Bicycle: [[S => S.got['The good intentions'], 'He came back for it, on a Tuesday in March. He told nobody.']],
  Colleague: [[S => S.got["That man's name"], 'You said: good morning, Espen. He had to put down his cup.']],
  'Traffic warden': [[S => S.back['A sense of humour'], 'Behind that tree again. This time she said boo.']],
  'Dark alley': [[S => S.back['The short cut'], 'It is a short cut again. One taxi a night, with its lights off, so as not to wake anybody.']],
  'Café': [[S => S.back['The meaning of life'], 'One cup, four hours, and they have started to read the napkins.']],
  Roadworks: [[S => S.back["An honest day's work"], 'Five men and one spade. The one with the spade has very white teeth.']],
  'Tower block': [[S => S.back['The second shoe'], 'Ninety families. At half past ten there are two thuds, and then they all sleep.']],
  Pigeon: [[S => S.back['The urgent message'], 'Could fly anywhere. It has been asked to, in writing.']],
  Kebab: [[S => S.back['The punchline'], 'It comes with the one about the horse now. You cannot order it without.']],
  Queue: [[S => S.back['The school bag'], 'The other one is faster. Milo can get you a place in it.']],
  Headline: [[S => S.back['The true story'], 'It was true. They have printed a correction, about a hat.']],
  'Out of order': [[S => S.back['The boiler room key'], 'The man came. He had been in the building since June.']],
  Saxophone: [[S => S.back['The blue note'], 'Always sounds as if it has just been found.']],
  Election: [[S => S.back['The whole truth'], 'Everybody won, if you ask them. Ragnhild asked them under oath.']],
  Tram: [[S => S.back['The 8.14'], 'It stops for Thorvald. He thanks them and says he is waiting for the next one.']],
  'Modern art': [[S => S.back['The masterpiece'], 'It is back. The cleaner has agreed to walk round it.']],
  'Street lamp': [[S => S.sib.city >= 4, 'Has seen every goodnight in this street. There is one more now.']],
  Crowd: [[S => S.sib.city >= 4, 'Everybody in it has one black hand. They are waving.']],
  Promise: [[S => S.got['The goodbye'], 'He meant it when he said it.']]
}
},
{
  // What has to be invented here before the machines work. needs: what must be on the shelf before the page makes sense.
  // ask: the page out of the manual, with holes burnt in it. groups: one thing out of each. else: near misses, [which groups were right, what stood in for the third, what came of it]
  BENCH: {
    Socket: { cost: 40, make: 'Electricity', page: 'Page twelve', title: 'How the light is made', first: 'At the top there is a small drawing of two round eyes in a wall. The page is about what is behind them. You do not have a pair of those.',
      ask: ['Take something that goes round by itself. It is not supplied.', 'Let it go past something that pulls without hands.', 'Wind something red and soft round the whole of it, three hundred times.'],
      groups: [['Steam engine'], ['Magnet'], ['Copper']],
      done: 'You wind until it is dark. You shut the lid and let the steam in. Your window goes white. Somebody shouts in the house next door. Then in the next.',
      else: [
        [[1, 2], ['Bicycle'], 'It gave light, for as long as he pedalled. He is from the third floor. He has been given a cake and asked to go on.'],
        [[1, 2], ['Crowd', 'Queue', 'Commuter'], 'They pushed it round. It shone. Nobody had a hand free to do anything with it.'],
        [[1, 2], ['Rat'], 'It ran until lunch. There was a glow. Then it found out what it was being paid.'],
        [[0, 1], ['Wire', 'Pen on a chain', 'Allen key'], 'Something moved, and then nothing did. It was close. You can smell it.']
      ] },
    Phone: { cost: 220, make: 'Telephone', needs: 'Wire', page: 'Page forty', title: 'How to talk to somebody who is not there', first: 'At the top there is a drawing of a flat black stone, and of a hand that will not let go of it. You do not have one of those.',
      ask: ['You need something that goes in at one end and comes out at the other.', 'And something that is loud when nobody stands behind it.', 'And something to say.'],
      groups: [['Wire'], ['Loudspeaker'], ['Gossip', 'Small talk', 'Secret', 'Opinion', 'Lie', 'Promise', 'Apology', 'Excuse', 'Complaint', 'Argument']],
      done: 'You say it into one end. You run round the block to the other end to hear if it has come. It has. It sounds like you, only further away.',
      else: [
        [[0, 1], ['Awkward silence'], 'You said nothing into one end. At the other end somebody listened for a long time, and then said nothing back.'],
        [[0, 2], ['Radio'], 'You talked to it for an hour. It hissed in the right places. People pay to sit with it.'],
        [[0, 2], ['Rat', 'Pigeon'], 'It carried what you said as far as the corner and ate it.'],
        [[1, 2], ['Laundry', 'Copper'], 'It works between the kitchen and the hall. You could hear each other before.']
      ] },
    Car: { cost: 520, make: 'Engine', needs: 'Electricity', page: 'Page two hundred and four', title: 'How to get away', first: 'At the top there is a drawing of a very small room on four wheels. There is one person in it, and he looks pleased. You do not have one of those.',
      ask: ['Use what is left at the bottom of the tank.', 'Set fire to it, a very little at a time, with something that comes out of the wall.', 'And do it inside the thing from page twelve, only smaller.'],
      groups: [['Petrol'], ['Electricity'], ['Steam engine']],
      done: 'It coughed. It coughed again, and then it went on coughing, and the car stood there and shook like a wet dog. Forty people took a step back. Then somebody got in.',
      else: [
        [[1, 2], ['Coffee', 'Espresso', 'Cold coffee'], 'It got to the corner. It talked the whole way.'],
        [[1, 2], ['Beer'], 'It went. It went home with somebody else.'],
        [[1, 2], ['Drizzle', 'Fountain'], 'It rose in the air by about a hand, sighed and sat down again.'],
        [[0, 1], ['Bicycle', 'Washing machine', 'Drill'], 'It was very fast and very short. The bonnet is on the roof of the bank.']
      ] }
  },
  NOTYET: ['You turn the page the other way up. Every other word on it is a word for something you have not made yet.', 'The page says: first see page twelve.', 'You understand the full stops.'],
  HITS: ['None of those. The page lies there and looks patient.', 'One of those is on the page. The other two are not.', 'Two of those are right. The third one is standing in a hole that belongs to something else.'],

  // Somebody asks for just the thing that brings the lights nearer
  ERRANDS: [
    { p: 'fru_lie', want: 'Socket', when: S => S.sales > 5, pays: 40, text: 'There is a small face in my wall, down by the floor. I put the plug in, and he says nothing. Is there another one I can ask?', yes: 'Yes. That is him.', news: 'Has hung a small curtain in front of the face in her wall.' },
    { p: 'milo', want: 'Magnet', when: S => S.sales > 8, pays: 60, text: 'There is something on the refrigerator that holds on without hands. I want one like it. I have a plan with spoons.', yes: 'It has taken my keys. This is going to be good.', news: 'Every spoon in the house has been to see him.' },
    { p: 'bosse', want: 'Copper', when: S => S.sales > 11, pays: 60, text: 'Page twelve wants something red and soft, by the metre. It is inside the big machines. I have only been taught to dust them.', yes: 'So that is what they have inside. I had thought it was hay.', news: 'Has begun to dust them on the inside.' },
    { p: 'osman', want: 'Wire', when: S => S.got.Electricity, pays: 90, text: 'It shines at your place. I can see it from the taxi. It does not shine in my kitchen. What do I carry it home in?', yes: 'And it runs through there? And it does not drip?', news: 'Has looked into both ends of the wire. He says that it is empty.' },
    { p: 'tariq', want: 'Petrol', when: S => S.got.Electricity && S.got.Car, pays: 110, text: 'There is something left at the bottom of the van. My eyebrows are gone. Can you find out what it is?', yes: 'Then we keep it away from the grill.', news: 'Has moved the grill to the other side of the van.' },
    { p: 'berit', want: 'Switchboard', when: S => S.got.Telephone, pays: 130, text: 'There are ninety telephones on one wire. I picked mine up and there was a man asking for fish. Somebody has to keep them apart.', yes: 'One at a time, then. I shall tell them.', news: 'Has written out ninety queue tickets for the telephone.' }
  ],

  // The wire. want: what they ask for. lit: when the light comes. bad: what came of what you gave them, by its tags, the last one for everything else: [the tag that mends it, the letter, how it ended]
  QUARTERS: [
    { id: 'street', name: 'Your own street', cost: 120, want: 'light', at: [700, 132], dark: 'Eleven houses, and a black shop that has never asked for anything.',
      lit: 'It goes from door to door. In every window somebody stands with one finger on the wall, and takes it away, and puts it back.', ask: 'They have a wire each. Now they want something at the end of it that shines. One kind, for all of them, so that nobody has a better one.', took: 'Eleven of them, all alike. Somebody has counted them twice.',
      bad: { loud: ['sleep', 'We are very grateful for the {x}. It hums. There are eleven of them, and each hums its own note. Nobody has slept.', 'They sleep. The one in number four is said to snore in tune.'],
        hot: ['clean', 'The {x} gives a lovely light. It also gives smoke. We have found out what colour our curtains are, and what colour they were.', 'You can see the curtains again. Two families have swapped.'],
        any: ['pretty', 'Thanks to the {x} we can see in to each other. We have now seen each other\'s wallpaper. Something has to be done.', 'They have begun to wave across the street. One of them meant it.'] } },
    { id: 'block', name: 'The tower block', cost: 300, want: 'travel', at: [200, 132], dark: 'Ninety families on top of each other. The ones at the top have not been down since the wedding.',
      lit: 'It goes up floor by floor. You can follow it from the street. On the thirteenth it stops for a while, and then it goes on.', ask: 'Ninety families want something that gets them somewhere. They do not mind where.', took: 'It takes the lift all day to get ninety of them up.',
      bad: { loud: ['build', 'The {x} is excellent. We have ninety of them now, and they all start at ten to seven. The pictures have come down, and one of the walls.', 'It holds. They have hung the pictures lower.'],
        shelter: ['excuse', 'Everybody has a {x} now, and everybody sleeps in it. Nobody has been at work since Tuesday. The office has begun to ask.', 'The office believed it. The office has had a cold itself.'],
        any: ['official', 'We have all been out with the {x}. Now nobody can prove which door was theirs. There are ninety families in the wrong beds, without papers.', 'They have papers on their doors now. Two families have decided to stay where they were.'] } },
    { id: 'square', name: 'The square', cost: 550, want: 'music', at: [545, 150], dark: 'A whole square, and not a sound. The statue is pointing at it.',
      lit: 'It goes round the square once and up the statue\'s leg. He is pointing at a lamp now. Perhaps he always was.', ask: 'They have heard that a square is supposed to have music in it. They have brought chairs.', took: 'They have put it in front of the statue and sat down. Somebody coughs, the way one does.',
      bad: { sleep: ['loud', 'The {x} was so beautiful that four hundred people have fallen asleep on the square. It is Thursday. Somebody has to wake them.', 'They woke up all at once and clapped. It was the best concert they have slept through.'],
        loud: ['official', 'The {x} can be heard in the town hall. The town hall would like to see a permit. It would like to see four hundred.', 'Four hundred permits. It has never been so loud and so legal.'],
        any: ['sleep', 'We have danced to the {x} since Thursday. We cannot find the end of it. My wife has gone through two pairs of shoes. Help us sit down.', 'They sat down, all of them, in the middle of a step. It is quiet, and nobody has gone home.'] } },
    { id: 'offices', name: 'The offices', cost: 900, want: 'drink', at: [880, 132], dark: 'Forty floors, with a machine at the end of every corridor that everybody stands round.',
      lit: 'Floor after floor. People look up from their desks, and then down, and for the first time they can see what it says on the paper.', ask: 'It says in the manual that there is something to drink at the end of the corridor. They have been standing there since the Saturday.', took: 'It is at the end of every corridor now. There is a queue, and it is smiling.',
      bad: { booze: ['excuse', 'After the {x} we held the most honest meeting we have ever had. Eleven of us have resigned and one of us has proposed. We need something to say on Monday.', 'They have all said the same thing, so it must be true. The one who proposed has been accepted.'],
        warm: ['pretty', 'Everybody has the {x} now, and everybody has spilt it. There is a ring on every paper in the building. Can it look as if we meant it?', 'They have framed them. Vilde says that it is the only honest thing they have ever made.'],
        any: ['sleep', 'Nine hundred people have had the {x} for four days, and nobody has shut an eye. They have made a plan for everything. Please lay them down.', 'They slept until Tuesday. Nobody can find the plan, and it is going very well.'] } },
    { id: 'park', name: 'The park', cost: 2100, want: 'pretty', at: [1080, 100], dark: 'It is pitch dark in there after four. People say that there is a park.',
      lit: 'One lamp under each tree. There were more trees than anybody had thought, and one of them was a man.', ask: 'Now that they can see it, they would like something pretty to look at.', took: 'There is one under every lamp. The ducks have walked round all of them.',
      bad: { shiny: ['trouble', 'The magpies have seen the {x}. They have it now, and a bicycle, and my glasses. Make life hard for them.', 'The magpies have moved out to the motorway. They took the {x}. They left the glasses.'],
        pet: ['clean', 'The {x} likes it in the park. On Monday there were forty. There are four hundred now. You can see on the benches where they have sat. All of them.', 'They have moved over a little. One can sit down again.'],
        any: ['scary', 'Everybody comes to look at the {x}, all the time, all of us. One cannot be alone in the park any more. Could it be made a little frightening after ten?', 'It is lovely until ten. After ten there is something in the bushes. It is Bosse. He is paid by the hour.'] } },
    { id: 'hall', name: 'The town hall', cost: 3400, want: 'official', at: [1205, 132], dark: 'Forty rooms, and a cellar. They will not have a wire in the building until they have seen a paper about it.',
      lit: 'It goes in under the door, up through forty rooms, and down again. At the bottom of the cellar steps a lamp comes on over a door that nobody has opened from this side.', ask: 'It is in. Now they want a paper with a stamp.', took: 'It has been handed from room to room, through all forty. In the last one it was stamped, and then somebody unlocked the cellar.', bad: null }
  ],
  GIVE: 'One kind of thing, and everybody there gets one.', WRONG: ['They have passed it round. It has come back.', 'Ninety people have shaken their heads. You could feel the draught.', 'They thank you. It is not what they asked for.', 'It says on the note that it has been considered.'],
  MENDED: 'Will this help? It has to help all of them.',
  // the wheel that turns it all, when four of them pull at it at once
  PULL: { title: 'It blinks', text: 'There are four of them pulling at the wheel now, and between six and seven, when they all come home, the whole city blinks. Somebody has to be dark for an hour, every day. Or you build a bigger wheel.', wheel: 2600, bigger: 'You have built a wheel as big as the shop. The city shines all evening, and nobody has asked how. One man has complained about the draught.',
    off: { street: 'Your own street, then. Nobody else could have asked it of them. They sit on the steps for an hour with candles and talk. After a week the other streets have asked if they may have it on Tuesdays.', block: 'Ninety families in the dark between six and seven. They cannot see who is on the stairs, so they say good evening to everybody, to be on the safe side.', square: 'The square goes dark at six. By ten past, every couple in the city is there.',
      offices: 'Nobody in the offices has noticed. They sit there until seven and look at the wall. They say that it is the best hour of the day.', park: 'The park goes dark at six and comes on again at seven. In between something moves the benches.' }, change: 'Let somebody else have the hour' },
  HOME: { cost: 1500, title: 'A wire home', text: 'Two days by rope. The captain says that he can lay it over the side as he goes, if somebody holds the drum.', done: 'It goes out of the back door, across the quay and down into the water. It comes up in a village where nobody has asked for it.', after: 'There is a wire home. It is two days long, and it hums a little.' },

  // The exchange. from: whose lamp it is. home: needs the wire home. ok: who it is for, and what came of it. make: something no mix can make
  CALLS: [
    { id: 'tram', from: 'thorvald', say: 'I do not want to make a fuss. But there must be somebody who knows when it goes.', ok: { osman: 'Osman knew when everything goes. They talked until it got light, one of them with a pencil.' }, make: 'Timetable', no: { berit: 'She knew exactly how long he has been standing there. It comes to a good deal.', stian: 'Stian said that it is about the journey. Thorvald said that he had noticed.' }, hint: 'Somebody who is out at night, and drives.' },
    { id: 'drill', from: 'fru_lie', say: 'It is drilling. It is drilling now. Can you hear it? Put me through to whoever it is.', ok: { bosse: 'He said that it was not him. She held the receiver out of the window. He said that he would put it down.' }, no: { nadia: 'She said she only plays in the evenings. They said good evening to each other. It was the first time.' }, hint: 'Somebody who has a drill and a boiler suit.' },
    { id: 'idea', from: 'milo', say: 'I have a very good idea. I need somebody who can say it so that grown-ups give me money.', ok: { stian: 'It took four minutes. Stian said it back to him in other words, and Milo asked him to stop when it was still true.' }, make: 'Start-up', no: { frida: 'She asked him what he meant by idea. He is still there.', ragnhild: 'She listened to the end and told him what he would have got for it.' }, hint: 'Somebody with very white teeth.' },
    { id: 'tune', from: 'nadia', say: 'I have half a tune. The other half has to be hummed, low down, by somebody who is a bit cross.', ok: { fru_lie: 'It was quiet for some time. Then somebody hummed, low and a bit cross, exactly where it had to be.' }, make: 'Duet', no: { berit: 'Berit whistled. It was a short whistle. Nadia has stopped.', thorvald: 'He hummed. He is waiting for the second verse.' }, hint: 'Somebody who has heard all of it already, through the floor.' },
    { id: 'fine', from: 'berit', say: 'There is a car that has stood in one place since the Saturday. I have fined it every day. I need somebody who passes sentence.', ok: { ragnhild: 'It came to the car, the street and most of the bank. Ragnhild has let him off. Berit had to sit down.' }, no: { stian: 'He could add it up for a third of it.', milo: 'He offered to buy it.' }, hint: 'Somebody who has passed sentence before.' },
    { id: 'meaning', from: 'frida', say: 'I have to ask somebody what it is all for. I do not mean the coffee.', ok: { knut: 'Crumbs, he said. She has written it down. She is thinking of starting again from there.', thorvald: 'One waits, he said, and it is quite nice. She was silent for so long that he thought it had come.' }, no: { stian: 'He asked what her budget was.', milo: 'He said it depends who is buying.' }, hint: 'Somebody who sits still all day, and is not unhappy.' },
    { id: 'bell', from: 'bosse', say: 'Somebody rings my bell and runs. Every evening at seven. I would like a word with him.', ok: { milo: 'Milo said that it had been a free trial. From Monday it would cost.' }, no: { fru_lie: 'She could describe the shoes. She could not say whose they were. She said it twice.' }, hint: 'Somebody with quick legs.' },
    { id: 'yes', from: 'stian', say: 'I need somebody who says yes. It does not matter to what.', ok: { knut: 'Knut asked the pigeons. They nodded, all sixty.' }, no: { ragnhild: 'No, said Ragnhild.', frida: 'Yes and no, she said. It took an hour.' }, hint: 'Somebody who has a great many friends, and all of them nod.' },
    { id: 'excuse', from: 'ragnhild', say: 'I am one excuse short. I want one that he believes himself.', ok: { thorvald: 'He said that he could not come to the telephone just now, because it was due any minute. She has given it a drawer of its own.' }, no: { ingrid: 'She had only true ones.' }, hint: 'Somebody who has never once been where he was going.' },
    { id: 'ears', from: 'ingrid', say: 'I need somebody who hears everything and cannot keep it in.', ok: { fru_lie: 'Mrs Lie said that she never repeats anything. Then she began at the ground floor.', osman: 'He said that he never listens. Then he told her about eleven of them, and left out the names, and described their hats.' }, no: { bosse: 'He has heard nothing. He was lying under something.' }, hint: 'Somebody with a glass against the wall.' },
    { id: 'silence', from: 'vilde', say: 'I want to hear what nobody is saying.', ok: { nobody: 'She listened for an hour. Then she put down the receiver, quite pale, and painted it. It is one black square. It hums if you stand close.' }, no: { knut: 'He was silent for her as well as he could. You could hear them cooing.' }, hint: 'There is one lamp on the board with no name under it.' },
    { id: 'bread', from: 'tariq', home: 1, say: 'I have meat and onions and a queue, and I am out of bread. Here they bake air. Is there no baker anywhere?', ok: { anton: 'Anton had to sit down when he heard how they do it in town. Then he asked what sort of onions.' }, make: 'Kebab pizza', no: { frida: 'She has a biscuit. It is from the time of the biscuits.' }, hint: 'Somebody at the other end of the wire home.' },
    { id: 'law', from: 'magnus', home: 1, say: 'This is the mayor. I am speaking into a phone. There is a law against that, and it is mine. I wish to report somebody.', ok: { berit: 'She took his name. He spelled it. It was the finest moment of both their lives.', ragnhild: 'She asked what his excuse was. He did not have one. She gave him four to choose from.' }, no: { milo: 'He asked what it was worth to him that nobody heard about it.' }, hint: 'Somebody who writes things down, in a uniform.' },
    { id: 'morning', from: 'gudrun', home: 1, say: 'I only wanted to say good morning. It does not matter to whom.', ok: { any: '"GOOD MORNING," said Gudrun. It was quiet for a while. Then somebody said it back. It went all the way down the stairs and out into the street.' }, no: {}, hint: 'Anybody.' },
    { id: 'goat', from: 'old', home: 1, say: 'Who is that? Speak up. The goat would like to know if there is any grass.', ok: { knut: 'There is a park, said Knut. The goat was put on. They understood each other at once.' }, no: { vilde: 'She asked if the goat was free on Thursday, and whether it minded paint.' }, hint: 'Somebody who sits in the grass.' },
    { id: 'red', from: 'kaja', home: 1, say: 'How do you get light into a wire? I have tried with string.', ok: { bosse: 'He explained it to her. He had not understood it until he heard himself say it. Then he went down and looked at the pipe for a long time.' }, no: { stian: 'He said it was mostly about the string.' }, hint: 'Somebody who has dusted the pipe for thirty years.' },
    { id: 'window', from: 'lund', home: 1, say: 'Could somebody hold the receiver out of the window? There is somebody playing.', ok: { nadia: 'Nadia played it to the end. "Again," said Mrs Lund. "From the second bar. And this time mean it."' }, no: { fru_lie: 'Mrs Lie held it out of the window. Afterwards they talked about broom handles.' }, hint: 'Somebody on the fourth floor.' },
    { id: 'ghost', from: 'ida', home: 1, say: 'Is it a big city? Is there anybody there who is frightening?', ok: { vilde: 'Vilde read to her from her diary. Ida asked for one more.', nobody: 'She asked if anybody was there. It took a long time before nobody answered. She would like to do it again tomorrow.' }, no: { berit: 'She said that it is past her bedtime. That was frightening, but not in the right way.' }, hint: 'Somebody with paint on their hands and nothing cheerful to say.' },
    { id: 'doctor', from: 'holm', home: 1, say: 'I am a doctor. I should like to ask somebody, quite by the way, what a doctor is.', ok: { frida: '"So am I," said Frida. They have agreed not to tell anybody else.' }, no: { ragnhild: 'She asked him to say it once more, slowly, and under oath.' }, hint: 'Somebody who has studied for fourteen years and makes coffee.' }
  ],
  NOBODY: 'There was nobody there. They say that it was the best conversation they have had for years. They would still like to speak to somebody.', NOLAMP: 'It is the only one without a name under it. It is always lit. When you put yourself through to it, it is quiet, the way it is when somebody is listening.',
  NOTTHEM: ['They talked about the weather. Then they had talked about the weather.', 'Wrong, they both said, at the same time. Then they said sorry, at the same time.', 'They know each other from the lift. Neither of them let on.', 'It rang for a long time. Then somebody said that nobody was at home.', 'They agreed that it had been nice. It took half an hour to stop.'],
  WELL: 'You pull out the cord. The lamp goes dark. You are the only one who knows both ends.', QUIET: ['No lamps are lit. You can hear the whole city through the holes, very low, like a shell.', 'Nobody is ringing. It is the kind of silence that costs four a minute.'],
  // the first time anybody rings from home
  FIRSTCALL: ['The lamp says Home. It is for you.', 'You pick it up, and you say nothing, as you have always done.', '"Hello?" says somebody. "Hello. Who is it?" And then it is quiet at both ends.', '"Ah," says Sundry. "There you are."', '"It is raining here," he says. "The goose is well. I only wanted to hear if you were there."'],
  LASTCALL: ['The lamp says Home. It is for you.', '"I have been thinking," says Sundry. "That meeting. I never went back. Did they get as far as item six?"', 'You say nothing.', '"Good," he says. He sounds like somebody who has put something heavy down. "Good. Then that is all right."', 'He has hung up before you can go on saying nothing.'],

  SELF: 'It is their own lamp. They say good evening to themselves, politely.', TALKED: 'Between two people', HUNGUP: 'You hang up. The lamp goes out a little after the others.',
  MADEIT: 'It works', PAID: 'People pay to come and see it.', NOWIRE: 'It shines at your place, and it stops at the door. It needs something to run in.', FIRSTWIRE: 'You have a wire. The city begins outside the door.', DOOR: ['A light under a door', 'At the bottom of the cellar steps there is a lamp now, over a door. You can hear somebody reading out loud.'], MORELEAVES: 'It stops in the middle of the table. The one with the hat has the rest.', CARRIED: 'It has been written down that there were no objections. You did not make a sound.',
  // What you have at home and never understood, under its right name here: what the tray says the first time, and what the book says at home afterwards
  TWINS: {
    'Light bulb': ['Glass pear', 'You have one like it at home. You have it in your left ear.', 'A light bulb. Half the village has one in each ear.'],
    'Parking meter': ['Iron flower', 'You have one at home. You took it for a flower, and gave it water.', 'A parking meter. It ran out at four minutes past two.'],
    'Traffic light': ['Three-eyed lantern', 'You have one at home. Everybody stops in front of it there as well.', 'A traffic light. They were waiting for the green one.'],
    Socket: ['Wall snout', 'You have one at home. You are still looking for the rest of the pig.', 'A socket. There was no pig.'],
    Phone: ['Flat black stone', 'You have one like it at home. Anton cools his bread on it. The form for these does not mention bread.', 'A phone. Anton still cools his bread on it.'],
    'Allen key': ['Bent key', 'You have one at home. It has never opened anything. It came with a shelf.', 'An allen key. There was one in every house. There was a shelf in every house.']
  },
  // The first evening
  LIGHT: [
    { cls: 'black', text: 'You wind until it is dark. You shut the lid and let the steam in.', hold: 1100, low: 1 },
    { photo: 'lit', cam: [.2, .37, 2], text: 'Your window goes white. Somebody shouts in the house next door. Then in the next.', hold: 1500 },
    { photo: 'lit', cam: null, text: 'They have come out on the balconies, all of them. Nobody says anything. They look at each other. They are a good deal older than they had thought.', hold: 2400 }
  ],

  // The minutes. The inspector hands over one leaf for every paper that is in order
  MINUTES: [
    ['Items 1 and 2', ['1. Opening. The meeting was opened at nine o\'clock by whoever came first. There are eleven present, and twelve chairs. It was noted that there is no reception down here. It was noted that this is why we are down here.', '2. Coffee. It was cold. Proposal: that it be served warm. Carried, with one against.']],
    ['Items 3 and 4', ['3. The last minutes were read out and approved. That took until eleven.', '4. Report. It has now also taken over the', 'and has never once asked for anything. Nobody can say when we last did any of it ourselves. It was thanked. It asked us what for.'], 'ring'],
    ['Item 5', ['5. 14:00. Break. Five minutes.', 'Everybody stayed where they were, because of the chairs.']],
    ['Item 6', ['6. Whether two would be better than one.', 'Apologies from Sundry. He has said what he thinks. It is on the lid.', 'Under discussion.'], 'hands']
  ],
  HANDED: 'He takes a sheet of paper out of his hat and gives it to you. It is a copy, he says. The original is still going on.',
  MEETING: [
    { photo: 'meeting', cam: [.5, .16, 1.9], text: 'You open the door at the bottom of the town hall. There is a lamp over the table now. Nobody looks up at it.', hold: 1500 },
    { photo: 'meeting', cam: [.17, .38, 2.2], text: 'They sit in the chairs of the ones who began. One of them is eight. Her feet do not reach the floor.', hold: 1600 },
    { photo: 'meeting', cam: [.86, .4, 2.2], text: '"Under discussion," says the one with the pencil, and writes it down. "Is there anybody who can remember two of what?" Nobody can. That is written down too.', hold: 1800 },
    { photo: 'meeting', cam: [.5, .29, 2.4], text: 'There are twelve chairs and eleven people. In front of the empty one there is a cup of coffee, and a card with a name on it. It says Sundry.', hold: 2000, low: 1 },
    { photo: 'meeting', cam: null, text: 'They look at you. They wait for somebody to say something. You say nothing. "No objections," says the one with the pencil.', hold: 2200 }
  ],
  // the box, the earrings, the stone that rang and the poster
  BOX: [
    { photo: 'box', cam: [.5, .47, 1.25], text: 'When the shop lifts, there is a square on the quay where it stood. It is quite dry. There is a crate in the middle of it that has been under your floor the whole time.', hold: 1500 },
    { photo: 'box', cam: [.46, .53, 1.9], text: 'It is full of flat black stones, standing in rows. There are ninety of them, all alike. Somebody has wiped every one of them.', hold: 1700 },
    { photo: 'box', cam: null, text: 'It looks like the one you have had on the bench. You take the crate along. It would have been odd to leave it.', hold: 1300 }
  ],
  EARRINGS: [
    { photo: 'earrings', cam: [.2, .66, 1.9], text: 'It comes up out of the water in the evening and goes in under the first door in the village. The baker has just sat down.', hold: 1500 },
    { photo: 'earrings', cam: [.62, .3, 1.9], text: 'It begins with one ear, at the bottom of the square. Then the other one. Then it goes from door to door, up the whole hill.', hold: 1700 },
    { photo: 'earrings', cam: null, text: 'So it was not earrings, then. Nobody has taken them off.', hold: 2400 }
  ],
  STONE: [
    { photo: 'box', cam: [.33, .6, 2.6], cls: 'black', text: 'That night there is a light behind the counter. It comes out of the crate. One of the ninety stones is shining, and it shakes against the others.', hold: 1700, low: 1 },
    { cls: 'black', big: 'Mum', text: 'It says something on it, in small square letters. Fourteen missed.', hold: 1900 },
    { cls: 'black', text: 'You hold your thumb on it, the way they do. It gets darker. Then it is a stone again.', hold: 1500 },
    { photo: 'poster', cam: [.56, .2, 3], text: 'It had been lying on a sheet of paper. It covers the bottom of the crate. There is a knight on it, with a hot dog.', hold: 1600 },
    { photo: 'poster', cam: null, text: 'You spell your way through it. You can read all the words, and you go on standing there.', hold: 2600 }
  ]
},
{ name: 'The city', short: 'City', to: 'the city', from: 'the city', FIRST: ['osman', 'light'],
  TOW: { from: 'home', need: 60, cost: 500, wants: 'Steam engine', say: 'Two days by rope. He says it smells of sausage and that none of the lights are on.', not: 'He says that he could tow the whole shop, if only somebody had something that pulls.' },
  // what will do on the doorstep of the black shop: something dark, something white, something of your own
  LEAVE: [['Coffee', 'Espresso', 'Cold coffee', 'Asphalt', 'Dark alley', 'Power cut', 'Rat', 'Flat battery', 'Old record', 'Pothole', 'Lost umbrella', 'Hangover', 'Monday', 'Blues', 'Suit', 'Getaway car'], ['Form', 'Paperwork', 'Laundry', 'Invoice', 'Contract', 'Washing machine', 'Paper jam', 'Permit', 'Laundrette', 'Laundered money', 'Small print'], ['Mud'], null],
  // where things stand on the land: pavement 92, road below 80, lawn 60 to 100 between 990 and 1170, canal below 70 from 1190
  SHOPAT: [720, 40], PLOTS: [[800, 92, 54], [642, 92, 54], [852, 92, 54], [590, 92, 54], [904, 92, 54], [538, 92, 54], [956, 92, 54], [486, 92, 54], [434, 92, 54], [1206, 92, 54], [382, 92, 54], [1258, 92, 54], [330, 92, 54], [278, 92, 54]] }
));
