// DOM overlay HUD. Operates on elements declared in index.html.
const $ = (id) => document.getElementById(id);

export const HUD = {
  setScore(n) { $('score').childNodes[1].nodeValue = n.toLocaleString(); },
  setLevel(n) { $('level').textContent = 'LEVEL ' + n; },
  setLives(n, total) { $('lives').textContent = '❤️'.repeat(Math.max(0, n)) + '🤍'.repeat(Math.max(0, total - n)); },

  // Distance meter fills on a sliding scale so it always reads sensibly.
  setDistance(meters) {
    $('dist-val').textContent = Math.floor(meters) + 'm';
    const intoLevel = ((meters % 250) / 250) * 100;
    $('meter-fill').style.height = intoLevel.toFixed(1) + '%';
  },

  showLevelUp() {
    const el = $('levelup');
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 1100);
  },

  setPower(pct, visible) {
    const p = $('power');
    p.style.display = visible ? 'block' : 'none';
    $('power-fill').style.width = (pct * 100).toFixed(0) + '%';
  },

  setHint(text) { const h = $('hint'); h.textContent = text; h.style.opacity = text ? 1 : 0; },

  showRunEnd(score, best, earned, wallet) {
    $('end-score').textContent = score.toLocaleString();
    $('end-best').textContent = best.toLocaleString();
    $('end-earned').textContent = earned.toLocaleString();
    $('end-wallet').textContent = wallet.toLocaleString();
    $('end').classList.add('show');
  },
  hideRunEnd() { $('end').classList.remove('show'); },
};
