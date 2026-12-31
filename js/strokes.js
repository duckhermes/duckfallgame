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
  minah: [['“Deep. Put your whole cock in.”', '“All the way in. Hold your cock there.”', '“Deep. I can take your whole cock.”'], ['“Fast. Fuck me like that.”', '“Quicker. Fuck me, don’t slow down.”', '“Fast. Keep fucking me.”'], ['“Slow, but fuck me hard.”', '“Slow, and put your weight into my pussy.”', '“Hard. Slow. Fuck me through it.”'], ['“Fuck me hard and fast. Don’t stop.”', '“Harder. Faster. Fuck me.”', '“Don’t go easy. Fuck me hard.”']],
  abg: [['“All of your cock. Oh my god.”', '“Deep. Keep your cock in me.”', '“All of your cock. Yes.”'], ['“Quicker. Fuck me. Don’t tease.”', '“Faster. Fuck me like that.”', '“Quick now. Don’t stop fucking me.”'], ['“Slow, and put your weight on my pussy.”', '“Slow and hard. Fuck me. Please.”', '“Heavy and slow. Yes.”'], ['“Don’t go easy. Fuck me faster, harder.”', '“Hard and fast. Fuck me now.”', '“More. Fuck me faster. Don’t stop.”']],
  tai: ['“All the way in. Fuck me.”', '“Fuck me faster. Don’t ease off.”', '“Slow, and fuck me hard.”', '“Fuck me harder. Faster.”'],
  church: ['“Deep. Oh God, your cock is so deep.”', '“Fuck me faster. Please.”', '“Slow, but don’t hold back. Fuck me.”', '“Fuck me harder. I can take it.”'],
  indo: ['“Dalam. Kontolmu. Ya, dalam.”', '“Cepat. Ewe aku.”', '“Pelan, tapi keras. Jangan berhenti.”', '“Ewe aku keras dan cepat.”'],
  polite: ['“Your cock is so deep. Keep it there.”', '“Quicker. Fuck me quicker.”', '“Slow, and fuck me firm.”', '“Fuck me harder. Don’t stop.”'],
  homely: ['“All of your cock. I can take it.”', '“Fuck me quicker. I’m ready.”', '“Slow, and fuck me. Don’t spare me.”', '“Fuck me hard and quick. Both.”'],
  cool: ['“Deep. All of it.”', '“Faster. Fuck me.”', '“Slow. Fuck me hard.”', '“Fuck me harder. Stay.”'],
};
const MANNER_THRUST = {
  minah: { deep: ['Her grin slips. What’s under it is want, and she laughs anyway.', 'A long moan slides out. She bites her lip and rocks down for more.', 'She goes quiet for one stroke, then laughs because she can’t help it.'], quick: ['She laughs, and it keeps turning into a moan.', 'She bounces with every thrust, hands on her breasts, laughing.', 'Every quick thrust knocks a laugh out of her, shorter each time.'], slowrough: ['She yelps, grins, and braces for another, laughing.', 'Her mouth falls open every time, and she laughs.', 'She jolts, swears, and asks for the next one with her hips.'], quickrough: ['She’s swearing and moaning in one breath, then laughing.', 'She wraps her legs round you and hangs on, laughing.', 'She’s loud and delighted and not trying to hide either.'] },
  abg: { deep: ['Her giggle dies. She stares at you, mouth open, and pulls you in.', 'A low sound slips out. She covers it with a grin and rocks down again.', 'She holds still for the last inch, then breathes out hard.'], quick: ['She tries to laugh and it comes out shaky.', 'She bounces to meet you, one hand over her mouth.', 'Her giggles break into short breaths and don’t come back.'], slowrough: ['She hisses, then grins, and lifts her hips for the next one.', 'Each slow push knocks a breath out of her.', 'She winces, pleased, and opens her knees wider.'], quickrough: ['She’s swearing in two languages and not slowing down.', 'She locks her ankles behind you and takes it.', 'She’s flushed and loud, and she pulls you in harder.'] },
  tai: { deep: ['She squeezes down on purpose, to see what your face does. She doesn’t look away', 'She arches to take the last inch. She doesn’t look away'], quick: ['She sets her heels and keeps pace. She doesn’t look away', 'She’s breathing through her teeth. She doesn’t look away'], slowrough: ['She shoves back just as hard. She doesn’t look away', 'Each one drags a groan out of her that she tried to keep to herself. She doesn’t look away'], quickrough: ['She’s snarling, sweat running down her back, taking every inch you give her. She doesn’t look away', 'Her legs give, and she locks them, and they give again. She doesn’t look away'] },
  church: { deep: ['She melts round you, sighing, warm and wet and soft. Her fingers find the cross at her throat', 'Her eyelids flutter each time you sink in. Her fingers find the cross at her throat'], quick: ['Small, helpless moans tumble out of her. Her fingers find the cross at her throat', 'Her cheeks are burning, and she’s stopped hiding them. Her fingers find the cross at her throat'], slowrough: ['She flinches with pleasure, and opens wider. Her fingers find the cross at her throat', 'She gasps, holds the gasp, and lets it go as a moan. Her fingers find the cross at her throat'], quickrough: ['She’s sobbing with pleasure, nodding, nodding, nodding. Her fingers find the cross at her throat', 'She can’t hold herself up any more. She doesn’t need to. Her fingers find the cross at her throat'] },
  indo: { deep: ['She breathes out slowly and opens for the last inch.', 'Her lashes flutter, and she says your name under her breath.'], quick: ['Short moans slip out between her teeth.', 'Her face is hot. She stops turning it away.'], slowrough: ['She tenses, then opens her knees wider for you.', 'She holds a gasp, then lets it out as a low moan.'], quickrough: ['She nods hard, eyes wet, asking without words.', 'Her arms give. She lets you hold her up.'] },
  polite: { deep: ['She lets out a slow breath and rolls her hips to take every inch of it. She smiles, a little flushed', 'Her toes curl each time you reach the end of her. She smiles, a little flushed'], quick: ['Her breath comes hot and short against your ear, in time with you. She smiles, a little flushed', 'Her lips are parted and wet, and she’s stopped pretending to smile. She smiles, a little flushed'], slowrough: ['Her breasts bounce with it, and she arches, ready for the next. She smiles, a little flushed', 'She grips the nearest thing and pushes back. She smiles, a little flushed'], quickrough: ['She’s stopped trying to be anything but loud. She smiles, a little flushed', 'Her head rolls, her hair flies, and she’s asking for it harder with her hips. She smiles, a little flushed'] },
  homely: { deep: ['She sighs, warm and open, and pulls your hips in with both hands.', 'Her eyes flutter shut. She laughs once, low, and takes the rest.'], quick: ['She moans, then laughs at herself, and the laugh breaks.', 'Her cheeks are red. She stops hiding her face.'], slowrough: ['She jolts, then spreads her knees and waits for the next.', 'A gasp turns into a moan she doesn’t bother to swallow.'], quickrough: ['She’s loud now, nodding, one hand fisted in the sheet.', 'Her arms give out. She laughs and lets you hold her up.'] },
  cool: { deep: ['A shudder travels slowly up her spine. She waits', 'She tightens round you and won’t let you leave. She waits'], quick: ['Her silence has turned into panting. She waits', 'Her fingers dig in, let go, and dig in again. She waits'], slowrough: ['Her eyes roll shut. She waits for the next one with her lips parted. She waits', 'A low sound escapes her, dark and pleased. She waits'], quickrough: ['She’s come apart entirely, and she’s pulling you deeper by the hips. She waits', 'She’s wordless and wild and wet down to her knees. She waits'] },   // wordless, by manner, so nobody repeats herself too soon
  charming: { deep: ['She lets out a slow breath and rolls her hips to take every inch of it.', 'Her toes curl each time you reach the end of her.'], quick: ['Her breath comes hot and short against your ear, in time with you.', 'Her lips are parted and wet, and she’s stopped pretending to smile.'], slowrough: ['Her breasts bounce with it, and she arches, ready for the next.', 'She grips the nearest thing and pushes back.'], quickrough: ['She’s stopped trying to be anything but loud.', 'Her head rolls, her hair flies, and she’s asking for it harder with her hips.'] },
  funny: { deep: ['Her grin slips, and what’s under it is pure want.', 'A long, low moan slides out of her, and she bites her lip and rocks down for more.'], quick: ['She’s laughing, and the laugh keeps turning into a moan.', 'She bounces with every thrust and loves it, her hands on her own breasts.'], slowrough: ['She yelps, grins, and braces for another.', 'Her mouth falls open every single time.'], quickrough: ['She’s swearing and moaning in one long breath.', 'She wraps her legs tight round you and hangs on for more.'] },
  gentle: { deep: ['She melts round you, sighing, warm and wet and soft.', 'Her eyelids flutter each time you sink in.'], quick: ['Small, helpless moans tumble out of her.', 'Her cheeks are burning, and she’s stopped hiding them.'], slowrough: ['She flinches with pleasure, and opens wider.', 'She gasps, holds the gasp, and lets it go as a moan.'], quickrough: ['She’s sobbing with pleasure, nodding, nodding, nodding.', 'She can’t hold herself up any more. She doesn’t need to.'] },
  confident: { deep: ['She squeezes down on purpose, to see what your face does.', 'She arches to take the last inch.'], quick: ['She sets her heels and keeps pace.', 'She’s breathing through her teeth.'], slowrough: ['She shoves back just as hard.', 'Each one drags a groan out of her that she tried to keep to herself.'], quickrough: ['She’s snarling, sweat running down her back, taking every inch you give her.', 'Her legs give, and she locks them, and they give again.'] },
  mysterious: { deep: ['A shudder travels slowly up her spine.', 'She tightens round you and won’t let you leave.'], quick: ['Her silence has turned into panting.', 'Her fingers dig in, let go, and dig in again.'], slowrough: ['Her eyes roll shut. She waits for the next one with her lips parted.', 'A low sound escapes her, dark and pleased.'], quickrough: ['She’s come apart entirely, and she’s pulling you deeper by the hips.', 'She’s wordless and wild and wet down to her knees.'] },
};
// The first time you push into her: a big, middling or small penis.
const SIZED = {
  minah: [['“So big. Slow. Let me take your cock.”', '“Slow. That’s a lot of cock.”', '“Give me a second. Your cock is so big.”'], ['“Mm. Your cock fits. Fuck me.”', '“That fits. Move. Fuck me.”', '“Nice. Don’t stop. Keep fucking me.”'], ['“Small. Then fuck me harder. Make me feel it.”', '“Small is fine. Fuck me properly.”', '“Modest. Make up for it. Fuck me hard.”']],
  abg: [['“Oh my god, your cock is so big. Wait.”', '“Slow. Too big. Let me open for it.”', '“Give me time. That’s a lot of cock.”'], ['“Okay. Your cock feels good. Move.”', '“It fits. Fuck me. Move.”', '“I like this cock. Don’t stop.”'], ['“Small. Never mind. Fuck me harder.”', '“Small. Then fuck me harder.”', '“Not big. Then fuck me well.”']],
  tai: ['“That’s a great deal of cock. Slowly.”', '“Mm. Your cock fits. Move.”', '“Modest. Fuck me hard enough to make up for it.”'],
  church: ['“Oh. Your cock is a lot. Slowly, please.”', '“Your cock feels right. Please move.”', '“It’s small. Go gently, and don’t stop.”'],
  indo: ['“Aduh, kontolmu besar sekali. Pelan-pelan.”', '“Pas. Kontolmu enak. Gerak.”', '“Kecil, ya? Tidak apa. Ewe aku lebih keras.”'],
  polite: ['“Goodness. Give me a moment to take your cock.”', '“Your cock sits well. Please move.”', '“Modest is fine. Fuck me thoroughly.”'],
  homely: ['“That’s a lot of cock. Ease in, dear.”', '“Mm. Your cock fits. Stay in me and move.”', '“Not much cock. Then fuck me with what you’ve got.”'],
  cool: ['“Big cock. Slow.”', '“Good. Fuck me.”', '“Small cock. Fuck me hard. Make it count.”'],
};
const SHAPE = {   // now and then, about the length or the thickness in particular
  long: ['“You just keep going,” she gasps. “How is there more?”', 'You’re still not all the way in when you feel the end of her. She shudders and tells you to stay there.'], thick: ['“You’re so thick,” she groans, thighs trembling. “Let me— just let me get used to it.”', 'She stretches round you, tight as a fist, and makes a long, unsteady sound.'],
};
const BACKDOOR = { big: ['“Slowly,” she says, “there’s a lot of you,” and breathes out, and lets you.', 'She takes you a little at a time, hissing through her teeth, then nods for more.'], mid: ['“Easy,” she says. “Easy. There. Now you can move.”', 'She goes rigid, breathes, and softens round you.'], small: ['“Oh, that’s perfect for that,” she says, pleasantly surprised.', 'She takes you without much trouble, and looks intrigued.'] };

// When she feels how big you are: pressing against her, or when the clothes come off. long, thick, both.
const SEEN = {
  minah: { long: ['“So long,” she breathes, looking at your cock, and looks again.', 'She feels the length of your cock and laughs, startled. “Wow.”', '“You hid this cock all this time?”'], thick: ['“So thick,” she says, eyes on your cock.', 'She wraps her hand round you and can’t close it. “Gila.”', '“That cock is thick.”'], both: ['“Alamak. Long AND thick?” She stares.', 'She laughs, nervous. “How am I fitting that cock?”', '“Okay. Okay. I see it. Wow.”'] },
  abg: { long: ['“Oh my god, so long,” she whispers.', 'She looks down and her eyes go wide. “Wah.”', '“You never told me your cock was like this.”'], thick: ['“So thick,” she says, staring at your cock.', 'She tries to close her hand and giggles. “I can’t close my hand.”', '“Damn, your cock is thick.”'], both: ['“Oh my god. Both?”', 'She stares at your cock. “How.”', '“I’ve never seen a cock like this.”'] },
  tai: { long: ['“Well,” she says. “That’s a lot of length.”', 'She looks, unhurried, and raises an eyebrow.', '“I see. Noted.”'], thick: ['“Thick,” she says. “Good.”', 'Her hand doesn’t quite close. She notices.', '“Mm.”'], both: ['“Both,” she says. “Noted.”', 'She looks for a long moment. “All right.”', '“That’s generous.”'] },
  church: { long: ['“Oh,” she whispers, and looks away, then back.', 'She flushes. “I didn’t expect…”', 'Her breath catches.'], thick: ['“It’s so…” She doesn’t finish.', 'She covers her mouth.', '“Oh. Oh my.”'], both: ['“Lord,” she whispers.', 'She stares, and forgets to look away.', '“I shouldn’t look.” She looks.'] },
  indo: { long: ['“Panjang sekali,” she whispers.', 'She looks, then laughs under her breath. “Aduh.”', '“Kamu sembunyikan ini?”'], thick: ['“Besar,” she says. “Tebal.”', 'Her hand won’t close around you.', '“Aduh.”'], both: ['“Panjang dan tebal?”', 'She stares. “Ya ampun.”', '“Bagaimana ini muat?”'] },
  polite: { long: ['“Oh,” she says. “That’s rather long.”', 'She looks, and colours.', '“I see. Goodness.”'], thick: ['“And thick,” she says quietly.', 'Her hand doesn’t close around you.', '“Goodness.”'], both: ['“Both,” she says. “Well.”', 'She looks for a moment longer than she means to.', '“That’s quite something.”'] },
  homely: { long: ['“Aiyah, so long,” she says.', 'She looks and laughs, flustered.', '“You hid this cock?”'], thick: ['“It’s a thick one,” she says.', 'She tries to close her hand and laughs. “Aiyah.”', '“Wah.”'], both: ['“Long and thick? Aiyah. Look at that cock.”', 'She stares. “How is that going to fit, dear?”', '“Okay. I see it now.”'] },
  cool: { long: ['She looks. “Long.”', 'Her eyes stay on you a moment.', '“Hm.”'], thick: ['“Thick,” she says.', 'Her fingers don’t meet around you.', 'She looks again.'], both: ['“Both.”', 'She looks, and says nothing.', '“All right.”'] },
};
const sizeKind = S => { const p = S.player, L = p.length >= 17, T = p.girth >= 13.5; return L && T ? 'both' : L ? 'long' : T ? 'thick' : ''; };
const sizeNote = (S, n) => { const k = sizeKind(S); return k && n.g === 'f' && SEEN[n.per] ? pick(SEEN[n.per][k]) : ''; };
const partnerSmaller = (S, n) => { const h = partnerOf(S, n); return !!(h && h.g === 'm' && h.length && S.player.length >= h.length + 2.5); };
const sizeOf = S => { const { length: l, girth: g } = S.player; return l >= 17 || (g >= 13.5 && l >= 12.5) ? 'big' : l <= 11.5 || (g <= 10 && l < 14) ? 'small' : 'mid'; };
function entered(S, n, x, act) {   // what she says as you push in; she breaks off a kiss to say it
  const size = sizeOf(S), p = S.player, one = act === 'anal' ? pick(BACKDOOR[size]) : size === 'big' && Math.random() < 0.3 ? pick(SHAPE[p.length >= 17 && (p.girth < 13.5 || Math.random() < 0.5) ? 'long' : 'thick']) : said(SIZED[n.per][['big', 'mid', 'small'].indexOf(size)]);
  const k = ['long', 'thick', 'modest'].find(k => n.likes.includes(k) && PREFS[k].f(p, n)); if (k) { if (!n.known.includes(k)) n.known.push(k); x.partnerAro = Math.min(100, x.partnerAro + 6); }
  return `${x.act.mouth === 'kiss' ? 'She breaks the kiss. ' : ''}${one}${k ? ` It’s just what she likes: ${PREFS[k].label}.` : ''}`;
}
const POSE_STROKE = {   // motion that belongs to the pose, so a seated or sideways position does not borrow cowgirl
  lotus: ['{She} stays wrapped round you and rocks, your {c} kept deep in her {hole}', 'You hold her hips and grind up into her {hole}, neither of you lifting away'],
  scissor: ['You thrust into her {hole} along the angle of her locked legs, your {c} sliding deep', '{She} grinds on your {c}, legs still scissored through yours'],
  squatwall: ['{She} stays bent forward and rocks back onto your {c}, taking it into her {hole}', 'You hold her hips and thrust up into her {hole} while the wall takes your weight'],
  lapback: ['{She} faces away in your lap and rolls back onto your {c}, taking it into her {hole}', 'You hold her waist and thrust up into her {hole} while she sits back on you'],
  lap: ['{She} rises in your lap and sinks again, your {c} filling her {hole}', 'You hold her close and thrust up into her {hole} while she faces you'],
  sides: ['You stay on your sides and thrust into her {hole}, your {c} moving in short, close strokes', '{She} rolls her hips on your {c}, face to face with you'],
  spoon: ['You stay behind her and thrust into her {hole}, your {c} moving while her back stays on your chest', '{She} pushes back onto your {c}, still held against you'],
  edge: ['You stay standing and thrust into her {hole} while she sits on the edge, your {c} going deep', '{She} pulls you in with her heels and takes your {c} where she sits'],
  lifted: ['You lift her and let her down onto your {c}, filling her {hole} while her feet stay off the floor', '{She} clings on and takes your {c} as you lift her'],
  carry: ['You hold her up facing the wall and thrust into her {hole}, your {c} moving while her feet stay off the floor', '{She} pushes back onto your {c}, held up against you'],
  prone: ['You stay stretched along her back and thrust into her {hole}, your {c} moving in close strokes', '{She} lifts her hips a fraction and takes your {c}'],
  kneelwall: ['You stay behind her while she kneels at the wall and thrust into her {hole}', '{She} pushes back onto your {c}, palms on the wall'],
  squat: ['{She} stays on her feet over you and drops onto your {c}, taking it into her {hole}', 'You thrust up into her {hole} as she squats and rises'],
  cowgirl: ['{She} sits astride you and sinks onto your {c}, taking it into her {hole}', 'You hold her hips while she rides you, your {c} moving in her {hole}'],
  rcow: ['{She} faces your feet and rides your {c}, taking it into her {hole} with her back to you', 'You hold her hips from behind while she sinks onto your {c}'],
  lapside: ['{She} stays sideways across your lap and takes your {c} into her {hole}', 'You rock up into her {hole} while she sits across your thighs'],
  leanride: ['{She} leans back on her hands and takes your {c} into her {hole}', 'You thrust up into her {hole} while she rides you, braced on her hands'],
  chairback: ['You stay behind her while she sits facing away and thrust into her {hole}', '{She} rolls her hips back onto your {c} where she sits'],
  bent: ['You hold her hips and thrust into her {hole} while she stays bent over', '{She} pushes back onto your {c}, still bent forward'],
  wheel: ['You hold her thighs up and thrust into her {hole}, your {c} moving while her hands stay down', '{She} tries to push back, and your hands set how deep your {c} goes'],
  nelson: ['You hold her folded legs open and thrust into her {hole}', '{She} can’t close her legs, and takes your {c} where you hold her'],
  piled: ['You fold over her tipped hips and thrust down into her {hole}', '{She} takes your {c} from above, hips tipped up'],
  butterfly: ['You stay between her open knees and thrust into her {hole}, her feet together', '{She} rocks in that open angle and takes your {c}'],
  wallface: ['You stay pressed to her back and thrust into her {hole} while her palms stay on the wall', '{She} pushes her hips back onto your {c}, facing the wall'],
  kneelride: ['{She} stays kneeling astride you and sinks onto your {c}, taking it into her {hole}', 'You thrust up into her {hole} while she kneels over you'],
  mission: ['You stay between her legs and thrust into her {hole}', '{She} wraps her legs round you and takes your {c}'],
  doggy: ['You stay behind her on her hands and knees and thrust into her {hole}', '{She} pushes her hips back onto your {c}'],
  standing: ['You stay face to face and thrust into her {hole} while she stands against you', '{She} hooks a leg round you and takes your {c}'],
  behind: ['You stay behind her and thrust into her {hole} while she braces', '{She} pushes back onto your {c}, her back to you'],
  press: ['You keep your weight on her and thrust into her {hole}, her knees folded up', '{She} takes your {c} deep, folded open under you'],
  ankles: ['You thrust into her {hole} with her ankles on your shoulders', '{She} holds your arms and takes your {c} at that angle'],
  low: ['You stay behind her, her hips high, and thrust into her {hole}', '{She} pushes back onto your {c}, chest down'],
  pinned: ['You keep her wrists pinned and thrust into her {hole}', '{She} hooks a knee round you and takes your {c}'],
  leg: ['You thrust up into her {hole} while her leg stays hooked over your hip', '{She} balances and takes your {c}'],
};
function strokeText(S, n, x, act, first) {
  const ride = POS[x.pos].role === 'bottom', who = first ? `${nm(n)}’s` : 'her', bank = POSE_STROKE[x.pos] || STROKE[x.beat][ride ? 'ride' : 'top'];
  return pick(bank).replace('{c}', cockWord(S)).replace('{hole}', act === 'anal' ? 'ass' : `${wetWord(x)} pussy`).replace('{who}', who).replace('{She}', first ? nm(n) : 'She');
}
function strokeReact(S, n, x) {
  const hush = x.act.mouth === 'kiss' || x.spoke, b = x.beat, bank = n.main && typeof MAIN_THRUST !== 'undefined' && MAIN_THRUST[n.main] ? MAIN_THRUST[n.main] : THRUST[n.per], owns = [].concat(bank[Object.keys(PACES).indexOf(b)]), own = pick(owns), l = [...owns, ...sayAs(MANNER_THRUST, n)[b]].filter(t => !(x.en || []).includes(t) && !(hush && t.includes('“'))); let t = '';
  if (l.length) { t = l.includes(own) && Math.random() < 0.6 ? own : pick(l); x.en = [t, ...(x.en || [])].slice(0, 48); }
  const poseLine = typeof POSE_SAY !== 'undefined' && POSE_SAY[x.pos] && POSE_SAY[x.pos][n.per] && Math.random() < 0.4 ? pick(POSE_SAY[x.pos][n.per].filter(line => !(x.en || []).includes(line) && !(hush && line.includes('“')) && (POS[x.pos].face || !/see you|Look at me|facing you/.test(line)))) : '';
  if (poseLine) { t += `${t ? ' ' : ''}${poseLine}`; x.en = [poseLine, ...(x.en || [])].slice(0, 48); }
  if (FAVE[n.per] === b && !n.knowStroke) { n.knowStroke = true; t += `${t ? ' ' : ''}You’ve found the way she likes it best.`; }
  if (/rough/.test(b) && NOISE[x.surf] && !(x.en || []).includes(NOISE[x.surf]) && Math.random() < 0.35) { x.en = [NOISE[x.surf], ...(x.en || [])].slice(0, 48); t += `${t ? ' ' : ''}${NOISE[x.surf]}`; } return t;
}

// ---------- right on the edge ----------
const EDGE = ['You’re right on the edge. One more thrust, one more touch, and that’s it.', 'It’s coming up from the base of your spine, and you’ve got about a second to decide.', 'Everything tightens. You’re about to come.'];
const RESIST = ['You bite the inside of your cheek, stop dead, and think about the rent. It passes, barely.', 'You squeeze your eyes shut and hold still until your pulse comes down.', 'You breathe out, long and slow, and drag yourself back from it.'], RESPITE = 5;   // resisting always works, and buys this many actions
const RESISTED = {
  minah: ['“Hold it,” she whispers, squeezing on purpose. “Hold it for me.”', '“Don’t finish yet,” she whispers. “Wait.”', 'She goes still. “Hold. Please.”'],
  abg: ['“Tahan,” she whispers, squeezing. “Hold. Hold.”', '“Not yet,” she whispers. “Wait for me.”', 'She stops moving. “Hold.”'],
  tai: '“Good. I’m not finished with you.” She doesn’t look away',
  church: 'She keeps very still for you, stroking your arm, until you nod. Her fingers find the cross at her throat',
  indo: 'She goes quiet, stroking your arm, and waits for you to nod.',
  polite: '“Such restraint,” she says, and does her best to ruin it. She smiles, a little flushed',
  homely: 'She goes still under you, patting your back, and waits.',
  cool: 'She watches you fight it, and smiles, and waits. She waits', charming: '“Such restraint,” she says, and does her best to ruin it.', funny: '“Hold it, hold it,” she whispers, grinning, and squeezes round you on purpose. “Hold it for me.”', gentle: 'She keeps very still for you, stroking your arm, until you nod.', confident: '“Good. I’m not finished with you.”', mysterious: 'She watches you fight it, and smiles, and waits.' };

// ---------- when she's come more than once ----------
const EUPHORIC = 5;   // past this many she's somewhere else entirely
const ORDINAL = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const AGAIN = {
  minah: ['“Lagi? Okay, lagi.”', 'She’s already pulling you back.', '“Don’t stop. I’m not done.”'],
  abg: ['“Again? Okay!”', 'She pulls you back in, grinning.', '“More. Don’t stop yet.”'],
  tai: ['“Once more.”', 'She draws you back.'],
  church: ['“Again. Please.”', 'She holds on to you.'],
  indo: ['“Lagi, ya.”', 'She pulls you back to her.'],
  polite: ['“May I have another?”', 'She pulls you closer, still smiling.'],
  homely: ['“Again, dear.”', 'She pulls you back, smiling.'],
  cool: ['“Again. Now.”', 'She pulls you back without a word.'],
};
const RAPTURE = {
  minah: ['She’s laughing and shaking, and she doesn’t let go.', 'She’s shaking and laughing and holding on.', '“More. More.”'],
  abg: ['She’s shaking, and she pulls you closer.', 'She clings, still trembling, and won’t let you slip out.', '“Lagi. Lagi.”'],
  tai: ['She’s past words, and she keeps you there.', 'She’s past words, and still reaching for you.', '“More. Don’t stop.”'],
  church: ['She’s trembling, and her arms stay round you.', 'She’s trembling, and holding on.', '“More. Please.”'],
  indo: ['She’s trembling, and she doesn’t let go of you.', 'She’s trembling, and she keeps hold of you.', '“Lagi.”'],
  polite: ['She’s trembling, and she holds on.', 'Her breath shakes, and she keeps you close.', '“More, still.”'],
  homely: ['She’s shaking, and she keeps hold of you.', 'She holds your wrist against her and trembles through it.', '“Again. I’m not finished.”'],
  cool: ['She shakes once, hard, and keeps you inside her.', 'Her arms stay locked. She isn’t done trembling.', '“More. Keep going.”'],
};
function spent(S, n, x, hush, reuse) {   // a line for how she is after several: one she hasn't used, or (reuse) any but the last
  const l = (x.orgasms.partner > EUPHORIC ? RAPTURE : AGAIN)[n.per], can = l.filter(t => !(hush && t.includes('“'))), fresh = can.filter(t => !(x.en || []).includes(t)), ok = fresh.length || !reuse ? fresh : can.filter(t => t !== x.lastSpent); if (!ok.length) return '';
  const aloud = speaks(n), fit = ok.filter(t => t.includes('“') === aloud), t = pick(fit.length ? fit : ok); x.lastSpent = t; x.en = [t, ...(x.en || [])].slice(0, 48); return t;
}

// ---------- squirting ----------
// n.squirt is rolled from 0 to 100, and from SQUIRTER up she does. You find out when it happens.
const SQUIRTER = 70;
const SPILL = { bed: 'The sheets are drenched.', sofa: 'The sofa cushions will never be the same.', chair: 'It drips off the edge of the chair.', counter: 'It runs along the worktop and down the cupboard doors.', shower: 'It joins the water going down the drain.', wall: 'It patters on the floor between your feet.', floor: 'There’s a puddle on the floor.', mirror: 'It streaks the bottom of the mirror.', tree: 'The bark runs dark with it.', grass: 'The grass is soaked.', toilet: 'It splashes across the tiles.', machine: 'It runs down the front of the washing machine.', bench: 'It drips through the slats of the bench.', deckchair: 'The canvas of the deckchair is dark with it.', table: 'It spreads across the table and drips off the edge.', bartop: 'It runs along the bar and drips off the edge.', booth: 'It pools in the dip of the seat.' };
const PRESSURE = ['Something’s building in her that’s different. Her stomach has gone tight, and she’s holding her breath.', 'She’s bearing down without meaning to, thighs rigid.', 'She goes up on her toes, clutching at you, and a high, thin moan starts and doesn’t stop.'];   // the last one is only for when she can stand
const GUSH = {
  minah: { first: ['“Alamak, was that me?” She stares, then laughs. “Lagi, lagi.”', 'She stares, then laughs. “Don’t look so shocked.”', '“Wah. Okay. Again.”'], then: ['She’s past words, still shaking.', 'She pulls you back in.', '“Lagi, sekarang.”'] },
  abg: { first: ['“Oh my god, was that me?” She laughs. “Again!”', 'She covers her face, then laughs. “Again.”', '“Okay. That happened. Again please.”'], then: ['She’s past words.', 'She tugs you back in, grinning.', '“Again.”'] },
  tai: { first: '“Well,” she says, looking down. “That was new.”', then: ['She’s past words, still reaching.', 'She draws you back to her.', '“Do that.”'] },
  church: { first: '“Oh,” she whispers. “Did I…?”', then: ['She’s past words, eyes shut.', 'She keeps hold of you.', '“Please.”'] },
  indo: { first: '“Aduh, itu aku?”', then: ['She can’t speak.', 'She draws you back against her.', '“Sekali lagi.”'] },
  polite: { first: '“Oh. Was that me?”', then: ['She’s past words for a moment.', 'She draws you back in, smiling.', '“Again, now.”'] },
  homely: { first: '“Aiyah, was that me?”', then: ['She’s past words, and laughing.', 'She tugs you back, smiling.', '“Stay close.”'] },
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
  const l = GUSH[n.per], t = known ? Math.random() < 0.12 ? l.then[2] : other(l.then.slice(0, 2), x.lastGush) : said(l.first); x.lastGush = t; if (known) x.dazed = 2;   // speechless for the rest of this turn and the next
   return `${how}${SPILL[x.surf] && Math.random() < 0.6 ? ' ' + SPILL[x.surf] : ''} ${a.cock === 'blow' && t.includes('“') ? 'She has to let go of you to speak. ' : ''}${t}`;
}
