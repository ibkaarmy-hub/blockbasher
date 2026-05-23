// Earnable cube skins. `cost` in coins; classic is free/default.
// color = cube + smiley background; emissive = glow tint; metalness optional.
export const SKINS = [
  { id: 'classic', name: 'Classic Smiley', cost: 0,    color: 0xff7a1a, emissive: 0xff7a1a },
  { id: 'cyan',    name: 'Cyan Cool',      cost: 250,  color: 0x27e1ff, emissive: 0x27e1ff },
  { id: 'pink',    name: 'Neon Pink',      cost: 500,  color: 0xff2ea6, emissive: 0xff2ea6 },
  { id: 'green',   name: 'Toxic Green',    cost: 800,  color: 0x39ff14, emissive: 0x39ff14 },
  { id: 'gold',    name: 'Gold Bar',       cost: 1500, color: 0xffd23f, emissive: 0xffae00, metalness: 0.85, roughness: 0.25 },
  { id: 'rainbow', name: 'Rainbow Rush',   cost: 3000, color: 0xffffff, emissive: 0xffffff, rainbow: true },
];

export const skinById = (id) => SKINS.find(s => s.id === id) || SKINS[0];
