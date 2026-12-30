// Life that goes on without you. People who keep ending up in the same place get to know each other: friends first, then for some of them
// lovers, a couple, or an affair behind somebody's back. Couples move in, marry or split up. Also how many people everyone has slept with.
// S.ties holds each pair who've met: v is how close they are (0 to 100), f that they're friends, s that they've slept together, d the day it last changed.
const CLOSE_AT = 30, SPARK_AT = 34, CASUAL = ['minah', 'abg', 'homely', 'cheat', 'charmer', 'gymbro'], HOLDS = [2, 2, 3, 4, 6];   // HOLDS: how many a home of each size can take
const tieKey = (a, b) => a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`, tieOf = (S, a, b) => (S.ties || {})[tieKey(a, b)];
function bond(S, a, b, v) { const all = S.ties = S.ties || {}, k = tieKey(a, b), t = all[k] = all[k] || { v: 0, d: S.day }; t.v = clamp(t.v + v, 0, 100); return t; }
const friendsOf = (S, n) => Object.entries(S.ties || {}).filter(([k, t]) => t.f && k.split('|').includes(n.id)).sort((a, b) => b[1].v - a[1].v).map(([k]) => S.npcs[k.split('|').find(i => i !== n.id)]).filter(Boolean);
const outsider = n => !n.apt, wed = (S, a, b) => a.rel && a.rel.id === b.id;

// ---------- how many ----------
// Partners since turning 18, by age, libido and personality. It goes up with everyone new, including you.
const ROAMS = { church: 0.3, cool: 0.4, indo: 0.45, polite: 0.5, tai: 0.55, homely: 0.7, minah: 0.85, abg: 0.9 };
function rollPast(n) { const years = Math.max(0, n.age - ADULT), luck = 0.45 + hash(n.id, n.first, n.last, 'past') * 1.1; return Math.max((n.rel ? 1 : 0) + (n.affair ? 1 : 0), Math.round((0.6 + years ** 0.75 * 0.55) * (ROAMS[n.per] || 1) * (0.5 + n.lib / 100) * luck)); }
const history = n => n.hist = n.hist || { sex: n.times || 0, her: 0, you: 0, cream: 0 };   // with you
function settlePast(S) { for (const n of Object.values(S.npcs)) { if (!Number.isFinite(n.past)) n.past = rollPast(n) + (n.times ? 1 : 0); history(n); } if (!S.ties) knowEachOther(S); }   // also fills in older saves
function knowEachOther(S) {   // they lived here before you did, so some already know each other: regulars in the same places, and friends who visit
  S.ties = {}; const all = Object.values(S.npcs), res = all.filter(n => n.apt), h = (a, b) => hash(S.seed, a.id, b.id, 'tie');
  for (const n of all) if (n.role === 'friend' && n.host && !isKin(n, S.npcs[n.host])) bond(S, n, S.npcs[n.host], 45).f = 1;
  res.forEach((a, i) => { for (const b of res.slice(i + 1)) { if (isKin(a, b) || wed(S, a, b)) continue; const near = a.apt === b.apt ? 0.8 : P[a.per].spots.filter(s => P[b.per].spots.includes(s)).length * 0.014 + (Math.floor(a.apt / 100) === Math.floor(b.apt / 100) ? 0.05 : 0); if (h(a, b) < near) { const v = Math.round(14 + h(b, a) * 28), t = bond(S, a, b, v); if (v >= CLOSE_AT) t.f = 1; } } });
}
function firstNight(S, a, b) { const t = bond(S, a, b, 0); if (t.s) return; t.s = 1; a.past = (a.past || 0) + 1; b.past = (b.past || 0) + 1; }
// What you know of it depends on how much you know about them: nothing, a hint, a range, then the number.
const insight = n => [n.knowJob, n.knowRel || (!n.rel && n.knowJob), n.knowRoutine, n.known.length >= 2, n.knowExhib || n.knowVoy || n.knowMaso, n.knowSecret, n.knowBody].filter(Boolean).length;
function pastText(n, all) {
  const p = n.past || 0, you = history(n).sex > 0, i = insight(n); if (all || n.knowPast || i >= 6) return p === 0 ? 'Nobody' : `${p} ${p === 1 ? 'person' : 'people'}${you ? p === 1 ? ', and it’s you' : ', counting you' : ''}`;
  if (i >= 4) { const r = [[0, 1], [2, 4], [5, 9], [10, 19], [20, 39]].find(([, b]) => p <= b); return r ? `Somewhere from ${r[0]} to ${r[1]}` : '40 or more'; }
  return i >= 2 ? p <= 1 ? 'Hardly anyone' : p <= 4 ? 'A few people' : p <= 10 ? 'A fair number' : p <= 25 ? 'Quite a lot' : 'More than most' : '';
}
const CONFESS = { minah: ['“{n},” she says, and laughs. “Don’t look so shocked lah.”', '“{n},” she says. “Some were good. Some were lesson.”', 'She counts on her fingers and laughs. “{n}. Don’t ask names.”'], abg: ['“{n},” she says. “Some were boring. Next.”', '“{n},” she says, giggling. “Don’t make that face.”', 'She shrugs. “{n}. I don’t keep a list.”'], tai: '“{n},” she says. “Next question.”', church: '“{n},” she says to her hands. “I don’t know if that’s a lot.”', indo: '“{n},” she says quietly. “Jangan tanya kenapa.”', polite: '“{n},” she says, without looking away. “I remember nearly all of them fondly.”', homely: '“{n},” she says, and shrugs. “Long life. Some of them were kind.”', cool: 'She draws the number on the back of your hand with one fingertip. {n}.', charming: '“{n},” she says, without looking away. “I remember nearly all of them fondly.”', funny: '“{n},” she says. “I’d like a certificate.”', gentle: '“{n},” she says to her hands. “Is that a lot? Is that not very many? I never know.”', confident: '“{n},” she says. “Next question.”', mysterious: 'She draws the number on the back of your hand with one fingertip. {n}.' };
const COUNT = 'nobody one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '), inWords = p => cap(COUNT[p] || String(p));
function confess(n) { const p = n.past || 0; return p === 0 ? `${cap(they(n))} says there’s never been anybody. Not yet.` : p === 1 ? `“One,” ${they(n)} says. “Only ever the one.”` : n.g === 'f' ? said(sayAs(CONFESS, n)).replace('{n}', inWords(p)) : `He shrugs. “${inWords(p)}, I think,” he says. “Give or take.”`; }

// ---------- meeting ----------
function mingle(S, pos) {   // everyone in the same public place, or visiting the same home, has a chance to talk
  const at = {}; for (const id in pos) { const p = pos[id], k = p.k === 'place' ? p.id : p.k === 'home' && !p.asleep ? 'h' + p.apt : ''; if (k) (at[k] = at[k] || []).push(S.npcs[id]); }
  for (const k in at) { const l = at[k]; if (l.length < 2 || (k[0] === 'h' && k !== 'h' && !PLACES[k] && Math.random() < 0.6)) continue;
    for (let i = 0; i < Math.ceil(l.length / 2); i++) { const a = pick(l), known = x => (tieOf(S, a, x) || { v: 0 }).v, b = [pick(l), pick(l), pick(l)].filter(x => x !== a).sort((x, y) => known(y) - known(x))[0]; if (!b || isKin(a, b) || wed(S, a, b)) continue; const same = P[a.per].topics.filter(t => P[b.per].topics.includes(t)).length; bond(S, a, b, (3 + Math.random() * 6) * (1 + same * 0.35) * (a.role === 'service' || b.role === 'service' ? 0.4 : 1) * (canPair(a, b) && !wed(S, a, b) && compatible(a, b) >= 1.3 ? 1.7 : 1)); } }
}

// ---------- what comes of it ----------
const canPair = (a, b) => a.g !== b.g && !isKin(a, b) && a.age >= ADULT && b.age >= ADULT && Math.abs(a.age - b.age) <= 18 && (a.apt || b.apt) && ![a, b].some(n => ['service', 'colleague'].includes(n.role));
const taken = n => isYours(n) ? 0 : n.us ? 0.4 : n.g === 'f' ? Math.max(0, 1 - n.att / 60) : 1;   // somebody falling for you looks elsewhere less, or not at all
const both = (a, b) => `${nm(a)} and ${nm(b)}`, visits = (a, b, role) => { for (const [x, h] of [[a, b], [b, a]]) if (outsider(x)) { x.role = role; x.host = h.id; } };
function startAffair(S, a, b) { a.affair = b.id; b.affair = a.id; a.knowAffair = b.knowAffair = false; visits(a, b, 'lover'); firstNight(S, a, b); bond(S, a, b, 10).d = S.day; }
function endAffair(S, a) { const b = S.npcs[a.affair]; a.affair = null; if (b) { b.affair = null; for (const x of [a, b]) if (x.role === 'lover') { x.role = 'ex'; x.host = null; } bond(S, a, b, -30); } }
function startDating(S, a, b) { if (a.affair) endAffair(S, a); if (b.affair) endAffair(S, b); link(a, b, 'dating'); a.knowRel = b.knowRel = true; visits(a, b, 'partner'); firstNight(S, a, b); bond(S, a, b, 25).d = S.day; for (const n of [a, b]) { n.sus = 0; n.loy = Math.max(n.loy, 45); } news(S, pick([`${both(a, b)} are seeing each other. The whole stairwell has an opinion.`, `${both(a, b)} came in holding hands. They didn’t let go when they saw people looking.`, `It’s official: ${both(a, b)} are a couple.`])); }
function moveOut(S, n) { const a = S.apts.find(a => a.no === n.apt); if (a) a.res = a.res.filter(i => i !== n.id); n.apt = null; n.role = 'ex'; n.host = null; n.kids = ''; }
function splitUp(S, a, b) { const m = a.g === 'm' ? a : b, shared = a.apt && a.apt === b.apt; a.rel = b.rel = null; a.sus = b.sus = 0; if (shared) moveOut(S, m); for (const x of [a, b]) if (x.role === 'partner') { x.role = 'ex'; x.host = null; } bond(S, a, b, -60); news(S, `${both(a, b)} have split up.${shared ? ` ${nm(m)} has moved out.` : pick([' Nobody’s saying why.', ' It was quiet, for once.'])}`); }
function moveIn(S, a, b) {   // into whichever home is free for two
  const home = n => S.apts.find(x => x.no === n.apt), alone = n => n.apt && home(n).res.length === 1 && !home(n).you, to = [a, b].filter(n => alone(n) && home(n).res.length < HOLDS[home(n).size]).sort((x, y) => home(y).size - home(x).size)[0]; if (!to || a.apt === b.apt) return false;
  const from = to === a ? b : a; if (from.apt && !alone(from)) return false; if (from.apt) home(from).res = []; const h = home(to); from.apt = h.no; from.role = 'resident'; from.host = null; h.res.push(from.id); news(S, `${nm(from)} has moved in with ${nm(to)}, in ${h.no}. ${pick(['It took eleven boxes and one argument.', 'There are two names on the letterbox now.', 'The lift was full of lampshades all afternoon.'])}`); return true;
}
function socialDay(S) {
  const all = Object.values(S.npcs), seen = new Set(); S.ties = S.ties || {};
  for (const k of Object.keys(S.ties)) {
    const t = S.ties[k], [a, b] = k.split('|').map(i => S.npcs[i]); t.v -= t.f ? 0.15 : 0.3; if (!a || !b || (t.v <= 0 && !t.s)) { delete S.ties[k]; continue; } t.v = Math.max(0, Math.round(t.v * 10) / 10);
    if (!t.f && t.v >= CLOSE_AT) { t.f = 1; if (a.met && b.met && Math.random() < 0.08) news(S, pick([`${both(a, b)} have become friends. You see them everywhere together.`, `${both(a, b)} are thick as thieves these days.`, `${both(a, b)} have started having their coffee at the same table.`, `${both(a, b)} have a running joke now, and won’t explain it to anybody.`, `${both(a, b)} swapped spare keys. That’s serious, in this building.`, `${nm(a)} has been watering ${nm(b)}’s plants. ${nm(b)} doesn’t have to ask any more.`])); } else if (t.f && t.v < 12) delete t.f;
    if (t.f && Math.random() < 0.001) { t.v = 0; delete t.f; if (a.met && b.met && Math.random() < 0.4) news(S, pick([`${both(a, b)} have fallen out. Don’t sit between them.`, `${both(a, b)} aren’t speaking. It’s something about a borrowed drill.`])); continue; }
    if (t.v < SPARK_AT || a.affair || b.affair || wed(S, a, b) || !canPair(a, b)) continue; const like = compatible(a, b) * (a.lib + b.lib) / 120 * taken(a) * taken(b);
    if (!a.rel && !b.rel) { if (Math.random() < 0.075 * like) CASUAL.includes(a.per) || CASUAL.includes(b.per) ? startAffair(S, a, b) : startDating(S, a, b); }
    else { const strays = [a, b].filter(n => n.rel).reduce((p, n) => p * (isOpen(n) ? 1 : clamp((58 - n.loy) / 40, 0, 1)), 1); if (Math.random() < 0.06 * like * strays) startAffair(S, a, b); }
  }
  for (const a of all) {
    const b = a.affair && S.npcs[a.affair]; if (b && !seen.has(b.id)) { seen.add(a.id); const days = S.day - (tieOf(S, a, b) || { d: 0 }).d; if (!a.rel && !b.rel && days >= 10 && Math.random() < 0.03) startDating(S, a, b); else if (Math.random() < 0.007) endAffair(S, a); }
    const q = partnerOf(S, a); if (!q || a.g !== 'f' || a.rel.kind !== 'dating') continue; const t = bond(S, a, q, 0.8), days = S.day - (a.rel.since ??= t.d);
    if (Math.random() < 0.0018 / Math.max(0.5, compatible(a, q)) * (a.loy + q.loy < 90 ? 2 : 1)) { splitUp(S, a, q); continue; }
    if (a.apt !== q.apt || !a.apt) { if (days >= 21 && Math.random() < 0.02) moveIn(S, a, q); } else if (days >= 45 && Math.random() < 0.02 && [a, q].every(n => P[n.per].st !== 'single')) { a.rel.kind = q.rel.kind = 'married'; news(S, `${both(a, q)} got married this morning${pick([', in the garden. The rice is still everywhere.', '. Half the building was invited, and all of it came.', '. They told nobody until it was done.'])}`); }
  }
  dirty();
}
