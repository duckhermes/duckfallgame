// Character and building generator.
const ADULT = 21;            // hard floor for every character, cheats included
const BLOCKS = ['Early morning', 'Morning', 'Afternoon', 'Evening', 'Night', 'Late night'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Body sliders. min/max are adult limits and are enforced everywhere.
const BODY = {
  f: {
    height: { label: 'Height', min: 147, max: 190, avg: 165, unit: ' cm' },
    build: { label: 'Build', min: 0, max: 100, avg: 42, ends: ['Slim', 'Heavy'] },
    muscle: { label: 'Muscle tone', min: 0, max: 100, avg: 35, ends: ['Soft', 'Muscular'] },
    bust: { label: 'Bust', min: 0, max: 100, avg: 50, ends: ['Small', 'Very full'] },
    hips: { label: 'Hips', min: 0, max: 100, avg: 50, ends: ['Narrow', 'Wide'] },
    labia: { label: 'Labia', min: 0, max: 100, avg: 45, ends: ['Subtle', 'Prominent'] },
    pubic: { label: 'Pubic hair', min: 0, max: 100, avg: 45, ends: ['Bare', 'Natural'] },
  },
  m: {
    height: { label: 'Height', min: 157, max: 205, avg: 178, unit: ' cm' },
    build: { label: 'Build', min: 0, max: 100, avg: 45, ends: ['Slim', 'Heavy'] },
    muscle: { label: 'Muscle tone', min: 0, max: 100, avg: 45, ends: ['Soft', 'Muscular'] },
    length: { label: 'Penis length', min: 9, max: 24, avg: 14, unit: ' cm', step: 0.5 },
    girth: { label: 'Penis girth', min: 8, max: 17, avg: 12, unit: ' cm', step: 0.5 },
    pubic: { label: 'Pubic hair', min: 0, max: 100, avg: 55, ends: ['Bare', 'Natural'] },
  },
};
const PRIVATE = ['length', 'girth', 'labia', 'pubic'];

const WEALTH = {
  working: { name: 'Working class', rent: 0.6, intl: 0.08, sizes: [30, 35, 25, 10, 0], jobs: ['cleaner', 'warehouse worker', 'bus driver', 'cook', 'care worker', 'shop assistant', 'security guard', 'hairdresser', 'mechanic', 'factory worker'] },
  middle: { name: 'Middle income', rent: 1, intl: 0.15, sizes: [20, 32, 30, 16, 2], jobs: ['teacher', 'office administrator', 'electrician', 'librarian', 'sales manager', 'chef', 'graphic designer', 'physiotherapist', 'accountant', 'shop owner'] },
  comfortable: { name: 'Comfortable', rent: 1.6, intl: 0.25, sizes: [14, 26, 32, 23, 5], jobs: ['engineer', 'solicitor', 'marketing director', 'architect', 'dentist', 'journalist', 'university lecturer', 'restaurant owner', 'consultant', 'producer'] },
  rich: { name: 'Wealthy', rent: 3, intl: 0.42, sizes: [6, 18, 30, 32, 14], jobs: ['surgeon', 'investment banker', 'gallery owner', 'diplomat', 'tech founder', 'barrister', 'art dealer', 'property developer', 'fund manager', 'airline captain'] },
};
const SIZES = [
  { id: 0, name: 'Studio', rent: 0.75 }, { id: 1, name: 'One-bedroom', rent: 1 }, { id: 2, name: 'Two-bedroom', rent: 1.4 },
  { id: 3, name: 'Three-bedroom', rent: 1.9 }, { id: 4, name: 'Penthouse', rent: 3 },
];
const JOBS = {
  remote: { name: 'Remote worker', where: 'home', blocks: [1, 2, 3], pay: 1, blurb: 'Home all day, so you notice daytime comings and goings.' },
  bartender: { name: 'Bartender', where: 'bar', blocks: [3, 4, 5], pay: 1, blurb: 'Works nights, hears confessions, meets the party crowd.' },
  trainer: { name: 'Personal trainer', where: 'gym', blocks: [0, 1, 2, 3], pay: 0.95, blurb: 'Runs the gym, with clients of all ages.' },
  handyman: { name: 'Handyman', where: 'visit', blocks: [1, 2, 3], pay: 1, blurb: 'Gets invited into apartments to fix things.' },
  office: { name: 'Office worker', where: 'office', blocks: [1, 2], pay: 1.2, weekdays: true, blurb: 'Steady pay, free evenings and weekends, colleagues who visit.' },
  photographer: { name: 'Freelance photographer', where: 'shoot', blocks: [1, 2, 3], pay: 1, vary: true, blurb: 'Irregular pay, and an early way in with the building’s artistic types.' },
};
const MANNERS = { charming: 'Charming', funny: 'Funny', gentle: 'Gentle', confident: 'Confident', mysterious: 'Mysterious' };

// ---------- random ----------
let _seed = 1;
const seedRng = s => { _seed = s >>> 0 || 1; };
const rnd = () => { _seed = (_seed + 0x6D2B79F5) >>> 0; let t = _seed; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (...a) => { let h = 2166136261; for (const c of a.join('|')) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const pick = a => a[Math.floor(rnd() * a.length)];
const int = (a, b) => Math.floor(a + rnd() * (b - a + 1));
const chance = p => rnd() < p;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const bell = () => rnd() + rnd() - 1;          // -1..1, centred
const weighted = pairs => { let t = pairs.reduce((s, p) => s + Math.max(0, p[1]), 0); if (t <= 0) return pick(pairs)[0]; let r = rnd() * t; for (const [v, w] of pairs) { r -= Math.max(0, w); if (r < 0) return v; } return pairs[pairs.length - 1][0]; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

function defaultSetup() {
  const body = {};
  for (const g of ['f', 'm']) { body[g] = {}; for (const k in BODY[g]) body[g][k] = { avg: BODY[g][k].avg, vary: 65 }; }
  const odds = {}; for (const id in P) odds[id] = 2;
  const pl = {}; for (const k in BODY.m) pl[k] = BODY.m[k].avg;
  return { country: 'singapore', wealth: 'middle', job: 'remote', size: 1, women: 60, grown: 60, outsiders: 50, age: { f: { min: 21, max: 55 }, m: { min: 21, max: 60 } }, body, odds,
    player: { name: 'Alex', age: 30, manner: 'charming', dom: 50, sex: 20, ...pl } };
}
const spread = (d, vary) => (d.max - d.min) * 0.45 * vary / 100;
function rangeOf(g, k, s) { const d = BODY[g][k], w = spread(d, s.vary); return [clamp(s.avg - w, d.min, d.max), clamp(s.avg + w, d.min, d.max)]; }
function rollBody(g, k, s) { const d = BODY[g][k], st = d.step || 1; return Math.round(clamp(s.avg + bell() * spread(d, s.vary), d.min, d.max) / st) * st; }

// ---------- preferences ----------
// see: 'look' affects attraction from the start; 'late' affects arousal once you've been intimate.
const near = (n, t, d) => n.age != null && t.age != null && d(t.age - n.age);
const PREFS = {
  tall: { label: 'tall partners', grp: 'h', see: 'look', f: t => t.height >= (t.g === 'm' ? 183 : 172) },
  short: { label: 'shorter partners', grp: 'h', see: 'look', f: t => t.height <= (t.g === 'm' ? 173 : 160) },
  slim: { label: 'a slim build', grp: 'b', see: 'look', f: t => t.build <= 35 },
  sturdy: { label: 'a sturdy, solid build', grp: 'b', see: 'look', f: t => t.build >= 58 },
  muscular: { label: 'visible muscle', grp: 'mu', see: 'look', f: t => t.muscle >= 60 },
  soft: { label: 'a soft, unathletic look', grp: 'mu', see: 'look', f: t => t.muscle <= 35 },
  older: { label: 'someone older', grp: 'a', see: 'look', f: (t, n) => near(n, t, d => d >= 6) },
  younger: { label: 'someone younger', grp: 'a', see: 'look', f: (t, n) => near(n, t, d => d <= -6) },
  ...Object.fromEntries(Object.entries(VIBES).map(([k, v]) => ['v_' + k, { label: v, grp: 'v', see: 'look', f: t => t.vibe === k }])),
  busty: { label: 'a full bust', grp: 's', see: 'look', by: 'm', f: t => t.bust >= 62 },
  petite: { label: 'a small bust', grp: 's', see: 'look', by: 'm', f: t => t.bust <= 38 },
  curvy: { label: 'wide hips', grp: 'hp', see: 'look', by: 'm', f: t => t.hips >= 60 },
  long: { label: 'a long penis', grp: 's', see: 'late', by: 'f', f: t => t.length >= 16.5 },
  modest: { label: 'a modest size', grp: 's', see: 'late', by: 'f', f: t => t.length <= 13 },
  thick: { label: 'a thick penis', grp: 'g', see: 'late', by: 'f', f: t => t.girth >= 13 },
  groomed: { label: 'trimmed or bare', grp: 'pb', see: 'late', f: t => t.pubic <= 35 },
  natural: { label: 'natural body hair', grp: 'pb', see: 'late', f: t => t.pubic >= 60 },
};
function rollPrefs(g) {
  const pool = Object.keys(PREFS).filter(k => !PREFS[k].by || PREFS[k].by === g), used = new Set(), out = { likes: [], dislikes: [] };
  const take = see => { const o = pool.filter(k => PREFS[k].see === see && !used.has(PREFS[k].grp)); const k = pick(o); used.add(PREFS[k].grp); return k; };
  out.likes.push(take('look'), take('look')); if (chance(0.5)) out.likes.push(take('look'));
  out.dislikes.push(take('look')); if (chance(0.6)) out.likes.push(take('late'));
  return out;
}
const target = n => ({ ...n, vibe: n.vibe || (P[n.per] && P[n.per].vibe) });
function prefMult(n, t, see) {   // 1.25 per match up to 1.5; a dislike takes a quarter off
  t = target(t); const hit = k => PREFS[k].see === see && PREFS[k].f(t, n);
  const m = Math.min(1.5, 1 + 0.25 * n.likes.filter(hit).length);
  return m * (n.dislikes.some(hit) ? 0.75 : 1);
}

// ---------- people ----------
const EYES = { dark: ['dark brown', 'brown', 'hazel', 'near-black'], mixed: ['blue', 'green', 'grey', 'brown', 'hazel', 'dark brown'] };
const HAIR = { dark: ['black', 'black', 'dark brown', 'dark brown', 'dyed chestnut', 'dyed copper'], mixed: ['blonde', 'light brown', 'brown', 'dark brown', 'black', 'auburn', 'red'] };
const CUT = { f: ['long, straight', 'long, wavy', 'shoulder-length', 'bobbed', 'cropped', 'curly', 'tied-back', 'very long', 'pinned-up', 'twin-tailed'], m: ['short', 'close-cropped', 'swept-back', 'curly', 'messy', 'shoulder-length', 'thinning'] };

function rollKinks(per) { const [e, v] = KINKS[per], r = c => Math.round(clamp(c + bell() * 30, 0, 100)); return { exhib: r(e), voy: r(v), maso: r(MASO[per] ?? 30), dom: Math.round(clamp((DOM[per] ?? 50) + bell() * 20, 0, 100)), squirt: P[per].g === 'f' ? int(0, 100) : 0 }; }
function rollName(ctx, culture, g, last) {
  const c = NAMES[culture]; let first, tries = 0;
  do first = pick(c[g]); while (ctx.firsts.has(first) && ++tries < 40);
  let l = last || pick(c.s);
  for (let i = 0; !last && ctx.fulls.has(first + l) && i < 40; i++) l = pick(c.s);
  ctx.firsts.add(first); ctx.fulls.add(first + l);
  return { first, last: l };
}
function fullName(n) {
  const c = NAMES[n.culture] || {}; let l = n.last;
  if (c.gendered && n.g === 'f') l = l.replace(/ski$/, 'ska');
  return !l ? n.first : c.order === 'fg' ? l + ' ' + n.first : n.first + ' ' + l;
}
function pickPersonality(ctx, g, age, stat) {
  const odds = ctx.setup.odds, all = g === 'f' ? WOMEN : MEN;
  const stFits = p => p.st === 'any' || (p.st === 'single' ? stat === 'single' : stat === 'partnered'), ageFits = p => age >= p.age[0] && age <= p.age[1], on = p => odds[p.id] > 0;
  const gap = p => Math.max(p.age[0] - age, age - p.age[1], 0);
  // Age is the player's setting and never moves: take a wanted personality of that age, or failing that the nearest in age.
  let list = [p => on(p) && stFits(p) && ageFits(p), p => on(p) && stFits(p), p => on(p) && p.st !== 'single', stFits].map(f => all.filter(f)).find(l => l.length);
  const best = Math.min(...list.map(gap)); list = list.filter(p => gap(p) === best);
  return weighted(list.map(p => [p, (odds[p.id] || 1) / Math.sqrt(1 + (ctx.used[p.id] || 0)) * (g === 'f' && age <= 32 && YOUNG.includes(p.id) ? 1.8 : 1)]));
}
const AGE = { min: ADULT, max: 80 };
function ageRange(s) {   // [youngest, middle, oldest]. New setups store min and max; older ones stored an average and a spread.
  if (s && s.min != null && s.max != null) { let lo = clamp(Math.round(+s.min), AGE.min, AGE.max), hi = clamp(Math.round(+s.max), AGE.min, AGE.max); if (hi < lo) [lo, hi] = [hi, lo]; return [lo, Math.round((lo + hi) / 2), hi]; }
  const avg = clamp(+s.avg || 40, AGE.min, AGE.max), w = spread(AGE, clamp(+s.vary || 0, 0, 100)); return [Math.round(clamp(avg - w, AGE.min, avg)), Math.round(avg), Math.round(clamp(avg + w, avg, AGE.max))];
}
// Half fall below the average and half above, so a low average doesn't pile everyone up at the minimum.
function rollAge(ctx, g) { const [lo, avg, hi] = ageRange(ctx.setup.age[g]); return chance(0.5) ? int(lo, avg) : int(avg, hi); }
function fitAge(ctx, g, age) { const [lo, , hi] = ageRange(ctx.setup.age[g]); return clamp(age, lo, hi); }
function makePerson(ctx, g, o = {}) {
  const s = ctx.setup, W = WEALTH[s.wealth], C = COUNTRIES[s.country];
  const foreign = o.foreign ?? chance(clamp(W.intl * C.open, 0, 0.7));
  const culture = o.culture || (g === 'f' && o.per && P[o.per] && P[o.per].culture) || weighted(Object.entries(foreign ? C.intl : C.mix));
  const age = Math.max(ADULT, o.age ? fitAge(ctx, g, o.age) : rollAge(ctx, g)), stat = o.stat || 'single';
  const p = o.per ? P[o.per] : pickPersonality(ctx, g, age, stat); ctx.used[p.id] = (ctx.used[p.id] || 0) + 1;
  const culture2 = p.culture && NAMES[p.culture] ? p.culture : culture;
  const h = NAMES[culture2].hair, nm = rollName(ctx, culture2, g, o.last);
  let hair = pick(HAIR[h]); if (age >= 50 && chance(0.55)) hair = pick(['silver', 'greying', 'white']);
  const job = o.job || p.job || (age >= 63 ? 'retired' : age <= 24 && chance(0.4) ? 'university student' : chance(0.08) ? 'between jobs' : pick(W.jobs));
  const sched = p.sched || (/retired|between/.test(job) ? 'home' : /student/.test(job) ? 'shift' : weighted([['office', 50], ['shift', 22], ['evening', 12], ['home', 16]]));
  const n = { id: 'n' + (ctx.next++), g, ...nm, culture: culture2, foreign, age, per: p.id, job, sched, apt: null, role: o.role || 'resident', host: null, kids: '',
    hair, cut: pick(CUT[g]), eyes: pick(EYES[h]), skin: pick(NAMES[culture].skin),
    lib: Math.round(clamp(p.lib + bell() * 25, 5, 100)), loy: Math.round(clamp(p.loy + bell() * 18, 0, 100)),
    att: 0, tr: 0, sus: 0, aro: int(0, 60), rel: null, affair: null, met: false, phone: false, known: [], knowRoutine: false, knowSecret: false, knowBody: false, knowAffair: false, kissed: false, times: 0, noDay: 0, note: '' };
  n.loyBase = n.loy;
  for (const k in BODY[g]) n[k] = rollBody(g, k, s.body[g][k]);
  if (age >= 60) n.muscle = Math.round(n.muscle * 0.85);
  Object.assign(n, rollPrefs(g)); n.skills = rollSexSkills(n.lib); Object.assign(n, rollKinks(n.per)); if (g === 'f') { n.clothColor = pick(PASTEL); n.hairStyle = STYLE_OF[n.cut]; }
  ctx.npcs[n.id] = n; return n;
}
const link = (a, b, kind, open) => { a.rel = { id: b.id, kind, open: !!open }; b.rel = { id: a.id, kind, open: !!open }; };
const KIDS = ['one child of nursery age', 'one child of primary-school age', 'two children of primary-school age', 'two children of schooling age', 'three children of schooling age', 'one grown-up child who lives abroad'];

// ---------- family ----------
// Grown-up children who live at home are ordinary residents, 21 or older when the game starts. Under-21s are only the KIDS line above and never join the cast.
const GAP = 20;   // smallest age gap between parent and child when generated
const kinOf = n => n.kin || [];
const isKin = (a, b) => kinOf(a).some(k => k.id === b.id) || kinOf(b).some(k => k.id === a.id);
const kinAs = (n, as) => kinOf(n).filter(k => k.as === as).map(k => k.id);
function grownChildren(ctx, parents, most) {
  const out = [], [a, b] = parents, dad = parents.find(p => p.g === 'm') || a, top = Math.min(...parents.map(p => p.age)) - GAP;
  if (!chance((ctx.setup.grown ?? 60) / 100)) return out;
  for (let i = 0; i < most && (!i || chance(0.35)); i++) {
    const g = chance(0.5) ? 'f' : 'm', [lo, , hi] = ageRange(ctx.setup.age[g]), from = Math.max(ADULT, lo), to = Math.min(top, hi, 34); if (to < from) continue;
    const c = makePerson(ctx, g, { age: int(from, to), stat: 'single', culture: dad.culture, foreign: dad.foreign, last: dad.culture === 'malay' && dad.g === 'm' ? dad.first : dad.last });
    c.kin = [...parents.map(p => ({ id: p.id, as: 'parent' })), ...out.map(s => ({ id: s.id, as: 'sibling' }))];
    for (const s of out) s.kin.push({ id: c.id, as: 'sibling' }); for (const p of parents) (p.kin = p.kin || []).push({ id: c.id, as: 'child' });
    out.push(c);
  }
  return out;
}
function ageLimits(S, n) {   // keeps edited ages believable within a family
  const ages = as => kinAs(n, as).map(i => S.npcs[i].age); return [Math.max(ADULT, ...ages('child').map(a => a + 18)), Math.max(ADULT, Math.min(80, ...ages('parent').map(a => a - 18)))];
}

function makeCouple(ctx, kids, room = 1) {
  const w = makePerson(ctx, 'f', { stat: 'partnered' });
  const same = chance(0.85), age = w.age + int(-4, 9);
  const m = makePerson(ctx, 'm', { age, stat: 'partnered', culture: same ? w.culture : undefined, foreign: same ? w.foreign : undefined, last: same && NAMES[w.culture].share ? w.last : undefined });
  if (P[w.per].st === 'open' || P[m.per].st === 'open') link(w, m, 'married', true); else link(w, m, 'married');
  const grown = kids ? grownChildren(ctx, [w, m], room) : []; if (grown.length) return [w, m, ...grown];
  if (kids && w.age >= 23) { const k = w.age > 50 ? KIDS[5] : w.age < 30 ? KIDS[0] : pick(KIDS.slice(0, 5)); w.kids = m.kids = k; }
  return [w, m];
}
function household(ctx, size) {
  const wom = ctx.setup.women / 100, sex = () => chance(wom) ? 'f' : 'm', one = () => [makePerson(ctx, sex())];
  const kind = weighted([
    [['one', 1]], [['one', 6], ['couple', 4]], [['one', 1], ['couple', 4], ['family', 4], ['mates', 2]], [['couple', 3], ['family', 7], ['mates', 2]], [['one', 3], ['couple', 5], ['family', 2]],
  ][size]);
  if (kind === 'one') { const [n] = one(), grown = size === 2 && chance(0.6) ? grownChildren(ctx, [n], 1) : []; if (grown.length) return [n, ...grown]; if (size === 2 && n.age > 30 && chance(0.5)) n.kids = n.age > 50 ? KIDS[5] : pick(KIDS.slice(1, 4)); return [n]; }
  if (kind === 'couple') return makeCouple(ctx, false);
  if (kind === 'family') return makeCouple(ctx, true, size >= 3 ? 2 : 1);
  return Array.from({ length: size === 3 ? 3 : 2 }, () => makePerson(ctx, sex()));
}
const SERVICE = [['m', 'plumber'], ['m', 'electrician'], ['f', 'cleaner'], ['m', 'courier'], ['f', 'courier'], ['f', 'grocery delivery rider'], ['m', 'takeaway delivery rider'], ['f', 'massage therapist'], ['m', 'night porter'], ['f', 'building manager'], ['f', 'locksmith'], ['f', 'internet technician'], ['m', 'window cleaner'], ['f', 'florist']];

function compatible(a, b) { return prefMult(a, b, 'look') * prefMult(b, a, 'look'); }

function newGame(setup, seed) {
  seedRng(seed); setup = JSON.parse(JSON.stringify(setup));
  const W = WEALTH[setup.wealth], C = COUNTRIES[setup.country];
  const ctx = { setup, npcs: {}, next: 1, firsts: new Set([setup.player.name]), fulls: new Set(), used: {} };
  const apts = [];
  for (let f = 1; f <= 10; f++) for (let u = 1; u <= 5; u++) {
    let size = weighted(W.sizes.map((w, i) => [i, i === 4 ? 0 : w])); if (f === 10 && W.sizes[4] && u <= (setup.wealth === 'rich' ? 3 : 1)) size = 4;
    apts.push({ no: f * 100 + u, size, res: [] });
  }
  const mine = pick(apts.filter(a => a.size === setup.size && a.no < 1000)) || pick(apts.filter(a => a.size < 4)); mine.size = setup.size; mine.you = true;
  for (const a of apts) if (!a.you) for (const n of household(ctx, a.size)) { n.apt = a.no; a.res.push(n.id); }

  // Non-residents, capped at 50
  const max = clamp(setup.outsiders, 0, 50), res = Object.values(ctx.npcs), out = [];
  const add = (g, o) => { if (out.length >= max) return null; const n = makePerson(ctx, g, o); out.push(n); return n; };
  if (setup.job === 'office') for (const g of ['f', 'f', 'm', 'f']) add(g, { role: 'colleague', job: 'your colleague' });
  for (const [g, job] of SERVICE) add(g, { role: 'service', job, stat: 'single' });
  const shuffled = res.map(n => [rnd(), n]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  let dating = 0;
  for (const n of shuffled) if (!n.rel && dating < 13 && P[n.per].st !== 'single' && chance(0.4)) { const b = add(n.g === 'f' ? 'm' : 'f', { role: 'partner', age: n.age + int(-4, 6), stat: 'single' }); if (b) { b.host = n.id; link(n, b, 'dating'); dating++; } }
  let lovers = 0;
  for (const n of shuffled) if (n.rel && n.rel.kind === 'married' && !n.affair && lovers < 8 && (n.loy < 38 || n.rel.open) && chance(0.6)) {
    const b = add(n.g === 'f' ? 'm' : 'f', { role: 'lover', age: n.age + int(-10, 6), stat: 'single' }); if (b) { b.host = n.id; n.affair = b.id; b.affair = n.id; lovers++; } }
  while (out.length < max) { const h = pick(res); const b = add(chance(setup.women / 100) ? 'f' : 'm', { role: 'friend', age: h.age + int(-5, 5), stat: 'single' }); b.host = h.id; }

  const S = { v: 1, seed, setup, day: 1, block: 1, money: 0, owed: 0, npcs: ctx.npcs, apts, home: mine.no, player: { g: 'm', vibe: setup.player.manner, ...setup.player, age: Math.max(ADULT, setup.player.age), skills: rollSexSkills(55), dom: setup.player.dom ?? 50, sex: setup.player.sex ?? 20 },
    loc: 'home', guest: null, msgs: [], news: [], text: [], talked: {}, did: {}, set: { numbers: false, cheats: false }, convo: null, scene: null };
  S.money = rentDue(S); settlePast(S); placeMains(S);
  const kept = _seed; seatAdultDaughters(S);
  for (const n of Object.values(S.npcs)) if (!Number.isFinite(n.past)) { n.past = rollPast(n); history(n); }
  keepFamilyAges(S); _seed = kept;
  return S;
}
function familyCtx(S) {
  const ids = Object.values(S.npcs).map(n => +String(n.id).slice(1)).filter(Number.isFinite);
  return { setup: S.setup, npcs: S.npcs, next: (ids.length ? Math.max(...ids) : 0) + 1, firsts: new Set([S.player.name, ...Object.values(S.npcs).map(n => n.first)]), fulls: new Set(Object.values(S.npcs).map(n => n.first + n.last)), used: {} };
}
function seatAdultDaughters(S) {   // older mothers with room, so a grown daughter can live at home
  const want = clamp(S.setup.grown ?? 60, 0, 100); if (!want) return;
  const ctx = familyCtx(S), [lo, , hi] = ageRange(S.setup.age.f);
  for (const a of S.apts) {
    if (a.you || a.res.length >= a.size + 1 || !chance(want / 100)) continue;
    const people = a.res.map(id => S.npcs[id]);
    const mother = people.find(n => n && n.g === 'f' && n.age >= Math.max(ADULT + GAP, lo + GAP) && !kinAs(n, 'child').length);
    if (!mother) continue;
    const father = people.find(n => n && n.g === 'm' && mother.rel && mother.rel.id === n.id);
    if (people.some(n => n.id !== mother.id && (!father || n.id !== father.id))) continue;
    const from = Math.max(ADULT, lo), to = Math.min(mother.age - GAP, hi, 34); if (to < from) continue;
    const parents = father ? [mother, father] : [mother], dad = father || mother;
    const c = makePerson(ctx, 'f', { age: int(from, to), stat: 'single', culture: dad.culture, foreign: dad.foreign, last: dad.culture === 'malay' && dad.g === 'm' ? dad.first : dad.last });
    c.apt = a.no; c.kin = parents.map(p => ({ id: p.id, as: 'parent' }));
    for (const p of parents) (p.kin = p.kin || []).push({ id: c.id, as: 'child' });
    a.res.push(c.id);
  }
}
function keepFamilyAges(S) {
  for (const n of Object.values(S.npcs)) for (const id of kinAs(n, 'child')) {
    const c = S.npcs[id]; if (c && n.age - c.age < GAP) n.age = Math.min(80, c.age + GAP);
  }
}
const roundMoney = (v, base) => { const st = base >= 100000 ? 5000 : base >= 10000 ? 500 : base >= 1000 ? 50 : 5; return Math.round(v / st) * st; };
function baseRent(s) { const b = COUNTRIES[s.country].rent * WEALTH[s.wealth].rent; return roundMoney(b, b); }
function rentFor(s, size) { const b = baseRent(s); return roundMoney(b * SIZES[size].rent, b); }
const rentDue = S => rentFor(S.setup, S.apts.find(a => a.no === S.home).size);
const cash = (s, v) => (v < 0 ? '−' : '') + COUNTRIES[s.country].cur + Math.abs(Math.round(v)).toLocaleString('en-GB');
