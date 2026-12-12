# Emberdeck — Ascent of the Cinder Spire

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/huahhhas/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/huahhhas/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder for the browser. Climb 13 floors of a burning spire:
draft a card after every battle, read each enemy's intent before it lands,
route through elites, shops, campfires and mysteries on a branching map, hoard
relics — and fell **The Ashen Warden** at the top. Death is permanent; the
deck is yours to build.

![Emberdeck mid-combat: a hand of cards, energy orb, two enemies showing their intents](screenshots/1-cover.jpg)

## How to play

- **Combat** — each turn draw 5 cards and gain 3 Energy. Click a card, then
  click its target. Block absorbs damage but expires next turn. The badge
  above an enemy is its intent: exactly what it will do after you end turn.
- **Status** — Poison ticks every enemy turn, Vulnerable takes +50% attack
  damage, Weak deals 25% less, Strength adds damage to every hit, Dexterity
  adds Block to every guard.
- **The climb** — HP carries between fights. Elites drop relics, shops sell
  cards/relics/healing/card removal, campfires heal 30% or upgrade a card,
  mystery rooms gamble. Route choice is half the game.
- **Keys** — `1`–`9` play cards, `Enter` ends the turn, `D` deck, `M` map,
  `Esc` cancels. Mouse and touch work too.
- **Seeds** — same seed, same spire: map, shuffles, rewards and intents are
  all deterministic. Share a seed and compare climbs.

## Run it

Static files, no build step, no network:

```sh
node serve.ts          # then open http://localhost:8080
```

Hand-in (copies `game/` + `screenshots/` to `/output` and writes the dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/style.css` — page shell and the Cinder Spire theme
- `game/src/data.js` — 28 cards, 10 enemies, 10 relics, 5 events
- `game/src/engine.js` — map generation, combat, rewards (pure logic, no DOM)
- `game/src/ui.js` — screens, targeting, keyboard/mouse/touch input
- `game/src/art.js` — original SVG cast and card icons, drawn from shapes
- `game/src/audio.js` — synthesized WebAudio, no audio files
- `game/src/rng.js` — seeded deterministic randomness
- `main.ts` — hand-in program; `vendor/makefun-game.ts` — kit dossier library
