# BLOCK BASHER — Project Anchor (Layer 0)

**What this is:** An endless 3D arcade launcher game. The player fires a sentient
smiley cube down a massive descending staircase, bouncing on steps to build
velocity and bashing grey blocks for points. Built as a browser game (Three.js).

**Methodology:** This workspace follows ICM (Interpretable Context Methodology).
Each numbered stage in `stages/` does one job and hands its `output/` to the next.
Read only the context a stage needs. Review every output before advancing.

## Folder map
```
CLAUDE.md            ← you are here (always loaded)
CONTEXT.md           ← router: which stage for which task
README.md            ← human notes (not for loading)
_config/             ← Layer 3: stable rules (design-system, brand, game-domain)
shared/              ← cross-stage source material (the original game spec)
setup/               ← one-time questionnaire
stages/
  01-spec/           ← turn the raw spec into a structured build contract
  02-design/         ← visual design system + HTML UI mockup
  03-build/          ← the playable Three.js game (v1 core loop)
  04-features/       ← skins, earnable blocks, castle builder, multiplayer
  05-deploy/         ← packaging + hosting notes
```

## Tech stack
- Three.js (3D rendering), vanilla JS modules, single static site.
- Custom lightweight physics (gravity + step-bounce velocity accumulation).
- No build tooling required for v1; runs from a static `index.html`.
- Persistence (skins, unlocks): localStorage for v1; backend deferred to stage 04.

## Guardrails
- One stage, one job. Don't build in the spec stage; don't redesign in the build stage.
- Canonical sources: colors/fonts live only in `_config/design-system.md`.
- Output folders are the handoff points. Edit any output before running the next stage.
- v1 scope = launch → bounce → bash → score → distance meter → level-up.
  Multiplayer/castles/skins are stage 04, not v1.
- Keep CLAUDE.md < 800 tokens, stage CONTEXT.md < 80 lines, references < 200 lines.
