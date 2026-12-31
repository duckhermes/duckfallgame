// World rules: where people are, how meters move, what happens as time passes.
const PLACES = {
  lobby: { name: 'Void deck', desc: 'Letter boxes, stone tables and the notice board nobody reads.', open: [0, 1, 2, 3, 4], pull: [2, 2, 2, 4, 2, 0] },
  gym: { name: 'Gym', desc: 'Four machines, one mirror, a great deal of effort.', open: [0, 1, 2, 3, 4], pull: [6, 2, 1, 4, 1, 0] },
  laundry: { name: 'Laundry room', desc: 'Warm air, spinning drums and everybody’s business.', open: [0, 1, 2, 3, 4], pull: [1, 2, 6, 3, 1, 0] },
  cafe: { name: 'Kopitiam', desc: 'The kopitiam under the block, where everyone ends up eventually.', open: [0, 1, 2, 3], pull: [3, 5, 4, 1, 0, 0] },
  garden: { name: 'Garden', desc: 'A courtyard of benches, herbs and low voices.', open: [0, 1, 2, 3, 4], pull: [2, 3, 3, 3, 1, 0] },
  rooftop: { name: 'Rooftop', desc: 'Deckchairs, string lights and the whole city leaning in.', open: [1, 2, 3, 4, 5], pull: [0, 0, 1, 3, 6, 3] },
  bar: { name: 'Bar downstairs', desc: 'Two doors down. Cold beer, loud tables, and the football on.', open: [3, 4, 5], pull: [0, 0, 0, 3, 6, 6] },
  minimart: { name: 'Minimart', desc: 'The provision shop under the block. Cold drinks, instant noodles, and the auntie at the till who sees everything.', open: [0, 1, 2, 3, 4], pull: [2, 3, 3, 4, 2, 0] },
  court: { name: 'Hard court', desc: 'A fenced court behind the block, with a hoop, floodlights, and somebody always practising.', open: [0, 1, 2, 3, 4], pull: [3, 2, 2, 4, 3, 0] },
  bikes: { name: 'Bicycle bay', desc: 'A narrow bay of bike racks beside the void deck. One person fills it.', open: [0, 1, 2, 3, 4, 5], pull: [2, 1, 1, 2, 2, 1], cap: 1 },
  parcels: { name: 'Parcel room', desc: 'A small room of lockers by the letter boxes. Only one person fits between the shelves.', open: [0, 1, 2, 3, 4], pull: [1, 3, 3, 3, 1, 0], cap: 1 },
  stairs: { name: 'Stairwell', desc: 'Painted steps, a rail worn smooth, and voices carrying up from the floor below.', open: [0, 1, 2, 3, 4, 5], pull: [2, 2, 2, 3, 3, 2], cap: 2 },
  corridor: { name: 'Corridor', desc: 'Your floor. Shoe racks, a flickering light, and doors that hear more than they should.', open: [0, 1, 2, 3, 4, 5], pull: [2, 1, 2, 3, 4, 2] },
  playground: { name: 'Playground', desc: 'A sandy patch behind the block, with a slide, two swings, and parents pretending not to watch.', open: [0, 1, 2, 3, 4], pull: [1, 2, 4, 3, 2, 0] },
  supper: { name: 'Supper stall', desc: 'A late stall past the bar. Wok smoke, plastic stools, and people who should already be home.', open: [3, 4, 5], pull: [0, 0, 0, 2, 5, 6] },
  clinic: { name: 'Clinic', desc: 'The neighbourhood clinic under the next block. A number ticket, cold chairs, and a nurse who knows the building.', open: [1, 2], pull: [0, 3, 3, 0, 0, 0] },
};
const LINKS = {   // a short walk, not a trip across the estate
  home: ['corridor', 'stairs'],
  corridor: ['home', 'stairs'],
  stairs: ['home', 'corridor', 'lobby', 'laundry', 'rooftop'],
  lobby: ['stairs', 'bikes', 'parcels', 'minimart', 'cafe', 'playground'],
  bikes: ['lobby', 'court'],
  parcels: ['lobby'],
  minimart: ['lobby', 'cafe', 'supper'],
  cafe: ['lobby', 'minimart', 'garden'],
  garden: ['cafe', 'playground', 'court'],
  playground: ['lobby', 'garden', 'court'],
  court: ['playground', 'garden', 'bikes'],
  laundry: ['stairs', 'gym'],
  gym: ['laundry'],
  rooftop: ['stairs'],
  bar: ['supper', 'minimart'],
  supper: ['bar', 'minimart'],
  clinic: ['cafe', 'minimart'],
};
const linked = (a, b) => a === b || (LINKS[a] || []).includes(b);
const raining = S => hash(S.seed, S.day, S.block, 'rain') < 0.34;   // a shower for this part of the day, the same each time you look
const hers = n => n.g === 'f' ? 'her' : 'his', them = n => n.g === 'f' ? 'her' : 'him', they = n => n.g === 'f' ? 'she' : 'he';
const tick = S => S.day * 6 + S.block;
const weekday = S => (S.day - 1) % 7;
const partnerOf = (S, n) => n.rel ? S.npcs[n.rel.id] : null;
const nm = n => `[[${n.id}]]`;

// ---------- routines ----------
let _pos = null, _key = '';
const dirty = () => { _key = ''; };
function baseSpot(S, n) {
  const d = S.day, b = S.block, w = weekday(S), wknd = w >= 5, h = k => hash(S.seed, n.id, d, b, k), HOME = { k: 'home', apt: n.apt }, AWAY = { k: 'away' }, SLEEP = { k: 'home', apt: n.apt, asleep: true };
  const s = n.sched; let work = false, sleep = b === 5 && h('up') > 0.15;
  if (s === 'office') work = !wknd && (b === 1 || b === 2);
  if (s === 'long') work = b >= 1 && b <= (wknd ? 2 : 3);
  if (s === 'evening') { work = w !== 0 && (b === 3 || b === 4); sleep = b === 0; }
  if (s === 'night') { work = w !== 1 && w !== 4 && b >= 4; sleep = b === 1; }
  if (s === 'shift') { const off = Math.floor(hash(S.seed, n.id, d) * 4); work = b >= 1 && b <= 4 && (b === off + 1 || b === off + 2); }
  if (work) return AWAY; if (sleep) return SLEEP;
  const r = h('go'); if (r < 0.52) return HOME; if (r > 0.88) return AWAY;
  const opts = Object.keys(PLACES).filter(p => PLACES[p].open.includes(b)).map(p => [p, PLACES[p].pull[b] * (P[n.per].spots.includes(p) ? 5 : 1)]);
  let t = opts.reduce((x, o) => x + o[1], 0) * h('where'); for (const [p, q] of opts) { t -= q; if (t < 0) return { k: 'place', id: p }; }
  return HOME;
}
function positions(S) {
  const key = [S.seed, tick(S), S.guest, S.guest2, S.out && S.out.id, S.out && S.out.to].join(); if (_pos && key === _key) return _pos;
  const all = Object.values(S.npcs), pos = {}, away = id => !pos[id] || pos[id].k !== 'home';
  for (const n of all) if (n.apt) pos[n.id] = baseSpot(S, n);
  const visiting = (n, host, p) => { const at = pos[host.id]; return at && at.k === 'home' && !at.asleep && hash(S.seed, n.id, tick(S), 'v') < p; };
  for (const n of all) {
    if (n.apt && n.g === 'm' && n.rel && n.rel.kind === 'dating' && !n.affair) { const o = S.npcs[n.rel.id]; if (o.apt && o.apt !== n.apt && pos[n.id].k === 'home' && !pos[n.id].asleep && visiting(n, o, 0.45)) pos[n.id] = { k: 'home', apt: o.apt, visit: o.id }; }
    if (n.apt && n.g === 'm' && n.affair) { const o = S.npcs[n.affair]; if (o.apt && pos[n.id].k === 'home' && !pos[n.id].asleep && (!o.rel || away(o.rel.id)) && visiting(n, o, 0.4)) pos[n.id] = { k: 'home', apt: o.apt, visit: o.id }; }
    if (n.apt) continue;
    pos[n.id] = { k: 'away' }; const host = n.host && S.npcs[n.host], b = S.block, r = hash(S.seed, n.id, tick(S), 'o'), here = apt => { pos[n.id] = { k: 'home', apt, visit: host.id }; };
    if (n.role === 'service') { if (n.job === 'night porter') { if (b >= 4) pos[n.id] = { k: 'place', id: 'lobby' }; } else if (weekday(S) < 6 && b >= 1 && b <= 3) { if (r < 0.3) pos[n.id] = { k: 'place', id: 'lobby' }; else if (r < 0.4) pos[n.id] = { k: 'place', id: pick2(S, n, ['laundry', 'garden', 'cafe']) }; } }
    else if (n.role === 'colleague' || n.role === 'ex') { if (b >= 3 && r < 0.2) pos[n.id] = { k: 'place', id: 'bar' }; }
    else if (host && host.apt && b >= 2) {
      if (n.role === 'partner' && b >= 3 && visiting(n, host, 0.5)) here(host.apt);
      else if (n.role === 'lover' && (!host.rel || host.rel.open || away(host.rel.id)) && visiting(n, host, 0.45)) here(host.apt);
      else if (n.role === 'friend' && visiting(n, host, 0.15)) here(host.apt);
      else if (r > 0.93 && b >= 3) pos[n.id] = { k: 'place', id: 'bar' };
    }
  }
  for (const n of all) if (n.g === 'f' && n.rel && pos[n.id].k === 'place') { const m = S.npcs[n.rel.id], at = pos[m.id]; if (((at.k === 'home' && !at.asleep) || at.k === 'place' || (!m.apt && m.role === 'partner')) && hash(S.seed, n.id, tick(S), 'date') < 0.45) pos[m.id] = { ...pos[n.id] }; }   // couples go out together
  if (S.out) pos[S.out.id] = S.out.to === 'hers' ? { k: 'home', apt: S.npcs[S.out.id].apt } : { k: 'place', id: S.out.to };   // somewhere you've gone together
  if (S.guest) pos[S.guest] = { k: 'home', apt: S.home, visit: 'you' };
  if (S.guest2) pos[S.guest2] = { k: 'home', apt: S.home, visit: 'you' };
  for (const place of Object.keys(PLACES)) {   // a small room holds one person
    const cap = PLACES[place].cap; if (!cap) continue;
    const here = all.filter(n => pos[n.id] && pos[n.id].k === 'place' && pos[n.id].id === place).sort((a, b) => (S.out && S.out.id === b.id) - (S.out && S.out.id === a.id) || hash(S.seed, a.id, tick(S), place) - hash(S.seed, b.id, tick(S), place));
    for (const n of here.slice(cap)) pos[n.id] = n.apt ? { k: 'home', apt: n.apt } : { k: 'away' };
  }
  _pos = pos; _key = key; return pos;
}
const pick2 = (S, n, a) => a[Math.floor(hash(S.seed, n.id, S.day, 'p') * a.length)];
const whoAt = (S, place) => { const p = positions(S); return Object.values(S.npcs).filter(n => p[n.id].k === 'place' && p[n.id].id === place); };
const whoHome = (S, apt) => { const p = positions(S); return Object.values(S.npcs).filter(n => p[n.id].k === 'home' && p[n.id].apt === apt); };
function whereText(S, n) { const p = positions(S)[n.id]; return p.k === 'away' ? 'out' : p.k === 'place' ? 'in the ' + PLACES[p.id].name.toLowerCase() : p.visit === 'you' ? 'at your place' : p.asleep ? 'asleep' : p.visit ? `visiting ${p.apt}` : 'at home'; }
const SCHED = { office: 'works office hours on weekdays', long: 'works from morning into the evening, weekends too', evening: 'works evenings and is free in the daytime', night: 'works nights and sleeps through the morning', shift: 'works changing shifts', home: 'is usually around all day' };
const routineText = n => n.apt ? `${cap(they(n))} ${SCHED[n.sched]}, and likes the ${P[n.per].spots.map(s => PLACES[s].name.toLowerCase()).join(' and the ')}.` : `${cap(they(n))} comes and goes. Try evenings.`;

// ---------- feelings ----------
const isOpen = n => !!(n.rel && n.rel.open);
const barrier = n => n.rel && !isOpen(n) ? n.loy * 0.6 : 0;
// Arousal only ever adds to attraction and trust that are already there.
const pull = n => n.att + (n.att >= 40 && n.tr >= 30 ? n.aro * 0.2 : 0) - barrier(n);
// Women who don't get angry with you over what you do in bed: the less loyal personalities, anyone whose loyalty has worn away, and everyone with the cheat on.
const mellow = S => !!(S.set && S.set.cheats && S.set.mellow), neverAngry = (S, n) => mellow(S) || P[n.per].loy < 50 || n.loy < 35;
// How open an exhibitionist is to advances, 0 to 100. It eases what she needs to feel first; from ANYTIME up she says yes to any advance, even from somebody she's just met.
const ANYTIME = 50, openness = n => n.g !== 'f' || n.exhib < KINKY ? 0 : clamp(n.exhib - 50 + (EASY[n.per] || 0) + (n.lib - 50) * 0.3 - barrier(n) * 0.5, 0, 100), anytime = n => openness(n) >= ANYTIME;
// A repressed masochist who has given way to a light touch: pliable until time moves on. She needs less persuading, and lets you lead. A no still stands.
const YIELDS = 65, pliable = (S, n) => n.soft === tick(S);
// Low dominance, worked up, and masochistic: she lets a touch land even when she isn't attracted. A no still stands.
const givesIn = n => masochist(n) && n.dom <= 35 && n.aro >= YIELDS;
// The one consent check. No setting, cheat or meter skips it, and a no lasts until the next day. hers: she'd be the one starting it, which takes real feelings however open she is.
function wants(S, n, what, hers) {
  if (n.g !== 'f' || n.age < ADULT || S.player.age < ADULT || n.noDay >= S.day) return false;
  if (what === 'show') return n.exhib >= KINKY && n.aro >= 35 && n.att >= 30 && n.tr >= 15 && pull(n) >= 28;   // she offers this one herself
  if (!hers && (anytime(n) || (what === 'touch' && givesIn(n)))) return true; const soft = !hers && pliable(S, n), us = !n.us ? 1 : n.us.kind === 'fwb' ? 0.7 : 0.55, k = hers ? Math.max(us, 0.7) : (1 - openness(n) / 120) * (soft ? 0.6 : 1) * us, draw = pull(n) + (soft ? barrier(n) * 0.5 : 0);
  if (what === 'touch') return n.lib >= 55 * k && n.aro >= (50 - ((P[n.per].pace || 1) - 1) * 20) * k && n.att >= 35 * k && n.tr >= 20 * k && draw >= 35 * k;   // bold ones need less warming up
  if (what === 'kiss') return n.att >= 30 * k && n.tr >= 20 * k && draw >= 28 * k;
  const him = partnerOf(S, n), smaller = him && him.g === 'm' && him.length && S.player.length >= him.length + 2.5;
  return n.att >= 45 * k && n.tr >= 35 * k && draw >= (48 - n.lib * 0.08) * k - (smaller ? 8 : 0);
}
const up = (n, k, v) => { n[k] = clamp(n[k] + v, 0, 100); };
const PACE = 0.48;   // overall speed of courtship; some personalities thaw faster or slower
const charm = (S, n, v) => up(n, 'att', v * PACE * (P[n.per].pace || 1) * prefMult(n, S.player, 'look'));
const heat = (S, n, v) => up(n, 'aro', v * (0.6 + n.lib / 125) * (n.knowBody ? prefMult(n, S.player, 'late') : 1));

const step = (v, words) => words[Math.min(words.length - 1, Math.floor(v / 100.01 * words.length))];
const HINT = {
  att: ['She’s polite, and no more than that.', 'She seems to like having you around.', 'She lingers at the door when you leave.', 'Her eyes find you first in any room.', 'She can’t keep away from you.'],
  tr: ['She’s careful what she says to you.', 'She’s starting to relax around you.', 'She tells you things as they are.', 'She confides in you.', 'She’d trust you with anything.'],
  loy: ['Her heart has already left the building.', 'She sounds tired when she mentions him.', 'She’s torn, and knows it.', 'She’s devoted, with the odd wobble.', 'She wouldn’t dream of it.'],
  aro: ['Her mind is on other things.', 'There’s a little colour in her cheeks.', 'She’s restless, and standing closer.', 'She’s flushed, and finding excuses to touch your arm.', 'She’s barely hiding how much she wants company.'],
  sus: ['Suspects nothing.', 'Has asked an odd question or two.', 'Is paying closer attention.', 'Is watching the clock, and you.', 'Is one clue away from knowing.'],
};
const swap = s => s.replace(/\bShe\b/g, 'He').replace(/\bshe\b/g, 'he').replace(/\bHer\b/g, 'His').replace(/\bher (?=eyes|mind|cheeks|heart)/g, 'his ').replace(/\bmentions him\b/g, 'mentions her');
const hint = (n, k) => { const t = step(n[k], HINT[k]); return n.g === 'm' ? swap(t) : t; };

function figure(n) {
  const h = n.height, tall = n.g === 'f' ? [159, 169, 177] : [172, 182, 191];
  const a = h < tall[0] ? 'short' : h < tall[1] ? 'of average height' : h < tall[2] ? 'tall' : 'very tall';
  const b = step(n.build, ['slight', 'slim', 'medium-built', 'solidly built', 'heavyset']), m = step(n.muscle, ['', '', 'toned', 'athletic', 'very muscular']);
  return `${a}, ${b}${m ? ' and ' + m : ''}`;
}
const curves = n => `${step(n.bust, ['a small bust', 'a modest bust', 'a medium bust', 'a full bust', 'a very full bust'])} and ${step(n.hips, ['narrow hips', 'slim hips', 'rounded hips', 'wide hips', 'very wide hips'])}`;
const intimate = n => (n.g === 'f' ? `labia ${step(n.labia, ['subtle', 'neat', 'medium', 'full', 'prominent'])}` : `penis ${n.length} cm long, ${n.girth} cm around`) + `, pubic hair ${step(n.pubic, ['bare', 'neatly trimmed', 'trimmed', 'natural', 'full and natural'])}`;

// ---------- being noticed ----------
function risk(S, n, v) {
  const p = partnerOf(S, n); if (!p || isOpen(n)) return;
  const a = positions(S)[p.id], b = positions(S)[n.id], together = a.k === b.k && (a.k === 'place' ? a.id === b.id : a.k === 'home' && a.apt === b.apt);
  up(p, 'sus', v * (together ? 5 : 1) * P[p.per].sus);
}
function news(S, text) { S.news.unshift({ t: tick(S), text }); S.news.length = Math.min(S.news.length, 60); }
function message(S, n, text, invite) { S.msgs.unshift({ t: tick(S), from: n.id, to: 'you', text, invite, unread: true }); S.msgs.length = Math.min(S.msgs.length, 120); }

function discover(S, p, n) {   // p finds out that n, their partner, has someone else
  const w = { row: 35, breakup: 30, forgive: 22, open: 8 };
  if (p.per === 'jealous') Object.assign(w, { breakup: 55, open: 0 }); if (p.per === 'easygoing' || p.per === 'minah' || p.per === 'abg') Object.assign(w, { open: 80, breakup: 3 });
  if (['romantic', 'goodnatured'].includes(p.per)) w.forgive = 60; if (p.per === 'cheat') w.row = 80;
  const end = weighted(Object.entries(w)), you = n.g === 'f' && n.times > 0; p.sus = 0;
  if (n.affair) { const o = S.npcs[n.affair]; o.affair = null; n.affair = null; if (o.role === 'lover') o.role = 'ex'; }
  if (end === 'row') { up(n, 'loy', 15); n.noDay = Math.max(n.noDay, S.day + 2); news(S, `${nm(p)} found out about ${nm(n)}’s affair. The whole stairwell heard the row. They’re still together, just.`); if (you) message(S, n, 'He knows. I need a few days. Don’t knock.'); }
  if (end === 'forgive') { up(n, 'loy', 20); n.noDay = Math.max(n.noDay, S.day + 2); news(S, `${nm(p)} found out about ${nm(n)}’s affair, and forgave ${them(n)}. They’re taking long walks.`); if (you) message(S, n, 'He knows, and he was kind about it, which is worse. Give me some time.'); }
  if (end === 'open') { n.rel.open = p.rel.open = true; news(S, `${nm(p)} found out about ${nm(n)}’s affair. After a long night of talking, they’ve decided to open the marriage.`); if (you) message(S, n, 'You won’t believe this. He knows, and he’s fine with it. We both are.'); }
  if (end === 'breakup') {
    n.rel = p.rel = null; const goes = p.apt && n.apt ? (n.g === 'f' ? p : n) : null;
    if (goes) { const a = S.apts.find(a => a.no === goes.apt); a.res = a.res.filter(i => i !== goes.id); goes.apt = null; goes.role = 'ex'; goes.host = null; if (goes.kids) goes.kids = ''; }
    for (const x of [n, p]) if (x.role === 'partner') { x.role = 'ex'; x.host = null; }
    news(S, `${nm(p)} found out about ${nm(n)}’s affair, and it’s over between them.${goes ? ` ${nm(goes)} has moved out.` : ''}`); if (you) message(S, n, 'It’s done. He’s gone. I thought I’d feel worse than this.');
  }
  dirty();
}

// ---------- time ----------
function advance(S, blocks = 1) {
  const out = [];
  for (; blocks > 0; blocks--) {
    S.guest = S.guest2 = S.out = null; S.block++; if (S.block > 5) { S.block = 0; S.day++; newDay(S, out); } dirty();
    const pos = positions(S), all = Object.values(S.npcs);
    for (const n of all) up(n, 'aro', 0.4 + n.lib / 40); mingle(S, pos);
    for (const n of all) if (n.g === 'f') {
      const p = partnerOf(S, n), o = n.affair && S.npcs[n.affair], at = pos[n.id], withHer = x => x && pos[x.id].k === 'home' && at.k === 'home' && pos[x.id].apt === at.apt;
      if (withHer(p) && S.block >= 4 && Math.random() < 0.02 + n.loy / 100 * (n.aro + p.aro) / 500) { n.aro = 5; p.aro = 5; n.himDay = S.day; }
      if (withHer(o)) { n.aro = Math.min(n.aro, 8); o.aro = Math.min(o.aro, 8); risk(S, n, 9); const q = partnerOf(S, o); if (q) up(q, 'sus', 6 * P[q.per].sus); }
    }
    for (const p of all) if (p.sus >= 100 && p.rel) discover(S, p, S.npcs[p.rel.id]);
    for (const n of all) if (n.g === 'f' && n.phone && n.noDay < S.day && !S.msgs.some(m => m.from === n.id && tick(S) - m.t < 12)) {
      if (n.us && n.apt !== S.home && Math.random() < 0.1) { message(S, n, pick(LOVE_NOTES[n.us.kind === 'fwb' ? 'fwb' : 'gf'])); continue; }
      const at = pos[n.id], alone = n.apt && n.apt !== S.home && at.k === 'home' && !at.asleep && at.apt === n.apt && !withPartner(S, n) && !familyIn(S, n);
      if (alone && wants(S, n, 'sex', true) && n.aro > 45 && Math.random() < 0.35) message(S, n, n.times ? 'I’m home, and I’m on my own. Come over?' : 'I can’t stop thinking about you. Come over tonight? You know what I mean by it.', 'sex');
      else if (alone && n.att > 35 && Math.random() < 0.08) message(S, n, 'Bored. Entertain me? Door’s open.', 'visit');
      else if (n.tr > 30 && Math.random() < 0.03) message(S, n, pick(['Saw something today that made me think of you. It was a very stupid hat.', 'You were right about that film, by the way.', 'Are you around this week? You’re easy company.']));
    }
  }
  return out;
}
const withPartner = (S, n) => { const p = partnerOf(S, n), c = S.convo; if (!p || (c && c.id === n.id && ['lift', 'toilet', 'work'].includes(c.where))) return false; const a = positions(S)[n.id], b = positions(S)[p.id]; return a.k === b.k && (a.k === 'home' ? a.apt === b.apt : a.k === 'place' && a.id === b.id); };

const familyIn = (S, n) => { const p = positions(S), a = p[n.id]; return kinOf(n).some(k => { const b = p[k.id]; return a.k === 'home' && b.k === 'home' && a.apt === b.apt; }); };

function newDay(S, out) {
  S.did = {}; const all = Object.values(S.npcs);
  for (const n of all) { n.loy += clamp(n.loyBase - n.loy, -0.5, 0.5); up(n, 'sus', -1.5); }
  for (const n of all) if (n.apt && n.rel && !n.affair && !n.times && n.loy < 42 && n.aro > 60 && Math.random() < 0.02) {
    const l = all.filter(x => x.g !== n.g && !isKin(n, x) && x.id !== n.rel.id && !x.affair && x.apt && x.apt !== n.apt && !x.times && (!x.rel || x.loy < 55 || isOpen(x))), o = l.length ? weighted(l.map(x => [x, compatible(n, x) ** 3 * (1 + (tieOf(S, n, x) || { v: 0 }).v / 20)])) : null;
    if (o) startAffair(S, n, o);
  }
  socialDay(S); pregDay(S); storyDay(S);
  if (weekday(S) === 0) {
    const due = rentDue(S) + S.owed;
    if (S.money >= due) { S.money -= due; S.owed = 0; out.push(`Rent day. ${cash(S.setup, due)} leaves your account, and you’re square for the week.`); }
    else { S.owed = due - S.money; const paid = S.money; S.money = 0; out.push(`Rent day. You pay ${cash(S.setup, paid)}, and the other ${cash(S.setup, S.owed)} rolls over to next Monday. Nobody makes a fuss.`); }
  }
}
const nextRent = S => 7 - weekday(S);

// ---------- what you can learn ----------
function learnPref(n) {
  const left = [...n.likes, ...n.dislikes].filter(k => !n.known.includes(k) && (PREFS[k].see === 'look' || n.knowBody || n.tr >= 60)); if (!left.length) return null;
  const k = pick(left); n.known.push(k); return { k, like: n.likes.includes(k) };
}
function gossip(S, not) {
  const all = Object.values(S.npcs).filter(n => n.id !== not && n.role !== 'service'), o = [];
  for (const n of all) {
    if (n.affair && !n.knowAffair && n.g === 'f') o.push([{ n, k: 'affair' }, 14]); if (n.apt && !n.knowRoutine) o.push([{ n, k: 'routine' }, 1]);
    if (n.met && n.apt) { const f = friendsOf(S, n)[0]; if (f && !(n.knowFriends || []).includes(f.id)) o.push([{ n, k: 'friend', f }, 1]); }
    if (n.likes.some(k => !n.known.includes(k) && PREFS[k].see === 'look')) o.push([{ n, k: 'like' }, n.g === 'f' ? 2 : 0.3]);
  }
  if (Math.random() < 0.18) return pick(['“Someone’s been using the stairwell late. Not for the exercise.”', '“The supper stall knows who comes alone, and who doesn’t.”', '“Clinic under the next block has been busy. People count.”', '“Your corridor hears more than the void deck.”']);
  if (!o.length) return 'There’s nothing left to tell. You know everything about everyone.';
  const { n, k, f } = weighted(o), home = n.apt ? ` in ${n.apt}` : '';
  if (k === 'affair') { const a = S.npcs[n.affair]; n.knowAffair = a.knowAffair = true; return isOpen(n) ? `“${nm(n)}${home}? She sees ${nm(a)} on the side, and nobody minds. Very modern.”` : `“You know ${nm(n)}${home}? Watch who comes to the door when she’s alone. It’s ${nm(a)}.”`; }
  if (k === 'friend') { (n.knowFriends = n.knowFriends || []).push(f.id); (f.knowFriends = f.knowFriends || []).push(n.id); return `“${nm(n)} and ${nm(f)}? Joined at the hip. Tell one of them something and you’ve told them both.”`; }
  if (k === 'routine') { n.knowRoutine = true; return `“${nm(n)}${home}? ${routineText(n)}”`; }
  const p = pick(n.likes.filter(x => !n.known.includes(x) && PREFS[x].see === 'look')); n.known.push(p); return `“${nm(n)}${home} has a weakness for ${PREFS[p].label}. You can see it from space.”`;
}

// ---------- sessions together ----------
function afterSex(S, n) {
  const m = n.times ? 3 : 8; n.times++; n.knowBody = true; charm(S, n, m); up(n, 'tr', 5); n.aro = 5;
  if (n.rel && !isOpen(n)) { up(n, 'loy', -6); risk(S, n, S.loc === 'home' ? 6 : 10); }
}
