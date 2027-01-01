// Threesome positions, and which woman each hand, your mouth, and your cock can reach.
const REACH = {
  beside: { hand: 'breasts ass light spank pussy hair hold', mouth: 'kiss neck tits oral', cock: 'grind thighs vaginal anal', why: '' },
  ride: { hand: 'breasts ass light hold hair', mouth: 'kiss neck tits', cock: 'grind thighs vaginal', why: 'She’s astride you, facing you. Your mouth can’t get between her legs, and anal doesn’t fit this way round.' },
  side: { hand: 'breasts ass light spank pussy hair hold', mouth: 'kiss neck tits oral', cock: 'grind', why: 'She’s beside you, not on you. Move her onto you before you go inside her.' },
  head: { hand: 'breasts light hair hold', mouth: 'kiss neck tits', cock: '', why: 'She’s by your head. Your cock can’t reach her from there.' },
  face: { hand: 'ass light spank pussy', mouth: 'oral', cock: '', why: 'She’s on your face. Your cock can’t reach her, and your mouth is already on her.' },
  atcock: { hand: 'breasts ass light hair hold', mouth: '', cock: 'blow grind thighs vaginal', why: 'She’s at your cock. Your mouth is on the other woman.' },
  kneel: { hand: 'breasts light hair hold', mouth: 'kiss neck', cock: 'blow grind', why: 'She’s kneeling up in front of you. Lie her down, or have her ride, to go further.' },
  under: { hand: 'breasts ass light hold hair', mouth: 'kiss neck tits', cock: 'grind thighs vaginal anal', why: 'You’re over her. You can’t put your mouth between her legs from here.' },
  besideher: { hand: 'breasts ass light spank pussy hair hold', mouth: 'kiss neck tits oral', cock: 'grind', why: 'She’s lying beside the other woman. Your cock is with the woman under you.' },
  dog: { hand: 'ass light spank pussy hold', mouth: '', cock: 'grind thighs vaginal anal', why: 'You’re behind her. You can’t kiss her or use your mouth on her from there.' },
  dogside: { hand: 'breasts light hair hold pussy', mouth: 'kiss neck tits', cock: 'grind', why: 'She’s kneeling beside the other woman, not in front of you.' },
  wall: { hand: 'breasts ass light hold hair', mouth: 'kiss neck', cock: 'grind thighs vaginal', why: 'She’s against the wall, face to face with you. Your mouth can’t go lower than her neck, and anal doesn’t fit from the front.' },
  wallside: { hand: 'breasts ass light spank hair hold', mouth: 'kiss neck', cock: 'grind', why: 'She’s beside the woman against the wall. Your cock is with the woman you’re holding.' },
  lap: { hand: 'breasts ass light hold', mouth: 'kiss neck tits', cock: 'grind thighs vaginal', why: 'She’s in your lap, facing you.' },
  lapside: { hand: 'breasts light hair hold', mouth: 'kiss neck', cock: 'grind', why: 'She’s beside the seat. Your cock is with the woman in your lap.' },
};
const PAIR = {
  share: { kind: 'flat', role: 'top', surfs: ['bed', 'floor', 'grass', 'sofa'], go: 'lie between them', now: 'You’re between {focus} and {pair}. Both of them are close enough to touch.', stations: ['beside', 'beside'] },
  watchride: { kind: 'flat', role: 'bottom', surfs: ['bed', 'floor', 'grass'], go: 'let {focus} ride while {pair} stays beside you', now: '{focus} is astride you, facing you. {pair} is lying beside you, close enough to kiss.', stations: ['ride', 'side'] },
  rideside: { kind: 'flat', role: 'bottom', surfs: ['bed', 'floor', 'grass'], go: 'let {focus} ride while {pair} lies beside you', now: '{focus} is riding you. {pair} is stretched out beside you.', stations: ['ride', 'side'] },
  ridemouth: { kind: 'flat', role: 'bottom', surfs: ['bed', 'floor', 'grass'], go: 'let {focus} ride while {pair} kneels by your head', now: '{focus} is astride you. {pair} is kneeling by your head, close enough to kiss.', stations: ['ride', 'head'] },
  facecock: { kind: 'flat', role: 'bottom', surfs: ['bed', 'floor', 'grass'], go: 'have {focus} sit on your face while {pair} takes your cock', now: '{focus} is sitting on your face. {pair} is between your legs, at your cock.', stations: ['face', 'atcock'] },
  mouthboth: { kind: 'flat', role: 'top', surfs: ['bed', 'floor', 'grass'], go: 'have them both kneel in front of you', now: '{focus} and {pair} are both on their knees in front of you.', stations: ['kneel', 'kneel'] },
  besideback: { kind: 'flat', role: 'top', surfs: ['bed', 'floor', 'grass'], go: 'lie {focus} on her back, with {pair} beside her', now: '{focus} is on her back, and you’re between her legs. {pair} is lying against her side.', stations: ['under', 'besideher'] },
  dogside: { kind: 'flat', role: 'top', surfs: ['bed', 'floor', 'grass'], go: 'take {focus} from behind while {pair} kneels beside her', now: '{focus} is on her hands and knees, and you’re behind her. {pair} is kneeling beside her, facing you.', stations: ['dog', 'dogside'] },
  wallpair: { kind: 'wall', role: 'top', surfs: ['wall', 'mirror', 'shower'], go: 'press {focus} to the wall, with {pair} beside her', now: '{focus} is against the wall, face to face with you. {pair} is pressed in beside her.', stations: ['wall', 'wallside'] },
  lapsidepair: { kind: 'seat', role: 'bottom', surfs: ['sofa', 'booth'], go: 'pull {focus} into your lap, with {pair} beside the seat', now: '{focus} is in your lap, facing you. {pair} is beside the seat, close enough to touch.', stations: ['lap', 'lapside'] },
};
for (const [k, p] of Object.entries(PAIR)) {
  POS[k] = { kind: p.kind, role: p.role, go: p.go, now: p.now, no: 'stroke', face: 1, reach: 1, pair: 1 };
  POSFEEL[k] = POSFEEL[k] || [`${p.now}`, 'They shift to keep both of them against you, and neither one lets the other drift off.'];
  POSE_STROKE[k] = POSE_STROKE[k] || ['You keep moving with the woman you’re inside, and the other stays against you', 'The woman you’re inside takes the stroke, and the other holds on'];
}
POS.dogside.face = 0;
POSFEEL.share = ['They press in from either side, and both of them stay within reach.', 'One woman kisses you while the other keeps a hand on your chest.'];
POSFEEL.watchride = ['She sinks down onto you, and the woman beside you kisses your shoulder.', 'She rides you in short strokes, and the other woman stays tucked against your side.'];
POSFEEL.rideside = ['She rides you down and stays seated, while the other woman watches from beside you.', 'Her thighs work, and the woman beside you slides a hand across your stomach.'];
POSFEEL.ridemouth = ['She rides you, and the woman by your head leans down to kiss you.', 'She circles her hips, and the other woman stays close enough for your mouth.'];
POSFEEL.facecock = ['She settles her weight on your mouth, and the other woman works your cock.', 'Her thighs tighten by your ears while the other woman stays between your legs.'];
POSFEEL.mouthboth = ['They kneel close together, shoulders touching, and wait for your hands.', 'One leans in while the other watches your cock, both of them still on their knees.'];
POSFEEL.besideback = ['She takes you on her back, and the woman beside her keeps a hand on her.', 'Her knees fall open around you, and the other woman stays pressed to her side.'];
POSFEEL.dogside = ['She pushes back onto you, and the woman beside her stays close enough to kiss.', 'Her hips rock back, and the other woman kneels where you can reach her mouth.'];
POSFEEL.wallpair = ['She stays against the wall, and the other woman leans in beside her.', 'Her palms stay on the wall, and the woman beside her keeps her mouth near yours.'];
POSFEEL.lapsidepair = ['She stays in your lap and grinds down, while the other woman stays beside the seat.', 'Her arms stay round your neck, and the woman beside you keeps a hand on your shoulder.'];

const pairName = (S, id) => S.npcs[id] ? S.npcs[id].first : 'her';
function stationOf(S, id) { const x = S.sex; return x && x.where && x.where[id] || 'beside'; }
function placeStations(S) {
  const x = S.sex, p = PAIR[x.pos]; if (!x || !x.pair || !p) return;
  const lead = x.where && x.where[x.id] === p.stations[1] && x.where[x.pair] === p.stations[0] ? x.pair : x.id;
  const other = lead === x.id ? x.pair : x.id;
  x.where = { [lead]: p.stations[0], [other]: p.stations[1] };
  x.names = { [x.id]: S.npcs[x.id].first, [x.pair]: S.npcs[x.pair].first };
  x.aim = x.aim || { lh: lead, rh: lead, mouth: lead, cock: lead };
  for (const part of ['lh', 'rh', 'mouth', 'cock']) if (pairLock(S, part, x.act[part] || 'none', x.aim[part]) !== '') { x.act[part] = 'none'; x.aim[part] = lead; }
  if (x.act.cock === 'none' || pairLock(S, 'cock', x.act.cock, x.aim.cock) !== '') x.inside = '';
}
function pairWear(S, id) { const x = S.sex; return id === x.id ? x.wear : x.pairState.wear; }
function pairNo(S, id) { const x = S.sex; return id === x.id ? x.no : x.pairState.no || []; }
function pairTalked(S, id) { const x = S.sex; return id === x.id ? x.condom : x.pairState.condom; }
function pairLock(S, part, act, who) {
  const x = S.sex; if (!x || !x.pair) return actLock(S, part, act);
  who = who || (x.aim && x.aim[part]) || x.id;
  if (who !== x.id && who !== x.pair) return 'She isn’t here';
  const a = ACTS[part] && ACTS[part][act]; if (!a) return null;
  if (act === 'none' || act === 'stroke') return act === 'stroke' && !cockOut(x) ? `Not with your ${x.you.bottom.s} done up` : '';
  if (act === 'free') return null;
  const need = a[1], reach = REACH[stationOf(S, who)], hand = part === 'lh' || part === 'rh', name = pairName(S, who);
  const can = hand ? reach.hand : part === 'mouth' ? reach.mouth : reach.cock;
  if (need && !String(can || '').split(' ').includes(need)) return reach.why || `You can’t reach ${name} that way from where she is`;
  if (hand && x.held === part) return act === 'hold' ? '' : 'She has that hand';
  const other = part === 'lh' ? 'rh' : part === 'rh' ? 'lh' : '';
  if (hand && ['pussy', 'hair', 'hold'].includes(need) && x.aim && x.aim[other] === who && (HAND[x.act[other]] || [])[1] === need) return 'Your other hand is already there';
  const w = pairWear(S, who), g = coverG(w), hersOn = i => `Not with ${name}’s ${i.s} on`;
  if (act === 'spank' && pairNo(S, who).includes('spank')) return `${name} has said no to this`;
  if (act === 'finger' && x.act.cock === 'vaginal' && x.aim && x.aim.cock === who) return `Not while you’re inside ${name}`;
  if (act === 'finger' || act === 'oral') return g.lvl ? hersOn(g.item) : '';
  if (act === 'rub' && g.lvl === 2) return hersOn(g.item);
  if (act === 'blow' && x.hidden) return `${name} would see there’s no condom`;
  if (act === 'blow') return cockOut(x) ? '' : `Not with your ${x.you.bottom.s} done up`;
  if (act === 'tits') return coverB(w).lvl ? hersOn(coverB(w).item) : '';
  if (act === 'thighs') return !cockOut(x) ? `Not with your ${x.you.bottom.s} done up` : g.lvl === 2 ? hersOn(g.item) : '';
  if (act === 'vaginal' || act === 'anal') {
    const talked = pairTalked(S, who), no = pairNo(S, who), st = who === x.id ? x : x.pairState;
    if (no.includes(act)) return `${name} has said no to this`;
    if (st.strict && talked === null) return `${name} wants a new condom first`;
    if (!cockOut(x)) return `Not with your ${x.you.bottom.s} done up`;
    if (g.lvl) return hersOn(g.item);
    if (talked === null || talked === undefined) return `Talk about a condom with ${name} first`;
    if (st.barred && talked !== true && act === 'vaginal') return `${name} wants a condom first`;
  }
  return '';
}
function pairPosText(S) {
  const x = S.sex, p = PAIR[x.pos]; if (!p) return posNow(x);
  const lead = Object.keys(x.where || {}).find(id => x.where[id] === p.stations[0]) || x.id;
  const other = lead === x.id ? x.pair : x.id;
  return p.now.replaceAll('{focus}', pairName(S, lead)).replaceAll('{pair}', pairName(S, other)).replace('{at}', (surfWords(x.place, x.surf) || {}).at || '');
}
function withPairTarget(S, id, fn) {
  const x = S.sex; if (id === x.id) return fn(S.npcs[id]);
  const wear = x.wear, aro = x.partnerAro, no = x.no, condom = x.condom;
  x.wear = x.pairState.wear; x.partnerAro = x.pairState.aro; x.no = x.pairState.no || []; x.condom = x.pairState.condom ?? x.condom;
  const out = fn(S.npcs[id]);
  x.pairState.wear = x.wear; x.pairState.aro = x.partnerAro; x.pairState.no = x.no; x.pairState.condom = x.condom;
  x.wear = wear; x.partnerAro = aro; x.no = no; x.condom = condom;
  return out;
}
function pairGo(S) {
  const x = S.sex, lines = []; 
  if (isIn(x)) {
    const id = x.aim && x.aim.cock || x.id, aro = x.partnerAro;
    if (id !== x.id) x.partnerAro = x.pairState.aro;
    const stopped = condomFails(S, S.npcs[id], x) || noticesIt(S, S.npcs[id], x);
    if (id !== x.id) { x.pairState.aro = x.partnerAro; x.partnerAro = aro; }
    if (stopped) {
      if (id !== x.id) x.text = [...(x.text || []), `${nm(S.npcs[x.id])} sees it happen and goes still.`];
      return true;
    }
  }
  x.turn++; x.touched = true;
  const bump = (id, act) => {
    const g = { p: 0, n: 0 };
    withPairTarget(S, id, n => gain(S, n, x, act, g));
    x.playerAro = Math.min(99, x.playerAro + g.p * 0.45);
    if (id === x.id) x.partnerAro = Math.min(100, x.partnerAro + g.n * 0.45);
    else x.pairState.aro = Math.min(100, x.pairState.aro + g.n * 0.45);
  };
  for (const h of ['lh', 'rh']) {
    const act = x.act[h]; if (!act || act === 'none' || act === 'free') continue;
    const id = act === 'stroke' ? x.id : (x.aim[h] || x.id);
    const line = withPairTarget(S, id, n => { const [one, , obj] = touchText(S, n, x, act, `${nm(n)}’s`); return `Your ${SIDE[h]} hand ${one} ${obj}.`; });
    lines.push(line); bump(id, act);
  }
  if (x.act.mouth !== 'none') {
    const id = x.aim.mouth || x.id;
    lines.push(withPairTarget(S, id, n => mouthText(S, n, x, x.act.mouth, nm(n)) + '.'));
    bump(id, x.act.mouth);
  }
  if (x.act.cock !== 'none') {
    const id = x.aim.cock || x.id;
    lines.push(withPairTarget(S, id, n => cockText(S, n, x, x.act.cock, nm(n)) + '.'));
    bump(id, x.act.cock);
    x.inside = ['vaginal', 'anal'].includes(x.act.cock) ? x.act.cock : '';
  } else x.inside = '';
  if (x.partnerAro >= 100) { x.orgasms.partner++; x.partnerAro = 60; lines.push(`${nm(S.npcs[x.id])} comes, thighs shaking, and ${nm(S.npcs[x.pair])} holds her through it.`); }
  if (x.pairState.aro >= 100) { x.pairState.orgasms = (x.pairState.orgasms || 0) + 1; x.pairState.aro = 60; lines.push(`${nm(S.npcs[x.pair])} comes with a sharp breath, hips jerking, still holding on to you.`); }
  if (!lines.length) lines.push('You hold still for a moment, with both of them against you.');
  lines.push(pairPosText(S));
  if (x.playerAro >= 100) { x.playerAro = 100; x.edge = true; lines.push(pick(EDGE)); }
  x.text = lines;
  return true;
}
function stripOther(S, what) {
  const x = S.sex, id = x.pair, n = S.npcs[id];
  return withPairTarget(S, id, () => strip(S, n, x, what, false));
}

const beforePairSetPos = setPos, beforePairMoves = sexMoves, beforePairParts = sexParts, beforePairPick = sexPick, beforePairLock = actLock, beforePairTurn = sexTurn, beforePairNow = posNow;
setPos = function(S, pos, surf) { beforePairSetPos(S, pos, surf); if (S.sex && S.sex.pair && PAIR[S.sex.pos]) placeStations(S); };
posNow = function(x) { return x && x.pair && PAIR[x.pos] && x.where ? pairPosTextFrom(x) : beforePairNow(x); };
function pairPosTextFrom(x) {
  const p = PAIR[x.pos], lead = Object.keys(x.where).find(id => x.where[id] === p.stations[0]) || x.id, other = Object.keys(x.where).find(id => id !== lead) || x.pair;
  const name = id => (x.names && x.names[id]) || 'she';
  return p.now.replaceAll('{focus}', name(lead)).replaceAll('{pair}', name(other));
}
actLock = function(S, part, act) { return S.sex && S.sex.pair ? pairLock(S, part, act, S.sex.aim && S.sex.aim[part]) : beforePairLock(S, part, act); };
sexParts = function(S) {
  if (!S.sex || !S.sex.pair) return beforePairParts(S);
  const x = S.sex;
  return Object.keys(PARTS).map(part => ({ part, now: x.act[part], who: (x.aim && x.aim[part]) || x.id, list: [x.id, x.pair].flatMap(who => Object.keys(ACTS[part]).map(act => ({ act, who, label: pairActLabel(part, act, pairName(S, who)), lock: pairLock(S, part, act, who) })).filter(a => a.lock !== null)) }));
}
function pairActLabel(part, act, name) {
  return ({
    none: 'Rest', stroke: 'Stroke yourself', free: 'Slip it free',
    breasts: `Grope ${name}’s breasts`, ass: `Grope ${name}’s ass`, light: `Touch ${name} lightly`, spank: `Spank ${name}`, rub: `Rub between ${name}’s legs`, finger: `Finger ${name}`, hair: `Hold ${name}’s hair`, hold: `Hold ${name}’s hand`,
    kiss: `Kiss ${name}`, neck: `Kiss ${name}’s neck`, tits: `Suck ${name}’s nipples`, oral: `Go down on ${name}`,
    grind: `Grind against ${name}`, thighs: `Rub between ${name}’s thighs`, vaginal: `Vaginal sex with ${name}`, anal: `Anal sex with ${name}`, blow: `In ${name}’s mouth`,
  })[act] || ACTS[part][act][0];
};
sexPick = function(S, part, act, who) {
  const x = S.sex; if (!x || !x.pair) return beforePairPick(S, part, act);
  if (x.done || x.mount || !PARTS[part]) return false;
  who = who || (x.aim && x.aim[part]) || x.id;
  if (pairLock(S, part, act, who) !== '') return false;
  x.aim = x.aim || {}; x.aim[part] = act === 'stroke' || act === 'none' ? x.aim[part] || x.id : who;
  x.act[part] = act;
  if (act === 'stroke') x.act.cock = 'none';
  if (part === 'cock' && ['vaginal', 'anal'].includes(act) && x.aim.cock !== who) x.inside = '';
  if (part === 'cock' && act !== 'none') for (const h of ['lh', 'rh']) if (x.act[h] === 'stroke') x.act[h] = 'none';
  if (act === 'vaginal') for (const h of ['lh', 'rh']) if (x.act[h] === 'finger' && x.aim[h] === who) x.act[h] = 'rub';
  return true;
};
sexMoves = function(S) {
  const o = beforePairMoves(S), x = S.sex; if (!x || !x.pair || x.fight || x.claim || x.done) return o;
  const kept = o.filter(m => m.kind !== 'pos' && !(m.kind === 'strip') && !(m.kind === 'cum'));
  const hand = freeHand(x), busy = hand ? '' : 'She has your hands';
  for (const id of [x.id, x.pair]) {
    const wear = pairWear(S, id), name = pairName(S, id);
    const add = (what, label) => kept.push({ tab: 'her', kind: 'strip', arg: id === x.id ? what : `${what}:${id}`, label: label.replace('her', name + '’s').replace('Her', name), hint: '', lock: busy });
    if (on(wear.top)) add('top', `Take off her ${wear.top.s}`);
    if (on(wear.bra)) add('bra', on(wear.top) ? `Unhook her ${wear.bra.s} underneath` : `Take off her ${wear.bra.s}`);
    if (on(wear.bottom)) add('bottom', `Take off her ${wear.bottom.s}`);
    if (on(wear.under) && coverG(wear).lvl < 2) { add('under', `Take off her ${wear.under.s}`); if (!wear.under.aside) add('aside', `Pull her ${wear.under.s} aside`); }
  }
  for (const s of SURFACES[x.place] || []) for (const [k, p] of Object.entries(PAIR)) if (p.surfs.includes(s) && !(k === x.pos && s === x.surf)) kept.push({ tab: 'pos', kind: 'pos', arg: `${k}.${s}`, label: `As a ${p.role}, ${p.go.replaceAll('{focus}', pairName(S, x.id)).replaceAll('{pair}', pairName(S, x.pair))}`, hint: pairPosHint(k), lock: '' });
  const early = x.playerAro < SEX_CLOSE ? 'You’re not close yet' : '';
  const cockWho = x.aim && x.aim.cock || x.id;
  if (pairTalked(S, cockWho) == null) kept.push({ tab: 'more', kind: 'condom', arg: cockWho === x.id ? 'ask' : `ask:${cockWho}`, label: `Ask ${pairName(S, cockWho)} about a condom`, hint: 'She decides', lock: '' });
  if (['vaginal', 'anal'].includes(x.act.cock)) kept.push({ tab: 'more', kind: 'cum', arg: 'inside', label: `Finish inside ${pairName(S, cockWho)}`, hint: x.act.cock === 'anal' ? 'Inside her ass' : 'Inside her pussy', lock: early });
  if (x.act.cock === 'blow') kept.push({ tab: 'more', kind: 'cum', arg: 'mouth', label: `Finish in ${pairName(S, cockWho)}’s mouth`, hint: '', lock: early });
  kept.push({ tab: 'more', kind: 'cum', arg: 'on', label: 'Finish on them', hint: '', lock: early });
  kept.push({ tab: 'more', kind: 'three', arg: 'swap', label: 'Swap who is where', hint: 'They trade places', lock: '' });
  return kept;
};
function pairPosHint(k) { return { share: 'Both stay within reach', watchride: 'One rides, the other stays beside you', rideside: 'One rides, the other lies beside you', ridemouth: 'One rides, the other stays by your mouth', facecock: 'One on your face, the other at your cock', mouthboth: 'Both kneeling. Your cock can go to either mouth', besideback: 'One on her back, the other beside her', dogside: 'One from behind, the other beside her', wallpair: 'One against the wall, the other beside her', lapsidepair: 'One in your lap, the other beside the seat' }[k] || ''; }
sexTurn = function(S, kind = 'go', arg = '') {
  const x = S.sex;
  if (x && x.pair && !x.fight && !x.claim && !x.done) {
    if (kind === 'go') {
      const split = ['lh', 'rh', 'mouth', 'cock'].some(p => x.act[p] && x.act[p] !== 'none' && x.aim && x.aim[p] && x.aim[p] !== x.id);
      if (split || PAIR[x.pos]) return pairGo(S);
    }
    if (kind === 'pos') {
      const [k, s] = arg.split('.'); if (!PAIR[k]) return false;
      setPos(S, k, s); x.text = [`You move them. ${pairPosText(S)}`]; return true;
    }
    if (kind === 'strip' && arg.includes(':')) {
      const [what, id] = arg.split(':'); if (id !== x.pair) return false;
      x.text = [stripOther(S, what)]; return true;
    }
    if (kind === 'condom' && String(arg).startsWith('ask:')) {
      const id = arg.slice(4); if (id !== x.pair) return false;
      x.pairState.condom = true; x.condom = true; const mate = S.npcs[id]; x.text = [`You ask ${nm(mate)} about a condom. ${(typeof CONDOM_ON !== 'undefined' && CONDOM_ON[mate.per]) || 'She nods, and waits while you put it on.'}`]; return true;
    }
    if (kind === 'cum' && x.aim && x.aim.cock === x.pair) {
      const id = x.pair, wear = x.wear, aro = x.partnerAro, org = x.orgasms.partner, no = x.no, entered = x.entered, squirts = x.squirts, cream = x.cream, condom = x.condom, told = x.told, strict = x.strict, barred = x.barred, hidden = x.hidden, st = x.pairState;
      x.pair = x.id; x.pairState = { id: x.id, wear, aro, orgasms: org, no, entered, squirts, cream, condom, told, strict, barred, hidden };
      x.id = id; x.wear = st.wear; x.partnerAro = st.aro; x.orgasms.partner = st.orgasms || 0; x.no = st.no || []; x.entered = st.entered || []; x.squirts = st.squirts || 0; x.cream = st.cream || 0; x.condom = st.condom ?? x.condom; x.told = st.told; x.strict = st.strict; x.barred = st.barred; x.hidden = st.hidden;
      return beforePairTurn(S, 'cum', arg);
    }
    if (kind === 'three' && arg === 'swap') {
      const a = x.where[x.id], b = x.where[x.pair]; x.where[x.id] = b; x.where[x.pair] = a;
      placeStations(S); x.text = [`They trade places. ${pairPosText(S)}`]; return true;
    }
  }
  const pairBefore = S.sex && S.sex.pair, creamBefore = S.sex && S.sex.cream;
  const ok = beforePairTurn(S, kind, arg);
  if (ok && S.sex && S.sex.pair && kind === 'cum' && S.sex.done) {
    const her = S.npcs[S.sex.id], other = S.npcs[S.sex.pair];
    if (S.sex.cream && S.sex.cream !== creamBefore) S.sex.text.push(`${nm(other)} watches your come leak out of ${nm(her)}, flushed, and stays close enough to touch.`);
    else if (S.sex.hidden || S.sex.betrayed) S.sex.text.push(`${nm(other)} saw the condom come off. She looks from ${nm(her)} to you, and waits to see what ${nm(her)} does.`);
  }
  if (ok && S.sex && S.sex.pair && PAIR[S.sex.pos] && kind !== 'go') S.sex.text = [...(S.sex.text || []), pairPosText(S)];
  return ok;
};
