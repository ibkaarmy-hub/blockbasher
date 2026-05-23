// Design-your-own-block: pick a body + glow color, saved to localStorage as a custom skin.
const K = 'bb_custom';
const toHex = (n) => '#' + n.toString(16).padStart(6, '0');

export function customSkin() {
  const raw = localStorage.getItem(K);
  if (!raw) return null;
  const d = JSON.parse(raw);
  return { id: 'custom', name: 'My Block', color: d.color, emissive: d.emissive };
}

export function renderDesigner(onSave, onClose) {
  const cur = customSkin() || { color: 0xff7a1a, emissive: 0xff7a1a };
  const body = document.getElementById('design-color');
  const glow = document.getElementById('design-glow');
  const preview = document.getElementById('design-preview');
  body.value = toHex(cur.color);
  glow.value = toHex(cur.emissive);

  const sync = () => {
    preview.style.background = body.value;
    preview.style.boxShadow = `0 0 26px ${glow.value}, inset 0 0 12px rgba(255,255,255,.25)`;
  };
  body.oninput = sync; glow.oninput = sync; sync();

  document.getElementById('design-save').onclick = () => {
    const skin = { color: parseInt(body.value.slice(1), 16), emissive: parseInt(glow.value.slice(1), 16) };
    localStorage.setItem(K, JSON.stringify(skin));
    localStorage.setItem('bb_skin', 'custom');   // make the custom block active
    onSave({ id: 'custom', name: 'My Block', ...skin });
    close();
  };
  document.getElementById('design-close').onclick = close;
  function close() { document.getElementById('designer').classList.remove('show'); if (onClose) onClose(); }
}
