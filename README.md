# Aetheria — Open World Explorer

A premium hand-painted 2D open-world RPG that runs offline in any desktop browser. No build step, no dependencies — open `game/index.html`.

## Highlights
- **Painted key-art title screen** and gold-trimmed HUD (HP / MP / XP, quest tracker, minimap, clock, zone name)
- **4200×3000 open world**, 4 realms: Emerald Forest village, Golden Desert, Frostpeak Snowfield, Ember Wasteland — with lakes, lava pools, roads and 360+ painted props (houses, inn, forge, market, fountain, biome trees)
- **Animated hero** (idle / walk / side / back / sword slash / magic cast) with mage + archer companions following
- **8 monster types** with AI chase/attack: slime, shadow wolf, scorpion, spider, ice wraith, stone golem, ember spirit, and the Ember Dragon boss
- **6-stage quest chain**, 4 NPCs with dialogue, crystal collecting, gold economy, leveling
- **Day/night cycle** with warm light glows, dynamic weather (rain / snow / embers), particles, screen shake, floating damage numbers, vignette
- **WebAudio synthesized SFX + ambient music** (no audio files)
- Save with **P** (localStorage), touch controls on mobile

## Controls
WASD/Arrows move · Shift sprint · Space/Click sword · Q magic · E talk/collect · P save

## Structure
- `game/index.html` — the whole game
- `game/assets/` — 32 hand-painted sprites + title art (generated for this entry, chroma-keyed and sliced)
- `game/main.ts` — entry pointer
- `screenshots/` — 4 scenes composed from the game's real assets
