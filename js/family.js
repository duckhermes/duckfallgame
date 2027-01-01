// Adult daughters and their mothers. Everyone here is 21 or older. Lines stay about the woman in the room.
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
const mumHome = (S, mum) => { const p = positions(S)[mum.id]; return p && p.k === 'home' && p.apt === mum.apt && !p.asleep; };

const DAUGHTER_MEET = {
  minah: mum => `She glances toward the other room, then smiles. “My mother is ${mum.first}. She’ll ask who you are. She always does.”`,
  abg: mum => `She tips her head at the flat. “That’s my mum, ${mum.first}. Don’t be weird if she comes out, okay?”`,
  tai: mum => `She doesn’t lower her voice. “My mother is ${mum.first}. She lives here. You’ll meet her.”`,
  church: mum => `She folds her hands, then unfolds them. “My mother is ${mum.first}. She likes to know who comes to the door.”`,
  indo: mum => `She looks down the hall. “Ibuku, ${mum.first}, ada di rumah. She likes to meet people properly.”`,
  polite: mum => `She straightens, polite. “My mother is ${mum.first}. She should be home later. I’ll introduce you.”`,
  homely: mum => `She jerks a thumb behind her. “Mum’s ${mum.first}. She’ll offer you a drink whether you want one or not.”`,
  cool: mum => `She nods once toward the flat. “My mother. ${mum.first}. She’s in, or she isn’t.”`,
};
const MOTHER_MEET = {
  minah: girl => `She smiles, proud and a bit tired. “My daughter is ${girl.first}. She’s grown, and she still leaves her shoes in the hall.”`,
  abg: girl => `She laughs. “${girl.first} is my girl. Adult already, and she still raids the fridge like she’s sixteen. She’s not.”`,
  tai: girl => `She says it plainly. “My daughter is ${girl.first}. She lives here. She’s an adult, and she makes her own choices.”`,
  church: girl => `She softens. “My daughter is ${girl.first}. She’s grown. I still pray she comes home safe.”`,
  indo: girl => `She touches her chest. “Anak saya, ${girl.first}. She is grown. She still eats if I cook.”`,
  polite: girl => `She inclines her head. “My daughter is ${girl.first}. She’s an adult. She keeps her own hours.”`,
  homely: girl => `She grins. “${girl.first} is mine. Grown woman, still shouts when the kettle’s boiled.”`,
  cool: girl => `She doesn’t dress it up. “My daughter. ${girl.first}. She lives here. She’s grown.”`,
};
const DAUGHTER_SEX = {
  minah: (mum, home) => home ? `She keeps her mouth close to your ear. “${mum.first} is home. Quiet,” she whispers, and her thighs still tighten around you.` : `She laughs under her breath. “${mum.first} thinks I’m out,” she says, and pulls you in by the waist.`,
  abg: (mum, home) => home ? `She bites her lip hard. “My mum is in the flat,” she breathes, and her hips still roll up to meet you.` : `She grins, flushed. “Mum’s not here. Don’t you dare be gentle just because it’s her flat.”`,
  tai: (mum, home) => home ? `She doesn’t look at the door. “${mum.first} is home. I know. I’m still here.” Her hand stays on the back of your neck.` : `She holds your gaze. “My mother is out. I asked you in. That’s the whole of it.”`,
  church: (mum, home) => home ? `She covers her mouth, eyes wet. “My mother is home,” she whispers, and still opens her knees for you.` : `She whispers a prayer that breaks. “${mum.first} mustn’t hear about this,” she says, and her hands shake on your shoulders.`,
  indo: (mum, home) => home ? `She presses her face to your neck. “Ibu di rumah,” she whispers, and her breath comes short and hot.` : `She exhales. “Ibu keluar. She won’t be back soon.” Her fingers hook in your shirt.`,
  polite: (mum, home) => home ? `The polite smile slips. “My mother is home,” she says softly, and she still draws you down onto her.` : `She speaks carefully. “My mother is out. I’d like this to stay between us.” Then she kisses you, no longer careful.`,
  homely: (mum, home) => home ? `She muffles a laugh against your shoulder. “Mum’s home. If she knocks I will die,” she whispers, and her hand slides down your back.` : `She tugs you closer. “Mum’s out. We’ve got the place. Come here.”`,
  cool: (mum, home) => home ? `She says almost nothing. Her eyes flick to the door, then back, and she pulls you in anyway.` : `She leaves the bedroom door half open. “She’s out,” she says, and lies back.`,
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
  minah: girl => `She listens for the lift. “${girl.first} is out,” she says, and her hand stays on your chest.`,
  abg: girl => `She smirks, then glances at the door. “${girl.first} isn’t home. I’m not rushing.”`,
  tai: girl => `She says it once. “My daughter is out. This is my choice.”`,
  church: girl => `She lowers her eyes. “${girl.first} mustn’t know,” she whispers, and her fingers tighten on you.`,
  indo: girl => `She listens. “Anak saya keluar,” she says quietly, and draws you closer.`,
  polite: girl => `She keeps her voice even. “My daughter is out. I’d like this kept private.”`,
  homely: girl => `She huffs a laugh. “${girl.first} is out. Door’s shut. Come on.”`,
  cool: girl => `She checks the time. “She’s out,” she says, and pulls you down.`,
};

function kinMeetLine(S, n) {
  const mum = adultMum(S, n), girl = adultGirl(S, n);
  if (mum && !n.kinMet) { n.kinMet = true; return cleanKinLine((DAUGHTER_MEET[n.per] || DAUGHTER_MEET.cool)(mum)); }
  if (girl && !n.kinMet) { n.kinMet = true; return cleanKinLine((MOTHER_MEET[n.per] || MOTHER_MEET.cool)(girl)); }
  if (mum && mum.met && n.times && !n.kinAfter) { n.kinAfter = true; return cleanKinLine(`She watches your face. “${mum.first} asked who you were,” she says. “I told her you live downstairs. That was all.”`); }
  if (girl && girl.met && n.times && !n.kinAfter) { n.kinAfter = true; return cleanKinLine(`She smooths her top. “${girl.first} saw you at the door,” she says. “I said you were a neighbour. Leave it there.”`); }
  return '';
}
function daughterStart(S, n) {
  const mum = adultMum(S, n); if (!mum) return '';
  const home = mumHome(S, mum) || familyIn(S, n);
  return cleanKinLine((DAUGHTER_SEX[n.per] || DAUGHTER_SEX.cool)(mum, home));
}
function motherStart(S, n) {
  const girl = adultGirl(S, n); if (!girl) return '';
  return cleanKinLine((MOTHER_SEX[n.per] || MOTHER_SEX.cool)(girl));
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
  if (ok && S.sex && n && n.g === 'f') {
    const line = daughterStart(S, n) || motherStart(S, n);
    if (line) { S.sex.text.push(line); S.sex.saidKin = true; }
  }
  return ok;
};
const sexTurnFamily = sexTurn;
sexTurn = function(S, kind = 'go', arg = '') {
  const ok = sexTurnFamily(S, kind, arg);
  if (!ok || !S.sex || S.sex.glow || S.sex.done || S.sex.dazed) return ok;
  const x = S.sex, n = S.npcs[x.id];
  if (!n || n.g !== 'f' || x.saidKinMid || kind !== 'go' || x.turn < 3) return ok;
  if (!adultMum(S, n)) return ok;
  if (x.text.some(t => t.includes('“'))) return ok;
  x.saidKinMid = true;
  x.text.push(cleanKinLine(DAUGHTER_MID[n.per] || DAUGHTER_MID.cool));
  return ok;
};
