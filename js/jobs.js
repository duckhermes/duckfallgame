// Jobs change how people talk to you, and how sex goes, more each time you sleep with the same woman.
const cleanJob = t => String(t || '').replace(/\s+/g, ' ').replace(/\.\./g, '.').trim();
function tradeOf(job) {
  const j = String(job || '').toLowerCase();
  if (/colleague/.test(j)) return 'colleague';
  if (/nurse|care|physio|surgeon|dentist|doctor/.test(j)) return 'care';
  if (/teacher|lecturer|librarian/.test(j)) return 'teach';
  if (/chef|cook/.test(j)) return 'kitchen';
  if (/driver|captain|porter|security|guard/.test(j)) return 'shift';
  if (/clean|warehouse|factory|mechanic|electrician/.test(j)) return 'hands';
  if (/bank|solicitor|barrister|account|consult|admin|office|sales|marketing|fund|invest|engineer/.test(j)) return 'office';
  if (/design|artist|gallery|journal|producer|photo|architect/.test(j)) return 'creative';
  if (/hair|shop/.test(j)) return 'shop';
  if (/student/.test(j)) return 'study';
  if (/retired|between/.test(j)) return 'free';
  return 'work';
}
const HER_JOB = {
  care: 'She still has the ward in her voice, careful with her hands even when she is off shift.',
  teach: 'She keeps glancing at the door, used to being overheard.',
  kitchen: 'Her hands smell faintly of the kitchen, and she notices yours.',
  shift: 'She checks the time like someone who still has a shift to make.',
  hands: 'There is grit at the edge of one nail, and she does not hide it.',
  office: 'She has come straight from work, and the day is still on her.',
  creative: 'She looks at the light on your face before she looks at you.',
  shop: 'She smiles the way she does for customers, then lets it drop.',
  study: 'She has a bag of notes with her, and she sets it down between you.',
  free: 'She has the whole day, and she is in no hurry to spend it politely.',
  colleague: 'She lowers her voice. You both know the office will hear about this if anyone sees.',
  work: 'She talks about the day she has just finished.',
};
const YOUR_JOB = {
  remote: 'She knows you work from the flat, and that you notice who comes and goes.',
  bartender: 'She knows you work the bar, and that people tell you things.',
  trainer: 'She looks at your arms, then at your face. She knows you train people for a living.',
  handyman: 'She knows you have been inside half the flats in the block.',
  office: 'She knows your evenings are free, and that your colleagues live nearby.',
  photographer: 'She catches you looking at her the way you look at a shot.',
};
const JOB_SEX = {
  remote: ['She pulls the curtain. She knows you are usually home at this hour.', '“The neighbours will think you’re still at your desk,” she says.'],
  bartender: ['“You smell of the bar,” she says, and she does not move away.', 'She keeps her voice low, the way people do after last orders.'],
  trainer: ['She runs a hand down your arm. “Use it.”', '“You’ve got the stamina for this,” she says. “I mean to test it.”'],
  handyman: ['“Your hands know what they’re doing,” she says. “I want them on me.”', 'She glances at the room, then back at you, and lets you put her where you want.'],
  office: ['“We both have to be up tomorrow,” she says. “I don’t care.”', 'She loosens the day off her shoulders and pulls you in.'],
  photographer: ['She holds your eye. “Look properly.”', 'She turns toward the light and lets you see all of her.'],
};
const JOB_SEX_LATER = {
  remote: 'She no longer bothers to whisper. She knows your hours now.',
  bartender: '“Working later?” she asks, then pulls you back down. She already knows the answer she wants.',
  trainer: '“Don’t go easy,” she says. She has learned you can keep going.',
  handyman: 'She tells you exactly where she wants your hands. She has stopped being shy about it.',
  office: '“Next time,” she says, “I want you before the week swallows us both.”',
  photographer: '“Stay,” she says. “Look after, the way you did last time.”',
};
const HER_SEX = {
  care: 'She touches you the way she touches a pulse, then forgets to be careful.',
  teach: 'She bites back the first sound, then stops trying.',
  kitchen: 'Her hands are sure on you, used to heat.',
  shift: 'She keeps one eye on the clock, then gives up and holds on.',
  hands: 'She grips hard, and she is not delicate about it.',
  office: 'She leaves the day at the door and gets louder than she meant to.',
  creative: 'She watches your face while you touch her, and does not look away.',
  shop: 'She stops performing and lets herself want it.',
  study: 'She laughs once, nervous, then pulls you closer.',
  free: 'She takes her time, and she expects you to as well.',
  colleague: 'She whispers that nobody from work can know, and still pulls you in.',
  work: 'She brings the tiredness of the day into bed, and then she wakes up under your hands.',
};
function jobTalk(S, n) {
  if (!n || n.g !== 'f') return '';
  const mine = YOUR_JOB[S.setup.job] || '';
  const hers = (n.knowJob || n.role === 'colleague') ? HER_JOB[tradeOf(n.job)] : '';
  if (!mine && !hers) return '';
  return cleanJob([hers, mine].filter(Boolean).join(' '));
}
function jobSexLine(S, n, x) {
  const job = S.setup.job, nights = n.jobSex || 0, trade = tradeOf(n.job);
  const bits = [];
  if (nights >= 2 && JOB_SEX_LATER[job]) bits.push(JOB_SEX_LATER[job]);
  else if (JOB_SEX[job]) bits.push(JOB_SEX[job][Math.min(nights, JOB_SEX[job].length - 1)]);
  if (n.knowJob || n.role === 'colleague') bits.push(HER_SEX[trade] || HER_SEX.work);
  return cleanJob(bits.join(' '));
}
const meetJob = meet;
meet = function(S, n, where, offer) {
  meetJob(S, n, where, offer);
  if (!S.convo || S.convo.id !== n.id || n.g !== 'f' || n.jobTalkAt === S.day) return;
  const line = jobTalk(S, n); if (!line) return;
  n.jobTalkAt = S.day; S.convo.lines.push(line);
};
const actJob = act;
act = function(S, a, arg) {
  const n = S.convo && S.npcs[S.convo.id], knew = n && n.knowJob;
  actJob(S, a, arg);
  if (a === 'ask' && n && n.g === 'f' && !knew && n.knowJob && S.convo) {
    const line = jobTalk(S, n); if (line) S.convo.lines.push(line);
  }
};
const workJob = work;
work = function(S) {
  workJob(S);
  if (!S.convo) return;
  const n = S.npcs[S.convo.id]; if (!n || n.g !== 'f') return;
  const line = jobTalk(S, n); if (line && !S.convo.lines.includes(line)) S.convo.lines.push(line);
  if (S.setup.job === 'trainer' && n.g === 'f') { heat(S, n, 3); charm(S, n, 1); }
  if (S.setup.job === 'photographer' && n.exhib >= 40) charm(S, n, 2);
  if (S.setup.job === 'bartender') up(n, 'tr', 1);
};
const startSexJob = startSex;
startSex = function(S, n, opts) {
  const ok = startSexJob(S, n, opts);
  if (ok && S.sex && n.g === 'f') { const line = jobSexLine(S, n, S.sex); if (line) { S.sex.text.push(line); S.sex.jobSaid = line; } }
  return ok;
};
const sexTurnJob = sexTurn;
sexTurn = function(S, kind = 'go', arg = '') {
  const ok = sexTurnJob(S, kind, arg);
  if (!ok || !S.sex || S.sex.glow || S.sex.done) return ok;
  const n = S.npcs[S.sex.id]; if (!n || n.g !== 'f' || S.sex.dazed || S.sex.cameAt === S.sex.turn || S.sex.cameAt === S.sex.turn - 1) return ok;
  const line = jobSexLine(S, n, S.sex); if (line && S.sex.jobSaid !== line) { S.sex.text.push(line); S.sex.jobSaid = line; }
  S.sex.text = S.sex.text.map(cleanJob).filter(Boolean);
  return ok;
};
const endSexJob = endSex;
endSex = function(S) {
  const x = S.sex, n = x && S.npcs[x.id];
  if (n && n.g === 'f' && (x.touched || x.done) && !x.cross && !x.betrayed) n.jobSex = (n.jobSex || 0) + 1;
  return endSexJob(S);
};
