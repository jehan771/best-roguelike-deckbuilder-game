# EMBERDECK — Forge of the Drowned Sun

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/jehan771/best-roguelike-deckbuilder-game/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/jehan771/best-roguelike-deckbuilder-game/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A complete roguelike deckbuilder in the browser, built for the
[make.fun best roguelike deckbuilder game bounty](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

Climb 13 floors of the sunken forge on a branching **map of rooms** — fights,
elites, rests, shops, events and a treasure vault — drafting cards after every
win, forging upgrades, and collecting relics, until the road ends at the boss:
**THE DROWNED SUN**.

- **Deck, hand, energy:** 3 Energy, draw 5, draw/discard piles with counts,
  reshuffle, exhaust, powers. 37 cards with Burn / Poison / Thorns /
  Vulnerable / Weak synergies, each with an upgraded form.
- **Honest enemy intents:** the banner above every enemy (ATTACK 12, DEFEND,
  BUFF, HEX) is exactly the move it executes. 8 enemy types, 2 elites, 1 boss,
  all hand-drawn SVG.
- **12 relics**, seeded runs, synthesized WebAudio sound and ambient music,
  keyboard (1–9, E/Space, Esc) and mouse, no network, no libraries.

## Play

Serve `game/` with any static server and open `index.html`:

```sh
python3 -m http.server -d game 8080   # then http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output and writes `dossier.json` via `vendor/makefun-game.ts`.

## Layout

- `game/js/cards.js` — the card pool and reward rolls
- `game/js/enemies.js` — enemy art, stats and intent patterns
- `game/js/relics.js` — relic definitions
- `game/js/map.js` — the branching map of rooms
- `game/js/combat.js` — the combat engine (energy, status, intents)
- `game/js/render.js` — icons, cards, arena and every screen
- `game/js/audio.js` — synthesized sound, no audio files
- `game/js/main.js` — run state, room flow, input

MIT licensed. Original names, art, sounds and design.
