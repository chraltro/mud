# How people talk in this game

The first version was clearly written by a machine: "This is x. It was x. The rhythm." This file is what came out of looking into it. It rules over every older note about the voice, also "dry, short, told straight". `node tools/voice.js` measures it.

## What gave it away

9,600 texts of ours were measured with the same ruler as 7,000 texts from games written by people (Cataclysm, Crawl, Endless Sky, Wesnoth, the old fortune files).

| | ours, before | people |
| --- | --- | --- |
| Ends on a short last sentence that is the joke | 27 % (47 % of the requests) | 5 to 18 % |
| Words in a sentence | 6.7 | 8 to 14 |
| Sentences over 15 words | 2 % | 9 to 39 % |
| Sentences of five words or fewer | 41 % | 6 to 24 %, in talk up to 37 % |
| nobody, somebody, everybody | 14 % of the lines | 0 to 1 % |
| Contractions where people talk | 1 % | 27 to 44 % |
| A number as a joke (nine years, eleven of them) | 11 % | 3 % |
| "He has never", "It has been" about a thing | 2.4 % | 0.1 % |
| A named weekday | 2.9 % | 0.2 % |

Three fresh copies of the machine were asked for witty shop lines. They wrote our game, and two of them wrote the same joke word for word. Told to sound human, all three got better and then landed on the same second set of habits. So there are two lists to stay off.

### First list: the default

- Setup, full stop, deadpan. "There is a hen living at the back. She has a season ticket."
- Three clipped sentences in a row. "My ferry sank. It was old. I was steering."
- The last sentence begins with It, He, She, That, Nobody, They, and turns the first one round.
- Things with a will and a grudge. "It knows." "The goose has opinions." "They no longer speak."
- An exact, odd number doing the work of a joke.
- "Nobody has asked." "Everybody nodded." "Somebody has..."
- The quiet closing line that is meant to be deep.
- Everything spelled out: it is, do not, has not.
- Neighbours who play an instrument, husbands who do not count, time that flies.

### Second list: what comes when the first is forbidden

- Something burnt that you can scrape the black off. A letter where you can still read "Dear Anna". The cat that has gone under the counter and will not come out.
- Ham, mutton, tallow, "smells a bit of sheep", Grandad, "my mother's old bread knife", Peter who borrowed it.
- Stage dialect: "I'm sat", "come to that", "mind you", "a lad of six", "our Margaret".
- "..., and that's four Christmases ago now." The trailing clause with a date in it is the same punchline with a comma in front.
- One oddly precise household detail in every line.

### Third list: what the first rewrite of the village came up with

Seven writers followed the rules above, and a reader who hunted for the machine still found it. 38 % of the lines ended on a clause hung on with a comma, against 12 % for people. All of it was written once more.

- The punchline after a comma. "He put the bell back in the night, and it has not said a word since." Move the odd fact to the front, and let the line end on something dull: the request, a name, a place. Cover the last clause: if the rest is only plain, the line leans on its tail.
- Every line the same length. People say "Anything for a burn?" as well. A quarter of what people say is under 50 letters. Do not fill a line because there is room.
- "I have a problem, so what can I do about it?" Not once in 7,000 lines written by people.
- A question with its reason as a tail: "Could I have a light, because..." A question ends when it has been asked.
- News told as questions, or without a subject ("Got the goat down"). Whole sentences: who did what.
- Somebody has started, begun or stopped doing a small thing, and you are meant to shiver. Say what he did.
- "What would you do if a pig had sat on you?" People own up: "A pig sat on me."
- "Something pretty", "something warm", "something sweet", straight after "I need". Name a thing, use a verb, refuse one.
- A list of three with a joker last, on a label. Two labels in three have nothing funny in them. The funny ones are funny because the seller is honest about a fault.
- Funny uncles, aunts, priests, millers and neighbours. Most people come on their own account.
- A hint that says "It has to be something that". Let them react to the wrong thing first, each in their own way.
- A thank you that says "Good" and then something wry. Many are two words, because they are on their way out.
- One tic for each person, in every line. A tic belongs in one line out of five. Give them a way of thinking: Holm avoids the question, Ida bargains, Jonas does not finish.
- "I'd be glad of", "Would you have", "I'd be grateful", from everybody. Keep that sort of thing for one person.
- "Since breakfast", "all week", "this morning" in place of the odd numbers. Leave the time out.
- Things and animals that look at you, wave, pretend or are polite about it. Animals eat, bolt, stink and fall asleep.

### Fourth list: what was left after that

- The question first, and the reason in a sentence of its own after it: "What gets soot off? I hugged the chimney sweep." It was a quarter of all requests in the village and nearly half of the small jobs, because it is how you obey the third list. People do it perhaps one time in ten. The trouble alone, the request alone, five words, a false start, an order, an answer to something the shopkeeper must have asked: use them all.
- The odd fact packed into a long subject: "The ship's crew that saw the anchor and sailed into my garden would like to..." Nobody talks like that.
- The same joke in two places, by two writers who could not see each other.

## What to do instead

1. **Put the joke inside the sentence.** Not at the end, and not after a full stop. "The conductor's given up on the hen and sold her a season ticket."
2. **Many lines have no joke.** People ask for things. A label says what a thing is. About every third line is only plain and well said, and that is what lets the others be funny.
3. **One breath.** Most lines are one sentence with a because, a who, a so that, an if or a when in it. The reason and the request belong together.
4. **People say I'm, don't, it's, there's, you'd.** They also ask, exclaim, begin with "Well" or "Could you", put things in brackets, and correct themselves. Not all of them, and not in every line.
5. **Different mouths.** See below. If a line could be said by the next person in the queue, it is not done.
6. **Short is for when it counts.** In the big scenes a sentence of four words may stand alone, once, because everything around it is longer.
7. **The meaning stays.** What the line gives away, what it hides, what it asks for and what is planted in it is the same as before. A clue is still a clue.

The deck: `tools/voice.js deal` gives each line a form drawn at random (one breath, a question, plain, two sentences, a label). It is there so that taste does not choose the same shape every time. Follow it nine times out of ten.

Still true: no em or en dashes, no "not X but Y" and no "X isn't A. It's B.", no italics, no emoji, English a native speaker would say aloud, customers' lines at most 128 letters.

## Whose words they are

**The label on a thing** (the line in `RAW`) is something written on a tag, in a different hand in each place. A tag seldom has a verb in the first person and never a moral.

- The village: Sundry's own price tags from 1887. A shopkeeper who wants to sell it and is too honest to manage: quality, use, how it is sold, a warning. "Best hemp, sold by the fathom." "Keep away from the curtains, and from Anton."
- The city: whoever copied it out of the manual. Instructions, capacity, approved use, see also. "For indoor use, one household at a time."
- The sea: a chandler's stock list and what the finder wrote on it. Where it was fished up, what state it is in, what it is still good for.
- The night: notes for the relief. What to look out for, when it was last seen to. "Turn once an hour, and mind the left side."

**What the game says when you mix** (`PAIR`, `SAY`) is somebody leaning on the counter beside you, watching what you do and talking while you do it. Says "you" and "that", uses contractions, reacts, guesses, sometimes only says what happened. Never sums up.

**The book and the news** (`DEEDS`, ends of stories, what is written after a sale) are told the way a village tells it on: full sentences, with who and why, a little unreliable.

**The stranger** speaks in whole, courteous, old-fashioned sentences, and is the only one who never uses a contraction.

### The village

- **Gudrun**, ferrywoman. Shouts, because she is used to a river between her and whoever she talks to. Starts in the middle, calls the boat "she", owns up to it before you can ask. Exclamation marks are hers.
- **Anton**, baker. Has been up since two and cannot stop: long sentences hooked together with "and" and "so", forgets what he came for and finds it again at the end.
- **Little Ida**, seven. "Can I have", "because", "and then". Reasons like a lawyer from things her mother actually said. Never cute, never aware that it is funny.
- **Mayor Magnus.** Speaks for the record: "It has been put to me that", "as I'm sure you'll agree", the passive when something is his fault. Long, and polite to voters.
- **Birte**, widow. Light and sociable, "dear", "you know how it is", mentions husbands the way others mention the weather. The alarming part is always in a subordinate clause.
- **Sister Agnes.** Gentle, practical, exact about hours. Apologises for asking. Her complaints about God are phrased as thanks.
- **Viggo**, poet. Starts grandly and has to change the word halfway: "a silence, no, a hush". Adjectives in threes are his, and nobody else's. Easily hurt.
- **Old Tore.** Slow, wanders off, "now what was it", "I don't suppose you'd have". Talks round the thing that matters and gets there late.
- **Doctor Holm.** Doubles his words as if one of them might be right: "a sort of a, what we call a". Hides in long words, then asks you a plain question.
- **Solveig**, blacksmith. Few words and all of them about the work. The only one who may be clipped, and she is never funny on purpose.
- **Ragnar**, retired raider. Hearty and very careful to be polite, as somebody who has been told to. Asks how these things are done.
- **Fru Lund**, piano teacher. Corrects as she goes, "one" for "I", ends in a question that is an instruction. "Would you be so kind."
- **Jonas**, sixteen. "Like", "or whatever", "it's fine", trails off. Mumbles the important part.
- **Kaja**, inventor. Talks fast about what went wrong as if it were a result: "so the good news is". Technical words used correctly.
- **Sundry**, when he is there. A shopkeeper of eighty who has had only a wall to talk to. Warm, embarrassed, explains string.
- **The captain.** Sells everything he says. Never answers the question that was put to him.
- **A customer without a name** talks like people do in a queue: half apologising, a bit too much information, no jokes on purpose.
