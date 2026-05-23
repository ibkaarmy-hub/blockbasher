---
stage: 04-features
feature: obstacles, moving islands + houses, block designer, UI moves; track-reset fix
status: built & verified in browser
date: 2026-05-23
---

# Stage 04c — Obstacles, Moving Islands, Block Designer

## New features
- **Obstacles** (`track.js`): red hazards — full-width **bars** (jump with SPACE) and offset **pillars** (steer around). Hitting one crashes the run (`ev.crashed` → run end). ~16% chance per eligible step, from step 10 on.
- **Moving islands** (`main.js`): 7 low-poly floating islands that drift, bob, slowly rotate, recycle ahead of the player, and recolor with the island palette on each change.
- **Houses** (`main.js` `makeHouse()`): each floating island carries a cozy house (cream walls, red pyramid roof, door, glowing window, chimney) — "a house for Claude to live in".
- **Design-your-own-block** (`designer.js`): a color designer for the player cube — pick Body + Glow colors with live smiley preview, SAVE persists a custom skin (`bb_custom`) and makes it active. Opened from the cyan **"🎨 DESIGN YOUR OWN BLOCK"** top button, or the run-end DESIGN button.

## UI changes
- The two big rectangle buttons (Make Your Own Castle, Design Your Own Block) moved to the **top** of the screen; in-run hint nudged down to clear them.

## Bug fix
- **Track wasn't resetting between runs** — after a run, the start steps were culled and never rebuilt, so relaunches dropped into a partly-empty track (every run crashed at the same ~208m). Added `Track.reset()` + a `track.update()` in `resetRun()`, so each run rebuilds the staircase from 0 and the track is visible at the start screen.

## Verified (browser)
- Start screen shows both top buttons, a floating island + red-roofed house in the sky, red obstacles on the track, a castle ahead, and the full staircase. Scene inspection: 7 islands (3 parts each incl. house), ~7–11 obstacles. Designer opens with live preview. No console errors.
