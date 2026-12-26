// Scene slots. Every slot plays only after both adults have said yes; the check lives in sim.js (wants).
// Defaults are short and fade out. Your own text, written in the game's scene editor, replaces them.
const SLOTS = {
  kiss: { name: 'First kiss', when: 'The first time you kiss someone.', text: '{name} looks at you for a moment, deciding. Then she closes the distance herself.\n---\nWhen you part, she keeps hold of your collar. “Took you long enough,” she says.' },
  first: { name: 'First time together', when: 'The first night with someone who wants you and says so.', text: '“Stay,” says {name}. It isn’t a question, and you both know the answer.\n---\nShe takes your hand and turns off the lamp on the way past.\n---\n[Your scene goes here. Until you write it, the door closes.]' },
  again: { name: 'Another night', when: 'Any later time with the same person.', text: '{name} already has the door open. “You’re early,” she says, pleased about it.\n---\n[Your scene goes here. The door closes.]' },
  affair: { name: 'While her partner is away', when: 'Used in place of “First time” or “Another night” when she has a partner who doesn’t know.', text: '“{partner} won’t be back for hours,” says {name}. She has thought about this, and she’s sure.\n---\nShe turns her phone face down on the table, and then she turns to you.\n---\n[Your scene goes here. The door closes.]' },
  hers: { name: 'She makes the first move', when: 'She wants you and asks first, and you say yes.', text: '“I’m going to say this once, before I lose my nerve,” says {name}. “I want you. Tonight, if you’ll have me.”\n---\nYou say yes.\n---\n[Your scene goes here. The door closes.]' },
  after: { name: 'Afterwards', when: 'Follows every scene above except the kiss.', text: 'Later, {name} lies with her head on your shoulder and traces a slow line on your arm. {time} hums outside the window.' },
};
const TAGS = ['name', 'you', 'partner', 'hair', 'eyes', 'body', 'place', 'time'];

// lib = your scenes: [{id, slot, who, text}]. who = 'any', 'p:<personality>' or 'n:<seed>:<character id>'.
function chooseScene(lib, S, n, slot) {
  for (const who of [`n:${S.seed}:${n.id}`, 'p:' + n.per, 'any']) { const o = lib.filter(s => s.slot === slot && s.who === who && s.text.trim()); if (o.length) return o[Math.floor(Math.random() * o.length)].text; }
  return SLOTS[slot].text;
}
function fillScene(text, S, n) {
  const p = n.rel && S.npcs[n.rel.id];
  const v = { name: n.first, you: S.player.name, partner: p ? p.first : 'her partner', hair: `${n.cut} ${n.hair} hair`, eyes: `${n.eyes} eyes`, body: figure(n), place: S.loc === 'home' ? 'your apartment' : 'her apartment', time: BLOCKS[S.block] };
  return text.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m).split(/\n\s*---+\s*\n/).map(s => s.trim()).filter(Boolean);
}
