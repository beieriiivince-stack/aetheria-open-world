# Aetheria — Open World Explorer

A hand-painted 2D open-world RPG in a **single TypeScript file** (`main.ts`),
zero dependencies, Canvas2D only. All artwork (53 sprites/textures) is
compressed to WebP and embedded as base64 — no external files, works offline.

Walk east across four connected regions — Emerald Forest village, Sunscar
Desert, Frostveil Peaks and the Ember Wastes — gathering Aether Crystals,
completing a 6-quest chain, leveling up with two companions at your side,
and finally slaying the Ember Dragon. Day/night cycle, zone weather motes,
minimap, NPC dialogue, particles and floating combat text included.

## Play

Open `index.html` directly in a desktop browser (offline, no server needed),
or regenerate it:

```js
import { build } from './main.ts';
import fs from 'node:fs';
fs.writeFileSync('index.html', build());
```

Requires Node.js 22.18+ for the TypeScript entry (type stripping).

## Controls

| Input | Action |
|---|---|
| WASD / Arrow keys | Move |
| Shift | Run |
| Space / J / Z | Sword attack |
| K / X | Magic blast (AoE, costs MP) |
| E / Enter | Talk to NPC |
| Touch / mouse hold | Move toward pointer, tap upper-center to attack |

## Interface (deterministic)

```ts
import { Game, build } from './main.ts';
const game = new Game({ seed: 42 });
game.update(16.7, { keys: new Set(['d']) }); // dtMs, input
game.render(canvas);                          // Canvas2D
game.snapshot();                              // deterministic state summary
const html = build();                         // standalone index.html string
```

Same seed + same inputs = same result. No `Date.now`, no `Math.random`;
all randomness comes from a seeded PRNG and all timing from accumulated
`dtMs`. Input also accepts `{left,right,up,down,attack,cast,interact}`,
`{keys:['a',' ']}` / `{keys:{a:true}}`, and analog `{dx,dy}`.

## Test

```sh
node test.mjs
```

Verifies determinism (same seed identical snapshot, different seed differs),
eastward zone traversal, combat/quest progress, headless render, `build()`
output, and absence of nondeterministic APIs.

## License

MIT — see `LICENSE`.
