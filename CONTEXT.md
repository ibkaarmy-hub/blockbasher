# Task Router (Layer 1)

Find your task below, go to that stage, read its `CONTEXT.md`, then work.
Stages run in order — each reads the previous stage's `output/`.

| If the task is about... | Go to | It produces |
|--------------------------|-------|-------------|
| Pinning down rules, entities, scoring, milestones | `stages/01-spec/` | `build-contract.md` |
| Colors, fonts, UI layout, look-and-feel, a mockup | `stages/02-design/` | `design-system.md` + `mockup.html` |
| Writing the actual playable game code | `stages/03-build/` | `index.html` + game JS |
| Skins, earnable blocks, castle builder, multiplayer | `stages/04-features/` | feature modules + plan |
| Hosting, packaging, deploy | `stages/05-deploy/` | deploy notes/config |

## First time here?
Run `setup/questionnaire.md` once to populate `_config/`. Already done? Skip it.

## Rules of the road
- Don't skip ahead: 03-build assumes 01-spec and 02-design outputs exist.
- Stable rules (colors, fonts, voice) live in `_config/` — never duplicate them in a stage.
- The original raw spec lives in `shared/game-spec.md` (read-only source of truth for intent).
