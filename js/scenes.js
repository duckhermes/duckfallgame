// Scene slots. Every slot plays only after both adults have said yes; the check lives in sim.js (wants).
// These lead into the turn-by-turn session in sex.js, and "after" follows it. Your own text, written in the game's scene editor, replaces them.
const SLOTS = {
  kiss: { name: 'First kiss', when: 'The first time you kiss someone.', text: '{name} puts a hand on your chest and kisses you, once, to see what it’s like.\n---\nThen she does it again, for longer.' },
  first: { name: 'First time together', when: 'The first night with someone who wants you and says so.', text: '“Stay,” says {name}. It isn’t a question, and you both know the answer.\n---\nShe takes your hand and turns off the lamp on the way past. The door closes behind you.' },
  again: { name: 'Another night', when: 'Any later time with the same person.', text: '{name} already has the door open. “You’re early,” she says, pleased about it. You step inside, and the door closes.' },
  affair: { name: 'While her partner is away', when: 'Used in place of “First time” or “Another night” when she has a partner who doesn’t know.', text: '“{partner} won’t be back for hours,” says {name}. She has thought about this, and she’s sure.\n---\nShe turns her phone face down on the table, and then she turns to you. The door closes.' },
  hers: { name: 'She makes the first move', when: 'She wants you and asks first, and you say yes.', text: '“I’m going to say this once, before I lose my nerve,” says {name}. “I want you. Tonight, if you’ll have me.”\n---\nYou say yes. She laughs, relieved, and pulls you in by the hand. The door closes.' },
  after: { name: 'Afterwards', when: 'Once a night together is over.', text: 'Later, {name} lies with her head on your shoulder and traces a slow line on your arm. {time} hums outside the window.' },
};
// The first kiss, as each woman would do it. Your own scenes for the slot still come first.
const FIRST_KISS = {
  minah: ['{name} laughs, grabs your shirt, and kisses you like a dare.\n---\n“Okay,” she says. “Okay, you can do that again.”', '{name} bumps your shoulder, then kisses you before you can answer.\n---\n“Wei,” she says, grinning. “Don’t stand there. Kiss back.”', '{name} laughs once, loud, and pulls you in by the collar.\n---\nShe pulls back, still laughing. “Again. I liked that.”'],
  abg: ['{name} giggles, then kisses you before you can say anything.\n---\n“Wah,” she says. “Okay. Again.”', '{name} leans in, lip gloss and all, and kisses you mid-sentence.\n---\nShe giggles. “Don’t look so shocked. Again can?”', '{name} grabs your face with both hands and kisses you like she meant to.\n---\n“Okay,” she says, flushed. “Not bad. One more.”'],
  tai: '{name} kisses you once, carefully, and then again, less carefully.\n---\n“Mm,” she says. “That will do.”',
  church: '{name} hesitates, then kisses you softly, eyes shut.\n---\nShe pulls back, flushed. “I shouldn’t have done that.” She doesn’t step away.',
  indo: '{name} kisses you shyly, then holds on.\n---\n“Lagi,” she whispers. Again.',
  polite: '{name} kisses you, a little nervously, and smiles.\n---\n“That was nice,” she says.',
  homely: '{name} laughs, then kisses you, surprised at herself.\n---\n“Aiyah,” she says. “Look at us.”',
  cool: '{name} kisses you without a word.\n---\nShe looks at you, and waits.',
};
const TAGS = ['name', 'you', 'partner', 'hair', 'eyes', 'body', 'place', 'time'];

// lib = your scenes: [{id, slot, who, text}]. who = 'any', 'p:<personality>' or 'n:<seed>:<character id>'.
function chooseScene(lib, S, n, slot) {
  for (const who of [`n:${S.seed}:${n.id}`, 'p:' + n.per, 'any']) { const o = lib.filter(s => s.slot === slot && s.who === who && s.text.trim()); if (o.length) return o[Math.floor(Math.random() * o.length)].text; }
  return slot === 'kiss' && FIRST_KISS[n.per] ? said(FIRST_KISS[n.per]) : SLOTS[slot].text;
}
function fillScene(text, S, n) {
  const p = n.rel && S.npcs[n.rel.id];
  const v = { name: n.first, you: S.player.name, partner: p ? p.first : 'her partner', hair: `${n.cut} ${n.hair} hair`, eyes: `${n.eyes} eyes`, body: figure(n), place: S.loc === 'home' ? 'your apartment' : 'her apartment', time: BLOCKS[S.block] };
  return text.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m).split(/\n\s*---+\s*\n/).map(s => s.trim()).filter(Boolean);
}
