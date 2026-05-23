# Stage 03 — Build the Playable Game (v1 core loop)

**Job:** Implement the actual Three.js game that satisfies the build contract and
matches the design mockup. Output is a runnable static site.

## Inputs
| Source | File/Location | Scope | Why |
|--------|---------------|-------|-----|
| Build contract | `../01-spec/output/build-contract.md` | Full | What to implement + acceptance criteria |
| Mockup + notes | `../02-design/output/` | Full | Visual target for HUD |
| Design system | `../../_config/design-system.md` | Full | Colors/fonts/camera |
| Tuning | `../../_config/game-domain.md` | Constants | Define as a `constants.js` shared module |

## Process
1. Read contract, design system, tuning. Re-read game-domain to seed `constants.js` (canonical numbers, imported everywhere — no hardcoding).
2. Scaffold: `index.html`, `js/main.js`, `js/constants.js`, `js/physics.js`, `js/track.js`, `js/player.js`, `js/hud.js`. Load Three.js (CDN or local).
3. Build incrementally and TEST each before moving on:
   a. Scene + camera follow + endless step generation (cull behind, extend ahead).
   b. Player cube with smiley + glow; launch phase (aim/power input).
   c. Physics: gravity + bounce on treads (NOT slide); bounce adds horizontal speed.
   d. Grey blocks: spawn on steps, collision → destroy + particles + score + boost.
   e. Rails: edge hit → penalty + wobble; falling off side → run-end.
   f. HUD wired to live state: distance meter, score, level; LEVEL UP at milestones (+rainbow, +mult).
4. Verify against the contract's acceptance criteria by actually running it in a browser.
5. Save everything under `output/`.

## Checkpoints
- After 3a (scene + camera + steps render): confirm the look before adding gameplay.
- After 3c (bounce-to-build-speed feels right): confirm feel before bashing/rails.

## Audit
- [ ] All tuning values come from `constants.js` (sourced from game-domain.md).
- [ ] Cube BOUNCES on treads and gains horizontal speed per bounce (positive loop works).
- [ ] Grey block: destruction + particles + 500 pts + velocity boost all fire.
- [ ] Distance meter reads 0m at cannon and tracks accurately.
- [ ] LEVEL UP triggers at each 250m: rainbow flash + permanent multiplier + text.
- [ ] Opens and plays from `output/index.html` (served statically); no console errors.

## Outputs
| Artifact | Location | Format |
|----------|----------|--------|
| Playable game | `output/index.html` + `output/js/*` | Static site, Three.js |
