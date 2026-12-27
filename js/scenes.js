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
  overachiever: '{name} looks at her watch, then takes it off and puts it in her pocket. She kisses you the way she does everything, thoroughly, with excellent technique.\n---\nHalfway through she forgets the technique. “I’d like to do that part again,” she says, rather pink. “The messy part.”',
  party: '{name} tastes of lime and somebody else’s lip gloss. She kisses you in the middle of her own sentence and then can’t remember how it ended.\n---\n“Anyway,” she says. She has no idea what anyway. She kisses you again instead.',
  artist: '{name} touches your face first, along the jaw, the way she’d check a line. Her eyes are still open when her mouth meets yours.\n---\nShe leaves a smear of blue paint on your cheek. She sees it, opens her mouth to say so, and decides to keep it to herself.',
  influencer: '{name} tilts her head to her good side, thinks better of it, and just kisses you. Your noses bump.\n---\n“That would’ve looked awful,” she says. She’s smiling with all her teeth, even the crooked one.',
  newcomer: '“At home we do it like this,” says {name}, and kisses one cheek, and the other. Then she stops with her mouth beside yours, and turns her head.\n---\n“That last one isn’t traditional,” she admits.',
  newlywed: '{name} slides her ring off, looks at it lying in her palm, and puts it back on. Then she kisses you anyway, hard, with her eyes screwed shut.\n---\nHer hands are shaking. She sits on them. “I’m going to think about that while I do the dishes,” she says.',
  shark: '{name} finishes what she’s saying, puts down her phone, face up, and kisses you while it buzzes.\n---\nIt rings out twice. She wipes her lipstick off your chin with her thumb. “They can call back,” she says.',
  freespirit: '“I’m going to kiss you now,” {name} tells you, as she might mention rain. She has clove on her breath, and she’s in no rush at all.\n---\nShe rests her forehead on yours and hums a bit of something. It takes you a moment to notice she’s standing on your feet.',
  gossip: '{name} is telling you about the couple in 604 when she stops, looks at your mouth, and loses the thread for the first time in her life.\n---\nAfterwards she counts on her fingers. “That’s four people I can’t tell,” she says. “This is going to kill me.”',
  nurse: '{name} yawns, says sorry, and kisses you with the end of the yawn still in it. She smells of hand soap. Her lips are very warm.\n---\nShe leaves her head on your shoulder after. For a minute you think she’s gone to sleep. Then she turns her face and kisses your neck.',
  neglected: '{name} holds quite still when you kiss her, like someone listening for a noise in the house. Then she grips your shirt with both hands.\n---\n“I’d thought I might have forgotten how,” she says. She presses two fingers to her lips. “I haven’t, have I?”',
  divorcee: '{name} takes your face between her hands and plants one on you, loud, like a stamp on a parcel. Then she gives you a proper one.\n---\nThere’s red lipstick from your nose to your chin. “It suits you,” she says, and won’t lend you a tissue.',
  queenbee: '{name} looks both ways, squares your shoulders, and tidies your collar. She kisses you as if she were putting something right that had bothered her for weeks.\n---\n“This doesn’t go in the newsletter,” she says. She has your collar crooked again. She’s the one holding it.',
  devout: '{name} says your name, only that. She kisses you so lightly it could still be an accident, and waits a moment, and makes it something that couldn’t.\n---\nShe crosses to the window and stands there with her back to you, touching her pendant. When she turns round she’s smiling.',
  fitness: '“Bet I can hold my breath longer than you,” says {name}, and kisses you.\n---\nYou lose. She’s bouncing on her toes, bright red. “Best of three?”',
  widow: '{name} takes off her dark glasses, folds them, and gives them to you to hold, so that you’ve no hands free. Then she kisses you at her leisure.\n---\n“You kiss like a man with a train to catch,” she says, taking her glasses back. “We’ll work on that.”',
  performer: '{name} flings out an arm, bends you backwards, and kisses you for a balcony that isn’t there.\n---\nThen she sets you upright, and does it again with no arms and no balcony, quite quietly. She has to look for her handkerchief afterwards.',
  matchmaker: '{name} is picking lint off your jumper. She goes on picking after it’s all gone. Then she stands on tiptoe and kisses you, tasting of barley sugar.\n---\n“I’d put you down for the girl on seven,” she says, flustered, hunting through her pockets. “I’ll have to redo the whole chart.”',
  icequeen: '{name} takes off her right glove. She lays her bare palm against your cheek, for long enough that you think that’s all it will be. Her mouth is cold from outdoors.\n---\nShe puts the glove back on, one finger at a time. She gets the fingers wrong and has to start again.',
  latebloomer: '“Hang on,” says {name}, and takes out her chewing gum, and wraps it in a receipt. “Right. Ready.” She kisses you with great concentration.\n---\nShe borrows your pen, writes something on a slip of paper, and folds it up small. She won’t show you what it says.',
};
const TAGS = ['name', 'you', 'partner', 'hair', 'eyes', 'body', 'place', 'time'];

// lib = your scenes: [{id, slot, who, text}]. who = 'any', 'p:<personality>' or 'n:<seed>:<character id>'.
function chooseScene(lib, S, n, slot) {
  for (const who of [`n:${S.seed}:${n.id}`, 'p:' + n.per, 'any']) { const o = lib.filter(s => s.slot === slot && s.who === who && s.text.trim()); if (o.length) return o[Math.floor(Math.random() * o.length)].text; }
  return slot === 'kiss' && FIRST_KISS[n.per] || SLOTS[slot].text;
}
function fillScene(text, S, n) {
  const p = n.rel && S.npcs[n.rel.id];
  const v = { name: n.first, you: S.player.name, partner: p ? p.first : 'her partner', hair: `${n.cut} ${n.hair} hair`, eyes: `${n.eyes} eyes`, body: figure(n), place: S.loc === 'home' ? 'your apartment' : 'her apartment', time: BLOCKS[S.block] };
  return text.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m).split(/\n\s*---+\s*\n/).map(s => s.trim()).filter(Boolean);
}
