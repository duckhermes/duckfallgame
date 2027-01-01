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
const jobPick = (S, n, list, salt) => list[Math.floor(hash(S.seed, n.id, S.day, salt) * list.length)];
const HANDY = [
  n => `The kitchen tap in ${n.apt} has been dripping into a bowl. You shut the stopcock, change the washer, and the drip stops. Water ticks once in the pipe, then nothing.`,
  n => `Her aircon is dripping down the wall of ${n.apt}. You clear the tray, wipe the stain, and the unit breathes cold again.`,
  n => `The bedroom light in ${n.apt} flickers when the door moves. You find the loose fitting, tighten it, and the room stays lit.`,
  n => `The washing machine in ${n.apt} has stopped mid-cycle, drum full. You clear the filter, run it through, and the water finally leaves.`,
  n => `Her front door in ${n.apt} catches and will not lock. You plane the edge, reset the latch, and the key turns cleanly.`,
  n => `A shelf in ${n.apt} has pulled out of the wall. You find the stud, set new plugs, and the shelf sits level.`,
  n => `The shower in ${n.apt} sprays sideways. You free the head, reseat the washer, and the water falls straight.`,
  n => `The window by her bed in ${n.apt} sticks in the heat. You ease the runner, wax the track, and it slides shut.`,
];
const HANDY_SEE = {
  minah: 'She leans in the doorway with a cup, watching your hands. “Wah. Fast. I thought I had to call the office.”',
  abg: 'She sits on the counter and kicks one heel. “Okay, handyman. Show off a bit. I am watching.”',
  tai: 'She stands back and lets you work. “Do it properly. I will know if you rush.”',
  church: 'She hovers, then steps closer to see. “Thank you for coming. I did not want to bother anyone.”',
  indo: 'She holds the torch for you, close enough that her shoulder touches your arm. “Di situ. Yes.”',
  polite: 'She offers you water and keeps out of the way, then comes back to check the finished work.',
  homely: 'She talks the whole time, passes you the wrong screwdriver, laughs, and finds the right one.',
  cool: 'She watches without filling the quiet. When you finish, she tests it herself and nods.',
};
const JOB_SCENE = {
  remote: [
    'From the table by the window you see her cross the corridor, and the afternoon stops being only work.',
    'Your call ends. She is still outside your door, as if she heard the last of it.',
    'You shut the laptop. The building has been moving around you all day, and she is the part you noticed.',
  ],
  bartender: [
    'Last of the rush, and she is still at the bar with a glass she has not finished.',
    'You set her drink down. She keeps your hand there a moment longer than the order needed.',
    'The bar thins out. She waits until you look up, then tells you what she actually came in for.',
  ],
  trainer: [
    'You finish her set. She stays on the bench, breathing hard, and does not reach for her towel yet.',
    'The gym is nearly empty. She asks you to spot her again, and stands closer than the lift needs.',
    'You correct her stance with a hand at her hip. She lets it stay there after the rep is done.',
  ],
  office: [
    'The meeting ends. She catches you by the lift and says the useful part after everyone else has gone.',
    'You both leave at the same time. In the lobby she drops the work voice.',
    'She brings you a coffee you did not ask for, and stays while you drink it.',
  ],
  photographer: [
    'The light goes. She is still in the frame, and she does not step out of it when you lower the camera.',
    'You show her the shot. She looks at your hands on the camera, then at you.',
    'She asks for one more, then another, and the session stops being only work.',
  ],
};
function jobScene(S, n) {
  const job = S.setup.job;
  if (job === 'handyman') {
    const bits = [jobPick(S, n, HANDY, 'handy')(n), HANDY_SEE[n.per] || HANDY_SEE.cool];
    if (familyIn(S, n)) bits.push('Someone else is home, and she keeps the talk ordinary while they can hear.');
    return cleanJob(bits.join(' '));
  }
  const bank = JOB_SCENE[job];
  return bank ? cleanJob(jobPick(S, n, bank, 'jobscene')) : '';
}
const workJob = work;
work = function(S) {
  workJob(S);
  if (!S.convo) return;
  const n = S.npcs[S.convo.id]; if (!n || n.g !== 'f') return;
  if (S.setup.job === 'handyman' && n.apt) { S.loc = 'apt:' + n.apt; S.convo.where = 'apt'; S.convo.lines = S.convo.lines.map(t => t.replace(/A leaking tap in \d+\. You fix it in ten minutes and take twenty\.\s*/, '')); }
  const scene = jobScene(S, n); if (scene && !S.convo.lines.includes(scene)) S.convo.lines.unshift(scene);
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
