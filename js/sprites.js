// The picture shown while you talk to a woman: her build, skin, hair and what she has on, in pastels only.
// createSprite(n, w) draws it and spriteDesc(n, w) says it in words. w is her outfit from clothes.js; without one she gets a plain top and skirt.
// It's drawn from assets/sprites/sheet.png, and from simple shapes until that has loaded, or if it can't be read (such as when the page is opened as a file).
const PASTELS = { '#f5c6d6': 'pale pink', '#d4c4f0': 'lilac', '#c8e0f0': 'pale blue', '#d8f0c8': 'soft green', '#f0e0c8': 'cream', '#f0d0c8': 'peach', '#e8d0f0': 'pale mauve', '#c8f0e0': 'mint' }, PASTEL = Object.keys(PASTELS);
const SKIN = { fair: '#f6d9c6', freckled: '#f3d0b8', light: '#efc9ac', olive: '#d9b08a', 'light tan': '#dcae86', tan: '#cb9a70', 'warm brown': '#b07a52', brown: '#96633f', 'deep brown': '#75482d', 'dark brown': '#5c3823' };
const HAIR_TONE = { black: '#2c272a', 'dark brown': '#4a3230', brown: '#6b4a3a', 'light brown': '#94694a', blonde: '#e3c386', auburn: '#8d4a35', red: '#b85f3f', silver: '#c9c9d2', greying: '#8f8a92', white: '#d8d3d6', 'dyed chestnut': '#7d4632', 'dyed copper': '#c07748', 'dyed pink': '#eaa9c0', 'dyed blue': '#9dbbe0' };
const PLAIN = { top: { s: 'top', on: true }, bottom: { s: 'skirt', on: true, skirt: true } };
const clothColor = n => PASTELS[n.clothColor] ? n.clothColor : PASTEL[0], secondColor = n => PASTEL[(PASTEL.indexOf(clothColor(n)) + 3) % PASTEL.length];
const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');


// ---------- from the sheet ----------
// The sheet has a 44 by 120 cell for the body in a vest, one per hairstyle, then the body without the vest. The top half is colour, the lower half says which part each pixel is (part number times 18).
const STYLES = ['pixie', 'bob', 'shoulder', 'long', 'wavy', 'verylong', 'ponytail', 'bun', 'twintails', 'curly'];
const STYLE_OF = { cropped: 'pixie', bobbed: 'bob', 'shoulder-length': 'shoulder', 'long, straight': 'long', 'long, wavy': 'wavy', 'very long': 'verylong', 'tied-back': 'ponytail', 'pinned-up': 'bun', 'twin-tailed': 'twintails', curly: 'curly', braided: 'ponytail' };
const CW = 44, CH = 120, LEFT = 6, TOP = 8, FACE = 1, HAIRS = 2, CLOTH = 3, PANTS = 4, ARM = 5, FAR_ARM = 6, CHEST = 7, MIDRIFF = 8, LEGS = 9, FEET = 10, NECK = 11, TORSO = 12;
const lum = (r, g, b) => r * 0.3 + g * 0.59 + b * 0.11, rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)), BARE = [236, 184, 140], BARE_LUM = lum(...BARE);
let _sheet = null;
function readSheet(img) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data, cells = [];
  for (let k = 0; k <= STYLES.length + 1; k++) { const part = new Uint8Array(CW * CH), col = [], sum = {}; for (let y = 0; y < CH; y++) for (let i = 0; i < CW; i++) { const a = (y * c.width + k * CW + i) * 4, b = ((y + CH) * c.width + k * CW + i) * 4, j = y * CW + i, p = d[b + 3] ? Math.round(d[b] / 18) : 0; part[j] = p; col[j] = [d[a], d[a + 1], d[a + 2]]; if (p) { const s = sum[p] = sum[p] || [0, 0]; s[0] += lum(...col[j]); s[1]++; } } const mean = {}; for (const p in sum) mean[p] = sum[p][0] / sum[p][1]; cells.push({ part, col, mean }); }
  return cells;
}
function loadSheet(done) { if (typeof Image === 'undefined') return; const img = new Image(); img.onload = () => { try { _sheet = readSheet(img); _sprite = ['', '']; done && done(); } catch {} }; img.src = 'assets/sprites/sheet.png'; }

const shapeOf = w => {   // how a garment is shaped, from its name and flags
  const t = w.top, name = t.n || t.s, none = /vest|camisole|sundress|slip|strappy|nightdress|gym top|sports top|crochet|scoop/.test(name) || (t.s === 'top' && t.low), long = !/T-shirt/.test(name) && /shirt|blouse|jumper|cardigan|hoodie|polo|gown|sleeved|velvet|shirt dress/.test(name);
  return { sleeve: none ? 0 : long ? 57 : 37, low: !!t.low, high: /polo|high-neck/.test(name), cropped: /cropped/.test(name) };
};
// Underwear keeps the colour its name gives it, softened to sit with the pastels.
const underColor = (i, plain) => rgb(/black/.test(i.n) ? '#4a4248' : /red/.test(i.n) ? '#c9707a' : /white/.test(i.n) ? '#efe8ea' : /pink/.test(i.n) ? '#f2bccb' : plain);
const STRAPS = [13, 23], inBra = (x, y, sports, band) => (y >= (sports ? 28 : band - 2) && y <= band) || (y < 34 && (sports ? x > 10 && x < 15 || x > 21 && x < 25 : STRAPS.includes(x)));
// With nothing on below: a small dark patch, sized by her pubic hair setting in the same five steps as the text. Bare is just skin.
// Each spot is [y, x, how strongly it's painted], so the patch fades into her skin at the edges.
const PATCH = [[], [[58, 19, 0.75], [59, 19, 0.75]], [[57, 19, 0.6], [58, 18, 0.45], [58, 19, 0.85], [58, 20, 0.45], [59, 19, 0.85]], [[57, 18, 0.55], [57, 19, 0.85], [57, 20, 0.55], [58, 18, 0.85], [58, 19, 0.95], [58, 20, 0.85], [59, 18, 0.5], [59, 19, 0.95], [59, 20, 0.5]], [[56, 18, 0.45], [56, 19, 0.6], [56, 20, 0.45], [57, 17, 0.5], [57, 18, 0.9], [57, 19, 0.95], [57, 20, 0.9], [57, 21, 0.5], [58, 17, 0.4], [58, 18, 0.95], [58, 19, 0.95], [58, 20, 0.95], [58, 21, 0.4], [59, 18, 0.8], [59, 19, 0.95], [59, 20, 0.8], [60, 19, 0.9]]], PATCH_COLOR = '#2c272a';
// Her breasts are a matched pair, drawn far then near and sized by her bust. She's turned a little, so the far one shows past her side.
// The size goes up in half-pixel steps with the centre moved to suit, which keeps the curves round and even. Each is round below its middle (cy) and slopes up into her chest above it. Past a medium size they hang lower, with a longer slope and lower nipples.
const breastsOf = bust => { const k = Math.max(0, Math.min(1, bust / 100)), sag = Math.max(0, k - 0.4) / 0.6, step = Math.round(k * 6) / 2, r = 3.35 + step, on = v => Math.round(v - step % 1) + step % 1, both = { cy: on(34.2 + k * 1.2 + sag * 2.2), ry: r, rise: r * (1.05 + sag * 0.45), taper: 0.25 + sag * 0.2, drop: 0.3 + sag * 1.2, line: 0.84 - k * 0.22, sag }; return [{ ...both, cx: on(23.5 + k * 1.1), rx: r, nip: 0.4, inner: -1 }, { ...both, cx: on(15.1 - k * 1.1), rx: r, nip: 0.6, inner: 1 }]; };
// Pasties shaped to the nipple: [y, x, how much darker than her skin], from the nipple.
const PASTIES = [[0, 0, 0.9], [0, 1, 0.86], [1, 0, 0.84], [1, 1, 0.78]];
const patchOf = n => PATCH[Math.min(4, Math.max(0, Math.floor((Number.isFinite(+n.pubic) ? +n.pubic : 0) / 100.01 * 5)))];
function layered(n, w) {   // clothes that are off are left out, down to pasties a little darker than her skin
  const dressed = w.top.on, bra = !dressed && w.bra && w.bra.on ? w.bra : null, under = w.under && w.under.on && !w.under.aside ? w.under : null;
  const body = _sheet[dressed ? 0 : STYLES.length + 1], head = _sheet[1 + Math.max(0, STYLES.indexOf(n.hairStyle || STYLE_OF[n.cut] || 'shoulder'))], g = shapeOf(w), t = rgb(clothColor(n)), l = w.top.dress ? t : rgb(secondColor(n)), low = w.top.dress ? w.top : w.bottom || PLAIN.bottom, b = low.on ? low : { off: true, tight: true },  skin = rgb(SKIN[n.skin] || SKIN.light).map(v => v * 0.97), hair = rgb(HAIR_TONE[n.hair] || HAIR_TONE['dark brown']);
  const shows = c => rgb(c).reduce((d, v, i) => d + Math.abs(v - skin[i]), 0) > 95, trim = [clothColor(n), secondColor(n), '#c9b4f0'].find(shows) || '#c9b4f0', thong = under ? underColor(under, trim) : null, aside = b.off && w.under && w.under.on && w.under.aside, hairy = b.off && !under ? patchOf(n) : [];   // plain underwear stands out from her skin; 
  const num = (v, d) => Number.isFinite(+v) ? +v : d, pair = breastsOf(num(n.bust, 50)), band = Math.round(pair[0].cy + pair[0].ry), layer = () => new Array(CW * CH), at = (x, y) => (y + TOP) * CW + x + LEFT, dye = (c, r) => c.map(v => v * Math.max(0.3, Math.min(1.14, r))), far = layer(), mid = layer(), near = layer(), hem = b.off ? 0 : b.short ? 69 : b.skirt ? 86 : 97, shoes = l.map(v => v * 0.6);
  for (let j = 0; j < CW * CH; j++) {
    const p = body.part[j]; if (!p) continue; const y = Math.floor(j / CW) - TOP, x = j % CW - LEFT, c = body.col[j], L = lum(...c), r = p === CLOTH ? L / _sheet[0].mean[CLOTH] : L / BARE_LUM, seam = p === PANTS && [j - 1, j + 1, j + CW].some(k => body.part[k] !== PANTS) ? 0.78 : 1.05, flesh = () => skin.map((v, i) => Math.min(255, v * c[i] / BARE[i])); let out;
    if (p === CLOTH) out = dye(t, !g.low && y < 34 && x > 9 && x < 25 ? Math.max(r, 0.94) : r); else if (p === TORSO) out = bra && inBra(x, y, /sports/.test(bra.n), band) ? dye(underColor(bra, trim), y === band ? 0.72 : r) : flesh(); else if (p === PANTS) out = !b.off ? dye(l, 1.04) : thong ? dye(thong, seam) : aside && y < 57 ? dye(underColor(w.under, trim), seam) : flesh(); else if (p === CHEST) out = g.low ? flesh() : dye(t, Math.max(r, 0.9)); else if (p === NECK) out = !dressed ? flesh() : g.high || (!g.low && y > 23) ? dye(t, r) : flesh();
    else if (p === MIDRIFF && b.off) out = under && y > 55 && !/thong/.test(under.n) ? dye(thong, r) : flesh(); else if (p === MIDRIFF) out = g.cropped && y < 55 ? flesh() : w.top.dress ? dye(t, r) : dye(l, y < 55 ? 0.86 : 1.04); else if (p === ARM || p === FAR_ARM) out = dressed && y < g.sleeve ? dye(t, y >= g.sleeve - 1 ? r * 0.75 : r) : flesh(); else if (p === LEGS) out = !b.skirt && y < hem ? dye(l, y >= hem - 1 ? r * 0.75 : y < 64 && x > 8 && x < 26 ? Math.max(r, 1.02) : r) : flesh(); else if (p === FEET) out = b.off ? flesh() : dye(shoes, r); else out = flesh();
    (p === FAR_ARM ? far : p === ARM ? near : mid)[j] = out;
  }
  if (!dressed) for (let j = 0; j < CW * CH; j++) if (_sheet[0].part[j] === FAR_ARM) far[j] = skin.map((v, i) => Math.min(255, v * _sheet[0].col[j][i] / BARE[i]));
  const span = y => { let a = CW, z = -1; for (let i = 0; i < CW; i++) if (mid[(y + TOP) * CW + i]) { a = Math.min(a, i - LEFT); z = i - LEFT; } return [a, z]; };
  if (b.skirt) {   // over the legs, straight or flared
    let [a, z] = span(54); for (let y = w.top.dress ? 52 : 50; y < hem; y++) { const s = span(y); if (b.tight) { a = y < 62 ? Math.min(a, s[0]) : Math.max(a, Math.min(a + 0.12, s[0])); z = y < 62 ? Math.max(z, s[1]) : Math.max(s[1], z - 0.2); } else if (y > 54) { a -= 0.16; z += 0.16; }
      const A = Math.round(a), Z = Math.round(z); for (let x = A; x <= Z; x++) { const k = (x - A) / (Z - A), fold = !b.tight && y > 58 && (x * 2 + Math.floor(k * 3)) % 7 === 0 ? 0.1 : 0; mid[at(x, y)] = dye(l, x === A || x === Z || y === hem - 1 ? 0.55 : 1.06 - Math.abs(k - 0.32) * 0.5 - fold - (y < 51 ? 0.18 : 0)); } }
  } else if (!b.off && !b.tight && !b.short) for (let y = 62; y < hem; y++) { const row = []; for (let x = -LEFT; x < CW - LEFT; x++) row.push(body.part[at(x, y)] === LEGS); for (let i = 1; i < CW - 1; i++) if (!row[i] && (row[i - 1] || row[i + 1])) { const e = at(i - LEFT, y), inn = at(i - LEFT + (row[i - 1] ? -1 : 1), y); if (!mid[e]) { mid[e] = dye(l, 0.55); mid[inn] = dye(l, 0.86); } } }   // looser legs
  const less = (v, k) => v < 0 ? v * k : v, bust = dressed ? less((num(n.bust, 50) - 50) / 50, 0.35) : 0, hips = less((num(n.hips, 50) - 50) / 50, 0.6), build = less((num(n.build, 42) - 42) / 58, 0.3), span2 = y => { let z = -1; for (let i = 0; i < CW; i++) if (shaped[(y + TOP) * CW + i]) z = i - LEFT; return z; }, wave = (y, a, z) => y < a || y > z ? 0 : Math.sin(Math.PI * (y - a) / (z - a)), shaped = layer(), moved = {};
  for (let y = 21; y < CH - TOP; y++) { const [a, z] = span(y); if (z < 0) continue; const side = hips * 2.2 * wave(y, 46, 82) + build * 1.8 * wave(y, 30, 96), A = a - Math.round(side), Z = z + Math.round(side + bust * 3.2 * wave(y, 27, 42)), m = 16; moved[y] = x => Math.round(x < m ? m - (m - x) * (m - A) / (m - a) : m + (x - m) * (Z - m) / Math.max(1, z - m)); for (let x = A; x <= Z; x++) { const from = x < m ? m - (m - x) * (m - a) / (m - A) : m + (x - m) * (z - m) / Math.max(1, Z - m); shaped[at(x, y)] = mid[at(Math.round(from), y)]; } }
  for (let y = 22; y < 46; y++) { const z = span2(y), up1 = span2(y - 1), dn = span2(y + 1); if (z > Math.max(up1, dn)) { shaped[at(z - 1, y)] = shaped[at(z, y)]; shaped[at(z, y)] = undefined; } }   // no one-pixel spikes
  const paint = (y, x, mix) => { const j = at(x, y); if (shaped[j]) shaped[j] = shaped[j].map(mix); }, ink = rgb(PATCH_COLOR), by = moved[58](19) - 19;   // after the reshaping, so they keep their size
  for (const [y, x, k] of hairy) paint(y, x + by, (v, i) => v + (ink[i] - v) * k);
  if (!dressed) for (const { cx, cy, rx, ry, rise, taper, drop, line, sag, nip, inner } of pair) {
    const X = cx + moved[36](Math.round(cx)) - Math.round(cx), sports = bra && /sports/.test(bra.n), tone = bra && underColor(bra, trim), down = y => (y - cy) / (y < cy ? rise : ry), across = (x, y) => { const v = down(y); return (x - X) / rx / (v < 0 ? 1 - taper * v * v : 1); }, inside = (x, y) => across(x, y) ** 2 + down(y) ** 2 <= 1, tint = f => skin.map((s, i) => Math.min(255, s * f ** (f < 1 ? [0.9, 1.15, 1.5] : [0.65, 1, 1.5])[i]));
    for (let y = Math.ceil(cy - rise); y <= cy + ry + 1; y++) for (let x = Math.floor(X - rx); x <= X + rx + 1; x++) {
      const j = at(x, y), under = shaped[j]; if (!inside(x, y)) { if (under && !bra && sag > 0 && y > cy && inside(x, y - 1)) shaped[j] = under.map(c => c * (1 - sag * 0.12)); continue; }   // a soft shadow under the bigger ones
      if (!inside(x, y - 1) && !inside(x, y + 1)) continue; const u = across(x, y), v = down(y), low = v > 0 && !inside(x, y + 1), side = !inside(x + 1, y) || !inside(x - 1, y);
      const f = low ? line : side && v > -0.1 ? line + 0.12 : 1.13 - 0.05 * Math.round(6 * Math.max(0, Math.min(1, Math.hypot(u + 0.1, v + 0.15) - 0.3))), covered = tone && (sports || v >= -0.55 + 0.45 * Math.max(0, u * inner) || (y < cy && STRAPS.includes(x))), blend = covered ? 1 : Math.max(0, Math.min(1, (v + 1) * 1.3));   // the top runs into her chest
      shaped[j] = covered ? dye(tone, f) : !under || (!inside(x + 1, y) && !shaped[j + 1]) ? tint(side ? 0.55 : f) : tint(f).map((c, i) => under[i] + (c - under[i]) * blend); }
    if (!bra) for (const [dy, dx, k] of PASTIES) paint(Math.round(cy + drop) + dy, Math.round(X + nip) + dx, (v, i) => v * (i ? k : k + 0.08));   // redder as well as darker, or it looks grey
  }
  const canvas = document.createElement('canvas'); canvas.width = CW; canvas.height = CH; const ctx = canvas.getContext('2d'), img = ctx.createImageData(CW, CH), up = Math.round(Math.max(-1, Math.min(1, (num(n.height, 165) - 165) / 22)) * 4), knee = 84 + TOP;   // taller or shorter below the knee
  const top = layer(); for (let j = 0; j < CW * CH; j++) { const p = head.part[j]; if (p) { const c = head.col[j]; top[j] = p === HAIRS ? hair.map(v => v * Math.max(0.4, Math.min(1.35, 1 + (lum(...c) / head.mean[HAIRS] - 1) * 0.85))) : skin.map((v, i) => Math.min(255, v * c[i] / BARE[i])); } }
  for (let y = 0; y < CH; y++) { const from = y >= knee ? y : Math.min(knee - 1, y + up); if (from < 0) continue; for (let x = 0; x < CW; x++) { const j = from * CW + x, c = top[j] || near[j] || shaped[j] || far[j]; if (c) img.data.set([c[0], c[1], c[2], 255], (y * CW + x) * 4); } }
  ctx.putImageData(img, 0, 0); return canvas;
}
const createSprite = (n, w = PLAIN) => _sheet ? layered(n, w) : simple(n, w);

// ---------- from simple shapes ----------
function simple(n, w = PLAIN) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64; const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false;
  const box = (c, x, y, wd, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(wd), Math.round(h)); }, mid = (c, y, wd, h = 1) => { const r = Math.round(wd / 2); box(c, 32 - r, y, r * 2, h); };
  const num = (v, d) => Number.isFinite(+v) ? +v : d, build = num(n.build, 42) / 100, bust = num(n.bust, 50) / 100, hips = num(n.hips, 50) / 100, tall = Math.max(0, Math.min(1, (num(n.height, 165) - 147) / 43));
  const skin = SKIN[n.skin] || SKIN.light, dark = shade(skin, 0.86), hair = HAIR_TONE[n.hair] || HAIR_TONE['dark brown'], cut = n.cut || '', dress = w.top.dress, item = dress ? w.top : w.bottom || PLAIN.bottom, top = w.top.on ? clothColor(n) : skin, low = !item.on ? skin : dress ? top : secondColor(n), lower = item.on ? item : { short: true, tight: true };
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
  if (!w.top.on) { const c = w.bra && w.bra.on ? '#e6cfd6' : clothColor(n); if (w.bra && w.bra.on) mid(c, by, bw, 4); else { box(dark, 28, by + 1, 2, 2); box(dark, 34, by + 1, 2, 2); } } if (!item.on) { if (w.under && w.under.on) { mid('#e6cfd6', hip, hiW, 1); mid('#e6cfd6', hip + 1, 5, 2); } else if (patchOf(n).length) mid(PATCH_COLOR, hip + 1, 2 + patchOf(n).length / 2, 2); }
  mid(hair, head - 1, 8, 1); mid(hair, head, 10, 2); box(hair, 27, head + 2, /cropped/.test(cut) ? 0 : 1, 4); box(hair, 36, head + 2, /cropped/.test(cut) ? 0 : 1, 4);
  if (long) { box(hair, 26, head + 2, 2, 16); box(hair, 36, head + 2, 2, 16); } if (/curly/.test(cut)) for (const [x, y] of [[25, 1], [25, 5], [37, 1], [37, 5], [29, -2], [33, -2]]) box(hair, x, head + y, 2, 3);
  box('#3a2a30', 29, head + 4, 1, 1); box('#3a2a30', 34, head + 4, 1, 1); mid(shade(skin, 0.7), head + 6, 2, 1); return canvas;
}
function spriteDesc(n, w = PLAIN) {
  const top = `${PASTELS[clothColor(n)]} ${w.top.s}`, b = w.top.dress ? '' : w.bottom || PLAIN.bottom, cut = (n.cut || '').replace(',', ' and');
  return `A ${top}${b ? ` and ${/[^s]s$/.test(b.s) ? '' : 'a '}${PASTELS[secondColor(n)]} ${b.s}` : ''}, with ${[cut, n.hair || 'dark'].filter(Boolean).join(' ')} hair.`;
}
function undressedDesc(n, w) {   // what she still has on, during sex
  const list = [w.top.on && `a ${PASTELS[clothColor(n)]} ${w.top.s}`, !w.top.on && w.bra && w.bra.on && w.bra.n, w.bottom && w.bottom.on && `${/[^s]s$/.test(w.bottom.s) ? '' : 'a '}${PASTELS[secondColor(n)]} ${w.bottom.s}`, !(w.bottom && w.bottom.on) && !(w.top.on && w.top.dress) && w.under && w.under.on && w.under.n + (w.under.aside ? ', pulled aside' : '')].filter(Boolean);
  return list.length ? `${w.top.on && (w.top.dress || w.bottom.on) ? 'Still in' : 'Down to'} ${andList(list)}.` : 'Everything’s off.';
}
let _sprite = ['', ''];   // the last one drawn, since the screen redraws on every tap
function spriteURL(n, w) { const key = JSON.stringify([n.id, n.height, n.build, n.bust, n.hips, n.skin, n.hair, n.cut, n.hairStyle, n.clothColor, n.pubic, w]); if (_sprite[0] !== key) _sprite = [key, createSprite(n, w).toDataURL()]; return _sprite[1]; }
