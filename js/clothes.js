// What the women wear, how much it shows, and what it leaves within reach.
// An item is 'full name|short name|flags'. Flags: t thin, l low-cut, g clinging, h short, k skirt, d dress (covers top and bottom, reachable from below like a skirt).
const STYLE = { overachiever: 'smart', shark: 'smart', queenbee: 'smart', widow: 'glam', party: 'glam', influencer: 'glam', divorcee: 'glam', performer: 'glam', devout: 'modest', icequeen: 'modest', matchmaker: 'modest', fitness: 'sporty', freespirit: 'boho', artist: 'boho' };   // anyone else is casual
const WARDROBE = {
  smart: { top: ['a crisp shirt|shirt|', 'a fitted silk blouse|blouse|t', 'a wrap blouse|blouse|l', 'a fine-knit polo neck|polo neck|g'], bottom: ['a pencil skirt|skirt|kg', 'tailored trousers|trousers|', 'a short skirt|skirt|kh'], dress: ['a belted shirt dress|dress|d', 'a fitted dress|dress|dlg'] },
  glam: { top: ['a satin camisole|camisole|tl', 'an off-the-shoulder top|top|l', 'a sheer blouse|blouse|t', 'a soft wrap top|top|'], bottom: ['a leather skirt|skirt|khg', 'skin-tight jeans|jeans|g', 'wide silk trousers|trousers|'], dress: ['a short sequinned dress|dress|dhl', 'a slinky slip dress|dress|dtl', 'a long velvet dress|dress|d'] },
  modest: { top: ['a high-necked blouse|blouse|', 'a long jumper|jumper|', 'a buttoned cardigan|cardigan|', 'a cotton blouse|blouse|t'], bottom: ['a long pleated skirt|skirt|k', 'loose wool trousers|trousers|', 'a knee-length skirt|skirt|kg'], dress: ['a plain long-sleeved dress|dress|d', 'a linen dress|dress|dt'] },
  boho: { top: ['an oversized jumper|jumper|', 'a loose linen shirt|shirt|t', 'a crochet top|top|tl', 'a faded band T-shirt|T-shirt|'], bottom: ['a long wrap skirt|skirt|k', 'paint-stained dungaree shorts|shorts|h', 'baggy linen trousers|trousers|t'], dress: ['a floaty cotton dress|dress|dt', 'a strappy sundress|dress|dlh'] },
  casual: { top: ['a striped T-shirt|T-shirt|', 'a soft jumper|jumper|', 'a scoop-neck top|top|l', 'a thin T-shirt|T-shirt|t'], bottom: ['straight-cut jeans|jeans|', 'plain leggings|leggings|g', 'a denim skirt|skirt|kh', 'a cotton skirt|skirt|k'], dress: ['a cotton sundress|dress|dl', 'a jersey dress|dress|dg'] },
  sporty: { top: ['a racer-back vest|vest|g', 'a cropped hoodie|hoodie|', 'a low-backed gym top|top|lg'], bottom: ['plain leggings|leggings|g', 'running shorts|shorts|h', 'loose joggers|joggers|'], dress: [] },
  gym: { top: ['a sweat-damp vest|vest|tg', 'a loose training top|top|', 'a cropped sports top|top|lg'], bottom: ['tight leggings|leggings|g', 'running shorts|shorts|h', 'baggy joggers|joggers|'], dress: [] },
  home: { top: ['an old T-shirt|T-shirt|t', 'a soft jumper|jumper|', 'a thin vest top|vest|tl'], bottom: ['cotton shorts|shorts|h', 'lounge trousers|trousers|', 'leggings|leggings|g'], dress: ['a short dressing gown|dressing gown|dlh', 'a long T-shirt dress|dress|d'] },
  night: { top: ['a pyjama shirt|pyjama shirt|'], bottom: ['pyjama shorts|shorts|h', 'pyjama trousers|trousers|'], dress: ['a silk nightdress|nightdress|dtlh', 'a cotton nightdress|nightdress|d'] },
};
const BRAS = ['a black lace bra|lace bra|t', 'a plain white bra|bra|', 'a red satin bra|satin bra|', 'a pale pink bra|bra|t'], KNICKERS = ['black lace knickers|lace knickers|t', 'white cotton knickers|cotton knickers|', 'a red satin thong|thong|', 'pale pink knickers|knickers|t'];
const garment = s => { const [n, short, f] = s.split('|'); return { n, s: short, on: true, thin: f.includes('t'), low: f.includes('l'), tight: f.includes('g'), short: f.includes('h'), skirt: /[kd]/.test(f), dress: f.includes('d') }; };
const showy = i => i.thin + i.low + i.short + i.tight;

function outfitFor(S, n) {   // the same all day in the same kind of place; exhibitionists pick the more revealing things
  const c = S.convo, { at, loc } = c && c.from || { at: c && c.where, loc: S.loc }, b = S.block, kind = (at === 'place' || at === 'toilet') && loc === 'gym' ? 'gym' : at === 'apt' ? (b === 0 || b === 5 ? 'night' : 'home') : STYLE[n.per] || 'casual', W = WARDROBE[kind];
  const h = k => hash(S.seed, n.id, S.day, kind, k), choose = (l, k) => { const all = l.map(garment), bold = all.filter(i => showy(i) > 0), plain = all.filter(i => !showy(i)), use = h(k + 'bold') < 0.2 + n.exhib / 140 ? bold : plain, from = use.length ? use : all; return from[Math.floor(h(k) * from.length)]; };
  const dress = W.dress.length && h('dress') < 0.35, w = { top: choose(dress ? W.dress : W.top, 'top'), bottom: dress ? null : choose(W.bottom, 'bottom'), bra: null, under: null };
  if (h('nobra') > 0.08 + n.exhib / 220 + (kind === 'night' ? 0.6 : kind === 'home' ? 0.25 : 0)) w.bra = kind === 'gym' || kind === 'sporty' ? garment('a sports bra|sports bra|') : choose(BRAS, 'bra');
  if (h('nounder') > n.exhib / 450) w.under = choose(KNICKERS, 'under');
  return w;
}
const on = i => !!(i && i.on);
// The outermost thing in the way. lvl 0 is bare skin, 1 underwear, 1.5 one layer with nothing under it, 2 fully dressed.
const coverB = w => on(w.top) ? { item: w.top, lvl: on(w.bra) ? 2 : 1.5 } : on(w.bra) ? { item: w.bra, lvl: 1 } : { item: null, lvl: 0 };
function coverG(w) {   // hands go under a skirt or dress, so only what's beneath it counts
  const o = on(w.bottom) ? w.bottom : on(w.top) && w.top.dress ? w.top : null; if (o && !o.skirt) return { item: o, lvl: 2 };
  return on(w.under) && !w.under.aside ? { item: w.under, lvl: 1, skirt: o } : { item: null, lvl: 0, skirt: o };
}
const worn = w => [w.top, w.bottom, !on(w.top) && w.bra, !on(w.bottom) && !(on(w.top) && w.top.dress) && w.under].filter(on).map(i => i.n);
const andList = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0] || '';
const wearText = w => andList(worn(w)) || 'nothing at all';
function outfitText(S, n) {   // what you'd notice looking at her
  const w = outfitFor(S, n), t = w.top, out = [`She’s wearing ${wearText(w)}.`];
  if (t.low) out.push(n.bust >= 60 ? 'It’s cut low, and shows a deep line of cleavage.' : n.bust >= 35 ? 'It’s cut low enough to show some cleavage.' : 'The neckline dips low over bare skin.');
  if (t.thin) out.push(w.bra ? `The fabric is thin enough to make out ${w.bra.n} underneath.` : 'The fabric is thin, and there’s clearly no bra under it.'); else if (t.tight && !w.bra) out.push('It clings, and there’s clearly no bra under it.');
  const l = w.bottom || t, many = /[^s]s$/.test(l.s); if (l.short) out.push(w.bottom ? `The ${l.s} ${many ? 'stop' : 'stops'} high on her thighs.` : 'The hem stops high on her thighs.'); else if (w.bottom && l.tight) out.push(`The ${l.s} ${many ? 'follow' : 'follows'} every line of her hips.`);
  return out.join(' ');
}
const playerWear = S => { const h = k => hash(S.seed, S.day, 'you', k); return { top: garment(['a T-shirt|T-shirt|', 'a shirt|shirt|', 'a jumper|jumper|'][Math.floor(h('t') * 3)]), bottom: garment(['jeans|jeans|', 'dark trousers|trousers|', 'chinos|chinos|'][Math.floor(h('b') * 3)]) }; };
