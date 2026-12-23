// The city: everything that belongs to it. SPOILERS. Content only, the rules are in engine.js, and places.js says how the places hang together.
// What each line of RAW holds is explained in data.js. Only ever add things at the very end: saves and icons depend on the order.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./kin.js'));
grow('city', Object.assign({
START: ["Asphalt","Electricity","Crowd","Gossip"], WIN: "Free parking",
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
  ["Form",280,"You have to sign for it. Then you have to sign that you signed."],
  ["Sausage",480,"Every dog in the harbour walked behind it. The captain does not want to know."],
  ["Camera",750,"It clicked when you walked past. The captain says you blinked."],
  ["Saxophone",1250,"It sighs when the boat leans. Two of the crew have rung somebody they used to know."],
  ["Burglar",1900,"The lid was already open. The crates on both sides of it are empty."],
  ["Monday",2700,"The whole crew called in sick when it was carried on board."],
  ["Loophole",3700,"You have looked twice. There is nothing in it. The lawyers are delighted."]
],
// what one thing alone turns into
ONE: {
  "Street lamp": ["Light bulb"],
  "Small talk": ["Drizzle"],
  "Phone": ["Flat battery","Gossip"],
  "Traffic jam": ["Car","Argument"],
  "Lift": ["Awkward silence"],
  "Tower block": ["Flat","Drill"],
  "Roadworks": ["Pothole"],
  "Sofa": ["Crumbs","Remote control"],
  "Bench": ["Chewing gum"],
  "Fountain": ["Wish"],
  "Meeting": ["Cold coffee"],
  "Committee": ["Compromise","Another meeting"],
  "Excuse": ["Lie"],
  "Promise": ["Excuse"],
  "Politician": ["Suit","Promise"],
  "Printer": ["Paper jam"],
  "Bank": ["Pen on a chain","Debt"],
  "Banker": ["Suit"],
  "Vending machine": ["Stuck chocolate"],
  "Waiting room": ["Old magazine","Goldfish"],
  "Hairdresser": ["Old magazine","Small talk"],
  "Blind date": ["Awkward silence","Excuse"],
  "Flat-pack shelf": ["Allen key","Argument"],
  "Lost property": ["Lost umbrella"],
  "Lap dog": ["Rat"],
  "Modern art": ["Rubbish","Idea"],
  "Forgotten statue": ["Pigeon","Politician"],
  "Contract": ["Small print","Promise"],
  "Insurance": ["Small print","Helpline"],
  "Weekend": ["Laundry","Hangover"],
  "Monday": ["Hangover","Deadline"],
  "Student": ["Debt","Laundry"],
  "Taxi driver": ["Opinion"],
  "Television": ["Advert"],
  "Celebrity": ["Headline","Secret"],
  "Pensioner": ["Crumbs","Opinion"],
  "Hotel": ["Suitcase"],
  "Suitcase": ["Laundry"],
  "Consultant": ["Suit","Invoice"],
  "Free lunch": ["Small print"]
},
RAW: `
Asphalt|c_street|#3d4147|#6b7078|build||There is a field under it. The field can wait.|a black steaming slab of fresh asphalt with one yellow stripe
Electricity|c_plug|#ffd23a|#3f6fb0|light,scary,hot||Comes out of the wall. Nobody asks how it got in.|a yellow spark jumping between two copper wires
Crowd|c_folk|#d9843a|#3f6fb0|loud,scary||Everybody in it thinks it is too full.|a tight cluster of seven small round people in different colourful coats
Gossip|c_talk|#d98a3a|#7a4a8a|trouble,loud||You did not hear this from us.|two heads close together, one whispering behind a raised hand
Money|c_money|#5a9a5a|#d9c27a|money,shiny||You had some a minute ago.|a thick bundle of green banknotes with a paper band
Scandal|c_talk|#c4302a|#f4d35a|trouble,loud,scary|Crowd+Gossip,Gossip+Gossip,Secret+Politician,Gossip+Politician,Bribe+Politician,Secret+Celebrity,Gossip+Celebrity,Journalist+Bribe,Crowd+Secret,Gossip+Journalist,Gossip+Couple,Rat+Restaurant,Gossip+Boss,Headline+Politician|Shocking, said the people who knew.|a red bursting star with an open mouth and a dropped monocle
Street lamp|c_street|#2f4f4a|#ffd45a|light|Asphalt+Electricity,Electricity+Street,Electricity+Corner,Street+Light bulb,Light bulb+Corner,Light bulb+Square,Electricity+Dark alley,Light bulb+Dark alley,Light bulb+Park,Electricity+Motorway|Has seen every goodnight in this street.|a dark green iron street lamp with a glowing yellow globe
Coffee|c_food|#5a3522|#f6f1e6|drink,warm||Your personality, until noon.|a white cup of black coffee on a saucer with one curl of steam
Street|c_street|#5a6068|#e8c23a|travel|Asphalt+Asphalt,Asphalt+Corner,Asphalt+Street lamp|Dug up every spring and put back slightly wrong.|a short piece of grey street with a kerb and a dashed white line
Protest|c_day|#d8542b|#f4efe2|loud,trouble|Crowd+Street,Crowd+Scandal,Crowd+Complaint,Crowd+Argument,Crowd+Politician,Crowd+Opinion,Street+Complaint,Complaint+Complaint,Crowd+Strike,Crowd+Police officer,Crowd+Square|What do we want? It depends who you ask.|three raised fists holding blank white signs on wooden sticks
Phone|c_plug|#22262b|#4fa3d0|loud,write,light|Electricity+Gossip,Electricity+Small talk|You looked at it to see the time. You still do not know the time.|a black mobile phone with a lit blue screen and a small crack
Motorway|c_street|#4a4f57|#3f9a5a|travel,loud|Asphalt+Street,Asphalt+Car,Asphalt+Commuter,Asphalt+Traffic jam|They added a lane. It filled up on the way home.|a wide grey road with three lanes curving away between green banks
Light bulb|c_plug|#ffe08a|#b8bfc6|light,shiny|Electricity+Idea|Changed by the caretaker. He brought two men and a form.|a clear glass light bulb with a glowing yellow wire
Small talk|c_talk|#8fb8c9|#f4efe2|pet,sleep|Gossip+Queue,Queue+Neighbour,Gossip+Neighbour,Power cut+Neighbour,Neighbour+Lift,Bus stop+Neighbour,Neighbour+Stairwell,Drizzle+Neighbour,Coffee machine+Colleague,Coffee+Colleague,Coffee+Neighbour,Gossip+Street,Phone+Phone,Gossip+Colleague,Bus stop+Pensioner,Gossip+Café|Yes. No. You never know. That is what they say.|two identical empty speech bubbles, one blue and one cream, nodding at each other
Queue|c_day|#4a78b0|#e0a03a|sleep,excuse|Crowd+Crowd,Crowd+Ticket machine,Crowd+Bank,Crowd+Hot dog,Tourist+Escalator,Bus stop+Commuter,Crowd+Post office,Crowd+Food truck|The other one is faster. It always is.|four small round people in a row, the last one looking at his watch
Form|c_office|#f1ead6|#3f6fb0|write,official||Use capital letters. Do not write below this line.|a cream sheet with rows of empty boxes and a blue pencil across it
Cash machine|c_plug|#4a8a6a|#c9cfd6|money,shiny|Money+Street,Money+Queue,Money+Ticket machine,Queue+Bank,Street+Bank|It asks if you want to see your balance. You do not.|a green wall machine with a small screen, a keypad and a banknote coming out
Flat battery|c_plug|#c4302a|#d6dade|excuse|Phone+Helpline,Phone+Concert,Car+Monday|One percent. Suddenly you remember everybody you should have rung.|a small upright battery, nearly empty, with a thin red line at the bottom
Traffic jam|c_day|#c4412f|#5a6068|trouble,loud,excuse|Crowd+Motorway,Motorway+Queue,Queue+Car,Motorway+Car,Car+Car,Car+Rush hour,Motorway+Rush hour,Car+Bus,Car+Roadworks,Motorway+Roadworks,Traffic light+Power cut,Motorway+Accident,Protest+Motorway,Queue+Roadworks,Motorway+Drizzle,Motorway+Sofa,Car+Commuter|Forty minutes behind a sofa on a roof rack.|five colourful tin cars squeezed bumper to bumper
Drizzle|c_day|#8fa9bc|#c9d6df|excuse,trouble|Laundry+Balcony,Barbecue+Weekend,Park+Weekend|Too little to open an umbrella. Too much not to.|a flat grey cloud with many thin short blue drops
Café|c_house|#7a4a2e|#f1e0c0|drink,warm,eat,sweet|Coffee+Street,Coffee+Corner,Coffee+Corner shop,Coffee+Square|One cup, four hours, half a novel.|a small brown café front with a round table and two chairs under an awning
Car|c_ride|#d8382b|#f6f1e6|travel,shelter|Motorway+Commuter,Money+Motorway,Commuter+Loan|Four empty seats and somebody swearing.|a small round red tin car seen from the side
Excuse|c_talk|#8fae5a|#e8dcc0|excuse|Delay+Office,Delay+Boss,Phone+Delay,Traffic jam+Office,Traffic jam+Boss,Phone+Traffic jam,Power cut+Office,Phone+Flat battery,Flat battery+Boss,Hangover+Office|His grandmother has died four times this year. Tough woman.|a chewed piece of homework paper with a bite out of the corner
Argument|c_talk|#d8452b|#3f6fb0|loud,trouble|Neighbour+Neighbour,Parking space+Neighbour,Couple+Flat-pack shelf,Couple+Remote control,Bicycle+Taxi driver,Opinion+Opinion,Neighbour+Opinion,Politician+Television,Opinion+Couple,Awkward silence+Couple,Debt+Couple,Money+Couple|It started with a hedge. There is no longer a hedge.|two jagged speech bubbles, red and blue, crashing into each other
Headline|c_talk|#f4f0e2|#1f1f24|write,loud|Gossip+Scandal,Scandal+Scandal,Scandal+Journalist,Scandal+Printer,Journalist+Burglary,Journalist+Bank robbery,Journalist+Politician,Journalist+Secret,Journalist+Accident,Protest+Journalist,Journalist+Strike,Journalist+Celebrity,Journalist+Election|A question. The answer is no.|a folded newspaper front page with a big grey picture of a man with a shocked open mouth
Journalist|c_folk|#a8834f|#f4efe2|write,trouble|Scandal+Phone,Phone+Headline,Gossip+Camera,Scandal+Camera,Gossip+Money|A few quick questions. The third one is the real one.|a woman in a beige coat with a notepad, a pencil behind each ear
Corner|c_street|#8a7f73|#5a6068|travel|Street+Street,Street+Traffic light,Street+Dark alley|Two streets meet here. Neither will give way.|a sharp grey kerb corner with a small blue blank street sign on a pole
Square|c_street|#b9a88f|#e8dcc4|pretty|Asphalt+Crowd,Corner+Corner,Street+Fountain,Street+Forgotten statue,Street+Town hall|A street that sat down.|a round cobbled plaza seen from above with four tiny trees around it
Sausage|c_food|#b0452f|#e08a5a|eat||Ask what is in it and the butcher looks out of the window.|one shiny brown-red sausage with string tied at the ends
Lie|c_talk|#7a4a8a|#e0b03a|excuse,trouble|Excuse+Excuse,Excuse+Secret,Excuse+Boss,Sick day+Boss,Excuse+Politician,Excuse+Couple,Phone+Sick day|I was just about to ring you.|a small wooden puppet head with a very long nose
Cold coffee|c_food|#7a5a44|#cfc6b8|drink|Coffee+Meeting,Coffee+Small talk,Coffee+Delay,Coffee+Queue,Coffee+Helpline,Coffee+Power cut,Coffee+Another meeting|Somebody will still drink it.|a mug of brown coffee with a skin on top and a dead fly on the rim
Traffic light|c_street|#2b2f33|#e03a2f|light|Street lamp+Car,Electricity+Traffic jam,Traffic jam+Corner,Light bulb+Traffic jam|It saw you coming.|a black traffic light with red, yellow and green lamps, the red one glowing
Roundabout|c_street|#4a9a55|#5a6068|travel|Street+Motorway,Motorway+Motorway,Motorway+Square,Motorway+Forgotten statue|One man has been in it since April. He waves.|a round grass island with a grey ring road and one tiny red car on it
Power cut|c_day|#1f2436|#ffd45a|scary,excuse,sleep|Electricity+Electricity,Electricity+Rat,Electricity+Drill,Electricity bill+Debt,Electricity+Strike|All over the city people are looking at each other.|a dark wall socket with a black scorch mark and one curl of smoke
Electricity bill|c_money|#f4e6a0|#e0a020|official,scary|Electricity+Invoice,Electricity+Money,Light bulb+Invoice,Electricity+Debt,Electricity+Flat|Somebody left the light on in the cellar in March.|a folded white bill with a yellow lightning bolt biting into a coin
Debt|c_money|#7a2f2a|#3a3f45|scary,trouble|Loan+Loan,Loan+Sale,Loan+Rent,Loan+Flat,Electricity bill+Rent,Invoice+Invoice,Fine+Fine,Student+Rent,Loan+Small print|It grows without water.|a small man pulling a huge iron ball on a chain
Bribe|c_money|#c9a35a|#4f8f5a|trouble,money|Money+Politician,Money+Police officer,Money+Traffic warden,Money+Journalist,Money+Secret|There was nothing in the envelope. He counted it twice.|a brown envelope with green banknote corners sticking out, passed under a table edge
Tram|c_ride|#3f7fc0|#f4efe2|travel,shelter|Electricity+Commuter,Electricity+Bus,Electricity+Crowd,Street+Underground|Knows only one way home, and takes it every time.|a blue and cream tram on a short piece of rail with a pole on the roof
Loudspeaker|c_plug|#7a828a|#d8452b|loud,music|Radio+Radio,Crowd+Radio,Electricity+Concert,Electricity+Protest,Electricity+Opinion|Mind the krrrsh. The next krrrsh will arrive at krrrsh.|a grey horn loudspeaker on a pole with three red sound waves
Parking space|c_street|#5a6068|#ffffff|money,travel|Street+Car,Car+Square,Car+Flat,Car+Office,Asphalt+Square|You saw it first. So did he.|an empty grey rectangle of asphalt marked with thick white lines
Idea|c_talk|#ffd93a|#7fc4e0|light|Coffee+Light bulb,Light bulb+Meeting,Light bulb+Student|Brilliant at half past two. Less so at breakfast.|a round bald head with the top open like a teapot lid and golden light shining out
Pothole|c_street|#33373c|#7a6a58|trouble,scary|Asphalt+Drizzle,Street+Drizzle,Asphalt+Bus,Asphalt+Burst pipe|Older than the mayor. Better known.|a jagged dark hole in grey asphalt with a little water in the bottom
Bus stop|c_street|#2f6fb0|#f0c23a|shelter|Street+Queue,Asphalt+Queue,Queue+Bus,Street+Bus,Queue+Commuter,Street+Bench|Two minutes. It has been two minutes since ten past.|a small glass bus shelter with a blue roof and a yellow blank sign
Complaint|c_talk|#c4702a|#f1e3c4|loud,trouble,write|Neighbour+Drill,Phone+Neighbour,Neighbour+Saxophone,Loudspeaker+Neighbour,Neighbour+Concert,Neighbour+Barbecue,Neighbour+Roadworks,Neighbour+Nightclub,Neighbour+Burglar alarm,Commuter+Delay,Neighbour+Rat,Crowd+Delay,Neighbour+Rubbish,Motorway+Neighbour|To whom it may concern. It will not.|a cream envelope with steam coming out of it and a red angry eyebrow
Neighbour|c_folk|#7fa84a|#8a5a3a|pet,loud,trouble|Gossip+Door,Balcony+Balcony,Small talk+Stairwell,Street+Small talk,Gossip+Stairwell,Gossip+Flat|Knows your bins better than your name.|a man in a brown dressing gown leaning out of a green door with a newspaper
Helpline|c_talk|#4f8fb0|#e8e2d0|music,sleep|Phone+Queue,Phone+Complaint,Phone+Lift music,Phone+Waiting room,Phone+Office,Phone+Insurance,Phone+Bank|You are number forty-one. Your call is important to somebody.|a headset with cobwebs hanging from it
Camera|c_plug|#2b2f33|#c9a35a|shiny||Say cheese. Hold it. Hold it. It was filming.|a black and brass camera with a big round glass lens
Fine|c_money|#f4e08a|#c4302a|official,trouble|Car+Traffic warden,Parking space+Traffic warden,Car+Parking meter,Form+Parking meter,Form+Police officer,Car+Police officer,Bicycle+Police officer,Phone+Motorway,Motorway+Camera,Excuse+Traffic warden,Motorway+Police officer|Written out while you were looking for change.|a yellow slip of paper tucked under a windscreen wiper
Dark alley|c_street|#2a2f45|#6b5d7a|scary,trouble|Street+Power cut,Corner+Power cut,Street lamp+Power cut,Corner+Rubbish|The quickest way home. So far.|a narrow gap between two tall dark brick walls with a pair of yellow eyes inside
Secret|c_talk|#4a4470|#d9a52e|trouble,scary|Gossip+Promise,Gossip+Dark alley,Gossip+Awkward silence,Lie+Couple|Told to one person at a time.|a small dark blue box with a brass padlock and a light in the keyhole
Commuter|c_folk|#4a5a70|#c9a35a|travel|Crowd+Bus stop,Crowd+Tram,Crowd+Bus,Neighbour+Bus,Tram+Neighbour,Neighbour+Underground,Neighbour+Rush hour,Tram+Suit|Has stood on the same tile for eleven years.|a grey-coated man with a briefcase asleep standing up, holding a strap
Parking meter|c_plug|#6f7a85|#e0b03a|trouble,scary|Money+Parking space,Parking space+Ticket machine,Street+Ticket machine,Car+Ticket machine|You were gone four minutes. It was counting.|a grey parking meter on a pole with a dome and a small red flag up
Hot dog|c_food|#c9502f|#f0c23a|eat,warm|Sausage+Sandwich,Sausage+Croissant,Sausage+Food truck,Sausage+Takeaway,Corner+Sausage|A meal with one hand. The other holds your tie.|a hot dog in a bun with a zigzag of yellow mustard
Ticket machine|c_plug|#3f7fb0|#f0c23a|trouble,money|Electricity+Queue,Money+Tram,Cash machine+Underground,Money+Underground,Money+Bus|Takes your note, thinks about it, gives it back.|a blue box machine on a post with a yellow slip of paper sticking out
Neon sign|c_plug|#ff5a3a|#3fd0c0|light,pretty,shiny,loud|Light bulb+Corner shop,Light bulb+Bar,Light bulb+Café,Light bulb+Nightclub,Electricity+Bar,Electricity+Advert|One letter is out. Now it says something else.|a glowing orange and turquoise neon tube shaped like a cocktail glass
Advert|c_show|#f28a22|#3f9ad0|loud,trouble|Money+Television,Money+Radio,Money+Lie,Money+Idea,Money+Celebrity,Celebrity+Television|You have never been this happy about margarine. Look at them.|a billboard on two posts with a giant smiling mouth with one sparkling tooth
Espresso|c_food|#3a2116|#d9a86a|drink,warm,heal|Coffee+Coffee,Coffee+Deadline,Coffee+Barista,Coffee+Rush hour,Coffee+Coffee machine,Coffee+Monday,Coffee+Commuter,Coffee+Restaurant|You can hear the wallpaper.|a very small white cup of black coffee, rattling, with wide steam
Loan|c_money|#4f8f6a|#e0b03a|money|Form+Bank,Money+Bank,Bank+Couple,Bank+Student,Bank+Flat,Money+Promise,Money+Neighbour,Form+Banker,Car+Bank|The bank believes in you, with interest.|a hand giving a green banknote that has a long string tied to it
Bus|c_ride|#d6452f|#f1d36a|travel,shelter|Crowd+Car,Car+Bus stop,Motorway+Bus stop,Motorway+Tram,Crowd+Taxi|It waited until you were running. Then it left.|a red city bus with a row of round heads in the windows
Dandelion|c_street|#ffd02e|#4f9a3a|pretty,pet|Asphalt+Park,Drizzle+Pothole,Drizzle+Park|Went straight through the asphalt. Did not apply.|one yellow dandelion growing up through a crack in grey asphalt
Small print|c_office|#d8d2c0|#6f7a85|write,scary|Contract+Contract,Contract+Insurance,Contract+Bank,Lie+Contract|See section 14, which refers to section 14.|a magnifying glass over a sheet of tiny grey dots, a flea running away with one
Delay|c_day|#8a93a0|#e0b03a|excuse,trouble|Power cut+Tram,Traffic jam+Bus,Bus+Bus,Power cut+Underground,Traffic jam+Tram,Bus+Strike,Tram+Strike,Bus+Roadworks,Commuter+Roadworks,Pothole+Bus,Tram+Monday|The seven o'clock is now the nine o'clock. The nine o'clock is a rumour.|a hanging station clock with a snail crawling over its face
Corner shop|c_house|#3f8a4a|#e8453a|eat,drink,sweet,clean|Money+Corner,Corner+Sale,Corner+Supermarket|Sells milk, string and batteries. Knows who buys what.|a tiny corner shop with a green striped awning and boxes of fruit outside
Awkward silence|c_talk|#b0b8bd|#6f8290|scary,sleep|Small talk+Small talk,Lift+Colleague,Lift+Boss,Small talk+Waiting room,Small talk+Lift,Crowd+Lift,Small talk+Tram,Small talk+Bus|Between the second floor and the ninth.|two people looking at their own shoes, a tiny tumbleweed between them
Promise|c_talk|#e0b03a|#f4efe2|excuse|Politician+Election,Pothole+Politician,Loudspeaker+Politician,Phone+Plumber,Burst pipe+Landlord,Lie+Politician|Sometime between eight and four.|a raised hand with two fingers crossed behind a little ribbon rosette
Contract|c_office|#f4efe0|#22262b|official,write|Form+Landlord,Form+Boss,Form+Pen on a chain,Form+Flat,Form+Loan,Form+Small print|Sign here, here, and where your hand is shaking.|a long white document with grey lines and an elegant fountain pen on it
Accident|c_day|#d9483a|#5a84b8|trouble,loud,scary,excuse|Phone+Car,Car+Bicycle,Car+Jogger,Car+Beer,Car+Pothole,Tram+Bicycle,Car+Corner,Pothole+Bicycle,Bicycle+Beer,Bicycle+Tourist|Nobody was hurt. Both of them had right of way.|two tin cars nose to nose, red and blue, bonnets crumpled, one loose wheel rolling away
Lost umbrella|c_home|#22262b|#a9703f|shelter,pretty|Drizzle+Bus,Drizzle+Taxi,Drizzle+Tram,Drizzle+Underground,Drizzle+Commuter,Drizzle+Bus stop|It is on the number nine, going round. It is happier now.|a folded black umbrella with a curved wooden handle on an empty red seat
Paperwork|c_office|#f4efe0|#a89a7a|write,official,sleep|Form+Form,Form+Printer,Form+Committee,Form+Contract|The bottom sheet has not seen daylight since 1974.|a tall leaning stack of white papers with a coffee mug on top
Roadworks|c_street|#f28a22|#f4f0e6|build,trouble,excuse,loud|Asphalt+Drill,Street+Drill,Asphalt+Pothole,Street+Pothole,Motorway+Pothole|Five men and one spade. They take turns looking at it.|an orange and white striped barrier in front of a small heap of earth with a spade
Saxophone|c_show|#d9a02e|#a86a1a|music,loud,shiny,pretty||Always sounds as if it has just been left.|a golden saxophone with a curved neck
Concert|c_show|#c4502f|#f4d35a|music,loud,pretty|Crowd+Saxophone,Crowd+Jazz,Loudspeaker+Jazz,Crowd+Loudspeaker,Loudspeaker+Busker,Park+Jazz,Crowd+Busker|The tallest man in the city has the seat in front of you.|a small stage with red curtains, two spotlights and raised hands in front
Parade|c_day|#e0b02e|#3f7fc0|loud,pretty,music|Street+Protest,Street+Dance,Protest+Jazz,Crowd+Permit,Traffic jam+Permit,Street+Concert|A traffic jam with permission.|a tall drum major in a blue uniform with a gold baton and streamers
Bank|c_house|#b9b2a0|#4f8f5a|money,official|Money+Money,Money+Skyscraper,Money+Pen on a chain|Looks after your money until you need it.|a small stone building with four columns and a round green coin above the door
CCTV|c_plug|#d6dade|#22262b|scary|Street+Camera,Camera+Bank,Camera+Car park,Street lamp+Camera,Camera+Burglar,Camera+Corner shop,Camera+Dark alley|It got a very good picture of his hood.|a white security camera on a wall bracket with one red dot
Car park|c_house|#8a9096|#f0c23a|scary,shelter|Parking space+Parking space,Parking space+Tower block,Car+Tower block,Car+Supermarket,Asphalt+Tower block,Car+Park|You are on level three. The car is on one of the others.|a concrete multi-storey car park with ramps and small colourful cars on each floor
Bankruptcy|c_money|#8a8f94|#c4302a|trouble,scary|Debt+Debt,Debt+Bank,Debt+Restaurant,Debt+Corner shop,Café+Debt|On paper he was rich. It was very good paper.|two empty trouser pockets pulled inside out, a moth flying from one
Apology|c_talk|#7fae9a|#d8453a|heal|Complaint+Helpline,Complaint+Restaurant,Scandal+Politician,Loudspeaker+Delay,Phone+Hangover|We are sorry that you feel that way.|a small bunch of tired petrol station flowers with the wrapping still on
Food truck|c_ride|#3fa08a|#f0c23a|eat,travel,warm|Car+Sausage,Car+Hot dog,Car+Kebab|A restaurant that can leave before you complain.|a turquoise van with an open hatch, a striped awning and a giant sausage on the roof
Wrong number|c_talk|#2f7f8a|#f1e3c4|pet,excuse|Phone+Apology,Phone+Awkward silence,Phone+Pensioner,Phone+Beer|She was very nice about it. They talked for an hour.|an old teal telephone receiver lying off the hook with a long tangled cord and a puzzled face on the earpiece
Pen on a chain|c_office|#2f4f9a|#c9cfd6|write,official||They will lend you a million. The pen stays here.|a cheap blue ballpoint pen fastened to a desk with a heavy iron chain
Strike|c_day|#c43a2f|#e6d3a8|excuse,loud|Protest+Boss,Protest+Office,Protest+Colleague,Money+Protest,Crowd+Boss|You only notice who does the work when they sit down.|a burning oil barrel with three pairs of hands warming over it
Traffic warden|c_folk|#4f7a5a|#f0c23a|scary,official,trouble|Parking space+Police officer,Parking meter+Police officer,Street+Fine,Parking space+Fine,Car+Fine|Was behind that tree the whole time.|a thin man in a green uniform with a cap, writing on a small yellow pad
Photo|c_show|#e8e2d0|#5f8fb8|pretty|Camera+Tourist,Neighbour+Camera,Camera+Couple,Square+Camera,Camera+Celebrity,Camera+Forgotten statue,Camera+Fountain,Camera+Pensioner|Twelve were taken. Your mother framed the one where you blinked.|a white-framed snapshot of three people, one with eyes closed
Opinion|c_talk|#d8742b|#3f4a5a|loud,trouble|Gossip+Taxi driver,Politician+Taxi driver,Roadworks+Pensioner,Headline+Neighbour,Modern art+Pensioner,Taxi driver+Modern art,Headline+Pensioner,Small talk+Beer|Free, and there is more where that came from.|an orange megaphone made out of a rolled up newspaper
Rush hour|c_day|#e08a2e|#3f4a5a|loud,travel,scary|Commuter+Commuter,Crowd+Commuter,Crowd+Underground,Commuter+Underground,Commuter+Monday,Tram+Commuter,Commuter+Bus|Lasts three. Nobody rushes.|a round station clock with a squash of hats and briefcases under it
Nightclub|c_house|#3a2a6a|#3fd0c0|loud,scary,music|Bar+Dance,Crowd+Bar,Loudspeaker+Bar,Queue+Bar,Neon sign+Dance,Queue+Neon sign,Crowd+Neon sign,Crowd+Dance,Concert+Bar|Not in those shoes.|a dark purple doorway with a velvet rope and turquoise light beams inside
Suit|c_home|#3f4a5f|#c43a2f|warm,shiny|Laundry+Office,Laundry+Boss,Laundry+Banker|For weddings, funerals and the bank.|a dark blue suit jacket with a red tie on a wooden hanger
Celebrity|c_folk|#e0b03a|#22262b|pretty,shiny,loud|Crowd+Camera,Headline+Film,Camera+Nightclub,Headline+Photo|Wears a hat so nobody will know who he is. It is a very large hat.|a man in a gold jacket, huge dark glasses and an enormous hat
Politician|c_folk|#3f5fa0|#e8e2d0|loud,trouble,official|Scandal+Office,Scandal+Suit,Promise+Suit,Promise+Promise,Lie+Promise,Suit+Town hall|Shakes your hand while looking for the next one.|a man in a blue suit with a rosette, waving, with a very wide smile
Park|c_street|#4f9f4f|#8a5a34|pretty,heal,sleep|Dandelion+Dandelion,Square+Potted plant,Square+Bench,Dandelion+Bench,Dandelion+Fountain,Street+Roof garden,Square+Dandelion|The city has been told to breathe here.|a round green lawn with one tree and a curved path
Town hall|c_house|#c4a87a|#4f8a7a|official|Square+Paperwork,Queue+Form,Square+Committee,Politician+Office|Open Wednesdays, ten to ten past ten.|a yellow stone building with a green clock tower and a flag
Out of order|c_office|#f4d35a|#c4302a|excuse,trouble|Lift+Monday,Monday+Escalator,Vending machine+Monday,Power cut+Vending machine,Power cut+Ticket machine,Coffee machine+Monday,Printer+Paper jam,Ticket machine+Monday|A man has been sent for. This was in June.|a yellow blank card hanging crookedly from a string, crossed by red tape
Jazz|c_show|#3a4a8a|#d9a02e|music|Saxophone+Bar,Café+Saxophone,Saxophone+Saxophone,Street lamp+Saxophone,Saxophone+Nightclub,Saxophone+Busker|If you make the same mistake twice, it is the tune.|a blue double bass wearing a black hat and dark round glasses
Taxi|c_ride|#f5c021|#22262b|travel,shelter|Money+Car,Car+Tourist,Car+Taxi driver,Small talk+Car,Car+Nightclub|Free until you raise your hand.|a yellow taxi with a checkered stripe and a lit lamp on the roof
Sale|c_money|#d8302b|#ffffff|trouble,money,loud|Queue+Corner shop,Queue+Supermarket,Crowd+Supermarket,Advert+Supermarket,Advert+Corner shop,Corner shop+Bankruptcy|You saved a hundred on something you did not want.|a red price tag with a string and a pair of scissors cutting it in half
Bicycle|c_ride|#2f9a7a|#22262b|travel,heal|Traffic jam+Commuter,Car+Student,Commuter+Strike|Red lights are more of a suggestion.|a green bicycle with a front basket seen from the side
Rubbish|c_street|#3a3f45|#8fae3a|trouble|Crowd+Takeaway,Street+Takeaway,Square+Takeaway,Park+Takeaway,Street+Sofa,Street+Moving box,Crowd+Park|It was somebody's favourite, for eleven minutes.|a full black rubbish bag, tied, with a banana skin on top
Flat|c_house|#c9834f|#7fb0d8|shelter,warm|Neighbour+Door,Tower block+Door,Moving box+Door,Loan+Couple|Bright, says the advert. There is a bulb.|a cutaway cube room with one window, one lamp and one chair
Barista|c_folk|#6a4630|#8fae9a|drink,warm|Coffee+Student,Coffee+Artist,Café+Student,Coffee machine+Student,Coffee+Café|Has drawn a leaf in it. You will never be as calm as he is.|a bearded man in a brown apron pouring milk into a cup from a great height
Burglar|c_folk|#22262b|#e8e2d0|scary,trouble||Wipes his feet. He was brought up properly.|a man in a striped jumper and black eye mask with a sack over his shoulder
Tip|c_money|#e0b040|#f2efe4|money,shiny|Money+Restaurant,Money+Barista,Money+Taxi driver,Money+Hairdresser,Money+Tour guide,Money+Busker,Money+Hotel|The card reader suggests twenty percent. The queue is watching.|a small white saucer with three gold coins and a curled receipt on it
Couple|c_folk|#b0454a|#4a6a9a|pet,pretty|Small talk+Wrong number,Blind date+Bench,Blind date+Cinema,Small talk+Blind date,Blind date+Dance|They walk side by side on a narrow pavement. You walk in the road.|two people sharing one very long striped scarf
Blind date|c_day|#c43a45|#f1e0c0|scary|Wrong number+Restaurant,Small talk+Restaurant,Awkward silence+Restaurant,Café+Wrong number,Café+Awkward silence,Small talk+Café|He looks like his photo. The photo is from 1996.|a tiny restaurant table with one red rose, one candle and two very straight chairs
Insurance|c_money|#3f6fb0|#f1f4f5|official,money|Money+Burst pipe,Form+Burst pipe,Money+Burglary,Form+Burglary,Money+Accident,Form+Accident,Accident+Invoice|Covers everything up to the point where it happens.|a blue umbrella full of holes held over a small house
Tower block|c_house|#a89f92|#6f8fa8|shelter,scary|Flat+Flat,Crowd+Flat,Flat+Lift,Neighbour+Flat,Crowd+Neighbour|Ninety families, and one of them has a drill.|a plain grey apartment block with rows of small lit windows
Police officer|c_folk|#2f4f8a|#d9a52e|scary,official,loud|Phone+Burglary,Phone+Bank robbery,Phone+Burglar alarm,Argument+Nightclub,Street+Burglar alarm,Complaint+Nightclub|Is there a problem here? There is now.|a policeman in a dark blue uniform with a gold badge and a raised white glove
Laundry|c_home|#7fb0d8|#f4efe2|clean|Coffee+Suit,Hot dog+Suit,Suit+Kebab,Suit+Chewing gum,Flat+Student,Suit+Pigeon,Flat+Weekend|There is a chair for the half clean ones. Everybody has the chair.|a wicker basket overflowing with blue and white clothes, one sleeve hanging out
Stamp|c_office|#8a4a2a|#c43a2f|official,write|Form+Office,Form+Town hall,Paperwork+Office,Paperwork+Town hall|The most powerful piece of rubber in the city.|a wooden rubber stamp with a round knob beside a red ink pad
Taxi driver|c_folk|#c9a02e|#5a4636|travel,loud|Opinion+Taxi,Small talk+Taxi,Gossip+Taxi,Argument+Taxi,Money+Taxi|Would have fixed the whole country by now, if it were not for the fares.|a man with a moustache and flat cap leaning out of a yellow car window
Bar|c_house|#5a2f3a|#e0a02e|drink,booze,music|Café+Neon sign,Crowd+Beer,Café+Beer|Everybody here is on the way home.|a dark wooden bar counter with two stools and a shelf of glowing bottles
Drill|c_plug|#f0a020|#3a3f45|loud,build,trouble,scary|Neighbour+Weekend,Electricity+Allen key,Weekend+Flat-pack shelf,Neighbour+Flat-pack shelf|He has been putting up one shelf since 2009.|an orange electric drill with a grey bit and a dust cloud
Coffee machine|c_plug|#a83a2f|#c9cfd6|drink,warm,loud|Coffee+Office,Electricity+Coffee,Coffee+Vending machine,Coffee+Canteen|It wants to be descaled. It has wanted that since spring.|a shiny red coffee machine with a handle, a dial and a cup under the spout
Busker|c_folk|#a8623a|#4f8f8a|music,loud|Street+Saxophone,Square+Saxophone,Saxophone+Underground,Corner+Saxophone,Street+Jazz,Jazz+Underground|Knows four songs. You walk past in one of them.|a man in a patched coat playing with an open instrument case full of coins at his feet
Pigeon|c_street|#8b93a3|#5fa88a|pet,trouble|Square+Crumbs,Street+Crumbs,Park+Crumbs,Crumbs+Bench,Sandwich+Bench,Crumbs+Balcony,Square+Croissant,Bench+Croissant,Square+Sandwich,Park+Sandwich,Square+Hot dog|Could fly anywhere. Walks here.|a plump grey pigeon with a green shimmering neck, one foot raised
Supermarket|c_house|#e0542b|#f1f4f5|eat,drink,sweet,clean|Corner shop+Corner shop,Corner shop+Car park,Crowd+Corner shop|You came for milk. You have a tent.|a wide low shop building with sliding doors and a full wire trolley in front
Student|c_folk|#6a8a5a|#c4702a|sleep,pet|Loan+Takeaway,Debt+Takeaway,Hangover+Deadline,Coffee+Loan|Is writing about hunger. From memory.|a boy with messy hair and a big scarf, carrying books and a pot of noodles
Election|c_day|#3f6fb0|#c43a2f|trouble,official|Politician+Politician,Form+Politician,Promise+Politician,Crowd+Promise,Politician+Door,Advert+Politician|Everybody won, if you ask them.|a wooden ballot box with a folded white paper halfway into the slot
Film|c_show|#2b2f33|#d6dade|sleep,pretty|Camera+Television,Camera+Cinema,Camera+Getaway car,Idea+Camera|He runs through the whole city to say one sentence.|a silver film reel with a strip of black film curling out
Lift|c_ride|#b8bfc6|#d9a52e|travel,scary|Neighbour+Awkward silence,Crowd+Awkward silence,Electricity+Tower block,Electricity+Skyscraper|All eyes on the numbers, as if there will be a test.|open steel lift doors with a brass frame and a yellow lit cabin inside
Vending machine|c_plug|#c4392f|#7fd0e0|eat,drink,sweet,light|Electricity+Corner shop,Cash machine+Sandwich,Coffee machine+Sandwich,Money+Coffee machine|You can see it. You have paid for it. It is leaning on the glass.|a red vending machine with a glass front and rows of colourful snacks
Hangover|c_day|#8fa07a|#cfd6c0|sleep,excuse|Beer+Beer,Monday+Beer,Cocktail+Beer,Cocktail+Cocktail,Monday+Cocktail,Nightclub+Beer,Bar+Beer,Beer+Weekend|The curtains are very loud today.|a greenish round head with an ice bag on top and a glass of fizzing water
Artist|c_folk|#4a6a9a|#f28a22|pretty|Neighbour+Modern art,Idea+Student,Graffiti+Gallery,Café+Idea|Is working on something. Do not ask what. He will answer.|a thin man in a paint-stained blue smock and beret holding a brush at arm's length
Permit|c_office|#e8dcb8|#c4302a|official,build|Form+Stamp,Paperwork+Stamp,Town hall+Stamp,Protest+Stamp|You may. On Tuesdays. Quietly.|a rolled certificate with a big red wax seal and a ribbon
Monday|c_day|#6b7685|#c43a2f|trouble,scary,sleep||It knows where you live.|a grey wall calendar with one red square and a drooping corner
Tourist|c_folk|#4fa3c0|#f0c23a|travel,money|Crowd+Suitcase,Street+Suitcase,Crowd+Hotel,Crowd+Fountain,Crowd+Forgotten statue,Crowd+Passport,Camera+Bus|Stops without warning, preferably at the top of the escalator.|a man in shorts, socks and sandals with a big folded map and a sun hat
Stuck chocolate|c_food|#6b3f24|#d9a52e|eat,sweet|Money+Vending machine|It has slid two centimetres since Friday. There is hope.|a chocolate bar in gold paper hanging by one corner from a metal spiral
Compromise|c_talk|#a8a294|#d6cfbe|official|Argument+Meeting,Argument+Committee,Strike+Boss,Idea+Committee,Argument+Apology|Nobody got what they wanted, so it must be fair.|a pie cut exactly in half by a ruler, both halves looking sad
Kebab|c_food|#a9582f|#e8d3a0|eat,warm|Sausage+Nightclub,Food truck+Nightclub,Sausage+Beer|A decision that is only made after two in the morning.|a vertical spit of brown meat with a flatbread wrap leaning on it
Banker|c_folk|#2f3a4f|#5a9a5a|money,scary|Bank+Suit,Money+Suit,Suit+Prison,Bank+Boss,Suit+Burglar|Lends out umbrellas and asks for them back when it rains.|a slim man in a pinstriped suit with a green tie and a tiny safe under his arm
Moving box|c_home|#c79a62|#8a6236|build,travel|Flat+Rent,Argument+Flat,Argument+Couple|On the lid it says kitchen. In it are books and one fork.|an open brown cardboard box with a lamp and a teddy bear sticking up
Bank robbery|c_day|#3f7a4a|#22262b|money,trouble,scary|Bank+Burglar,Cash machine+Burglar,Burglar+Banker,Bank+Burglary|Everybody down. One woman asked if she could keep her place in the queue.|a cloth sack bursting with green banknotes beside a black eye mask
Passport|c_office|#7a2430|#d9a52e|travel,official|Form+Photo,Photo+Stamp,Form+Tourist,Stamp+Suitcase|You are allowed to look like that for ten years.|a small dark red booklet with a round gold emblem on the cover
Office|c_house|#8fa3b5|#e8dcc4|sleep|Commuter+Lift,Commuter+Skyscraper,Crowd+Skyscraper,Paperwork+Skyscraper,Commuter+Paperwork|People go there every day to answer people who go there every day.|a row of small grey desks with partition walls and one lit lamp
Deadline|c_day|#c4302a|#22262b|scary|Monday+Boss,Contract+Monday,Promise+Monday|It was set by somebody who is on holiday.|a red alarm clock with a lit fuse coming out of the top
Lift music|c_show|#c9d2b8|#a8b0b8|music,sleep|Saxophone+Lift,Jazz+Lift,Lift+Radio,Jazz+Supermarket,Jazz+Waiting room,Helpline+Jazz|Nobody wrote it. It has always been on.|a small beige wall speaker with a yawning music note floating out
Barbecue|c_home|#2b2f33|#e8542b|warm,eat,hot,trouble|Sausage+Balcony,Sausage+Park,Sausage+Weekend,Sausage+Roof garden|The whole stairwell knows what you are having.|a round black kettle barbecue with glowing coals and three sausages
Dance|c_show|#c43a4a|#f4d35a|loud,pretty,heal|Jazz+Couple,Couple+Radio,Couple+Old record,Concert+Couple,Crowd+Nightclub,Nightclub+Couple,Loudspeaker+Old record|He knows one move. It is mostly elbows.|a couple mid-swing, her red skirt flying and his foot on hers
Ambulance|c_ride|#f6f6f2|#e0392f|heal,loud,travel|Car+Hospital,Car+Doctor,Phone+Hospital,Phone+Doctor,Phone+Accident|The only car people are glad to let past.|a white ambulance with a red stripe and a blue lamp on the roof
Post office|c_house|#d8382b|#f0c23a|official,write|Queue+Stamp,Street+Stamp,Corner shop+Stamp,Stamp+Moving box,Stamp+Office|You were at home all day. The note says you were out.|a red letter box with a yellow horn emblem in front of a small counter window
Rat|c_street|#7a6f69|#e0b0a0|scary,pet,trouble|Rubbish+Rubbish,Rubbish+Underground,Dark alley+Rubbish,Rubbish+Tunnel,Street+Rubbish,Dark alley+Crumbs|Never more than two metres away. Hello.|a grey-brown rat sitting up with a slice of cheese in its paws
Radio|c_plug|#b0573a|#f1e3c4|music,pet,loud|Electricity+Jazz,Car+Jazz,Jazz+Taxi|The only one in the kitchen who says good morning.|a small red table radio with a round cream dial and one antenna
Skyscraper|c_house|#5f8fb8|#c9dbe6|scary,shiny|Tower block+Tower block,Money+Tower block,Tower block+Office,Office+Office,Lift+Office|From the top you can see somebody building a taller one.|a tall slim blue glass tower with a spire and a small cloud at the top
Television|c_plug|#5a4636|#7fc4e0|light,loud,sleep|Electricity+Film,Electricity+Cinema,Cinema+Sofa,Flat+Cinema,Film+Sofa,Camera+Radio|Two hundred channels. You are watching the one with the fireplace.|a small old wooden television with a rounded blue screen and two antennas
Takeaway|c_food|#f1ead6|#c43a2f|eat,warm|Phone+Flat,Phone+Sofa,Flat+Restaurant,Phone+Restaurant,Bicycle+Restaurant|Ordered for two, so they would not think he was alone.|a white folded food carton with a wire handle and two chopsticks
Lost property|c_house|#7a6a8a|#d9a52e|shelter|Lost umbrella+Lost umbrella,Lost umbrella+Underground,Lost umbrella+Office,Underground+Suitcase,Bus+Suitcase|Forty umbrellas, a trombone and one set of teeth.|a wooden shelf crammed with umbrellas, a trombone, a hat and a set of false teeth
Forgotten statue|c_street|#6f9a86|#4a5f58|scary,pretty|Square+Pigeon,Politician+Pigeon,Park+Pigeon|He did something in 1911. It must have been important.|a green bronze statue of a man in a long coat pointing, a pigeon on his head
Colleague|c_folk|#5f8fa8|#e0b03a|pet|Neighbour+Office,Commuter+Office,Gossip+Office,Gossip+Coffee machine|You have spent more time with him than with your mother.|a smiling man in a yellow tie holding two mugs at a desk partition
Blues|c_show|#2f4f8f|#c9a35a|music,sleep,pretty|Saxophone+Monday,Saxophone+Hangover,Jazz+Monday,Jazz+Hangover,Drizzle+Jazz|He woke up this morning. That was the first problem.|a blue harmonica with a single tear and a bent hat on top
Modern art|c_show|#f0c23a|#d8302b|pretty,money|Idea+Rubbish,Rubbish+Artist,Idea+Artist,Artist+Gallery|The cleaner threw it out on Tuesday. She was very thorough.|a banana skin on a white pedestal with a small gold frame around it
Stairwell|c_house|#b8a890|#7a5f48|shelter,scary|Power cut+Lift,Out of order+Lift,Power cut+Tower block,Power cut+Escalator|Smells of fried onions from 1962.|a spiral of beige stairs with a brown handrail seen from above
Invoice|c_money|#f1ead6|#5a7a9a|official,write|Money+Plumber,Form+Plumber,Money+Doctor,Money+Consultant,Consultant+Meeting|Ten minutes of work, and for knowing where to knock.|a long curling white bill with a little hammer lying on it
Consultant|c_folk|#4a5a6a|#d9c27a|money,trouble|Opinion+Suit,Idea+Suit,Idea+Invoice,Money+Opinion|Borrows your watch and tells you what time it is. Keeps the watch.|a man in a light grey suit pointing at a board with one arrow, two watches on his wrist
Cocktail|c_food|#f28a3a|#3fae9a|drink,booze,pretty,sweet|Suit+Bar,Bar+Banker,Celebrity+Bar,Bar+Tourist,Money+Nightclub|Tastes of fruit and poor judgement.|a wide glass of orange drink with a tiny paper umbrella and a cherry
Burglary|c_day|#4a4f6a|#d9a52e|trouble,scary,excuse|Flat+Burglar,Burglar+Door,Burglar+Tower block,Money+Burglar,Burglar+Office,Burglar+Hotel,Corner shop+Burglar,Bicycle+Burglar|They took everything of value. It took them two minutes.|an open drawer turned upside down with one sock and a broken lock
Burst pipe|c_day|#4fa3d8|#b06a3a|trouble,excuse|Flat+Drill,Tower block+Drill,Flat+Fountain,Drizzle+Flat|He only wanted to hang a picture.|a copper pipe with a crack and water spraying out in three jets
Beer|c_food|#e0a02e|#ffffff|drink,booze,sleep|Money+Bar,Bar+Colleague,Commuter+Bar,Bar+Student|Just the one, he said into the phone.|a tall glass of golden beer with thick white foam
Sandwich|c_food|#e0b878|#6fae4a|eat|Commuter+Corner shop,Commuter+Supermarket,Commuter+Takeaway,Takeaway+Meeting|All the filling is at the end they show you.|a triangle sandwich with lettuce and cheese in a clear wedge packet
Cinema|c_house|#a82a2a|#f4d35a|sleep|Crowd+Television,Crowd+Film,Film+Popcorn,Neon sign+Film,Television+Popcorn|Two hundred strangers sitting in the dark, and one of them has crisps.|a red theatre front with a curved canopy of yellow light bulbs
Printer|c_plug|#c9cdd0|#3f4a5a|write,loud|Electricity+Office,Office+Paper jam,Electricity+Paperwork|It can tell when you are in a hurry.|a grey office printer with a sheet sticking out like a tongue and a red blinking lamp
Graffiti|c_show|#3fae5a|#e0542b|pretty,trouble,write|Street+Artist,Artist+Underground,Tram+Artist,Artist+Tunnel,Dark alley+Artist|Somebody writes on a shop window over there. From the inside.|a brick wall with a bold green and orange swirl and a dripping spray can
Meeting|c_office|#8a6a4a|#c9d2d9|sleep,official|Small talk+Office,Idea+Office,Crowd+Office,Awkward silence+Office,Colleague+Colleague,Coffee+Boss,Office+Boss,Monday+Office,Colleague+Boss|Nine people watched one man look for a cable.|an oval brown table seen from above with six chairs and one tired biscuit plate
Restaurant|c_house|#8a2f2a|#f4efe2|eat,warm,drink|Money+Takeaway,Café+Takeaway,Café+Suit,Money+Canteen|The menu has adjectives. That is what you are paying for.|a silver dome lifted over a tiny pea on a very large plate
Tour guide|c_folk|#d8382b|#f4efe2|travel,loud|Loudspeaker+Tourist,Bus+Tourist,Tourist+Forgotten statue,Lost umbrella+Tourist|On your left, something that burned down.|a woman holding a red umbrella high in the air, walking backwards
Paper jam|c_office|#d6dade|#c4302a|trouble,excuse|Deadline+Printer,Paperwork+Printer,Monday+Printer,Contract+Printer|Open flap C. There is no flap C.|a sheet of paper crumpled like an accordion sticking out of grey rollers
Crumbs|c_food|#d8a862|#a87a3a|eat|Sandwich+Sofa,Suit+Sandwich,Sofa+Croissant,Suit+Croissant,Sofa+Popcorn,Pigeon+Pensioner|What remains of lunch. Two pigeons have been informed.|a small scatter of golden crumbs with one ant carrying the largest
Potted plant|c_home|#4f9a4a|#b8653f|pretty,pet|Dandelion+Office,Dandelion+Flat,Dandelion+Balcony,Park+Office|Lives on cold coffee and neglect.|a slightly drooping green rubber plant in a brown pot
Burglar alarm|c_plug|#d8382b|#f4f0e6|loud,trouble,scary|Electricity+Burglar,Electricity+Burglary,Loudspeaker+Burglar,Loudspeaker+Burglary|The whole street woke up, sighed and turned over.|a red alarm bell box on a wall with a flashing blue lamp
Tunnel|c_street|#6a6f76|#1f2226|travel,scary,shelter|Motorway+Drill,Motorway+Underground,Drill+Underground,Roadworks+Underground|Hold your breath until the other end. You are fifty-two.|a stone tunnel mouth with a black hole and two small headlights inside
Getaway car|c_ride|#2b2f3a|#c43a2f|travel,trouble,shelter|Car+Burglar,Car+Bank robbery,Car+Burglary,Taxi+Burglar|The engine is running. So is everybody else.|a black car speeding, one door open, a banknote flying out
Sick day|c_day|#d8b04a|#f4efe2|sleep,excuse,heal|Excuse+Monday,Phone+Monday,Lie+Monday,Monday+Doctor,Monday+Sofa|The cough was good. The seagulls were a mistake.|a thermometer beside a telephone receiver and a crumpled handkerchief
Loophole|c_office|#c9b98f|#7fd0c0|official,excuse||Big enough for one man and his accountant.|a stiff legal document with a round hole in it and a tiny man climbing through
Rubbish truck|c_ride|#4f8f3f|#f28a22|clean,loud|Car+Rubbish,Bus+Rubbish,Rubbish+Monday|Five in the morning. Reversing. All the way.|a green rubbish truck with an open back and an orange lamp
Remote control|c_home|#2b2f33|#c43a2f|trouble,sleep|Television+Sofa,Argument+Television|Found. There was a truce for one evening.|a black remote control with colourful buttons and tape over the battery lid
Sofa|c_home|#b0573a|#7a3f2a|sleep,warm|Flat+Television,Flat+Couple,Couple+Television|You sat down to take your shoes off. That was at six.|a plump rust red three-seat sofa with a dent in one cushion
Hospital|c_house|#f1f4f5|#d8382b|heal,scary|Waiting room+Waiting room,Doctor+Doctor,Accident+Ambulance,Accident+Doctor,Accident+Waiting room|Follow the blue line. It goes to the car park.|a white building with a red cross on the front and many windows
Prison|c_house|#7a7f85|#3a3f45|shelter,scary,sleep|Burglar+Police officer,Police officer+Getaway car,Police officer+Bank robbery|Small, central, no pets. The rent is very reasonable.|a square grey building with one barred window and two hands holding the bars
Laundered money|c_money|#8fd0b0|#7fb0d8|clean,money|Money+Laundry,Money+Washing machine,Money+Laundrette,Bribe+Washing machine|Forty degrees, gentle spin. No questions.|three green banknotes hanging from a washing line with wooden pegs, dripping
Roof garden|c_house|#4f9a4f|#b9753f|pretty,sleep,heal|Park+Skyscraper,Skyscraper+Potted plant,Park+Tower block,Tower block+Potted plant,Dandelion+Skyscraper|The tomatoes have a better view than the management.|a flat roof top with green bushes, tomatoes and a water tank
Canteen|c_house|#a8b89a|#d9833a|eat,warm,drink|Sausage+Office,Hot dog+Office,Sausage+Colleague|Thursday's soup is a photo album of the week.|a plastic tray with a plate of brown stew, a grey potato and a glass of water
Another meeting|c_office|#9a7a5a|#7f8a95|sleep|Meeting+Meeting,Meeting+Boss,Idea+Meeting,Colleague+Meeting,Committee+Committee,Meeting+Committee,Monday+Meeting|To agree on what was said in the first one.|two identical small oval tables stacked on top of each other, chairs and all
Popcorn|c_food|#f6e6a8|#d8382b|eat,sweet|Money+Cinema,Queue+Cinema,Corner shop+Cinema,Vending machine+Cinema|Finished before the film started.|a red and white striped bucket overflowing with yellow popcorn
Gallery|c_house|#f4f4f0|#c43a2f|pretty|Crowd+Modern art,Tourist+Modern art,Banker+Modern art|A man has been admiring the fire extinguisher for some time.|a white empty wall with a gold frame around a fire extinguisher
Committee|c_office|#7a6a55|#c9b98f|official,sleep|Form+Meeting,Paperwork+Meeting,Stamp+Meeting,Neighbour+Meeting|Seven people who can all say no.|five round bald heads in a row behind a long table, all with their arms crossed
Bench|c_street|#3f7f4a|#a9703f|sleep|Park+Sofa,Square+Sofa,Bus stop+Sofa,Park+Pensioner,Park+Couple|Dedicated to somebody who hated this view.|a green wooden park bench with cast iron legs
Old magazine|c_home|#e08a5a|#7fae9a|write,sleep||The best summer dresses of 1987. Half the crossword is done.|a worn curled magazine with a faded lady in a sun hat on the cover
Waiting room|c_house|#a8c0b0|#d8b98a|sleep,scary|Queue+Sofa,Queue+Bench,Queue+Doctor,Queue+Old magazine,Queue+Hospital|Everybody looks up. It is never you.|a row of three pale green chairs with a small table and a fish tank
Door|c_home|#3f7a5a|#d9a52e|shelter,build|Flat+Stairwell,Street+Stairwell|There is somebody behind it, standing very still.|a green flat door with a brass letter slot and a peephole
Weekend|c_day|#ffc83a|#4fa3d0|sleep,heal|Deadline+Beer,Deadline+Sofa,Monday+Loophole|You had plans. The sofa had other plans.|a sun and a coffee cup side by side on a folded checked blanket
Chewing gum|c_food|#8fd0c0|#e8f4f0|eat,sweet||It was there when the bench was new.|a flat mint green lump of chewed gum with a tooth mark, stretching a string
Refund|c_money|#4fa06a|#f4efe2|money,official|Insurance+Loophole,Invoice+Loophole,Fine+Loophole,Complaint+Loophole,Electricity bill+Loophole|You read them their own rules, out loud. They went to fetch a grown-up.|a hand coming out of a counter window holding a banknote, reluctantly, with two fingers
Underground|c_ride|#5a6a7a|#e8b83a|travel,scary,warm,shelter|Crowd+Tunnel,Electricity+Tunnel,Tram+Tunnel,Bus+Tunnel,Commuter+Tunnel,Tram+Escalator,Street+Escalator|A hundred people agreeing not to look up.|the round front of a grey train with two yellow lights coming out of a dark hole
Boss|c_folk|#3a3f4a|#c43a2f|scary,loud|Suit+Office,Suit+Skyscraper,Suit+Swivel chair,Suit+Colleague|His door is always open. It is to hear better.|a large man in a grey suit leaning back with his shoes on a desk
Goldfish|c_home|#f28a22|#bfe4f2|pet,pretty||The third one with that name. The children have not noticed.|one orange goldfish in a round glass bowl, looking surprised
Croissant|c_food|#d9983f|#a8662a|eat,sweet|Café+Crumbs,Coffee+Weekend,Coffee+Crumbs|Air with a crust. Most of it is on your jumper.|one golden brown croissant with flakes around it
Suitcase|c_home|#8a5230|#d9a52e|travel|Tourist+Moving box,Moving box+Hotel,Laundry+Tourist|Four pairs of shoes for two days. You never know.|a brown leather suitcase with brass corners and a sleeve sticking out
Balcony|c_house|#c9583a|#8a93a0|pretty|Flat+Bench,Tower block+Bench,Flat+Barbecue|One chair, one bicycle and a view of forty others.|a small iron balcony with a folding chair and a flower box
Fountain|c_street|#7fc4e0|#b9b2a5|pretty,drink,clean,shiny|Square+Burst pipe,Street+Burst pipe,Park+Burst pipe|A burst pipe that got planning permission.|a round grey stone fountain with one blue jet of water
Plumber|c_folk|#3f7fb0|#c9833a|clean,build|Phone+Burst pipe,Neighbour+Burst pipe,Invoice+Burst pipe|Looks at the pipe and asks who did this. It was the last plumber.|a man in blue overalls with a big red wrench, sucking air through his teeth
Laundrette|c_house|#7fc0d8|#f1f4f5|clean,warm|Washing machine+Washing machine,Street+Washing machine,Queue+Laundry,Street+Laundry|Open all night. Every morning the soap is gone.|a row of three round washing machine doors in a pale blue wall with a bench
Numbered account|c_money|#c9cfd6|#3f8f5a|money,scary|Bank+Loophole,Loophole+Laundered money,Bribe+Loophole,Money+Loophole|In the mountains. The money has gone there for its health.|a steel safe door with a dial, standing on a small snowy mountain top
Hotel|c_house|#a8743f|#d9a52e|sleep,shelter,travel|Flat+Tourist,Tower block+Tourist,Tourist+Skyscraper,Flat+Suitcase,Tower block+Suitcase,Tourist+Door|The towels are asked not to leave.|a brass reception bell in front of a board with rows of hanging keys
Pensioner|c_folk|#a8a08a|#7a4a5a|pet|Pigeon+Bench,Complaint+Bench,Opinion+Bench,Pigeon+Crumbs|Has been to four funerals and a bakery today.|an old lady in a mauve hat with a wheeled shopping bag and a paper bag of crumbs
Landlord|c_folk|#7a5a3a|#d9a52e|scary,trouble|Neighbour+Rent,Door+Rent,Tower block+Rent,Flat+Banker|Cannot find the key to the shop with the black windows. Is not looking hard.|a stout man in a brown waistcoat with a huge ring of keys and an open palm
Doctor|c_folk|#f1f4f5|#4fa3a0|heal,scary|Student+Hospital,Student+Ambulance,Sick day+Waiting room|Says hm. That was not a good hm.|a woman in a white coat with a stethoscope and a round mirror on her forehead
Flat-pack shelf|c_home|#dcc08a|#a9834f|build|Moving box+Allen key,Drill+Moving box,Flat+Allen key,Supermarket+Allen key|Leans a little to the left. There were two screws left over.|a crooked pale wooden bookshelf with one plank upside down
Wish|c_talk|#f4d35a|#7fc4e0|pretty|Money+Fountain|Paid for in small change. Never delivered.|a single coin sinking through blue water with a trail of bubbles and sparkles
Allen key|c_home|#aab2b9|#6f7a85|build,shiny||You own eleven. You have never bought one.|a small bent steel six-sided key shaped like a corner
Free lunch|c_food|#e0b878|#4fa06a|eat|Restaurant+Loophole,Sandwich+Loophole,Takeaway+Loophole,Hot dog+Loophole|There is no such thing. It has mustard on it.|a golden tray with a sandwich, an apple and a slip of paper torn in half
Swivel chair|c_office|#2f3a45|#4f8fb0|sleep|Office+Sofa,Sofa+Boss,Roundabout+Sofa|Everybody goes round once before they start work. Nobody admits it.|a blue office chair on five wheels with a curved spin line
Overtime|c_day|#3a4a6a|#ffd45a|sleep,excuse|Office+Deadline,Office+Weekend,Deadline+Boss,Weekend+Boss,Paperwork+Weekend|The cleaners know her by name. They have started watering her plant.|one lit window in a dark blue tower with a small slumped figure inside
Hairdresser|c_folk|#c96a4a|#7fc0c0|pretty,clean|Small talk+Swivel chair,Gossip+Swivel chair,Old magazine+Swivel chair,Gossip+Old magazine|Holds up a mirror to the back of your head. You say it is lovely.|a woman with a tall hairdo holding scissors and a comb
Escalator|c_ride|#7a838c|#e0a62e|travel|Electricity+Stairwell,Stairwell+Underground,Lift+Stairwell|Stairs for people who are standing on the left.|a short grey escalator with black handrails and yellow step edges
Miracle|c_day|#ffe27a|#7fb8e0|shiny,heal,pretty|Insurance+Refund,Refund+Landlord,Bank+Refund,Town hall+Refund,Helpline+Refund|The insurance company rang to ask if they had paid enough.|a white envelope with golden wings and a halo
Gym|c_house|#3f4a5a|#e0542b|heal|Commuter+Stairwell,Money+Jogger,Drizzle+Jogger,Stairwell+Jogger|He took the car there.|a heavy black dumbbell leaning on a red locker with a towel
Rent|c_money|#8a5a3a|#5a9a5a|scary,official|Money+Flat,Money+Landlord,Flat+Landlord,Monday+Landlord,Door+Landlord|Half of what you have, for a third of what you need.|a tiny house with an open mouth for a door, swallowing a banknote
Clue|c_street|#1f1f24|#f4efe2|scary|Police officer+Burglary,Burglary+Detective,Bank robbery+Detective,Rubbish+Detective,Chewing gum+Detective,Camera+Detective|A black footprint on the pavement. Only the one.|one black footprint on a grey paving stone, with a brass magnifying glass lying beside it
Washing machine|c_plug|#f1f4f5|#5fa8d0|clean,loud|Electricity+Laundry,Electricity+Laundrette,Flat+Laundry,Flat+Laundrette|It walks when nobody is home. It has almost reached the door.|a white washing machine with a round window full of blue foam
Old record|c_show|#22262b|#c4502f|music,pretty|Jazz+Pensioner,Jazz+Old magazine,Blues+Pensioner|Scratched in the best place. You hum the scratch, too.|a black record with an orange centre half out of a worn square sleeve
Jogger|c_folk|#e0542b|#3f9ad0|heal|Commuter+Gym,Street+Gym,Park+Gym,Neighbour+Gym|Runs on the spot at red lights, so everybody can see it.|a red-faced man in a sweatband and orange shorts running on the spot
Lap dog|c_home|#e6d2b0|#c43a2f|pet,loud|Rat+Pensioner,Rat+Hairdresser|Has a better raincoat than you.|a tiny fluffy cream dog with a red bow, held on a tasselled cushion
Lottery ticket|c_money|#5fae9a|#f4d35a|money|Corner shop+Wish,Money+Wish,Debt+Wish|Until Saturday you own a boat.|a colourful scratch ticket with six silver circles, one scratched off, and a coin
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
The 8.14|lost|#f2c230|#5a6570|travel||On time. They have kept a window seat for him since 1994.|a small yellow old tram with its front lamp lit and cobwebs hanging from its roof
The masterpiece|lost|#c98a4a|#3f8fe0|pretty,money||There is a coffee filter in it. It is meant to be there.|a wobbly tower of a dented tin can, a bent fork and an old light bulb tied with blue string, on a white pedestal
The opening day|lost|#d9a02e|#c9252d|pretty,loud||A Tuesday in 1888. Somebody had practised saying good morning.|a round brass shop bell with a big red ribbon bow on top and one black fingerprint on its side
The first handshake|lost|#f7f9fb|#22242a|warm||It lasted two seconds. One of them remembers it.|a small white lady's glove lying flat, with four black finger marks across the back of it
A goodnight|lost|#f2b84b|#4a4f5a|sleep,warm||It has been ready every evening since 1888.|a lit candle in a small brass holder standing on a grey stone doorstep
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
  { id: 'bosse', name: 'Bosse', job: 'caretaker, does not come down for less', love: 'build', hate: 'pretty', from: 12, look: 'a heavy bald man of sixty with a big ginger moustache, blue overalls, a huge ring of keys on his chest and a toothpick in the corner of his mouth' },
  { id: 'nadia', name: 'Nadia', job: 'saxophone, fourth floor', love: 'music', hate: 'official', from: 17, look: 'a woman of thirty with brown skin and a big cloud of black curls, large gold hoop earrings, a purple velvet jacket, eyes half closed' },
  { id: 'ragnhild', name: 'Ragnhild', job: 'judge, retired, collects excuses', love: 'excuse', hate: 'shiny', from: 23, look: 'a tall elegant woman of seventy five with a silver page cut, a black coat with a stiff white collar, a string of pearls, one eyebrow raised as if you had just said something' },
  { id: 'thorvald', name: 'Thorvald', job: 'waiting for the tram since 1994', love: 'light', hate: 'shelter', from: 30, look: 'a thin man of seventy with a long face and a long grey beard, a faded yellow raincoat with the hood down, moss on one shoulder and a tiny snail on the other, patient eyes' },
  { id: 'vilde', name: 'Vilde', job: 'artist, misunderstood', love: 'scary', hate: 'eat', from: 38, look: 'a pale young woman with a blunt black fringe and one long blue strand, a paint-stained white shirt, dark red lipstick, looking slightly past you' },
  { id: 'soot', name: 'Soot', job: 'the black shop', love: 'clean', hate: 'pretty', from: 1e9, look: 'a small creature made of nothing but soot, clearly not a human being: one round fuzzy pitch black ball, no skin, no hair, no ears, no nose, two very big round white eyes with small black pupils, a small dark grey apron, a few loose flakes of soot around it' },
  { id: 'inspector', name: 'The inspector', job: 'from the council', love: 'official', hate: 'trouble', from: 1e9, look: 'an extremely thin grey man in a grey hat and a grey coat with a clipboard held to his chest, a face as smooth as a stone, tiny eyes very close together' }
] },
{
  STORIES: {
    berit: { steps: [
      ['There is a car outside the bakery with two wheels on the pavement. I need something to put under the wiper.', ['Fine', 'Complaint', 'Form', 'Invoice']],
      ['He has parked there every day this week. Today he asked what I am called. What do I put under the wiper now?', ['Dandelion', 'Photo', 'Phone', 'Apology', 'Potted plant']],
      ['He is taking me out on Saturday, in the car. Where in this city can he stop so that I have nothing to say?', ['Parking space', 'Car park', 'Free parking']]
    ], end: 'They were married in a bus lane. She wrote the fine herself. He has had it framed.' },
    osman: { steps: [
      ['Somebody has fallen asleep in the back of my taxi. I do not like to shout. What wakes a person gently?', ['Coffee', 'Espresso', 'Cold coffee', 'Radio', 'Small talk']],
      ['He cannot remember where he lives. High up, he says. Onions on the stairs and somebody drilling. Where is it?', ['Tower block', 'Stairwell', 'Flat', 'Skyscraper']],
      ['It was my own building. He lives right above me. Ten years, and we had never met. We need something to sit on.', ['Sofa', 'Bench', 'Swivel chair']]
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
      ['It is not the same. I must ask her to start again. I have never said sorry before. Do you sell it ready-made?', ['Apology', 'Compromise', 'Potted plant']]
    ], end: 'She sits on the top step every evening at seven. She says she is waiting for the lift.' },
    knut: { steps: [
      ['There has been a pigeon on my hat since Easter. I think he takes me for a statue. Can you get him a real one?', ['Forgotten statue', 'Fountain']],
      ['He came back with a wife. She does not call a hat a home. Do you have something for two, with a view?', ['Flat', 'Balcony', 'Roof garden', 'Tower block', 'Skyscraper']],
      ['They chose the hat. There is an egg now. I have a funeral on Friday and need a paper that says it may stay on.', ['Permit', 'Loophole', 'Stamp', 'Town hall']]
    ], end: 'It hatched during the last hymn. The priest says it was the nicest funeral he has had.' },
    tariq: { steps: [
      ['A man hugged me at half past four and asked me to his wedding. He did not say where. Who knows such things?', ['Neighbour', 'Gossip', 'Hairdresser', 'Taxi driver', 'Journalist']],
      ["Saturday, two o'clock, at the town hall. I own three aprons. What do people wear?", ['Suit', 'Laundry']],
      ['He looked at me for a long time and asked if I was with the band. I need something that he will know me by.', ['Kebab', 'Takeaway', 'Food truck']]
    ], end: 'The bridegroom took one bite, looked up and said his name. Tariq is in all the pictures.' },
    milo: { steps: [
      ['I sell places in queues. It has gone so well that I am sold out. I need more queue.', ['Queue', 'Sale', 'Post office', 'Ticket machine', 'Crowd']],
      ['I have two employees. One of them is eight. They want more money. What do grown-ups give people instead?', ['Promise', 'Meeting', 'Another meeting', 'Coffee machine', 'Free lunch']],
      ['I have eight hundred in a sock, and Mum does the washing. The bank tells Gran. Where do rich people hide theirs?', ['Numbered account']]
    ], end: 'He wrote the number on his hand, so as not to forget it. On Sunday he had to have a bath.' },
    ingrid: { steps: [
      ['That shop over there has been shut since 1888. At night there is a light on. I want to know who pays for it.', ['Electricity bill', 'Landlord', 'Invoice']],
      ['It is paid every month, in coins. The coins are black. I need something that can stare at a door all night.', ['CCTV', 'Camera']],
      ['I have it on film. The door opens and a cake of soap goes in. Where can I print that so that nobody reads it?', ['Small print', 'Paperwork', 'Old magazine', 'Contract']]
    ], end: 'It was printed, at the bottom, in very small letters. The next morning there was a coin on her mat. It was black.' },
    bosse: { steps: [
      ['The lift has stopped. I could mend it. Or you could sell me something to hang on the door.', ['Out of order', 'Excuse', 'Apology']],
      ['That was in June. There were two people in it. They have not been introduced. What do they talk about?', ['Small talk', 'Drizzle', 'Gossip', 'Headline', 'Old magazine']],
      ['They do not want to come out any more. They have put up curtains. Now they ask what it costs a month.', ['Rent', 'Contract', 'Invoice', 'Landlord']]
    ], end: 'One room, with a view of every floor. Bosse has promised never to mend it, and he is a man of his word.' },
    nadia: { steps: [
      ['My drummer has got a proper job. I need something that thumps all evening without being asked.', ['Neighbour', 'Drill', 'Washing machine', 'Roadworks', 'Loudspeaker']],
      ['That was the best beat I have ever had. Now we need a place to play. One that opens when the others close.', ['Bar', 'Nightclub']],
      ['A man in a suit has bought my tune. He says everybody will hear it and nobody will listen. Where has it gone?', ['Lift music', 'Lift', 'Helpline', 'Advert', 'Supermarket']]
    ], end: 'Her tune plays in four hundred lifts. She takes the stairs.' },
    ragnhild: { steps: [
      ['I have collected four thousand excuses, sorted by year. I am still missing a really good one about traffic.', ['Traffic jam', 'Roadworks', 'Delay', 'Rush hour', 'Strike']],
      ['In 1979 a man said that his dog had been driving. I gave him six months. I have begun to wonder. I need a dog.', ['Lap dog']],
      ['It reversed into a space in one go, between two vans. I have to find that man. Who finds people?', ['Detective', 'Police officer', 'Journalist']]
    ], end: 'They found him. He has been cleared of everything. The dog got six months.' },
    thorvald: { steps: [
      ['The sign has said two minutes since 1994. I do not want to make a fuss, but is there a number one can ring?', ['Helpline', 'Phone', 'Wrong number']],
      ['It came yesterday. I was so surprised that I let it go. Nobody believes me. I need proof for the next time.', ['Camera', 'Photo', 'CCTV', 'Journalist']],
      ['I have a picture of it. On the front it says where it goes. It goes here. I have arrived, then. I need a room.', ['Hotel', 'Flat', 'Waiting room']]
    ], end: 'He stayed for two nights and thought it was very nice. He is waiting for the tram home.' },
    vilde: { steps: [
      ['The cleaner has thrown out my exhibition. It was the one in the black bags. Where is it now?', ['Rubbish', 'Rubbish truck', 'Lost property', 'Modern art']],
      ['I could not see which bags were mine, so I hung them all up. Who can give a speech for an hour and say nothing?', ['Politician', 'Consultant', 'Tour guide', 'Taxi driver', 'Artist']],
      ['They all say the best thing in there is the floor. The cleaner did the floor. Where does one show a floor?', ['Gallery']]
    ], end: 'The cleaner is showing there until March. Vilde does the floors. She has been told that they are too personal.' }
  },

  QUIP: {
    berit: {
      'Parking meter': 'The only colleague I have who is never ill.', Pothole: 'It has been in the same place for seven years without paying.', Excuse: 'Say that again, slowly. I have to get the spelling right.',
      Ambulance: 'It was flashing. I gave it ten minutes.', Bicycle: 'There is no wiper on it. I have begun to bring string.', Apology: 'They go in a drawer. I read them at Christmas.', 'Traffic warden': 'My sister. She is the strict one.',
      'Getaway car': 'Two men with stockings on their heads in a loading bay. They got what everybody gets.', Promise: 'That black shop has said five minutes since my grandmother had this street.', 'Free parking': 'I have to sit down for a moment.'
    },
    osman: {
      Taxi: 'I know. I have only just got out of it.', Sofa: 'I have been sitting since yesterday evening. But never next to anybody.', Monday: 'It gets in at five past six every week and never says where it is going.', Kebab: 'Half of my back seat is made of this.',
      Secret: 'They tell me everything. They think I am part of the car.', 'Rush hour': 'I go to bed when that one gets up. We nod to each other on the stairs.', Couple: 'Not a word the whole way. But they only used one of the seats.',
      'Awkward silence': 'I would call that a good passenger.', 'Taxi driver': 'I know most of them. I have never seen one standing up.', Laundrette: 'I drove somebody small there one night. The back seat has been black ever since.'
    },
    frida: {
      Espresso: 'I can explain it or I can make it. There are people waiting, so choose.', 'Cold coffee': 'It was hot when I began to answer.', Money: 'I taught a whole term about that. They paid me in canteen vouchers.', Idea: 'I had one once. I wrapped four hundred pages round it so that it would not get cold.',
      'Small print': 'I read all of it once, in the queue at the bank. They asked me to leave.', Barista: 'What was your thesis about? Come on. There is always one.', Student: 'I was one for fourteen years. I still cannot walk past a bowl of crisps.', Paperwork: 'Two hundred pages and no footnotes. How do they sleep?',
      'Vending machine': 'It does what I do, and nobody asks what it studied.', Boss: 'He told me to smile at the customers. I gave him a reading list.'
    },
    stian: {
      Consultant: 'We have met. We agreed to meet again.', Idea: 'I had that one too. I had it just now.', 'Flat-pack shelf': 'I have had one in the hall for six years. It is in its early phase.', Apology: 'I have written forty of these. The word sorry is not in any of them.',
      Plumber: 'So he mends it, and then he goes home? Who advises him?', Suitcase: 'There is nothing in mine. It is for walking fast with.', 'Another meeting': 'I can make that. Do not tell me what it is about.', 'Free lunch': 'I have never had one. I have only sent the bill for it.',
      Bankruptcy: 'One of mine. I was paid the week before.', Loophole: 'I live there.'
    },
    fru_lie: {
      Drill: 'One hole on Tuesday. Two on Thursday. And he has still not hung anything up.', Saxophone: 'So that is the one. I had thought it would be bigger.', Secret: 'That one is old. But do go on.', Neighbour: 'Slippers, and a bad left knee. That is the second floor.',
      'Washing machine': 'It is on thirty. I can hear that it should have been sixty.', Couple: 'They have stopped arguing. I do not like the sound of that.', Stairwell: 'I wash it on Saturdays. By Sunday I know who has been out.', Burglar: 'He takes his shoes off in the hall. I wish the fourth floor would.',
      Laundry: 'Somebody takes the soap from the cellar at night. I have begun to put out a towel.', 'Power cut': 'Everybody came out on the stairs and talked. I have kept the candle.'
    },
    knut: {
      Pigeon: 'That is Gerd. She does not usually go out on her own.', Crumbs: 'Put them down slowly. Good. Now take two steps back.', Croissant: 'I will have the middle. The rest is spoken for.', Rat: 'We have an arrangement. He has the bench on Wednesdays.',
      'Forgotten statue': 'They do not know who he was either. They say he has wonderful shoulders.', 'Modern art': 'Mine have made four of those. One of them is on the bank.', Bench: 'It seats three. Or me and sixty of them.', 'Traffic warden': 'She stops the cars for them when she thinks nobody is looking.',
      Goldfish: 'Very handsome. Do not let them see him.', Square: 'Two hundred live here. One prefers the step of the black shop. She used to be white.'
    },
    tariq: {
      Kebab: 'You hold it like this. No. Like this. You are going to need another shirt.', 'Hot dog': 'The man on the corner boils these. In water. He has a house with a garden.', Student: 'He is a vegetarian. He is here every Saturday at four, and I say nothing.', Weekend: 'Two nights a week when everybody loves me.',
      Restaurant: 'They ask the guests how it was. I can see how it was.', Jogger: 'He runs past at five, when I pull down the shutter. We both shake our heads.', Hangover: 'I know him well. We met the evening before.', Permit: 'Mine has hung behind the grill for nine years. By now you could eat it.',
      Doctor: 'He says that nobody should eat this. He said it at my counter, with his mouth full.', Money: 'At that hour they pay with anything. I have a drawer full of library cards.'
    },
    milo: {
      Money: 'Is it real? I bit one once. That is where the tooth went.', Laundry: 'Did Mum send you?', Loan: 'I have one from Gran. She thinks it was a birthday present.', Suit: 'Do you have it bigger? I am thinking long term.', Fountain: 'Do you know how much is lying at the bottom? I do. I go on Thursdays.',
      Banker: 'Mine gave me a balloon. I had come about a mortgage.', 'Chewing gum': 'I can get you forty of those. They are all under the same bench.', 'Neon sign': 'What does it cost with my name on? And with only half of my name?', Tourist: 'I sold him the way to the station. Then I sold him the way back.',
      'Lottery ticket': 'And I am the one who is too young to understand money.', 'Ticket machine': 'I need that by the black shop. One coin to knock. Two, if it goes quiet in there.'
    },
    ingrid: {
      Politician: 'He always rings back. The day he does not, I put on my coat.', Journalist: 'Which paper? What does he know? Which door did he leave by?', Headline: 'Is there a story under it, or does that cost extra?', Rat: 'Front page on a quiet day. Page nine when there is an election.',
      Celebrity: 'He bought a sandwich. We sold seven thousand extra papers.', Secret: 'You never told me this. How is the name spelled?', Weekend: 'That is when they announce things. They think I am at the cabin.', 'Old magazine': 'I wrote that. I was young, and it was about curtains.',
      'Small talk': 'And what do you do? And how long have you known about the money?', Clue: 'The police say a child, playing with coal. Where in this city is there coal?'
    },
    bosse: {
      'Burst pipe': 'It will stop. They have all stopped so far.', Lift: 'It goes down. Up is another department.', Plumber: 'He costs twice what I do. And then he turns up.', 'Light bulb': 'It goes on the list. The list hangs in the cellar. The bulb has gone in the cellar.',
      'Flat-pack shelf': 'Give me the instructions. I collect them. It is safer for everybody.', 'Allen key': 'Four millimetres. There is nothing in the building that it fits. I have been round.', Complaint: 'Put it in the box. There is no bottom in the box.',
      Drill: 'Never between one and three. I am lying under something then.', Overtime: 'I have read about that.', Landlord: 'He wants the key to the black shop. I have one. There is another in the lock, inside.'
    },
    nadia: {
      Saxophone: 'Who had it before? It misses somebody.', 'Lift music': 'I knew him. He used to be wild.', Blues: 'I have tried to play this on a good day. It sulks.', Jazz: 'They ask when I am going to start. I have been playing for an hour.', 'Burglar alarm': 'B flat. It came in too early, but it meant it.',
      Permit: 'For standing on a corner? And what does the rain pay?', 'Awkward silence': 'Do not fill it. I have waited all evening for one of those.', Busker: 'He plays my song faster than I do. He has a train to catch.', Neighbour: 'Mine knocks on the ceiling with a broom. She has never once been off the beat.',
      Form: 'Under profession I drew a saxophone. They wrote back and asked if I was a plumber.', Stairwell: 'The best room I have ever played in. The sound comes back smelling of onions.'
    },
    ragnhild: {
      Excuse: 'I have that one from 1983, but without the ferry. The ferry is good.', 'Sick day': 'A dry cough, a short pause, and then the sniff. Beautifully done.', Lie: 'I can see that it is one. It is looking at my shoes.', Burglar: 'Good evening, Roar. How is your mother?', Loophole: "I closed four of these. The fifth one paid for somebody's boat.",
      'Police officer': 'He asked if he might sit down. I retired twelve years ago.', Delay: 'Leaves on the line. In February. I stood up and clapped.', Prison: 'I have recommended it to a great many people. Some of them went twice.', 'Small print': 'Whoever wrote this was hoping that I had left my glasses at home.',
      Bribe: 'It was tried once. I let him count it all out, and then I gave him a receipt.'
    },
    thorvald: {
      Tram: 'No, no. That is the one going the other way.', 'Bus stop': 'I would rather not get too comfortable. It could be here any minute.', Delay: 'Let us not use big words.', Phone: 'I promised to ring when I got there.', Bus: 'That is kind of you. But we have been through so much, the tram and I.',
      Bicycle: 'I thought about it in 1997. Then I would have lost my place.', Monday: 'Is it that again?', Taxi: 'One of them slowed down for me in 2003. I pretended to be a lamp post.', Jogger: 'He has been past two thousand times. I do not think he can find it.',
      'Lost umbrella': 'That is mine. I left it on the tram. That was in 1994.', 'Street lamp': 'We keep an eye on each other at night. It always blinks first.'
    },
    vilde: {
      'Modern art': 'That is an early one of mine. I was happy then. Please do not show it to anybody.', Artist: 'We shared a studio. He painted boats, and people bought them. I moved out.', Croissant: 'It is about loneliness. Take it away.', Tourist: 'He asked me where the toilet was. It is the best question I have had all year.',
      Gallery: 'They hung me upside down there once. It was better.', Photo: 'Why are they all smiling? What has happened to them?', 'Power cut': 'I had an opening during one of those. Nobody could see who left.', Rubbish: 'Do not touch it. I do not know yet if it is finished.',
      Goldfish: 'He has looked at one castle all his life. That is how one gets good.', 'Flat-pack shelf': 'It is only fear that holds it together. I know the feeling.', Graffiti: 'I have tried for years to get a black like that shop window. How do they do it?'
    }
  },

  RARE: {
    p: 'inspector', from: 25, every: 22, pays: 90, any: ['Permit', 'Form', 'Stamp', 'Paperwork', 'Contract', 'Passport', 'Insurance', 'Invoice', 'Loophole'],
    text: [
      'Good day. This building was not in this street on Tuesday. I should like to see a paper about that.',
      'There are two shops in this street with the same words over the door. One of them is yours. Papers, please.',
      'I have counted the people in here twice and got two different numbers. Could I see their papers?',
      'On my form there is a line for whoever stands behind the counter. It is empty. Do you have papers?',
      'I was here last week too. You did not look up. This time I would like to see the documents.'
    ],
    yes: ['This is in order. That is very unusual.', 'Correct on every line. I shall have to go home and think about it.', 'Good. I shall put you down as existing.', 'Thank you. I shall read it again tonight, with a biscuit.'],
    no: ['I cannot file that.', 'I have turned it over. There is no stamp on the back either.', 'I have now not seen that.', 'It is very nice. It has no section numbers.'],
    news: ['He has filed it under yes. It is a thin folder.', 'He went through it four times and found nothing wrong. He has been given two days off.', 'Afterwards he went across to the black shop. He wrote something down. Then he crossed it out.', 'He has made a copy of it. He keeps the copy in his hat.'],
    wait: 'He wants to see something official. His pen is resting just above the paper.'
  },

  GUESTS: [
    ['anton', 'eat', 'I had a croissant here. There was nothing in it. I need something with something in it.'],
    ['old', 'pet', 'The goat got on the tram and the doors closed. I need some company on the way home.'],
    ['gudrun', 'loud', 'I say good morning and nobody answers. I need something louder than me.'],
    ['ida', 'scary', 'We are on the ninth floor and I have not seen one ghost. I was promised a big city.'],
    ['magnus', 'official', 'Their mayor has a stamp. I did not know that one could have a stamp.'],
    ['birte', 'drink', 'I have met a banker. He is in very good health. Do you have something for us to drink?'],
    ['agnes', 'light', 'I lit a candle at the hotel and it began to rain in the room. Do they have other light?'],
    ['viggo', 'write', 'I wept on the bus and nobody asked why. It was wonderful. I must write it down.'],
    ['holm', 'heal', 'They have a real hospital here. I walked past it four times, quickly. Now my leg hurts.'],
    ['solveig', 'build', 'Everything here is held together with one small bent key. Show me something solid.'],
    ['ragnar', 'trouble', 'I came to raid the bank. They gave me a number and a chair. I would like some trouble.'],
    ['lund', 'sleep', 'There is a piano at the station that anybody may play. They do. I have not slept.'],
    ['jonas', 'excuse', 'I told Mum I was staying with a friend. She has rung him. What do people here say?'],
    ['kaja', 'travel', 'I have been up and down the escalator all day. Do you have anything faster?'],
    ['borghild', 'clean', 'I had the whole tram to myself. Somebody said it was the herring. I need to get clean.'],
    ['petra', 'money', 'A hole in the wall here hands out treasure. It will not give me any.'],
    ['bull', 'travel', 'I was on my way to Portugal. What is this? How do I get out of it?'],
    ['maren', 'music', 'A man at the tram stop understands me. We would like some music while we wait.'],
    ['ulrik', 'drink', 'There was a tank at the restaurant, and I knew two of them. I need something to drink.'],
    ['dagny', 'clean', 'Somebody had put chocolate on my pillow. They called it service. I need something clean.'],
    ['edel', 'heal', 'I had my morning swim in the fountain. They pulled me out too early. Now my back hurts.'],
    ['baltasar', 'write', 'There is a wall here where somebody spells the way I do. I want to write back.']
  ],

  HELLO: 'Four new things on the shelf. Tap two of them to mix. The whole city began like that.',
  FIRSTTIP: 'They use other money here. What you had at home is still at home.',
  road: 'He was fined there once, for lying still. Two days by rope.',
  CROSSING: 'The village gets smaller until there is room for all of it in one pane of the window. The second night it does not get dark. There is a light ahead of you, low and orange, and it hums.',
  ARRIVE: 'The captain ties you up between a bus stop and a house that goes on up into the fog. People walk round you without looking up. Then one of them stops, and at once there is a queue.',
  BACK: [
    'Somebody has parked where the shop used to be. He sees the rope, and then what is on the end of it, and moves.',
    'Nobody says that you have been away. But the queue starts exactly where the door is, so somebody must have measured.',
    'There is a fine on the door, for leaving. On the back somebody has written: welcome home.',
    'They have dug up the street while you were gone. It is to be finished by Tuesday. They have not said which.',
    'It smells of rain, coffee and brakes. The man turns green, and everybody crosses without saying hello. You have missed it a little.'
  ],
  WON: 'They have looked for it for a hundred years, round and round the block. Now it is right outside your door. There is a crowd, and it is quite silent. So far nobody has dared to use it.'
},
{
  TAGNAME: { official: 'official things', excuse: 'excuses', money: 'things worth money' },

  WANTS: {
    build: ['The kitchen has been half finished for nine years. Today I build.', 'I am building a terrace that will take all of the neighbour\'s sun.', 'I took down a wall. It held up the fourth floor. I must rebuild.', 'The flat has one room. With some work, they say, it could have three.', 'The man before me built the bathroom himself. I have to start again.'],
    warm: ['They turn off the radiators on the first of April. It is snowing.', 'The window will not shut. The landlord says ventilation. I am cold.', 'I waited for the bus in my nice shoes. My toes have stopped answering.', 'I sleep in my coat, and the coat is cold.', 'I hand out leaflets on the corner. The leaflets are frozen too.'],
    drink: ['The water in our building is brown this week. I am thirsty.', 'I said yes to the strong sauce. I need something to drink.', 'I carried a sofa up nine floors. It was the wrong door. I am thirsty.', 'I spoke for three hours at the housing meeting. I am quite dry.', 'They said there would be drinks at the opening. There were glasses.'],
    light: ['The light on the stairs lasts eleven seconds. I live on the fifth.', 'The sun reaches my kitchen on the ninth of June. I need light.', 'I read by the light from the neighbour\'s television. He has moved.', 'I went down to the storage room in the dark. These are not my skis.', 'I shave in the lift every morning. It is the only place with light.'],
    clean: ['People stand further away from me in the lift than they used to.', 'I sat down under the pigeons. I need to get clean.', 'The bin bag burst in the lift. There were seven of us. I must get clean.', 'I have a stain on my shirt and one on my record. I want to be clean.', 'I fell asleep on the night bus, on something. I need a wash.'],
    scary: ['Forty people came to see the flat I want. Scare off thirty-nine.', 'My nephew wants to move to the city. Frighten him.', 'My son is thirty-four and lives with me. Show him something scary.', 'I start as a doorman on Friday, and I look kind. Something scary.', 'I have taken the night bus for twenty years. Nothing scares me. Try.'],
    loud: ['The man upstairs has taken up clogs. I want something louder.', 'I sell strawberries on the square. The man beside me can shout.', 'I can hear the man next door chewing. Drown him out.', 'I sat through a meeting and nobody knew I was there. Make me loud.', 'I have stood at a counter since Wednesday. They must hear me now.'],
    pretty: ['It is our anniversary. I gave her an extension lead. Something nice.', 'My aunt thinks I live in a hole. She comes at six. Something pretty.', 'She is leaving because the city is ugly. Show her she is wrong.', 'I am meeting my daughter for the first time in years. Something nice.', 'My only window looks out on a wall. I want something pretty in it.'],
    travel: ['The map says: you are here. I would rather not be.', 'I was on my way to the airport. That was yesterday. I got this far.', 'I have not been outside the ring road since 2011. Get me away.', 'I owe money on every floor of that building. I must be off.', 'They closed my stop. Then they closed the next one. I must get home.'],
    shelter: ['I have been between two flats since spring. It rains between them.', 'I queued all night for a flat. It went to the man in front of me.', 'They are renovating the building. They began with my ceiling.', 'The rent went up this morning, so I went out. I need a roof.', 'My flatmate has met somebody. I need somewhere else to stand.'],
    eat: ['I had dinner at a place with a star. I am starving.', 'Somebody at work has eaten my lunch. It had my name on it.', 'I rode nine floors in the lift with somebody else\'s pizza. Feed me.', 'My fridge contains a light and a jar. I am hungry.', 'I know every free sample in this city, and they know me. Food, please.'],
    pet: ['I know eleven hundred people by sight. I would like some company.', 'My doorbell works. I have tested it myself. Could somebody come?', 'My children ring on Sundays. Today is Monday. I need company.', 'I laid the table for two by mistake. It looked nice. Company, please.', 'I said good morning to a man in the lift. He got off. I am lonely.'],
    sleep: ['Dancing above me, drilling below me. I lie in the middle, wide awake.', 'I have tried warm milk and I have tried tax law. I am still awake.', 'The first tram goes past my pillow at half past four. Let me sleep.', 'My head is still at the office. The rest of me would like to sleep.', 'I count sheep. They get on at the wrong stop, and I have to start again.'],
    write: ['The whole stairwell must know who took my bicycle. In writing.', 'The council has written to me. I want to write back, and win.', 'In the lift he promised me a raise. I want it on paper.', 'It must be written down before we all agree that it never happened.', 'I want to leave a note in the laundry room. A long one.'],
    heal: ['The doctor can see me in March. I am ill now.', 'My back has taken the shape of the chair.', 'I was on hold until my shoulder stopped working. Make it better.', 'Something hurts. It began when I opened the letter from the bank.', 'I have breathed this city for thirty years. Make me well again.'],
    shiny: ['The neighbours have polished their letterbox. I have to outshine it.', 'Class reunion on Friday. They think it went well for me. Make me shine.', 'I am opening a car park on Friday, with scissors. I want to sparkle.', 'Nobody on the tram has looked up at me since 2003. I want to glitter.', 'I passed a shop window and did not notice myself. Some shine, please.'],
    music: ['The fan in our office hums one note. I would like to hear the others.', 'We marry at the town hall. We have four minutes. We want music.', 'The tram squeaks the start of a song. I need to hear the rest.', 'It was meant to be a party. All you hear is chewing. Music, please.', 'I have paid for dancing lessons. I still need something to dance to.'],
    trouble: ['He took my parking space. I know where he lives.', 'My ex has opened a café round the corner. I wish him trouble.', 'They chose another chairman for the stairwell. Give him trouble.', 'Nothing has gone wrong in our building since April. We are uneasy.', 'The people upstairs are happy. I can hear it. Do something.'],
    money: ['I have bought nineteen square metres. Now I have no money.', 'It is the twentieth. The money left on the twelfth.', 'A coffee here costs what my father paid for a boat. I need money.', 'The bank is coming to see what I own. I need to own something.', 'We were splitting the bill. Then the others went to the toilet.'],
    official: ['I have to prove that I exist. My face was not enough.', 'I opened a window without applying. I need something with a stamp.', 'My neighbour has put up a sign. I need something more official.', 'I want to look like somebody who is allowed to be in here.', 'They have mixed up my papers. According to the council I am a garage.'],
    excuse: ['I am two hours late, and I live in the same building.', 'I was going to ring my mother. In August. What do I say?', 'They ask why I was not at the wedding. It was mine.', 'The report was due on Friday. I have a title. I need an excuse.', 'I have said yes to a marathon. I was at a party. Get me out of it.', 'It is my turn to host the housing meeting. It must not be my turn.'],
    sweet: ['I gave up sugar on Monday. It is Tuesday, and I would like it back.', 'The firm turned fifty. We got one raisin each. Something sweet, please.', 'I promised her something sweet if she took the stairs. We live high up.', 'I can smell the bakery from the bus every morning. It never stops there.', 'The dentist has moved in downstairs. I want one last sweet evening.']
  },

  ALSO: {
    build: 'And I must be able to use it when we renovate.', warm: 'And it has to keep me warm until the bus comes.', drink: 'And there has to be something to drink in it.', light: 'And it must light up the hall.', clean: 'And I want to come out of it cleaner.',
    scary: 'And it has to scare the landlord a little.', loud: 'And I want them to hear it on the fourth floor.', pretty: 'And it has to be pretty. My sister is coming.', travel: 'And I would like it to get me out of this street.', shelter: 'And it has to keep the rain off.',
    eat: 'And I am going to call it lunch.', pet: 'And I want it for company in the evenings.', sleep: 'And I should be able to nod off to it.', write: 'And I want it in writing.', heal: 'And it should be good for my back.',
    shiny: 'And it should glitter when the tram goes by.', music: 'And we have to be able to dance to it in the kitchen.', trouble: 'And it has to give the man upstairs some trouble.', money: 'And there has to be money in it.',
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
    clean: ['write', 'The {x} took off the dirt and a phone number. Next time I want it on paper.', 'made a phone number disappear'],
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
    hot: ['excuse', 'The {x} set off the fire alarm. Ninety families want to know why.', 'put ninety families out in the street'],
    booze: ['travel', 'After the {x} I caught the last bus. It is a nice town, but I have to get back.', 'put somebody on the wrong bus'],
    pet: ['sleep', 'I gave the {x} my side of the bed. I have not slept since.', 'took over one side of a bed'],
    scary: ['light', 'I have slept with the light on since the {x}. Last night the bulb went.', 'wore out a light bulb'],
    loud: ['pet', 'The neighbours have moved because of the {x}. I miss them a little.', 'emptied a stairwell'],
    shiny: ['money', 'They think I am rich because of the {x}. I paid for dinner. Now I have nothing.', 'left somebody with the bill'],
    travel: ['shiny', 'Thanks to the {x} I ended up at an opening night. Everybody glittered but me.', 'led to an opening night'],
    shelter: ['eat', 'I have moved into the {x}. The kitchen is a picture of a kitchen.', 'took in somebody hungry'],
    pretty: ['money', 'The {x} is so pretty that the landlord has put up the rent.', 'raised the rent'],
    build: ['excuse', 'I used the {x} on a Sunday. There is a note on my door. It asks why.', 'broke the peace on a Sunday'],
    light: ['sleep', 'The man opposite reads by my {x}. He reads until four.', 'lit up somebody else\'s evening'],
    clean: ['official', 'After the {x} I no longer look like my photo. I need new papers.', 'made a passport photo out of date'],
    sleep: ['travel', 'Thanks to the {x} I slept until the depot. I know everybody there now. Get me home.', 'took somebody to the end of the line'],
    heal: ['eat', 'I have been so healthy since the {x} that I eat lettuce. Real food, please.', 'led to lettuce'],
    write: ['official', 'They have received the {x}. They want it again, with a stamp.', 'came back for lack of a stamp'],
    eat: ['clean', 'I took the {x} with me on the tram. The tram braked. Look at my shirt.', 'ended up on a shirt'],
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
    ['Everybody is renovating', 'build'], ['It is November', 'light'], ['Derby on Sunday', 'loud'], ['Stairwell at war', 'trouble'], ['The week before payday', 'money'], ['Red carpet in the rain', 'shiny'],
    ['No water until Friday', 'drink'], ['The radiators are off', 'warm'], ['No trams this week', 'travel'], ['The council is coming', 'official'], ['The clocks went forward', 'sleep'], ['The boss is back', 'excuse'],
    ['Rain from the side', 'shelter'], ['Everybody has gone away', 'pet'], ['Spring is on Thursday', 'pretty'], ['Flu on the number nine', 'heal'], ['The jazz people are here', 'music'], ['The bins are on strike', 'clean']
  ],

  SAY: {
    miss: ['They sat down with an empty seat between them.', 'They got off at different stops.', 'One of them pretended to get a phone call.', 'They nodded. In this city that is as far as it goes.', 'One of them held the door. The other one was too far away and had to run.', 'No. And now they have to take the lift together.', 'They agreed to have a coffee some time. They will not.', 'Each of them thought the other one was paying.', 'They are waiting for somebody who is allowed to decide.', 'Both of them studied the floor until it was over.', 'It has been passed on to another department.', 'They have lived in the same building for years. They had no idea.', 'Nothing happened. Somebody complained about the noise.', 'They both took a number. Nobody was at the counter.', 'They swapped cards. Both cards are in the bin.', 'They stepped aside for each other, to the same side, four times.'],
    no: ['{X}. I stood in a queue for this.', 'I am not getting on the tram with {x}.', '{X}. Could I speak to somebody above you?', 'I have thirty square metres. None of them is for {x}.', '{X}. I can get that by opening the window.', 'They gave me {x} at the council too.', 'My parking runs out in four minutes and you say {x}.', 'Do I look like somebody who goes home with {x}?', 'I will put {x} back down here, and we will both forget it.', 'You looked so sure, too.', '{X}. The whole stairwell will hear about this.', 'I said it slowly. I pointed. And you heard {x}.'],
    ok: ['Good. I have brought my own bag.', 'Will it fit in the lift? Never mind. Sold.', 'No receipt, please. We have not met.', 'I will say it came from somewhere expensive.', '{X}. I have been to three shopping centres for that.', '{X}. The neighbours have had that for years. Now we are even.', 'That is exactly what the hall has been missing.', '{X}. That was worth getting off the tram for.', 'Yes. I will carry it home under my coat.', 'That solves it. I had already written to the paper.', 'And you did not ask what it was for. I will be back.', 'I like it. Do not tell anybody, or they will put up the rent here.'],
    first: ['I did not know you could simply buy {x}. Double.', '{X}. I want to be the first in the building. Double.', '{X}? In this street? Double.', 'In a month everybody will have {x}. I have it today. Double.', '{X}. I thought they had moved that to the outskirts. Double.', '{X}, over the counter, in daylight. Double.'],
    love: ['{X}! I will put it in the window, so they can see it from the bus.', '{X}. I am walking home with this. The long way.', 'Nothing this nice has ever happened to me in this postcode.', '{X}! Take what I have. I will walk to work until the first.', 'Do not wrap it. I will hold it all the way.', '{X}. I have to ring somebody and say it out loud.'],
    hate: ['{X}. I moved to this side of town to get away from that. Half.', 'Half. If anybody asks, somebody had left it on the stairs.', '{X}. Put it in a bag nobody can see through. Half.', 'I pay half for things I have to hide when people come.', 'It does the job, and I will be in another room while it does. Half.', 'So it has come to {x}. Half.'],
    bye: ['I would rather wait for the shop across the street.', 'There goes my tram. I am going with it.', 'I have been served faster at the council.', 'I could have had it delivered to the wrong address by now.', 'Never mind. I got used to the motorway, I will get used to this.', 'You will hear from me. In writing.', 'I will do what everybody does here. I will move.', 'I am going to stand outside for a while and look in.'],
    abroad: ['One of them is from another harbour. The other one pretends not to notice.', 'They do not speak the same language. One of them speaks louder and louder.', 'The one from away said good morning. Nobody does that here.', 'It is new in town. It stands still in the middle of the pavement and looks up.', 'One of them comes from another harbour. The city has no form for that.', 'It has come all this way to be ignored.', 'They shook hands. The one from here counted its fingers afterwards.']
  },

  ALONE: {
    itch: 'Something rattles.', did: 'came apart in the machine',
    nudge: 'There is nothing left to mix. But some of this rattles when you pick it up, and there is a machine for that.',
    rumour: 'He has seen somebody put it in the machine. He had to look away.',
    none: ['It came out exactly as it went in. It is all one piece.', 'The machine opened it, had a look and closed it again.', 'One screw came out. It belonged to the machine.', 'There is nothing inside. The machine looked twice.', 'It would not let go of itself.', 'The machine says this is as small as it gets.', 'It came out as it was, only combed.', 'The machine tried from both ends. Nothing came loose.', 'The machine shook its head. You did not know it had one.', 'It is the same all the way through. Some things are.', 'It went round twice and came out a little warmer. That was all.', 'The machine asked for a bigger screwdriver. There is no bigger screwdriver.', 'It was returned with a small slip: nothing to remove.', 'A long silence. Then it was pushed back out, quite gently, whole.'],
    again: ['The machine has been through this one. You save your money.', 'It has seen the inside of that machine and has nothing to add.', 'There is nothing more to get out of it.', 'The machine remembers this one. It keeps the lid shut.'],
    abroad: ['It is from another harbour. The plug does not fit.', 'The machine does not know this make.', 'The machine only takes things from this city. It is not ashamed of it.', 'It has a smell of somewhere else. The machine pushed it back out.'],
    what: 'It takes things apart, one at a time. Pick up something that rattles, and then tap the machine.',
    working: 'It hums, and looks for the screw.', poor: 'The machine wants its coins first. It has been cheated before.'
  },

  ODD: [
    ['The tram went past. Everything on the shelf moved one centimetre to the left. One thing moved to the right.', 'quake'],
    ['There is a cake of soap missing from behind the counter. There is a coin in its place. The coin is black.'],
    ['It snowed for a minute. There are footprints from your door to the shop across the street. There are none coming back.', 'snow'],
    ['A child breathed on your window and wrote HELLO. When you looked up, somebody had answered on the window across the street.'],
    ['A warm draught went through the shop. All the doors were shut.', 'wind'],
    ['A man stood under your awning for two hours in the rain, quite dry. Then you remembered that the awning was rolled up.', 'rain'],
    ['The light went in the whole street. It took a while before you noticed that one window had not gone dark.', 'flicker'],
    ['All the pigeons on the roof across the street took off at once. The chimney over there had coughed.', 'wind'],
    ['There are small black fingerprints all along the edge of the counter. Somebody has been standing there on tiptoe.'],
    ['Fog. The tower block has gone. Its windows are still hanging there, in rows.', 'fog'],
    ['The telephone box on the corner rang. An old lady answered it. She looked across at your shop and said: not yet.'],
    ['The lift next door came down and opened. It was empty. It waited for somebody, and then it went up again.'],
    ['The last tram went by, full, without stopping. Everybody in it was asleep. So was the driver.', 'night'],
    ['There are fireworks over the town hall. They are not in the budget.', 'fireworks'],
    ['A man came to read the meter. He looked at the numbers, and then at you, and wrote down something else.'],
    ['Through the wall you can hear a radio giving the weather. It is not today\'s.', 'flicker']
  ]
},
{
  RIDDLES: {
    'Asphalt': 'It came hot, it was rolled flat, and now everybody walks on it.',
    'Electricity': 'It lives in the wall behind two small holes. You only touch it once.',
    'Crowd': 'Two thousand elbows, and each of them says that he is not part of it.',
    'Gossip': 'It goes from door to door, and it is a little fatter at each one.',
    'Money': 'You cannot eat it, wear it or sleep under it, and everybody gets up at six for it.',
    'Coffee': 'Nobody in this city says good morning until they have had it.',
    'Form': 'Your name goes here, and here, and in capitals there. It still does not know who you are.',
    'Queue': 'It has a head, a tail and forty feet, and it hardly moves.',
    'Street lamp': 'It sleeps all day, standing up, and wakes when it gets dark.',
    'Cash machine': 'It lives in a wall, asks for a secret and hands you what was already yours.',
    'Neighbour': 'You know his cough, his music and his bathwater. You do not know his name.',
    'Phone': 'It knows everybody you know, and you keep it in your trousers.',
    'Power cut': 'When it comes, everything stops. When it goes, all the clocks are wrong.',
    'Argument': 'You win it the next morning, in the shower, alone.',
    'Light bulb': 'It hangs there for years, and you only look at it when it goes out.',
    'Small talk': 'Take away the weather and there is nothing left of it.',
    'Secret': 'You promised not to pass it on, and so did the person you passed it on to.',
    'Cold coffee': 'You made it yourself, an hour ago, and then the phone rang.',
    'Dandelion': 'Blow on it, and next year there are a hundred.',
    'Traffic light': 'It has three eyes and opens one at a time, and grown men stop for it.',
    'Tram': 'It rings its bell because it cannot step aside.',
    'Roundabout': 'It has four ways out, and some people never find one.',
    'Wrong number': 'It rang, you ran for it, and it was somebody else\'s mother.',
    'Helpline': 'It thanks you for waiting, so that you will go on doing it.',
    'Stamp': 'Its face is made of rubber. It hits the paper once, and then you are allowed.',
    'Coffee machine': 'It hisses, it spits, and the whole office gathers round it to be comforted.',
    'Television': 'It took the place of the fire. The whole family still sits and stares into it.',
    'Drizzle': 'Everybody agrees that it is not raining, and everybody is wet.',
    'Debt': 'You took out a loan to get rid of it, and now there is more of it.',
    'Hairdresser': 'You sit still for half an hour and pay to go home with less of yourself.',
    'Fine': 'You can get one for driving too fast, and you can get one for standing still.',
    'Bus': 'Not one for an hour. Then three, nose to tail.',
    'Apology': 'It was going so well, until somebody said but.',
    'Strike': 'It only works if nobody does.',
    'CCTV': 'It saw the whole thing from up there, and all it did was remember.',
    'Pothole': 'There is nothing there at all, and it can break a wheel.',
    'Croissant': 'It is shaped like the moon, and nobody has ever eaten one without leaving a trace.',
    'Radio': 'It talks all day in the kitchen and has never heard a word you said.',
    'Taxi': 'It has a lamp on the roof to tell you that it is free. Get in and see.',
    'Photo': 'Somebody closed their eyes for a moment, and now they are closed for good.',
    'Parking meter': 'It stands on one leg and sells minutes.',
    'Burglar': 'He only visits when you are out, and he never brings anything.',
    'Promise': 'First you give it. Then you have to keep it.',
    'Cinema': 'You pay to sit in the dark with strangers, and all of you look the same way.',
    'Excuse': 'The later you are, the better it has to be. It is never your fault.',
    'Graffiti': 'It is signed, and nobody saw who did it.',
    'Lottery ticket': 'Seven small numbers, and by Saturday evening they are the wrong ones.',
    'Paper jam': 'Nothing gets through, nobody is hurt, and all of it is A4.',
    'Pen on a chain': 'The only prisoner in the whole bank, and it has not done anything.',
    'Bicycle': 'It falls over when it stands still, so you have to keep going.',
    'Lift': 'You walk into a small room on the ground floor and walk out of it on the ninth.',
    'Pigeon': 'It nods at everything you say, and it is only there for the bread.',
    'Kebab': 'It turns round all day and gets thinner, and nobody wants it before two at night.',
    'Tunnel': 'It is a hole, and it has daylight at both ends.',
    'Car park': 'People walk round in it for an hour, looking for something they put there themselves.',
    'Lost umbrella': 'You had it when the rain began. You did not have it when the rain stopped.',
    'Small print': 'It was written so that nobody would read it.',
    'Forgotten statue': 'He has been pointing at the same thing since 1911, and nobody has turned to look.',
    'Lift music': 'You could hum all of it, and you have never once listened.',
    'Monday': 'There are seven of them, and this one gets the blame.',
    'Rat': 'It has left more ships than you have boarded.',
    'Rubbish truck': 'It has breakfast outside every house in the street, at five, going backwards.',
    'Takeaway': 'There are two forks in the bag, and one person at the table.',
    'Jogger': 'He runs every morning, and nobody is after him.',
    'Barbecue': 'It is lit out of doors, by a man who does not cook indoors.',
    'Opinion': 'Everybody has one. You did not ask.',
    'Popcorn': 'It was small and hard. Then it got a fright, jumped, and came down in white.',
    'Bank robbery': 'Everybody lies down on the floor, and nobody is tired.',
    'Passport': 'It has your worst face in it, and every country asks to see it.',
    'Prison': 'Every door is locked, and the people who live there are the ones without a key.',
    'Underground': 'A thousand people went by beneath your feet just now, and none of them was dead.',
    'Tourist': 'He is the only one who looks up, and you walk into him.',
    'Lost property': 'Everything in there belongs to somebody, and nobody comes.',
    'Old record': 'There is one single line on it, and it takes twenty minutes to reach the middle.',
    'Burst pipe': 'It is raining on the third floor, and only there.',
    'Crumbs': 'They tell everybody what you had, and where you sat.',
    'Door': 'It is knocked on and slammed, and it still lets people in.',
    'Gym': 'You pay every month not to go there.',
    'Hangover': 'You paid for it last night, and it was delivered this morning.',
    'Loophole': 'It is made of nothing at all, and lawyers live on it.',
    'Sick day': 'You get it by coughing into the phone.',
    'Weekend': 'You wait five days for it, and it lasts two.',
    'Deadline': 'You have known about it since March, and it is tomorrow at nine.',
    'Flat-pack shelf': 'It came in forty parts, and you built it out of thirty-eight.',
    'Blind date': 'Two people have dressed up, and both of them have planned how to leave.',
    'Hotel': 'Four hundred people have slept in your bed, and the sheets are clean.',
    'Overtime': 'It begins at the exact minute you should have gone home.',
    'Sofa': 'It has two arms and no hands, and it takes the coins out of your pocket.',
    'Bench': 'It has four legs and lives in the park, and it has never gone for a walk.',
    'Awkward silence': 'Two people make it together without a word, and both of them want it to stop.',
    'Balcony': 'It belongs to the flat, and you have to go outside to get into it.',
    'Washing machine': 'It has one round eye, and now and then your trousers look out.',
    'Compromise': 'Everybody could agree on it, because nobody liked it.',
    'Insurance': 'You pay for it every year, and you hope that you never get to use it.',
    'Rent': 'It buys you the same four walls every month, and they are never yours.',
    'Swivel chair': 'It has five wheels and has never been outside.',
    'Plumber': 'He looks at it, he sucks air through his teeth, and it gets expensive.',
    'Waiting room': 'Everybody in there is hoping to hear their own name.',
    'Suitcase': 'It comes along on every holiday, and you sit on it before you leave.',
    'Refund': 'You spent it, you raised your voice, and now you have it again.',
    'Accident': 'Two people swap names and telephone numbers, and neither of them is in love.',
    'Tip': 'It is not on the bill, and everybody is waiting to see what you do.',
    'Goldfish': 'It goes round the whole world in nine seconds and is surprised every time.',
    'Allen key': 'It has six sides, it came with the shelf, and there are ten more in the drawer.',
    'Doctor': 'The only one who asks how you are and writes down the answer.',
    'Ambulance': 'Everybody makes room for it, and nobody wants a seat.',
    'Chewing gum': 'You bite it all day and never swallow it, and then somebody sits on it.',
    'Remote control': 'Whoever is holding it rules the sofa.',
    'Wish': 'It costs one coin, it goes straight to the bottom, and you may not say what it was.',
    'Old magazine': 'Everybody who has ever read it was waiting for something else.'
  },
  PAIR: {
    'Street+Neighbour': 'You saw each other too early. Now you have a whole block to look surprised in.',
    'Money+Debt': 'It went in at one end. Nothing has come out at the other.',
    'Phone+Small talk': 'Well, you say. Well then. You have been saying it for twenty minutes.',
    'Neighbour+Small talk': 'He asks how you are. He already knows.',
    'Phone+Commuter': 'He has not looked up since the harbour. His stop was a while ago.',
    'Bank+Bank': 'They have merged. There is one queue now, and it is twice as long.',
    'Lift+Lift': 'You press both buttons. Both of them come, and both are going down.',
    'Door+Queue': 'Somebody has been in there for twenty minutes. Nobody has heard the tap.',
    'Door+Sofa': 'You tilt it, you turn it, you take the legs off. Now you have four legs.',
    'Flat+Street': 'You open the window. Now you live in the street.',
    'Flat+Park': 'With a view of the park, it says. You have to stand on the sink.',
    'Bar+Phone': 'He is on his way, he says. He has said it three times.',
    'Couple+Small talk': 'Did you buy milk, she asks. Yes, he says. That was Tuesday.',
    'Rat+Sofa': 'One of the cushions has moved. You have decided to stand.',
    'Electricity+Sofa': 'It goes up and down now. Grandfather has been up there since noon.',
    'Electricity+Flat-pack shelf': 'There is a light on it now. You can see how crooked it is.',
    'Electricity+Lift music': 'It is a little louder now. Nobody in the lift has noticed.',
    'Electricity+Flat battery': 'It says one percent. It has said that for an hour.',
    'Electricity+Sandwich': 'It has stripes now, and the cheese has got out.',
    'Office+Roundabout': 'They have been round this before. They agree to come back to it.',
    'Stairwell+Money': 'It was a coin. You can hear it all the way down to the cellar.',
    'Jazz+Queue': 'The man at the counter has stopped serving, to listen. Nobody minds.',
    'Jazz+Moving box': 'You found it at the bottom, and now nobody is packing.',
    'Lost umbrella+Monday': 'It is raining, of course. You know exactly where you left it.',
    'Lost umbrella+Street': 'Three people walk past and look for the owner. The fourth one is dry now.',
    'Idea+Debt': 'He has a plan to get out of it. It costs a little to begin with.',
    'Corner+Sandwich': 'You eat it leaning on the wall. It counts as lunch.',
    'Monday+Strike': 'The boss opened up himself. He could not find the light switch.',
    'Monday+Sick day': 'By ten past nine you feel much better.',
    'Coffee+Debt': 'You owe for this one, too. You drink it slowly.',
    'Commuter+Student': 'One of them is going to work and the other is going home. It is ten to seven.',
    'Tourist+Tourist': 'They ask each other the way. They both set off, in different directions.',
    'Street+Street lamp': 'Now you can see the street. You had pictured it differently.',
    'Asphalt+Motorway': 'There is more of it now. It is full already.',
    'Protest+Loudspeaker': 'What do we want? Krrrsh. When do we want it? Krrrsh.',
    'Street+Scandal': 'People cross over to get a better look at it.',
    'Car+Traffic light': 'Somebody behind you uses the horn. It has been green for one second.',
    'Drizzle+Café': 'Nobody in there has come for the coffee.',
    'Neighbour+Car': 'He washes it every Saturday, and looks at yours.',
    'Money+Fine': 'Paid. There is another one under the wiper.',
    'Money+Parking meter': 'It swallows, and goes on counting.',
    'Crowd+Accident': 'Eleven people saw it. That makes eleven accidents.',
    'Crowd+Concert': 'They came for one song. He is saving it for the end.',
    'Crowd+Drizzle': 'Two hundred umbrellas, all of them at eye height.',
    'Gossip+Lie': 'You have mixed them, and now nobody can tell which is which.',
    'Gossip+Corner': 'It stops talking when you come round it.',
    'Asphalt+Gossip': 'You drop it in the road. Within a minute somebody has picked it up.', 'Asphalt+Money': 'The money goes into the road. Next year the road asks for more.', 'Asphalt+Coffee': 'They look exactly the same. You make a note of which one is for drinking.', 'Asphalt+Sausage': 'It was on the ground for four seconds. It is still for sale.',
    'Asphalt+Form': 'It sticks. You now have a piece of road that has to be signed for.', 'Asphalt+Phone': 'Face down, of course. The asphalt is fine.', 'Asphalt+Neighbour': 'He sweeps his half of it.', 'Asphalt+Light bulb': 'Pop. You will be finding pieces of it until spring.', 'Asphalt+Politician': 'He cut the tape and made a speech. It was the tape round a hole.', 'Asphalt+Café': 'Two tables on the pavement. The soup has a thin layer of bus.', 'Asphalt+Scandal': 'It has been covered up. There is a bump.', 'Asphalt+Dandelion': 'They have met before. The flower won.',
    'Asphalt+Power cut': 'Black on black. You find the kerb with your knee.', 'Asphalt+Monday': 'You cannot see where the one stops and the other begins.', 'Asphalt+Saxophone': 'Somebody has put a hat down in front of it. There is a coin in the hat.',
    'Electricity+Sausage': 'The sausage sat up. It will not say what it saw.', 'Electricity+Café': 'Every socket is taken. They have been since ten.', 'Electricity+Cold coffee': 'It is hot again. It knows what it has been through.', 'Electricity+Traffic light': 'All three at once. Everybody drives.',
    'Electricity+Politician': 'He did not notice a thing. He went on waving.', 'Electricity+Dandelion': 'There was a small bang, and it is bald.', 'Electricity+Pigeon': 'They sit on it all day long. Nothing has ever happened.', 'Electricity+Drizzle': 'You both take a step back.',
    'Electricity+Monday': 'It has been tried. It lay down again.', 'Electricity+Hairdresser': 'You did say you wanted more volume, she says.', 'Electricity+Goldfish': 'The fish looks at you. You look at the plug. You put it away.', 'Electricity+Form': 'There is a small hole burned through line four. That is the one with your name.',
    'Electricity+Neighbour': 'He has been on your meter since 2016. He says it was like that.', 'Electricity+Street lamp': 'It is so bright now that the whole street looks guilty.', 'Electricity+Phone': 'It drinks all night. By lunch it is thirsty again.', 'Electricity+Car': 'It makes no sound at all now. You find out when it is behind you.', 'Electricity+Bus stop': 'The sign has come to life. It says two minutes.', 'Electricity+Scandal': 'It was on the evening news before he had his trousers on.', 'Electricity+Secret': 'There was a crackle, and then it came out of the loudspeaker at the station.', 'Electricity+Tram': 'It has set off without the driver. Nobody on board has noticed.', 'Electricity+Light bulb': 'It lights up. You were hoping for more, but it is very pleased.', 'Electricity+Power cut': 'They have just missed each other.',
    'Electricity+Electricity bill': 'You switch on the lamp to read it. That is on it, too.', 'Electricity+Saxophone': 'One very long note. The saxophone says that it was intended.', 'Electricity+Camera': 'It flashed. There is one more in the picture than there was in the room.',
    'Crowd+Café': 'There is one free table. There is something on the chair.', 'Crowd+Phone': 'One phone rings. Sixty people feel in their pockets.', 'Crowd+Street lamp': 'They stand under it and wait. Nobody has said for what.', 'Crowd+Small talk': 'Two hundred people ask each other if they have had far to come.',
    'Crowd+Idea': 'Every one of them had it first.', 'Crowd+Dandelion': 'Trodden flat. It will be up again before they are home.', 'Crowd+Burglar': 'He comes out on the other side with six wallets and says excuse me.',
    'Crowd+Monday': 'Nobody came.', 'Crowd+Celebrity': 'The hat did not help.', 'Crowd+Free lunch': 'It is gone. So is the tray.', 'Crowd+Coffee': 'There are four cups. You have never been so popular.',
    'Crowd+Money': 'They have agreed to share it. It has not been seen since.', 'Crowd+Form': 'The pen is passed round. By the end somebody has kept it.', 'Crowd+Sausage': 'There is one sausage. It has become very quiet.', 'Crowd+Corner': 'Half of them come round it from one side and half from the other. Sorry. Sorry.',
    'Crowd+Queue': 'They would like to know what it is for before they join it. They have joined it.', 'Crowd+Protest': 'Some of them were only going to the shops. They are shouting too now.', 'Crowd+Power cut': 'Everybody takes hold of somebody. When the light comes back, they let go.',
    'Crowd+Traffic light': 'It is red. They look at each other. One of them walks, and then all of them.', 'Crowd+Cash machine': 'You cover the keys with your hand. Forty people look up at the sky.', 'Crowd+Electricity bill': 'They are to split it. Not one of them has ever had a hot bath, they say.', 'Crowd+Light bulb': 'It takes one of them. The rest are telling him how.', 'Crowd+Traffic jam': 'They have got out to see what is holding things up. It is them.', 'Crowd+Bribe': 'There were not enough envelopes.', 'Crowd+Loophole': 'Two of them fit. One of those is an accountant.',
    'Gossip+Form': 'It has to be in capital letters. That took the fun out of it.', 'Gossip+Sausage': 'The butcher leans over. Guess who is buying for two again, he says.', 'Gossip+Street lamp': 'The lamp was there that night. It is not saying anything.', 'Gossip+Protest': 'There were forty of them. By evening there had been four thousand.',
    'Gossip+Power cut': 'It runs perfectly well without.', 'Gossip+Argument': 'Now there are sides.', 'Gossip+Traffic jam': 'It goes from car to car through the windows, and it is in town before you.', 'Gossip+Police officer': 'He cannot use it as evidence. He would like to hear it again.',
    'Gossip+Helpline': 'She is not allowed to talk about that, she says. Then she says: go on.', 'Gossip+Burglar': 'So now he knows who is on holiday.', 'Gossip+Lift': 'It stops when the doors open. It goes on when they have closed.', 'Gossip+Square': 'It goes once round the square and sits down next to you.', 'Gossip+Roundabout': 'It has been all the way round. When it gets back to you, you are in it.', 'Gossip+Wrong number': 'You do not know any of these people. You ask what happened next.', 'Gossip+Headline': 'Now that it is in the paper, people have stopped believing it.', 'Gossip+Complaint': 'Nobody has signed it. Everybody knows the handwriting.', 'Gossip+Tram': 'The man behind you has stopped turning his pages.',
    'Gossip+Detective': 'He writes it down, under probably.', 'Gossip+Coffee': 'It takes two cups, and somebody who is not there.', 'Gossip+Bank': 'By noon everybody has taken their money out. It was meant as a joke.',
    'Gossip+Phone': 'It is two hours later, and your ear is warm.', 'Gossip+Secret': 'That is the end of that, then.', 'Gossip+Dandelion': 'One puff, and it is all over the neighbourhood.', 'Gossip+Small talk': 'It began with how are you. By closing time nobody has bought any milk.',
    'Gossip+Corner shop': 'She weighs your tomatoes and tells you who else is having tomatoes.', 'Gossip+Cold coffee': 'They forgot to drink it. It was that good.', 'Gossip+Monday': 'Have you heard about Monday? Everybody has heard about Monday.',
    'Money+Sausage': 'That is how you get a sausage. You have a sausage.', 'Money+Street lamp': 'You lost it further up. You look for it here, because here there is light.', 'Money+Argument': 'Now it is about money. It was the whole time.', 'Money+Electricity bill': 'It is paid. The next one is already lying in the hall.', 'Money+Corner shop': 'You only wanted some change. You come out with a cabbage.', 'Money+Café': 'You may sit there for as long as it lasts. It lasts nine minutes.', 'Money+Dandelion': 'It has managed without so far.',
    'Money+Traffic jam': 'You offer the man in front money to move. He says he would love to.', 'Money+Cold coffee': 'Same price.', 'Money+Complaint': 'He is still not satisfied, he says, and puts it in his pocket.',
    'Money+Monday': 'You try to pay somebody to take it. They ask to see it first.', 'Money+Saxophone': 'You pay for something cheerful. It turns out the same as before.', 'Money+Coffee': 'It has gone up since yesterday. You pay. You will pay tomorrow, too.', 'Money+Form': 'There is a fee for the form. There is a form for the fee.',
    'Money+Scandal': 'For that sum he never saw a thing.', 'Money+Phone': 'You have bought four minutes. For three of them a voice tells you so.', 'Money+Cash machine': 'You put it back in. For the first time it says thank you.', 'Money+Small talk': 'You ask what he earns. The weather stops at once.',
    'Money+Power cut': 'You count it twice in the dark and get two different sums.', 'Money+Bribe': 'The envelope will not close.', 'Money+Sale': 'You have saved so much that there is none left.',
    'Coffee+Form': 'It leaves a brown ring. On the second floor that counts as a stamp.', 'Coffee+Sausage': 'Somebody who has been up all night says thank you.', 'Coffee+Street lamp': 'Neither of them is going to sleep now.', 'Coffee+Protest': 'What do we want? Two with milk and one without.', 'Coffee+Headline': 'You have read the whole page before you see that it is Tuesday\'s.', 'Coffee+Car': 'There is a holder for the cup. It was made for a smaller cup.', 'Coffee+Complaint': 'It is too hot. You put that in writing. Now it is too cold.',
    'Coffee+Motorway': 'It is in your lap.', 'Coffee+Bank': 'The coffee is free in there. It is the dearest cup in the city.', 'Coffee+Cold coffee': 'Lukewarm. You have ruined both.',
    'Coffee+Police officer': 'He insists on paying. It is awkward for both of you.', 'Coffee+Burglar': 'He takes it black. He takes the cup, too.', 'Coffee+Pigeon': 'It walks in a circle now, very fast.', 'Coffee+Hangover': 'They are fighting it out in there. You will know who won around three.',
    'Coffee+Scandal': 'It came out through the nose.', 'Coffee+Phone': 'Straight over it. It still rings, but it sounds wet.', 'Coffee+Traffic jam': 'The cup was full when you got here.', 'Coffee+Bus stop': 'You look down into the cup. When you look up, you see the back of a bus.',
    'Coffee+Saxophone': 'The same tune, only sooner.', 'Coffee+Dandelion': 'In the war they made it out of these. Nobody asked for a second cup.',
    'Street+Form': 'You need a form to walk here. He was joking, he says. Then he checks.', 'Street+Phone': 'He walked into the lamp post, said sorry to it and went on typing.', 'Street+Roundabout': 'It leads back to the same street. You act as if you meant to.', 'Street+Pigeon': 'The pigeon uses the crossing. The people do not.',
    'Street+Politician': 'He crosses over to shake a hand, sees whose it is and crosses back.', 'Street+Café': 'They have put one chair out on the pavement. That means it is summer.', 'Street+Sausage': 'It rolls. It is surprising how far a sausage can roll.', 'Street+Sale': 'The racks are out on the pavement. A man is trying on trousers in the rain.', 'Street+Hot dog': 'You eat it standing up, leaning forward, like somebody who has learned.',
    'Street+Argument': 'They have taken it outside, so that everybody can follow.', 'Street+Traffic jam': 'This used to be a street.',
    'Street+Monday': 'Everybody is walking the same way. None of them wants to get there.',
    'Form+Scandal': 'It has to be handed in at least two weeks before it happens.', 'Form+Sausage': 'There is one line for the contents. They have attached nine pages.', 'Form+Phone': 'You can do it all by phone. They will send you a form.', 'Form+Power cut': 'You fill it in by candle. There is no box for the wax.',
    'Form+Argument': 'Box seven: who started it. Both of them have filled it in.', 'Form+Small talk': 'How are you? Tick one box only.', 'Form+Secret': 'Under name you have written that you would rather not say.', 'Form+Dandelion': 'It was turned down. It is growing anyway.',
    'Form+Complaint': 'It is the right form. It is the wrong green.', 'Form+Idea': 'It has to fit on one line, and it may not touch the edges.', 'Form+Protest': 'They would like to be angry on Thursday, between two and four.', 'Form+Burglar': 'Occupation, it says. He chews the pen for a long time.',
    'Form+Saxophone': 'How sad is it, on a scale from one to five? Use a separate sheet.', 'Form+Wish': 'In three copies. It cannot come true before the second quarter.', 'Form+Neighbour': 'He has applied for your tree to be shorter.', 'Form+Motorway': 'It will be ready in nineteen years. That is only the form.',
    'Form+Bribe': 'There is no form for that. He waits while you work it out.', 'Form+Camera': 'Look straight ahead. Do not smile. Do not look like that, either.', 'Form+Monday': 'They can see you on Thursday. They will not say which month.', 'Form+Loophole': 'You have filled in the part that is missing.',
    'Scandal+Sausage': 'It was horse.', 'Scandal+Small talk': 'Terrible, they say. Terrible. They pull their chairs closer.', 'Scandal+Apology': 'He is truly sorry that somebody found out.', 'Scandal+Monday': 'By Tuesday there was another one.',
    'Scandal+Old magazine': 'She was married to him? In 1974? You have to sit down.', 'Scandal+Neighbour': 'He saw it arrive. He saw it leave, too, at half past four.', 'Scandal+Secret': 'The secret was worse.',
    'Scandal+Cold coffee': 'It was hot this morning.', 'Scandal+Loophole': 'He did nothing illegal. He says it very slowly.', 'Scandal+Burglar': 'He is shocked. He had no idea that people did such things.',
    'Queue+Argument': 'He says he was only going to ask something.', 'Queue+Secret': 'It got to the counter before you did.', 'Queue+Bribe': 'You are at the front now. You can feel it in the back of your neck.', 'Queue+Police officer': 'All of them try to look innocent at the same time. It looks terrible.',
    'Queue+Lift': 'There is room for one more if nobody breathes out.', 'Queue+Bus stop': 'The bus pulls up four metres too far on. Now the last are first.', 'Queue+Sausage': 'The smell gets to the front long before you do.', 'Queue+Café': 'Everybody can see the man who finished his cup at half past ten.', 'Queue+Small talk': 'You have both said that it is long. There are forty minutes left.', 'Queue+Queue': 'They have got mixed up. The man at the front is also last.', 'Queue+Corner': 'You cannot see the end of it from here. That is how they got you to join.', 'Queue+Protest': 'What do we want? One at a time, please.',
    'Queue+Power cut': 'They are still standing there. You can hear them not moving.', 'Queue+Camera': 'Forty backs of heads.',
    'Corner+Argument': 'Both of them stormed off round it. Both of them are standing there, waiting.', 'Corner+Street lamp': 'A man is leaning on it with his collar up. He is waiting for his dog.', 'Corner+Burglar': 'He looks round it carefully. You are looking round it from the other side.',
    'Café+Argument': 'They quarrel in whispers. Everybody is following the whispers.', 'Café+Sausage': 'It has a French name now, and it costs double.', 'Café+Power cut': 'They put out candles. Two people who came to break up are still there.', 'Café+Protest': 'They were going to storm the place. They are having the soup.',
    'Café+Rat': 'It ran under table four. Table four was just leaving.', 'Café+Café': 'Same cake, same chairs, same man with the same novel.', 'Café+Burglar': 'He pays. He has to live here, too.', 'Café+Cold coffee': 'They will heat it up for you. There is a price for that.',
   
    'Street lamp+Street lamp': 'They have stood like this for years, forty metres apart.', 'Street lamp+Neighbour': 'It shines straight into his bedroom. You have heard about it.', 'Street lamp+Dandelion': 'It thinks it is noon. Nobody has the heart to tell it.', 'Street lamp+Dark alley': 'With light it is just an alley. Two of the eyes were a cat.',
    'Street lamp+Electricity bill': 'You ask who pays for that one. You do.', 'Street lamp+Lap dog': 'Yes. Of course it did.', 'Street lamp+Couple': 'It goes out for a moment. It has good manners.', 'Street lamp+Burglar': 'He walks round the light the way other people walk round a puddle.',
    'Cash machine+Argument': 'You shout at it. It asks if you would like a receipt.', 'Cash machine+Power cut': 'It went dark with your card in its mouth.', 'Cash machine+Pensioner': 'She has found her glasses. Now she is looking for the card.',
    'Cash machine+Small talk': 'It wishes you a nice day. It is the longest talk you have had since Friday.',
    'Sausage+Sausage': 'One in each hand. Now you cannot get at your money.', 'Sausage+Neighbour': 'He could smell it through the wall. He has brought a plate.', 'Sausage+Power cut': 'When the light comes back there are four of you and no sausage.', 'Sausage+Police officer': 'He has not had dinner. For a moment he is almost nice.', 'Sausage+Politician': 'He eats it for the cameras. It is his fifth today.',
    'Sausage+Lap dog': 'Gone. The dog has the face of a saint.', 'Sausage+Burglar': 'He puts it in his pocket. It is for the dog, he says. You ask which dog.', 'Sausage+Doctor': 'She asks how many a week. You look at the floor.', 'Sausage+Post office': 'It came on Thursday. The whole street had known since Tuesday.',
    'Sausage+Loophole': 'By law it is bread.', 'Sausage+Stamp': 'Inspected, it says. It does not say how it went.', 'Sausage+Saxophone': 'Somebody has tried to blow into the wrong one.', 'Sausage+Argument': 'Mustard under or mustard over. They have stopped speaking.',
    'Sausage+Camera': 'It does not have a good side.', 'Sausage+Secret': 'That is what it is made of.', 'Sausage+Sale': 'You came for one. You are walking home with forty, and nine dogs.',
    'Neighbour+Electricity bill': 'Yours is higher than his. How does he know that?', 'Neighbour+Dandelion': 'It has come over from your side, he says.', 'Neighbour+Wrong number': 'You can hear it ringing on the other side of the wall.', 'Neighbour+Sale': 'He got the same one for half.',
    'Neighbour+Burglar': 'He did not see a thing. He can describe the shoes.', 'Neighbour+Goldfish': 'He looked after it while you were away. It is a different colour.', 'Neighbour+Loan': 'He still has your ladder. You can see it from the window.',
    'Neighbour+Argument': 'He has turned off the tap, so as to hear better.', 'Neighbour+Secret': 'He has known since Easter.', 'Neighbour+Protest': 'He is on their side. He would like them to do it in another street.',
    'Neighbour+Monday': 'Already, he says, on the other side of the wall.',
    'Protest+Bank': 'The bank has closed for lunch. That was on Tuesday.', 'Protest+Traffic light': 'It is red. All four thousand of them stop.', 'Protest+Tram': 'It is stuck behind them. The driver has started to shout along.', 'Protest+Politician': 'He walks at the front and asks the others what it is about.', 'Protest+Power cut': 'They are still shouting. Nobody can read what they want.', 'Protest+Drizzle': 'The signs have run. Now they want something else.', 'Protest+Protest': 'They meet in the middle and want exactly the same thing. It is very awkward.',
    'Protest+Argument': 'They cannot agree on what to write on the sign.', 'Protest+Camera': 'They were just about to go home. They start again from the beginning.',
    'Phone+Dandelion': 'You have forty pictures of it now. All of them are of your thumb.', 'Phone+Politician': 'He holds it to his ear and nods all the way past you. It is switched off.', 'Phone+Power cut': 'It is the only light in the house, and it has eleven percent left.', 'Phone+Fountain': 'It rang once more, from the bottom.', 'Phone+Underground': 'Yes, I am on the. Hello? I said I am on the. Hello?', 'Phone+Cinema': 'It was his mother. She is fine. The whole row is relieved.',
    'Phone+Cocktail': 'He is about to ring somebody he used to know. Take it from him.', 'Phone+Journalist': 'It stays between us, she says. You can hear her typing.', 'Phone+Argument': 'He has hung up. He rings back to say that he has hung up.', 'Phone+Secret': 'Are you alone? Yes, you say, on the bus.',
    'Phone+Traffic light': 'It has been green for some time.', 'Phone+Burglar': 'It is ringing. It is ringing in his pocket.', 'Phone+Saxophone': 'You hold it up to the music. Somebody at the other end has gone quiet.',
    'Motorway+Small talk': 'He tells you which exit he would have taken.', 'Motorway+Bicycle': 'Everybody overtakes him, and he is the only one who is whistling.', 'Motorway+Dandelion': 'It came up between the lanes. Every car leans a little to the left.',
    'Bank+Argument': 'The bank is very sorry. There is a fee for how sorry.', 'Bank+Power cut': 'The vault is open. So far only you know.', 'Bank+Small talk': 'He asks about your children. He wants to know what they earn.', 'Bank+Secret': 'They have a whole cellar full of those.',
    'Bank+Pigeon': 'It nods at every rate they offer. They have given it a card.',
    'Power cut+Power cut': 'It is impossible to see whether it worked.', 'Power cut+Light bulb': 'You change it. You sit there for a while. You change it back.', 'Power cut+Electricity bill': 'The cheapest evening of the year. Nobody enjoys it.', 'Power cut+Argument': 'They go on in the dark. One of them is shouting at the coats.',
    'Power cut+Burglar': 'He is standing completely still. So are you.', 'Power cut+Television': 'The family look at each other. The youngest has grown a beard.', 'Power cut+Couple': 'They hold hands in the dark. There are three hands.', 'Power cut+Hairdresser': 'She had done the left side.',
    'Power cut+Camera': 'You have a very good picture of the dark.', 'Power cut+Saxophone': 'You cannot see who it is. Nobody asks him to stop.', 'Power cut+Monday': 'The alarm did not go off. It is the best Monday in years.', 'Power cut+Corner shop': 'All the ice cream has to be eaten. It is a hard evening for everybody.',
    'Argument+Argument': 'They agree on one thing now, and it is you.', 'Argument+Small talk': 'They have agreed to stick to the weather. They do not agree about the weather.', 'Argument+Traffic jam': 'She wants to get out and walk. She is walking faster than he drives.', 'Argument+Secret': 'It came out in the middle of a sentence about the dishes.',
    'Argument+Dandelion': 'He has picked her one. It is a start.', 'Argument+Lift': 'They stop when Mrs Lie gets on. She rides along to the top.', 'Argument+Sale': 'Both of them have hold of the same jumper.', 'Argument+Saxophone': 'It makes them both cry. They will carry on tomorrow.',
    'Argument+Bus stop': 'The bus came. Neither of them wanted to be the one who got on.', 'Argument+Electricity bill': 'Who left the light on in the cellar? Neither of them has a cellar.', 'Argument+Camera': 'They smile until it has clicked.',
    'Argument+Burglar': 'He stood behind the curtain for two hours. He thinks that she is right.', 'Argument+Loophole': 'He did say that he was sorry. He never said what for.',
    'Light bulb+Politician': 'You ask how many it takes. He will get back to you on that.', 'Light bulb+Committee': 'They have voted for light, by four to three.', 'Light bulb+Light bulb': 'You can see everything now. You switch one of them off.',
    'Light bulb+Burglar': 'He has changed it for you. He could not see what he was doing.', 'Light bulb+Monday': 'It went at ten to seven, with a small noise.',
    'Small talk+Burglar': 'Cold for the time of year, he says, with one leg through the window.', 'Small talk+Monday': 'Monday, he says. Yes, she says. Monday.', 'Small talk+Doctor': 'It is only a party, but you mention your knee. She looks for the door.', 'Small talk+Secret': 'Did you have a nice weekend, she asks. He goes red to the ears.',
    'Small talk+Traffic jam': 'You have wound down the window. His name is Geir.', 'Small talk+Power cut': 'Has yours gone, too? Yes. Mine has gone, too.',
    'Traffic jam+Traffic jam': 'They have met in the middle. It is a small town now, with its own mayor.', 'Traffic jam+Ambulance': 'They have all moved four centimetres to the side.', 'Traffic jam+Dandelion': 'The man in the third car has seen it open and close.', 'Traffic jam+Parking meter': 'It is the only thing in the street that is moving.',
    'Traffic jam+Politician': 'He will do something about it, he says, from the bus lane.', 'Traffic jam+Parking space': 'Everybody can see it. Nobody can get to it.', 'Traffic jam+Getaway car': 'They are two cars behind the police. Everybody has turned off the engine.', 'Traffic jam+Saxophone': 'He is standing on the roof of his car and playing. Nobody is using the horn.',
    'Traffic jam+Monday': 'Every one of them had left early to avoid it.',
    'Secret+Secret': 'They swear not to tell each other.', 'Secret+Couple': 'They have one each, and they both know both.',
    'Secret+Saxophone': 'You can hear that there is somebody he is not telling you about.',
    'Cold coffee+Cold coffee': 'Two cups, both forgotten. It must have been a good conversation.', 'Cold coffee+Potted plant': 'It drinks it. It has stopped asking what it is.', 'Cold coffee+Barista': 'He has to sit down for a moment.', 'Cold coffee+Student': 'He drinks it. It might even be his.',
    'Bribe+Bribe': 'They hand each other the same envelope. Both feel they did well.', 'Bribe+Traffic warden': 'It is evidence now. They have sent you a thank-you note.', 'Bribe+Camera': 'Everybody in the picture is looking at the envelope.',
    'Complaint+Monday': 'There have been several about that.', 'Complaint+Politician': 'He takes it very seriously. He hands it to a man, and the man takes it away.', 'Complaint+Landlord': 'He reads it, folds it four times and puts it under the short leg of a table.',
    'Traffic light+Traffic light': 'Both are red. Nothing is coming. You wait, in case somebody is looking.', 'Traffic light+Police officer': 'They say two different things. The whole street stands still.', 'Traffic light+Bicycle': 'It is red. The bicycle has heard about that.', 'Traffic light+Pensioner': 'She has nine seconds. She has got as far as the island.',
    'Traffic light+Getaway car': 'They have just robbed a bank, and they wait for green.', 'Traffic light+Loophole': 'It was yellow, he says. A dark sort of yellow.',
    'Bus stop+Bus stop': 'You stand at one of them. The bus stops at the other.', 'Bus stop+Dandelion': 'It has been waiting longer than you.', 'Bus stop+Weekend': 'There is a bus on Sundays, it says. It does not say which Sundays.',
    'Bus stop+Burglar': 'He is waiting with a television under his arm. People move up a little.',
    'Sale+Sale': 'Half price, and then half price again. You ask if that makes it free.', 'Sale+Suit': 'It is two sizes too small, and you saved four hundred.', 'Sale+Burglar': 'Everything must go, it said. He took them at their word.',
    'Electricity bill+Electricity bill': 'One is for the electricity. The other is for sending you the first.', 'Electricity bill+Burglar': 'He took everything else.',
    'Politician+Drizzle': 'Somebody holds the umbrella. It covers one.', 'Politician+Idea': 'He remembers that idea, he says. He was against it.', 'Politician+Loophole': 'They pretend not to know each other.',
   
    'Camera+Camera': 'They take a picture of each other. Both come out stiff.', 'Camera+Police officer': 'Turn that off, he says. It is the best line in the film.', 'Camera+Pigeon': 'Sixty pictures of where it was a moment ago.', 'Camera+Café': 'He takes the ice cream from four sides. It was ice cream when he began.',
    'Camera+Phone': 'We are the same thing now, says the phone. The camera does not reply.', 'Camera+Saxophone': 'There is no sound in the picture. People lean closer to it all the same.',
    'CCTV+Burglar': 'He gives it his left side. Old habit.',
    'Journalist+Journalist': 'They interview each other. Neither of them answers.', 'Journalist+Police officer': 'No comment, he says. She has filled half a page with it.',
    'Tram+Tram': 'They meet at the same corner every ten minutes. They ring. That is all they get.', 'Tram+Car': 'It is parked on the rails. Forty people are looking for the owner.', 'Tram+Pensioner': 'Somebody ought to stand up. Everybody has found something to read.', 'Tram+Traffic light': 'It has a signal of its own. Nobody else has ever understood it.',
    'Square+Drizzle': 'It shines. For a moment it could be somewhere else.',
    'Roundabout+Roundabout': 'It is a figure of eight now. One man has been seen twice.', 'Roundabout+Taxi': 'Four times round. He wanted to be sure, he says.', 'Roundabout+Argument': 'Nine times round. It has stopped being about the exit.', 'Roundabout+Politician': 'He has promised to take the next exit.',
    'Headline+Dandelion': 'DANDELION OUT. It was a quiet day.',
    'Ticket machine+Tourist': 'It speaks eleven languages. He has pressed all of them.',
    'Car+Couple': 'Left, she says. Left. That was left.', 'Car+Sofa': 'It fits, if you leave the driver behind.', 'Car+Pigeon': 'It was washed this morning. The pigeon had been waiting for that.', 'Car+Flat battery': 'It coughs once. Somebody has to push, and it is not the owner.',
    'Wrong number+Wrong number': 'Each of them says that the other one rang. They are both annoyed.', 'Wrong number+Police officer': 'Now that you are on the line anyway, he says.',
    'Police officer+Police officer': 'They ask to see each other\'s papers.', 'Police officer+Saxophone': 'He asks whether you have permission to be that sad.', 'Police officer+Jogger': 'He was running, so the officer ran. It took four kilometres to clear up.', 'Police officer+Dark alley': 'He shines a light into it, says there is nobody there and walks on quickly.',
    'Police officer+Loophole': 'He reads it twice. He wishes you a good evening, slowly.',
    'Flat battery+Flat battery': 'Nothing, twice.', 'Flat battery+Helpline': 'You were number two.',
    'Espresso+Espresso': 'The wallpaper answers.', 'Espresso+Pensioner': 'She has painted the kitchen. It is ten past four.',
    'Helpline+Helpline': 'They have put each other on hold.', 'Helpline+Monday': 'They are closed on Mondays. You are told this after an hour.', 'Helpline+Pensioner': 'She has nothing to complain about. They ring her on Sundays now.',
    'Post office+Post office': 'Each has left the other a note to say it was out.',
    'Rush hour+Rush hour': 'Now it lasts six.',
    'Idea+Idea': 'It turns out to be the same one.', 'Idea+Boss': 'By lunchtime it was his.',
    'Roadworks+Roadworks': 'Ten men and two spades. The spades are leaning on each other.', 'Roadworks+Dandelion': 'They have dug round it. One of them gives it the last of his coffee.', 'Roadworks+Monday': 'Nobody has turned up. The barrier has it under control.',
    'Dark alley+Dark alley': 'You come out where you went in, and there is one more of you.', 'Dark alley+Couple': 'They thought they were alone in there.',
    'Election+Election': 'The posters are glued on top of each other. He has her nose now.', 'Election+Pigeon': 'It got four votes. It had not asked for any.',
    'Commuter+Weekend': 'He gets up at six, puts on his coat and stands in the hall.', 'Commuter+Saxophone': 'He lets one tram go. In eleven years he has never done that.', 'Commuter+Awkward silence': 'They have shared it for eleven years. It would be rude to break it now.',
    'Concert+Taxi': 'Two thousand people come out at once. There is one taxi, and it has just gone.', 'Concert+Awkward silence': 'At last somebody coughs. Everybody is grateful.',
    'Saxophone+Drizzle': 'You could not have ordered it better.', 'Saxophone+Pigeon': 'It nods all the way through, just behind the beat.', 'Saxophone+Goldfish': 'It has stopped going round. It has come up to the glass.', 'Saxophone+Burglar': 'He has put it back. There is no quiet way of carrying one.',
    'Burglar+Burglar': 'They bump into each other in your hall. Both say sorry.', 'Burglar+Sofa': 'He was only going to sit down for a moment. You find a blanket.', 'Burglar+Lap dog': 'It is showing him where the silver is.', 'Burglar+Flat-pack shelf': 'He had a look at it. He left it where it was.',
    'Burglar+Pensioner': 'She gave him waffles and asked him to look at a lamp.', 'Burglar+Suitcase': 'He packs it for you. He folds better than you do.', 'Burglar+Prison': 'They have kept his room.', 'Burglar+Monday': 'He has taken it. Nobody has asked for it back.',
    'Burglar+Loophole': 'He rings the bell now, and he has a card. It pays much better.',
    'Burglar alarm+Queue': 'Everybody jumps at once. They come down in the same order.',
    'Monday+Monday': 'Two in a row. Somebody ought to ring the police.', 'Monday+Park': 'One man with a briefcase. He has not told his wife yet.', 'Monday+Miracle': 'It is still Monday. There are limits.',
    
    'Loophole+Loophole': 'You look through it. On the other side a man and his accountant look back.', 'Loophole+Parking space': 'It is allowed in February, for lorries, going backwards.', 'Loophole+Prison': 'He was out before lunch. He held the door for the guard.',
    'Pigeon+Pigeon': 'They nod at each other until it gets dark.', 'Pigeon+Rat': 'They share the bread like two old gentlemen.', 'Pigeon+Lift': 'It is going to the ninth. It could have flown.', 'Pigeon+Tourist': 'He has one on his head. It is the best day of the whole trip.',
    'Pigeon+Sandwich': 'That was the sandwich. Now it wants to see the bag.',
    'Rat+Rat': 'There were two of them. That was a moment ago.', 'Rat+Lift': 'Everybody studies the numbers even harder.', 'Rat+Landlord': 'He has put it in the advert. Pets welcome.', 'Nightclub+Pensioner': 'She got in. She had the right shoes.', 'Tower block+Saxophone': 'Ninety families open their windows. Eighty-nine shut them again.',
    'Goldfish+Goldfish': 'They say hello. They say hello.', 'Goldfish+Television': 'Each of them thinks the other one is the programme.', 'Goldfish+Burst pipe': 'It is out in the hall, seeing the world.', 'Goldfish+Banker': 'They let the goldfish choose. It is doing better than he is.',
    'Boss+Boss': 'Each is waiting for the other to fetch the coffee.', 'Boss+Swivel chair': 'Round he goes. He thinks the door is shut.', 'Printer+Boss': 'It works the first time. It knows who he is.',
    'Escalator+Escalator': 'One goes up and one goes down. You pass somebody you once knew.',
    'Door+Allen key': 'Wrong hole. This one was made for something nearer the floor.',
    'Allen key+Allen key': 'That makes twelve.',
    'Door+Door': 'You open it, and there is a door.',
    'Consultant+Consultant': 'Each of them recommends the other.',
    'Doctor+Plumber': 'They both look at the pipe and say hm.',
    'Plumber+Plumber': 'Who did this, they ask, and point at each other.',
    'Paperwork+Paperwork': 'You put the two piles together. Something in the middle gives a sigh.',
    'Bankruptcy+Bankruptcy': 'They are holding each other up. Do not touch the table.',
    'Forgotten statue+Police officer': 'He asks for the name. Nobody knows. He writes that down.', 'Forgotten statue+Traffic warden': 'He has been standing there since 1911. It adds up.',
    'Blind date+Blind date': 'Four people, four red roses. They are all at the wrong table.',
    'Sofa+Sofa': 'Nobody will ever leave this room again.', 'Sofa+Remote control': 'It has gone back in.',
    'Television+Television': 'It is the same man on both. On the left one he is a little ahead.',
    'Drill+Drill': 'They have found each other through the wall.', 'Drill+Hangover': 'He starts at eight. He is in a wonderful mood.',
    'Hangover+Parade': 'It turns into your street.',
    'Weekend+Weekend': 'Four days off. On the third one you clean the oven.', 'Weekend+Sofa': 'It is Sunday evening. Where did it go?', 'Weekend+Blues': 'He feels fine, and there is no song in that.',
    'Graffiti+Graffiti': 'Somebody has corrected the spelling.',
    'Modern art+Moving box': 'One of them is art and the other is what it came in. Nobody dares to ask.', 'Gallery+Pensioner': 'Her grandchild could have made that, she says. It was her grandchild.',
    'Clue+Landlord': 'He looks at it, and then at his keys, and then he has to be going.', 'Clue+Street': 'There is only the one. It points across the street.', 'Clue+Doctor': 'It is a child\'s foot, she says. She looks again. She washes her hands twice.',
    'CCTV+Laundrette': 'At ten past three the soap leaves. You play it four times to be sure.',
    'Landlord+Rent': 'He counts it, and then he looks at the wallpaper as if you had done something.',
    'Barbecue+Stairwell': 'Nine windows are shut, one after the other.', 'Barbecue+Laundry': 'The shirts are dry. They smell of lunch.',
    'Stairwell+Sofa': 'It is stuck at the third floor. The people from the fourth have sat down on it.',
    'Student+Student': 'They have put together what they have. It is an onion.', 'Student+Restaurant': 'He reads the menu like a novel, closes it and thanks them.',
    'Couple+Couple': 'It was a lovely evening. They discuss the others all the way home.',
    'Pensioner+Pensioner': 'They are comparing operations. The one in the hat is winning.',
    'Jogger+Jogger': 'Both speed up a little. Neither would admit it.',
    'Accident+Politician': 'He was in neither car. He says so before anybody has asked.', 'Accident+Neighbour': 'He heard the bang from bed. He knows exactly what he saw.', 'Accident+Insurance': 'They have asked the lamp post for its version.',
    'Kebab+Kebab': 'The first one seemed like a good idea, too.',
    'Lottery ticket+Lottery ticket': 'Until Saturday you own two boats.',
    'Parking space+Bicycle': 'One bicycle, right in the middle.',
    'Gym+Sofa': 'It is the most popular machine they have.',
    'Sick day+Colleague': 'You meet him at the beach. Neither of you will ever mention it.',
    'Awkward silence+Awkward silence': 'Nobody mentions it.',
    'Old magazine+Old magazine': 'The crossword is half done in both of them, in the same hand.',
    'Photo+Photo': 'The same three people, forty years apart. One of them has not changed at all.',
    'Wish+Wish': 'One wished for sun and one for rain. They got a Tuesday.',
    'Insurance+Miracle': 'Acts of God are not covered. This looks like one of his.',
    'Free parking+Car': 'It drives in. The owner goes everywhere by bus from now on.', 'Free parking+Free parking': 'Two of them, side by side. Nobody believes you.'
  },
  DEEDS: [
    ['Big city', 'Your first sale here. Nobody said hello.', S => S.sales >= 1],
    ['Good morning', 'Monday, drizzle, a delay, the rush hour and cold coffee. It is not nine yet.', S => has(S, 'Monday', 'Drizzle', 'Delay', 'Rush hour', 'Cold coffee')],
    ['Productivity', 'Two meetings, a paper jam and overtime. Nothing was made.', S => has(S, 'Meeting', 'Another meeting', 'Paper jam', 'Overtime')],
    ['Balanced diet', 'A hot dog, a kebab, a takeaway, a sandwich and popcorn. You do not own a plate.', S => has(S, 'Hot dog', 'Kebab', 'Takeaway', 'Sandwich', 'Popcorn')],
    ['Season ticket', 'Tram, bus, taxi, bicycle and underground. You have not moved.', S => has(S, 'Tram', 'Bus', 'Taxi', 'Bicycle', 'Underground')],
    ['Early night', 'A nightclub, a cocktail, a kebab and a taxi. And then the hangover.', S => has(S, 'Nightclub', 'Cocktail', 'Kebab', 'Taxi', 'Hangover')],
    ['A love story', 'A blind date, a couple, a sofa, a shelf, and then a moving box.', S => has(S, 'Blind date', 'Couple', 'Sofa', 'Flat-pack shelf', 'Moving box')],
    ['Back to normal', 'A scandal, a headline, an election and an apology. On Thursday it starts again.', S => has(S, 'Scandal', 'Headline', 'Election', 'Apology')],
    ['Follow the money', 'A robbery, a bribe, forty degrees in the wash and a mountain far away.', S => has(S, 'Bank robbery', 'Bribe', 'Laundered money', 'Numbered account')],
    ['Gerd', 'You sold Knut a pigeon. It was already his.', S => S.folk.knut.bag.includes('Pigeon')],
    ['Age limit', 'You sold a drink to an eleven-year-old. He has sold it on.', S => ['Beer', 'Cocktail'].some(x => S.folk.milo.bag.includes(x))],
    ['Under new management', 'You sold Milo a bank. It opens after school.', S => S.folk.milo.bag.includes('Bank')],
    ['Exclusive', 'You sold Ingrid a scandal. On Friday you were in it.', S => S.folk.ingrid.bag.includes('Scandal')],
    ['The third floor answers', 'You sold Mrs Lie a drill. She begins at six.', S => S.folk.fru_lie.bag.includes('Drill')],
    ['Reinforcements', 'You sold Berit another traffic warden. By noon they had fined each other.', S => S.folk.berit.bag.includes('Traffic warden')],
    ['The back seat', 'You sold Osman a taxi driver. Now he knows what it is like.', S => S.folk.osman.bag.includes('Taxi driver')],
    ['Second opinion', 'You sold a consultant to a consultant. Both have sent you a bill.', S => S.folk.stian.bag.includes('Consultant')],
    ['Is there a doctor here', 'You sold Frida a doctor. They compared diplomas. Frida\'s is longer.', S => S.folk.frida.bag.includes('Doctor')],
    ['The man they sent for', 'You sold Bosse a sign that says out of order. He asked for ten more.', S => S.folk.bosse.bag.includes('Out of order')],
    ['A letter for the fourth floor', 'You sold Nadia a complaint. It was about Nadia.', S => S.folk.nadia.bag.includes('Complaint')],
    ['Healthy living', 'You sold Tariq a gym. He keeps onions in it.', S => S.folk.tariq.bag.includes('Gym')],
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
    ['Keep the change', 'You sold somebody a tip. They did not leave one.', S => S.sold.Tip],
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
  ['', 'The air is warm. It smells of wet umbrellas, small change and the insides of pockets. A long way off there is lift music.'],
  ['', 'You count the steps on the way down. Twelve. You have counted them before, under another floor.', { hold: 1500 }]
],
HATCH: [
  [S => S.low.open, ['Twelve steps. They have started to queue down there.', 'You leave the lid ajar. It seems rude not to.']],
  [S => S.got['Allen key'], ['The hole in the lid has six sides. You own something with six sides. You have never known what it was for.', 'You look at the lid. You look at the shelf. Somebody underneath coughs.']],
  [S => S.sales > 40, ['You knock. A voice says that it is occupied.', 'Somebody down there is reading out numbers, very slowly. You have not been given one.', 'When you stand on the lid it is quiet. When you step off, it rattles.']],
  [() => 1, ['At home this was a wooden hatch. Here it is cast iron, and the city has screwed it down.', 'It will not move. In the middle of the lid there is a small hole with six sides.', 'A tram goes past. The lid hums for some time afterwards.']]
],
DOWN: {
  first: 'Everything this city has lost is down here. There is a counter with nobody behind it, a hole and a rope. The lost things talk. Tie on what one of them was last seen with, and it will take hold.',
  beam: 'Last seen with whom?',
  quiet: 'Nobody down here recognises anything you own. Come back when you have more.',
  none: ['It comes up again. Somebody has tied a number to it.', 'It was turned over, searched for a name and sent back.', 'There was a small tug. That was the underground going past.', 'Nothing. Far down, a voice says next.', 'You hear it being passed from hand to hand. Then it is passed all the way back.', 'It has been put back on the rope very neatly, like a coat that did not fit.', 'That is a nice one, says somebody down there. It is not mine.', 'Down below somebody clears his throat. That is all.', 'It comes up with a scarf round it. Somebody thought it looked cold.', 'They let it hang. You have a feeling that there was a form for this.', 'They held it up to the light, what there is of it down there.', 'It goes quiet down there, the way it does in a lift.'],
  again: ['They have seen that one. They were quite clear about it.', "It has been down there once already. It still smells of other people's coats."],
  up: ['Something has taken hold.', 'Somebody down there says: mine.']
},
LOST: {
  'The plot': ['It was dark, and she asked who the man in the coat was. He told her, and then he had lost me too.', ['Film', 'Cinema', 'Television']],
  "Somebody's patience": ['He was number forty-one and the music was nice. I left him at number thirty-eight.', ['Helpline', 'Lift music', 'Waiting room']],
  'The thirteenth floor': ['They count twelve, and then they count fourteen. We can hear them going past.', ['Lift', 'Skyscraper', 'Hotel']],
  'The right exit': ['He has driven past me every ten seconds since April. We have started to wave.', ['Roundabout', 'Motorway']],
  'The third thing': ['He went in for three things. He came out with two of them, and a tent.', ['Supermarket', 'Corner shop']],
  'A whole afternoon': ['The sun was out. Nine people went in to agree on something, and the blinds were pulled down.', ['Meeting', 'Another meeting', 'Committee']],
  'The deposit': ['He was to get me back the day he moved out. Then they found one small hole in the wall.', ['Drill', 'Landlord', 'Flat', 'Rent', 'Moving box']],
  'The last digit': ['She wrote eight of us on his hand, and then they danced. In the morning he rang somebody else.', ['Wrong number', 'Dance', 'Nightclub']],
  'The empty seat': ['At half past eight there was one of me left. You take it. No, you. They both stood the whole way.', ['Rush hour', 'Commuter', 'Bus', 'Underground']],
  'One percent': ['He said: there is one thing I have never told you. Then I ran out.', ['Phone', 'Flat battery']],
  'The stream': ['I ran through here first. Then they put a hard black lid on me, and now everybody walks on it.', ['Asphalt', 'Street', 'Square']],
  'A clean conscience': ['It was a thick brown envelope. He needed both hands for it, so he put me down.', ['Bribe', 'Laundered money', 'Numbered account']],
  'The good intentions': ['From the first of January he ran every single morning. On the ninth something smelled of butter.', ['Croissant', 'Jogger', 'Gym']],
  "That man's name": ['They have worked side by side for eight years. They talk about the weather. It is too late to ask.', ['Small talk', 'Colleague', 'Office', 'Coffee machine']],

  'A sense of humour': ['She had me until her first day in uniform. A man told her he would only be two minutes.', ['Fine', 'Parking space', 'Parking meter', 'Traffic warden'], 'berit',
    'Ha. Was that me? I will have to report it.',
    'The oldest fine in our archive is from the winter of 1888. A man in a hood sat on the roof across the street all night, bent over a cold chimney, breathing into it. Asked for his name, he said Nobody. It is still unpaid.'],
  'The short cut': ['Four minutes faster, he always said, and turned in where it was darkest. One day there was a sign.', ['Dark alley', 'Taxi', 'Taxi driver'], 'osman',
    'Four minutes a night, for ten years. That is ten days. I could have spent them in bed.',
    'With the licence I got a log book from the time of the horses. Winter 1888, one man in a hood, from that shop to the harbour. The horse did not notice him get in. He asked how long five minutes is. The driver said it depends who is waiting.'],
  'The meaning of life': ['She had written all of me on a napkin. Then a customer needed somewhere to put his cup.', ['Coffee', 'Café', 'Cold coffee', 'Espresso'], 'frida',
    'That is my handwriting. I was so close. He wanted it with oat milk.',
    'My doctorate was about the sign on the black shop. Four hundred pages on which name wore off in front of "& Sundry". The week after, somebody examined the wood. There has never been a name there. I still got top marks. Nobody had read it.'],
  "An honest day's work": ['He tried me once, one summer, in a hole in the road. He still brings it up at dinners.', ['Roadworks', 'Pothole'], 'stian',
    'Oh. It is heavier than I remember. Is there somebody who could hold it for me?',
    'I have been through the books of the black shop. Open for one day in 1888. Eleven customers, eleven refunds, all for black marks. No costs since then, and not one complaint. I use it as an example. It is the best run shop in the street.'],
  'The second shoe': ['The first of us hit the floor at half past ten. She has been lying under it since, waiting for me.', ['Neighbour', 'Tower block'], 'fru_lie',
    'There. Thank you. That was number two. Now I can go to sleep. I have been lying ready since the spring.',
    'The pipe in my bathroom goes down past the black shop. Every night somebody in there unwraps a cake of soap, very slowly, sniffs at it and wraps it up again. I have never once heard the tap. I do not call that washing.'],
  'The urgent message': ['I was tied to a leg, and there was a war on. Then a man in the park opened a paper bag.', ['Pigeon', 'Park', 'Bench', 'Crumbs'], 'knut',
    'He reads it aloud. Send help before Thursday. The pigeon on his hat has found something interesting on the ceiling.',
    'The pigeons sit on the chimney of the black shop all winter. It is warm, and there has never been any smoke. One of them fell down it once. In the evening it sat on the step. Somebody had tried to wipe it clean, and only made it worse.'],
  'The punchline': ['He had got as far as the horse asking for the bill. Then he was asked about the onions.', ['Hot dog', 'Kebab', 'Food truck', 'Sausage'], 'tariq',
    'And the waiter says: your wife has paid. That was it. Nine years I have stood here with my mouth open, and it is not even good.',
    'Some winter nights it says on the glass over there: ONE. NO WHITE SAUCE. I put it on the step. In the morning it is back, cold, with a black coin on top and fingerprints all the way round. Not one bite. I have tried with less onion.'],
  'The school bag': ['He put me down to sell a man the place in front of him. It went so well that he forgot me.', ['Queue', 'Ticket machine', 'Post office'], 'milo',
    'There is a banana in here from when I was eight. What am I offered?',
    'The writing on the black window is exactly as high up as I can reach. I have checked. So he is eleven, and he should come and work for me. Gran says it was exactly as high up when she was eleven.'],
  'The true story': ['She had me ready for the front page. Then a famous man was seen without his hat.', ['Celebrity', 'Headline', 'Journalist'], 'ingrid',
    'It is all here. The names, the dates, the money. They printed the hat. It was a nice hat.',
    'In 1888 eleven people came out of that shop on one day, each with one black hand. The paper said it was a gang. They all swore that they had only shaken hands with the shopkeeper. I have been looking for that gang for nineteen years.'],
  'The boiler room key': ['He stood at the bottom of the stairs and tried two hundred of us. Then he hung up a note.', ['Out of order', 'Stairwell', 'Door'], 'bosse',
    'Say nothing to the tenants. I have told them since October that cold water is good for the skin.',
    "The chimney sweep's old book hangs in there. Winter 1888, the empty shop: chimney quite clean. Small black footprints from the fireplace to the counter, none the other way. Somebody had done his job for him. That has never happened to me."],
  'The blue note': ['She closed her eyes and played her way up to me. Then somebody below found the broom.', ['Saxophone', 'Jazz', 'Blues'], 'nadia',
    'There you are. I have been playing round you for six years. They call it my style.',
    'When I play at night, somebody in the black shop hums along. Always the same few bars, low and a bit cross, the sort of thing that goes under a tune. It sounds like somebody who has come to a rehearsal, and the other three are late.'],
  'The whole truth': ['He was going to tell me before the election. Afterwards he told a shorter one.', ['Politician', 'Election', 'Lie'], 'ragnhild',
    'Thirty-four years on the bench, and I never saw it once. May I hold it?',
    'The finest excuse in the city hangs on that door. Back in 5 minutes. I took a magnifying glass to it. No pen has touched it. The ink was blown into place, letter by letter. A man who takes such trouble means it. I would have let him off.'],
  'The 8.14': ['He bent down to tie his shoelace. I was on time that day.', ['Bus stop', 'Tram'], 'thorvald',
    'That was a fine tram. I saw the back of it. But I cannot leave now. The next one is due.',
    'You get to know the others who wait. In the black window somebody wipes a hole the size of an eye, looks up and down the street, and blackens it again. Every five minutes, day and night. I suppose we are waiting for the same tram.'],
  'The masterpiece': ['I took her four years. The cleaner had me out of there in two minutes.', ['Rubbish', 'Modern art', 'Artist', 'Gallery'], 'vilde',
    'She walks round it for a long time. "No," she says. "It was better in the bin."',
    'That window is the best picture in the city. When the sun is low you can see what is under the black. COME IN, written with a finger and blacked out again, thousands of times. I have asked everywhere who it is by. Nobody knows.'],

  'The opening day': ['The shutters went up. Everybody pushed to get in, and everything was new. I was over by noon.', ['Crowd', 'Sale']],
  'The first handshake': ['I went across the counter, and it was going so well. Then she looked at her white glove.', ['Complaint', 'Laundry', 'Laundrette', 'Washing machine']],
  'A goodnight': ['Everybody in this street gets one of me, late, under the lamp. There is one door that never has.', ['Street lamp', 'Couple', 'Blind date']],
  'The goodbye': ['He did not know how to say me. He stood there for a while, and then he said he would be right back.', ['Promise', 'Excuse', 'Delay']]
},
DEEP: ['The opening day', 'The first handshake', 'A goodnight', 'The goodbye'],
LINES: {
  Landlord: [[S => S.sib.city >= 4, 'Has found the key. He would like the rent from 1888.']],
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
  'Flat battery': [[S => S.got['One percent'], 'One percent. He rang her, and he got to the end of the sentence.']],
  Bus: [[S => S.got['The empty seat'], 'Somebody sat down next to somebody. It went fine.']],
  Street: [[S => S.got['The stream'], 'If you lie down on it at night, you can hear the water. People will ask if you are ill.']],
  Bribe: [[S => S.got['A clean conscience'], 'He counted it twice, and then he sent it back.']],
  Gym: [[S => S.got['The good intentions'], 'He came back, on a Tuesday in March. He told nobody.']],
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
{ name: 'The city', short: 'City', to: 'the city', from: 'the city', FIRST: ['osman', 'light'],
  TOW: { from: 'home', need: 60, cost: 500, say: 'Two days by rope. He says it smells of sausage and never lies down.' },
  // what will do on the doorstep of the black shop: something dark, something white, something of your own
  LEAVE: [['Coffee', 'Espresso', 'Cold coffee', 'Asphalt', 'Dark alley', 'Power cut', 'Rat', 'Flat battery', 'Old record', 'Pothole', 'Lost umbrella', 'Hangover', 'Monday', 'Blues', 'Suit', 'Getaway car'], ['Form', 'Paperwork', 'Laundry', 'Invoice', 'Contract', 'Washing machine', 'Paper jam', 'Permit', 'Laundrette', 'Laundered money', 'Small print'], ['Mud'], null],
  // where things stand on the land: pavement 92, road below 80, lawn 60 to 100 between 990 and 1170, canal below 70 from 1190
  SHOPAT: [720, 40], PLOTS: [[800, 92, 54], [642, 92, 54], [852, 92, 54], [590, 92, 54], [904, 92, 54], [538, 92, 54], [956, 92, 54], [486, 92, 54], [434, 92, 54], [1206, 92, 54], [382, 92, 54], [1258, 92, 54], [330, 92, 54], [278, 92, 54]] }
));
