// A turn remembers the one before it: the pace, the position, a climax, a request you left, and what she already told you.
const DEPTH_PACE = {
  deep: 'The stroke goes all the way in, pauses, and draws back slowly.',
  quick: 'The rhythm stays quick and short, and she has no time to catch her breath between one thrust and the next.',
  slowrough: 'You pull almost out, wait, and drive back in hard enough to move her.',
  quickrough: 'You keep it hard and fast, and the sound of it fills the space.',
};
const DEPTH_BODY = {
  minah: 'She laughs once, then the laugh breaks and she holds on.',
  abg: 'She giggles, loses it, and pulls you closer with her legs.',
  tai: 'She shifts you half an inch, exactly where she wants you, and does not look away.',
  church: 'She bites her lip, fails to stay quiet, and hides her face against you.',
  indo: 'She whispers something in Indonesian, then says your name.',
  polite: 'The polite smile goes, and she lets herself be loud.',
  homely: 'She laughs under her breath, pink, and pulls you in by the shirt.',
  cool: 'She says nothing. Her breathing changes, and her grip tightens.',
};
const DEPTH_PRIVATE = {
  minah: 'She lowers her voice. “Don’t tell the block. I still text someone in JB at two in the morning. I’m not proud.”',
  abg: 'She touches her lashes and looks away. “None of this is real. The lashes, the nails. Don’t tell anyone.”',
  tai: 'She looks at her watch, then at you. “The money is my family’s. I don’t control as much of it as people think.”',
  church: 'Her fingers find the cross. “I write things down. Lately the pages are about you. I shouldn’t say that.”',
  indo: 'She chooses the words slowly. “My permit depends on one boss. I’m looking for another. Please keep that.”',
  polite: 'She smiles without humour. “They passed me over twice. I’m looking at jobs overseas, and I haven’t told work.”',
  homely: 'She folds her hands. “I married young to please my parents. Nobody has asked what I wanted. You just did, by listening.”',
  cool: 'She takes the earphone out. “I write songs I never play for anyone. I record them when the block is asleep.”',
};
const DEPTH_AFTER = {
  minah: ['She stays sprawled on you, breathing hard, one hand still on your chest.', '“Don’t get up yet,” she says, and keeps her leg over yours.'],
  abg: ['She stays curled against you, flushed, fingers still in yours.', '“Stay,” she says, and doesn’t let go.'],
  tai: ['She lies back with one hand on your chest, getting her breath, and leaves it there.', '“Stay where you are,” she says.'],
  church: ['She stays against you, quiet, one hand over her heart, still trembling.', '“Don’t leave yet,” she whispers.'],
  indo: ['She stays against you, smiling, still catching her breath.', '“Jangan pergi dulu,” she says, and holds your hand.'],
  polite: ['She stays against you, smiling, one hand on your chest.', '“Stay a while,” she says.'],
  homely: ['She stays against you, flushed, and pats your chest.', '“Stay a bit,” she says. “I’m not ready to be sensible.”'],
  cool: ['She stays against you and says nothing. Her hand stays in yours.', 'She looks at you, and stays.'],
};
const heatBand = x => x.cameAt === x.turn - 1 || x.dazed ? 'after' : x.partnerAro >= 88 ? 'close' : x.partnerAro < 35 ? 'early' : x.partnerAro < 70 ? 'warm' : 'hot';
const cleanLine = t => String(t || '').replace(/\s+/g, ' ').replace(/\.\./g, '.').trim();
function skillLine(S, n, x) {
  const skill = isIn(x) ? S.player.skills[x.act.cock] : S.player.skills.hands;
  if (skill >= 70) return 'Your hands stay where they are doing the most, and she stops trying to guide them.';
  if (skill <= 35) return 'Your hand slips off the place she wants, and you find it again.';
  return '';
}
function bodyLine(S, n, x) {
  const wet = wetWord(x), face = POS[x.pos] && POS[x.pos].face;
  const hold = face ? 'She can see your face, and she watches it.' : 'She can’t see your face from here, so she reads you by your hands and your breath.';
  const wetLine = isIn(x) ? `She’s ${wet}, and you feel it every time you move.` : x.partnerAro >= 55 ? `She’s ${wet}, and her thighs stay open.` : '';
  const size = isIn(x) && (S.player.length >= 17 || S.player.girth >= 13.5) ? `She takes the ${cockWord(S)} and holds on while she adjusts.` : '';
  return [hold, wetLine, size].filter(Boolean).join(' ');
}
function memoryLine(S, n, x) {
  if (x.cameAt === x.turn - 1) return `${n.first} is still shaking from coming, and every touch lands harder.`;
  if (x.firstNight && isIn(x) && !x.saidFirst) { x.saidFirst = true; return `It’s the first time you’ve been inside her, and she takes a moment to get used to you.`; }
  if (x.posChanged) { x.posChanged = false; return posNow(x); }
  if (x.spot) return 'Someone could still hear you from the corridor, and she knows it.';
  return '';
}
function storyLine(S, n, x) {
  if (!n.main) return '';
  const q = partnerOf(S, n), home = q && positions(S)[q.id];
  if (n.preg && n.preg.known) return 'She keeps one hand low on her stomach between one breath and the next.';
  if (q && secretly(n) && home && home.k === 'home' && !home.asleep) return `She keeps her voice down. ${q.first} is in the building.`;
  if (n.tale && n.tale.told && !n.tale.end) return 'What she told you is still in the room with you, and it changes how tightly she holds on.';
  return '';
}
function turnDepth(S, n, x, kind) {
  if (!n || n.g !== 'f' || x.done || x.fight || x.mount) return '';
  const band = heatBand(x), bits = [];
  if (kind === 'pos' || x.turn <= 1) bits.push(bodyLine(S, n, x));
  if (isIn(x) && DEPTH_PACE[x.beat || x.pace]) bits.push(DEPTH_PACE[x.beat || x.pace]);
  if (band === 'early') bits.push('She’s still deciding how much of herself to give this.');
  if (band === 'after') bits.push(DEPTH_BODY[n.per] || DEPTH_BODY.cool);
  else if (band === 'hot' || band === 'close') bits.push(DEPTH_BODY[n.per] || DEPTH_BODY.cool);
  const skill = skillLine(S, n, x); if (skill && x.turn % 2 === 0) bits.push(skill);
  const mem = memoryLine(S, n, x); if (mem) bits.push(mem);
  const story = storyLine(S, n, x); if (story && x.turn % 3 === 1) bits.push(story);
  if (x.pair) { const other = S.npcs[x.pair]; if (other) bits.push(`${other.first} is still here, watching, and close enough to touch.`); }
  return cleanLine(bits.filter(Boolean).join(' '));
}
const startSexDepth = startSex;
startSex = function(S, n, opts) {
  const ok = startSexDepth(S, n, opts);
  if (ok && S.sex) {
    S.sex.firstNight = !n.times; S.sex.cameAt = -9; S.sex.posChanged = false; S.sex.didLog = []; S.sex.enjoy = {};
    if (n.wantNext && ACT_SAID[n.wantNext]) S.sex.text.push(cleanLine(`She still wants what she liked last time: when you ${ACT_SAID[n.wantNext]}.`));
  }
  return ok;
};
const setPosDepth = setPos;
setPos = function(S, pos, surf) { const was = S.sex && S.sex.pos; setPosDepth(S, pos, surf); if (S.sex && was && S.sex.pos !== was) S.sex.posChanged = true; };
const sexTurnDepth = sexTurn;
sexTurn = function(S, kind = 'go', arg = '') {
  const before = S.sex, plea = before && before.plea, came = before && before.orgasms ? before.orgasms.partner : 0;
  const ok = sexTurnDepth(S, kind, arg);
  if (!ok || !S.sex || S.sex.glow) return ok;
  const x = S.sex, n = S.npcs[x.id];
  if (x.orgasms.partner > came) x.cameAt = x.turn;
  if (plea && kind === 'go') {
    const followed = plea.kind === 'act' ? x.act[plea.part] === plea.act : plea.kind === 'pos' ? plea.arg && plea.arg.startsWith(x.pos + '.') : false;
    if (!followed && x.notedPlea !== plea.key) { x.notedPlea = plea.key; x.text.push(cleanLine(`${n.first} asked for ${plea.label ? plea.label.toLowerCase() : 'something else'}. You didn’t. She notices, and her mouth tightens.`)); }
  }
  if (kind === 'three' && arg === 'focus' && x.pair) x.text.push(cleanLine(`${S.npcs[x.pair].first} was waiting. She moves in as soon as you turn, and the other woman stays against you.`));
  else if (kind === 'go' || kind === 'pos' || kind === 'strip') {
    noteEncounter(x);
    const extra = turnDepth(S, n, x, kind); if (extra) x.text.push(extra);
    const recall = recallEncounter(n, x); if (recall) x.text.push(recall);
    const want = wantNow(n, x); if (want) x.text.push(want);
  }
  x.text = x.text.map(cleanLine).filter(Boolean);
  return ok;
};
const startGlowDepth = startGlow;
startGlow = function(S, n, x, where) {
  const lines = startGlowDepth(S, n, x, where); if (!lines.length) return lines;
  const came = x.orgasms.partner ? `${n.first} came, and her body is still loose from it.` : `${n.first} did not come, and she stays close anyway.`;
  const inside = where === 'inside' && !x.condom ? 'Your come is still inside her.' : '';
  const stay = pick(DEPTH_AFTER[n.per] || DEPTH_AFTER.cool);
  const later = wantLater(n, x);
  lines[lines.length - 1] = cleanLine([lines[lines.length - 1], came, inside, stay, later].filter(Boolean).join(' '));
  return lines;
};
const glowTurnDepth = glowTurn;
glowTurn = function(S, k) {
  const ok = glowTurnDepth(S, k); if (!ok || !S.sex || !S.sex.text.length) return ok;
  const n = S.npcs[S.sex.id], extra = k === 'talk' ? '' : pick(DEPTH_AFTER[n.per] || DEPTH_AFTER.cool);
  if (extra) S.sex.text.splice(Math.max(0, S.sex.text.length - 1), 0, cleanLine(extra));
  return ok;
};
const endSexDepth = endSex;
endSex = function(S) {
  const x = S.sex, n = x && S.npcs[x.id];
  if (n && (x.touched || x.done)) { n.lastSexDay = S.day; n.lastCame = x.orgasms.partner > 0; n.lastCream = !!(x.cream && !x.condom); n.lastRefused = x.cross || x.betrayed; }
  return endSexDepth(S);
};
const actDepth = act;
act = function(S, a, arg) {
  const n = S.convo && S.npcs[S.convo.id];
  actDepth(S, a, arg);
  if (a === 'topic' && n) n.lastTopic = arg;
};
const meetDepth = meet;
meet = function(S, n, where, offer) {
  meetDepth(S, n, where, offer);
  if (!S.convo || S.convo.id !== n.id || n.g !== 'f' || n.recallAt === tick(S)) return;
  const lines = [];
  if (n.lastTopic && TOPICS[n.lastTopic] && n.tr >= 20) lines.push(`She picks up what you said about ${TOPICS[n.lastTopic][0]}. “You remembered,” she says.`);
  if (n.lastSexDay === S.day - 1 && !n.lastRefused) lines.push(n.lastCame ? `She’s still warm from last night. “I came,” she says, quieter. “I keep thinking about it.”` : 'She looks at you a moment longer than usual. “I didn’t come last night,” she says. “I wanted to.”');
  if (n.wantNext && ACT_SAID[n.wantNext] && n.lastSexDay) lines.push(`She remembers when you ${ACT_SAID[n.wantNext]}. ${(WANT_NEXT[n.per] || WANT_NEXT.cool)[n.wantNext] || ''}`.trim());
  if (n.tr >= 55 && !n.toldPrivate && DEPTH_PRIVATE[n.per]) { n.toldPrivate = true; lines.push(DEPTH_PRIVATE[n.per]); }
  if (!lines.length) return;
  n.recallAt = tick(S); S.convo.lines.push(...lines.map(cleanLine));
};
const sendTextDepth = sendText;
sendText = function(S, id, tone) {
  const ok = sendTextDepth(S, id, tone); if (!ok) return ok;
  const n = S.npcs[id], reply = S.msgs.find(m => m.from === id);
  if (!reply || n.g !== 'f') return ok;
  let extra = '';
  if (n.lastSexDay === S.day - 1 && tone === 'friendly') extra = n.lastCame ? 'Last night is still on me. I came, and I slept well.' : 'I didn’t come last night. I’m still thinking about it.';
  else if (n.textNo === S.day && tone === 'friendly') extra = 'And I meant what I said before. Not like that.';
  else if (S.msgs.some(m => m.from === id && m.pic) && tone === 'flirty') extra = 'You still have that photo. Don’t make me regret it.';
  else if (n.wantNext && ACT_SAID[n.wantNext] && tone === 'flirty') extra = `I keep thinking about when you ${ACT_SAID[n.wantNext]}. I want that again.`;
  if (extra) reply.text = cleanLine(reply.text + ' ' + extra);
  return ok;
};
const ACT_SAID = { kiss: 'kissed her', neck: 'kissed her neck', tits: 'sucked her nipples', oral: 'went down on her', breasts: 'had your hands on her breasts', ass: 'held her ass', light: 'touched her lightly', spank: 'spanked her', rub: 'rubbed her clit', finger: 'had your fingers in her pussy', vaginal: 'fucked her pussy', anal: 'fucked her ass', blow: 'had her mouth on your cock', grind: 'ground against her', thighs: 'slid between her thighs' };
const ACT_WANT = { kiss: 'kiss her', neck: 'kiss her neck', tits: 'suck her nipples', oral: 'go down on her', breasts: 'keep your hands on her breasts', ass: 'hold her ass', light: 'touch her lightly', spank: 'spank her', rub: 'rub her clit', finger: 'put your fingers in her pussy', vaginal: 'fuck her pussy', anal: 'fuck her ass', blow: 'let her mouth take your cock', grind: 'grind against her', thighs: 'slide between her thighs' };
const WANT_NEXT = {
  minah: { oral: '“Next time, your mouth first. I liked that.”', vaginal: '“Next time, put your cock in me sooner. I liked that.”', finger: '“Next time, fingers first. I liked that.”', tits: '“Next time, your mouth on my nipples. I liked that.”', anal: '“Next time, my ass. I liked that, don’t laugh.”', blow: '“Next time, I want your cock in my mouth again.”', rub: '“Next time, stay on my clit. I liked that.”', spank: '“Next time, spank me again. I liked that.”', neck: '“Next time, bite my neck again.”', kiss: '“Next time, kiss me like that again.”', breasts: '“Next time, your hands on my tits. I liked that.”', ass: '“Next time, grab my ass like that again.”', thighs: '“Next time, between my thighs first.”', grind: '“Next time, grind on me like that again.”', light: '“Next time, touch me slow like that again.”' },
  abg: { oral: '“Next time, go down on me first. I liked that.”', vaginal: '“Next time, your cock in me sooner. I liked that.”', finger: '“Next time, fingers. I liked that.”', tits: '“Next time, suck my nipples. I liked that.”', anal: '“Next time, my ass. I liked it.”', blow: '“Next time, I want to suck your cock again.”', rub: '“Next time, rub my clit. I liked that.”', spank: '“Next time, spank me. I liked that.”', neck: '“Next time, my neck. I liked that.”', kiss: '“Next time, kiss me like that.”', breasts: '“Next time, hold my tits. I liked that.”', ass: '“Next time, my ass in your hands.”', thighs: '“Next time, my thighs.”', grind: '“Next time, grind on me.”', light: '“Next time, touch me slow.”' },
  tai: { oral: '“Next time, your mouth. I want that again.”', vaginal: '“Next time, inside me, and don’t rush it.”', finger: '“Next time, your fingers. I want that again.”', tits: '“Next time, your mouth on my nipples.”', anal: '“Next time, my ass. I want that again.”', blow: '“Next time, I want you in my mouth again.”', rub: '“Next time, stay on my clit.”', spank: '“Next time, spank me harder.”', neck: '“Next time, my neck.”', kiss: '“Next time, kiss me like that.”', breasts: '“Next time, your hands on my breasts.”', ass: '“Next time, hold my ass like that.”', thighs: '“Next time, between my thighs.”', grind: '“Next time, grind against me.”', light: '“Next time, touch me lightly again.”' },
  church: { oral: '“Next time,” she whispers, “your mouth. I keep thinking about it.”', vaginal: '“Next time, I want you inside me again.”', finger: '“Next time, your fingers. Please.”', tits: '“Next time, your mouth on my nipples.”', anal: '“Next time, if you want, my ass. I liked it.”', blow: '“Next time, I want to take you in my mouth again.”', rub: '“Next time, stay on my clit.”', spank: '“Next time, spank me. I liked it.”', neck: '“Next time, kiss my neck like that.”', kiss: '“Next time, kiss me like that again.”', breasts: '“Next time, your hands on my breasts.”', ass: '“Next time, hold my ass.”', thighs: '“Next time, between my thighs.”', grind: '“Next time, hold me like that.”', light: '“Next time, touch me slowly again.”' },
  indo: { oral: '“Next time, mulutmu. I liked that.”', vaginal: '“Next time, masuk lagi. I liked that.”', finger: '“Next time, jarimu. I liked that.”', tits: '“Next time, hisap. I liked that.”', anal: '“Next time, my ass. Pelan. I liked that.”', blow: '“Next time, I want your cock in my mouth again.”', rub: '“Next time, my clit. I liked that.”', spank: '“Next time, spank me. I liked that.”', neck: '“Next time, my neck.”', kiss: '“Next time, kiss me like that.”', breasts: '“Next time, your hands. I liked that.”', ass: '“Next time, hold my ass.”', thighs: '“Next time, my thighs.”', grind: '“Next time, like that again.”', light: '“Next time, touch me slow.”' },
  polite: { oral: '“Next time, your mouth. I liked that very much.”', vaginal: '“Next time, I want you inside me again.”', finger: '“Next time, your fingers. I liked that.”', tits: '“Next time, your mouth on my nipples.”', anal: '“Next time, my ass. I liked that.”', blow: '“Next time, I want you in my mouth again.”', rub: '“Next time, stay on my clit.”', spank: '“Next time, spank me. I liked that.”', neck: '“Next time, my neck.”', kiss: '“Next time, kiss me like that.”', breasts: '“Next time, your hands on my breasts.”', ass: '“Next time, hold my ass.”', thighs: '“Next time, between my thighs.”', grind: '“Next time, like that again.”', light: '“Next time, touch me slowly.”' },
  homely: { oral: '“Next time, your mouth, dear. I liked that.”', vaginal: '“Next time, inside me. I liked that.”', finger: '“Next time, your fingers. I liked that.”', tits: '“Next time, your mouth on my nipples.”', anal: '“Next time, my ass. I liked that.”', blow: '“Next time, I want you in my mouth again.”', rub: '“Next time, stay on my clit.”', spank: '“Next time, spank me. I liked that.”', neck: '“Next time, my neck.”', kiss: '“Next time, kiss me like that.”', breasts: '“Next time, your hands on my breasts.”', ass: '“Next time, hold my ass.”', thighs: '“Next time, my thighs.”', grind: '“Next time, like that again.”', light: '“Next time, touch me slow.”' },
  cool: { oral: '“Next time. Your mouth.”', vaginal: '“Next time. Inside me.”', finger: '“Next time. Your fingers.”', tits: '“Next time. Your mouth on my nipples.”', anal: '“Next time. My ass.”', blow: '“Next time. My mouth on your cock.”', rub: '“Next time. My clit.”', spank: '“Next time. Spank me.”', neck: '“Next time. My neck.”', kiss: '“Next time. Kiss me like that.”', breasts: '“Next time. Your hands.”', ass: '“Next time. My ass, in your hands.”', thighs: '“Next time. My thighs.”', grind: '“Next time. Like that.”', light: '“Next time. Slowly.”' },
};
function bestEnjoy(x) { const e = x.enjoy || {}, keys = Object.keys(e).filter(k => ACT_SAID[k]); return keys.sort((a, b) => e[b] - e[a])[0] || ''; }
function noteEncounter(x) {
  x.didLog = x.didLog || []; x.enjoy = x.enjoy || {};
  for (const a of Object.values(x.act || {})) if (ACT_SAID[a]) { if (!x.didLog.includes(a)) x.didLog.push(a); x.enjoy[a] = (x.enjoy[a] || 0) + (GAIN[a] ? GAIN[a][1] : 1); }
  if (x.pos && !x.didLog.includes('pos:' + x.pos)) x.didLog.push('pos:' + x.pos);
}
function recallEncounter(n, x) {
  const said = (x.didLog || []).filter(k => ACT_SAID[k]).map(k => ACT_SAID[k]);
  if (said.length < 2 || x.turn % 3) return '';
  const best = bestEnjoy(x), pace = FAVE[n.per] && x.beat === FAVE[n.per] ? ` She liked the ${PACES[x.beat][0].toLowerCase()}.` : '';
  return cleanLine(`So far you have ${andList(said.slice(-4))}.${best ? ` What she liked most was when you ${ACT_SAID[best]}.` : ''}${pace}`);
}
function wantNow(n, x) {
  const best = bestEnjoy(x); if (!best || x.partnerAro < 55 || x.saidWant === best) return '';
  x.saidWant = best; const bank = WANT_NEXT[n.per] || WANT_NEXT.cool;
  return ACT_WANT[best] ? cleanLine(`She wants you to ${ACT_WANT[best]} again.`) : '';
}
function wantLater(n, x) {
  const best = bestEnjoy(x); if (!best) return '';
  n.wantNext = best; n.enjoyed = (n.enjoyed || []).filter(k => k !== best).concat(best).slice(-6);
  const bank = WANT_NEXT[n.per] || WANT_NEXT.cool; return bank[best] || '';
}
const pairAfterMemory = pairAfter;
pairAfter = function(S) {
  pairAfterMemory(S);
  const x = S.sex; if (!x || !x.pair || !x.text.length) return;
  const other = S.npcs[x.pair]; if (!other) return;
  x.text.push(cleanLine(`${other.first} stays in it with you. She touches ${S.npcs[x.id].first}, then looks back to see if you noticed.`));
};
