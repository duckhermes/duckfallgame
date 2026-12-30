// Five married women whose stories can play out across ninety days. Adultery and pregnancy are the spine.
// They are placed into a new building only when their personality is allowed. Older saves are left alone.
const MAINS = [
  { id: 'minah', per: 'minah', age: [24, 34] },
  { id: 'abg', per: 'abg', age: [23, 33] },
  { id: 'church', per: 'church', age: [26, 40] },
  { id: 'tai', per: 'tai', age: [30, 42] },
  { id: 'homely', per: 'homely', age: [32, 44] },
];
const mainOf = (S, id) => Object.values(S.npcs).find(n => n.main === id);
const HAUNTS = { minah: ['lobby', 'lift', 'court'], abg: ['bar', 'minimart', 'cafe'], church: ['garden', 'lobby', 'laundry'], tai: ['gym', 'rooftop', 'lift'], homely: ['cafe', 'minimart', 'laundry'] };
const hauntName = k => k === 'lift' ? 'the lift' : PLACES[k] ? PLACES[k].name.toLowerCase() : k;
const fertile = n => n.g === 'f' && n.age <= 45;
const PREG_LEN = 10;   // a pregnancy lasts ten in-game days, then the child is born
const pregDays = (S, n) => n.preg ? S.day - n.preg.day : 0;
const pregKnown = (n, cheats) => !!(n.preg && (cheats || n.preg.known || (n.tale && n.tale.told)));
const slept = n => (n.hist && n.hist.sex) || n.times || 0;

function placeMains(S) {
  const [lo, , hi] = ageRange(S.setup.age.f), taken = new Set();
  for (const spec of MAINS) {
    if (!(S.setup.odds[spec.per] > 0)) continue;
    const ageLo = Math.max(lo, spec.age[0], ADULT), ageHi = Math.min(hi, spec.age[1]);
    if (ageLo > ageHi) continue;
    const women = Object.values(S.npcs).filter(n => n.g === 'f' && n.apt && n.apt !== S.home && n.role === 'resident' && !taken.has(n.id) && n.rel && n.rel.kind === 'married' && S.npcs[n.rel.id]);
    const n = women.find(w => w.per === spec.per && w.age >= ageLo && w.age <= ageHi) || women.find(w => w.age >= ageLo && w.age <= ageHi) || women[0];
    if (!n) continue;
    taken.add(n.id);
    const p = P[spec.per], q = S.npcs[n.rel.id];
    n.per = spec.per; n.main = spec.id; n.age = clamp(n.age, ageLo, ageHi);
    if (p.culture && NAMES[p.culture]) n.culture = p.culture;
    n.loy = n.loyBase = Math.round(clamp(n.loy, 28, 46));
    n.rel.open = false; if (q.rel) q.rel.open = false;
    n.tale = { seen: {}, told: false, end: '' };
  }
}

const TALE = {
  minah: {
    meet: 'She laughs too quickly when her phone lights up. “My husband,” she says. “Night shift. He counts the days I’m quiet.”',
    strain: 'She talks about the void deck, then stops. “He came home early and asked why I showered. I said gym. I don’t go gym.”',
    affair: '“If he finds your smell on me, I say the lift,” she says, and doesn’t laugh. “My makcik already asked why I’m smiling at my phone.”',
    late: 'She isn’t joking. “I’m late,” she says. “He can count. We haven’t… not properly. Not this month.”',
    test: 'She holds up her phone, a photo of a test, two lines. “It’s yours if the dates are right. I checked twice. Then I checked again.”',
    hide: '“I wore his shirt to bed so the house smells like him,” she says. “My mother is coming this weekend. She notices everything.”',
    decide: '“I can tell him it happened on his night off,” she says. “Or I tell him the truth and my family hears it before I finish the sentence. Help me. I mean that.”',
    end: 'Ninety days in, she still lives upstairs with him. The child is born, and she has not told him whose it is. She looks at you like the decision is late.',
    endTold: 'She told him. He moved to his brother’s for now. She is keeping the baby, and she asked you not to disappear.',
    endPass: 'She let him believe the child is his. She still meets you, quieter, and she checks the corridor before she smiles.',
  },
  abg: {
    meet: 'She checks her phone, then your face. “My husband thinks I’m downstairs buying drinks. Don’t make that true in a stupid way.”',
    strain: '“My mum asked why I keep going out,” she says. “I said friends. He said I smell like someone else’s soap. I said the gym.”',
    affair: 'She lowers her voice. “He reads my messages when I sleep. I delete yours. Then I miss them. Stupid.”',
    late: '“Period never come,” she says. “Don’t look at me like that. He will count. He always counts.”',
    test: 'She shows you the test in her palm, then closes her hand. “Two lines. I did it in the minimart toilet. I cannot tell my mum first.”',
    hide: '“I bought loose tops,” she says. “Not showing. Still scared. He asked if I’m sick. I said milk tea.”',
    decide: '“I can say it’s his,” she says. “We did it once, early. Or I tell him, and my mum finds out the same night. I don’t know.”',
    end: 'By the ninetieth day she is still married, the child is born, and she is still asking you what she should do.',
    endTold: 'She told him. He left the flat angry. Her mother came over with soup and questions. She kept the baby anyway.',
    endPass: 'She told him the baby is his. He believed her. She holds your hand under the table at the kopitiam and does not look up.',
  },
  church: {
    meet: 'Her fingers rest on the cross at her throat. “My husband leads the Friday group,” she says. “I smile there. I don’t feel clean.”',
    strain: '“He prayed over dinner and thanked God for our marriage,” she says. “I said amen. I could not look at him.”',
    affair: '“If the church hears, they won’t shout,” she whispers. “They will be kind, and that will finish me.”',
    late: '“I am late,” she says. “We have not been together properly. I have been counting, and the count is wrong.”',
    test: 'She keeps her hand on her stomach, lightly. “I tested,” she says. “It is positive. I sat in the stairwell until I could breathe.”',
    hide: '“Morning sickness at prayer,” she says. “I said it was nerves. He put his hand on my back. I nearly told him everything.”',
    decide: '“I will not end this child,” she says. “I can confess, or I can let him believe the child is his. Either way I have to live with it.”',
    end: 'Three months on, she is still beside him at church, the child is born, and the secret is still sitting between you.',
    endTold: 'She confessed to him after service. He asked her to leave the flat. She is staying with a sister, and she has not given up the baby.',
    endPass: 'She let him believe the child is his. She still wears the cross. She asked you never to come to the Friday group.',
  },
  tai: {
    meet: 'She glances at the lift, not at you. “My husband is in Hong Kong until Thursday,” she says. “I keep the dates. I have to.”',
    strain: '“He asked his driver who came to the flat,” she says. “I said a neighbour with a parcel. He watched me say it.”',
    affair: '“Reputation is the only thing this block pays me,” she says. “An affair is survivable. A careless one is not.”',
    late: '“I am late,” she says, calm and white. “I keep a calendar. The calendar does not match him.”',
    test: 'She does not show you the test. “Positive,” she says. “I will not have this discussed in a corridor.”',
    hide: '“I have a clinic appointment under another name,” she says. “If this block hears I am pregnant, they will count backwards.”',
    decide: '“He will accept a child if the dates can be made to fit,” she says. “If they cannot, I tell him, and I lose the marriage. I have not chosen.”',
    end: 'At ninety days she is still in the corner unit, the child is born, and she is still deciding whether the calendar can be forced to fit her husband.',
    endTold: 'She told him, plainly, and he left with the lawyer’s number. She kept the pregnancy and the flat. She did not keep the marriage.',
    endPass: 'She made the dates fit. He came home to a pregnancy he thinks is his. She asked you to be careful, and colder, in public.',
  },
  homely: {
    meet: 'She pats your arm, then looks down the corridor. “My husband will be home for dinner,” she says. “He always is. That’s the trouble.”',
    strain: '“He asked why I cooked for one and ate nothing,” she says. “I said I wasn’t hungry. He washed the plates anyway.”',
    affair: '“At my age I thought I was done being foolish,” she says. “Then you knock, and I open the door before I think.”',
    late: '“I’m late,” she says, almost laughing, then not. “I thought those days were finished. He hasn’t touched me in weeks. He’ll know.”',
    test: 'She shows you the test, wrapped in kitchen paper. “Positive,” she says. “I sat with it at the table until the rice burned.”',
    hide: '“I told him it was my stomach,” she says. “He bought medicine. I hid the test in the rice tin.”',
    decide: '“I can say the dates are his, if I can make myself,” she says. “Or I tell him, and this marriage ends over the dinner table. I’m tired of lying to a kind man.”',
    end: 'Ninety days later she is still cooking his dinner, the child is born, and she is still undecided. She asked you not to make the choice smaller than it is.',
    endTold: 'She told him over dinner. He didn’t shout. He packed a bag and went to his sister’s. She is keeping the child.',
    endPass: 'She let him believe the child came back to their marriage. He is careful with her now. She cannot meet your eye in the lift.',
  },
};

function taleLine(S, n, key) {
  const t = TALE[n.main], q = partnerOf(S, n), text = t && t[key];
  return text ? text.replace(/\{he\}/g, q ? nm(q) : 'him') : '';
}
function markSeen(n, key) { n.tale = n.tale || { seen: {}, told: false, end: '' }; n.tale.seen[key] = true; }
function saw(n, key) { return !!(n.tale && n.tale.seen && n.tale.seen[key]); }

function conceive(S, n) {
  if (n.preg || !fertile(n) || Math.random() > (n.age >= 40 ? 0.22 : 0.38)) return '';
  n.preg = { day: S.day, father: 'you', known: false };
  return '';
}
function maybeConceive(S, n, x) {
  if (x && x.cream && !x.condom && x.act && x.act.cock === 'vaginal') conceive(S, n);
}
const TELL = {
  minah: 'I’m pregnant. The test is positive. I needed you to hear it from me.',
  abg: 'I’m pregnant. I did the test twice. Don’t tell anyone yet.',
  church: 'I am pregnant. I have been praying about how to tell you.',
  tai: 'I am pregnant. I would rather you heard it from me than from the block.',
  indo: 'Aku hamil. Aku perlu kamu tahu.',
  polite: 'I’m pregnant. I wanted you to know before anyone else worked it out.',
  homely: 'I’m pregnant. I sat with it all morning before I could say it.',
  cool: 'I’m pregnant. That’s the news.',
};
const BORN = {
  minah: g => `The baby is here. A ${g}. I keep looking at ${g === 'daughter' ? 'her' : 'him'}.`,
  abg: g => `Baby is born. ${g === 'daughter' ? 'A girl' : 'A boy'}. I’m tired and I still can’t stop smiling.`,
  church: g => `The child is born. A ${g}. I held ${g === 'daughter' ? 'her' : 'him'} and cried.`,
  tai: g => `The baby is born. A ${g}. I am home, and I am all right.`,
  indo: g => `Bayinya lahir. ${g === 'daughter' ? 'Perempuan' : 'Lelaki'}. Aku capek, tapi aku senang.`,
  polite: g => `The baby is born. A ${g}. I wanted you to know today.`,
  homely: g => `The baby is here. A ${g}. The flat is loud now, and I don’t mind.`,
  cool: g => `Born. A ${g}. Come by if you want.`,
};
function babyName(n, sex) {
  const pool = String(((NAMES[n.culture] || NAMES.anglo)[sex] || '')).split(',').map(s => s.trim()).filter(Boolean);
  return pool.length ? pick(pool) : sex === 'f' ? 'Mei' : 'Jun';
}
function tellPregnancy(S, n) {
  if (!n.preg || n.preg.known || !n.met) return;
  n.preg.known = true; if (n.tale) n.tale.told = true;
  const text = TELL[n.per] || TELL.cool;
  if (n.phone) message(S, n, text); else news(S, `${n.first} tells you she is pregnant.`);
}
function giveBirth(S, n) {
  if (!n.preg) return;
  const sex = Math.random() < 0.5 ? 'f' : 'm', name = babyName(n, sex), known = !!(n.preg.known || n.met || (n.tale && n.tale.told));
  (n.born = n.born || []).push({ name, sex, day: S.day, father: n.preg.father, known });
  n.preg = null;
  if (!known) return;
  const g = sex === 'f' ? 'daughter' : 'son', text = (BORN[n.per] || BORN.cool)(g);
  if (n.phone) message(S, n, text); else if (n.met) news(S, `${n.first} has had a ${g}, ${name}.`);
}
function pregDay(S) {
  for (const n of Object.values(S.npcs)) {
    if (n.g !== 'f') continue;
    if (n.preg && pregDays(S, n) >= 3 && !n.main) tellPregnancy(S, n);
    if (n.preg && pregDays(S, n) >= 4 && n.main) tellPregnancy(S, n);
    if (n.preg && pregDays(S, n) >= PREG_LEN) giveBirth(S, n);
  }
}

function pregnancyBeat(S, n) {
  if (!n.preg || !n.met) return '';
  const d = pregDays(S, n);
  if (d >= 2 && !saw(n, 'late')) { markSeen(n, 'late'); n.tale.told = true; if (n.preg) n.preg.known = true; return taleLine(S, n, 'late'); }
  if (d >= 3 && !saw(n, 'test')) { markSeen(n, 'test'); if (n.preg) n.preg.known = true; return taleLine(S, n, 'test'); }
  if (d >= 5 && !saw(n, 'hide')) { markSeen(n, 'hide'); return taleLine(S, n, 'hide'); }
  if (d >= 7 && !saw(n, 'decide')) { markSeen(n, 'decide'); return taleLine(S, n, 'decide'); }
  return '';
}
function calendarBeat(S, n) {
  if (!n.met || n.preg && n.tale && n.tale.told) return '';
  if (S.day >= 8 && !saw(n, 'strain')) { markSeen(n, 'strain'); return taleLine(S, n, 'strain'); }
  if (S.day >= 22 && slept(n) && !saw(n, 'affair')) { markSeen(n, 'affair'); const q = partnerOf(S, n); if (q) up(q, 'sus', 8); return taleLine(S, n, 'affair'); }
  return '';
}
function endingBeat(S, n) {
  if (S.day < 90 || !n.met || saw(n, 'end')) return '';
  markSeen(n, 'end');
  if ((n.preg || (n.born || []).some(c => c.father === 'you')) && n.tale && n.tale.told) {
    const lean = n.tale.lean || '';
    const pass = lean === 'cover' || (!lean && partnerOf(S, n) && n.himDay && Math.abs(n.preg.day - n.himDay) <= 4 && n.loy >= 40);
    const told = lean === 'confess' || lean === 'leave' || (!pass && !lean && (n.tr >= 55 || n.loy < 32));
    if (told && partnerOf(S, n)) { const q = partnerOf(S, n); discover(S, q, n); n.tale.end = 'told'; return taleLine(S, n, 'endTold'); }
    if (pass) { n.tale.end = 'pass'; return taleLine(S, n, 'endPass'); }
    n.tale.end = 'open'; return taleLine(S, n, 'end');
  }
  n.tale.end = slept(n) ? 'affair' : 'strain';
  return slept(n) ? taleLine(S, n, 'affair') : taleLine(S, n, 'strain');
}
function nextBeat(S, n) {
  if (!n.main || !TALE[n.main]) return '';
  n.tale = n.tale || { seen: {}, told: false, end: '' };
  if (!saw(n, 'meet')) return 'meet';
  if (!n.met) return '';
  if (n.preg) {
    const d = pregDays(S, n);
    if (d >= 2 && !saw(n, 'late')) return 'late';
    if (d >= 3 && !saw(n, 'test')) return 'test';
    if (d >= 5 && !saw(n, 'hide')) return 'hide';
    if (d >= 7 && !saw(n, 'decide')) return 'decide';
  } else {
    if (S.day >= 8 && !saw(n, 'strain')) return 'strain';
    if (S.day >= 22 && slept(n) && !saw(n, 'affair')) return 'affair';
  }
  if (S.day >= 90 && !saw(n, 'end')) return 'end';
  return '';
}
function atHaunt(S, n, where) {
  const loc = where === 'lift' ? 'lift' : where === 'place' ? S.loc : '';
  return !!(n.main && HAUNTS[n.main] && HAUNTS[n.main].includes(loc));
}
function taleChoices(key) {
  if (['late', 'test', 'hide'].includes(key)) return [
    { k: 'stay', label: 'Stay with her', hint: 'She needs someone who doesn’t flinch' },
    { k: 'urge', label: 'Tell her to tell him', hint: 'The lie gets heavier if she waits' },
    { k: 'cover', label: 'Help her keep it quiet', hint: 'Her husband hears nothing from you' },
  ];
  if (['decide', 'end'].includes(key)) return [
    { k: 'confess', label: 'Tell him the truth', hint: 'The marriage may not survive it' },
    { k: 'cover', label: 'Let him believe the child is his', hint: 'The dates have to fit' },
    { k: 'leave', label: 'Ask her to leave him', hint: 'She would have to choose' },
    { k: 'wait', label: 'Leave the choice to her', hint: 'Don’t decide it for her' },
  ];
  return [
    { k: 'listen', label: 'Listen', hint: 'Let her finish' },
    { k: 'careful', label: 'Tell her to be careful', hint: 'Her husband is already counting' },
    { k: 'want', label: 'Tell her you want her anyway', hint: 'The affair gets harder to hide' },
  ];
}
function offerTale(S, n, key) {
  const line = key === 'end' ? endingBeat(S, n) : key === 'meet' ? (markSeen(n, 'meet'), n.knowRel = true, taleLine(S, n, 'meet')) : key === 'late' || key === 'test' || key === 'hide' || key === 'decide' ? pregnancyBeat(S, n) : calendarBeat(S, n);
  if (!line || !S.convo) return '';
  S.convo.tale = { key, choices: taleChoices(key) };
  return line;
}
const REPLY = {
  listen: 'You let her talk. She watches your face the whole time, and some of the tightness leaves her shoulders.',
  careful: 'You tell her to be careful. She nods, and checks the corridor before she answers.',
  want: 'You tell her you want her anyway. Her breath catches. She doesn’t step back.',
  stay: 'You stay. She grips your sleeve and doesn’t let go until her breathing steadies.',
  urge: 'You tell her he deserves the truth. She looks sick, and she doesn’t say you’re wrong.',
  cover: 'You tell her you’ll keep it quiet. She nods once, grateful and ashamed.',
  confess: 'You tell her to tell him. She closes her eyes. “Then I tell him,” she says.',
  leave: 'You ask her to leave him. She shakes her head, then looks at you as if the question has landed.',
  wait: 'You leave the choice with her. She nods, slowly, and doesn’t thank you for it.',
};
function taleAnswer(S, n, arg) {
  const c = S.convo, key = c.tale && c.tale.key; if (!key || !taleChoices(key).some(o => o.k === arg)) return;
  c.tale = null; n.tale = n.tale || { seen: {}, told: false, end: '' };
  if (arg === 'listen' || arg === 'stay' || arg === 'wait') up(n, 'tr', 4);
  if (arg === 'careful') { up(n, 'tr', 2); up(n, 'loy', 2); }
  if (arg === 'want') { charm(S, n, 5); up(n, 'loy', -4); const q = partnerOf(S, n); if (q) up(q, 'sus', 4); }
  if (arg === 'urge' || arg === 'confess') { n.tale.lean = 'confess'; up(n, 'tr', 1); up(n, 'loy', -2); }
  if (arg === 'cover') { n.tale.lean = 'cover'; up(n, 'loy', -3); up(n, 'tr', 2); }
  if (arg === 'leave') { n.tale.lean = 'leave'; up(n, 'loy', -6); charm(S, n, 3); }
  c.lines = [REPLY[arg] || REPLY.listen];
}
function storyMeet(S, n, where) {
  if (!n.main || !TALE[n.main]) return '';
  const key = nextBeat(S, n);
  if (!key) return '';
  if (key !== 'meet' && !atHaunt(S, n, where)) return '';
  return offerTale(S, n, key);
}
function storyEncounter(S, where) {
  if (S.convo || S.show || S.sex) return false;
  const loc = where === 'lift' ? 'lift' : S.loc;
  const ready = Object.values(S.npcs).filter(n => n.main && n.noDay < S.day && HAUNTS[n.main].includes(loc) && nextBeat(S, n));
  if (!ready.length || Math.random() > 0.45) return false;
  const n = pick(ready), first = !n.met;
  meet(S, n, where === 'lift' ? 'lift' : 'place');
  if (S.convo) S.convo.lines.unshift(first ? `You run into ${nm(n)} at ${hauntName(loc)}. You haven’t met before.` : `${nm(n)} is at ${hauntName(loc)}, and she comes straight to you.`);
  return !!S.convo;
}
function storyDay(S) {
  for (const n of Object.values(S.npcs)) {
    if (!n.main || !n.met || !n.phone || n.noDay >= S.day || !nextBeat(S, n) || S.did['u' + n.id]) continue;
    const spot = pick(HAUNTS[n.main]); S.did['u' + n.id] = 1;
    message(S, n, `Can you come to ${hauntName(spot)}? I need to tell you something.`);
  }
}
function pregNote(S, n, cheats) {
  if (!pregKnown(n, cheats)) return '';
  const d = pregDays(S, n), left = Math.max(0, PREG_LEN - d);
  const due = left === 0 ? 'Due today.' : `Due in ${left} ${left === 1 ? 'day' : 'days'}.`;
  const who = n.preg.father === 'you' ? ' The father is you.' : '';
  const tale = n.tale && n.tale.end === 'told' ? ' Her husband knows.' : n.tale && n.tale.end === 'pass' ? ' She let her husband believe the child is his.' : n.preg.known || (n.tale && n.tale.told) ? ' She has told you.' : '';
  const along = d <= 0 ? 'just begun' : `${d} ${d === 1 ? 'day' : 'days'} along`;
  return `Pregnant, ${along}. ${due}${who}${tale}`;
}
function childNote(n, met, cheats) {
  const bits = [];
  if (n.kids && (n.knowJob || cheats)) bits.push(n.kids.charAt(0).toUpperCase() + n.kids.slice(1));
  for (const c of n.born || []) if (c.known || cheats || met) bits.push(`${c.name}, a ${c.sex === 'f' ? 'daughter' : 'son'}, born on day ${c.day}${c.father === 'you' ? ', yours' : ''}`);
  return bits.join('. ');
}
