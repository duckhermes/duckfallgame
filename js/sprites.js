// The small picture shown while you talk to a woman: her build, skin, hair and what she has on, in pastels only.
// createSprite(n, w) draws it and spriteDesc(n, w) says it in words. w is her outfit from clothes.js; without one she gets a plain top and skirt.
const PASTELS = { '#f5c6d6': 'pale pink', '#d4c4f0': 'lilac', '#c8e0f0': 'pale blue', '#d8f0c8': 'soft green', '#f0e0c8': 'cream', '#f0d0c8': 'peach', '#e8d0f0': 'pale mauve', '#c8f0e0': 'mint' }, PASTEL = Object.keys(PASTELS);
const SKIN = { fair: '#f6d9c6', freckled: '#f3d0b8', light: '#efc9ac', olive: '#d9b08a', 'light tan': '#dcae86', tan: '#cb9a70', 'warm brown': '#b07a52', brown: '#96633f', 'deep brown': '#75482d', 'dark brown': '#5c3823' };
const HAIR_TONE = { black: '#2b2430', 'dark brown': '#4a3230', brown: '#6b4a3a', 'light brown': '#94694a', blonde: '#e3c386', auburn: '#8d4a35', red: '#b85f3f', silver: '#c9c9d2', greying: '#8f8a92', white: '#ece8ea', 'dyed chestnut': '#7d4632', 'dyed copper': '#c07748', 'dyed pink': '#eaa9c0', 'dyed blue': '#9dbbe0' };
const PLAIN = { top: { s: 'top', on: true }, bottom: { s: 'skirt', on: true, skirt: true } };
const clothColor = n => PASTELS[n.clothColor] ? n.clothColor : PASTEL[0], secondColor = n => PASTEL[(PASTEL.indexOf(clothColor(n)) + 3) % PASTEL.length];
const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

function createSprite(n, w = PLAIN) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64; const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false;
  const box = (c, x, y, wd, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(wd), Math.round(h)); }, mid = (c, y, wd, h = 1) => { const r = Math.round(wd / 2); box(c, 32 - r, y, r * 2, h); };
  const num = (v, d) => Number.isFinite(+v) ? +v : d, build = num(n.build, 42) / 100, bust = num(n.bust, 50) / 100, hips = num(n.hips, 50) / 100, tall = Math.max(0, Math.min(1, (num(n.height, 165) - 147) / 43));
  const skin = SKIN[n.skin] || SKIN.light, dark = shade(skin, 0.86), hair = HAIR_TONE[n.hair] || HAIR_TONE['dark brown'], cut = n.cut || '', top = clothColor(n), dress = w.top.dress, low = dress ? top : secondColor(n), lower = dress ? w.top : w.bottom || PLAIN.bottom;
  const head = Math.round(7 - tall * 4), neck = head + 8, sh = neck + 2, waist = sh + 12, hip = waist + 6, feet = 61, shW = 13 + build * 4, waW = 8 + build * 8, hiW = 12 + hips * 6 + build * 4;
  const long = /long|braided/.test(cut), bob = /shoulder|bob|curly/.test(cut);   // hair behind her first
  if (long) mid(hair, head, 12, 21); else if (bob) mid(hair, head, 13, 11); if (/tied/.test(cut)) mid(hair, head - 3, 5, 4);
  mid(skin, head, 8, 9); mid(dark, head + 8, 4, 1); mid(skin, neck + 1, 4, 2);
  const armX = shW / 2; for (const s of [-1, 1]) { const x = s < 0 ? 32 - armX - 2 : 32 + armX - 1; box(skin, x, sh, 3, 18); box(top, x, sh, 3, w.top.low ? 2 : 7); }   // arms and sleeves
  for (let y = hip; y < feet - 2; y++) { const t = (y - hip) / (feet - 2 - hip), lw = 6 + build * 2 - t * 3; box(skin, 31 - lw + t, y, lw, 1); box(skin, 33 - t, y, lw, 1); }
  for (let y = sh; y < hip + 1; y++) { const wd = y < waist ? shW + (waW - shW) * (y - sh) / (waist - sh) : waW + (hiW - waW) * (y - waist) / (hip - waist); mid(y < waist || dress ? top : low, y, wd); }
  const by = sh + 5, bw = shW - 2 + bust * 5; mid(top, by, bw, 3 + Math.round(bust * 2)); mid(shade(top, 0.87), by + 3 + Math.round(bust * 2), bw - 3, 1);
  if (w.top.low) { mid(skin, sh, 6, 3); mid(dark, sh + 2, 2, 1); } else mid(skin, sh, 4, 1);
  const hem = lower.skirt ? hip + (lower.short ? 7 : 15) : lower.short ? hip + 6 : feet - 3;
  if (lower.skirt) for (let y = hip; y < hem; y++) mid(low, y, hiW + (lower.tight ? 0 : (y - hip) * 0.35)); else for (let y = hip; y < hem; y++) { const t = (y - hip) / (feet - 2 - hip), lw = 7 + build * 2 - t * 3 + (lower.tight ? 0 : t); box(low, 31 - lw + t, y, lw, 1); box(low, 33 - t, y, lw, 1); }
  mid(shade(low, 0.87), dress ? waist : waist + 1, waW, 1); box(shade(low, 0.7), 26, feet - 2, 5, 2); box(shade(low, 0.7), 33, feet - 2, 5, 2);
  mid(hair, head - 1, 8, 1); mid(hair, head, 10, 2); box(hair, 27, head + 2, /cropped/.test(cut) ? 0 : 1, 4); box(hair, 36, head + 2, /cropped/.test(cut) ? 0 : 1, 4);
  if (long) { box(hair, 26, head + 2, 2, 16); box(hair, 36, head + 2, 2, 16); } if (/curly/.test(cut)) for (const [x, y] of [[25, 1], [25, 5], [37, 1], [37, 5], [29, -2], [33, -2]]) box(hair, x, head + y, 2, 3);
  box('#3a2a30', 29, head + 4, 1, 1); box('#3a2a30', 34, head + 4, 1, 1); mid(shade(skin, 0.7), head + 6, 2, 1); return canvas;
}
function spriteDesc(n, w = PLAIN) {
  const top = `${PASTELS[clothColor(n)]} ${w.top.s}`, b = w.top.dress ? '' : w.bottom || PLAIN.bottom, cut = (n.cut || '').replace(',', ' and');
  return `A ${top}${b ? ` and ${/[^s]s$/.test(b.s) ? '' : 'a '}${PASTELS[secondColor(n)]} ${b.s}` : ''}, with ${[cut, n.hair || 'dark'].filter(Boolean).join(' ')} hair.`;
}
let _sprite = ['', ''];   // the last one drawn, since the screen redraws on every tap
function spriteURL(n, w) { const key = JSON.stringify([n.id, n.height, n.build, n.bust, n.hips, n.skin, n.hair, n.cut, n.clothColor, w]); if (_sprite[0] !== key) _sprite = [key, createSprite(n, w).toDataURL()]; return _sprite[1]; }
