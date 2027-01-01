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
const DEPTH_EARLY = {
  minah: 'She watches your hands, still deciding how far she wants this to go.',
  abg: 'She bites her lip and waits to see what you do next.',
  tai: 'She lets you touch her, and she is still measuring the pace.',
  church: 'She holds still, shy and curious, and does not pull away.',
  indo: 'She smiles, careful, and lets the next touch happen.',
  polite: 'She keeps her composure, and she is still deciding how much to show.',
  homely: 'She laughs softly, a little nervous, and stays close.',
  cool: 'She says nothing. She lets the touch land, and waits.',
};
const PLEA_ASKED = { breasts: 'grope her breasts', ass: 'hold her ass', light: 'touch her lightly', spank: 'spank her', rub: 'rub between her legs', finger: 'finger her', kiss: 'kiss her', neck: 'kiss her neck', tits: 'suck her nipples', oral: 'go down on her', vaginal: 'put your cock in her', anal: 'fuck her ass', blow: 'let her take your cock in her mouth', grind: 'grind against her', thighs: 'slide between her thighs' };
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
  if (x.posChanged) { x.posChanged = false; const now = posNow(x); if (!(x.text || []).some(t => String(t).includes(now))) return now; }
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
  const beat = x.beat || x.pace;
  if (isIn(x) && DEPTH_PACE[beat] && x.saidPace !== beat) { x.saidPace = beat; bits.push(DEPTH_PACE[beat]); }
  if (band === 'early' && !x.saidEarly) { x.saidEarly = true; bits.push(DEPTH_EARLY[n.per] || DEPTH_EARLY.cool); }
  if (band === 'after' && x.saidAfter !== x.cameAt) { x.saidAfter = x.cameAt; bits.push(DEPTH_BODY[n.per] || DEPTH_BODY.cool); }
  else if ((band === 'hot' || band === 'close') && x.saidHot !== band) { x.saidHot = band; bits.push(DEPTH_BODY[n.per] || DEPTH_BODY.cool); }
  const skill = skillLine(S, n, x); if (skill && !x.saidSkill) { x.saidSkill = true; bits.push(skill); }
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
    if (n.wantNext) {
      const want = wantAgain(n, n.wantNext);
      if (want) S.sex.text.push(cleanLine(want));
    }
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
    if (!followed && x.notedPlea !== plea.key) { x.notedPlea = plea.key; x.text.push(cleanLine(pleaMiss(n, plea))); }
  }
  if (kind === 'three' && arg === 'focus' && x.pair) x.text.push(cleanLine(`${S.npcs[x.pair].first} was waiting. She moves in as soon as you turn, and ${S.npcs[x.id].first} stays against you.`));
  else if (kind === 'go' || kind === 'pos' || kind === 'strip') {
    noteEncounter(x);
    const extra = turnDepth(S, n, x, kind); if (extra) x.text.push(extra);
    const recall = recallEncounter(n, x); if (recall) x.text.push(recall);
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
  if (n.wantNext && n.lastSexDay) { const want = wantAgain(n, n.wantNext); if (want) lines.push(want); }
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
const WANT_NEXT = {
  minah: { oral: '“Next time, your mouth first. I liked that.”', vaginal: '“Next time, put your cock in me sooner. I liked that.”', finger: '“Next time, fingers first. I liked that.”', tits: '“Next time, your mouth on my nipples. I liked that.”', anal: '“Next time, my ass. I liked that, don’t laugh.”', blow: '“Next time, I want your cock in my mouth again.”', rub: '“Next time, stay on my clit. I liked that.”', spank: '“Next time, spank me again. I liked that.”', neck: '“Next time, bite my neck again.”', kiss: '“Next time, kiss me like that again.”', breasts: '“Next time, your hands on my tits. I liked that.”', ass: '“Next time, grab my ass like that again.”', thighs: '“Next time, between my thighs first.”', grind: '“Next time, grind on me like that again.”', light: '“Next time, touch me slow like that again.”' },
  abg: { oral: '“Next time, go down on me first. I liked that.”', vaginal: '“Next time, your cock in me sooner. I liked that.”', finger: '“Next time, fingers. I liked that.”', tits: '“Next time, suck my nipples. I liked that.”', anal: '“Next time, my ass. I liked it.”', blow: '“Next time, I want to suck your cock again.”', rub: '“Next time, rub my clit. I liked that.”', spank: '“Next time, spank me. I liked that.”', neck: '“Next time, my neck. I liked that.”', kiss: '“Next time, kiss me like that.”', breasts: '“Next time, hold my tits. I liked that.”', ass: '“Next time, my ass in your hands.”', thighs: '“Next time, my thighs.”', grind: '“Next time, grind on me.”', light: '“Next time, touch me slow.”' },
  tai: { oral: '“Next time, your mouth. I want that again.”', vaginal: '“Next time, inside me, and don’t rush it.”', finger: '“Next time, your fingers. I want that again.”', tits: '“Next time, your mouth on my nipples.”', anal: '“Next time, my ass. I want that again.”', blow: '“Next time, I want you in my mouth again.”', rub: '“Next time, stay on my clit.”', spank: '“Next time, spank me harder.”', neck: '“Next time, my neck.”', kiss: '“Next time, kiss me like that. I want it.”', breasts: '“Next time, your hands on my breasts.”', ass: '“Next time, hold my ass like that.”', thighs: '“Next time, between my thighs.”', grind: '“Next time, grind against me.”', light: '“Next time, touch me lightly again.”' },
  church: { oral: '“Next time,” she whispers, “your mouth. I keep thinking about it.”', vaginal: '“Next time, I want you inside me again.”', finger: '“Next time, your fingers. Please.”', tits: '“Next time, your mouth on my nipples. Please.”', anal: '“Next time, if you want, my ass. I liked it.”', blow: '“Next time, I want to take you in my mouth again.”', rub: '“Next time, stay on my clit. Please.”', spank: '“Next time, spank me. I liked it.”', neck: '“Next time, kiss my neck like that.”', kiss: '“Next time, kiss me like that again. Please.”', breasts: '“Next time, your hands on my breasts. Please.”', ass: '“Next time, hold my ass.”', thighs: '“Next time, between my thighs. Please.”', grind: '“Next time, hold me like that.”', light: '“Next time, touch me slowly again.”' },
  indo: { oral: '“Next time, mulutmu. I liked that.”', vaginal: '“Next time, masuk lagi. I liked that.”', finger: '“Next time, jarimu. I liked that.”', tits: '“Next time, hisap. I liked that.”', anal: '“Next time, my ass. Pelan. I liked that.”', blow: '“Next time, I want your cock in my mouth again. Ya.”', rub: '“Next time, my clit. I liked that.”', spank: '“Next time, spank me. I liked that. Ya.”', neck: '“Next time, my neck. Ya.”', kiss: '“Next time, kiss me like that. Ya.”', breasts: '“Next time, your hands. I liked that.”', ass: '“Next time, hold my ass. Ya.”', thighs: '“Next time, my thighs. Ya.”', grind: '“Next time, like that again.”', light: '“Next time, touch me slow. Ya.”' },
  polite: { oral: '“Next time, your mouth. I liked that very much.”', vaginal: '“Next time, I want you inside me again, please.”', finger: '“Next time, your fingers. I liked that.”', tits: '“Next time, your mouth on my nipples, please.”', anal: '“Next time, my ass. I liked that.”', blow: '“Next time, I want you in my mouth again, please.”', rub: '“Next time, stay on my clit, please.”', spank: '“Next time, spank me. I liked that, please.”', neck: '“Next time, my neck, please.”', kiss: '“Next time, kiss me like that, please.”', breasts: '“Next time, your hands on my breasts, please.”', ass: '“Next time, hold my ass, please.”', thighs: '“Next time, between my thighs, please.”', grind: '“Next time, like that again, please.”', light: '“Next time, touch me slowly.”' },
  homely: { oral: '“Next time, your mouth, dear. I liked that.”', vaginal: '“Next time, inside me. I liked that.”', finger: '“Next time, your fingers. I liked that, dear.”', tits: '“Next time, your mouth on my nipples, dear.”', anal: '“Next time, my ass. I liked that, dear.”', blow: '“Next time, I want you in my mouth again, dear.”', rub: '“Next time, stay on my clit, dear.”', spank: '“Next time, spank me. I liked that, dear.”', neck: '“Next time, my neck, dear.”', kiss: '“Next time, kiss me like that, dear.”', breasts: '“Next time, your hands on my breasts, dear.”', ass: '“Next time, hold my ass, dear.”', thighs: '“Next time, my thighs, dear.”', grind: '“Next time, like that again, dear.”', light: '“Next time, touch me slow, dear.”' },
  cool: { oral: '“Next time. Your mouth.”', vaginal: '“Next time. Inside me.”', finger: '“Next time. Your fingers.”', tits: '“Next time. Your mouth on my nipples.”', anal: '“Next time. My ass.”', blow: '“Next time. My mouth on your cock.”', rub: '“Next time. My clit.”', spank: '“Next time. Spank me.”', neck: '“Next time. My neck.”', kiss: '“Next time. Kiss me like that.”', breasts: '“Next time. Your hands.”', ass: '“Next time. My ass, in your hands.”', thighs: '“Next time. My thighs.”', grind: '“Next time. Like that.”', light: '“Next time. Slowly.”' },
};
function bestEnjoy(x) { const e = x.enjoy || {}, keys = Object.keys(e).filter(k => ACT_SAID[k]); return keys.sort((a, b) => e[b] - e[a])[0] || ''; }
function noteEncounter(x) {
  x.didLog = x.didLog || []; x.enjoy = x.enjoy || {};
  for (const a of Object.values(x.act || {})) if (ACT_SAID[a]) { if (!x.didLog.includes(a)) x.didLog.push(a); x.enjoy[a] = (x.enjoy[a] || 0) + (GAIN[a] ? GAIN[a][1] : 1); }
  if (x.pos && !x.didLog.includes('pos:' + x.pos)) x.didLog.push('pos:' + x.pos);
}
const PARTNER_RECALL = {
  minah: { kiss: 'She catches your mouth. “You kissed me like that earlier. Do it again.”', neck: 'She tips her head. “My neck. You found that earlier, and I want it again.”', tits: 'She pushes her chest into you. “Your mouth on my nipples. Don’t you dare stop.”', oral: 'She opens her thighs. “Your mouth. I keep thinking about it. Go down on me again.”', breasts: 'She covers your hand with hers. “Your hands on my tits. Leave them there.”', ass: 'She pushes back. “Grab my ass like you did just now.”', rub: 'She holds your wrist. “Stay on my clit. That was the bit I liked.”', finger: 'She shifts onto your hand. “Your fingers. Put them back in me.”', vaginal: 'She locks her legs. “Your cock. I liked it in me. Don’t pull out.”', anal: 'She looks back at you. “My ass. Slow, like before.”', blow: 'She reaches down. “I liked your cock in my mouth. Come here.”', spank: 'She arches. “Spank me again. I liked that, don’t pretend you didn’t.”', light: 'She shivers. “Touch me slow again. Like you did earlier.”', grind: 'She rolls her hips. “Grind on me like that again.”', thighs: 'She closes her thighs. “Between my thighs again. I liked that.”' },
  abg: { kiss: 'She leans in. “Kiss me like that again. Please.”', neck: 'She turns her throat to you. “My neck. You did that, and I liked it.”', tits: 'She holds your head. “Suck my nipples again. I liked that.”', oral: 'She tugs you down. “Go down on me again. I liked your mouth.”', breasts: 'She presses your hand to her chest. “Hold my tits like that again.”', ass: 'She backs into you. “My ass. Your hands. Like just now.”', rub: 'She guides your fingers. “My clit. Stay there. That was good.”', finger: 'She opens for your hand. “Fingers again. I liked that.”', vaginal: 'She pulls you closer. “Your cock in me. Don’t stop. I liked that.”', anal: 'She bites her lip. “My ass. I liked it. Slow.”', blow: 'She licks her lips. “I want your cock in my mouth again.”', spank: 'She presents herself. “Spank me again. I liked it.”', light: 'She sighs. “Touch me slow again. Like before.”', grind: 'She rocks against you. “Grind on me again. Like that.”', thighs: 'She presses her thighs together. “My thighs. Again. I liked that.”' },
  tai: { kiss: 'She holds your jaw. “Kiss me like that again. I meant it.”', neck: 'She turns her head. “My neck. You found it earlier. Again.”', tits: 'She arches. “Your mouth on my nipples. Again. Don’t rush.”', oral: 'She parts her knees. “Your mouth. I want that again.”', breasts: 'She sets your hand on her breast. “Your hands. Keep them there, like before.”', ass: 'She pushes back into your palm. “Hold my ass like that again.”', rub: 'She stills your hand. “Stay on my clit. That was exact.”', finger: 'She takes your wrist. “Your fingers. Again. Same place.”', vaginal: 'She holds you in. “Inside me. Don’t rush it. I liked that pace.”', anal: 'She looks at you. “My ass. Again. I can take it.”', blow: 'She kneels closer. “I want you in my mouth again.”', spank: 'She steadies herself. “Spank me again. Harder than last time.”', light: 'She catches your fingers. “Touch me lightly again.”', grind: 'She matches you. “Grind against me again. Like that.”', thighs: 'She closes around you. “Between my thighs again.”' },
  church: { kiss: 'She whispers against your mouth. “Kiss me like that again. I shouldn’t ask.”', neck: 'She bares her throat. “My neck,” she whispers. “You kissed it, and I want that again.”', tits: 'She guides you down. “Your mouth on my nipples. Please. Like before.”', oral: 'She covers her face, then lowers her hand. “Your mouth,” she whispers. “I keep thinking about it.”', breasts: 'She keeps your hand where it is. “Your hands on my breasts. Please leave them there.”', ass: 'She presses back, embarrassed and sure. “Hold my ass like that again.”', rub: 'She holds your wrist and doesn’t move it. “Stay on my clit. Please.”', finger: 'She opens for you. “Your fingers. Again. Please.”', vaginal: 'She pulls you in. “Inside me again. Please. I liked that.”', anal: 'She whispers, “My ass. If you want. I liked it.”', blow: 'She looks up. “I want to take you in my mouth again.”', spank: 'She hides her face. “Spank me again. I liked it.”', light: 'She breathes out. “Touch me slowly again. Like you did.”', grind: 'She holds you close. “Hold me like that again.”', thighs: 'She presses her thighs to you. “Between my thighs again.”' },
  indo: { kiss: 'She smiles against your mouth. “Kiss me like that again. Sama.”', neck: 'She tips her head. “My neck. Lagi. I liked that.”', tits: 'She holds you there. “Hisap lagi. I liked your mouth.”', oral: 'She opens for you. “Mulutmu. Again. I liked that.”', breasts: 'She covers your hand. “Your hands. Leave them there, seperti tadi.”', ass: 'She pushes back. “Hold my ass again. I liked that.”', rub: 'She keeps your fingers still. “My clit. Stay. Seperti tadi.”', finger: 'She shifts onto your hand. “Jarimu. Again. I liked that.”', vaginal: 'She pulls you in. “Masuk lagi. I liked that.”', anal: 'She breathes out. “My ass. Pelan. Again.”', blow: 'She reaches for you. “Your cock in my mouth again. I liked that.”', spank: 'She looks back. “Spank me again. I liked that.”', light: 'She sighs. “Touch me slow again. Pelan.”', grind: 'She moves with you. “Like that again. Sama.”', thighs: 'She closes her thighs. “My thighs. Again.”' },
  polite: { kiss: 'She kisses you back. “Kiss me like that again. I’d like that.”', neck: 'She turns her head. “My neck. You did that earlier, and I’d like it again.”', tits: 'She draws you closer. “Your mouth on my nipples. Again, please.”', oral: 'She parts for you. “Your mouth. I liked that very much. Again.”', breasts: 'She leaves your hand where it is. “Your hands on my breasts. Keep them there.”', ass: 'She leans into your palm. “Hold my ass like that again.”', rub: 'She covers your hand. “Stay on my clit. That was the part I liked.”', finger: 'She opens for you. “Your fingers. Again, please.”', vaginal: 'She holds you close. “Inside me again. I liked that.”', anal: 'She meets your eye. “My ass. Again. I liked that.”', blow: 'She lowers her gaze, then looks up. “I want you in my mouth again.”', spank: 'She steadies herself. “Spank me again. I liked that.”', light: 'She relaxes under your hand. “Touch me slowly again.”', grind: 'She moves with you. “Like that again. I liked it.”', thighs: 'She presses close. “Between my thighs again.”' },
  homely: { kiss: 'She smiles into the kiss. “Kiss me like that again, dear.”', neck: 'She tips her head. “My neck. You did that, and I liked it.”', tits: 'She holds you to her. “Your mouth on my nipples. Again, dear.”', oral: 'She opens her knees. “Your mouth, dear. I liked that. Again.”', breasts: 'She keeps your hand on her. “Your hands on my breasts. Leave them there.”', ass: 'She pushes back, flushed. “Hold my ass like that again.”', rub: 'She covers your fingers. “Stay on my clit. That was lovely.”', finger: 'She shifts closer. “Your fingers. Again. I liked that.”', vaginal: 'She holds you in. “Inside me. Again. I liked that.”', anal: 'She hides a smile. “My ass. I liked that. Again.”', blow: 'She reaches for you. “I want you in my mouth again.”', spank: 'She laughs softly. “Spank me again. I liked that.”', light: 'She sighs. “Touch me slow again, dear.”', grind: 'She moves with you. “Like that again. I liked it.”, warm.', thighs: 'She closes her thighs. “My thighs. Again.”, warm.' },
  cool: { kiss: 'She pulls you back into the kiss you gave her earlier.', neck: 'She tips her head and puts your mouth back on her neck.', tits: 'She holds your head to her breast, the way she liked it.', oral: 'She guides your mouth down again, remembering.', breasts: 'She puts your hand back on her breast and holds it there.', ass: 'She pushes her ass back into your hand.', rub: 'She presses your hand back onto her clit.', finger: 'She takes your wrist and puts your fingers back where they were.', vaginal: 'She pulls you back in and holds you there.', anal: 'She pushes back, asking for what she liked.', blow: 'She draws your hips closer and takes you into her mouth again.', spank: 'She puts your hand back on her ass and waits.', light: 'She catches your fingers and slows them down again.', grind: 'She rolls her hips against you the way she did before.', thighs: 'She closes her thighs around you again.' },
};
const COOL_WANT = { kiss: 'She looks at your mouth, and waits.', neck: 'She tips her head, offering her neck again.', tits: 'She draws your head toward her breast, and waits.', oral: 'She looks down, then back at you, and waits.', breasts: 'She takes your hand and sets it on her breast.', ass: 'She turns, and waits for your hand.', rub: 'She takes your wrist and holds it low.', finger: 'She opens her hand toward you, and waits.', vaginal: 'She draws you closer, and waits.', anal: 'She looks back at you, and waits.', blow: 'She looks at your cock, and waits.', spank: 'She turns her hip toward your hand.', light: 'She catches your fingers and slows them.', grind: 'She steps in close, and waits.', thighs: 'She presses her thighs together, and waits.' };
function wantAgain(n, key) {
  if (!key) return '';
  if (n.per === 'cool') return COOL_WANT[key] || '';
  const line = (PARTNER_RECALL[n.per] || PARTNER_RECALL.cool)[key] || '';
  const said = line.match(/“[^”]+”/g);
  if (!said) return '';
  return cleanLine('“' + said.map(s => s.slice(1, -1).replace(/[,\s]+$/, '')).join('. ') + '”');
}
function pleaMiss(n, plea) {
  let want = 'something else';
  if (plea.kind === 'act') want = PLEA_ASKED[plea.act] || want;
  else if (plea.kind === 'condom') want = plea.arg === 'new' ? 'put on another condom' : 'talk about a condom';
  else if (plea.kind === 'pos') want = 'move with her';
  return `${n.first} asked you to ${want}. You didn’t. She notices, and her mouth tightens.`;
}
function recallEncounter(n, x) {
  if (x.dazed || x.edge || x.fight || x.done || x.cameAt === x.turn || x.cameAt === x.turn - 1) return '';
  const acts = (x.didLog || []).filter(k => ACT_SAID[k]);
  if (acts.length < 2 || x.turn < 5 || (x.recalledAt && x.turn - x.recalledAt < 5)) return '';
  const best = bestEnjoy(x);
  const key = best && x.recalledKey !== best ? best : acts.find(k => k !== x.recalledKey) || best;
  const spoken = (x.text || []).some(t => String(t).includes('“'));
  const bank = spoken ? PARTNER_RECALL.cool : (PARTNER_RECALL[n.per] || PARTNER_RECALL.cool);
  const line = key && bank[key];
  if (!line) return '';
  x.recalledAt = x.turn; x.recalledKey = key;
  return cleanLine(line);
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
