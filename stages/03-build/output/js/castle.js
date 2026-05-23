// Build-your-own-castle: a front-facing grid the player draws, saved to localStorage,
// and used by the track to spawn the castles you smash through.
const K = 'bb_castle';
export const CASTLE_COLS = 11;
export const CASTLE_ROWS = 7;

// Default castle: wall (cols 1..9, bottom 3), battlements, two corner towers.
function defaultCells() {
  const set = new Set();
  const add = (c, r) => set.add(c + ',' + r);
  for (let c = 1; c <= 9; c++) for (let r = 4; r <= 6; r++) add(c, r); // wall (rows 4-6 = bottom 3)
  for (let c = 1; c <= 9; c += 2) add(c, 3);                          // battlements
  for (const c of [0, 10]) for (let r = 2; r <= 6; r++) add(c, r);    // corner towers
  return set;
}

export const Castle = {
  cells() {
    const raw = localStorage.getItem(K);
    if (raw) return new Set(JSON.parse(raw));
    return defaultCells();
  },
  save(set) { localStorage.setItem(K, JSON.stringify([...set])); },
  reset() { localStorage.removeItem(K); },
  default: defaultCells,
};

// Render the editable grid. Returns nothing; reads/writes a working Set held by the UI.
export function renderBuilder() {
  const grid = document.getElementById('builder-grid');
  grid.style.gridTemplateColumns = `repeat(${CASTLE_COLS}, 1fr)`;
  let working = Castle.cells();

  function paint() {
    grid.innerHTML = '';
    for (let r = 0; r < CASTLE_ROWS; r++) {
      for (let c = 0; c < CASTLE_COLS; c++) {
        const key = c + ',' + r;
        const cell = document.createElement('div');
        cell.className = 'bcell' + (working.has(key) ? ' on' : '');
        cell.onclick = () => { working.has(key) ? working.delete(key) : working.add(key); paint(); };
        grid.appendChild(cell);
      }
    }
  }
  paint();

  document.getElementById('builder-save').onclick = () => { Castle.save(working); close(); };
  document.getElementById('builder-clear').onclick = () => { working = new Set(); paint(); };
  document.getElementById('builder-default').onclick = () => { working = Castle.default(); paint(); };
  document.getElementById('builder-close').onclick = close;
  function close() { document.getElementById('builder').classList.remove('show'); if (Castle._onClose) Castle._onClose(); }
}
