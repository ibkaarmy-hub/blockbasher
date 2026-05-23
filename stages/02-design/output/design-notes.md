# Stage 02 — Design Notes

The HUD mockup (`mockup.html`) realizes all four UI regions from the build contract,
using only `_config/design-system.md` tokens. No new tokens were needed.

## Decisions for the build stage
- **Distance meter:** vertical, left edge, `--ui-cyan` border + glow, fill grows bottom→top. `0m` anchored at bottom. In-game the fill % = (distance into current 250m segment) OR total distance scaled — build stage to use total distance with a moving scale so it always reads sensibly.
- **Score/Level:** bottom-left, score large white with cyan glow, level in `--player-orange`. Use comma grouping for score.
- **Command icons:** right edge, vertical. Rocket = pink-accented (primary action), Gear = cyan. Emoji used as placeholders — build stage may swap for SVG/canvas glyphs.
- **LEVEL UP burst:** centered, rainbow gradient text, pop animation ~0.9s. Toggled via `.show` class — build stage triggers it on each milestone.
- **Backdrop:** CSS gradient sky→peach stands in for the Three.js scene; the real game renders behind the same HUD layer.

## Handoff to Stage 03
- Reuse these exact CSS class names / structure for the live HUD so styling carries over.
- HUD is a DOM overlay on top of the Three.js `<canvas>` — keep it separate from the 3D scene.
- Fonts: Baloo 2 (primary), Fredoka (fallback) via Google Fonts link.
