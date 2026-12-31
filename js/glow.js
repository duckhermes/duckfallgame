// Afterwards: still tangled up together, with nowhere to be. Tender things bring her closer, until she drifts off in your arms. Hungrier ones wake her up again,
// until she wants another round, or can't wait for you to offer and pounces. x.glow holds it: her (her arousal), close, ready (how far you've got your strength back).
const AFTERGLOW = {
  minah: { start: ['She’s sprawled across you, grinning, hair everywhere. “Wah. Okay. That was something.”', 'She flops on you, laughing. “Okay. Wow.”', 'She grins into your neck. “Again later. First, lie here.”'], tender: ['She traces your chest and hums.', 'She kisses your shoulder, lazy.', '“Don’t move yet.”'], hot: ['She slides a hand down you. “Lagi?”', 'She climbs back on, not done.', '“Not finished,” she says, and pulls you in.'], settle: ['She falls asleep on your arm, still smiling.', 'She drops off mid-laugh, face on your chest.', 'She sighs and sleeps, still holding you.'], pounce: ['She rolls on top of you. “Again.”', 'She climbs on, grinning. “Not done.”', '“Once more,” she says, already moving.'] },
  abg: { start: ['She’s curled against you, glowing. “Oh my god. Okay.”', 'She giggles into your shoulder. “Wow. Okay.”', 'She stays on you. “Don’t move yet.”'], tender: ['She plays with your fingers.', 'She kisses your jaw.', '“Stay like this.”'], hot: ['“Can we go again?”', 'She climbs on top of you.', '“More,” she says, and pulls you in.'], settle: ['She drops off with her face in your neck.', 'She falls asleep with her fingers still in yours.', 'She sighs and sleeps against you.'], pounce: ['“Again,” she says, and climbs on.', 'She rolls on top of you. “Not done.”', '“Once more,” she giggles.'] },
  tai: { start: 'She lies back, composed again, one hand on your chest. “Well.”', tender: ['She traces a slow line down your arm.', 'She kisses you, unhurried.', '“Stay here with me.”'], hot: ['“Once more,” she says.', 'She draws you back to her.'], settle: 'She drifts off against your shoulder.', pounce: 'She rolls on top of you. “Once more.”' },
  church: { start: 'She lies against you, quiet, one hand over her heart. “Oh.”', tender: ['She holds your hand, shy and close.', 'She kisses your shoulder.', '“Don’t leave yet.”'], hot: ['“Again,” she whispers.', 'She hooks a leg over yours and pulls you in.'], settle: 'She falls asleep holding your hand.', pounce: 'She pulls you back down. “Please.”' },
  indo: { start: 'She leans against you, smiling. “Aduh.”', tender: ['She strokes your chest.', 'She kisses your shoulder, lightly.', '“Jangan pergi dulu.”'], hot: ['“Lagi?”', 'She pulls you back to her.'], settle: 'She falls asleep on your arm.', pounce: '“Lagi,” she says, and pulls you in.' },
  polite: { start: 'She lies against you, smiling. “That was lovely.”', tender: ['She strokes your arm.', 'She kisses your shoulder, and smiles.', '“Stay a while.”'], hot: ['“Again?”', 'She draws you closer.'], settle: 'She drifts off with a smile still on, one hand on your chest.', pounce: 'She pulls you back. “Once more.”' },
  homely: { start: 'She lies against you, flushed and happy. “Aiyah. Okay.”', tender: ['She pats your chest.', 'She kisses your cheek.', '“Stay a bit. The bed’s warm.”'], hot: ['“Another round?”', 'She pulls you back against her, smiling.'], settle: 'She falls asleep on your shoulder.', pounce: '“One more,” she says, and pulls you down.' },
  cool: { start: 'She lies against you, quiet. “Hm.”', tender: ['She traces your arm.', 'She kisses your shoulder, slowly.', '“Stay here.”'], hot: ['“Again. Stay.”', 'She draws you back without a word.'], settle: 'She falls asleep against you, still holding your hand.', pounce: 'She rolls you under her without a word.' },
};
const TANGLED = { inside: ['You don’t pull out. Neither of you moves. You can feel her heartbeat all round you.', 'You stay where you are, still inside her, both of you getting your breath back.'], flat: ['You drop down half on top of her, legs in a knot, and nobody sorts it out.'], wall: ['Your knees go, and hers do. You slide down together and end up in a heap.'], seat: ['You sink down with her in your arms, too spent to go any further than that.'] };
// [label, her arousal, closeness, your strength]
const AFTERPLAY = { hold: ['Hold her close', 0, 13, 7], hair: ['Stroke her hair', 2, 11, 6], talk: ['Talk quietly', -3, 12, 7], kiss: ['Kiss her slowly', 7, 8, 9], neck: ['Kiss her neck', 11, 3, 12], ass: ['Stroke her ass', 10, 2, 12], breasts: ['Play with her breasts', 12, 2, 14], between: ['Touch between her legs', 16, 1, 16], stir: ['Move inside her a little', 15, 2, 18] }, TENDER = ['hold', 'hair', 'talk', 'kiss'];
const GLOW_DO = {
  hold: ['You pull her in, and hold on.', 'You get both arms round her, and stay like that.', 'You fit yourself against her, all the way down.'], hair: ['You stroke her hair back from her face, over and over.', 'You comb your fingers through her hair, and work out a tangle.'], kiss: ['You kiss her, slowly, with nothing to prove.', 'You find her mouth, and take your time there.'],
  neck: ['You kiss her neck. It tastes of salt.', 'You put your mouth to the place where her pulse is still going.'],   ass: ['Your hand drifts down and settles on the curve of her ass, and squeezes.', 'You stroke her from her waist to the back of her thigh, and back up.'], breasts: ['You cup her breast, and run your thumb over the nipple until it wakes up.', 'You kiss your way down to her breast, and stay there.'],
  between: ['You slide your hand between her legs. She’s still soaked.', 'You touch her very lightly, where she’s swollen and slippery.'], stir: ['You’re still inside her, and not as soft as you were. You move, just a little.', 'You rock your hips, barely, and feel her close round you.'],
};
const glowCloth = (x, k) => {   // afterglow still has to respect whatever she never took off
  const b = coverB(x.wear), g = coverG(x.wear);
  if (k === 'breasts' && b.lvl) return `You cup her breast through her ${b.item.s}, and feel the nipple rise under the cloth.`;
  if (k === 'between' && g.lvl) return g.skirt ? `You slide your hand under her ${g.skirt.s}. She’s still soaked through her ${g.item.s}.` : `You rub her slowly through her ${g.item.s}. She’s still soaked.`;
  if (k === 'ass' && g.lvl) return g.skirt ? `Your hand settles on her ass over her ${g.skirt.s}, and squeezes.` : `Your hand settles on her ass over her ${g.item.s}, and squeezes.`;
  return '';
};
const HERS_AFTER = { tender: ['She hooks her ankle round yours, and leaves it there.', 'She presses a kiss to whatever part of you is nearest.', 'She pulls your arm tighter round her.'], hot: ['Her hand wanders down your stomach, in no hurry, and closes round your cock to see how it’s getting on.', 'Her thigh slides up between yours, and stays, and presses.', 'She kisses your neck, and then she uses her teeth.'] };
const TOO_MUCH = 'She jumps, and shivers, and holds your hand still for a moment before she lets you go on. It’s all still ringing down there.';
const PILLOW = {
  minah: ['You invent lives for the neighbours upstairs. Hers are louder, and worse, and she laughs at her own.', '“Berapa, out of ten?” she asks. You say eleven. “Correct lah,” she says, laughing.', 'She does your face from the end, cruel and exact, and laughs so loud you shush her.'],
  abg: ['She makes up stories about the unit upstairs. Each one is worse.', '“Score?” she asks. You say eleven. “Okay, fair.”', 'She pulls the face you made at the end. It’s mean, and right.'],
  tai: ['“You’ll do,” she says. You ask what for. “I’m deciding.” She doesn’t look away', 'You argue, lazily, about whose leg has gone to sleep. She doesn’t look away', 'She asks you a real question, for once, and waits for the answer. She doesn’t look away'],
  church: ['You talk in whispers, though there’s nobody to wake. Her fingers find the cross at her throat', '“What are you thinking?” she asks. You tell her. She’s quiet, and then she squeezes your hand. Her fingers find the cross at her throat', 'She tells you about a day when she was happy. It was quite an ordinary day. This one’s like it, she says. Her fingers find the cross at her throat'],
  indo: ['You talk quietly, though there’s nobody to wake.', '“Kamu pikir apa?” she asks. You tell her. She squeezes your hand.', 'She tells you about an ordinary day she loved. She says today feels like it.'],
  polite: ['She asks you for something you’ve never told anybody. You tell her. She doesn’t laugh. She smiles, a little flushed', 'You talk about nothing. She’s very good at nothing. She smiles, a little flushed', '“If I’d met you first,” she says, and doesn’t say before whom. She smiles, a little flushed'],
  homely: ['You keep your voices down. She laughs at how careful you both are.', '“Penny for it,” she says. You tell her. She squeezes your hand.', 'She talks about a quiet Sunday she loved. She says tonight feels like that.'],
  cool: ['Neither of you says much. It seems to be a conversation all the same. She waits', '“Don’t ask me what it means,” she says. You hadn’t. You’d been about to. She waits', 'She tells you a dream she had. You’re nearly sure you’re in it. She waits'],
  charming: ['She asks you for something you’ve never told anybody. You tell her. She doesn’t laugh.', 'You talk about nothing. She’s very good at nothing.', '“If I’d met you first,” she says, and doesn’t say before whom.'], funny: ['You make up life stories for the people upstairs. They get worse and worse.', '“Out of ten?” she says. You say eleven. “Correct.”', 'She does an impression of your face, just now, at the end. It’s cruel, and very accurate.'],
  gentle: ['You talk in whispers, though there’s nobody to wake.', '“What are you thinking?” she asks. You tell her. She’s quiet, and then she squeezes your hand.', 'She tells you about a day when she was happy. It was quite an ordinary day. This one’s like it, she says.'], confident: ['“You’ll do,” she says. You ask what for. “I’m deciding.”', 'You argue, lazily, about whose leg has gone to sleep.', 'She asks you a real question, for once, and waits for the answer.'],
  mysterious: ['Neither of you says much. It seems to be a conversation all the same.', '“Don’t ask me what it means,” she says. You hadn’t. You’d been about to.', 'She tells you a dream she had. You’re nearly sure you’re in it.'],
};
const NOT_YET = {
  minah: ['“Tease lah,” she says, flops back on you, and bites your shoulder, laughing.', '“Mean,” she says, and drops back onto you, laughing.', '“Okay, okay. Later.” She stays close.'],
  abg: ['“Mean,” she says, drops back onto you, and nips your shoulder.', '“Okay. Later,” she says, and stays on you.', 'She pouts, then laughs, and settles.'],
  tai: '“Fine,” she says. “You’ve got ten minutes.” She doesn’t get off you straight away. She doesn’t look away',
  church: '“Sorry,” she says, laughing, hiding her face. “You just looked so nice.” She curls up again. Her fingers find the cross at her throat',
  indo: '“Maaf,” she says, hiding her face. “Kamu kelihatan enak.” She curls up again.',
  polite: '“Cruel,” she says, and settles down on you instead, and kisses your chin. She smiles, a little flushed',
  homely: 'She hides her face and laughs. “You looked too good. That’s all.”',
  cool: 'She looks at you for a moment longer, and then folds herself down along you, humming with it. She waits', charming: '“Cruel,” she says, and settles down on you instead, and kisses your chin.', funny: '“Tease,” she says, and flops back down against you, and bites your shoulder.', gentle: '“Sorry,” she says, laughing, hiding her face. “You just looked so nice.” She curls up again.', confident: '“Fine,” she says. “You’ve got ten minutes.” She doesn’t get off you straight away.', mysterious: 'She looks at you for a moment longer, and then folds herself down along you, humming with it.' };
const MOST_ROUNDS = 4, cuddly = n => clamp(1.15 - n.dom / 400 + (P[n.per].vibe === 'gentle' ? 0.15 : 0) - (n.lib - 60) / 300, 0.75, 1.35);

function startGlow(S, n, x, where) {   // not when there's an audience, and not when she's furious
  if (x.cross || x.betrayed || x.caught || x.seen) return []; const inside = where === 'inside', kind = SURF[x.surf].kind;
  x.glow = { her: clamp(x.partnerAro * 0.45 + (x.orgasms.partner ? 0 : 28) + (x.again ? 12 : 0) + (n.lib - 60) / 5, 10, 70), close: x.dazed ? 30 : x.orgasms.partner ? 18 : 5, ready: x.again ? 40 : 15, inside, turns: 0, last: '', rep: 0, talks: 0, sore: x.orgasms.partner > 2 || !!x.dazed };
  const start = said(AFTERGLOW[n.per].start).replace(/The bed’s warm/g, x.surf === 'bed' ? 'The bed’s warm' : 'Stay close');
  return [`${pick(inside ? TANGLED.inside : TANGLED[kind])}${x.dazed ? '' : ' ' + start}`];
}
const roundsLeft = x => (x.round || 1) < MOST_ROUNDS;
function glowMoves(S) {   // what you can do, and what's in the way
  const x = S.sex, g = x && x.glow, n = x && S.npcs[x.id]; if (!g || g.over || g.pounce) return []; return Object.keys(AFTERPLAY).filter(k => k !== 'stir' || g.inside).map(k => ({ k, label: AFTERPLAY[k][0], tender: TENDER.includes(k), hint: n.knowSpot && weakSpot(n) === k ? 'Her weak spot' : g.last === k && g.rep > 1 ? 'She’s used to it' : '' }));
}
const againLock = x => { const g = x.glow; return x.again ? '' : !roundsLeft(x) ? 'Neither of you has another one in you' : g.ready < 55 ? 'You need a bit longer' : g.her < 40 ? 'She’s half asleep' : ''; };
function pillow(S, n, x) {   // people say things, afterwards
  const g = x.glow, v = P[n.per].vibe; if (g.talks++ < 2) {
    const k = learnPref(n); if (k && Math.random() < 0.6) return `She tells you what she likes, half asleep. ${k.like ? `She has a weakness for ${PREFS[k.k].label}.` : `${cap(PREFS[k.k].label)} does nothing for her.`}`;
    if (!n.knowPast) { n.knowPast = true; return `You ask, and she doesn’t mind being asked. ${confess(n)}`; } if (!n.knowSecret && n.tr >= 45) { n.knowSecret = true; return `She goes quiet, and then she tells you something she doesn’t tell people. ${P[n.per].secret}`; }
    if (secretly(n) && !x.compared) return aboutHim(S, n, said(sayAs(PARTNER, n).after));
  } return unsaid(x, sayAs(PILLOW, n)) || 'You run out of things to say, and it doesn’t matter.';
}
function glowTurn(S, k) {
  const x = S.sex, g = x && x.glow, n = x && S.npcs[x.id]; if (!glowMoves(S).some(m => m.k === k)) return false; const [, h, c, r] = AFTERPLAY[k], a = AFTERGLOW[n.per], soft = TENDER.includes(k), hush = !!x.dazed; if (x.dazed) x.dazed--;
  g.rep = g.last === k ? g.rep + 1 : 1; g.last = k; g.turns++; const wear = [1, 0.65, 0.4][Math.min(g.rep, 3) - 1], hit = weakSpot(n) === k ? 1.35 : 1, sore = g.sore && ['between', 'stir'].includes(k); if (sore) g.sore = false; if (weakSpot(n) === k) n.knowSpot = true;
  g.her = clamp(g.her + (h > 0 ? h * (0.6 + n.lib / 125) * wear * hit * (sore ? 0.4 : 1) : h), 0, 100); g.close = clamp(g.close + c * cuddly(n) * wear, 0, 100); g.ready = clamp(g.ready + r + (n.lib > 70 ? 2 : 0), 0, 100); if (soft) up(n, 'tr', 0.5);
  const lines = (soft ? a.tender : a.hot).filter(t => !(hush && t.includes('“'))), hers = HERS_AFTER[soft ? 'tender' : 'hot'].filter(t => cockOut(x) || !/cock/.test(t)), out = [k === 'talk' ? hush ? 'You talk to her quietly. She can’t answer yet, but she’s listening.' : pillow(S, n, x) : glowCloth(x, k) || pick(GLOW_DO[k])]; if (sore) out.push(TOO_MUCH); else if (k !== 'talk') out.push(unsaid(x, lines) || unsaid(x, hers));
  if (g.close >= 100 && g.close > g.her && !g.asked) { g.asked = true; const step = wouldAsk(S, n, 0.7); if (step) { g.over = 'ask'; g.ask = step; x.text = [...out, 'She’s nearly asleep. Then she isn’t.', proposes(S, n, step)].filter(Boolean); return true; } }
  if (g.close >= 100 && g.close > g.her) { g.over = 'cuddle'; x.text = [...out, said(a.settle)].filter(Boolean); return true; }
  if (g.her >= 100) { if (roundsLeft(x)) { g.pounce = true; x.text = [...out, said(a.pounce)].filter(Boolean); return true; } g.her = 70; g.close = clamp(g.close + 20, 0, 100); out.push('She wants to. You can see her wanting to. Then she laughs, and gives up, and lets her head drop. Neither of you has another one in you.'); }
  else if (Math.random() < 0.35) { const hot = Math.random() < g.her / 100 + (n.lib - 60) / 200; out.push(unsaid(x, HERS_AFTER[hot ? 'hot' : 'tender'])); if (hot) { g.her = Math.min(99, g.her + 5); g.ready = Math.min(100, g.ready + 12); } else g.close = Math.min(99, g.close + 4); }
  if (x.spot && x.spot !== 'toilet' && g.turns >= 5) { g.over = 'move'; out.push(x.spot === 'lift' ? 'The lift gives a lurch. Somebody’s called it. You look at each other, and start hunting for your clothes.' : 'There are footsteps somewhere. They’re not close, but they’re closer than they were. You look at each other, and start hunting for your clothes.'); }
  x.text = out.filter(Boolean); return true;
}
function glowPick(S, how) {   // again, or how you take being pounced on: let, fight or off
  const x = S.sex, g = x && x.glow, n = x && S.npcs[x.id]; if (!g) return false;
  if (g.over === 'ask') { if (!['yes', 'no'].includes(how)) return false; g.over = 'cuddle'; x.text = [how === 'yes' ? SAID[g.ask] : 'You tell her you’d rather leave things as they are.', how === 'yes' ? become(S, n, g.ask) : turnDown(S, n), said(AFTERGLOW[n.per].settle)]; return true; }
  if (how === 'again') { if (g.pounce || g.over || againLock(x)) return false; x.again = true; x.partnerAro = Math.max(x.partnerAro, g.her); return goAgain(S); }
  if (!g.pounce) return false; if (how === 'off') { g.pounce = false; g.her = 55; g.close = Math.min(95, g.close + 12); x.text = ['You catch her by the hips, and laugh, and tell her not yet.', said(sayAs(NOT_YET, n))]; return true; }
  x.again = true; x.partnerAro = 65; const condom = x.condom === true; goAgain(S);
  if (how === 'fight') { if (!x.fight) startFight(S, n); x.text = ['You’re not having that. You get a grip on her and push back, and she laughs in your face, and pushes harder.']; return true; }
  x.fight = null; const o = sexMoves(S).filter(m => m.kind === 'pos').map(m => m.arg.split('.')).filter(([k]) => POS[k].role === 'bottom' && !POS[k].up && !POS[k].down), astride = o.filter(([k]) => ['cowgirl', 'lap', 'squatwall'].includes(k)), l = astride.filter(([, s]) => s === x.surf), to = pick(l.length ? l : astride.length ? astride : o); if (to) setPos(S, ...to); x.lead = 'her'; x.leadFor = 6;
  x.text = [pick(['You let her. You’re not sure you could have stopped her.', 'You lie back and let it happen to you.', 'You put your hands up, and she grins, and takes them.']), condom ? 'She finds another condom, and rolls it on you herself, not very patiently.' : '', posNow(x)].filter(Boolean); return true;
}
function glowEnd(S, how) {   // 'cuddle': you stay until she's asleep, or near enough. 'up': you get up
  const x = S.sex, g = x && x.glow; if (!g || g.pounce || g.over === 'ask') return false; const n = S.npcs[x.id]; if (how === 'cuddle' && g.over !== 'move') { up(n, 'tr', 3 + g.close / 14); charm(S, n, 2 + g.close / 25); x.cuddled = true; if (g.over !== 'cuddle') x.cuddleText = said(AFTERGLOW[n.per].settle); } endSex(S); return true;
}
