# Stage 02 — Visual Design + UI Mockup

**Job:** Lock the look-and-feel and produce a static HTML mockup of the HUD so the
build stage has a visual target. Confirm colors/fonts/layout before any game code.

## Inputs
| Source | File/Location | Scope | Why |
|--------|---------------|-------|-----|
| Build contract | `../01-spec/output/build-contract.md` | UI + states sections | What must be shown |
| Design system | `../../_config/design-system.md` | Full | Canonical colors/fonts/layout |
| Brand | `../../_config/brand.md` | Voice | HUD copy tone |

## Process
1. Read the build contract's UI requirements and the design system.
2. Build `output/mockup.html` — a single self-contained file showing the HUD over a
   placeholder scene backdrop: left distance meter, bottom-left score/level, right command
   icons, and a hidden-by-default `LEVEL UP` burst element.
3. Use ONLY tokens from design-system.md (reference them; do not invent new colors).
4. If new tokens are genuinely needed, add them to `_config/design-system.md` first (canonical home), then use them.
5. Write `output/design-notes.md` noting any decisions/additions for the build stage.

## Checkpoints
- After backdrop + meter styling: screenshot/describe and confirm direction before finishing icons + level-up burst.

## Audit
- [ ] All colors/fonts trace to design-system.md tokens.
- [ ] All four UI regions present (distance meter, score/level, command icons, level-up burst).
- [ ] Mockup is a single self-contained HTML file that opens with no server.
- [ ] HUD copy matches brand voice (short, punchy, playful).

## Outputs
| Artifact | Location | Format |
|----------|----------|--------|
| HUD mockup | `output/mockup.html` | Self-contained HTML+CSS |
| Design notes | `output/design-notes.md` | Markdown |
