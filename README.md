# Word Brew — Anagram Alchemy

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/korket-cengi/word-brew/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/korket-cengi/word-brew/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Word Brew — Anagram Alchemy** is a fast, tense 90-second anagram game. You get a cauldron of 7 letters and must brew as many English words as you can before the potion boils over.

## The twist

- **Combo brewing:** consecutive words that share a letter raise your multiplier — x2, x3, up to x5. Chain words that overlap and your score explodes.
- **Golden letter:** one letter per cauldron glows gold. Any word using it scores double.
- **Perfect Brew:** find a 7-letter word using every cauldron letter for +50 bonus points.
- **Hint:** stuck? Spend 15 points (max 3 per round) to reveal an unfound word.
- **Distill:** spend 20 points (max 2 per round) to swap one cauldron letter for a fresh one — a gamble that can unlock a whole new set of words.
- **6 cauldrons**, each with its own letter set and 30+ curated words, picked deterministically by seed so every run is fair and reproducible. (Note: the MOUNTAIN cauldron has no 7-letter word — its letters spell no common 7-letter English word — so the Perfect Brew bonus is chased in the other five cauldrons.)

## How to play

1. Click the letter tiles or type on your keyboard to build a word (3+ letters).
2. Press **Enter** or **Brew** to submit. Each cauldron letter can be used at most as often as it appears.
3. Each word can only be brewed once.
4. Beat the 90-second timer. Your final screen shows your score, best word, word count, and all the words you missed.

## Controls

| Action | Input |
| --- | --- |
| Add a letter | Click a tile / type a letter |
| Remove last letter | Backspace / Clear button |
| Submit word | Enter / Brew button |
| Hint | Hint button (max 3, −15 pts) |
| Distill | Distill button (max 2, −20 pts) |
| Shuffle tiles | Shuffle button |
| Sound on/off | Mute button |
| New round | Play Again |

## Scoring

- Word points: **word length × 10**
- 7-letter word: **+50 Perfect Brew bonus**
- Combo: consecutive words sharing a letter multiply points — **x2, x3, x4, x5** (max x5); a word sharing no letter resets the combo to x1
- Golden letter: **×2** on any word using it
- Hint: **−15 points**, Distill: **−20 points**

## Run it

```bash
node serve.ts
# open http://localhost:8080/
```

Or just open `game/index.html` directly in a browser — the game is a single self-contained file with no network dependencies. Add `?demo=1` to the URL to watch the autopilot play a few words by itself (handy for testing).

## File structure

```
word-brew/
├── game/
│   └── index.html   # the whole game: CSS + JS inline, no external refs
├── main.ts          # grader entry: copies game/ and writes dossier.json
├── serve.ts         # tiny static server for local testing (port 8080)
├── README.md
├── LICENSE          # MIT
└── .gitignore
```

Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards
