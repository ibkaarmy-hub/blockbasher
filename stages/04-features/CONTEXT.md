# Stage 04 — Extended Features

**Job:** Layer on the spec's stretch features ONTO the working v1 game — skins,
earnable blocks, island variety, build-your-own castles, and multiplayer. Do these
only after stage 03's core loop is fun. Build them in the user's priority order
(see questionnaire section D).

## Inputs
| Source | File/Location | Scope | Why |
|--------|---------------|-------|-----|
| Working game | `../03-build/output/` | Full | The base to extend |
| Build contract | `../01-spec/output/build-contract.md` | Deferred-features section | Intended behavior |
| Design system | `../../_config/design-system.md` | Islands + palette | Skin/island visuals |
| Brand | `../../_config/brand.md` | Full | Naming + tone for unlocks |

## Process (one feature at a time — each is its own sub-task)
1. Confirm priority order with the user before starting (questionnaire D).
2. **Skins:** swap player cube material/shape; persist choice (localStorage).
3. **Earnable blocks / unlocks:** currency from score; unlock list; persist.
4. **Islands every 5 levels:** rotate canyon/sky/arch palettes from design-system.
5. **Castle builder:** simple grid/voxel placement editor; save/load castle JSON locally.
6. **Multiplayer / compete:** scope a backend (leaderboard first, then shared castles).
   Pick a host (e.g. Supabase) and write a `multiplayer-plan.md` BEFORE coding it.
7. Keep each feature in its own module; don't bloat the core loop.

## Checkpoints
- Before multiplayer code: present the backend plan + data model and get approval (it's the biggest commitment).
- After each feature: confirm it's fun and stable before starting the next.

## Audit
- [ ] Core v1 loop still works and isn't slowed by the new feature.
- [ ] Persisted data (skins, unlocks, castles) survives reload.
- [ ] Each feature is an isolated module, not tangled into main loop code.
- [ ] Visuals reuse design-system tokens.

## Outputs
| Artifact | Location | Format |
|----------|----------|--------|
| Feature modules | `output/` | JS modules + updated game |
| Multiplayer plan | `output/multiplayer-plan.md` | Markdown (written before its code) |
