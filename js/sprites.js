// The picture shown while you talk to a woman: her build, skin, hair and what she has on, in pastels only.
// createSprite(n, w) draws it and spriteDesc(n, w) says it in words. w is her outfit from clothes.js; without one she gets a plain top and skirt.
// It's drawn from assets/sprites/sheet.png, and from simple shapes until that has loaded, or if it can't be read (such as when the page is opened as a file).
const PASTELS = { '#f5c6d6': 'pale pink', '#d4c4f0': 'lilac', '#c8e0f0': 'pale blue', '#d8f0c8': 'soft green', '#f0e0c8': 'cream', '#f0d0c8': 'peach', '#e8d0f0': 'pale mauve', '#c8f0e0': 'mint' }, PASTEL = Object.keys(PASTELS);
const SKIN = { fair: '#f6d9c6', freckled: '#f3d0b8', light: '#efc9ac', olive: '#d9b08a', 'light tan': '#dcae86', tan: '#cb9a70', 'warm brown': '#b07a52', brown: '#96633f', 'deep brown': '#75482d', 'dark brown': '#5c3823' };
const HAIR_TONE = { black: '#2c272a', 'dark brown': '#4a3230', brown: '#6b4a3a', 'light brown': '#94694a', blonde: '#e3c386', auburn: '#8d4a35', red: '#b85f3f', silver: '#c9c9d2', greying: '#8f8a92', white: '#d8d3d6', 'dyed chestnut': '#7d4632', 'dyed copper': '#c07748', 'dyed pink': '#eaa9c0', 'dyed blue': '#9dbbe0' };
const PLAIN = { top: { s: 'top', on: true }, bottom: { s: 'skirt', on: true, skirt: true } };
const clothColor = n => PASTELS[n.clothColor] ? n.clothColor : PASTEL[0], secondColor = n => PASTEL[(PASTEL.indexOf(clothColor(n)) + 3) % PASTEL.length];
// Pink, peach and cream can pass for bare skin, so on a similar skin they're drawn a stronger shade of the same colour.
const STRONGER = { '#f5c6d6': '#f2b0c8', '#f0d0c8': '#f1ab97', '#f0e0c8': '#fdf8ea' }, onSkin = (hex, skin) => STRONGER[hex] && [1, 3, 5].reduce((d, i) => d + Math.abs(parseInt(hex.slice(i, i + 2), 16) - parseInt(skin.slice(i, i + 2), 16)), 0) < 110 ? STRONGER[hex] : hex;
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

// Necklines, by garment: a V, a scoop, thin straps with a dipping edge, or bare shoulders. How low it goes and how deep the cleavage is follow the same bust steps as outfitText() in clothes.js.
function neckline(t) { const name = t.n || t.s; return !t.low ? /wrap/.test(name) ? 'wrap' : '' : /off-the-shoulder/.test(name) ? 'off' : /camisole|slip|strappy|nightie/.test(name) ? 'straps' : /wrap|robe|fitted|sequinned/.test(name) ? 'v' : 'scoop'; }
const cleavage = bust => bust >= 60 ? 2 : bust >= 35 ? 1 : 0, middle = y => 17 + (y - 22) * 0.38;   // the line between her breasts slants, because she's turned
function bareAt(neck, bust, x, y) {   // whether that spot is above the neckline
  const deep = neck === 'wrap' ? 28 : [32, 35, 37][cleavage(bust)], d = x - middle(y); if (!neck || y > deep) return false; const drop = deep - y;
  if (neck === 'v' || neck === 'wrap') return d > -Math.min(6.2, 0.6 + drop * (cleavage(bust) > 1 && neck === 'v' ? 0.72 : 0.58)) && d < Math.min(4.6, 0.6 + drop * 0.5);
  if (neck === 'scoop') { const k = Math.sqrt(Math.max(0, 1 - ((y - 21) / (deep - 20.5)) ** 2)); return d > -6.4 * k - 0.4 && d < 4.8 * k + 0.4; }
  return y <= deep - Math.min(neck === 'off' ? 3 : 4, Math.abs(d) * (d < 0 ? 0.5 : 0.7));
}
const shapeOf = w => {   // how a garment is shaped, from its name and flags
  const t = w.top, name = t.n || t.s, none = /tank|camisole|sundress|slip|strappy|nightie|gym top|sports top|crochet|scoop/.test(name) || (t.s === 'top' && t.low), long = !/T-shirt/.test(name) && /shirt|blouse|sweater|cardigan|hoodie|turtleneck|robe|sleeved|velvet|shirt dress/.test(name);
  return { sleeve: none ? 0 : long ? 57 : 37, neck: neckline(t), low: !!t.low, high: /turtleneck|high-neck/.test(name), cropped: /cropped/.test(name) };
};
// Underwear keeps the colour its name gives it, softened to sit with the pastels.
const underColor = (i, plain) => rgb(/black/.test(i.n) ? '#4a4248' : /red/.test(i.n) ? '#c9707a' : /white/.test(i.n) ? '#efe8ea' : /pink/.test(i.n) ? '#f2bccb' : plain);
// Each strap runs from her shoulder, over the curve of her chest, to the top of its own cup. She's turned, so both slant the same way.
const strapX = (y, side, bust) => { const t = Math.max(0, Math.min(1, (y - 22) / 11)), cup = nipples(bust)[side].x - (side ? 2.4 : 1.8); return Math.round((side ? 21.4 : 12.2) + (cup - (side ? 21.4 : 12.2)) * t * (0.65 + 0.35 * t)); }, onStrap = (x, y, bust) => x === strapX(y, 0, bust) || x === strapX(y, 1, bust);
const inBra = (x, y, sports, band, bust) => (y >= (sports ? 28 : band - 2) && y <= band && x > 8) || (y < 34 && (sports ? x > 10 && x < 15 || x > 21 && x < 25 : onStrap(x, y, bust)));
// With nothing on below: a small dark patch, sized by her pubic hair setting in the same five steps as the text. Bare is just skin.
// Each spot is [y, x, how strongly it's painted], so the patch fades into her skin at the edges.
const PATCH = [[], [[58, 19, 0.75], [59, 19, 0.75]], [[57, 19, 0.6], [58, 18, 0.45], [58, 19, 0.85], [58, 20, 0.45], [59, 19, 0.85]], [[57, 18, 0.55], [57, 19, 0.85], [57, 20, 0.55], [58, 18, 0.85], [58, 19, 0.95], [58, 20, 0.85], [59, 18, 0.5], [59, 19, 0.95], [59, 20, 0.5]], [[56, 18, 0.45], [56, 19, 0.6], [56, 20, 0.45], [57, 17, 0.5], [57, 18, 0.9], [57, 19, 0.95], [57, 20, 0.9], [57, 21, 0.5], [58, 17, 0.4], [58, 18, 0.95], [58, 19, 0.95], [58, 20, 0.95], [58, 21, 0.4], [59, 18, 0.8], [59, 19, 0.95], [59, 20, 0.8], [60, 19, 0.9]]], PATCH_COLOR = '#2c272a';
// Her breasts are modelled in 3D on her chest, then turned to the angle she's drawn at: 38 degrees to the right, seen from slightly above. So the near one is lower and overlaps the far one, which is in profile.
// Both are the same size. Each is a round weight (at y, radius r) hanging from a smaller one at her upper chest. x is across her, y down, z out from her chest. The bigger they are, the lower they hang.
const TURN = [Math.cos(0.66), Math.sin(0.66)], TILT = [Math.cos(0.26), Math.sin(0.26)], CHEST_W = 9.2, CHEST_D = 5;
const seen = ([x, y, z]) => { const a = x * TURN[0] + z * TURN[1], d = z * TURN[0] - x * TURN[1]; return [a, y * TILT[0] + d * TILT[1], d * TILT[0] - y * TILT[1]]; };   // across and down the picture, then towards you
const unseen = (a, b, c) => { const y = b * TILT[0] - c * TILT[1], d = b * TILT[1] + c * TILT[0]; return [a * TURN[0] - d * TURN[1], y, a * TURN[1] + d * TURN[0]]; };
// worn: 0 for bare, 1 for a bra, which lifts them, or 2 for a top, which lifts them less than it smooths them over.
const bustShape = (bust, worn = 0) => { const k = Math.max(0, Math.min(1, bust / 100)), sag = Math.max(0, k - 0.15) / 0.85 * [1, 0.6, 0.5][worn], r = 3.7 + k * 2; return { r, sag, x: 4.9 + k * 0.4, y: 0.7 + k * 0.8 + sag * 2.2, z: 2.9 + k * 1.7, top: -5.6, r2: r * 0.46, mid: 17.8 + k * 0.7 }; };
const _busts = {};   // worked out once for each size
function bustMap(bust, worn = 0) {   // for each pixel they cover: which side it's on (-1 near, 1 far), how far down it is, how far out from the middle, how lit it is, and how solid it is (it fades into her chest at the top)
  const id = bust + '/' + worn; if (_busts[id]) return _busts[id]; const s = bustShape(bust, worn), light = [-0.38, -0.55, 0.74], ends = [-1, 1].map(e => { const a = [e * (s.x - 0.6), s.top, 2.2], b = [e * s.x, s.y, s.z], ba = b.map((v, i) => v - a[i]), l2 = ba.reduce((t, v) => t + v * v, 0); return { e, a, ba, l2 }; });
  const chest = ([x, , z]) => { const q = Math.hypot(x / CHEST_W, z / CHEST_D); return q ? q * (q - 1) / Math.hypot(x / CHEST_W ** 2, z / CHEST_D ** 2) : -CHEST_D; };
  const breast = (p, { a, ba, l2 }) => { const pa = p.map((v, i) => v - a[i]), h = Math.max(0, Math.min(1, pa.reduce((t, v, i) => t + v * ba[i], 0) / l2)), w = h * h * (3 - 2 * h); return Math.hypot(...pa.map((v, i) => v - ba[i] * h)) - (s.r2 + (s.r - s.r2) * w); };
  const both = p => { const c = chest(p), l = breast(p, ends[0]), r = breast(p, ends[1]), g = worn > 1 ? 3.5 : 0.01, m = Math.max(0, g - Math.abs(l - r)) / g, b = Math.min(l, r) - m * m * g / 4, k = (worn > 1 ? 2.2 : 0.8) + 3.4 * Math.max(0, Math.min(1, (s.y - p[1]) / s.r)), h = Math.max(0, k - Math.abs(c - b)) / k; return [Math.min(c, b) - h * h * k / 4, b - c, l < r ? -1 : 1]; };
  const hit = (f, a, b) => { let c = 24; for (let i = 0; i < 60; i++) { const d = f(unseen(a, b, c)); if (d < 0.02) return c; c -= d * 0.8; if (c < -14) break; } return null; };
  const lit = (f, a, b, c) => { const e = 0.3, g = [[e, 0, 0], [0, e, 0], [0, 0, e]].map(([i, j, k]) => f(unseen(a + i, b + j, c + k)) - f(unseen(a - i, b - j, c - k))), l = Math.hypot(...g); return Math.max(0, g.reduce((t, v, i) => t + v * light[i], 0) / l); };
  const out = {}, whole = p => both(p)[0]; for (let y = 26; y < 50; y++) for (let x = 6; x < 36; x++) { const a = x - s.mid, b = y - 34.5, c = hit(whole, a, b); if (c === null) continue; const p = unseen(a, b, c), [, share, e] = both(p); const v = (p[1] - s.y) / s.r; if (share > (v > 0 ? 0.1 : 0.35)) continue; out[y * 100 + x] = { x, y, e, v, u: Math.abs(p[0]) / s.x, f: 0.76 + 0.35 * lit(whole, a, b, c), solid: v > 0 ? 1 : Math.max(0, Math.min(1, (0.35 - share) / 1.6)) }; }
  return _busts[id] = out;
}
// Where her nipples are in the picture: out along the way each breast points, a little to the side, and lower on bigger ones.
const nipples = bust => { const s = bustShape(bust); return [-1, 1].map(e => { const d = [e * 0.2, -0.1 + s.sag * 0.22, 0.95], l = Math.hypot(...d), [a, b] = seen([e * s.x + d[0] / l * s.r, s.y + d[1] / l * s.r, s.z + d[2] / l * s.r]); return { e, x: a + s.mid, y: b + 34.5 }; }); };
const patchOf = n => PATCH[Math.min(4, Math.max(0, Math.floor((Number.isFinite(+n.pubic) ? +n.pubic : 0) / 100.01 * 5)))];
function layered(n, w) {   // clothes that are off are left out, down to pasties a little darker than her skin
  const dressed = w.top.on, bra = !dressed && w.bra && w.bra.on ? w.bra : null, under = w.under && w.under.on && !w.under.aside ? w.under : null;
  const body = _sheet[dressed ? 0 : STYLES.length + 1], head = _sheet[1 + Math.max(0, STYLES.indexOf(n.hairStyle || STYLE_OF[n.cut] || 'shoulder'))], g = shapeOf(w), own = SKIN[n.skin] || SKIN.light, t = rgb(onSkin(clothColor(n), own)), l = w.top.dress ? t : rgb(onSkin(secondColor(n), own)), low = w.top.dress ? w.top : w.bottom || PLAIN.bottom, b = low.on ? low : { off: true, tight: true },  skin = rgb(own).map(v => v * 0.97), hair = rgb(HAIR_TONE[n.hair] || HAIR_TONE['dark brown']);
  const shows = c => rgb(c).reduce((d, v, i) => d + Math.abs(v - skin[i]), 0) > 95, trim = [clothColor(n), secondColor(n), '#c9b4f0'].find(shows) || '#c9b4f0', thong = under ? underColor(under, trim) : null, aside = b.off && w.under && w.under.on && w.under.aside, hairy = b.off && !under ? patchOf(n) : [];   // plain underwear stands out from her skin; 
  const num = (v, d) => Number.isFinite(+v) ? +v : d, bustSize = num(n.bust, 50), pair = bustMap(bustSize, dressed ? 2 : bra ? 1 : 0), band = Math.max(0, ...Object.values(pair).filter(o => o.e < 0).map(o => o.y)), layer = () => new Array(CW * CH), at = (x, y) => (y + TOP) * CW + x + LEFT, dye = (c, r) => c.map(v => v * Math.max(0.3, Math.min(1.14, r))), far = layer(), mid = layer(), near = layer(), hem = b.off ? 0 : b.short ? 69 : b.skirt ? 86 : 97, shoes = l.map(v => v * 0.6);
  const front = x => 1.07 - 0.15 * ((x - 18) / 8 + 0.35) ** 2;   // her top is lit as one rounded shape, with her bust added over it
  for (let j = 0; j < CW * CH; j++) {
    const p = body.part[j]; if (!p) continue; const y = Math.floor(j / CW) - TOP, x = j % CW - LEFT, c = body.col[j], L = lum(...c), r = p === CLOTH ? L / _sheet[0].mean[CLOTH] : L / BARE_LUM, seam = p === PANTS && [j - 1, j + 1, j + CW].some(k => body.part[k] !== PANTS) ? 0.78 : 1.05, flesh = () => skin.map((v, i) => Math.min(255, v * c[i] / BARE[i])); let out;
    if (p === CLOTH) out = dye(t, x > (y < 35 ? 11 : 10) && x < 25 && y > 24 ? (g.low && y < 32 && r < 0.9 ? 0.9 : y > 46 ? Math.min(r, front(x)) : front(x)) : r); else if (p === TORSO) out = bra && inBra(x, y, /sports/.test(bra.n), band, bustSize) ? dye(underColor(bra, trim), y === band ? 0.72 : r) : flesh(); else if (p === PANTS) out = !b.off ? dye(l, 1.04) : thong ? dye(thong, seam) : aside && y < 57 ? dye(underColor(w.under, trim), seam) : flesh(); else if (p === CHEST) out = dye(t, front(x)); else if (p === NECK && bra && !/sports/.test(bra.n) && y > 21 && onStrap(x, y, bustSize)) out = dye(underColor(bra, trim), r); else if (p === NECK) out = dressed && (g.high || y > 23) ? dye(t, g.high ? r : front(x)) : flesh();
    else if (p === MIDRIFF && b.off) out = under && y > 55 && !/thong/.test(under.n) ? dye(thong, r) : flesh(); else if (p === MIDRIFF) out = g.cropped && y < 55 ? flesh() : w.top.dress ? dye(t, r) : dye(l, y < 55 ? 0.86 : 1.04); else if (p === ARM || p === FAR_ARM) out = dressed && (g.neck === 'off' ? y > 28 && y < 38 : y < g.sleeve) ? dye(t, y >= (g.neck === 'off' ? 38 : g.sleeve) - 1 ? r * 0.75 : r) : flesh(); else if (p === LEGS) out = !b.skirt && y < hem ? dye(l, y >= hem - 1 ? r * 0.75 : y < 64 && x > 8 && x < 26 ? Math.max(r, 1.02) : r) : flesh(); else if (p === FEET) out = b.off ? flesh() : dye(shoes, r); else out = flesh();
    (p === FAR_ARM ? far : p === ARM ? near : mid)[j] = out;
  }
  if (!dressed) for (let j = 0; j < CW * CH; j++) if (_sheet[0].part[j] === FAR_ARM) far[j] = skin.map((v, i) => Math.min(255, v * _sheet[0].col[j][i] / BARE[i]));
  const span = y => { let a = CW, z = -1; for (let i = 0; i < CW; i++) if (mid[(y + TOP) * CW + i]) { a = Math.min(a, i - LEFT); z = i - LEFT; } return [a, z]; };
  if (b.skirt) {   // from her waist, close over the hips, then following her thighs or flaring out. The waistband and hem curve round her, since she's seen from slightly above
    const bare = _sheet[STYLES.length + 1], sides = y => { let a = CW, z = -1; for (let x = 6; x < 30; x++) if ([TORSO, MIDRIFF, LEGS, PANTS].includes(bare.part[at(x, y)])) { a = Math.min(a, x); z = Math.max(z, x); } return [a, z]; }, WAIST = 46, rows = {}; let [a, z] = sides(WAIST);
    for (let y = WAIST; y < hem + 2; y++) { const [p, q] = sides(y); if (y < 58) { a = Math.min(a, Math.max(p, a - 0.5)); z = Math.max(z, Math.min(q, z + 0.5)); } else if (b.tight) { a = Math.max(a - 0.3, Math.min(a + 0.14, p)); z = Math.min(z + 0.3, Math.max(q, z - 0.2)); } else { const k = y > hem - 4 ? 0 : Math.min(0.2, (y - 57) * 0.03); a -= k; z += k; } rows[y] = [Math.round(a), Math.round(z)]; }
    for (let y = WAIST; y < hem - 1; y++) for (let x = -LEFT; x < CW - LEFT; x++) if (x < rows[y][0] || x > rows[y][1]) mid[at(x, y)] = undefined;   // her top is tucked in, and nothing shows past the edges
    for (let y = WAIST; y < hem + 2; y++) { const [A, Z] = rows[y]; for (let x = A; x <= Z; x++) {
      const t = (x - A) / (Z - A) * 2 - 1, round = Math.sqrt(Math.max(0, 1 - t * t)), start = WAIST + 0.6 + 1.4 * round, end = hem - 1.5 + 2.5 * round + (b.tight ? 0 : Math.sin(t * 9) * 0.5), j = at(x, y); if (y < start) continue; if (y > end) { if (y < end + 1 && mid[j]) mid[j] = mid[j].map(v => v * 0.8); continue; }
      const p = bare.part[j], form = p && (b.tight || y < 58) ? Math.max(0.55, lum(...bare.col[j]) / BARE_LUM) - 1 : 0, fold = b.tight || y < 57 ? 0 : [-0.5, 0.08, 0.55].reduce((d, c) => { const e = (t - c) * (Z - A) / 2; return d + (e > -0.5 && e <= 0.5 ? -0.13 : e > 0.5 && e <= 1.5 ? 0.05 : 0); }, 0) * Math.min(1, (y - 56) / 6);
      mid[j] = dye(l, x === A || x === Z ? 0.62 : y > end - 1 ? 0.76 : (w.top.dress ? 1.07 : 1.1) - 0.3 * (t + 0.35) ** 2 + form * (y < 60 ? 0.12 : 0.36) + fold - (!w.top.dress && y < start + 1 ? 0.2 : 0)); } }
  } else if (!b.off && !b.tight && !b.short) for (let y = 62; y < hem; y++) { const row = []; for (let x = -LEFT; x < CW - LEFT; x++) row.push(body.part[at(x, y)] === LEGS); for (let i = 1; i < CW - 1; i++) if (!row[i] && (row[i - 1] || row[i + 1])) { const e = at(i - LEFT, y), inn = at(i - LEFT + (row[i - 1] ? -1 : 1), y); if (!mid[e]) { mid[e] = dye(l, 0.55); mid[inn] = dye(l, 0.86); } } }   // looser legs
  const less = (v, k) => v < 0 ? v * k : v, hips = less((num(n.hips, 50) - 50) / 50, 0.6), build = less((num(n.build, 42) - 42) / 58, 0.3), span2 = y => { let z = -1; for (let i = 0; i < CW; i++) if (shaped[(y + TOP) * CW + i]) z = i - LEFT; return z; }, wave = (y, a, z) => y < a || y > z ? 0 : Math.sin(Math.PI * (y - a) / (z - a)), shaped = layer(), moved = {};
  for (let y = 21; y < CH - TOP; y++) { const [a, z] = span(y); if (z < 0) continue; const side = hips * 2.2 * wave(y, 46, 82) + build * 1.8 * wave(y, 30, 96), A = a - Math.round(side), Z = z + Math.round(side), m = 16; moved[y] = x => Math.round(x < m ? m - (m - x) * (m - A) / (m - a) : m + (x - m) * (Z - m) / Math.max(1, z - m)); for (let x = A; x <= Z; x++) { const from = x < m ? m - (m - x) * (m - a) / (m - A) : m + (x - m) * (z - m) / Math.max(1, Z - m); shaped[at(x, y)] = mid[at(Math.round(from), y)]; } }
  for (let y = 22; y < 46; y++) { const z = span2(y), up1 = span2(y - 1), dn = span2(y + 1); if (z > Math.max(up1, dn)) { shaped[at(z - 1, y)] = shaped[at(z, y)]; shaped[at(z, y)] = undefined; } }   // no one-pixel spikes
  const paint = (y, x, mix) => { const j = at(x, y); if (shaped[j]) shaped[j] = shaped[j].map(mix); }, ink = rgb(PATCH_COLOR), by = moved[58](19) - 19;   // after the reshaping, so they keep their size
  for (const [y, x, k] of hairy) paint(y, x + by, (v, i) => v + (ink[i] - v) * k);
  {
    const dx = moved[36](20) - 20, sports = bra && /sports/.test(bra.n), tone = dressed ? t : bra && underColor(bra, trim), tint = f => skin.map((s, i) => Math.min(255, s * f ** (f < 1 ? [0.9, 1.15, 1.5] : [0.65, 1, 1.5])[i])), line = 0.84 - Math.min(1, bustSize / 100) * 0.18, get = (x, y) => pair[y * 100 + x];
    for (const o of Object.values(pair)) {
      const { x, y, e, v, u, solid } = o, j = at(x + dx, y), under = shaped[j], below = get(x, y + 1), beside = get(x + 1, y), left = get(x - 1, y), fold = v > 0 && !below, tip = fold && (!beside || !left), over = e > 0 && ((left && left.e < 0) || (below && below.e < 0)), edge = !beside && !shaped[j + 1], step = Math.round(o.f / 0.05) * 0.05;
      const f = edge ? 0.55 : dressed ? 1.14 - (1.11 - (fold ? 0.93 : o.f)) * 0.85 : fold ? line + (tip ? 0.07 : 0) : over && v > -0.6 ? line + 0.08 : step, covered = tone && (dressed || sports || v >= -0.8 + 0.6 * Math.max(0, 1 - u) || (v < 0 && onStrap(x, y, bustSize)));
      shaped[j] = covered ? dressed && under && !edge ? dye(tone, f).map((c, i) => under[i] + (c - under[i]) * solid) : dye(tone, f) : under && !edge && !over && lum(...under) > lum(...skin) * 0.75 ? tint(f).map((c, i) => under[i] + (c - under[i]) * solid) : tint(f);
      if (dressed && fold) for (const [d, k] of [[1, 0.93], [2, 0.97]]) { const c = at(x + dx, y + d); if (shaped[c] && !get(x, y + d)) shaped[c] = shaped[c].map(v => v * k); }   // cloth hangs from there, so the shadow fades out
      if (!dressed && v > 0 && !beside && get(x + 2, y) && shaped[j + 1]) shaped[j + 1] = tone ? dye(tone, line) : tint(line + 0.05);   // her side's outline doesn't show through, and nor does a gap between them
    }
    if (g.neck && dressed) {   // cut away what the neckline leaves bare, shade her skin there, and draw the line between her breasts
      const split = y => { for (let x = 16; x < 27; x++) { const a = get(x, y), b = get(x + 1, y); if (a && a.e < 0 && b && b.e > 0) return x; } return Math.round(middle(Math.min(y, 34)) + 0.4); };   // where one breast meets the other
      const nude = _sheet[STYLES.length + 1], size = cleavage(bustSize), line = y => Math.round(middle(y) + 4), thin = g.neck === 'straps', strap = (x, y) => thin ? x === 12 || x === line(y) : g.neck !== 'off' && x >= line(y), open = (x, y) => bareAt(g.neck, bustSize, x, y) && !strap(x, y), cut = [];
      for (let y = 21; y < 38; y++) for (let x = 6; x < 32; x++) { const j = at(x + dx, y), k = at(x, y); if (shaped[j] && open(x, y) && [TORSO, CHEST, NECK, CLOTH].includes(nude.part[k] || body.part[k])) cut.push([x, y, j, k]); }
      for (const [x, y, j, k] of cut) {
        const o = get(x, y), base = nude.part[k] ? skin.map((v, i) => Math.min(255, v * nude.col[k][i] / BARE[i])) : skin; let c = o ? tint(Math.round(o.f / 0.05) * 0.05).map((v, i) => base[i] + (v - base[i]) * o.solid) : base;
        const from = [99, 31, 28][size], gone = x - split(y); if (y >= from && gone > -2 && gone < 2) { const s = Math.min(1, (y - from + 1) / 4) * [0, 0.24, 0.38][size] * [0.25, 1, 0.45][gone + 1]; c = c.map((v, i) => v * (1 - s * [0.85, 1, 1.1][i])); }
        shaped[j] = c; }
      for (const [x, y] of cut) for (const [a, b] of [[-1, 0], [1, 0], [0, 1]]) if (!open(x + a, y + b)) { const j = at(x + a + dx, y + b); if (shaped[j] && !shaped[j].hem) { shaped[j] = shaped[j].map(v => v * 0.86); shaped[j].hem = true; } }
    }
    if (!dressed && !bra) for (const p of nipples(bustSize)) { const x = Math.round(p.x) + dx, y = Math.round(p.y); for (const [a, b, k] of [[0, 0, 0.8], [-1, 0, 0.88], [0, -1, 0.88], [-1, -1, 0.92]]) paint(y + b, x + a, (v, i) => v * (i ? k : k + 0.08)); }   // redder as well as darker, or it looks grey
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
  const skirtOn = w.top.on && w.top.dress || w.bottom && w.bottom.on && w.bottom.skirt, list = [w.top.on && `a ${PASTELS[clothColor(n)]} ${w.top.s}`, !w.top.on && w.bra && w.bra.on && w.bra.n, w.bottom && w.bottom.on && `${/[^s]s$/.test(w.bottom.s) ? '' : 'a '}${PASTELS[secondColor(n)]} ${w.bottom.s}`, w.under && w.under.on && (skirtOn || !(w.bottom && w.bottom.on)) && w.under.n + (w.under.aside ? ', pulled aside' : '')].filter(Boolean);
  return list.length ? `${w.top.on && (w.top.dress || w.bottom.on) ? 'Still in' : 'Down to'} ${andList(list)}.` : 'Everything’s off.';
}
let _sprite = ['', ''];   // the last one drawn, since the screen redraws on every tap
function spriteURL(n, w) { const key = JSON.stringify([n.id, n.height, n.build, n.bust, n.hips, n.skin, n.hair, n.cut, n.hairStyle, n.clothColor, n.pubic, w]); if (_sprite[0] !== key) _sprite = [key, createSprite(n, w).toDataURL()]; return _sprite[1]; }
