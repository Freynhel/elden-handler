# Elden Handler

Interactive Elden Ring questline guides. The first guide, **The Duskborn Route**, weaves five questlines into a single playthrough:

- Melina is spared from the Forge of the Giants.
- Hyetta's questline grants the Frenzied Flame, claimed as late as possible.
- Millicent's questline yields Miquella's Needle, which quells the flame at Dragonlord Placidusax's arena.
- Fia's questline yields the Mending Rune of the Death-Prince, with D's twin kept away from her.
- The Dung Eater is killed for good.

Progress is stored in the browser (localStorage), so no account is needed.

## Stack

React 19, Vite, Tailwind CSS 4, shadcn/ui (Radix), lucide-react and Bun, matching the spoilerless-souls project.

## Scripts

```sh
bun install
bun run dev      # local development
bun run build    # production build into dist/
bun run lint
bun run deploy   # publish dist/ to GitHub Pages
```

## Adding a guide

1. Create `src/guides/<guide-id>/` exporting a guide object (see `duskborn-route/meta.js`).
2. Register it in `src/guides/registry.js`.
3. If it covers a new game, add a theme at `src/themes/games/<game-id>.css`, import it in `src/index.css` and set the guide's `themeId`.

## Images

Character portraits and item icons belong to the game, not to a guide, so every guide of that game can share them:

- `src/games/elden-ring/assets/characters/`: square portraits, 480 px WebP.
- `src/games/elden-ring/assets/items/`: item icons, 112 px WebP with transparency.
- `src/games/elden-ring/items.js` and `portraits.js`: the catalogs guides import from.

Steps reference an item with `item: ITEMS.<NAME>`, and questlines set a `portrait` and an `emblem`.

## Sources

Questline steps were researched on the [Fextralife Elden Ring Wiki](https://eldenring.wiki.fextralife.com/) and cross-checked on the [Elden Ring Wiki (wiki.gg)](https://eldenring.wiki.gg/), which also supplied the character and item images. Elden Ring and its artwork belong to FromSoftware and Bandai Namco.
