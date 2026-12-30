// The battle before the battle: your hands on her, still dressed. Three meters move: her arousal, her embarrassment, and your own arousal.
// She melts at the top of the first, loses her nerve at the top of the second, and at the top of the third it's you who has to stop.
// Also what she says when there's nobody else about, which is always so in the lift and the toilets.

// ---------- nobody else here ----------
// By manner. yes: in the lift, then anywhere empty. alt: somewhere safer. home: nowhere public. {risk} is what might happen.
const ALONE = {
  minah: { lift: ['“Lift?” Her eyes light up. “Yes. Quick, before someone calls it.”', 'She hits every floor, shrugs, and pulls you in, laughing.'], yes: ['“No one here. Literally no one. Quick!” She laughs.', 'She checks both ways, finds nobody, and pulls you in.'], alt: ['“{risk}, and my face is guilty. Come, plan B.” She laughs.'], home: ['“Here? I cannot keep quiet with you. Private. Now.”'] },
  abg: { lift: ['“Lift only us?” Her eyes light up. “Quick, before it stops.”', 'She hits a few floors, grins, and pulls you in by the belt.'], yes: ['“Empty. Completely empty. Come.”', 'She checks the corridor, then pulls you in by the belt.'], alt: ['“{risk}. My face will give us away. Plan B.”'], home: ['“Out here I’ll be loud. Your place. Now.”'] },
  tai: { lift: ['She flips the stop switch without looking at it, and starts on your belt. “Problem?” She doesn’t look away', '“Here’s fine,” she says, with her back to the doors. She doesn’t look away'], yes: ['She takes one look round, sees nobody, nods, and starts on your belt. She doesn’t look away', '“Nobody’s using it,” she says. “So we are.” She doesn’t look away'], alt: ['“{risk},” she says. “I don’t like being interrupted. This way.” She doesn’t look away'], home: ['“Not here. I want your full attention, and a door that locks.” She doesn’t look away'] },
  church: { lift: ['She watches the numbers change, and her breath quickens. “It might stop,” she says. She doesn’t sound as if she minds. Her fingers find the cross at her throat', 'She’s trembling, and she’s the one who holds down the button that keeps the doors shut. “Yes. Here. Before I think about it.” Her fingers find the cross at her throat'], yes: ['“It’s just us,” she says, as if she needed to hear it. Then she lifts your hand to her waist. Her fingers find the cross at her throat', 'She listens for a moment. It’s quiet. “Yes,” she says. “Here.” Her fingers find the cross at her throat'], alt: ['She shakes her head, blushing, but keeps hold of your hand. “{risk}. Somewhere safer? Please?” Her fingers find the cross at her throat'], home: ['“I couldn’t. I’d be listening for somebody the whole time.” She leans her forehead on your arm. “Take me home?” Her fingers find the cross at her throat'] },
  indo: { lift: ['Dia melihat angka lantai. “Bisa berhenti,” katanya. Dia tidak terdengar takut.', 'Tangannya gemetar, tapi dia yang menahan pintu. “Ya. Di sini.”'], yes: ['“Cuma kita,” katanya, dan menaruh tanganmu di pinggangnya.', 'Dia mendengarkan. Sepi. “Ya. Di sini.”'], alt: ['Dia menggeleng, merah. “{risk}. Tempat yang lebih aman?”'], home: ['“Aku akan mendengar terus,” katanya. “Antar aku pulang?”'] },
  polite: { lift: ['She presses the button for the top floor, and then the one for the bottom. “That’s a few minutes,” she says, and starts on your buttons instead. She smiles, a little flushed', 'She leans back against the handrail and crooks a finger. “Nobody’s called it yet,” she says. She smiles, a little flushed'], yes: ['She looks round at nobody at all, then back at you, and her smile turns wicked. “All ours.” She smiles, a little flushed', 'She slips one button undone. “It’d be a shame to waste the quiet.” She smiles, a little flushed'], alt: ['“{risk},” she says. “I know somewhere better.” She smiles, a little flushed'], home: ['“Here? I’m flattered, and no. I want a door that locks.” She smiles, a little flushed'] },
  homely: { lift: ['She watches the floors tick by, smiling. “It might stop. Let it.”', 'She holds the door button. “Yes. Here, while it’s just us.”'], yes: ['“Nobody about,” she says, and puts your hand on her hip.', 'She listens. Quiet. “Yes. Here.”'], alt: ['She shakes her head, still holding on. “{risk}. Somewhere with a door?”'], home: ['“I’d hear every footstep,” she says. “Walk me home.”'] },
  cool: { lift: ['She says nothing. She presses the stop button, the hum dies away, and she turns to you. She waits', 'She backs into the corner of the lift, and beckons. She waits'], yes: ['She lets the quiet settle, backs up a step, and beckons. She waits', 'She draws you further in, to where the shadows are. She waits'], alt: ['She stops and listens, then shakes her head once, and tips it towards somewhere darker. She waits'], home: ['She puts a finger to your lips. “Not in passing,” she says. She waits'] },
  charming: { lift: ['She presses the button for the top floor, and then the one for the bottom. “That’s a few minutes,” she says, and starts on your buttons instead.', 'She leans back against the handrail and crooks a finger. “Nobody’s called it yet,” she says.'], yes: ['She looks round at nobody at all, then back at you, and her smile turns wicked. “All ours.”', 'She slips one button undone. “It’d be a shame to waste the quiet.”'], alt: ['“{risk},” she says. “I know somewhere better.”'], home: ['“Here? I’m flattered, and no. I want a door that locks.”'] },
  funny: { lift: ['“In the lift?” Her eyes light up. “Oh, yes. Quick, before anybody calls it.”', 'She hits the button for every floor, shrugs, and pulls you in by the belt.'], yes: ['“There’s no one here. There is literally no one here. Quick!”', 'She checks left, checks right, finds nobody, and pulls you in by the belt.'], alt: ['“{risk}, and I’ve got a very guilty face. Come on, plan B.”'], home: ['“Here? I’d never be able to keep quiet with you. Somewhere private. Now.”'] },
  gentle: { lift: ['She watches the numbers change, and her breath quickens. “It might stop,” she says. She doesn’t sound as if she minds.', 'She’s trembling, and she’s the one who holds down the button that keeps the doors shut. “Yes. Here. Before I think about it.”'], yes: ['“It’s just us,” she says, as if she needed to hear it. Then she lifts your hand to her waist.', 'She listens for a moment. It’s quiet. “Yes,” she says. “Here.”'], alt: ['She shakes her head, blushing, but keeps hold of your hand. “{risk}. Somewhere safer? Please?”'], home: ['“I couldn’t. I’d be listening for somebody the whole time.” She leans her forehead on your arm. “Take me home?”'] },
  confident: { lift: ['She flips the stop switch without looking at it, and starts on your belt. “Problem?”', '“Here’s fine,” she says, with her back to the doors.'], yes: ['She takes one look round, sees nobody, nods, and starts on your belt.', '“Nobody’s using it,” she says. “So we are.”'], alt: ['“{risk},” she says. “I don’t like being interrupted. This way.”'], home: ['“Not here. I want your full attention, and a door that locks.”'] },
  mysterious: { lift: ['She says nothing. She presses the stop button, the hum dies away, and she turns to you.', 'She backs into the corner of the lift, and beckons.'], yes: ['She lets the quiet settle, backs up a step, and beckons.', 'She draws you further in, to where the shadows are.'], alt: ['She stops and listens, then shakes her head once, and tips it towards somewhere darker.'], home: ['She puts a finger to your lips. “Not in passing,” she says.'] },
};
const EDGY = { lift: ['She keeps one eye on the numbers over the doors.', '“If this stops at a floor,” she whispers, and doesn’t finish.'], any: ['She goes still at a sound, decides it’s nothing, and breathes out.', '“What if somebody comes in?” she whispers. She doesn’t step back.'] };
const alone = (S, n) => !onlookers(S, n).length, inLift = S => S.convo.where === 'lift';
function placeLine(S, n, key) {   // key: yes, alt or home
  const v = P[n.per].vibe; if (!alone(S, n)) return pick(sayAs(PLACE_TALK, n)[key]); const l = sayAs(ALONE, n)[key === 'yes' && inLift(S) ? 'lift' : key]; return pick(l).replace('{risk}', inLift(S) ? 'The doors could open any second' : 'Somebody could wander in');
}
const nerves = (S, n) => alone(S, n) ? [...EDGY[inLift(S) ? 'lift' : 'any'], ...sayAs(NERVES, n).filter(t => !/who’s about|over your shoulder/.test(t))] : sayAs(NERVES, n);
const odd = (S, n) => ['lift', 'toilet'].includes(S.convo.where) ? /corridor|nearest corner|who saw|who’s watching/ : alone(S, n) ? /who saw|who’s watching/ : null;   // lines that would make no sense here

// ---------- your moves ----------
const TOUCH = { ass: 'Her ass', breasts: 'Her breasts', between: 'Between her legs', neck: 'Kiss her neck', kiss: 'Kiss her', press: 'Press against her', under: 'Under her clothes', spank: 'Spank her', light: 'Touch her lightly' };
const TOLL = { ass: 6, breasts: 7, between: 6, neck: 6, kiss: 8, press: 15, under: 10, spank: 5 };   // what each does to you
const THROAT = [['You kiss the side of her neck, just under the ear.', 'You put your mouth to her throat, and feel her swallow.'], ['You work your way down her neck, and stop where her pulse is.', 'You use your teeth on her neck, a very little.'], ['You suck at her throat while she claws at your shirt.', 'You bite down where her neck meets her shoulder, and her whole body jerks.']];
// Every woman has one place she can't bear, and gets used to anything done over and over. Changing what you do builds it faster.
const weakSpot = n => { const l = ['ass', 'breasts', 'between', 'neck', 'press', ...(masochist(n) ? ['spank', 'spank'] : [])]; return l[Math.floor(hash(n.id, n.first, 'spot') * l.length)]; };
function flow(S, n, kind, side) {   // side: pressing against her from the other way round counts as a change
  const c = S.convo, same = c.last === kind && (!side || side === c.lastSide), hit = weakSpot(n) === kind; c.rep = same ? (c.rep || 1) + 1 : 1; c.run = same ? 0 : (c.run || 0) + 1; c.last = kind; c.lastSide = side; c.hit = hit && !n.knowSpot; if (hit) n.knowSpot = true;
  return (c.play ? 0.38 : 1) * [1, 0.7, 0.45][Math.min(c.rep, 3) - 1] * (1 + Math.min(0.24, c.run * 0.06)) * (hit ? 1.4 : 1);
}
const flowSaid = c => c.hit ? 'You’ve found the place she can’t bear. She couldn’t hide it if she tried.' : c.rep >= 3 ? 'It’s doing less for her each time.' : '';

// ---------- her moves ----------
const HERS = {
  neck: [8, ['She finds your neck with her mouth and sucks, hard enough to leave something.', 'Her teeth close on your earlobe.', 'She kisses along your jaw, slowly, and breathes in your ear.']],
  grind: [12, ['She works her thigh between yours and presses up.', 'Her hips start to move against you, in no doubt about what they’re after.', 'She grinds on the front of your {jeans} until you have to hold on to her.']],
  cock: [17, ['Her hand slides down your stomach and closes on you through your {jeans}.', 'She squeezes your cock through your {jeans}, and watches what it does to your face.', 'She rubs you with the flat of her palm, up and down, not hurrying.']],
  guide: [2, ['She takes your wrist and moves your hand half an inch, to where it’s better.', 'She puts her hand over yours and shows you how hard.']],
  pin: [5, ['She catches your wrist and pins it to her hip. That’s one thing you won’t be doing for a moment.', 'She takes both your wrists and holds them behind your back, just long enough to make her point.']],
};
const BEHIND = ['She rolls her ass back against you, slowly, and then not slowly.', 'She reaches behind her, gets a hand on your hip, and pulls you in harder.', 'She arches, and grinds back on you until you have to hold on to her.'];   // when you're the one behind her
function answersBack(S, n) {   // she gives as good as she gets, more so as she warms up, and if she likes to lead
  const c = S.convo, st = stageOf(n.aro); c.pinned = ''; if (c.last === 'let') return ''; if (Math.random() > 0.22 + st * 0.14 + n.dom / 400) return '';
  const k = weighted([['neck', 1], ['grind', 0.6 + st], ['cock', PRIM.includes(n.per) && n.aro < 80 ? 0 : st * 1.1], ['guide', 0.8], ['pin', n.dom >= 55 && !pliable(S, n) && !['kiss', 'neck', 'press'].includes(c.last) ? 0.9 : 0]].filter(o => o[1] > 0));
  c.you = Math.min(100, (c.you || 0) + HERS[k][0]); if (k === 'guide') up(n, 'aro', 3); if (k === 'pin') c.pinned = c.last; return fresh(c, c.last === 'press' && c.side === 'back' && ['grind', 'neck'].includes(k) ? BEHIND : HERS[k][1]).replace('{jeans}', playerWear(S).bottom.s);
}

// ---------- steadying her, and yourself ----------
const WHISPER = ['You put your mouth to her ear and tell her there’s nobody in the world but the two of you.', 'You tell her, very low, how good she looks like this.', 'You tell her, in a whisper, exactly what you’re going to do next.'];
const HEARD = {
  minah: ['“Shh, not so loud,” she whispers against your neck. Then she laughs anyway.', '“Say again,” she says. “Slower.” Then she laughs.'],
  abg: ['“Soft voice,” she whispers into your neck. Her shoulders drop.', '“Again. Slower. I like that.”'],
  tai: ['“I know,” she says. But she stands a little easier. She doesn’t look away', '“Less talk,” she murmurs. She doesn’t mean it. She doesn’t look away'],
  church: ['She nods against your shoulder, and lets her breath go. Her fingers find the cross at her throat', '“Keep talking,” she whispers. “It helps.” Her fingers find the cross at her throat'],
  indo: ['Dia mengangguk di bahumu, lalu menghela napas.', '“Terus bicara,” bisiknya. “Aku lebih tenang.”'],
  polite: ['“Flatterer,” she breathes, and her shoulders come down. She smiles, a little flushed', 'She laughs without any sound, and relaxes against you. She smiles, a little flushed'],
  homely: ['She breathes out against your shoulder and her grip loosens.', '“Talk to me,” she whispers. “I settle when you do.”'],
  cool: ['She listens with her eyes closed, and her grip on you loosens. She waits', 'Whatever was wound up in her winds down by a turn. She waits'],
  charming: ['“Flatterer,” she breathes, and her shoulders come down.', 'She laughs without any sound, and relaxes against you.'], funny: ['“Shh, not so loud,” she whispers, grinning against your neck. It works, though. She’s stopped fidgeting.', '“Say that again, but slower,” she giggles.'], gentle: ['She nods against your shoulder, and lets her breath go.', '“Keep talking,” she whispers. “It helps.”'],
  confident: ['“I know,” she says. But she stands a little easier.', '“Less talk,” she murmurs. She doesn’t mean it.'], mysterious: ['She listens with her eyes closed, and her grip on you loosens.', 'Whatever was wound up in her winds down by a turn.'],
};
const STEADY = { whisper: ['Whisper to her', 'Calms her, a bit less each time'], cover: ['Shield her', 'Your next two touches embarrass her less'], breathe: ['Catch your breath', 'Cools you down, and her a little'] };
const steadies = (S, n) => { if (himHere(S, n)) { eyes(S, n); return sneakSteadies(S); } const c = S.convo, seen = !isPrivate(S, n); return [...((c.shy || 0) > 0 ? ['whisper'] : []), ...(seen && !c.cover && (c.shy || 0) > 0 ? ['cover'] : []), ...((c.you || 0) >= 25 ? ['breathe'] : [])]; };
function steady(S, n, k) {
  const c = S.convo; c.mini = true; c.pinned = '';
  if (k === 'whisper') { c.shy = Math.max(0, c.shy - Math.max(6, 26 - (c.calm || 0) * 7)); c.calm = (c.calm || 0) + 1; up(n, 'aro', 1); return [fresh(c, WHISPER), fresh(c, sayAs(HEARD, n))]; }
  if (k === 'cover') { c.cover = 2; c.shy = Math.max(0, c.shy - 8); return [alone(S, n) ? inLift(S) ? 'You put yourself between her and the doors.' : 'You move her round, so that anybody coming in would see only your back.' : pick(['You turn her away and put your back between her and the room.', 'You draw her in against you, where nobody can see what your hands are doing.']), 'She breathes out, and gets a little braver.']; }
  c.you = Math.max(0, c.you - 40); c.shy = Math.max(0, (c.shy || 0) - 8); up(n, 'aro', -5); return [pick(['You hold still, with your forehead against hers, until your pulse comes down.', 'You take your hands off her for a moment, and breathe.']), pick(['She waits. She isn’t patient about it.', 'She counts to ten with you, under her breath, and gets to six.'])];
}

// ---------- when it's you who can't take any more ----------
const BRINK = ['You’re about to come in your {jeans}. She can feel it.', 'Another second of this and you’ll finish where you stand, still in your {jeans}.'];
const BURST = {
  minah: '“Did you just—” She presses the damp patch. “You did. Damn, that’s hot.” She laughs.',
  abg: '“You finished already?” She presses the damp patch and grins. “Okay. Hot.”',
  tai: '“Already?” she says, and pats your cheek. “You owe me one.” She doesn’t look away',
  church: '“Was that me?” she whispers. “Did I do that?” She kisses you, glowing. Her fingers find the cross at her throat',
  indo: '“Aku yang bikin?” she whispers, and kisses you, surprised and pleased.',
  polite: '“Oh, my,” she says, looking down, and then up. “Was that all for me?” She couldn’t look more pleased. She smiles, a little flushed',
  homely: 'She looks down, then laughs, pink. “Well. That was quick.”',
  cool: 'She feels it happen. She holds you through it, quite still, and there’s a small, private smile on her when she lets go. She waits', charming: '“Oh, my,” she says, looking down, and then up. “Was that all for me?” She couldn’t look more pleased.', funny: '“Did you just—” She presses her palm to the damp patch, and her grin turns wicked. “You did. God, that’s hot.”', gentle: '“Was that me?” she whispers. “Did I do that?” She kisses you, glowing.', confident: '“Already?” she says, and pats your cheek. “You owe me one.”', mysterious: 'She feels it happen. She holds you through it, quite still, and there’s a small, private smile on her when she lets go.' };
function brink(S, n, hold) {
  const c = S.convo, v = P[n.per].vibe; c.brink = false; c.mini = true; if (hold) { c.you = 55; up(n, 'aro', -8); return [pick(RESIST), sayAs(RESISTED, n)]; }
  Object.assign(c, { near: false, play: 0, you: 0, last: '' }); up(n, 'tr', 1); charm(S, n, 2); return [`You come in your ${playerWear(S).bottom.s}, pressed up against her, with your teeth shut on the noise.`, sayAs(BURST, n)];
}
