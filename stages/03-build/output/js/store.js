// Coin wallet + skin ownership, persisted in localStorage. Plus the store UI.
import { SKINS, skinById } from './skins.js';

const K_COINS = 'bb_coins', K_OWNED = 'bb_owned', K_SKIN = 'bb_skin';

export const Store = {
  coins() { return +(localStorage.getItem(K_COINS) || 0); },
  addCoins(n) { localStorage.setItem(K_COINS, this.coins() + n); return this.coins(); },
  owned() {
    const raw = localStorage.getItem(K_OWNED);
    const set = new Set(raw ? JSON.parse(raw) : []);
    set.add('classic'); // default always owned
    return set;
  },
  owns(id) { return this.owned().has(id); },
  buy(id) {
    const s = skinById(id);
    if (this.owns(id) || this.coins() < s.cost) return false;
    localStorage.setItem(K_COINS, this.coins() - s.cost);
    const set = this.owned(); set.add(id);
    localStorage.setItem(K_OWNED, JSON.stringify([...set]));
    return true;
  },
  selected() { return localStorage.getItem(K_SKIN) || 'classic'; },
  select(id) { if (this.owns(id)) { localStorage.setItem(K_SKIN, id); return true; } return false; },
};

// Render the store grid. onChange(skin) fires when the selected skin changes.
export function renderStore(onChange) {
  const grid = document.getElementById('store-grid');
  document.getElementById('coins-val').textContent = Store.coins().toLocaleString();
  grid.innerHTML = '';
  for (const s of SKINS) {
    const owned = Store.owns(s.id), sel = Store.selected() === s.id;
    const card = document.createElement('div');
    card.className = 'skin-card' + (sel ? ' selected' : '');
    const hex = '#' + s.color.toString(16).padStart(6, '0');
    const swatch = s.rainbow
      ? 'background:linear-gradient(135deg,#ff2ea6,#ffd700,#39ff14,#27e1ff)'
      : `background:${hex}`;
    card.innerHTML = `
      <div class="swatch" style="${swatch}">:)</div>
      <div class="skin-name">${s.name}</div>
      <button class="skin-btn">${sel ? 'SELECTED' : owned ? 'SELECT' : `🪙 ${s.cost}`}</button>`;
    const btn = card.querySelector('.skin-btn');
    if (sel) btn.disabled = true;
    btn.onclick = () => {
      if (owned) { Store.select(s.id); }
      else if (Store.buy(s.id)) { Store.select(s.id); }
      else { btn.textContent = 'NEED MORE 🪙'; setTimeout(() => renderStore(onChange), 700); return; }
      onChange(skinById(Store.selected()));
      renderStore(onChange);
    };
    grid.appendChild(card);
  }
}
