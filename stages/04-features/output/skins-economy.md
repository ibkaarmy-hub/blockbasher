---
stage: 04-features
feature: skins + earnable-block economy (spec points 9 & 10)
status: built & verified in browser
date: 2026-05-23
---

# Stage 04a — Skins & Economy

First stage-04 feature, layered onto the working stage-03 game. No backend (localStorage).

## What was added
- **`js/skins.js`** — skin catalog (id, name, cost, color, emissive, optional metalness/rainbow). 6 skins: Classic (free), Cyan (250), Neon Pink (500), Toxic Green (800), Gold Bar (1500), Rainbow Rush (3000).
- **`js/store.js`** — `Store` wallet/ownership API over localStorage (`bb_coins`, `bb_owned`, `bb_skin`) + `renderStore()` that builds the skin grid and handles buy/select.
- **`js/player.js`** — refactored: `createPlayer(skin)` + `applySkin(player, skin)` recolor the cube, smiley, glow, and metalness live; rainbow skin permanently hue-cycles.
- **`main.js`** — spawns with the saved skin; awards coins on run-end (`floor(score/8)`); 🛒 shop icon + store overlay (pauses game); applies skin changes live.
- **`hud.js`** / **`index.html`** — run-end card shows coins earned + wallet; store overlay markup + styles.

## How it plays
- Earn coins from every run (score-based). Open 🛒 to spend them on skins; owned skins are free to re-select. Everything persists across sessions.

## Verified
- Store opens with 6 skins + wallet; buying deducts coins and marks owned; selecting swaps the cube live; all state persists through reload (tested via DOM + localStorage assertions).

## Not yet done in stage 04
- **Earnable *block types*** beyond skins (the spec also implies different *blocks*) — currently only player skins. Could extend the catalog to alternate cube shapes.
- **Castle builder** (spec 8/11), **multiplayer/compete** (spec 8) — multiplayer still requires an approved `multiplayer-plan.md` before any code.
