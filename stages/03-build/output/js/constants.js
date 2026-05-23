// Canonical tuning — sourced from _config/game-domain.md. Do not hardcode elsewhere.
export const GRAVITY = -30;            // u/s^2 (downward, -Y)
export const LAUNCH_POWER_MIN = 8;     // u/s
export const LAUNCH_POWER_MAX = 20;    // u/s
export const BOUNCE_RESTITUTION = 0.45;
export const HOP_MIN = 6.5;            // floor on bounce velocity (always hops)
export const HOP_MAX = 9.5;            // cap so the cube never flies over the blocks
export const MAX_HOVER = 1.5;          // skim ceiling above tread — cube hugs the descending steps
export const JUMP_VELOCITY = 16;       // upward velocity of a spacebar jump (breaks the skim ceiling)
export const BOUNCE_SPEED_GAIN = 0.8;  // forward (+Z) speed added per clean tread bounce
export const BASH_SPEED_BOOST = 4;     // forward speed added on grey-block destroy
export const BASH_SCORE = 500;
export const RAIL_PENALTY = 4;         // forward speed lost on rail graze
export const LEVEL_DISTANCE = 250;     // meters per level
export const LEVEL_SPEED_MULT = 1.08;  // permanent compounding multiplier per level
export const ISLAND_EVERY = 5;         // levels between island palette swaps
export const STEP_HEIGHT = 1.2;        // vertical drop per step (u)
export const STEP_DEPTH = 3.0;         // forward run per step (u)

// Track / steering
export const TRACK_HALF_WIDTH = 6;     // rails sit at +/- this X
export const MAX_STRAFE = 9;           // top lateral speed (u/s) — crisp steering
export const STRAFE_RESPONSE = 12;     // how fast lateral speed eases to target
export const CUBE_SIZE = 1.0;          // player cube edge length
export const MAX_FORWARD = 40;         // safety cap on forward speed

// Colors (from _config/design-system.md)
export const COLORS = {
  playerOrange: 0xff7a1a,
  stepBlue: 0x2e7dd1,
  stepOrange: 0xe8732b,
  canyonPeach: 0xf4c9a3,
  skyTop: 0xffd9a0,
  skyBottom: 0xffb36b,
  greyBlock: 0x8a8f99,
  greyCrack: 0x5c616b,
  neonGreen: 0x39ff14,
  neonPink: 0xff2ea6,
  uiCyan: 0x27e1ff,
  white: 0xffffff,
};

// Island accent palettes (cycled every ISLAND_EVERY levels). Steps stay blue/orange.
export const ISLANDS = [
  { ground: 0xf4c9a3, skyTop: 0xffd9a0, skyBottom: 0xffb36b, arch: 0x39ff14 }, // desert
  { ground: 0xa8d8c0, skyTop: 0xcdeafc, skyBottom: 0x8fd0e6, arch: 0xff2ea6 }, // mint isle
  { ground: 0xd8b3e8, skyTop: 0xffe0f0, skyBottom: 0xd79be0, arch: 0x39ff14 }, // candy
  { ground: 0xf2d49b, skyTop: 0xffe8b0, skyBottom: 0xffc46b, arch: 0x27e1ff }, // dunes
];
