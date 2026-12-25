# Handover: Mud and Sundry

Spoilers below. Undiscovered things, recipes, deeds and story endings are not named in conversation unless somebody asks for them.

No file, commit or page says who the game is made for, or who or what has made it.

## What it is

A discovery game for the phone in the family of Little Alchemy, with a shop around it. Three rules decide most design questions:

1. Every failed mix teaches something.
2. Every discovery is useful to somebody.
3. What you sell comes back to bite you.

The player must never see how much there is: no totals, no empty slots, no names of things not yet found. Crates are sealed, deeds appear only once done, and a family's button shows the first thing found in it.

## Files

| File | Holds |
| --- | --- |
| `data.js` | All content: things, recipes, requests, aftermaths, people, stories, riddles, events, deeds, icon prompts |
| `places.js` | What a place is, how one is added (`grow`), and which are open to the player (`READY`) |
| `kin.js` | The closed shops in the other places, the evening after all three, and what is below the twelfth step |
| `city.js`, `sea.js`, `night.js` | One place each: things, recipes, people, stories, riddles, texts, lost things, where things stand on the land |
| `finds.js` | What cannot be mixed: things out of the ground, things people bring home, what the bench makes of them, and all the words and prices for it |
| `asks.js` | What the people of the village come and ask for besides what is in `data.js`: in their own words, about what goes on that week, small jobs, and the second half of every story |
| `city-asks.js`, `sea-asks.js`, `night-asks.js` | The same for the other three places. They come after `asks.js`, and are only loaded together with their place |
| `engine.js` | All rules. No drawing. Every action changes the save `S` and returns what happened |
| `below.js` | All content of the hidden half: cellar, lost things, Nobody, small secrets, dates, special miss lines, greetings after the ending |
| `art.js` | Icon lookup, painted faces and figures, houses, stand-in shapes, the list of pictures (`SCENES`, `FIGSHEET`, `FACESHEET`) |
| `view.js`, `view.css` | The land on the village page: where each thing stands and what it says when tapped. The city, the sea and the night have a `VIEW` of their own in the place file |
| `game.js` | Screen, touch, sound, saving, icon sheet loader. Shares what others need through `window.__game` (`G`) |
| `stage.js`, `stage.css` | What happens on top of the shop: shutters, tune, weather, cellar, scenes, ending, small secrets |
| `roam.js`, `places.css` | Everything that only happens in other places: the rope, the trunk, the one-thing ways, the doorstep and its three touch games |
| `yard.js`, `yard.css` | The page Out the back: the pit, the bench and the road |
| `works.js`, `works.css` | The page The works in the city: the manual, the wire, the exchange and the minutes. The page with a question (`page`) is used in all three places |
| `paper.js`, `paper.css` | The paper at sea: the boats, the pencil line, the harbours, the wireless, the cable |
| `street.js`, `street.css` | The street in the night: the windows, the wheel, what goes over the church, who minds whom, the shift book. Also the wheel at the lamp over the shelf (`G.dimWheel`) |
| `helper.js` | The last hours: all the words and tables (`HELP`). The rules are `HELPER` in `engine.js` |
| `cord.js`, `cord.css` | The last hours on the screen: the bulb and the cord, the page with four holes, the push, the fourteen seconds, the five minutes, the way down to the old shop, No, the lid |
| `wide.css` | Everything that is wider than a phone held upright. Comes last of the stylesheets, and its rules begin with `#app` because the styles in the body of `index.html` come after it. See Look |
| `index.html` | Markup and the shop's CSS |
| `sw.js`, `manifest.webmanifest` | Offline play and home screen install. A new picture must be added to `FILES` in `sw.js`. Scripts and stylesheets are taken from `index.html` by `tools/stamp.js` |
| `icons/sheet1-8.webp`, `icons/sheet9-16.webp` | Built icons of the village and of the city, 8 by 4 cells of 176 px, in the order of the lists in `data.js` and `city.js` |
| `icons/finds.webp`, `icons/more.webp` | The 32 finds, in the order of `FINDS` in `finds.js`, and the ones that came later. The first cell of `more` is the old moped |
| `icons/grown.webp` | Six buildings the village puts up, in the order of `GROWN` in `view.js` |
| `icons/figures.webp` | 32 figures and props for the scenes, in the order of `FIGS` in `art.js` |
| `icons/faces.webp` | The villagers, 16 calm and the same 16 cross, in the order of `PEOPLE` |
| `icons/share.jpg` | What a link to the game shows in a message, 1200 by 630. A photograph of the real shutters, made by the browser at 800 by 420 with a scale of 1.5 and the button and the purse hidden. Take a new one when the shutters change |
| `fonts/` | The three typefaces, cut down to latin letters, with their licences. Bowlby One has no ext file because it has no such letters. A new typeface needs a file here, an `@font-face` in `index.html` and a name in `FONTS` in `sw.js` |
| `scenes/` | Big pictures: the closed shop, the cellar, the last picture, the two strips of land, the five bands of earth, the workbench and the ruins |
| `art/` | The painted originals, and `PROMPTS.md` with the prompts they were painted from |
| `VOICE.md` | How the game talks. Four lists of habits that give a machine away, measured in this very game, and what to do instead. It rules over every older note about the voice. Read it before writing a single line |
| `BRIEF.md` | What has been ordered, line by line. Nothing is handed over before somebody who has not made it has ticked every line |
| `STORY.md` | The plan for the rest of the story and the ways to find what cannot be mixed. Gives away everything. Nothing in it is built before it has been approved |
| `tools/`, `tests/` | See Commands |

The scripts are plain scripts that share globals and load in the order data, below, places, kin, city, sea, night, finds, asks, helper, engine, art, view, game, stage, roam, yard, works, street, paper, cord. The place files must come before `finds.js`, which takes in their errands and the pairs that only make you wonder. A name may only be used once across all of them: `check.js` says so if it is not. Everything up to engine also loads in Node (`require('./engine.js')` brings the rest).

## Commands

    python3 -m http.server 8000      run it
    node tools/stamp.js              after every change to a script or a stylesheet, before anything else
    node tools/check.js              content check, instant
    node tools/talk.js               looks for answers that cannot follow from what was asked and given. check.js runs it too
    node tools/talk.js home 40       prints 40 whole conversations, to be read. `sea trouble 20` and `night Spell` narrow it down
    node tools/night.js              the rules of the street, one by one, instant
    node tools/last.js               the last hours rule by rule, and six people who play them to both endings, half a minute
    node tools/last.js --save two    prints a shop at that point of them, for `__game.load` in the browser. The names are in `STAGES`
    node tools/sim.js                a bot plays 12 full games, cellar and ending too, about a minute
    node tools/sim.js 4              the same with 4 games. Run three at once to finish sooner
    node tools/sim.js blind          the same, plus a bot that ignores clues. Slow, minutes
    python3 tests/play.py            browser test with touch, needs Playwright. CHROMIUM=path picks the browser
    python3 tests/play.py shop       one part of it. The others are `asks`, `read`, `shelf`, `cellar`, `yard`, `way`, `calm`, `city`, `sea`, `paper`, `cable`, `debt`, `night`, `street`, `sky`, `ring`, `thumb`, `small`, `twice` and `feel`. Run four at once, but `ring` alone: it takes a minute and a half
    python3 tests/play.py last       the last hours. The other parts of them are `tow`, `stones`, `chairs`, `push`, `taps`, `five`, `room` and `eyes`. Without a name none of them run
    node tools/sim.js 4 city         the bot in another place
    node tools/voice.js              measures the habits in VOICE.md: how many lines end on a short punch, and so on
    node tools/bulk.js               writes the picture orders, five pictures each, to art/bulk/. With a name (`sea-1`, `night-2`) only that one
    node tools/bulk.js left          everything that is not painted yet, in one order, `art/bulk/left.txt`, and which pictures to attach. A picture counts as painted when its original lies in `art/`
    python3 tools/icons.py art/sheet9.png 9     cut a new sheet
    python3 tools/icons.py art/sheet9.png 9 --plain 0,8,24,31 --swap 22:3          the city, as it was cut
    python3 tools/icons.py art/sheet10.png 10 --plain 2,14,24,25,31
    python3 tools/icons.py art/sheet11.png 11 --purple 22 --keep 22
    python3 tools/icons.py art/sheet12.png 12 --purple 24 --plain 0,15,20,25
    python3 tools/icons.py art/sheet13.png 13 --plain 29 --glow 2 --swap 25:0,14:2
    python3 tools/icons.py art/sheet14.png 14 --plain 9,28 --swap 9:1 --without 384,256,392,512
    python3 tools/icons.py art/sheet4.png 4 --plain 18        the only one of the village that has been cut again
    python3 tools/icons.py art/sheet15.png 15 --purple 10
    python3 tools/icons.py art/sheet16.png 16 --plain 26 --swap 2:4
    python3 tools/icons.py art/sheet17.png 17 --purple 19 --plain 22,31       and the sea
    python3 tools/icons.py art/sheet18.png 18 --purple 11
    python3 tools/icons.py art/sheet19.png 19 --purple 1,26 --plain 6,25
    python3 tools/icons.py art/sheet20.png 20
    python3 tools/icons.py art/sheet21.png 21 --glow 1 --plain 4,6,11,15,16,17,18,22,25 --mist 18
    python3 tools/icons.py art/sheet22.png 22 --plain 7,9,14,24,27,31
    python3 tools/icons.py art/sheet23.png 23        and the same for 24
    python3 tools/icons.py art/sheet25.png 25 --glow 2,15,29        the first of the night
    python3 tools/icons.py art/sheet26.png 26
    python3 tools/icons.py art/sheet27.png 27 --purple 17 --plain 23
    python3 tools/icons.py art/sheet28.png 28 --purple 12,14,23,26,29 --plain 9,18,20,24,30,31
    python3 tools/icons.py art/sheet29.png 29
    python3 tools/icons.py art/sheet30.png 30 --purple 9,30,31 --glow 12 --plain 5,6,8,15,25,29 --mist 19
    python3 tools/icons.py art/sheet31.png 31 --glow 13 --plain 0,8,9,18,21,26,31
    python3 tools/icons.py art/sheet32.png 32 --glow 3 --halo 12 --plain 13,15,28        --halo: green light on the ground fades out
    python3 tools/icons.py art/last.png --grid 4x2 --cell 256 --row --out icons/last.webp        the bulbs of the last hours
    python3 tools/icons.py art/faces-night.png 0 --out icons/faces-night.webp --purple 14,30
    python3 tools/icons.py art/again.png 0 --out icons/again.webp --purple 12,14,28,29 --plain 8,26 --without 1030,280,1078,311
    python3 tools/icons.py art/mend1.png --grid 4x3 --into 26:2,21:15,4:19,28:22,31:17,30:12,17:22,21:18,30:19,32:12,30:9,27:7
    python3 tools/icons.py art/mend2.png --grid 4x3 --into 14:28,31:18,4:1,4:18,4:17,3:15,7:23,6:28,30:31,31:15,again:12,again:19
    python3 tools/icons.py art/goat.png --grid 1x1 --into more:0        one picture for one icon
    python3 tools/icons.py art/lying-night.png --grid 4x2 --cell 352 --out scenes/lying_night.webp
    python3 tools/icons.py art/boats.png --grid 4x2 --row --out icons/boats.webp
    python3 tools/icons.py art/faces.png 0 --out icons/faces.webp --purple 6,22
    python3 tools/scene.py land art/land.png    cut the land. Any other name shrinks a full picture into scenes/
    python3 tools/scene.py ground art/ground.png      the five bands of earth
    python3 tools/scene.py grown art/land-home.png    cut out what differs from art/land.png, into icons/grown.webp

**Stamps.** Every script and stylesheet has a mark in its address (`paper.js?v=1a2b3c4d`), made from what is in it. `tools/stamp.js` writes the marks into `index.html` and `sw.js`, and `check.js` fails if it was forgotten. Without them a phone on a slow line can run a new page with an old engine after an update: that happened once, with a dead sign and a crate that opened without showing what was in it. The save was never touched. The pictures have the same marks, wherever they are named: with one, `hosting/nginx.conf` and the worker let the browser keep a picture without asking about it again. So write a new picture down by its plain name (`icons/sheet9.webp`), run `stamp.js`, and never put a name together in code.

**Half an update.** The worker in `sw.js` fetches all of the code before it takes the page that asks for it, and gives out a page only when every script it names is in the copy. So a line that goes in the middle leaves the old shop, whole, and never a new page with old rules (`update` in `play.py thumb`). `check.js` fails when a file that `sw.js` or the page names is missing, is not in the `Dockerfile`, or comes from somebody else.

`check.js` also fails when a customer asks for something in more than 128 letters, when a person lacks a line for a tag, when a small job names a thing that is not in the village, when a voice in the cellar needs more than 130, when `street.js` or `paper.js` reads a line that is not in the tables, and when a name is used twice.

`play.py thumb` and `play.py small` hold everything that has been wrong once at sea and in the night: small screens, two fingers at once, and a page that goes away in the middle of a big moment. Put the next one there too. `play.py read` opens every page in light and dark and fails when a text cannot be told from what lies behind it. `play.py twice` is about people who tap too fast, come back later or have two shops. `play.py feel` is about what must not give way when something is picked up, the buttons at the bottom, and folding the shop away and out again. `play.py asks` is about the requests, and also holds every one of them up in a bubble on the smallest phone.

Run `check.js` after any change to `data.js`, `sim.js` after changing recipes, prices or clues, and `play.py` after touching anything on screen.

## How it plays

- **Mixing.** Tap two things, or hold one for 210 ms and drag it. A hit gives coins that grow with the streak. A miss costs each customer one point of patience and gives a clue.
- **Clues.** First the family the thing reacts with (`S.clue`). After two misses inside that family, also the first letter (`S.hint`). When the answer is the thing itself the clue says "another one just like it" instead of a letter. A clue shows the family's picture, which is the first thing found in it, and players take the picture for the answer. So when that thing is wrong (`wrong`) the picture is struck out and the clue says "Air won't do". While a thing is held, everything its clue could mean is yellow on the shelf (`could`), and a mix that follows a clue is answered about that clue. This is what keeps 224 things playable.
- **Less scrolling.** The arrow beside the families folds the shop away (`fold` in `game.js`, class `fold`): the shelf gets the screen, the customers look in at the top, a white bubble means a request nobody has read, and the first tap on them reads it out in the tray. Keep, a tag that hangs on the edge of the tray under the thing you hold, leaves it there so that every tap tries another thing with it, and what was tried with it already sinks below the line. After a miss both things stay faintly in the tray and can be picked up there. Nothing on the shelf moves between two taps, only when Keep is pressed. A screen under 600 px in height starts folded once there are 24 things, until somebody has touched the arrow.
- **How hard a request is.** Counted in exact mixes from the shelf (`reach`): 0, 1 or 2, never more. The first three sales ask only for what is on the shelf, then up to one mix away, and up to two once there are 24 things. At most one or two of the three customers need something that is not on the shelf. From the twentieth sale some ask for two tags at once (`v.also`, `ALSO`) and pay double.
- **Customers.** Three at a time. Each has a tag such as `warm`, and any thing with that tag works. First sale of a thing pays double, repeats pay less. Each villager loves one tag (double) and hates one (half). The game reveals that only after a sale that shows it.
- **A wrong thing is put back.** Offer somebody something they do not want, and your hand is empty again, also when you had pressed Keep or it had just been mixed. What they answered stays in the tray. Before, the next thing you picked up was mixed with the wrong one.
- **Nobody says the same thing twice** before everything else that fits has been said (`unsaid`, `mark`, `S.heard`). The village has about 1,300 lines. In 400 customers 370 say something new, and the rest are stories that are still waiting for what they need.
- **In their own words** (`PLEAS` in `asks.js`). Two lines for each person and tag that nobody else could have said. They come first, four times in five, until both have been said. While something goes on in the village, a stranger's line about that (`SEASON`).
- **Small jobs** (`JOBS`). Nine for each person, from the third sale. No tag: a problem, and a list of everything a sensible person would try. The first wrong thing gets a hint, and then it can be heard again by tapping them with empty hands. The list has to be generous: when a reader says something sensible that is not on it, put it on. Jobs are remembered by person and number (`S.jobs`), so only add at the end of somebody's list.
- **What they say when they get it.** `SAY.ok`, `first`, `far`, `love` and `hate` are drawn blind: whoever says the line may have asked for the thing by name, and it may be a soup or a volcano. So they are only about the money, the errand and the way home, and never about surprise or what the thing is like. Somebody asked for trouble once, got it, and said they would never have thought of that. When a thing will do but an ordinary person would laugh, there is a line for just that thing and purpose in `STRETCH`, said the first time. A thing that would not do the job does not have the tag.
- **Aftermath.** A sale has an 80 percent chance of bringing the villager back with a problem the thing caused (`AFTER`, `AFTER2`, and five more for each tag in `AFTERS`). A fifth value in a row is the things it is nonsense for, and a sixth is the only ones it is about: no tooth gets stuck in a cider, and only somebody with legs comes to stay (`follows` in `engine.js`). Fire can burn the house down (`f.home`), and selling them something with `shelter` later rebuilds it.
- **Stories.** Fourteen villagers, three requests each (`STORIES`), then a rest, and three more with another ending (`end2`). A request only comes up when the shelf can answer it within two mixes. Jonas's second half answers what Old Tore's asks, so it waits for it (`waits`).
- **Asked again in other words.** Whoever had to leave in the middle of their story says it another way the next time (`again` in `STORIES`, one line for each step). A small job that was not solved waits 30 sales (`S.seen['job ' + id]`).
- **Whoever has just been in stays away for a while** (`rest`), and an errand that cannot be done yet waits 14 sales and then says it another way (`more` in `ERRANDS`). One person used to come back 31 times in 200 customers with the same sentence.
- **The stranger.** Riddles with one answer, from the ninth sale.
- **Village events.** From the twelfth sale, one tag fetches double for seven sales (`EVENTS`).
- **Crates.** Nine, always in the order of `CRATES`. Rumours give one working pair for coins, so nobody can get stuck. Every rumour makes the next one dearer, up to four times the price, and a discovery of your own brings it down again (`S.rum`, `S.told`). While the captain wants to tow and has no engine, every rumour leads towards it (`lacking`).
- **The counter can always be served.** One of the three at least wants something that is on the shelf (`must`). The bot counts how long nobody can be helped, and it is 0.
- **A fourth value in a row of `AFTER`** and the table `EITHER` say which other tag will do as well, for a line where a sensible person hesitates between two.
- **Ending.** The Philosopher's stone. The shop stays open afterwards.

**How content is tested.** Every line had been read and found fine, one at a time, by readers who write the way it was written. They will say yes to nearly anything when they are asked whether it is clear, or whether it makes sense. So:

1. Read the whole exchange and never the line alone: what was asked, what was handed over, what was said to it, what came of it (`tools/talk.js`).
2. Say in plain words what would really happen, with these very things. If the reason needs the word because twice, it does not hold.
3. Never ask for a verdict. Ask for the worst tenth of the pile, in order, with the reason and a mend for each, and set a least number.
4. Go through every thing that is accepted for a request, and not just the one the line was written for.

**A wish can have a list of its own.** The parts of the city, the windows in the night and the harbours ask for a purpose, and that let in too much: electricity for a street lamp, a night light to sit with somebody ill. So a row in `QUARTERS`, `POSTS` or `HARBOURS` can have `only` (these and nothing else, and then the page does not name the purpose either) or `not` (the purpose, but not these), and a harbour `only2` for what it asks for the second time. `willDo` in `engine.js` is the one place that decides, and the pages use it too. What they complain about afterwards has its list as the fourth value of the row in `bad`. `check.js` wants at least three things that will do in an `only`, and six otherwise.

What is still measured on somebody who has not seen it: which of the 21 tags does this line want, and what would you hand over.

The bot's numbers, for comparison after a change: about 540 to 620 mixes for a full run, a hit rate that falls from about 55 percent at the start to a little under 40, and at most 7 misses in a row on average. The longest dry spell is the number to protect.

## The hidden half (the biggest spoiler here)

The shop belongs to two people. Sundry made two helpers in 1887: Nobody, who got the breath and no body, and Mud, who is the player. Sundry went down to the cellar for string and left a note saying five minutes. The game never says who the player is until the ending. It only hints: the sign, the miss lines, the parcel, the window frame round the village, which goes away afterwards.

- **Way in.** The Key opens the hatch at the bottom of the shelf (`S.low.open`).
- **Cellar.** Three of the lost things are down there at a time, as eyes. You listen to one of them (`S.low.on`, `listening`): it tells you how it got lost, and the question is what it was with. Send that down on the rope. Right: it comes up. Wrong: that same one gives a family, and at the next miss the first letter (`lower`). What it could have been stands first on the shelf with a yellow edge (`guesses`). A thing that fits one of the other two is not wasted. Rope costs coins.
- **A voice has to be about something on the shelf.** The first thing in its list is what it talks about and what the clues lead to, and it only speaks when you have that one, and when its owner has moved in (`asks`). The rest of the list is whatever a sensible person would send down instead. The first version was impossible to follow: three riddles at once, one hole for all of them, and answers from somebody else. A reader who had never seen the game got 11 of 31 on the first guess then, and 28 now. Test new lines that way.
- **The other three places** had the same read. Out of 32 lines the first guess was right for 17, 16 and 21 of them before, and for 26, 27 and 25 now (city, sea, night). When a reader says something sensible that is not in the list, put it in the list. When they say something odd, change the line.
- **It says I.** The voice is the lost thing, the clue is the same voice, and a miss says first of all that it was not that.
- **Nobody changes places.** When one comes up, the next one sits down in the same spot and you go on with one you have already heard (`lower`). A line that is only mood is not shown right after a miss: both readers took it for a bug.
- **The owner asks.** Whoever has lost something that stands on your shelf comes into the shop and asks for it (`miss` in `visitor`, the sixth field in `LOST`). A tap on them with empty hands shows it on the shelf.
- **The room** is laid out on the painting: `--w` and `--t` in `stage.css` say how wide it hangs and where it starts, and the hole, the niches and the text all follow from them.
- **Lost things.** 32, family `lost`, not mixable. Fourteen belong to a villager and are given back upstairs for a memory. The rest can be sold.
- **Nobody** is the stranger. After eight riddles and with the hatch open he asks for nothing: tap him with empty hands. Then four wishes as things are given back, the last one a body (`BODY`). A wrong thing is answered by a push, then a family, then a letter (`MINE`).
- **Ending** (`last` in `stage.js`). With a body for Nobody, lower Mud. The player has to tap the word Mud on the sign. The last picture is shown through a camera: `cam: [x, y, zoom]` on a scene step says where to look, `cam: null` shows all of it, and the name on the sign is text laid over the painted one. The other pictures with a blank sign have it too: `.onsign` gets the name of the picture as a class, and where it hangs is in `places.css`. It hangs in the book afterwards. Then `S.end` is set, Sundry sits at the hatch and passages can be bought.
- **Tune.** Every hit in a streak plays one bar. One note stays silent until the piano key is given back.
- **Small secrets** (words in `ODD`) answer a tap: the locked hatch knocks back every third time, the goose, the cat and the ghost do something on the Village page (`G.on.tapped` in `stage.js`), and now and then a thing on the shelf is the wrong way round after you have been in the cellar. `__game.fx('rain')` plays weather.
- **Dates.** `DAYS` in `below.js`, once a day. A visitor of the season comes between 20 and 27 December.

The bot finishes the ending in every game, at about the time the shelf is full, using about 85 ropes. The bot cannot read, so its first guess at every voice is blind.

## The village grows

`GROWN` in `view.js`: six buildings cut out of `art/land-home.png`, which lies on `art/land.png` to the pixel. Each has a rule for when it is there, a line for the first tap on it, and two places to stand: on the hills behind the customers (`hill`) and on the Village page (`land`). `S.seen['up ' + id]` remembers that it has been said.

## Out the back (what cannot be mixed)

Three ways to find things that no mix makes. They are what the money is for. The words, prices and tables are in `finds.js`, the rules in `engine.js` (`dig`, `letGo`, `study`, `send`, `back`), the screens in `yard.js`. The sign beside the families opens the page once there is a Spade, a Museum or a Map.

- **The gate.** Open to everybody since its pictures were painted. It hangs on `SHEETOF.finds` in `finds.js`: with an empty name there the recipes are taken out when the game loads, and nobody meets any of it.
- **An old shop** carries on. Whoever already has the glasses, the telescope, the newspaper, the train or the robot keeps them. A nearly full shop from the version before still finds all 32, and nobody has to start again.
- **The first look at the ruins** plays when Ragnar comes home with something (`ruins` in `yard.js`), and hangs in the book afterwards.
- **The pit** (Spade). Hold to dig, let go when it rings. It is counted in spades, about a hand each, so that a road can lie two metres down. Every spade costs. Within `NEAR` it rings, within `REACH` you have it, further and you go through it: it can be found again in the next hole, and its depth is chalked on the wall. Five layers (`GROUND`), three of them behind a better tool, and nobody gets into one before all above it are open. What stands first in a layer is what is found first in it, because the way to the rope hangs on it. The hole stays as it was when you leave.
- **The bench** (Museum). Each old thing on it has an idea in it that something can be made of (`BENCH`: `tell`, `ask`, `plain`, `groups`). `tell` says what has been found out about it, `ask` is three riddles, one for each thing that is needed, and `plain` is the same three without the riddle. **The idea has to be in the old thing for real.** A shopping trolley once led to the steam engine, and a village that had always had clocks learnt clockwork from one it had dug up. Whoever knows what the old thing was has to say of course: there is an engine in a moped, a spring in a wristwatch and a letter on every key. `plain` has to be true word for word of everything in its group: something hot takes anything hot.
- **What the bench remembers** (`known`, `settled`, `stays`, `thinks` in `engine.js`, kept in `S.bench['known ' + x]` and `S.bench['miss ' + x]`). What is right stays on the cloth, its line gets a green dot. After one miss the riddles that are left are said in plain words, and after two up to four things for each of them are lit on the shelf, the plainest first, so the order inside a group matters: the first four have to look right as pictures too. What has been tried and was wrong is pale and stands last. Nobody pays for the same wrong thing twice, for a guess that cannot be right (`LACKS`), or for a wrong idea that all three share (`else`). A thing may answer two of the lines, but only one at a time (`match`).
- **The pages in the other places** go by the same rules, with riddles, plain words and light in the same order, and use the same chooser (`G.tried`, `G.legend`, `G.asks` in `yard.js`).
- The order on the bench is the stone (60), then the iron goat (150) and the board of teeth (300), then the clock with a belt (600). Whoever had fetched the cage on wheels for its engine before that was changed got the goat for it (`S.seen.goat` in `fix`).
- **The road** (Map). One person at a time goes to look at the empty houses, with one thing in the bag. What they hate they will not carry. What they love brings something home after twelve mixes, anything else brings them home with nothing and a hint (`no`).
- **The chain** (`BEHIND`). When the gate is open the glasses, the telescope, the newspaper, the train and the robot can only be made with what the bench has made. `finds.js` takes their old recipes out.
- **Pairs that only make you wonder** (`WONDER`) say something, make nothing and cost nobody any patience. A thing is not called finished while one of these is left (`stirs`) or the bench has not settled it (`puzzle` in `game.js`).
- **Errands** (`ERRANDS`) lead to the three things that open it all.
- **The way to the rope.** From 60 things on the captain wants to tow and has no engine. `ropeway` in `engine.js` says which step can be taken now, `WAY` in `finds.js` has a line for each of them, which stands on the page The boat. A dot on Boat when he has something new to say (`hasWord`, `S.seen.way` is what has been read), and a dot on the sign beside the families when the step can be done out the back, or when a question lies there that nobody has looked at (`outBack`, `S.seen['book ' + x]`). Solveig can be sent from then on, also when she has not been in. A new step needs a line in `WAY`, and none of them may name a thing that has not been found.
- **Said once** (`ASIDES`): somebody says something in the tray, when they have just bought something.
- The finds are not counted among the 256 of the village. `own: 'finds'` marks the first 32 and `own: 'more'` the ones that came later, `c` is the cell on their sheet.
- `S.pit`, `S.bench`, `S.trip`, `S.trips` belong here.

The bot spends about 5,500 to 7,500 coins on the pit, 3,300 to 4,000 on the bench and 2,000 on the road, and has 5,600 to 7,700 left at the end. The spade turns up after 60 to 130 mixes. The captain offers the rope after 94 to 105 mixes and has his engine at 88 to 100 things and 150 to 160 mixes (129 to 209 mixes, in 6 games). It was 182 things and 365 mixes once. A bot that never buys a rumour (`ASK=0 node tools/sim.js`) needs 108 things. That is the number to protect here: a player was stuck in the village with 140 things, twice.

## The other places

All of them are open: the city, the sea, the night, and the last hours after it. `READY` in `places.js` has them in order. `?everywhere` in the address still opens everything at once, for testing.

**Nobody may get stuck between two places.** What the captain needs before he tows is said by him, one step at a time, always the first thing that can be done now. In the village that is `ropeway` and `WAY`. Everywhere else it is `pageway` in `engine.js` and `way` in the row `TOW` of the place he wants to go to: for each page in the manual three lines, you have not got the thing it is about, something is missing for it, you could do it now. It begins at `hint` things. Every new step puts a dot on Boat until it has been read, and as long as there is one, every rumour leads there. A shop that had mixed everything and had two pages left used to be sent back and forth between a crate that could not be bought and a captain who would not say why. `afar` in the same row is what he says to somebody who has gone home and is not standing where the rope starts. The night asks for more than pages, so its row has `then` as well: a list of `[name, is it still missing, what he says]`, in the order it can be done, and `pageway` goes through it when the pages are read. When the name is a thing, every rumour leads to it (`lacking`).

**And nobody may get stuck in the last one.** There is nowhere to tow to from there, so `AHEAD` in `night.js` is the same kind of list for the whole of it, from the first crate to the last lamp, and it stands on the page The boat under From the boat. `tools/night.js` goes through it from end to end.

**Nobody pays for a guess that cannot be right.** When nothing on the shelf would answer one of the three questions on a page, `study` says which one it is (`LACKS` in `finds.js`), gives the money back and names a family.

When there is nothing left to mix and a page can be read, the tray and the captain say so by name (`bookIn` in `game.js`). A shop across the way with something new to read or to do has a dot (`doorNews`), and the tray mentions it. `play.py way` walks through all of it.

**The edge of the open world.** If a place is ever shut again: in the last place in `READY` the captain says that they are still painting the next one (`later` in `game.js`), once there are 80 things on the shelf there. No line in an open place may promise something that lies in a shut one.

There are three besides the village (`home`): `city`, `sea`, `night`. The captain tows the whole shop there on a rope, in that order the first time (`TOW`: from where, how many things, what it costs), then freely. The city needs 60 things and something that pulls, and **not** the ending: when it did, a player was stuck in the village with 140 things. What only happens after the ending still asks for `S.end`.

- **Every place is a game of its own.** 256 things (224 to make, 32 lost), 14 people with stories, its own requests, riddles, deeds, hatch and tune. Things do not mix across places. `S` always holds the place you are in, and `S.at` keeps the others (`travel` in `engine.js`). `BY[x].at` says where a thing belongs, `here(S)` is the place you are in.
- **The trunk** carries four things. The first sale of a thing from another place pays four times as much. Some doorsteps need something from elsewhere.
- **People in the machine** are not taken apart. They leave behind what they came with, and `ALONE.folk` in `city.js` has the words for that (`aloneWords`).
- **One-thing ways** (`ONE` in each place file, `ALONE` for the words, `#alone` on the screen): the city takes things apart, the sea has a net that is cast from a boat, and in the night you turn the lamp down with the wheel and tap the shadow that comes too late. It only nudges while it would work on what you hold.
- **Closed shops** (`ACROSS` in `kin.js`): one in each place, opened in four or five steps, some of them things to leave on the doorstep (`LEAVE`), some of them to be done by hand (`wipe`, `signal`, `still` in `roam.js`). `S.sib[place]` is how far one is, `kin(S)` who has come out.
- **After the ending and all three** comes the long table (`TABLE` in `kin.js`). It belongs to the last hours now, see there.
- **The gate.** A place is only offered to the player when it is in `READY` in `places.js`, and it goes in there when its pictures are painted. `?everywhere` in the address opens all of them, for testing. Stand-in shapes are for testing only, the player never sees them.

### The city

- **It is dark when you arrive.** The machines are there and nobody knows what they were for. `BY[x].wakes` names the invention that wakes a thing; until then `asleep(S, x)` is true, it is grey on the shelf, nobody buys it (`offer` answers `dead`, and it costs no patience), and mixing it only makes you wonder. `INVENT` in `places.js` holds the four inventions. They go along to every place without taking up room in the trunk (`along`).
- **The manual** (`BENCH` in `city.js`, `study` in `engine.js`). A page with three holes. Three things from three different groups, one from each. What is right stays in its hole, a near miss says something of its own (`else`), and otherwise you get a family. Electricity, then the Telephone and the Engine.
- **The wire** (`QUARTERS`, `layWire`, `supply`). Six parts of the city, one after the other. Each wants one thing for everybody, and complains afterwards about what you gave (the third rule). The fourth is too much for the wheel: one part has to be dark, or you pay for a bigger wheel (`darken`). When the first four are lit you can run a wire home.
- **The exchange** (`CALLS`, `connect`). Somebody rings and says what is missing, you decide who they shall talk to. Three wrong ones and they hang up and try again later. A right one leaves something behind.
- **The minutes** (`MINUTES`). The inspector leaves a page for every form he gets. After the last quarter the door under the town hall is open.
- **Crates that wait.** A fourth and fifth field in `CRATES`: the thing you need first, and what the captain says until then.
- `S.works` holds all of it. The yellow dot on the sign means that something waits there (`waiting`): a call, a letter, a page that can be read and has not been opened (`readable`, `S.seen['page ' + x]`), or a wire that can be paid for.
- **Text and data** are all in `city.js`. `node tools/check.js` knows the rules for them.

The bot's numbers in the city: Electricity after about 130 mixes, the Telephone after 165 and the Engine after 200 in the middle game, everything after about 550, a hit rate from 55 percent down to 37, and 7,500 coins in the till after 600 mixes, which the rope to the sea is meant to take.

**A sack for the village** (`SACK` in `finds.js`, `sack` and `sendSack` in `engine.js`). From the city, and from the sea once the cable is laid. After the last crate and the last part of the city there is nothing left to pay for there, and the till at home is short. So the captain takes up to half of what is in the till along to the village, on the page The boat, at three for one like the bucket in the night. He stops when there are 3,000 at home (`most`), otherwise the pit and the bench cost nothing any more. The bot sends 3,000 home from about mix 415. A bot that got 2,500 at home as soon as it had the engine ended with 8,200 there instead of 4,700, and took as long.

### The sea

Everybody out there has lost their way, and nobody knows where anything is. You have one sheet of paper. The rules are `BOATS` in `engine.js`, the tables are in `sea.js`, the screen is `paper.js`.

- **The paper** (`CHART`). Tap a boat lying at the quay, and keep the finger on the paper: they row where the finger goes, and they sing out how many fathoms there are. The pencil line stays. When the finger is lifted they lie still, wherever they are. Nobody comes home by themselves, and the game does not remind anybody of it. That is the point.
- **A step is paid for whole or not taken** (`row`). Wages and cable used to run up a debt behind the player's back for as long as the finger was held down with an empty purse, and it swallowed whatever was sold for afterwards. `play.py debt` holds that, and the smaller things a first player ran into at sea.
- **What has just been said is not talked over** (`mute` in `paper.js`), also not when the finger is lifted.
- **Harbours** (`HARBOURS`) want something for everybody and complain about it afterwards, as the parts of the city do. Things have to be rowed out (`load`, `land`).
- **Crates** are put down where there is water enough for the captain, and have to be fetched (`S.paper.put`, `come`).
- **The wireless** (`VOICES`, `CABLE`) has a dial, and what is heard is a line to follow. Then the sonar, the cable in pieces, and the machine that is asked for a course.
- **At the slip** (`G.pages.quay`, `YARD`, `FIT`). Boats are fitted out and sent to other places on a page of its own, behind the button for the rest in the box.
- **Names on the paper** are only written where there is room: never over another name, a cross or the edge, and a depth that would lie under one is left out (`marks`).
- **Told once, but told.** `S.paper.due` is a big moment that has happened and not been shown yet. It plays the next time the paper is opened, if the page went away in the middle.
- **What is found** is told in pictures: `laid`, `lamps`, `fleet`. The captain has a hill of his own.
- `S.paper` holds all of it: the line, the boats, what has been sounded, the harbours.

The bot's numbers at sea: about 550 mixes, the Wireless after 105 to 160, the cable after 340 to 375, the machine after about 480, 36 trips, 13 to 14 minutes with the finger down, and 1,400 to 1,700 coins left just before the end. After the last crate the till fills up fast, and that is what the sack is for.

### The night

Nobody in the street has slept for seventy years, because the relief never came. The rules begin at `street` in `engine.js`, the tables are in `night.js`, the screen is `street.js`.

- **The street** opens behind the lamp beside the families when there is a Night shift. Seven windows (`POSTS`). From the first dark one on two people ask at a time, and whoever is left standing costs more (`OWED`, `asking`, `settle`).
- **One lamp.** The overtime, then something of yours that sits there instead (`watch`), then the thumb on the wheel. Down while they breathe out, still while they breathe in (`wick`: too fast above 44 px a second, 12 px too much on the breath in, three times and they get up, three times up and they put it out themselves). What they have bought in the shop decides how they lie (`bed`). Six mixes later what you left there has done something, and wants something else (`bad`, `amiss`).
- **What it does.** For each dark window the haze over the sky gets thinner, in the street and behind the customers. They are the same painting with the same patches.
- **What goes over the church** (`EAR`, `passCost`, `share`). Follow the light with a finger and read what it says. How much can be read depends on how dark it is. The first tap explains it (`EARHOW`), and it is paid for when the finger first meets the light, so a pass that nobody followed costs nothing.
- **Arvid** (`LAMP`). Two buttons of the same size. `S.works.cap` remembers that he has paid, so that he only does it once. `S.no` is 1 for No and 2 for built, and then one star is missing.
- **Who minds whom** (`SEES`, `thread`, `round`, `helpTie`). A thread from window to window until it goes round all eight. Each one that holds is answered with who has whom (`tied`), and a tap says what to do (`tapped`). After that nobody needs the thumb, and there is one lamp left (`OWN`, `S.lampOn`).
- **What they say as you turn.** `help` is for everybody, `helpOf` for the two who breathe in a way of their own. `speak(text, buttons, ...more)` puts each voice on a line of its own.
- **Who lives where** (`HOMES`). On the page about the street everybody has their own window or house, cut out of the painting.
- **The shift book** (`SHIFT`, `shifts`). Every night the shop was left alone for five hours is a line in it, from `S.gone.log`. `S.wage` is 0 when it is struck out, `S.works.flour` is the flour on the floor.
- **The captain's bucket** (`FETCH`) brings half of what is in the other tills, three for one.

The bot's numbers in the night: about 520 mixes, the rocket after 195 to 215, the satellite after 250 to 265, the ring after 320 to 335, 12 lamps in about 55 breaths, 800 to 1,600 coins in the till until the ring is closed and a great deal after it. Before the captain's rumours led anywhere the ring took 390 to 430. The numbers for the thumb have never been tried on a real phone. They are at `FAST` in `engine.js` and `reach2` in `street.js`.

### The last hours

What comes when the ring in the night is closed. `STORY.md` has the story, `HELP` in `helper.js` the words, `HELPER` in `engine.js` the rules (`nextUp` says what the one next thing is, and only that has a dot), `cord.js` the screen. `helper.js` comes before `engine.js`, `cord.js` last of the scripts, `cord.css` before `wide.css`.

- **A story that is owed.** `S.help.due` is what has happened and not been shown. `play` in `cord.js` shows it, clears it, and goes on with the next one.
- **Holds.** `grip(element, begin, end)` in `cord.js` is every press: the bulb, No, the push, the hole, the lid. It answers with a function that lets go, and whatever stops by itself has to call it. With "A tap holds" in Settings (`G.holds`, kept on the phone and not in the save) the first tap holds, and the next one lets go wherever it lands (`gripped`). No takes the thumb off everything else, also with two fingers. The pit does the same in `yard.js`, where only Go up is left alone.
- **On top of the shop** lies `#last`, with one state at a time: `stop` (the two of them), `run` (fourteen seconds), `wait` (five minutes), `lid`. What lies under it is inert.
- **The five minutes** are counted from `S.wait` and never from a timer. A page that went away in the middle of the fourteen seconds comes back to the note. Settings can be opened, and the shop cannot be emptied meanwhile.
- **He comes wherever the shop is** (`sit`). Away from home the first tap answers `ask` and he stays, the second answers `tow`: the captain takes the shop home (`G.on.go(to, then)` in `roam.js`), and then they sit down.
- **Everybody says where the dot is.** `HELP.NEXT` has a line for each `id` from `nextUp`, and also for `two`, `old`, `shelf` and `hatch`. The captain reads out what is missing on the page with four holes (`listed` in `engine.js`, `CAPTAIN.list`), and says it only has to be packed when it stands on the shelf where you are (`CAPTAIN.pack`).
- **What is waiting stays in the tray.** `G.on.still` puts the question of the two under everything `msg` says until it is answered, and what the shop says when it is opened (`G.greet`) comes first. When there is nothing else to say, every second tap on nothing says where the dot is (`HELP.NEXT`, by the `id` from `nextUp`).
- **The bulb's work is not on offer.** What it has made goes to the shelf when somebody at the counter is tapped (`gift` in `game.js`).
- **Money that is lent** for the hole comes out of the other tills, and each of them is named the first time only (`S.pit.lent`, by place).
- **What they say as they pay** (`SIDE`): `after` is the third field of the line in `TELL` that has to have been read first, `crossed` is said instead when the shift book has been struck out.
- **Two shops.** `S.other` is the one you are not standing in, and `HELPER.swap` changes them. Emptying in Settings empties the one you stand in.
- **Pictures.** `stone`, `seat`, `lid`, `crate`, `thirteenth`, `quay` and `table`. The names on the four signs in `quay`, `table` and `seat` are text (`.four` in `places.css`), and so is what is written on the label of the crate (`.lab` in `cord.css`, laid on the painted label, also in the book), on the note on the thirteenth shutter (`HELP.UNDER.note`, the same `.lab`) and on the lid. The lid is shown whole, with one line on each plank (`.board`), and small as `.rule`. `cam` in `helper.js` says where to look. The bulbs are one sheet, `icons/last.webp`, in the order of `HELP.CELL`.
- None of the presses has been tried on a real phone.

### What a place needs

What a place needs before it goes into `READY`: eight icon sheets (add their names to `PAINTED` in `art.js`), faces (`FACESOF`), and `land_`, `shore_`, `door_`, `kin_` and `cellar_` in `SCENES` (the night has `street_night` instead of `land_` and `shore_`), for the sea also `chart`, `laid`, `lamps`, `fleet` and the eight boats (put in the first row of an ordinary sheet of 8 by 4, `BOATSHEET`), for the night `window_night`, `lying_night` and `above_night`, plus the second figure sheet (`FIGSHEET2`), `tow` and all of it in `sw.js`. Then set where things stand on the land: `VIEW`, `PLOTS` and `SHOPAT` in the place file. `VIEW` in `night.js` is in per cent of the painting.

The orders they were painted from are in `art/bulk/`: `3`, `4` and `city-again` for the city, `sea-1` to `sea-4`, `night-1` to `night-4`, in that order. `sea-3` and `night-2` need pictures from the order before. `again` is one sheet of 32 with what came out wrong in the city and what used to be drawn in code: five icons of the city, which `--swap` puts into their sheets before the cut, and the village's houses, the houses that have burnt or been built up again, the crate, the coin and the mooring rope (`AGAIN` in `art.js`). Two of the fourteen houses came as a table and a curtain, and were painted again in `mend`.

## Adding content

A thing is one line in `RAW`:

    name | family | colour | second colour | tags | recipes | line | what the icon shows

- **Only add at the end**, and now that means the end of the last place file. The last 32 of each place are its lost things. Saves and icons depend on the order. Recipe keys are ordered by position too.
- Add in blocks of 32, one icon sheet. Until a sheet exists its things show the stand-in shape for their family.
- A recipe is `A+B`. A thing can be mixed with itself. A pair may only be used once, and `data.js` throws if it is not.
- **A recipe has to make sense.** Anyone who sees the two things and the result should say "of course". No mammals out of eggs, no recipes that only fill a quota. A joke is fine when it is understood at once. A recipe can be taken out or changed: `fix` cleans old saves, and nobody loses a thing they have. Fewer good recipes beat more bad ones. What works for checking: give the list to somebody who has not seen it and ask which lines make them say "what?".
- **A tag has to make sense too.** Whatever a sensible person would hand over should be taken: honey is sweet, ice cream is food.
- A recipe may lead back to one of the four starters (fire and ice make water). It pays one coin, and a line for that pair in `PAIR` is shown as the reply.
- Give each thing three to five recipes. Fewer makes the late game a guessing game.
- `hot` and `booze` are hidden tags that only decide the aftermath.
- A new tag needs entries in `WANTS`, `AFTER`, `AFTER2`, `TAGNAME` and `ALSO`.
- A new person needs a painted face (or a `style` in `head()` in `art.js`) and a story.
- A new thing can get a place on the land: one line in `VIEW` in `view.js`.

**Nothing shows up by itself.** No timers that put anything on the screen, no notes over the shelf, no visitors walking through. What the game wants to say it says as an answer to a tap: in the tray, on a page, or as a yellow dot on a button at the bottom. Deeds are read at the top of the book (`S.seen.deeds` is how many have been read). The full screen is only for a crate, something dug up, worked out or carried home, something given back, and the end of a story. The only note left over the shelf says that the shop cannot be saved. `play.py calm` leaves a grown shop alone for half an hour and fails if anything moves.

**Big moments queue** (`line` in `game.js`). While one of them is up it is deaf for 0.7 seconds, and for as long as somebody keeps tapping.

**A big moment that has been paid for is owed.** `S.seen.due` is set when the hood, the body or the ending begins, and deleted when it is over (`over` in `stage.js`). A shop that is opened with something in it plays that first. The next moment that must not get lost goes the same way.

The jokes are told straight. How to write them is in `VOICE.md`. In short: a line is what a certain person would say, and the joke sits inside the sentence and not in a short one after it. No contrast lines of the "not X but Y" kind, no em dashes, no italics, no emoji.

**An event can wait.** A third field in a row of `EVENTS` names the invention that starts it, and a fourth is a rule for when it may come: no full tram before there is an Engine.

**Who may say what.** `NOTBY` and `NOTNOW` in `asks.js` keep a general line from somebody it does not fit: Ida has never been married and Old Tore has no homework. A new general line has to be read against them. `WHILE` (when, words) holds back what is only true for a time in that place, and `MORE` (when, lines for each tag) is what strangers say from then on. The engine reads all four in `may` and `anybody`, for every request, small job and aftermath, and `check.js` fails when somebody has nothing left to say or a rule hits nothing. Most of the rules are the first words of one line each, in the tables after `NOTBY` and `NOTNOW` in the four asks files. `node tools/talk.js` obeys them too, so what it prints can really be said.

## Pictures

Everything is painted with ChatGPT, from the prompts in `art/`. Never draw art in code. Until a picture exists the game leaves it out or uses an icon that is already painted (`pix` in `stage.js`, `fig` in `art.js`).

All eight prompts in `art/PROMPTS.md` are painted. To add another picture: cut it, fill in its path in `art.js`, add the file to `sw.js`, and look at it in light and dark.

Everything that has been ordered is painted, cut and fitted. `at` in `POSTS` says where each window is on the painting, in per cent. The two strips of the sea did not meet, so `scene.py` bends the left end of the lower one (`MEET`) and mends a tuft of grass at the seam (`tuft`). The shop stands on top of the rest of it.

## Icons

Prompts come from `SHEETS` in `data.js`, and Settings, Repaint the icons, copies them. That part of Settings only shows with `?everywhere`: it names ChatGPT and shows what has not been found. ChatGPT paints them on flat magenta. `tools/icons.py` cuts them.

When a new sheet is added, write its name in `PAINTED` in `art.js`.

**The edges.** For every pixel next to the ground `icons.py` looks for the one close by that explains it best. It used to take the colour 3 px further in, and since an outline on a painting of 1536 px is thinner than that, it jumped over it: drops, rays, steam and whole top edges came out as dashes in the city, the sea and the night, although the paintings were clean. So look at the painting beside the cut before ordering anything again.

**One icon that came out wrong** does not need its sheet cut again. Order it alone on a square (`--grid 1x1`), or several on a sheet of 4 by 3 (`node tools/bulk.js mend` is the last such order), and `--into sheet:cell,...` puts every cell straight into the finished sheet, `-` for one to leave out. The two `mend` commands above have to be run again after any of those sheets has been cut. `art/mend1.png` is put together from two versions that were painted of the same order, whichever picture was the better one.

**What you pick up has its picture at once.** A browser throws unpacked pictures away when it likes, and then has to unpack 32 icons to show one. So `fetchArt` in `game.js` keeps the sheets of the place unpacked (`INK`), and `ink(element)` draws the icons in it from there. Call it after putting an icon where somebody is waiting for it. Before the sheets are in, the picture comes the ordinary way.

`figures.webp` had hand repairs too: the rope is taken out because it reads as a noose (never use `fig('rope')`), and pink crumbs by the first figure were recoloured.

Soot is painted in `art/soot.png` and laid over the first one afterwards: cells 3 and 4 of `figures2.webp`, 14 and 30 of `faces-city.webp`. Cutting those two sheets again brings the old one back.

`finds.webp` was cut with `--purple 7`, and the station clock, the trolley and the fluff had the pink in them turned brown and grey afterwards. Cutting it again loses that.

Sheets 3, 6 and 7 had hand repairs after cutting (a spark on the firework, gaps in the northern lights, a pink edge on Tomorrow). Running `icons.py` on those originals again loses them.

## Saves

- `localStorage`, key `mud-and-sundry`, written after every action.
- Inside claude.ai it also saves to the artifact's database through `window.claude.use('db')`. Outside claude.ai that is undefined and is skipped.
- **Raise `EDITION` in `engine.js` whenever a save changes shape.** A save from another edition is copied word for word before it is touched (`-copy1`, `-copy2`, the two latest). A save that cannot be opened is never written over: the page `stuck` says so and lets the player copy it, and it is kept under `-wont` if they start again.
- `EDITION` is 7. `S.heard` and `S.said` are the lines that have been said, `S.jobs` the small jobs that are done. An older shop gets the lines of the first version marked as heard.
- `S.how` says how each thing came and after how many sales, `m12` for mixed after twelve. The letters are at `enter()` in `engine.js`. Every new way of finding things goes through `enter`.
- `fix(S)` in `engine.js` upgrades old saves. Give every new field a default there. It also clears "already tried" marks for pairs that have become recipes.
- Loaded icon sheets live in IndexedDB.
- iPhones clear what a page has saved after about a week without a visit, unless it is on the home screen. Settings says so on an iPhone, and the game asks the browser to keep the data (`persist`).
- Settings, Move your shop, copies a save as text and pastes it on another device.
- An emptied shop is kept in `-copy1` and can be had back in Settings (`before`, `moveIn`). Emptying takes two taps with nearly a second between them. `save()` answers true when another window has a newer shop.
- `S.seen.look`, `S.seen.grown`, `S.seen['full ' + place]` and `S.seen['idea ' + thing + n]` are small things that have been shown or paid.
- `S.gone.log` remembers when the shop was left alone for more than five hours: from, to, and what was in the till.
- `S.low`, `S.back`, `S.seen`, `S.nob`, `S.body`, `S.end`, `S.goose`, `S.cards` belong to the hidden half. `mud-and-sundry-before` remembers that a shop was emptied.

## Look

A village grocer's stall: enamel signs and trays, white with a cobalt rim, on a yellow painted wall under a red striped awning. Dark mode turns the wall night blue. Type is Bowlby One and Familjen Grotesk, and Reenie Beanie for what Sundry has written, all three served from `fonts/`. Apple-level finish goes without saying: no flicker, no jumps, reduced motion respected.

**What moves.** Nothing on the shelf, in the tray or at the counter changes its place because something else has turned up: a tile has a height of its own (`min-height` on `.t`), so a long name does not push the rows about, and Keep hangs outside the wells. What does move only uses `transform`, `translate` and `opacity`, with `--ease` for what goes from one place to another and `--spring` for what arrives. From a script it goes through `move` in `game.js`, which does nothing for people who have asked for less movement. Two things that go together meet in the middle of the tray and what comes of them pops out there (`meet`).

**What makes it stutter.** Asking an element how wide it is or where it stands just after something has been changed. The browser then has to work out the whole shop before it can answer. So `drawShelf` works out where the tiles stand from the first one (`plan`, `spot`), `ink` never asks, and the bubbles are measured once when the shop unfolds. Tiles that cannot be seen are skipped by the browser (`content-visibility` on `.t`, `.bk button` and `.home`). A rule that ends in `>*` under a class on `#app` is tried on everything there is each time that class changes. Measured on a processor slowed down four times with 190 things on the shelf, a discovery used to stop the screen for 110 to 200 ms and now stops it for about 55, and opening the village for 100 where it was 160 to 170. Folding the shop away paints half as much as it did, but its longest stop is still around 90, since the height of the counter really changes. The numbers swing, so measure the old and the new version turn about.

**The buttons at the bottom stay** while a page is open (class `tabs` on `#app`). The one that is open is yellow, a tap on it closes the page, and a tap on another goes straight there. `#pages` holds the dark and the sheet and ends where the buttons begin (`--bar`). On a phone lying on its side they stand on the right and in front (`--rail` in `wide.css`). When a place of its own lies over the shop, such as the pit, the street or the cellar (`OVER`), pages cover everything as before.

**Dark pages.** The sheet has colours of its own (`--pg` and what begins with it in `index.html`), so that a page can turn night blue while the enamel in the shop stays white. Pictures stay as they are. `play.py read` wants a contrast of 4.5 for every text on a page.

**Wide screens.** From 600 px, or on its side from 560, the shop has two columns. Three layouts in `wide.css`: a phone on its side (the pages as a rail on the right, what they say beside the faces), a tablet upright, and a tablet on its side or a laptop. The same line stands in `wide.css`, as `WIDE` in `stage.js` and as `wide` in `game.js`. Nothing folds there, because there is room. What somebody says is measured, and gets smaller letters when it would go under the awning (`fitSay`). `play.py thumb` looks at all of it at five sizes.

## Known gaps

- Tested in Chromium at phone size with simulated touch. Never run on a real iPhone or Android phone, so hold-to-drag and sound need a check there.
- The bot measures pacing. It cannot tell whether the late game is fun.
- Offline play was tested in Chromium only.

## Hosting

https://mud.demant.app, a Coolify app that builds the `Dockerfile` and deploys on every push to `main`. All work goes there. Only the game is served: no `art/`, tools, tests or notes. nginx sends `no-cache`, so a reload always gets the newest version.

## The other copy

The game also runs as a private claude.ai artifact, "Mud and Sundry", made from an older version of the same files. The two are not linked: a change here does not reach the artifact, and saves do not move between them.
