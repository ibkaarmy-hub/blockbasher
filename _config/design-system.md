# Design System (Layer 3 — canonical source for all visuals)

This is the ONE home for colors, fonts, and UI rules. Stages reference it; never redefine.

## Palette
| Token | Hex | Use |
|-------|-----|-----|
| `--player-orange` | `#FF7A1A` | The smiley player cube |
| `--step-blue` | `#2E7DD1` | Alternating staircase step A |
| `--step-orange` | `#E8732B` | Alternating staircase step B |
| `--canyon-peach` | `#F4C9A3` | Low-poly desert canyon ground/walls |
| `--sky-top` | `#FFD9A0` | Upper sky gradient |
| `--sky-bottom` | `#FFB36B` | Lower sky / horizon haze |
| `--grey-block` | `#8A8F99` | Destructible target blocks |
| `--grey-block-crack` | `#5C616B` | Crack lines on target blocks |
| `--neon-green` | `#39FF14` | Glowing arches / guide rails |
| `--neon-pink` | `#FF2EA6` | Glowing arches / guide rails (alt) |
| `--ui-cyan` | `#27E1FF` | Neon bubble UI text + meter fill |
| `--ui-glow` | `#FFFFFF` | White smiley face + edge glow |

## Typography
- **UI / HUD:** rounded "bubble" display font. Use `"Baloo 2"`, fallback `"Fredoka"`, then system rounded sans. Heavy weight (700–800), generous letter-spacing for `SCORE`, `LEVEL`, `LEVEL UP`.
- All HUD text gets a neon outer glow (`text-shadow`) in `--ui-cyan` or matched accent.

## UI layout (screen regions)
- **Left edge:** vertical Distance meter, 0m at bottom, fills upward as distance grows.
- **Bottom-left:** Score (big) and Level (smaller) stacked.
- **Right edge:** vertical stack of round command icons — Launch/Rocket (top), Settings Gear (bottom).
- **Center, transient:** big stylized `LEVEL UP` burst on milestone.

## Visual feel
- Low-poly / flat-shaded geometry. No textures needed; rely on color + lighting.
- Glowing edges via emissive material or a slightly larger additive-blend wireframe.
- Camera: rear-high third person, eased follow (lerp) behind and above the cube.
- Particle explosions: 8–16 small low-poly grey shards, gravity-affected, fade out.
- Rainbow level-up: cycle player emissive hue for ~1s.

## Islands (every 5 levels)
Swap the canyon accent palette to keep visual novelty. Keep step blue/orange constant;
vary ground + sky + arch accents. Define island palettes here when stage 04 needs them.
