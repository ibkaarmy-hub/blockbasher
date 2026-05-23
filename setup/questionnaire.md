# One-Time Setup Questionnaire

Run this ONCE. Answer all questions in a single pass. Your answers update the
`_config/` files (design-system, brand, game-domain). After that, never run it again
unless your preferences change.

> Defaults are already filled into `_config/` from the original spec. Only answer
> the questions where you want something different from the default.

## A. Platform & tech
1. Target platform: **desktop browser**, **mobile/touch**, or **both**? (default: both, mouse + touch)
2. Any framework preference, or keep it dependency-light Three.js + vanilla JS? (default: vanilla)
3. Should runs be saved between sessions (best score, unlocks)? (default: yes, localStorage)

## B. Feel & difficulty
4. Should it feel forgiving (hard to die) or twitchy/skill-heavy? (default: forgiving, speed-focused)
5. Faster ramp or slower ramp on the speed feedback loop? (tweaks `BOUNCE_SPEED_GAIN`)
6. Distance per level — keep 250m, or shorter for more frequent reward? (default: 250m)

## C. Look
7. Keep the spec palette (orange cube, blue/orange steps, peach canyon, neon green/pink)?
   If not, paste any colors or a reference image you want to match.
8. Camera: locked behind the cube, or a slightly cinematic swing? (default: eased rear-high follow)

## D. Scope priority for stage 04 (rank what matters most)
9. Of these, which do you want FIRST after the core game is fun?
   - change skins
   - earn different blocks
   - build-your-own castles
   - compete with other players (multiplayer)

## E. Anything else
10. Sound/music wanted in v1? Any other must-haves?

---
*When the user answers, apply changes to the relevant `_config/` file and note the date.*
