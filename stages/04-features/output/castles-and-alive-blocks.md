---
stage: 04-features
feature: alive grey blocks + in-world castles; steering fix; descent physics rework
status: built & verified in browser
date: 2026-05-23
---

# Stage 04b — Alive Blocks, Castles, and Physics Fixes

## Bug fixes (from playtest feedback)
- **Inverted steering** — left input moved the cube right. Cause: under this camera (+Z forward, +Y up), world +X renders to screen-left. Fix: negate strafe direction in `physics.js` (`targetVx = -steerDir * MAX_STRAFE`). Verified: a far-left input now drives the cube in +X off the left edge.
- **Cube flying too high / over the blocks** — at high forward speed the ballistic arc couldn't keep up with the steeply, fast-descending staircase, so the cube floated far above the steps (measured ~13 units) and sailed over blocks. Fix: a **skim ceiling** (`MAX_HOVER`) that tracks the tread — the cube bounces on the tread but is pinned just above it, so it hugs the descending steps at any speed. Skim contact also grants the bounce speed-gain (throttled to ~1/step) so the escalation loop still works. Verified: hop height now stays ~1.5 units; the cube bashes blocks on a straight run.

## New features
- **Alive grey blocks** — every grey block now has a cartoon face (eyes + worried frown) on the side facing the player, via a shared canvas texture on the block's -Z material. They idle-**wiggle** (rotation + bob) through `Track.animate(t)`, called each frame.
- **Castles** — `Track._buildCastle()` spawns a bashable castle every `CASTLE_EVERY` (26) steps: a back wall, battlements, and two corner towers, all built from the alive blocks and registered for collision. The player smashes through them for big point/speed bursts.

## Implementation notes
- `track.js`: block bookkeeping moved to per-step `blockEntries[]` arrays (a castle adds many blocks to one step group); shared block material array + geometry; face texture; castle builder; idle animation.
- Tuning added to `_config/game-domain.md` + `constants.js`: `MAX_HOVER`, `HOP_MIN/MAX`, `MAX_STRAFE`, `STRAFE_RESPONSE`.

## Build-your-own-castle editor (spec 8 & 11 — the editor half)
- **`js/castle.js`** — saves/loads a castle design (11×7 front grid of `col,row` cells) to localStorage (`bb_castle`), with a default castle pattern.
- **Editor UI** (`#builder` overlay) — tap cells to draw your castle silhouette; SAVE / DEFAULT / CLEAR / CLOSE. Opened from the prominent **"🏰 MAKE YOUR OWN CASTLE"** start-screen button, a 🏰 command icon, or the run-end BUILD button.
- **`track.js`** — `_buildCastle()` now reads the saved grid, so the castles you smash through on the track are the one you designed. Grid col→x (centered), row→height.
- Still deferred: the **"compete with other players"** half (sharing/visiting castles, leaderboard) — needs the multiplayer backend.

## Other playtest changes
- **Spacebar / W / ↑ jump** (`JUMP_VELOCITY`): a deliberate jump breaks the skim ceiling, then re-engages on the way down so the cube resumes hugging the steps. Hint updated.
- **Stop button** (⏹️ command icon): ends the current run and shows the results card (banks coins).
- **Reduced speed** (per feedback): `MAX_FORWARD` 80→40, launch power 12-36→8-20, `BOUNCE_SPEED_GAIN` 1.5→0.8, `BASH_SPEED_BOOST` 6→4. Canonical values updated in `_config/game-domain.md`.
