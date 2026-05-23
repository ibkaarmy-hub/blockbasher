---
stage: 01-spec
produces: build contract (what + when, not how)
scope_decision: "Everything in spec" — all 11 points are in-scope for the project
date: 2026-05-23
---

# Block Basher — Build Contract

This is the source of truth for what the game must do. It defines WHAT and WHEN,
not HOW. Stage 03 (core) and Stage 04 (extended) build against it. All numbers
reference named constants in `_config/game-domain.md` — never hardcode.

## Scope & build order
All features are in-scope. They must be built in dependency order — a castle or a
leaderboard is meaningless until the core run loop is fun. Recommended order:

1. **Core loop** (Stage 03): launch → bounce → bash → score → distance → level-up → run-end.
2. **Visual variety** (Stage 04a): islands every 5 levels.
3. **Cosmetics & economy** (Stage 04b): skins, earnable blocks/unlocks, currency.
4. **Castle builder** (Stage 04c): place blocks, save/load castle.
5. **Multiplayer/compete** (Stage 04d): backend, leaderboard, share/visit castles.
   Requires a backend decision (see §8) — must be planned before coded.

---

## 1. Entities

| Entity | Appearance | Required behavior |
|--------|-----------|-------------------|
| Cannon | Rustic wooden toy cannon at Z=0 | Launch point; aims; shows power gauge during aim |
| Player cube | Bright orange cube, white `:-)` face, glowing edges | Obeys physics; bounces; bashes; can wear skins |
| Steps | Alternating `--step-blue` / `--step-orange`, low-poly | Endless descending staircase; treads are bounce surfaces |
| Grey block | `--grey-block` with `--grey-block-crack` lines | Sits on a step; destroyed on contact; explodes into debris |
| Neon rails | `--neon-green` / `--neon-pink` glowing edges | Track boundary; side-hit = penalty; past them = fall off |
| Neon arches | Green/pink glowing arches over track | Decorative + framing; mark milestones/islands |
| Debris | Small grey low-poly shards | Spawned on bash; gravity-affected; fade out |

## 2. Launch (state: LAUNCH)
- Player sets **angle** and **power** (`LAUNCH_POWER_MIN`..`LAUNCH_POWER_MAX`).
- Input: drag/hold to charge power, release to fire (mouse + touch).
- On fire: cube leaves cannon with initial velocity; state → DESCENDING.
- **Acceptance:** power gauge visibly fills while charging; release fires with proportional speed.

## 3. Descent & bouncing (state: DESCENDING)
- Apply `GRAVITY` each frame.
- Collision with a step tread = a **bounce**, not a slide: reflect vertical velocity ×`BOUNCE_RESTITUTION`.
- Every clean tread bounce ADDS `BOUNCE_SPEED_GAIN × levelMultiplier` to horizontal velocity (positive feedback loop).
- **Acceptance:** cube visibly bounces step-to-step; horizontal speed increases with each bounce; it never slides flat along treads.

## 4. Bashing (state event: BASH)
- Cube overlaps a grey block →
  1. Grey block instantly destroyed.
  2. Particle explosion (8–16 debris shards, gravity, fade).
  3. `+BASH_SCORE` (500) to score.
  4. `+BASH_SPEED_BOOST × levelMultiplier` to horizontal velocity.
- **Acceptance:** all four effects fire on every grey-block hit, with no frame hitch.

## 5. Rails (state event: RAIL_HIT)
- Side contact with a neon rail: `RAIL_PENALTY` speed loss + a visible wobble (loss of stability), but the run continues.
- Going past the rail entirely (off the side) → state RUN_END.
- **Acceptance:** glancing a rail slows + wobbles but keeps going; leaving the track ends the run.

## 6. Level-up (state event: LEVEL_UP)
- Crossing each `LEVEL_DISTANCE` (250m) boundary triggers a level up:
  1. Level += 1.
  2. `levelMultiplier ×= LEVEL_SPEED_MULT` (1.08) — permanent, compounding, applies to all future speed gains.
  3. Cube briefly glows rainbow (~1s emissive hue cycle).
  4. Stylized `LEVEL UP` text bursts on screen (brand voice).
- **Acceptance:** level-ups fire exactly at each 250m; multiplier compounds; rainbow + text show.

## 7. Distance meter & HUD
- Vertical meter, left edge: 0m at the cannon, grows as the cube advances down +Z.
- Bottom-left: Score (large), Level (smaller).
- Right edge: vertical command icons — Launch/Rocket (top), Settings Gear (bottom).
- **Acceptance:** meter reads 0m at launch and tracks position accurately; score/level update live.

## 8. Endless track & run-end
- Track is procedurally extended ahead of the cube and culled behind it.
- RUN_END when the cube falls off the side past the rails (or stalls to ~0 speed).
- On RUN_END: show final score + best (persisted), offer relaunch. Brand voice ("Whoops!", "NEW BEST").
- **Acceptance:** can play indefinitely with stable performance; run-end shows score/best and relaunch.

---

## Extended features (Stage 04)

### 9. Islands every 5 levels
- Every `ISLAND_EVERY` (5) levels, swap the canyon/sky/arch accent palette (steps stay blue/orange).
- **Acceptance:** visible palette change at levels 5, 10, 15…; defined in design-system.

### 10. Skins
- Player can change the cube's skin (material/pattern/shape variant); selection persists (localStorage).
- **Acceptance:** selecting a skin changes the cube and survives reload.

### 11. Earn different blocks / unlocks
- Score (or a derived currency) unlocks new skins/blocks. Unlock state persists.
- **Acceptance:** reaching a threshold unlocks an item; unlocks persist across sessions.

### 12. Build-your-own castles
- A separate editor mode: place blocks on a grid/voxel space to build a castle; save/load as JSON locally.
- **Acceptance:** can place/remove blocks, save a castle, reload it later.

### 13. Compete with other players (multiplayer)
- Phase 1: global leaderboard (best distance/score).
- Phase 2: publish your castle; visit/run other players' castles.
- **Requires a backend** (e.g. Supabase). A `multiplayer-plan.md` with data model + host choice must be approved before coding.
- **Acceptance:** scores submit and a ranked board displays; later, castles are shareable.

---

## Global acceptance criteria (a tester can check)
- [ ] Launch power is player-controlled and proportional.
- [ ] Cube bounces (never slides) and gains speed per bounce.
- [ ] Grey blocks: destroy + particles + 500pts + boost, every time.
- [ ] Rails penalize + wobble; off-track ends the run.
- [ ] Level-up every 250m: compounding ×1.08, rainbow, text.
- [ ] Distance meter accurate from 0m; score/level live.
- [ ] Islands change every 5 levels.
- [ ] Skins selectable and persisted; unlocks persisted.
- [ ] Castle editor saves/loads.
- [ ] Leaderboard submits and ranks; castles shareable (after backend).
- [ ] Runs at smooth framerate on target platform; no console errors.
