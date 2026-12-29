// Penetration: how you move, how each woman takes it, and what she says about your size.
const PACES = {   // [label, arousal for you, arousal for her]
  deep: ['Deep strokes', 0.9, 1.05], quick: ['Quick thrusts', 1.15, 1], slowrough: ['Slow and rough', 1, 1.1], quickrough: ['Quick and rough', 1.35, 1.15],
};
const FAVE = { minah: 'quickrough', abg: 'quick', tai: 'slowrough', church: 'deep', indo: 'deep', polite: 'deep', homely: 'slowrough', cool: 'slowrough', overachiever: 'quickrough', party: 'quick', artist: 'deep', influencer: 'quick', newcomer: 'deep', newlywed: 'slowrough', shark: 'slowrough', freespirit: 'deep', gossip: 'quick', nurse: 'deep', neglected: 'deep', divorcee: 'quickrough', queenbee: 'slowrough', devout: 'slowrough', fitness: 'quickrough', widow: 'deep', performer: 'quickrough', matchmaker: 'deep', icequeen: 'slowrough', latebloomer: 'quick' };
// c: your penis, who: whose, hole, She: her name or She. ride is for when she's on top.
const STROKE = {
  deep: { top: ['You push your {c} into {who} {hole} as far as it goes, hold it there, then draw back until only the tip is left', 'You sink the whole length of your {c} into {who} {hole}, one long stroke after another', 'You fill {who} {hole} slowly with your {c}, and feel it open and close round every inch'], ride: ['{She} lowers herself onto your {c} until she’s sitting flush against you, stays there, then lifts all the way up', '{She} takes your {c} to the root and grinds in a slow circle before she rises again', 'You push up into {who} {hole} with long, slow strokes, your {c} going as deep as it can reach'] },
  quick: { top: ['You fuck {who} {hole} with quick, shallow thrusts, your {c} slick and getting slicker', 'Your hips find a fast, light rhythm, your {c} barely leaving {who} {hole}', 'Your {c} darts in and out of {who} {hole}, short and quick, over and over'], ride: ['{She} bounces on your {c}, quick and light, hardly lifting off it', 'You drive your {c} up into {who} {hole} in fast, short bursts'] },
  slowrough: { top: ['You pull your {c} nearly out of {who} {hole}, wait, and slam it back in. Then you do it again', 'You take {who} {hole} hard and slow, your {c} going in to the hilt each time with a jolt that shifts her', 'You drive your {c} into {who} {hole}, grind it there, drag it out, and drive it in again'], ride: ['{She} drops her full weight onto your {c}, stops, and does it again, harder', 'You ram your {c} up into {who} {hole} each time she comes down, with a pause after every one'] },
  quickrough: { top: ['You pound {who} {hole}, hard and fast, your {c} hitting deep every time', 'You hammer your {c} into {who} {hole}, skin slapping against skin', 'You fuck {who} {hole} as hard and as fast as you can, your {c} giving her no time between one thrust and the next'], ride: ['{She} rides your {c} flat out, slamming herself down on it', 'You hammer your {c} up into {who} {hole}, and she braces herself and takes all of it'] },
};
const NOISE = { bed: 'The headboard knocks against the wall.', sofa: 'The sofa creeps across the floor.', chair: 'The chair creaks as if it’s about to give.', counter: 'Something falls into the sink.', shower: 'A shampoo bottle clatters into the tray.', wall: 'Something on the other side of the wall falls off a shelf.', floor: 'You’ll both have marks from the floor.', mirror: 'The mirror shakes on its fixings.', tree: 'Leaves come down round you.', grass: 'There’s grass in her hair.', toilet: 'The cistern lid rattles.', machine: 'The washing machine booms like a drum.', bench: 'The bench scrapes along the ground.', deckchair: 'The deckchair groans.', table: 'A cup walks off the edge of the table and smashes.', bartop: 'Every glass on the bar is ringing.', booth: 'The whole booth is shaking.' };
// Each woman's own reaction, in the order deep, quick, slow rough, quick rough.
const THRUST = {
  minah: ['“Deep, wei. All the way.”', '“Fast, fast, like that.”', '“Slow but hard. Aduh.”', '“Hard and fast, don’t stop.”'],
  abg: ['“So deep, oh my god.”', '“Faster, faster lah.”', '“Slow but hard, yes.”', '“Hard and fast lah, don’t stop.”'],
  tai: ['“All the way. Yes.”', '“Faster. Don’t ease off.”', '“Slow, and hard.”', '“Harder. Faster.”'],
  church: ['“Deep. Oh, deep.”', '“Faster. Please.”', '“Slow, but don’t hold back.”', '“Harder. I can take it.”'],
  indo: ['“Dalam. Ya, dalam.”', '“Cepat, cepat.”', '“Pelan, tapi keras.”', '“Keras dan cepat.”'],
  polite: ['“Deep. That’s deep.”', '“Faster, please.”', '“Slow, and firm.”', '“Harder. Don’t stop.”'],
  homely: ['“Deep, dear. All the way.”', '“Faster, faster, dear.”', '“Slow but hard.”', '“Hard and fast.”'],
  cool: ['“Deep.”', '“Faster.”', '“Slow. Hard.”', '“Harder.”'],
};
const MANNER_THRUST = {
  minah: { deep: ['Her grin slips, and what’s under it is pure want. She laughs, loud', 'A long, low moan slides out of her, and she bites her lip and rocks down for more. She laughs, loud'], quick: ['She’s laughing, and the laugh keeps turning into a moan. She laughs, loud', 'She bounces with every thrust and loves it, her hands on her own breasts. She laughs, loud'], slowrough: ['She yelps, grins, and braces for another. She laughs, loud', 'Her mouth falls open every single time. She laughs, loud'], quickrough: ['She’s swearing and moaning in one long breath. She laughs, loud', 'She wraps her legs tight round you and hangs on for more. She laughs, loud'] },
  abg: { deep: ['Her grin slips, and what’s under it is pure want. She giggles', 'A long, low moan slides out of her, and she bites her lip and rocks down for more. She giggles'], quick: ['She’s laughing, and the laugh keeps turning into a moan. She giggles', 'She bounces with every thrust and loves it, her hands on her own breasts. She giggles'], slowrough: ['She yelps, grins, and braces for another. She giggles', 'Her mouth falls open every single time. She giggles'], quickrough: ['She’s swearing and moaning in one long breath. She giggles', 'She wraps her legs tight round you and hangs on for more. She giggles'] },
  tai: { deep: ['She squeezes down on purpose, to see what your face does. She doesn’t look away', 'She arches to take the last inch. She doesn’t look away'], quick: ['She sets her heels and keeps pace. She doesn’t look away', 'She’s breathing through her teeth. She doesn’t look away'], slowrough: ['She shoves back just as hard. She doesn’t look away', 'Each one drags a groan out of her that she tried to keep to herself. She doesn’t look away'], quickrough: ['She’s snarling, sweat running down her back, taking every inch you give her. She doesn’t look away', 'Her legs give, and she locks them, and they give again. She doesn’t look away'] },
  church: { deep: ['She melts round you, sighing, warm and wet and soft. Her fingers find the cross at her throat', 'Her eyelids flutter each time you sink in. Her fingers find the cross at her throat'], quick: ['Small, helpless moans tumble out of her. Her fingers find the cross at her throat', 'Her cheeks are burning, and she’s stopped hiding them. Her fingers find the cross at her throat'], slowrough: ['She flinches with pleasure, and opens wider. Her fingers find the cross at her throat', 'She gasps, holds the gasp, and lets it go as a moan. Her fingers find the cross at her throat'], quickrough: ['She’s sobbing with pleasure, nodding, nodding, nodding. Her fingers find the cross at her throat', 'She can’t hold herself up any more. She doesn’t need to. Her fingers find the cross at her throat'] },
  indo: { deep: ['She melts round you, sighing, warm and wet and soft. She looks down, then up', 'Her eyelids flutter each time you sink in. She looks down, then up'], quick: ['Small, helpless moans tumble out of her. She looks down, then up', 'Her cheeks are burning, and she’s stopped hiding them. She looks down, then up'], slowrough: ['She flinches with pleasure, and opens wider. She looks down, then up', 'She gasps, holds the gasp, and lets it go as a moan. She looks down, then up'], quickrough: ['She’s sobbing with pleasure, nodding, nodding, nodding. She looks down, then up', 'She can’t hold herself up any more. She doesn’t need to. She looks down, then up'] },
  polite: { deep: ['She lets out a slow breath and rolls her hips to take every inch of it. She smiles, a little flushed', 'Her toes curl each time you reach the end of her. She smiles, a little flushed'], quick: ['Her breath comes hot and short against your ear, in time with you. She smiles, a little flushed', 'Her lips are parted and wet, and she’s stopped pretending to smile. She smiles, a little flushed'], slowrough: ['Her breasts bounce with it, and she arches, ready for the next. She smiles, a little flushed', 'She grips the nearest thing and pushes back. She smiles, a little flushed'], quickrough: ['She’s stopped trying to be anything but loud. She smiles, a little flushed', 'Her head rolls, her hair flies, and she’s asking for it harder with her hips. She smiles, a little flushed'] },
  homely: { deep: ['She melts round you, sighing, warm and wet and soft. She laughs, warm and a bit shy', 'Her eyelids flutter each time you sink in. She laughs, warm and a bit shy'], quick: ['Small, helpless moans tumble out of her. She laughs, warm and a bit shy', 'Her cheeks are burning, and she’s stopped hiding them. She laughs, warm and a bit shy'], slowrough: ['She flinches with pleasure, and opens wider. She laughs, warm and a bit shy', 'She gasps, holds the gasp, and lets it go as a moan. She laughs, warm and a bit shy'], quickrough: ['She’s sobbing with pleasure, nodding, nodding, nodding. She laughs, warm and a bit shy', 'She can’t hold herself up any more. She doesn’t need to. She laughs, warm and a bit shy'] },
  cool: { deep: ['A shudder travels slowly up her spine. She waits', 'She tightens round you and won’t let you leave. She waits'], quick: ['Her silence has turned into panting. She waits', 'Her fingers dig in, let go, and dig in again. She waits'], slowrough: ['Her eyes roll shut. She waits for the next one with her lips parted. She waits', 'A low sound escapes her, dark and pleased. She waits'], quickrough: ['She’s come apart entirely, and she’s pulling you deeper by the hips. She waits', 'She’s wordless and wild and wet down to her knees. She waits'] },   // wordless, by manner, so nobody repeats herself too soon
  charming: { deep: ['She lets out a slow breath and rolls her hips to take every inch of it.', 'Her toes curl each time you reach the end of her.'], quick: ['Her breath comes hot and short against your ear, in time with you.', 'Her lips are parted and wet, and she’s stopped pretending to smile.'], slowrough: ['Her breasts bounce with it, and she arches, ready for the next.', 'She grips the nearest thing and pushes back.'], quickrough: ['She’s stopped trying to be anything but loud.', 'Her head rolls, her hair flies, and she’s asking for it harder with her hips.'] },
  funny: { deep: ['Her grin slips, and what’s under it is pure want.', 'A long, low moan slides out of her, and she bites her lip and rocks down for more.'], quick: ['She’s laughing, and the laugh keeps turning into a moan.', 'She bounces with every thrust and loves it, her hands on her own breasts.'], slowrough: ['She yelps, grins, and braces for another.', 'Her mouth falls open every single time.'], quickrough: ['She’s swearing and moaning in one long breath.', 'She wraps her legs tight round you and hangs on for more.'] },
  gentle: { deep: ['She melts round you, sighing, warm and wet and soft.', 'Her eyelids flutter each time you sink in.'], quick: ['Small, helpless moans tumble out of her.', 'Her cheeks are burning, and she’s stopped hiding them.'], slowrough: ['She flinches with pleasure, and opens wider.', 'She gasps, holds the gasp, and lets it go as a moan.'], quickrough: ['She’s sobbing with pleasure, nodding, nodding, nodding.', 'She can’t hold herself up any more. She doesn’t need to.'] },
  confident: { deep: ['She squeezes down on purpose, to see what your face does.', 'She arches to take the last inch.'], quick: ['She sets her heels and keeps pace.', 'She’s breathing through her teeth.'], slowrough: ['She shoves back just as hard.', 'Each one drags a groan out of her that she tried to keep to herself.'], quickrough: ['She’s snarling, sweat running down her back, taking every inch you give her.', 'Her legs give, and she locks them, and they give again.'] },
  mysterious: { deep: ['A shudder travels slowly up her spine.', 'She tightens round you and won’t let you leave.'], quick: ['Her silence has turned into panting.', 'Her fingers dig in, let go, and dig in again.'], slowrough: ['Her eyes roll shut. She waits for the next one with her lips parted.', 'A low sound escapes her, dark and pleased.'], quickrough: ['She’s come apart entirely, and she’s pulling you deeper by the hips.', 'She’s wordless and wild and wet down to her knees.'] },
};
// The first time you push into her: a big, middling or small penis.
const SIZED = {
  minah: ['“Alamak, so big one. Slow lah, slow.”', '“Mm. Just nice. Just nice.”', '“Aiyah, so small ah? Okay lah, you try harder.”'],
  abg: ['“Oh my god, so big. Wait, wait.”', '“Okay, nice. Very nice.”', '“Eh, so small ah? Never mind, you work harder.”'],
  tai: ['“That’s a great deal of you. Slowly.”', '“Mm. That fits.”', '“Modest. You’ll have to make up for it.”'],
  church: ['“Oh. It’s… a lot. Slowly, please.”', '“That feels right.”', '“It’s all right. Go gently.”'],
  indo: ['“Aduh, besar sekali. Pelan-pelan.”', '“Pas. Enak.”', '“Kecil, ya? Tidak apa. Coba lebih keras.”'],
  polite: ['“Oh. That’s… quite a lot. Slowly, please.”', '“That feels good.”', '“It’s fine. Just go carefully.”'],
  homely: ['“Aiyah, so big. Slow, slow.”', '“Mm. Just right.”', '“Small one ah? Never mind, you make up for it.”'],
  cool: ['“Big. Slow.”', '“Good.”', '“Small. Make it count.”'],
};
const SHAPE = {   // now and then, about the length or the thickness in particular
  long: ['“You just keep going,” she gasps. “How is there more?”', 'You’re still not all the way in when you feel the end of her. She shudders and tells you to stay there.'], thick: ['“You’re so thick,” she groans, thighs trembling. “Let me— just let me get used to it.”', 'She stretches round you, tight as a fist, and makes a long, unsteady sound.'],
};
const BACKDOOR = { big: ['“Slowly,” she says, “there’s a lot of you,” and breathes out, and lets you.', 'She takes you a little at a time, hissing through her teeth, then nods for more.'], mid: ['“Easy,” she says. “Easy. There. Now you can move.”', 'She goes rigid, breathes, and softens round you.'], small: ['“Oh, that’s perfect for that,” she says, pleasantly surprised.', 'She takes you without much trouble, and looks intrigued.'] };

// When she feels how big you are: pressing against her, or when the clothes come off. long, thick, both.
const SEEN = {
  minah: { long: ['“Alamak, so long one,” she breathes, and looks again.', 'She feels the length of you and laughs, startled. “Wei.”', '“You hide this all this time?”'], thick: ['“Eh, so thick,” she says, eyes wide.', 'She wraps her hand round you and can’t close it. “Gila.”', '“Aduh. That one damn thick.”'], both: ['“Alamak. Long AND thick?” She stares.', 'She laughs, nervous. “How I fit that, wei?”', '“Okay. Okay. I see it. Wow.”'] },
  abg: { long: ['“Oh my god, so long,” she whispers.', 'She looks down and her eyes go wide. “Wah.”', '“You never tell me one.”'], thick: ['“So thick leh,” she says.', 'She tries to close her hand and giggles. “Cannot.”', '“Wah, damn thick.”'], both: ['“Oh my god. Both?”', 'She stares. “How sia.”', '“I never see like this one.”'] },
  tai: { long: ['“Well,” she says. “That’s a lot of length.”', 'She looks, unhurried, and raises an eyebrow.', '“I see. Noted.”'], thick: ['“Thick,” she says. “Good.”', 'Her hand doesn’t quite close. She notices.', '“Mm.”'], both: ['“Both,” she says. “Noted.”', 'She looks for a long moment. “All right.”', '“That’s generous.”'] },
  church: { long: ['“Oh,” she whispers, and looks away, then back.', 'She flushes. “I didn’t expect…”', 'Her breath catches.'], thick: ['“It’s so…” She doesn’t finish.', 'She covers her mouth.', '“Oh. Oh my.”'], both: ['“Lord,” she whispers.', 'She stares, and forgets to look away.', '“I shouldn’t look.” She looks.'] },
  indo: { long: ['“Panjang sekali,” she whispers.', 'Dia melihat, lalu tertawa kecil. “Aduh.”', '“Kamu sembunyikan ini?”'], thick: ['“Besar,” katanya. “Tebal.”', 'Tangannya tidak bisa melingkar.', '“Aduh.”'], both: ['“Panjang dan tebal?”', 'Dia menatap. “Ya ampun.”', '“Bagaimana ini muat?”'] },
  polite: { long: ['“Oh,” she says. “That’s rather long.”', 'She looks, and colours.', '“I see. Goodness.”'], thick: ['“And thick,” she says quietly.', 'Her hand doesn’t close around you.', '“Goodness.”'], both: ['“Both,” she says. “Well.”', 'She looks for a moment longer than she means to.', '“That’s quite something.”'] },
  homely: { long: ['“Aiyah, so long,” she says.', 'She looks and laughs, flustered.', '“You hide this ah?”'], thick: ['“Thick one,” she says.', 'Her hand doesn’t close. “Aiyah.”', '“Wah.”'], both: ['“Long and thick? Aiyah.”', 'She stares. “How to fit, dear?”', '“Okay. I see already.”'] },
  cool: { long: ['She looks. “Long.”', 'Her eyes stay on you a moment.', '“Hm.”'], thick: ['“Thick,” she says.', 'Her hand doesn’t close.', 'She looks again.'], both: ['“Both.”', 'She looks, and says nothing.', '“All right.”'] },
};
const sizeKind = S => { const p = S.player, L = p.length >= 17, T = p.girth >= 13.5; return L && T ? 'both' : L ? 'long' : T ? 'thick' : ''; };
const sizeNote = (S, n) => { const k = sizeKind(S); return k && n.g === 'f' && SEEN[n.per] ? pick(SEEN[n.per][k]) : ''; };
const partnerSmaller = (S, n) => { const h = partnerOf(S, n); return !!(h && h.g === 'm' && h.length && S.player.length >= h.length + 2.5); };
const sizeOf = S => { const { length: l, girth: g } = S.player; return l >= 17 || (g >= 13.5 && l >= 12.5) ? 'big' : l <= 11.5 || (g <= 10 && l < 14) ? 'small' : 'mid'; };
function entered(S, n, x, act) {   // what she says as you push in; she breaks off a kiss to say it
  const size = sizeOf(S), p = S.player, one = act === 'anal' ? pick(BACKDOOR[size]) : size === 'big' && Math.random() < 0.3 ? pick(SHAPE[p.length >= 17 && (p.girth < 13.5 || Math.random() < 0.5) ? 'long' : 'thick']) : SIZED[n.per][['big', 'mid', 'small'].indexOf(size)];
  const k = ['long', 'thick', 'modest'].find(k => n.likes.includes(k) && PREFS[k].f(p, n)); if (k) { if (!n.known.includes(k)) n.known.push(k); x.partnerAro = Math.min(100, x.partnerAro + 6); }
  return `${x.act.mouth === 'kiss' ? 'She breaks the kiss. ' : ''}${one}${k ? ` It’s just what she likes: ${PREFS[k].label}.` : ''}`;
}
function strokeText(S, n, x, act, first) {
  const ride = POS[x.pos].role === 'bottom', who = first ? `${nm(n)}’s` : 'her';
  return pick(STROKE[x.beat][ride ? 'ride' : 'top']).replace('{c}', cockWord(S)).replace('{hole}', act === 'anal' ? 'ass' : `${wetWord(x)} pussy`).replace('{who}', who).replace('{She}', first ? nm(n) : 'She');
}
function strokeReact(S, n, x) {
  const hush = x.act.mouth === 'kiss' || x.spoke, b = x.beat, own = THRUST[n.per][Object.keys(PACES).indexOf(b)], l = [own, ...sayAs(MANNER_THRUST, n)[b]].filter(t => !(x.en || []).includes(t) && !(hush && t.includes('“'))); let t = '';
  if (l.length) { t = l.includes(own) && Math.random() < 0.6 ? own : pick(l); x.en = [t, ...(x.en || [])].slice(0, 14); }
  if (FAVE[n.per] === b && !n.knowStroke) { n.knowStroke = true; t += `${t ? ' ' : ''}You’ve found the way she likes it best.`; }
  if (/rough/.test(b) && NOISE[x.surf] && !(x.en || []).includes(NOISE[x.surf]) && Math.random() < 0.35) { x.en = [NOISE[x.surf], ...(x.en || [])].slice(0, 20); t += `${t ? ' ' : ''}${NOISE[x.surf]}`; } return t;
}

// ---------- right on the edge ----------
const EDGE = ['You’re right on the edge. One more thrust, one more touch, and that’s it.', 'It’s coming up from the base of your spine, and you’ve got about a second to decide.', 'Everything tightens. You’re about to come.'];
const RESIST = ['You bite the inside of your cheek, stop dead, and think about the rent. It passes, barely.', 'You squeeze your eyes shut and hold still until your pulse comes down.', 'You breathe out, long and slow, and drag yourself back from it.'], RESPITE = 5;   // resisting always works, and buys this many actions
const RESISTED = {
  minah: '“Hold it, hold it,” she whispers, grinning, and squeezes round you on purpose. “Hold it for me.” She laughs, loud',
  abg: '“Hold it, hold it,” she whispers, grinning, and squeezes round you on purpose. “Hold it for me.” She giggles',
  tai: '“Good. I’m not finished with you.” She doesn’t look away',
  church: 'She keeps very still for you, stroking your arm, until you nod. Her fingers find the cross at her throat',
  indo: 'She keeps very still for you, stroking your arm, until you nod. She looks down, then up',
  polite: '“Such restraint,” she says, and does her best to ruin it. She smiles, a little flushed',
  homely: 'She keeps very still for you, stroking your arm, until you nod. She laughs, warm and a bit shy',
  cool: 'She watches you fight it, and smiles, and waits. She waits', charming: '“Such restraint,” she says, and does her best to ruin it.', funny: '“Hold it, hold it,” she whispers, grinning, and squeezes round you on purpose. “Hold it for me.”', gentle: 'She keeps very still for you, stroking your arm, until you nod.', confident: '“Good. I’m not finished with you.”', mysterious: 'She watches you fight it, and smiles, and waits.' };

// ---------- when she's come more than once ----------
const EUPHORIC = 5;   // past this many she's somewhere else entirely
const ORDINAL = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const AGAIN = {
  minah: ['“Lagi? Okay, lagi.”', 'She’s already pulling you back.'],
  abg: ['“Again? Okay!”', 'She pulls you back in, grinning.'],
  tai: ['“Once more.”', 'She draws you back.'],
  church: ['“Again. Please.”', 'She holds on to you.'],
  indo: ['“Lagi, ya.”', 'Dia menarikmu kembali.'],
  polite: ['“Again, please.”', 'She pulls you closer.'],
  homely: ['“Again, dear.”', 'She pulls you back, smiling.'],
  cool: ['“Again. Now.”', 'She pulls you back without a word.'],
};
const RAPTURE = {
  minah: ['She’s laughing and shaking, and she doesn’t let go.', 'She’s shaking and laughing and holding on.', '“More. More.”'],
  abg: ['She’s shaking, and she pulls you closer.', 'She’s shaking and holding on.', '“More, more.”'],
  tai: ['She’s past words, and she keeps you there.', 'She’s past words, and still reaching for you.', '“More. Don’t stop.”'],
  church: ['She’s trembling, and her arms stay round you.', 'She’s trembling, and holding on.', '“More. Please.”'],
  indo: ['Dia gemetar, dan tidak melepaskanmu.', 'Dia gemetar, dan tetap memegangmu.', '“Lagi.”'],
  polite: ['She’s trembling, and she holds on.', 'She’s trembling, and still holding on.', '“More, still.”'],
  homely: ['She’s shaking, and she keeps hold of you.', 'She’s shaking, and holding on.', '“More, dear.”'],
  cool: ['She’s shaking, and she doesn’t let go.', 'She’s shaking, and still holding on.', '“More. Keep going.”'],
};
function spent(S, n, x, hush, reuse) {   // a line for how she is after several: one she hasn't used, or (reuse) any but the last
  const l = (x.orgasms.partner > EUPHORIC ? RAPTURE : AGAIN)[n.per], can = l.filter(t => !(hush && t.includes('“'))), fresh = can.filter(t => !(x.en || []).includes(t)), ok = fresh.length || !reuse ? fresh : can.filter(t => t !== x.lastSpent); if (!ok.length) return '';
  const aloud = speaks(n), fit = ok.filter(t => t.includes('“') === aloud), t = pick(fit.length ? fit : ok); x.lastSpent = t; x.en = [t, ...(x.en || [])].slice(0, 14); return t;
}

// ---------- squirting ----------
// n.squirt is rolled from 0 to 100, and from SQUIRTER up she does. You find out when it happens.
const SQUIRTER = 70;
const SPILL = { bed: 'The sheets are drenched.', sofa: 'The sofa cushions will never be the same.', chair: 'It drips off the edge of the chair.', counter: 'It runs along the worktop and down the cupboard doors.', shower: 'It joins the water going down the drain.', wall: 'It patters on the floor between your feet.', floor: 'There’s a puddle on the floor.', mirror: 'It streaks the bottom of the mirror.', tree: 'The bark runs dark with it.', grass: 'The grass is soaked.', toilet: 'It splashes across the tiles.', machine: 'It runs down the front of the washing machine.', bench: 'It drips through the slats of the bench.', deckchair: 'The canvas of the deckchair is dark with it.', table: 'It spreads across the table and drips off the edge.', bartop: 'It runs along the bar and drips off the edge.', booth: 'It pools in the dip of the seat.' };
const PRESSURE = ['Something’s building in her that’s different. Her stomach has gone tight, and she’s holding her breath.', 'She’s bearing down without meaning to, thighs rigid.', 'She goes up on her toes, clutching at you, and a high, thin moan starts and doesn’t stop.'];
const GUSH = {
  minah: { first: '“Alamak, was that me?” She stares, then laughs. “Lagi, lagi.”', then: ['She’s past words, still shaking.', 'She pulls you back in.', '“Lagi, sekarang.”'] },
  abg: { first: '“Oh my god, was that me?” She laughs. “Again!”', then: ['She’s past words.', 'She pulls you back.', '“Again lah.”'] },
  tai: { first: '“Well,” she says, looking down. “That was new.”', then: ['She’s past words, still reaching.', 'She draws you back to her.', '“Do that.”'] },
  church: { first: '“Oh,” she whispers. “Did I…?”', then: ['She’s past words, eyes shut.', 'She keeps hold of you.', '“Please.”'] },
  indo: { first: '“Aduh, itu aku?”', then: ['Dia tidak bisa bicara.', 'Dia menarikmu.', '“Sekali lagi.”'] },
  polite: { first: '“Oh. Was that me?”', then: ['She’s past words for a moment.', 'She pulls you back to her.', '“Again, now.”'] },
  homely: { first: '“Aiyah, was that me?”', then: ['She’s past words, and laughing.', 'She tugs you back, smiling.', '“Do again.”'] },
  cool: { first: '“That was me.”', then: ['She’s past words, holding on.', 'She draws you back without a word.', '“Do it.”'] },
};
const squirts = n => n.squirt >= SQUIRTER;
function squirtChance(S, n, x) {
  if (!squirts(n)) return 0; const a = x.act, finger = a.lh === 'finger' || a.rh === 'finger', inside = a.cock === 'vaginal' && ['deep', 'quickrough'].includes(x.pace);
  return Math.min(0.9, 0.4 + (finger ? 0.2 : inside ? 0.12 : a.mouth === 'oral' ? 0.08 : 0) + sexTier(S) * 0.05 + Math.min(0.2, (x.orgasms.partner - 1) * 0.05));
}
function gush(S, n, x) {   // where it goes depends on what's touching her, and on what she still has on
  const a = x.act, g = coverG(x.wear), ride = POS[x.pos].role === 'bottom', known = n.knowSquirt; x.squirts = (x.squirts || 0) + 1; n.knowSquirt = true;
  const how = g.lvl ? x.squirts > 1 ? pick([`She squirts again, into ${/s$/.test(g.item.s) ? g.item.s + ' that were' : 'a ' + g.item.s + ' that was'} sodden already.`, `It comes straight through her ${g.item.s} this time, as if they weren’t there.`.replace('they weren’t', /s$/.test(g.item.s) ? 'they weren’t' : 'it wasn’t')]) : `She squirts, and it soaks straight through her ${g.item.s} and down her legs.` : a.mouth === 'oral' ? pick(['She squirts over your tongue and your chin, and it runs down your neck.', 'She squirts right across your face, thighs clamped to your ears.']) : a.cock === 'vaginal' ? pick([`She squirts round your cock, hard enough to push you half out of her, and it runs down ${ride ? 'over your stomach' : 'both your thighs'}.`, 'Every thrust forces out another hot splash, until you’re both drenched.']) : a.cock === 'anal' ? 'She squirts with nothing even touching her there, in long, hot spurts.' : [a.lh, a.rh].some(h => h === 'finger' || h === 'rub') ? pick(['She squirts over your fingers, hot and sudden, right up your wrist.', 'She squirts into your palm, and it spills over and runs off your elbow.']) : 'She squirts in long, hot spurts, all down her own thighs.';
  const l = GUSH[n.per], t = known ? Math.random() < 0.12 ? l.then[2] : other(l.then.slice(0, 2), x.lastGush) : l.first; x.lastGush = t; if (known) x.dazed = 2;   // speechless for the rest of this turn and the next
   return `${how}${SPILL[x.surf] && Math.random() < 0.6 ? ' ' + SPILL[x.surf] : ''} ${a.cock === 'blow' && t.includes('“') ? 'She has to let go of you to speak. ' : ''}${t}`;
}
