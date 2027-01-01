// Adult daughters and their mothers. Everyone here is 21 or older. Lines stay about the women in the room.
const cleanKinLine = t => String(t || '').replace(/\s+/g, ' ').replace(/\.\./g, '.').trim();
function adultMum(S, n) {
  if (!n || n.g !== 'f' || n.age < ADULT) return null;
  const id = kinAs(n, 'parent').find(i => { const m = S.npcs[i]; return m && m.g === 'f' && m.age >= ADULT && m.age - n.age >= 18; });
  return id ? S.npcs[id] : null;
}
function adultGirl(S, n) {
  if (!n || n.g !== 'f' || n.age < ADULT) return null;
  const id = kinAs(n, 'child').find(i => { const d = S.npcs[i]; return d && d.g === 'f' && d.age >= ADULT && n.age - d.age >= 18; });
  return id ? S.npcs[id] : null;
}
function adultPair(S, a, b) {
  if (!a || !b || a.id === b.id) return false;
  const mum = adultMum(S, a); if (mum && mum.id === b.id) return true;
  const girl = adultGirl(S, a); return !!(girl && girl.id === b.id);
}
function kinHere(S, other) {
  if (!other) return false;
  const p = positions(S)[other.id]; if (!p || p.asleep) return false;
  const where = S.convo && S.convo.where;
  if (where === 'home') return p.k === 'home' && p.apt === S.home;
  if (where === 'apt') return p.k === 'home' && p.apt === +String(S.loc).slice(4);
  const place = where === 'place' ? S.loc : where;
  return !!place && p.k === 'place' && p.id === place;
}

const DAUGHTER_MEET = {
  minah: (mum, here) => here ? `She glances toward the other room, then smiles. “My mother is ${mum.first}. She’ll ask who you are. She always does.”` : `She smiles. “My mother is ${mum.first}. She lives with me.”`,
  abg: (mum, here) => here ? `She tips her head at the flat. “That’s my mum, ${mum.first}. Don’t be weird if she comes out, okay?”` : `She shrugs. “My mum is ${mum.first}. She’s not here right now.”`,
  tai: (mum, here) => here ? `She doesn’t lower her voice. “My mother is ${mum.first}. She lives here. You’ll meet her.”` : `She says it plainly. “My mother is ${mum.first}. She isn’t here.”`,
  church: (mum, here) => here ? `She folds her hands, then unfolds them. “My mother is ${mum.first}. She likes to know who comes to the door.”` : `She folds her hands. “My mother is ${mum.first}. She isn’t with me today.”`,
  indo: (mum, here) => here ? `She looks down the hall. “Ibuku, ${mum.first}, ada di rumah. She likes to meet people properly.”` : `She nods. “Ibuku is ${mum.first}. She isn’t here.”`,
  polite: (mum, here) => here ? `She straightens, polite. “My mother is ${mum.first}. She should be home later. I’ll introduce you.”` : `She straightens, polite. “My mother is ${mum.first}. I’ll introduce you another time.”`,
  homely: (mum, here) => here ? `She jerks a thumb behind her. “Mum’s ${mum.first}. She’ll offer you a drink whether you want one or not.”` : `She grins. “Mum’s ${mum.first}. She’s out.”`,
  cool: (mum, here) => here ? `She nods once toward the flat. “My mother. ${mum.first}. She’s in.”` : `She nods once. “My mother. ${mum.first}. Not here.”`,
};
const MOTHER_MEET = {
  minah: (girl, here) => here ? `She smiles, proud and a bit tired. “My daughter is ${girl.first}. She’s grown, and she still leaves her shoes in the hall.”` : `She smiles. “My daughter is ${girl.first}. She’s grown. She’s out just now.”`,
  abg: (girl, here) => here ? `She laughs. “${girl.first} is my girl. She’s grown, and she still raids the fridge.”` : `She laughs. “${girl.first} is my girl. She’s grown, and she’s out.”`,
  tai: (girl, here) => here ? `She says it plainly. “My daughter is ${girl.first}. She lives here. She’s an adult, and she makes her own choices.”` : `She says it plainly. “My daughter is ${girl.first}. She’s an adult. She isn’t here.”`,
  church: (girl, here) => here ? `She softens. “My daughter is ${girl.first}. She’s grown. I still pray she comes home safe.”` : `She softens. “My daughter is ${girl.first}. She’s grown, and she’s out.”`,
  indo: (girl, here) => here ? `She touches her chest. “Anak saya, ${girl.first}. She is grown. She still eats if I cook.”` : `She touches her chest. “Anak saya, ${girl.first}. She is grown. She is out.”`,
  polite: (girl, here) => here ? `She inclines her head. “My daughter is ${girl.first}. She’s an adult. She keeps her own hours.”` : `She inclines her head. “My daughter is ${girl.first}. She’s an adult. She isn’t in.”`,
  homely: (girl, here) => here ? `She grins. “${girl.first} is mine. She’s a grown woman, and she still shouts when the kettle’s boiled.”` : `She grins. “${girl.first} is mine. She’s grown, and she’s out.”`,
  cool: (girl, here) => here ? `She doesn’t dress it up. “My daughter. ${girl.first}. She lives here. She’s grown.”` : `She doesn’t dress it up. “My daughter. ${girl.first}. She’s grown. She’s out.”`,
};
const DAUGHTER_AFTER = {
  minah: mum => `She watches your face. “${mum.first} asked who you were,” she says. “I told her you live downstairs. That was all.”`,
  abg: mum => `She bumps your arm. “${mum.first} asked if you were my boyfriend,” she says. “I said neighbour. Don’t correct me.”`,
  tai: mum => `She doesn’t smile. “${mum.first} asked about you. I said you were a neighbour. Leave it.”`,
  church: mum => `She lowers her voice. “${mum.first} asked why I was smiling,” she says. “I told her it was nothing.”`,
  indo: mum => `She glances at the door. “${mum.first} tanya siapa kamu,” she says. “I said a neighbour. That’s enough.”`,
  polite: mum => `She smooths her sleeve. “${mum.first} asked who called,” she says. “I said a neighbour. I’d like to keep it that way.”`,
  homely: mum => `She huffs, pink. “${mum.first} asked if you were stopping,” she says. “I said you were only saying hello.”`,
  cool: mum => `She looks at you, then away. “${mum.first} asked,” she says. “I didn’t tell her.”`,
};
const MOTHER_AFTER = {
  minah: girl => `She lowers her voice. “${girl.first} saw you at the door,” she says. “I said you were a neighbour. Leave it there.”`,
  abg: girl => `She smirks, then sobers. “${girl.first} asked why you keep coming up,” she says. “I told her rent. Don’t make me a liar.”`,
  tai: girl => `She holds your eye. “${girl.first} noticed you. I told her nothing. Keep it that way.”`,
  church: girl => `She touches her collar. “${girl.first} asked if you were a friend of mine,” she says. “I said you lived downstairs.”`,
  indo: girl => `She keeps her voice small. “${girl.first} saw you,” she says. “I said you were only visiting the floor.”`,
  polite: girl => `She chooses the words. “${girl.first} asked about you. I said you were a neighbour. Please don’t embroider it.”`,
  homely: girl => `She wipes her hands. “${girl.first} asked who you were. I said the man from downstairs.”`,
  cool: girl => `She shrugs once. “${girl.first} saw you. I didn’t explain.”`,
};
const DAUGHTER_SEX = {
  minah: (mum, home) => home ? `She keeps her mouth close to your ear. “${mum.first} is home. Quiet,” she whispers, and her thighs still tighten around you.` : `She laughs under her breath. “${mum.first} thinks I’m out,” she says, and pulls you in by the waist.`,
  abg: (mum, home) => home ? `She bites her lip hard. “${mum.first} is in the flat,” she breathes, and her hips still roll up to meet you.` : `She grins, flushed. “${mum.first} isn’t here. Don’t be gentle.”`,
  tai: (mum, home) => home ? `She doesn’t look at the door. “${mum.first} is home. I know. I’m still here.” Her hand stays on the back of your neck.` : `She holds your gaze. “My mother is out. I asked you in. That’s the whole of it.”`,
  church: (mum, home) => home ? `She covers her mouth, eyes wet. “My mother is home,” she whispers, and still opens her knees for you.` : `She whispers a prayer that breaks. “${mum.first} mustn’t hear about this,” she says, and her hands shake on your shoulders.`,
  indo: (mum, home) => home ? `She presses her face to your neck. “Ibu di rumah,” she whispers, and her breath comes short and hot.` : `She exhales. “Ibu keluar. She won’t be back soon.” Her fingers hook in your shirt.`,
  polite: (mum, home) => home ? `The polite smile slips. “My mother is home,” she says softly, and she still draws you down onto her.` : `She speaks carefully. “My mother is out. I’d like this to stay between us.” Then she kisses you, no longer careful.`,
  homely: (mum, home) => home ? `She keeps her voice down. “Mum’s home,” she whispers, and her hand slides down your back.` : `She tugs you closer. “Mum’s out. We’ve got the place. Come here.”`,
  cool: (mum, home) => home ? `She says almost nothing. Her eyes flick to the door, then back, and she pulls you in anyway.` : `She glances once at the door. “${mum.first} is out,” she says, and pulls you in.`,
};
const DAUGHTER_MID = {
  minah: 'She turns her face into the pillow, then looks back at you, flushed, and hooks a leg over yours.',
  abg: 'She grins against your mouth, then loses the grin when you move, and her nails catch your shoulder.',
  tai: 'She sets the pace with her hips and watches you take it, breath steady until it isn’t.',
  church: 'She bites her knuckle, fails, and the sound that gets out is small and wanting.',
  indo: 'She whispers your name, then goes quiet, and her thighs shake against you.',
  polite: 'She tries to stay composed. Her breath catches, and she pulls you closer instead of apologising.',
  homely: 'She laughs once, soft, then the laugh turns into a moan she doesn’t bother to hide as well.',
  cool: 'She doesn’t talk. Her breathing changes, and her grip on you tightens.',
};
const MOTHER_SEX = {
  minah: (girl, home) => home ? `She listens at the door. “${girl.first} is home. Softly,” she whispers, and still pulls you down.` : `She listens for the lift. “${girl.first} is out,” she says, and her hand stays on your chest.`,
  abg: (girl, home) => home ? `She smirks, then puts a finger to your mouth. “${girl.first} is in her room,” she breathes, and her hips lift anyway.` : `She smirks, then glances at the door. “${girl.first} isn’t home. I’m not rushing.”`,
  tai: (girl, home) => home ? `She keeps her voice low. “My daughter is home. I still want this.”` : `She says it once. “My daughter is out. This is my choice.”`,
  church: (girl, home) => home ? `She covers her mouth. “${girl.first} is home,” she whispers, and her thighs still open for you.` : `She lowers her eyes. “${girl.first} mustn’t know,” she whispers, and her fingers tighten on you.`,
  indo: (girl, home) => home ? `She listens. “Anak saya di kamar,” she whispers, and draws you closer.` : `She listens. “Anak saya keluar,” she says quietly, and draws you closer.`,
  polite: (girl, home) => home ? `She keeps her voice even, barely. “My daughter is home. Please be quiet.” Then she kisses you.` : `She keeps her voice even. “My daughter is out. I’d like this kept private.”`,
  homely: (girl, home) => home ? `She glances at the hall. “${girl.first} is home. Door stays shut,” she says, and pulls you in.` : `She huffs a laugh. “${girl.first} is out. Door’s shut. Come on.”`,
  cool: (girl, home) => home ? `She looks at the closed door, then at you, and pulls you down without a word.` : `She checks the time. “She’s out,” she says, and pulls you down.`,
};
const DAUGHTER_SHARE = {
  minah: { yes: mum => `She looks at ${mum.first}, then laughs, flushed. “Both of us? Aiyah. She stays. Don’t play favourite.”`, no: mum => `She shakes her head, still holding your sleeve. “Not with ${mum.first}. I don’t share you with my mother.”` },
  abg: { yes: mum => `She glances at ${mum.first} and bites her lip. “Okay. Both of us. Don’t make it weirder than it is.”`, no: mum => `She pulls back. “No. Not with ${mum.first} in the bed.”` },
  tai: { yes: mum => `She looks at ${mum.first}, then at you. “She can stay. Be fair, or I leave.”`, no: mum => `“No,” she says. “Not with my mother.”` },
  church: { yes: mum => `She goes pink and lowers her eyes. “If ${mum.first} wants this too,” she whispers, “I’ll stay.”`, no: mum => `She shakes her head, ashamed and firm. “Not with my mother here.”` },
  indo: { yes: mum => `She glances at ${mum.first}, then nods. “Kalau ${mum.first} mau. Aku juga mau.”`, no: mum => `She shakes her head. “Tidak. Bukan dengan ${mum.first}.”` },
  polite: { yes: mum => `She smiles, careful. “If ${mum.first} stays, I stay. Be fair to both of us.”`, no: mum => `She shakes her head. “Not with ${mum.first}. I want you alone.”` },
  homely: { yes: mum => `She laughs, pink, and looks at ${mum.first}. “All right. Both of us. Don’t leave either of us waiting.”`, no: mum => `She shakes her head. “No. Not with ${mum.first} here.”` },
  cool: { yes: mum => `She looks at ${mum.first}, then at you, and stays where she is.`, no: mum => `She shakes her head once. Not with ${mum.first}.` },
};
const MOTHER_SHARE = {
  minah: { yes: girl => `She watches ${girl.first}, then nods. “She is grown. If she wants this, I am not leaving the room.”`, no: girl => `She shakes her head. “Not with my daughter. That, I won’t do.”` },
  abg: { yes: girl => `She looks at ${girl.first}, flushed. “She’s an adult. If she says yes, I’m not walking out.”`, no: girl => `She folds her arms. “No. Not with ${girl.first}.”` },
  tai: { yes: girl => `She doesn’t look away from ${girl.first}. “She chooses. So do I. Stay fair.”`, no: girl => `“No,” she says. “Not with ${girl.first}.”` },
  church: { yes: girl => `She lowers her eyes. “If ${girl.first} stays, and she wants it, I won’t send her out.”`, no: girl => `She shakes her head. “Not with ${girl.first} here.”` },
  indo: { yes: girl => `She looks at ${girl.first}. “Dia sudah besar. Kalau dia mau, aku tinggal.”`, no: girl => `She shakes her head. “Jangan. ${girl.first} is my daughter.”` },
  polite: { yes: girl => `She keeps her voice even. “${girl.first} is grown. If she agrees, I agree.”`, no: girl => `She shakes her head. “Not with ${girl.first}. I’m sorry.”` },
  homely: { yes: girl => `She looks at ${girl.first}, pink. “She’s grown. If she wants to stay, she stays.”`, no: girl => `She shakes her head. “No. Not with ${girl.first}.”` },
  cool: { yes: girl => `She looks at ${girl.first}, then stays.`, no: girl => `She shakes her head. Not with ${girl.first}.` },
};
const KIN_THREE = {
  minah: (a, b) => `${a.first} laughs under her breath. ${b.first} doesn’t look away. Both of them reach for you.`,
  abg: (a, b) => `${a.first} bites her lip. ${b.first} shifts closer, and neither of them waits to be asked.`,
  tai: (a, b) => `${a.first} sets a hand on your chest. ${b.first} watches, then moves in beside her.`,
  church: (a, b) => `${a.first} goes pink. ${b.first} stays close, and both of them are breathing harder.`,
  indo: (a, b) => `${a.first} whispers your name. ${b.first} answers by pulling you in.`,
  polite: (a, b) => `${a.first} tries to stay composed. ${b.first} kisses your shoulder, and the composure goes.`,
  homely: (a, b) => `${a.first} laughs, soft. ${b.first} tugs you down between them.`,
  cool: (a, b) => `${a.first} says nothing. ${b.first} moves closer, and both of them keep a hand on you.`,
};

function kinShareLine(who, mate, yes) {
  if (!who || !mate || who.g !== 'f' || mate.g !== 'f' || who.age < ADULT || mate.age < ADULT) return '';
  const daughter = kinOf(who).some(k => k.id === mate.id && k.as === 'parent');
  const mother = kinOf(who).some(k => k.id === mate.id && k.as === 'child');
  if (!daughter && !mother) return '';
  const bank = daughter ? DAUGHTER_SHARE : MOTHER_SHARE;
  return cleanKinLine((bank[who.per] || bank.cool)[yes ? 'yes' : 'no'](mate));
}
function kinMeetLine(S, n) {
  const mum = adultMum(S, n), girl = adultGirl(S, n);
  if (mum && !n.kinMet) { n.kinMet = true; return cleanKinLine((DAUGHTER_MEET[n.per] || DAUGHTER_MEET.cool)(mum, kinHere(S, mum))); }
  if (girl && !n.kinMet) { n.kinMet = true; return cleanKinLine((MOTHER_MEET[n.per] || MOTHER_MEET.cool)(girl, kinHere(S, girl))); }
  if (mum && mum.met && n.times && !n.kinAfter) { n.kinAfter = true; return cleanKinLine((DAUGHTER_AFTER[n.per] || DAUGHTER_AFTER.cool)(mum)); }
  if (girl && girl.met && n.times && !n.kinAfter) { n.kinAfter = true; return cleanKinLine((MOTHER_AFTER[n.per] || MOTHER_AFTER.cool)(girl)); }
  return '';
}
function daughterStart(S, n) {
  const mum = adultMum(S, n); if (!mum) return '';
  const home = kinHere(S, mum);
  return cleanKinLine((DAUGHTER_SEX[n.per] || DAUGHTER_SEX.cool)(mum, home));
}
function motherStart(S, n) {
  const girl = adultGirl(S, n); if (!girl) return '';
  const home = kinHere(S, girl);
  return cleanKinLine((MOTHER_SEX[n.per] || MOTHER_SEX.cool)(girl, home));
}
function kinThreeLine(S, x) {
  const a = S.npcs[x.id], b = S.npcs[x.pair];
  if (!adultPair(S, a, b)) return '';
  return cleanKinLine((KIN_THREE[a.per] || KIN_THREE.cool)(a, b));
}

const meetFamily = meet;
meet = function(S, n, where, offer) {
  meetFamily(S, n, where, offer);
  if (!S.convo || S.convo.id !== n.id || n.g !== 'f') return;
  const line = kinMeetLine(S, n); if (line) S.convo.lines.push(line);
};
const startSexFamily = startSex;
startSex = function(S, n, opts) {
  const ok = startSexFamily(S, n, opts);
  if (ok && S.sex && n && n.g === 'f' && !(opts && opts.shared)) {
    const line = daughterStart(S, n) || motherStart(S, n);
    if (line) { S.sex.text.push(line); S.sex.saidKin = true; }
  }
  return ok;
};
const startThreeFamily = startThree;
startThree = function(S, a, b) {
  const ok = startThreeFamily(S, a, b);
  if (ok && S.sex) { const line = kinThreeLine(S, S.sex); if (line) S.sex.text.push(line); }
  return ok;
};
const sexTurnFamily = sexTurn;
sexTurn = function(S, kind = 'go', arg = '') {
  const ok = sexTurnFamily(S, kind, arg);
  if (!ok || !S.sex || S.sex.glow || S.sex.done || S.sex.dazed) return ok;
  const x = S.sex, n = S.npcs[x.id];
  if (!n || n.g !== 'f' || kind !== 'go' || x.turn < 3) return ok;
  if (x.pair) {
    if (x.saidKinThree || x.fight || !adultPair(S, n, S.npcs[x.pair])) return ok;
    if (x.text.some(t => t.includes('“'))) return ok;
    x.saidKinThree = true; x.text.push(kinThreeLine(S, x));
    return ok;
  }
  if (x.saidKinMid || !adultMum(S, n)) return ok;
  if (x.text.some(t => t.includes('“'))) return ok;
  x.saidKinMid = true;
  x.text.push(cleanKinLine(DAUGHTER_MID[n.per] || DAUGHTER_MID.cool));
  return ok;
};
