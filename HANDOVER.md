# Handover: Mud and Sundry

Spoilers below. Undiscovered things, recipes, deeds and story endings are not named in conversation unless somebody asks for them.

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
| `engine.js` | All rules. No drawing. Every action changes the save `S` and returns what happened |
| `art.js` | Icon lookup, villager heads, houses, stand-in shapes |
| `game.js` | Screen, touch, sound, saving, icon sheet loader |
| `index.html` | Markup and CSS |
| `icons/sheet1-7.webp` | Built icons, 8 by 4 cells of 176 px, in the order of the list in `data.js` |
| `art/sheet1-7.png` | The painted originals |
| `tools/`, `tests/` | See Commands |

The four scripts are plain scripts that share globals and load in the order data, engine, art, game. `data.js` and `engine.js` also load in Node.

## Commands

    python3 -m http.server 8000      run it
    node tools/check.js              content check, instant
    node tools/sim.js                a bot plays 12 full games, about a minute
    node tools/sim.js blind          the same, plus a bot that ignores clues. Slow, minutes
    python3 tests/play.py            browser test with touch, needs Playwright
    python3 tools/icons.py art/sheet8.png 8     cut a new sheet

Run `check.js` after any change to `data.js`, `sim.js` after changing recipes, prices or clues, and `play.py` after touching anything on screen.

## How it plays

- **Mixing.** Tap two things, or hold one for 210 ms and drag it. A hit gives coins that grow with the streak. A miss costs each customer one point of patience and gives a clue.
- **Clues.** First the family the thing reacts with (`S.clue`). After two misses inside that family, also the first letter (`S.hint`). This is what keeps 224 things playable.
- **Customers.** Three at a time. Each has a tag such as `warm`, and any thing with that tag works. First sale of a thing pays double, repeats pay less. Each villager loves one tag (double) and hates one (half). The game reveals that only after a sale that shows it.
- **Aftermath.** A sale has an 80 percent chance of bringing the villager back with a problem the thing caused (`AFTER`, `AFTER2`). Fire can burn the house down (`f.home`), and selling them something with `shelter` later rebuilds it.
- **Stories.** Fourteen villagers, three requests each (`STORIES`). A request only comes up when the shelf can answer it within two mixes.
- **The stranger.** Riddles with one answer, from the ninth sale.
- **Village events.** From the twelfth sale, one tag fetches double for seven sales (`EVENTS`).
- **Crates.** Nine, always in the order of `CRATES`. Rumours give one working pair for coins, so nobody can get stuck.
- **Ending.** The Philosopher's stone. The shop stays open afterwards.

The bot's numbers, for comparison after a change: about 650 mixes for a full run, a hit rate that falls from about 53 percent at the start to 26 at the end, and at most 7 misses in a row on average. The longest dry spell is the number to protect.

## Adding content

A thing is one line in `RAW`:

    name | family | colour | second colour | tags | recipes | line | what the icon shows

- **Only add at the end.** Saves and icons depend on the order. Recipe keys are ordered by position too.
- Add in blocks of 32, one icon sheet. Until a sheet exists its things show the stand-in shape for their family.
- A recipe is `A+B`. A thing can be mixed with itself. A pair may only be used once, and `data.js` throws if it is not.
- Give each thing three to five recipes. Fewer makes the late game a guessing game.
- `hot` and `booze` are hidden tags that only decide the aftermath.
- A new tag needs entries in `WANTS`, `AFTER`, `AFTER2` and `TAGNAME`.
- A new person needs a `style` in `head()` in `art.js` and a story.

The jokes are dry, short and told straight. No contrast lines of the "not X but Y" kind, no em dashes, no italics, no emoji.

## Icons

Prompts come from `SHEETS` in `data.js`, and Settings, Repaint the icons, copies them. ChatGPT paints them on flat magenta. `tools/icons.py` cuts them.

When a new sheet is added, raise `SHEETN` in `art.js`.

Sheets 3, 6 and 7 had hand repairs after cutting (a spark on the firework, gaps in the northern lights, a pink edge on Tomorrow). Running `icons.py` on those originals again loses them.

## Saves

- `localStorage`, key `mud-and-sundry`, written after every action.
- Inside claude.ai it also saves to the artifact's database through `window.claude.use('db')`. Outside claude.ai that is undefined and is skipped.
- `fix(S)` in `engine.js` upgrades old saves. Give every new field a default there. It also clears "already tried" marks for pairs that have become recipes.
- Loaded icon sheets live in IndexedDB.

## Look

A village grocer's stall: enamel signs and trays, white with a cobalt rim, on a yellow painted wall under a red striped awning. Dark mode turns the wall night blue. Type is Bowlby One and Familjen Grotesk from Google Fonts. Apple-level finish goes without saying: no flicker, no jumps, reduced motion respected.

## Known gaps

- Tested in Chromium at phone size with simulated touch. Never run on a real iPhone or Android phone, so hold-to-drag and sound need a check there.
- The bot measures pacing. It cannot tell whether the late game is fun.
- No offline support or home screen install yet. No service worker, no manifest.
- The avalanche icon is cut off straight on its right side in the original painting.
- Coins pile up late in the game, with nothing left to buy after the last crate except rumours.

## The other copy

The game also runs as a private claude.ai artifact, "Mud and Sundry", made from the same files (without `art/`, `tools/` and `tests/`). The two are not linked: a change here does not reach the artifact, and saves do not move between them.
