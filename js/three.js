// A threesome with two adult women. Each has to want you, and each has to agree to share. Stop still ends it at once.
const SHARE_AT = 58, PAIR_POSE = /^(share|watchride)\./;
const SHARE = {
  minah: { yes: 'She looks at the other woman, then laughs. “Both of us? Aiyah. Okay. Don’t you dare play favourite.”', no: 'She shakes her head, still holding your sleeve. “Eh, no. I don’t share like that.”' },
  abg: { yes: 'She giggles, flushed, and glances sideways. “Both of us? Okay. Don’t make it weird.”', no: 'She pulls her hand back. “No. I want you to myself.”' },
  tai: { yes: 'She considers the other woman, then nods once. “She can stay. Be fair, or I leave.”', no: '“No,” she says. “I don’t share.”' },
  church: { yes: 'She goes pink and lowers her eyes. “If she wants this too,” she whispers, “I’ll stay.”', no: 'She shakes her head, ashamed and firm. “Not with someone else here.”' },
  indo: { yes: 'She glances at the other woman, then nods. “Kalau dia mau. Aku juga mau.”', no: 'She shakes her head. “Tidak. Aku tidak mau berbagi.”' },
  polite: { yes: 'She smiles, careful and a little wicked. “If she stays, I stay. Be fair to both of us.”', no: 'She shakes her head. “Not tonight. I want you alone.”' },
  homely: { yes: 'She laughs, pink, and pats the bed. “Aiyah. All right. Just don’t leave either of us waiting.”', no: 'She shakes her head. “No. Not with her here.”' },
  cool: { yes: 'She looks at the other woman, then at you, and stays where she is.', no: 'She shakes her head once. Alone, or not at all.' },
};
const shareLine = (n, yes) => (SHARE[n.per] || SHARE.cool)[yes ? 'yes' : 'no'];
const PAIR_STANCE = {
  brace: { counters: 'strength', open: 'tease', tell: 'They brace together, shoulders set, ready for a shove.' },
  watch: { counters: 'tease', open: 'split', tell: 'One watches your hands. The other watches her.' },
  stare: { counters: 'nerve', open: 'catch', tell: 'They hold your eye and wait for you to blink.' },
};
const PAIR_TACTIC = {
  strength: ['Push through both of them', 'Your strength, against two sets of hands'],
  tease: ['Tease them both', 'Your skill, and how worked up they already are'],
  nerve: ['Hold your nerve', 'Your dominance, against theirs'],
  room: ['Use the bed', 'Space, and whether you can turn one of them'],
  catch: ['Catch the opening', 'Reading the one who hesitates'],
  split: ['Play them against each other', 'Their rivalry, and whether they trust each other'],
};
POS.share = { kind: 'flat', role: 'top', go: 'bring them both onto the bed', now: 'Both women are on the bed with you, close enough to touch.', no: 'oral blow', face: 1, reach: 1 };
POS.watchride = { kind: 'flat', role: 'bottom', go: 'let one ride you while the other stays close', now: 'One woman is astride you. The other is beside you, close enough to kiss.', no: 'oral blow', face: 1, reach: 1 };
POSFEEL.share = ['They shift against each other and against you, and neither of them lets go.', 'One woman holds your hip while the other pulls you in.'];
POSFEEL.watchride = ['The woman astride you sinks down, and the other kisses your shoulder.', 'They trade places with their hands, one riding, one holding you.'];
POSE_STROKE.share = ['You move between them, and both of them take it', 'They press in from either side while you thrust'];
POSE_STROKE.watchride = ['She rides you down while the other woman holds your chest', 'She circles her hips, and the woman beside you kisses your mouth'];

const nextPairStance = last => { const o = Object.keys(PAIR_STANCE).filter(k => k !== last); return pick(o); };
function womenHere(S) {
  const c = S.convo; if (!c) return [];
  const ids = new Set([c.id]);
  if (c.where === 'home') for (const n of livesHere(S)) ids.add(n.id);
  else if (c.where === 'apt') { const no = +String(S.loc).slice(4); for (const n of whoHome(S, no)) if (!positions(S)[n.id].asleep) ids.add(n.id); }
  else if (c.where === 'place' || c.where === 'lift' || c.where === 'toilet') for (const n of whoAt(S, c.where === 'place' ? S.loc : c.where)) ids.add(n.id);
  return [...ids].map(id => S.npcs[id]).filter(n => n && n.g === 'f' && n.age >= ADULT && S.player.age >= ADULT);
}
const kinShare = (S, a, b) => typeof adultPair === 'function' && adultPair(S, a, b);
function threeOther(S, n) {
  const here = womenHere(S).filter(o => o.id !== n.id);
  const kin = here.find(o => kinShare(S, n, o));
  if (kin) return kin;
  const open = here.filter(o => !isKin(n, o));
  return open.sort((a, b) => shareScore(S, b, n) - shareScore(S, a, n))[0] || null;
}
function threePrivate(S, a, b) {
  const c = S.convo; if (!c || !a || !b || !['home', 'apt'].includes(c.where)) return false;
  if (withPartner(S, a) || withPartner(S, b)) return false;
  if (c.where === 'apt' && !kinShare(S, a, b) && (familyIn(S, a) || familyIn(S, b))) return false;
  if (c.where === 'apt' && kinShare(S, a, b)) {
    const apt = +String(S.loc).slice(4), awakeKin = n => kinOf(n).some(k => k.id !== a.id && k.id !== b.id && positions(S)[k.id] && positions(S)[k.id].k === 'home' && positions(S)[k.id].apt === apt && !positions(S)[k.id].asleep);
    if (awakeKin(a) || awakeKin(b)) return false;
  }
  const awake = c.where === 'home' ? whoHome(S, S.home).filter(o => !positions(S)[o.id].asleep) : whoHome(S, +String(S.loc).slice(4)).filter(o => !positions(S)[o.id].asleep);
  return awake.every(o => o.id === a.id || o.id === b.id);
}
function shareScore(S, a, b) {
  const tie = (tieOf(S, a, b) || { v: 0 }).v;
  return a.lib * 0.18 + a.aro * 0.2 + a.att * 0.14 + a.tr * 0.16 + (a.exhib || 0) * 0.06 + (a.voy || 0) * 0.12 + tie * 0.28 - a.dom * 0.08 - (a.rel && !isOpen(a) ? a.loy * 0.22 : 0) - (PRIM.includes(a.per) ? 8 : 0) + (kinShare(S, a, b) ? 8 : 0);
}
function threeLock(S, n) {
  if (!n || n.g !== 'f' || n.age < ADULT || S.player.age < ADULT) return 'Adults only';
  const other = threeOther(S, n);
  if (!other) return 'No other woman is here';
  if (isKin(n, other) && !kinShare(S, n, other)) return 'They are family';
  if (other.age < ADULT) return 'Adults only';
  if (!n.kissed || !other.kissed) return 'You need to have kissed both of them';
  if (!wants(S, n, 'sex') || !wants(S, other, 'sex')) return 'Both of them have to want you first';
  if (!threePrivate(S, n, other)) return 'Only with the two of them, somewhere private';
  return '';
}
function threeRow(S, n) {
  const other = threeOther(S, n), lock = threeLock(S, n);
  if (!other && !(S.convo && S.convo.where === 'home')) return '';
  if (!other) return row('do', 'Ask another woman over', 'threeinvite', 'She has to want to come, and the woman already here has to agree to share', { cls: 'warm', lock: !n.kissed ? 'You haven’t kissed yet' : !wants(S, n, 'sex') ? 'She doesn’t want you yet' : '' });
  return row('do', `Ask ${n.first} and ${other.first} to share you`, 'three', 'Each has to want you, and each has to agree to share', { cls: 'warm', lock });
}
function inviteOther(S, n) {
  const c = S.convo; if (!c || c.where !== 'home') return ['Not from here.'];
  if (!n.kissed || !wants(S, n, 'sex')) return [`${nm(n)} shakes her head. “Not if you’re already thinking about someone else.”`];
  const cand = Object.values(S.npcs).filter(o => o.g === 'f' && o.age >= ADULT && o.id !== n.id && o.met && o.kissed && o.noDay < S.day && (!isKin(n, o) || kinShare(S, n, o)) && wants(S, o, 'sex') && shareScore(S, n, o) >= SHARE_AT && shareScore(S, o, n) >= SHARE_AT).sort((a, b) => shareScore(S, b, n) + shareScore(S, n, b) - shareScore(S, a, n) - shareScore(S, n, a))[0];
  if (!cand) return [`${nm(n)} considers it. “Nobody else I’d want in this room,” she says.`];
  const p = positions(S)[cand.id];
  if (!p || p.asleep) return [`${nm(cand)} isn’t free to come over.`];
  if (S.guest && S.guest !== n.id && S.guest !== cand.id) return [`${nm(S.npcs[S.guest])} is already here.`];
  if (S.guest === n.id || n.apt === S.home) S.guest2 = cand.id; else if (!S.guest) S.guest = cand.id; else S.guest2 = cand.id;
  dirty();
  return [`You ask ${nm(n)} if ${nm(cand)} can join you. ${shareLine(n, true)}`, `A little later there is a knock. ${nm(cand)} comes in, sees the two of you, and stays.`];
}
function askThree(S, n) {
  const other = threeOther(S, n), lock = threeLock(S, n);
  if (lock) return [lock + '.'];
  const aYes = shareScore(S, n, other) >= SHARE_AT, bYes = shareScore(S, other, n) >= SHARE_AT;
  const saidShare = (who, mate, yes) => (typeof kinShareLine === 'function' && kinShareLine(who, mate, yes)) || shareLine(who, yes);
  const lines = ['You ask if the three of you can share the bed.', saidShare(n, other, aYes), `${nm(other)} hears it. ${saidShare(other, n, bYes)}`];
  if (!aYes) { n.noDay = S.day; lines.push(`${nm(n)} steps back. She won’t share today.`); return lines; }
  if (!bYes) { other.noDay = S.day; lines.push(`${nm(other)} leaves the two of you. She won’t share today.`); if (S.guest2 === other.id) S.guest2 = null; else if (S.guest === other.id) S.guest = null; return lines; }
  if (!startThree(S, n, other)) return [...lines, 'The moment passes.'];
  return lines;
}
function packPair(S) {
  const x = S.sex;
  return { id: x.id, wear: x.wear, aro: x.partnerAro, orgasms: x.orgasms.partner, no: x.no, entered: x.entered || [], squirts: x.squirts || 0, cream: x.cream || 0, condom: x.condom, told: x.told, strict: x.strict, barred: x.barred, hidden: x.hidden };
}
function unpackPair(S, st) {
  const x = S.sex;
  x.id = st.id; x.wear = st.wear; x.partnerAro = st.aro; x.orgasms.partner = st.orgasms || 0; x.no = st.no || []; x.entered = st.entered || []; x.squirts = st.squirts || 0; x.cream = st.cream || 0; x.condom = st.condom ?? null; x.told = st.told; x.strict = st.strict; x.barred = st.barred; x.hidden = st.hidden;
  x.act = { lh: 'none', rh: 'none', mouth: 'kiss', cock: 'none' }; x.inside = ''; x.held = x.holder = ''; x.plea = null;
}
function startThree(S, a, b) {
  if (a.age < ADULT || b.age < ADULT || !startSex(S, a, { fromKiss: true, shared: true })) return false;
  const x = S.sex;
  x.pair = b.id;
  x.pairState = { id: b.id, wear: outfitFor(S, b), aro: Math.round(18 + b.aro * 0.28), orgasms: 0, no: noSmack(b) ? ['spank'] : [], entered: [], squirts: 0, cream: 0, condom: null };
  b.kissed = true;
  if (!b.skills) b.skills = rollSexSkills(b.lib);
  setPos(S, 'share', 'bed');
  x.fight = null;
  startPairFight(S);
  x.text = [`They both stay. ${posNow(x)} ${nm(a)} is wearing ${wearText(x.wear)}. ${nm(b)} is wearing ${wearText(x.pairState.wear)}.`, 'Neither of them is waiting politely. They both want the lead.'];
  return true;
}
function startPairFight(S) {
  const x = S.sex, stance = nextPairStance();
  x.fights = (x.fights || 0) + 1;
  x.fight = { you: 0, her: 0, last: '', stance, tell: PAIR_STANCE[stance].tell, edge: 0, pair: true };
}
function pairOdds(S, t) {
  const x = S.sex, a = S.npcs[x.id], b = S.npcs[x.pair], p = S.player, f = x.fight;
  const dom = (a.dom + b.dom) / 2 + Math.max(a.dom, b.dom) * 0.08, muscle = (a.muscle + b.muscle) / 2 + 8, aro = (x.partnerAro + x.pairState.aro) / 2;
  const tie = (tieOf(S, a, b) || { v: 0 }).v, gap = Math.abs(a.dom - b.dom);
  let mine, hers;
  if (t === 'strength') { mine = p.muscle * 0.55 + (p.dom ?? 50) * 0.2; hers = muscle * 0.75 + dom * 0.35; }
  else if (t === 'tease') { mine = (p.sex ?? 20) * 0.5 + aro * 0.42; hers = dom * 0.72; }
  else if (t === 'nerve') { mine = p.dom ?? 50; hers = dom; }
  else if (t === 'room') { mine = p.muscle * 0.38 + (p.sex ?? 20) * 0.18 + (SURF[x.surf] && SURF[x.surf].kind === 'flat' ? 10 : 3); hers = muscle * 0.48 + dom * 0.28; }
  else if (t === 'catch') { mine = (p.sex ?? 20) * 0.48 + aro * 0.28; hers = dom * 0.62; }
  else { mine = (p.dom ?? 50) * 0.32 + gap * 0.45 + (100 - tie) * 0.32; hers = 28 + tie * 0.38; }
  const stance = f && PAIR_STANCE[f.stance], read = !stance || t === 'room' ? 0 : stance.counters === t ? -0.08 : stance.open === t ? 0.08 : 0;
  return clamp(0.44 + (mine - hers) / 145 + read - (f && f.last === t ? 0.12 : 0) + (f && f.edge || 0), 0.1, 0.86);
}
function pairFightTurn(S, t) {
  const x = S.sex, f = x.fight, a = S.npcs[x.id], b = S.npcs[x.pair];
  if (t === 'yield') { x.fight = null; x.lead = 'her'; x.leadFor = 6; setPos(S, 'watchride', x.surf); return ['You stop pushing and let them have you.', posNow(x), `${nm(a)} smiles. ${nm(b)} keeps a hand on you.`]; }
  const win = Math.random() < pairOdds(S, t); f.last = t; f[win ? 'you' : 'her']++; f.edge = win ? 0.03 : -0.02;
  x.partnerAro = Math.min(100, x.partnerAro + (win ? 6 : 4)); x.pairState.aro = Math.min(100, x.pairState.aro + (win ? 5 : 4)); x.playerAro = Math.min(99, x.playerAro + 4);
  const line = t === 'split'
    ? (win ? `${nm(a)} looks at ${nm(b)}, and for a moment they are not moving as one. You take the gap.` : `${nm(a)} and ${nm(b)} close ranks. Whatever rivalry you hoped for, they keep it between themselves.`)
    : win ? pick(['You get a hand on each of them and turn the struggle. One yields first, and the other follows.', 'You stop fighting both at once and take the nearer woman. The other loses her grip.']) : pick([`${nm(a)} holds you while ${nm(b)} takes your wrist. You do not get free.`, 'They move together. Two pairs of hands are harder to beat than one.']);
  if (f.her >= 2) { x.fight = null; x.lead = 'her'; x.leadFor = 6; setPos(S, 'watchride', x.surf); return [line, 'That settles it. They have you.', posNow(x)]; }
  if (f.you >= 2) { x.fight = null; x.claim = true; x.lead = 'you'; x.leadFor = 6; return [line, 'You have them. What do you want?']; }
  f.stance = nextPairStance(f.stance); f.tell = PAIR_STANCE[f.stance].tell;
  const score = f.you === f.her ? 'You’re level.' : f.you > f.her ? 'You’re ahead. One more and they yield.' : 'They’re ahead. They’re close to having you.';
  return [line, score, f.tell];
}
function focusPair(S, id) {
  const x = S.sex; if (!x || !x.pair || !x.pairState) return false;
  if (x.id === id) return true;
  if (x.pair !== id) return false;
  const cur = packPair(S), next = x.pairState;
  x.pair = cur.id; x.pairState = cur;
  unpackPair(S, next);
  return x.id === id && x.pair === cur.id;
}
function pairAfter(S) {
  const x = S.sex; if (!x || !x.pair || x.done || x.fight || x.claim) return;
  const other = S.npcs[x.pair], focus = S.npcs[x.id]; if (!other || !x.pairState) return;
  const tie = (tieOf(S, focus, other) || { v: 0 }).v, watch = 3 + (other.voy || 0) * 0.04 + (tie < 25 ? -1 : 1);
  x.pairState.aro = Math.min(100, x.pairState.aro + watch);
  const line = tie < 25 && (other.voy || 0) < 40 && x.pairState.aro < 40
    ? pick([`${nm(other)} watches your hands on ${nm(focus)}, jaw tight, and does not look away.`, `${nm(other)} stays close, but her knee stops touching yours.`])
    : x.pairState.aro > 70
      ? pick([`${nm(other)} watches, flushed, and slides a hand down her own stomach.`, `${nm(other)} kisses ${nm(focus)}’s shoulder, then your mouth.`, `${nm(other)} presses herself against your side and does not wait to be asked.`])
      : pick([`${nm(other)} stays close, one hand on your chest, watching.`, `${nm(other)} kisses ${nm(focus)}, slow, and looks back at you.`]);
  x.text.push(line);
  if (x.pairState.aro >= 100) { x.pairState.orgasms = (x.pairState.orgasms || 0) + 1; x.pairState.aro = 58; x.text.push(`${nm(other)} comes with a sharp breath, still holding on to you.`); }
}
function pairClaim(S, arg) {
  const x = S.sex, a = S.npcs[x.id], b = S.npcs[x.pair];
  x.claim = false;
  if (arg === 'focus') { const id = x.pair; focusPair(S, id); x.text = [`You turn to ${nm(S.npcs[x.id])}. ${nm(S.npcs[x.pair])} stays close.`, posNow(x)]; return true; }
  if (arg === 'hold') { x.partnerAro = Math.min(100, x.partnerAro + 8); x.pairState.aro = Math.min(100, x.pairState.aro + 8); x.text = ['You catch a wrist from each of them and hold. They could pull free. They don’t.', `${nm(a)} squirms, flushed. ${nm(b)} waits, and the waiting is doing it to her.`]; return true; }
  if (arg === 'share') { setPos(S, 'share', x.surf); x.text = ['You keep them both where you can reach.', posNow(x)]; return true; }
  x.text = ['You keep them both exactly where they are, and neither of them argues.', posNow(x)];
  return true;
}

const soloFightOdds = fightOdds, soloFightTurn = fightTurn, soloFightMoves = fightMoves, soloSexMoves = sexMoves, soloSexTurn = sexTurn, soloEndSex = endSex, soloStartFight = startFight;
fightOdds = function(S, n, t) { return S.sex && S.sex.pair ? pairOdds(S, t) : soloFightOdds(S, n, t); };
fightTurn = function(S, n, x, t) { return x.pair ? pairFightTurn(S, t) : soloFightTurn(S, n, x, t); };
startFight = function(S, n) { if (S.sex && S.sex.pair) return startPairFight(S); return soloStartFight(S, n); };
fightMoves = function(S) {
  const x = S.sex; if (!x || !x.pair) return soloFightMoves(S);
  if (x.fight) return [...Object.keys(PAIR_TACTIC).map(t => { const o = pairOdds(S, t); return { tab: 'fight', kind: 'fight', arg: t, label: PAIR_TACTIC[t][0], hint: `${PAIR_TACTIC[t][1]}. ${o >= 0.6 ? 'Good odds' : o >= 0.42 ? 'About even' : 'Long odds'}`, lock: '' }; }), { tab: 'fight', kind: 'fight', arg: 'yield', label: 'Give in to both of them', hint: 'Let them have what they want', lock: '' }];
  const other = S.npcs[x.pair];
  return [
    { tab: 'claim', kind: 'claim', arg: 'stay', label: 'Keep them both here', hint: 'Carry on with you in charge', lock: '' },
    { tab: 'claim', kind: 'claim', arg: 'share', label: 'Bring them both onto the bed', hint: 'Close enough for either of them', lock: '' },
    { tab: 'claim', kind: 'claim', arg: 'focus', label: `Turn to ${other.first}`, hint: 'The other woman stays close', lock: '' },
    { tab: 'claim', kind: 'claim', arg: 'hold', label: 'Hold them and make them wait', hint: 'They get wetter, and they know it', lock: '' },
  ];
};
sexMoves = function(S) {
  const o = soloSexMoves(S), x = S.sex;
  if (!x || !x.pair) return o.filter(m => !(m.kind === 'pos' && POS[m.arg.split('.')[0]] && POS[m.arg.split('.')[0]].pair));
  if (x.fight || x.claim || x.done) return o;
  const other = S.npcs[x.pair];
  return [...o.filter(m => m.kind !== 'move'), { tab: 'more', kind: 'three', arg: 'focus', label: `Turn to ${other.first}`, hint: 'She is still here', lock: '' }, { tab: 'more', kind: 'three', arg: 'finishpair', label: `Finish with ${other.first}`, hint: 'You turn to her first', lock: x.playerAro < SEX_CLOSE ? 'You’re not close yet' : '' }];
};
sexTurn = function(S, kind = 'go', arg = '') {
  const x = S.sex;
  if (x && x.pair && kind === 'three') {
    if (arg === 'focus') { const id = x.pair; if (!focusPair(S, id)) return false; x.text = [`You turn to ${nm(S.npcs[x.id])}. ${nm(S.npcs[x.pair])} stays close.`]; return true; }
    if (arg === 'finishpair') { if (x.playerAro < SEX_CLOSE) return false; focusPair(S, x.pair); return soloSexTurn(S, 'cum', isIn(S.sex) ? 'inside' : 'on'); }
  }
  if (x && x.pair && kind === 'claim') return pairClaim(S, arg);
  const ok = soloSexTurn(S, kind, arg);
  if (ok && S.sex) pairAfter(S);
  return ok;
};
endSex = function(S) {
  const x = S.sex; if (!x) return;
  const pair = x.pair && S.npcs[x.pair], st = x.pairState, fight = !!x.fight, touched = x.touched, done = x.done, focus = S.npcs[x.id];
  soloEndSex(S);
  if (pair && S.convo && !done) {
    S.convo.lines = [`“Stop,” you say, and they both do, that second. Their hands come off you.`, `${nm(focus)} and ${nm(pair)} sit back, breathing hard, and wait to see if you’re all right.`];
    up(focus, 'tr', 2); up(pair, 'tr', 2);
  }
  if (pair && st && (touched || done)) {
    const h = history(pair); if (!h.sex++) pair.past = (pair.past || 0) + 1; h.her += st.orgasms || 0;
    maybeConceive(S, pair, { cream: st.cream, condom: st.condom, act: { cock: st.cream ? 'vaginal' : 'none' } });
  }
};
