# Game Domain Knowledge (Layer 3)

Stable facts about how Block Basher plays. The numbers here are the canonical
default tuning — code in stage 03 should import them as named constants, not hardcode.

## Coordinate model
- Cube travels primarily along +Z (down the staircase) and falls along -Y (gravity).
- "Distance" = horizontal progress measured from the cannon at Z=0, reported in meters.
- Each step descends by a fixed `STEP_HEIGHT` and runs `STEP_DEPTH` deep.

## Default tuning constants
| Constant | Value | Meaning |
|----------|-------|---------|
| `GRAVITY` | `-30` u/s² | Downward acceleration |
| `LAUNCH_POWER_MIN/MAX` | `8 / 20` u/s | Player-set initial speed range |
| `BOUNCE_RESTITUTION` | `0.45` | Vertical energy kept per bounce |
| `HOP_MIN / HOP_MAX` | `6.5 / 9.5` | Bounce velocity clamp — always hops, never flies over blocks |
| `JUMP_VELOCITY` | `16` u/s | Upward velocity of a spacebar jump (breaks the skim ceiling) |
| `BOUNCE_SPEED_GAIN` | `+0.8` u/s | Horizontal velocity ADDED per clean tread bounce |
| `BASH_SPEED_BOOST` | `+4` u/s | Velocity added when destroying a grey block |
| `MAX_FORWARD` | `40` u/s | Cap on forward speed |
| `BASH_SCORE` | `500` | Points per grey block |
| `RAIL_PENALTY` | `-4` u/s | Speed lost hitting a neon rail edge |
| `LEVEL_DISTANCE` | `250` m | Distance milestone per level |
| `LEVEL_SPEED_MULT` | `×1.08` | Permanent multiplier to future speed gains per level |
| `ISLAND_EVERY` | `5` levels | Swap canyon/island palette |
| `STEP_HEIGHT` | `1.2` u | Vertical drop per step |
| `STEP_DEPTH` | `3.0` u | Forward run per step |

## Core loop (the feedback engine)
1. Launch with chosen power/angle.
2. Fall, bounce on a tread → `+BOUNCE_SPEED_GAIN × (current level multiplier)`.
3. Hit grey block → destroy + particles + `BASH_SCORE` + `BASH_SPEED_BOOST × mult`.
4. Hit rail → `RAIL_PENALTY`, wobble (lose stability) but keep going.
5. Cross a `LEVEL_DISTANCE` boundary → level up: bump multiplier, rainbow flash, `LEVEL UP`.
6. Repeat forever; track endless (procedurally extend steps ahead, cull behind).

## Win/lose framing
- It's endless — there's no "win". The score and best-distance are the achievement.
- A "run ends" only if the cube falls off the track (off the side past the rails) or stalls.
- On run end: show score + best, offer relaunch.
