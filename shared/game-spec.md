# BLOCK BASHER - Game Specification (original source)

> Read-only. This is the user's original intent. Stage 01 turns it into a build contract.

**Overview:** An endless arcade launcher where the player fires a sentient smiley
block down a massive staircase, using momentum to bash obstacles and gain extreme velocity.

**Core Visuals:**
1. **Perspective:** 3D third-person (rear-high angle) following the cube down the track.
2. **Scene:** An endless staircase (alternating Blue and Orange 3D steps) descending into a peach-colored low-poly desert canyon.
3. **Key Entities:**
   - A rustic wooden toy cannon (launch point).
   - Player: a bright orange 3D cube with a prominent white smiley face `:-)` and glowing edges.
   - Target Blocks: grey, cracked low-poly blocks on the steps that explode on impact.
   - Track Elements: green and pink glowing neon arches and guide rails.
4. **UI:** Neon bubble text. Vertical 'Distance' meter (left), 'Score/Level' displays (bottom left), vertical command icons (right, e.g. Launch Rocket, Settings Gear).

**Mechanics Specifications:**
1. **Launch Phase:** player aims and sets power (trajectory input); block fired from cannon with initial force.
2. **Physics Descent:** gravity + collision physics. Block must *bounce* on step treads, not slide.
3. **Speed Escalation (Bouncing):** every clean bounce on a step tread *adds* to the horizontal velocity vector. Positive feedback loop.
4. **Bashing (the loop):**
   - Grey Block collision = instant destruction + low-poly particle explosion + 500 points + significant velocity boost.
   - Hitting track edges (neon rails) = minor speed penalty; retains momentum but loses stability.
5. **Level Up (winning):** reaching distance milestones (e.g. every 250m) awards a level up:
   - permanent multiplier to all future speed gains.
   - visual effect (block briefly glows rainbow).
   - display stylized `LEVEL UP` text.
6. **Distance Meter:** vertical left meter accurately tracks position relative to starting cannon (0m).
7. Change islands every 5 levels.
8. Build your own castles and compete with other players.
9. Earn different blocks.
10. Change skins.
11. Make more castles.
