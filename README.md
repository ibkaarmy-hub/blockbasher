# Block Basher

An endless 3D arcade launcher: fire a smiley cube down an infinite staircase,
bounce to build speed, bash grey blocks for points, hit distance milestones to level up.

This project is organized with **ICM** (Interpretable Context Methodology). Instead of
one giant prompt, the work is split into sequential stages. Each stage folder has a
`CONTEXT.md` (its job brief) and an `output/` (what it produces). You review each
output before moving to the next stage.

## How to use this with Claude
1. Open Claude Code in this folder. `CLAUDE.md` loads automatically.
2. (Once) Run the questionnaire: open `setup/questionnaire.md` and answer it — it fills `_config/`.
3. Work a stage: "work stage 01" → review `stages/01-spec/output/` → "work stage 02" → etc.
4. Edit any output file by hand if you want; the next stage picks up your edits.

## Stages
| # | Folder | Does | Output |
|---|--------|------|--------|
| 1 | `stages/01-spec` | Structure rules, entities, scoring, milestones | `build-contract.md` |
| 2 | `stages/02-design` | Visual design system + HTML mockup | `design-system.md`, `mockup.html` |
| 3 | `stages/03-build` | The playable Three.js game (v1 core loop) | `index.html` + JS |
| 4 | `stages/04-features` | Skins, earnable blocks, castle builder, multiplayer | feature modules |
| 5 | `stages/05-deploy` | Packaging + hosting | deploy notes |

## v1 scope
Launch → bounce-to-build-speed → bash blocks → score + distance meter → level-up.
Castles, multiplayer, skins, earnable blocks are stage 04 (after the core loop is fun).

## Run the game
Once stage 03 produces `stages/03-build/output/index.html`, open it in a browser
(or serve the folder: `python -m http.server` then visit the printed URL).
