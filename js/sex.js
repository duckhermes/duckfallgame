// Turn-by-turn sex. Each turn the player's hands, mouth and penis do what they've been set to, then she acts.
// wants() in sim.js is the consent check for starting. During a session her answers (condom, x.no) are final:
// dominance only settles who leads when both reach for something, never whether she wants it.
const SEX_SKILLS = ['oral', 'hands', 'vaginal', 'anal', 'control'], SEX_CLOSE = 60;
const PARTS = { lh: 'Left hand', rh: 'Right hand', mouth: 'Mouth', cock: 'Penis' }, SIDE = { lh: 'left', rh: 'right' }, OTHER = { lh: 'rh', rh: 'lh' };
// act: [label, what a position must allow]
const HAND = { none: ['Rest', ''], breasts: ['Grope her breasts', 'breasts'], ass: ['Grope her ass', 'ass'], light: ['Touch her lightly', ''], spank: ['Spank her', 'ass'], rub: ['Rub between her legs', 'pussy'], finger: ['Finger her pussy', 'pussy'], hair: ['Hold her hair', 'hair'], hold: ['Hold her hand', 'hold'], stroke: ['Stroke yourself', 'stroke'], free: ['Slip it free', ''] };
const ACTS = { lh: HAND, rh: HAND,
  mouth: { none: ['Rest', ''], kiss: ['Kiss her', 'kiss'], neck: ['Kiss her neck', 'neck'], tits: ['Suck her nipples', 'tits'], oral: ['Go down on her', 'oral'] },
  cock: { none: ['Rest', ''], grind: ['Grind against her', 'grind'], thighs: ['Rub between her thighs', 'thighs'], vaginal: ['Vaginal sex', 'vaginal'], anal: ['Anal sex', 'anal'], blow: ['In her mouth', 'blow'] } };
// [arousal for you, arousal for her, skill]
const GAIN = { breasts: [2, 6, 'hands'], ass: [2, 4, 'hands'], light: [1, 3], spank: [3, 3, 'hands'], rub: [1, 9, 'hands'], finger: [2, 12, 'hands'], hair: [1, 2], hold: [1, 2], stroke: [9, 2], kiss: [4, 5, 'oral'], neck: [2, 5, 'oral'], tits: [3, 8, 'oral'], oral: [3, 15, 'oral'], grind: [5, 4], thighs: [9, 6], vaginal: [13, 12, 'vaginal'], anal: [13, 8, 'anal'], blow: [14, 3] };

// ---------- places and positions ----------
const SURFACES = { room: ['bed', 'sofa', 'wall', 'chair', 'counter', 'shower', 'floor'], lobby: ['sofa', 'wall', 'floor'], cafe: ['table', 'chair', 'wall'], bar: ['bartop', 'booth', 'wall'], toilet: ['toilet', 'wall', 'floor'], lift: ['wall', 'floor'], laundry: ['machine', 'wall', 'floor'], gym: ['bench', 'mirror', 'floor'], garden: ['bench', 'tree', 'grass'], rooftop: ['deckchair', 'wall', 'floor'], minimart: ['counter', 'wall', 'floor'], court: ['bench', 'wall', 'floor'], bikes: ['wall', 'floor'], parcels: ['wall', 'floor'], stairs: ['wall', 'floor'], corridor: ['wall', 'floor'], playground: ['bench', 'grass', 'wall', 'floor'], supper: ['table', 'chair', 'wall'], clinic: ['chair', 'wall', 'floor'] };
const SURF = {
  bed: { kind: 'flat', name: 'Bed', at: 'on the bed' }, floor: { kind: 'flat', name: 'Floor', at: 'on the floor' }, grass: { kind: 'flat', name: 'Grass', at: 'on the grass' },
  wall: { kind: 'wall', name: 'Wall', at: 'against the wall' }, mirror: { kind: 'wall', name: 'Mirror', at: 'against the mirror' }, tree: { kind: 'wall', name: 'Tree', at: 'against the tree' },
  chair: { kind: 'seat', name: 'Chair', at: 'on the chair', the: 'the chair' }, toilet: { kind: 'seat', name: 'Toilet', at: 'on the toilet', the: 'the toilet seat', no: ['bent', 'chairback'] }, bench: { kind: 'seat', name: 'Bench', at: 'on the bench', the: 'the bench' },
  deckchair: { kind: 'seat', name: 'Deckchair', at: 'on the deckchair', the: 'the deckchair' }, machine: { kind: 'seat', name: 'Washing machine', at: 'on the washing machine', the: 'the washing machine', no: ['lap', 'lapback', 'lapside', 'sitblow', 'kneelup', 'kneelride'] },
  sofa: { kind: 'seat', name: 'Sofa', at: 'on the sofa', the: 'the arm of the sofa' }, booth: { kind: 'seat', name: 'Booth', at: 'in the booth', the: 'the back of the booth' }, shower: { kind: 'wall', name: 'Shower', at: 'against the shower wall' },
  counter: { kind: 'seat', name: 'Kitchen counter', at: 'on the kitchen counter', the: 'the kitchen counter', no: ['lap', 'lapback', 'lapside', 'sitblow', 'kneelup', 'kneelride'] }, table: { kind: 'seat', name: 'Table', at: 'on the table', the: 'the table', no: ['lap', 'lapback', 'lapside', 'sitblow', 'kneelup', 'kneelride'] }, bartop: { kind: 'seat', name: 'Bar', at: 'on the bar', the: 'the bar', no: ['lap', 'lapback', 'lapside', 'sitblow', 'kneelup', 'kneelride'] },
};
// role is the player's. no: what can't be reached. face: she can see and hold you. reach: her hands can get to your penis. down: your mouth is on her. up: hers is on you.
const NOCOCK = 'grind thighs vaginal anal blow stroke', POS = {
  standing: { kind: 'wall', role: 'top', go: 'press her {at}', now: 'You have her {at}, face to face.', no: 'oral blow', face: 1, reach: 1 },
  behind: { kind: 'wall', role: 'top', go: 'turn her round {at}', now: 'She’s braced {at} with her back to you.', no: 'kiss tits oral blow', reach: 1 },
  lifted: { kind: 'wall', role: 'top', go: 'lift her up {at}', now: 'You’re holding her up {at}, her legs round your waist.', no: 'oral blow anal hair hold tits', face: 1, hands: ['ass'] },
  leg: { kind: 'wall', role: 'top', go: 'hook her leg over your hip {at}', now: 'She’s {at} on one foot, her other leg hooked over your hip.', no: 'oral blow anal', face: 1, reach: 1 },
  squatwall: { kind: 'wall', role: 'bottom', go: 'lean back {at} and let her back onto you', now: 'You’re leaning {at}, and she’s backed up against you, bent forward, doing the moving.', no: 'kiss neck tits oral blow', reach: 1 },
  knees: { kind: 'wall', role: 'top', go: 'have her kneel for you', now: 'She’s on her knees in front of you.', no: 'kiss neck tits oral grind thighs vaginal anal ass pussy', up: 1 },
  kneel: { kind: 'wall', role: 'bottom', go: 'kneel in front of her', now: 'You’re on your knees in front of her, her back {at}.', no: 'kiss neck tits hair ' + NOCOCK, down: 1 },
  mission: { kind: 'flat', role: 'top', go: 'move into missionary {at}', now: 'She’s on her back {at}, and you’re between her legs.', no: 'oral blow', face: 1 },
  press: { kind: 'flat', role: 'top', go: 'fold her into a mating press {at}', now: 'She’s on her back {at}, knees folded up to her chest, with your weight on top of her.', no: 'oral blow tits', face: 1 },
  ankles: { kind: 'flat', role: 'top', go: 'put her ankles on your shoulders {at}', now: 'She’s on her back {at}, her ankles on your shoulders.', no: 'kiss neck tits oral blow', reach: 1 },
  sides: { kind: 'flat', role: 'top', go: 'lie face to face on your sides {at}', now: 'You’re face to face on your sides {at}, her leg thrown over yours.', no: 'oral blow anal', face: 1, reach: 1 },
  low: { kind: 'flat', role: 'top', go: 'press her chest down and lift her hips {at}', now: 'Her chest is down {at} and her hips are high, and you’re kneeling behind her.', no: 'kiss neck tits oral blow hold breasts' },
  lotus: { kind: 'flat', role: 'bottom', go: 'sit up into the lotus {at}', now: 'You’re sitting cross-legged {at}, and she’s wrapped round you, arms and legs.', no: 'oral blow anal', face: 1, reach: 1 },
  squat: { kind: 'flat', role: 'bottom', go: 'let her squat over you {at}', now: 'You’re on your back {at}, and she’s squatting over you, feet planted, hands on your chest.', no: 'kiss neck tits oral blow', face: 1, reach: 1 },
  scissor: { kind: 'flat', role: 'bottom', go: 'let her scissor her legs through yours {at}', now: 'You’re lying {at} at angles, her legs scissored through yours.', no: 'kiss neck tits oral blow breasts hair anal', reach: 1 },
  facesit: { kind: 'flat', role: 'bottom', go: 'have her sit on your face {at}', now: 'You’re on your back {at}, and she’s kneeling astride your face.', no: 'kiss neck tits hair ' + NOCOCK, down: 1 },
  prone: { kind: 'flat', role: 'top', go: 'move into prone bone {at}', now: 'She’s flat on her front {at}, and you’re stretched along her back.', no: 'kiss tits oral blow breasts' },
  doggy: { kind: 'flat', role: 'top', go: 'move into doggy style {at}', now: 'She’s on her hands and knees {at}, and you’re behind her.', no: 'kiss neck tits oral blow hold' },
  spoon: { kind: 'flat', role: 'top', go: 'spoon her {at}', now: 'You’re on your sides {at}, her back against your chest.', no: 'kiss tits oral blow', reach: 1 },
  cowgirl: { kind: 'flat', role: 'bottom', go: 'move into cowgirl {at}', now: 'You’re on your back {at}, and she’s astride you.', no: 'oral blow', face: 1, reach: 1 },
  rcow: { kind: 'flat', role: 'bottom', go: 'move into reverse cowgirl {at}', now: 'You’re on your back {at}, and she’s astride you, facing your feet.', no: 'kiss neck tits oral blow breasts hair', reach: 1 },
  sixty: { kind: 'flat', role: 'bottom', go: 'move into sixty-nine {at}', now: 'You’re on your back {at}, and she’s over you, head to tail.', no: 'kiss neck tits breasts hair hold grind thighs vaginal anal', up: 1 },
  between: { kind: 'flat', role: 'bottom', go: 'settle between her legs {at}', now: 'She’s on her back {at}, and your head is between her thighs.', no: 'kiss neck tits hair ' + NOCOCK, down: 1 },
  lie: { kind: 'flat', role: 'bottom', go: 'lie back for her mouth {at}', now: 'You’re on your back {at}, and she’s kneeling between your legs.', no: 'kiss neck tits oral ass pussy grind thighs vaginal anal', up: 1 },
  lap: { kind: 'seat', role: 'bottom', go: 'pull her into your lap {at}', now: 'You’re sitting {at}, and she’s in your lap, facing you.', no: 'oral blow', face: 1, reach: 1 },
  lapback: { kind: 'seat', role: 'bottom', go: 'pull her into your lap {at}, facing away', now: 'You’re sitting {at}, and she’s in your lap with her back against you.', no: 'kiss tits oral blow', reach: 1 },
  edge: { kind: 'seat', role: 'top', go: 'sit her {at} and stand between her legs', now: 'She’s sitting {at}, and you’re standing between her legs.', no: 'oral blow', face: 1, reach: 1 },
  laidback: { kind: 'seat', role: 'top', go: 'lay her back {at}, legs up', now: 'She’s laid back {at} with her legs up against your chest, and you’re standing over her.', no: 'kiss neck tits oral blow', reach: 1 },
  kneelup: { kind: 'seat', role: 'top', go: 'have her kneel up {at}, facing away', now: 'She’s kneeling up {at} with her back to you, holding on.', no: 'kiss tits oral blow' },
  lapside: { kind: 'seat', role: 'bottom', go: 'pull her sideways into your lap {at}', now: 'You’re sitting {at}, and she’s sideways across your lap, one arm round your neck.', no: 'oral blow anal', face: 1, reach: 1 },
  bent: { kind: 'seat', role: 'top', go: 'bend her over {the}', now: 'She’s bent over {the}, and you’re behind her.', no: 'kiss neck tits oral blow hold' },
  sitblow: { kind: 'seat', role: 'top', go: 'sit {at} and have her kneel', now: 'You’re sitting {at}, and she’s kneeling between your knees.', no: 'kiss neck tits oral ass pussy grind thighs vaginal anal', up: 1 },
  serve: { kind: 'seat', role: 'bottom', go: 'sit her {at} and kneel for her', now: 'She’s sitting {at}, and you’re kneeling between her knees.', no: 'kiss neck tits hair ' + NOCOCK, down: 1 },
  pinned: { kind: 'wall', role: 'top', go: 'pin her wrists above her {at}', now: 'She’s {at}, wrists pinned above her head, face to face with you.', no: 'oral blow', face: 1, hands: ['hold'] },
  carry: { kind: 'wall', role: 'top', go: 'hold her up facing the wall {at}', now: 'You’re holding her up {at}, her back to your chest, her feet off the floor.', no: 'kiss neck tits oral blow hair hold anal', hands: ['ass'] },
  kneelwall: { kind: 'wall', role: 'top', go: 'have her kneel facing the wall {at}', now: 'She’s on her knees facing the wall {at}, and you’re behind her.', no: 'kiss neck tits oral blow breasts hold' },
  wallface: { kind: 'wall', role: 'top', go: 'turn her to face the wall {at}', now: 'She’s facing the wall {at}, palms flat, and you’re pressed to her back.', no: 'kiss tits oral blow', reach: 1 },
  kneelride: { kind: 'seat', role: 'bottom', go: 'let her kneel astride you {at}', now: 'You’re sitting {at}, and she’s kneeling astride you, facing you.', no: 'oral blow anal', face: 1, reach: 1 },
  butterfly: { kind: 'flat', role: 'top', go: 'open her knees and bring her feet together {at}', now: 'She’s on her back {at}, feet together, knees open, and you’re between her thighs.', no: 'oral blow', face: 1 },
  leanride: { kind: 'flat', role: 'bottom', go: 'let her ride you leaning back {at}', now: 'You’re on your back {at}, and she’s riding you, leaning back on her hands.', no: 'kiss neck tits oral blow', face: 1, reach: 1 },
  wheel: { kind: 'flat', role: 'top', go: 'lift her hips and hold her thighs {at}', now: 'She’s on her hands {at}, and you’re holding her thighs up behind her.', no: 'kiss neck tits oral blow hair hold', hands: ['hold'] },
  nelson: { kind: 'flat', role: 'top', go: 'fold her legs up and hold them {at}', now: 'She’s on her back {at}, legs folded up, held open in your arms.', no: 'kiss neck tits oral blow', hands: ['hold'] },
  piled: { kind: 'flat', role: 'top', go: 'tip her hips up over her shoulders {at}', now: 'She’s on her back {at}, hips tipped up, and you’re folded over her.', no: 'kiss neck tits oral blow', face: 1, hands: ['hold'] },
  chairback: { kind: 'seat', role: 'top', go: 'sit her facing away {at}', now: 'She’s sitting {at} with her back to you, and you’re behind her.', no: 'kiss tits oral blow' },
};
const POSFEEL = {   // physical reactions that belong to the position, not a generic thrust
  pinned: ['Her wrists twist in your grip, and her hips roll up to take you deeper.', 'She can’t use her hands, so she hooks a knee round you and pulls.'],
  carry: ['Her toes curl in the air, and she clenches as you lift her onto you.', 'She braces her palms on the wall and pushes back, held up by your arms.'],
  butterfly: ['Her knees fall wider, and her feet press together as you sink in.', 'She rocks her hips in that open angle, chasing every inch.'],
  leanride: ['She leans back on her hands and grinds down, thighs shaking.', 'Her breasts lift as she arches, and she takes you to the base.'],
  wheel: ['Her arms shake, and she drops her head as you hold her open.', 'She tries to push back, but your hands on her thighs set the depth.'],
  nelson: ['Her legs tremble in your hold, and she can’t close them.', 'She gasps each time you draw her down onto you, folded up and open.'],
  piled: ['Her breath punches out of her, hips tipped up, taking you from above.', 'She grabs at your arms, folded nearly double, and still lifts into it.'],
  chairback: ['She grips the seat and rolls her hips back onto you.', 'Her back bows, and she reaches behind herself to pull your hip in.'],
  mission: ['She wraps her legs round your waist and pulls you in.', 'Her heels dig into your back as she rises to meet you.'],
  doggy: ['She drops her chest and pushes her hips back onto you.', 'Her knees slide wider, and she takes you deeper.'],
  cowgirl: ['She plants her hands on your chest and rides you down.', 'She circles her hips and stays seated, clenching.'],
  spoon: ['She reaches back for your hip and rocks onto you.', 'Her back stays pressed to your chest as she pushes into each stroke.'],
  standing: ['She rises onto her toes and hooks a leg round you.', 'Her back meets the wall, and she pulls you in by the hips.'],
  behind: ['She braces harder and pushes back, cheek near the wall.', 'Her hips tip up, and she takes you from behind.'],
  prone: ['She turns her face aside and lifts her hips a fraction.', 'Her thighs press together around you, then open again.'],
  press: ['Her knees stay folded to her chest, and she can’t get away from the depth.', 'She stares up at you, thighs shaking, and takes every inch.'],
  lifted: ['Her legs stay locked round your waist, and she takes you deeper each time you lift her.', 'She holds your shoulders and sinks onto you, feet off the floor.'],
  leg: ['She balances on one foot, the other hooked over your hip, and pulls you in.', 'Her standing leg shakes, and she clenches as you thrust up into her.'],
  squatwall: ['She stays bent forward, hands on her knees, and rocks back onto you.', 'The wall takes your weight, and she uses it to drive herself down.'],
  ankles: ['Her ankles stay on your shoulders, and the angle lets you in to the base.', 'She can’t close her legs. She holds your arms and takes each stroke.'],
  sides: ['You stay face to face on your sides, and she rolls her hips to meet you.', 'Her leg stays over yours, and she pulls you in with her heel.'],
  low: ['Her chest stays down and her hips stay high, and you take her from behind.', 'She pushes back, hips high, open for you.'],
  lotus: ['She stays wrapped round you, rocking rather than lifting, and the closeness keeps you deep.', 'Her arms and legs hold you in. She grinds in small circles and doesn’t let go.'],
  squat: ['She stays on her feet over you and drops down, thighs working.', 'Her hands stay on your chest as she squats and rises.'],
  scissor: ['Your legs stay locked through hers, and she grinds along that angle.', 'She can’t bounce. She rolls her hips and takes you sideways and deep.'],
  rcow: ['She faces your feet and rides you, hands on your thighs.', 'Her back is to you. She sinks down and grinds, and you watch her hips.'],
  lap: ['She stays in your lap, facing you, and rises only enough to come down again.', 'Her arms stay round your neck as she grinds down.'],
  lapback: ['She faces away in your lap and rolls her hips back onto you.', 'Her back stays against your chest as she works herself down.'],
  edge: ['She stays sitting on the edge, legs open round you, and pulls you in with her heels.', 'You stay standing between her thighs and thrust into her where she sits.'],
  laidback: ['She stays laid back with her legs up, and you stand over her and thrust down.', 'Her calves press your chest, and she takes you from above.'],
  kneelup: ['She stays kneeling up, back to you, holding on, and you take her from behind.', 'Her knees stay on the seat. She pushes back onto you.'],
  lapside: ['She stays sideways across your lap, and you rock up into her.', 'Her arm stays round your neck as she shifts and takes you deeper.'],
  bent: ['She stays bent over, and you hold her hips and thrust from behind.', 'Her hands stay planted, and she pushes back to meet you.'],
  kneelwall: ['She stays on her knees facing the wall, and you take her from behind.', 'Her palms stay on the wall, and she pushes back onto you.'],
  carry: ['Her toes curl in the air, and she clenches as you lift her onto you.', 'She braces her palms on the wall and pushes back, held up by your arms.'],
  wallface: ['Her palms stay flat on the wall, and she pushes her hips back onto you.', 'Her cheek turns to the wall, and she takes you from behind.'],
  kneelride: ['She stays kneeling astride you and rises only enough to sink again.', 'Her knees stay on the seat, and she grinds down, facing you.'],
};
const surfWords = (place, surf) => place === 'minimart' && surf === 'counter' ? { name: 'Shop counter', at: 'on the shop counter', the: 'the shop counter' } : SURF[surf];
const posText = (t, surf, place) => { const w = surfWords(place, surf); return t.replace('{at}', w.at).replace('{the}', w.the || w.at); };
function posNow(x) { return posText(POS[x.pos].now, x.surf, x.place).replaceAll('{focus}', 'she').replaceAll('{pair}', 'the other woman'); }

// ---------- words ----------
const stageOf = v => v < 35 ? 0 : v < 70 ? 1 : 2;
const bustWord = n => step(n.bust, ['small', 'modest', 'round', 'full', 'heavy']), assWord = n => step(n.hips, ['small', 'neat', 'round', 'full', 'wide']);
const cockWord = S => { const p = S.player, l = [p.length >= 17 ? 'long' : p.length <= 11.5 ? 'short' : '', p.girth >= 13.5 ? 'thick' : p.girth <= 10 ? 'slim' : ''].filter(Boolean); return `${l.join(', ') || 'hard'} cock`; };
const wetWord = x => x.squirts ? ['soaked', 'drenched', 'streaming'][stageOf(x.partnerAro)] : ['warm', 'wet', 'soaked'][stageOf(x.partnerAro)];
// How she takes each kind of touch, at low, middling and high arousal. Each reads on after a comma.
const RX = {
  breasts: [['and she draws a slow breath', 'and she looks down to watch', 'and she lets you, still deciding how much she likes it'], ['and she pushes her chest into your palm', 'and she sucks in a breath', 'and her nipple stiffens under your fingers'], ['and she arches into it, gasping', 'and a moan slips out of her', 'and she shudders each time you squeeze']],
  ass: [['and she shifts her weight towards you', 'and she raises an eyebrow, and doesn’t move away'], ['and she presses back into your grip', 'and she rolls her hips against your hand'], ['and she grinds back against it, wanting more', 'and she whimpers when your fingers dig in']],
  light: [['and she shivers', 'and her breath snags'], ['and goosebumps follow your fingers', 'and she strains after the touch'], ['and she trembles, trying to get more of it', 'and her whole body twitches']],
  spank: [['and she jumps', 'and the sound of it surprises you both'], ['and she hisses, and pushes back for another', 'and you feel the heat come up under your palm'], ['and she cries out for the next one', 'and she jerks, moaning, hips following your hand']],
  rub: [['and her thighs part a little', 'and she goes still, paying attention'], ['and her hips start to move with you', 'and she bites her lip'], ['and she rocks against your hand without any shame at all', 'and her thighs clamp round your wrist']],
  finger: [['and she lets out a careful breath', 'and she tenses, then loosens round you'], ['and she tightens round your fingers', 'and her hips tip up to take them deeper'], ['and she clenches on them, moaning', 'and she’s so wet you can hear it']],
  hair: [['and her head tips back'], ['and her eyes fall half shut', 'and she sighs through her nose'], ['and she moans at the pull of it']],
  kiss: [['and she kisses you back, taking her time', 'and she smiles against your mouth'], ['and she opens her mouth to you', 'and her tongue slides against yours', 'and she catches your lip in her teeth', 'and she chases your mouth when you draw back'], ['and she kisses you as if she’s drowning', 'and she moans into your mouth', 'and she can hardly kiss you back for breathing']],
  neck: [['and she tilts her head to give you room', 'and she hums'], ['and goosebumps run down her arms', 'and her pulse jumps under your lips'], ['and she cries out softly when you use your teeth', 'and she tips her head right back for more', 'and you feel her moan before you hear it']],
  tits: [['and she watches you do it'], ['and it hardens against your tongue', 'and she holds you there'], ['and she arches hard, gasping', 'and every pull of your mouth goes straight through her']],
  oral: [['and she settles, letting you work'], ['and her thighs tremble against your ears', 'and her hips lift to meet your tongue'], ['and she grinds against your face, past caring', 'and she’s dripping down your chin', 'and her heels dig in']],
  grind: [['and she feels how hard you are', 'and she shifts to fit against you'], ['and she grinds back', 'and she rolls her hips to feel all of it'], ['and she pushes against it, impatient', 'and she tries to angle you inside her']],
  thighs: [['and she squeezes them together for you'], ['and she’s slick enough that you slide', 'and she tightens them round you'], ['and she rocks along the length of you, panting', 'and every pass makes her jerk']],
  vaginal: [['and she takes a moment to get used to you', 'and she breathes out slowly as you fill her'], ['and she moves to meet you', 'and she clenches round you', 'and she gasps at how deep you are'], ['and she cries out with every thrust', 'and she’s gripping you so tightly it’s hard to think', 'and she takes it, begging with her hips for more', 'and the sound of it fills the air']],
  anal: [['and she breathes through it, easing open'], ['and she pushes back, a little at a time'], ['and she moans, low and startled, and takes more', 'and she shakes with it, asking for more']],
  blow: [['and she takes it slowly, looking up at you'], ['and she finds a rhythm, cheeks hollow'], ['and she moans around you, taking you deeper']],
};
const FEEL = {
  minah: [['and the laugh breaks, then comes back louder', 'and she laughs, a bit breathless', 'and her grin slips for a second'], ['and whatever joke she had is gone', 'and she stops joking mid-word', 'and the laugh turns into a moan'], ['and the laugh and the moan come out together', 'and she swears, then laughs, then moans', 'and she can’t keep the noise down']],
  abg: [['and the giggle breaks off into a breath', 'and she giggles, then goes quiet', 'and her smile wobbles'], ['and the joke she was about to make is gone', 'and she forgets the joke', 'and a small moan gets out'], ['and she laughs and moans in the same breath', 'and she giggles, then moans properly', 'and she stops trying to be quiet']],
  tai: [['and she nods, lips parting, and doesn’t look away'], ['and she moves you half an inch, to where it’s better'], ['and her composure goes, all at once']],
  church: [['and she blushes to her ears, fingers at the cross'], ['and she makes a small sound and tries to hide it'], ['and she trembles all over, not hiding any of it']],
  indo: [['and her ears go red'], ['and a small sound slips out, and she bites it back'], ['and she shakes, and stops trying to hide it']],
  polite: [['and she gives you a slow, flushed smile'], ['and the smile goes, and something hungrier replaces it'], ['and she’s forgotten to be charming altogether']],
  homely: [['and she blushes, laughing under her breath'], ['and a small sound escapes her, and she smiles'], ['and she trembles all over, laughing because she can’t help it']],
  cool: [['and she says nothing, but her breathing changes'], ['and her eyes close, slowly'], ['and she lets one low sound escape, and then another']],   // the same, by manner
  charming: [['and she gives you a slow smile'], ['and the smile goes, and something hungrier replaces it'], ['and she’s forgotten to be charming altogether']],
  funny: [['and she giggles, then stops giggling'], ['and whatever she was about to joke about is gone'], ['and she laughs and moans in the same breath']],
  gentle: [['and she blushes to her ears'], ['and she makes a small sound and hides it'], ['and she trembles all over, not hiding any of it']],
  confident: [['and she nods, lips parting'], ['and she moves you half an inch, to where it’s better'], ['and her composure goes, all at once']],
  mysterious: [['and she says nothing, but her breathing changes'], ['and her eyes close, slowly'], ['and she lets one low sound escape, and then another']],
};

// ---------- setting up ----------
function rollSexSkills(lib) {
  const base = 35 + lib * 0.25 + bell() * 20, r = (b, w, lo, hi) => clamp(Math.round(b + bell() * w), lo, hi);
  return { oral: r(base, 18, 10, 95), hands: r(base, 15, 10, 95), vaginal: r(base, 20, 15, 98), anal: r(base * 0.7, 22, 5, 90), control: r(40 + lib * 0.15, 25, 15, 95) };
}
// Where she'd do it. dare (exhibitionism, and how worked up she is) has to reach how exposed the place is: base, plus everyone who'd see.
const EXPOSED = { toilet: 22, lift: 30, laundry: 32, rooftop: 32, bikes: 28, parcels: 28, stairs: 30, gym: 36, garden: 38, playground: 40, court: 40, corridor: 42, lobby: 46, bar: 46, clinic: 48, cafe: 50, supper: 50, minimart: 52 };
const spotOf = S => { const c = S.convo; return !c ? '' : c.where === 'lift' || c.where === 'toilet' ? c.where : c.where === 'place' && SURFACES[S.loc] ? S.loc : ''; };
const onlookers = (S, n) => S.convo && S.convo.where === 'place' ? whoAt(S, S.loc).filter(o => o.id !== n.id) : [];
const dare = n => n.exhib * 0.6 + n.aro * 0.4 + (anytime(n) ? 20 : 0);
function exposure(S, n, spot = spotOf(S)) { const l = spot === S.loc ? onlookers(S, n) : []; return l.some(o => isKin(o, n) || (n.rel && o.id === n.rel.id && !isOpen(n))) ? 999 : EXPOSED[spot] + Math.min(36, l.length * 7); }   // never in front of family, or a partner who doesn't know
const willing = (S, n, spot = spotOf(S)) => !!spot && dare(n) >= exposure(S, n, spot);
const herPlaceFree = (S, n) => !!n.apt && n.apt !== S.home && S.loc !== 'apt:' + n.apt && whoHome(S, n.apt).every(o => o.id === n.id);
const emptyNooks = S => Object.keys(NOOKS).filter(k => PLACES[k] && !(S.convo.where === 'place' && k === S.loc) && PLACES[k].open.includes(S.block) && NOOKS[k][0].includes(S.block) && !whoAt(S, k).length);
function elsewhere(S, n) {   // where she'd rather go: somewhere tucked away that she'd dare, or failing that behind a front door
  const at = S.convo.where, l = at === 'place' ? ['lift', ...(TOILETS.includes(S.loc) ? ['toilet', 'toilet'] : [])] : [], o = [...l, ...(at === 'place' || at === 'lift' ? emptyNooks(S) : [])].filter(k => willing(S, n, k)); return o.length ? pick(o) : herPlaceFree(S, n) && Math.random() < 0.5 ? 'hers' : 'home';
}
function startSex(S, n, opts = {}) {
  if (!n || !wants(S, n, 'sex')) return false; const priv = opts.shared || isPrivate(S, n), spot = priv ? '' : spotOf(S); if (!priv && !willing(S, n)) return false;
  if (!n.skills) n.skills = rollSexSkills(n.lib); if (!S.player.skills) S.player.skills = rollSexSkills(55);   // saves from before skills
  const place = priv ? 'room' : spot, [pos, surf] = openPose(place);
  S.sex = { id: n.id, turn: 0, playerAro: opts.fromKiss ? 25 : 10, partnerAro: opts.fromKiss ? 20 + n.aro * 0.3 : 15, place, spot, pos, surf,
    wear: outfitFor(S, n), you: playerWear(S), act: { lh: 'none', rh: 'none', mouth: 'kiss', cock: 'none' }, held: '', holder: '', condom: null, pace: 'deep', no: noSmack(n) ? ['spank'] : [], used: [], touched: false, done: false, orgasms: { player: 0, partner: 0 }, text: [], plea: null, awol: S.convo.awol || '', crowd: spot === S.loc ? onlookers(S, n).map(o => o.id) : [] };
  S.sex.seen = S.sex.crowd.length > 0;
  S.sex.text = [`You’re kissing, still close, and not yet undressed. ${posNow(S.sex)} She’s wearing ${wearText(S.sex.wear)}.`]; if (spot && spot !== 'toilet') S.sex.text.unshift(placeLine(S, n, 'yes'));
  if (S.convo.warm) { S.sex.partnerAro = Math.min(85, S.sex.partnerAro + 12); S.sex.playerAro = Math.max(S.sex.playerAro, Math.round((S.convo.you || 0) * 0.6)); } Object.assign(S.convo, { play: 0, you: 0, shy: 0, warm: false, last: '' }); return true;   // what you started carries over
}
const cockOut = x => !on(x.you.bottom);
const isIn = x => x.act.cock === 'vaginal' || x.act.cock === 'anal';
// Who gets their way when both reach for something.
const rushPeak = (S, n) => n.aro >= 100 || !!(S.sex && S.sex.id === n.id && (S.sex.peaked || S.sex.partnerAro >= FULL));
const rushCharge = (S, n) => rushPeak(S, n) && n.dom > (S.player.dom ?? 50) && !pliable(S, n);
function leads(S, n) { if (rushCharge(S, n)) return false; const l = S.sex && S.sex.lead; if (l && !(l === 'her' && pliable(S, n))) return Math.random() < (l === 'you' ? 0.92 : 0.12); const win = Math.random() < clamp(0.5 + ((S.player.dom ?? 50) - n.dom) / 100 + (pliable(S, n) ? 0.4 : 0), 0.1, 0.95); if (win) S.player.dom = Math.min(100, (S.player.dom ?? 50) + 0.3); return win; }
const RUSH = {
  minah: 'She laughs once, then the laugh drops. She gets a fist in your shirt and pulls, done waiting.',
  abg: 'Her grin goes sharp. She hooks a leg round you and shoves, meaning to have you under her.',
  tai: 'She stops playing. Both hands lock on you, and she turns the two of you hard.',
  church: 'Her breath breaks. She catches your wrists anyway, flushed and no longer asking.',
  indo: 'She whispers your name, then pushes you down with more strength than the whisper promised.',
  polite: 'The careful smile goes. She takes your shoulder and moves you, firm and sudden.',
  homely: 'She huffs, pink and worked up, and puts her weight into you until you have to push back.',
  cool: 'She doesn’t speak. She gets a grip on you and forces the turn.',
};

// The struggle. x.fight is on until somebody has won two rounds; whoever wins leads for a while, and if it's you, x.claim lets you say what you want.
const forceful = (n, heat) => n.dom >= 60 && heat >= 60;
const STANCE = {   // what she is ready for this round, and what she has left open
  brace: { counters: 'strength', open: 'tease', tell: 'She plants her feet and braces for a shove.' },
  watch: { counters: 'tease', open: 'nerve', tell: 'She’s watching your hands.' },
  stare: { counters: 'nerve', open: 'strength', tell: 'She holds your eye and doesn’t blink.' },
};
const nextStance = (n, last) => { const o = Object.keys(STANCE).filter(k => k !== last); return pick(n.dom >= 70 && Math.random() < 0.55 ? o.filter(k => STANCE[k].counters === sayAs(WEAKNESS, n)) .concat(o) : o); };
function startFight(S, n) { const x = S.sex, l = sexMoves(S).filter(m => m.kind === 'pos').map(m => m.arg.split('.')).filter(([k]) => POS[k].role === 'bottom' && !POS[k].up && !POS[k].down), near = l.filter(([, s]) => s === x.surf), to = pick(near.length ? near : l && l.length ? l : [['mission', x.surf]]); x.plea = null; x.fights = (x.fights || 0) + 1; x.fight = { you: 0, her: 0, last: '', to, stance: nextStance(n), edge: 0 }; }
function fightOdds(S, n, t) {
  const p = S.player, x = S.sex, f = x.fight, kind = SURF[x.surf] && SURF[x.surf].kind, wall = kind === 'wall', seat = kind === 'seat';
  const covered = coverG(x.wear).lvl === 2 || coverB(x.wear).lvl >= 1.5, joined = isIn(x);
  const [me, her] = t === 'strength' ? [p.muscle * 0.7 + (p.dom ?? 50) * 0.3 + 8, n.muscle * 0.7 + n.dom * 0.3] : t === 'tease' ? [(p.sex ?? 20) * 0.6 + x.partnerAro * 0.5 - (covered ? 8 : 0), n.dom * 0.75] : t === 'room' ? [p.muscle * 0.45 + (p.sex ?? 20) * 0.25 + (wall ? 14 : seat ? 8 : 4), n.muscle * 0.4 + n.dom * 0.35] : [p.dom ?? 50, n.dom];
  const stance = f && STANCE[f.stance], read = !stance || t === 'room' ? 0 : stance.counters === t ? -0.08 : stance.open === t ? 0.07 : 0;
  if (t === 'catch') return clamp(0.5 + (((p.sex ?? 20) * 0.55 + x.partnerAro * 0.35) - n.dom * 0.7) / 130 + read + (joined ? 0.06 : -0.03) + (f && f.edge || 0) - (f && f.last === t ? 0.15 : 0), 0.1, 0.9);
  return clamp(0.5 + (me - her) / 130 + (sayAs(WEAKNESS, n) === t ? 0.12 : 0) - (f && f.last === t ? 0.15 : 0) + read + (f && f.edge || 0), 0.1, 0.9);
}
const CLAIMS = ['behind', 'wallface', 'bent', 'press', 'lifted', 'low', 'kneelup', 'mission', 'knees', 'lotus', 'cowgirl'];
function fightMoves(S) {
  const x = S.sex, n = S.npcs[x.id]; if (x.fight) return [...Object.keys(TACTICS).map(t => { const o = fightOdds(S, n, t); return { tab: 'fight', kind: 'fight', arg: t, label: TACTICS[t][0], hint: `${TACTICS[t][1]}. ${o >= 0.6 ? 'Good odds' : o >= 0.42 ? 'About even' : 'Long odds'}`, lock: '' }; }), { tab: 'fight', kind: 'fight', arg: 'yield', label: 'Give in to her', hint: 'Let her have what she wants', lock: '' }];
  const o = []; for (const k of CLAIMS) { if (k === x.pos || (k === 'knees' && !cockOut(x))) continue; const s = [x.surf, ...SURFACES[x.place]].find(s => SURF[s].kind === POS[k].kind && !(SURF[s].no || []).includes(k)); if (s && o.length < 5) o.push({ tab: 'claim', kind: 'claim', arg: `${k}.${s}`, label: cap(posText(POS[k].go, s, x.place)), hint: '', lock: '' }); }
  return [...o, { tab: 'claim', kind: 'claim', arg: 'beg', label: 'Make her ask for it', hint: 'She’ll tell you exactly what she wants', lock: '' }, { tab: 'claim', kind: 'claim', arg: 'hold', label: 'Hold her and make her wait', hint: 'Keep her wrists. She gets wetter, and she knows it', lock: '' }, { tab: 'claim', kind: 'claim', arg: 'stay', label: 'Keep her right here', hint: 'Carry on, with you in charge', lock: '' }];
}
function fightTurn(S, n, x, t) {
  const f = x.fight, v = sayAs(FORCE, n), heatUp = (h, p) => { x.partnerAro = Math.min(100, x.partnerAro + h); x.playerAro = Math.min(99, x.playerAro + p); };
  const herWay = say => { const [k, s] = f.to; x.fight = null; x.lead = 'her'; x.leadFor = 6; setPos(S, k, s); if (!POS[k].hands && !POS[k].no.split(' ').includes('hold')) { x.held = 'rh'; x.holder = 'lh'; x.act.rh = 'hold'; if (x.act.lh === 'hold') x.act.lh = 'none'; } heatUp(8, 4); return [say, `${posNow(x)}${x.held ? ' She has your right hand pinned.' : ''}`, said(v.won)]; };
  if (t === 'yield') return herWay('You stop pushing, and let her take you where she wants you.');
  const win = Math.random() < fightOdds(S, n, t); f.last = t; f[win ? 'you' : 'her']++; f.edge = win ? 0.03 : -0.02; heatUp(win ? 7 : 5, 4); const line = t === 'room' ? roomLine(x, win) : pick(TACTICS[t][win ? 2 : 3]);
  if (f.her >= 2) return herWay(`${line} That settles it.`);
  if (f.you >= 2) { x.fight = null; x.claim = true; x.lead = 'you'; x.leadFor = 6; x.held = x.holder = ''; settle(S); if (!POS[x.pos].hands) for (const h of ['lh', 'rh']) if (x.act[h] === 'hold') x.act[h] = 'none'; S.player.dom = Math.min(100, (S.player.dom ?? 50) + 1.5); return [line, said(v.lost)]; }
  f.stance = nextStance(n, f.stance); const score = f.you === f.her ? 'You’re level.' : f.you > f.her ? 'You’re ahead. One more and she’s yours.' : 'She’s ahead. She’s close to having you.';
  const grip = win ? pick(['Her hold slips an inch, and she has to take it again.', 'She loses the angle, and you feel her weight shift.']) : pick(['She finds a better grip and keeps it.', 'She braces on you and does not give the inch back.']);
  return [line, grip, score, STANCE[f.stance].tell, said((FIGHT_BEAT[n.per] || FIGHT_BEAT.cool))];
}
function roomLine(x, win) {
  const w = surfWords(x.place, x.surf), at = w ? w.at : 'where you are';
  return win ? pick([`You turn her ${at} and keep her there until her grip slips.`, `You back her ${at}. The room does half the work, and she stops pushing.`]) : pick([`You try to pin her ${at}. She twists off it and laughs against your mouth.`, `The ${w ? w.name.toLowerCase() : 'room'} is right there, and she still gets free of it.`]);
}
function claimTurn(S, n, x, arg) {
  x.claim = false; if (arg === 'stay') return ['You keep her exactly where she is, and she doesn’t argue.', posNow(x)];
  if (arg === 'hold') { x.partnerAro = Math.min(100, x.partnerAro + 12); x.held = ''; return ['You catch her wrists and hold them. She could pull free. She doesn’t.', pick(['She squirms, flushed, and presses closer instead of getting away.', 'Her breath goes short. She waits, and the waiting is doing it to her.'])]; }
  if (arg === 'beg') { x.partnerAro = Math.min(100, x.partnerAro + 10); const q = [['cock', 'vaginal'], ['mouth', 'oral'], ['lh', 'finger'], ['lh', 'rub']].find(([p, a]) => actLock(S, p, a) === ''); if (q) x.plea = { kind: 'act', part: q[0], act: q[1], key: q[1], label: ACTS[q[0]][q[1]][0] }; return [pick(BEG)]; }
  const [k, s] = arg.split('.'); setPos(S, k, s); x.partnerAro = Math.min(100, x.partnerAro + 6); return ['You tell her what you want, and then you take her there.', posNow(x), pick(['She lets herself be moved, watching you with dark eyes.', 'She goes where you put her, and you can feel how much she likes it.'])];
}

// '' means it's available, text says what's in the way, null means this position rules it out.
function actLock(S, part, act) {
  const x = S.sex, pos = POS[x.pos], w = x.wear, hand = part === 'lh' || part === 'rh', a = ACTS[part] && ACTS[part][act]; if (!a) return null; if (x.taken && part === 'cock') return act === 'vaginal' ? '' : LOCKED; const need = a[1], g = coverG(w), no = pos.no.split(' ');
  if (hand && x.held === part) return act === 'hold' || act === 'free' ? '' : null; if (act === 'free') return null;
  if (hand && pos.hands) return pos.hands.includes(act) ? '' : null; if (act === 'none') return ''; if (no.includes(need)) return null;
  if (hand && ['pussy', 'hair', 'hold', 'stroke'].includes(need) && ((HAND[x.act[OTHER[part]]] || [])[1] === need || (need === 'hold' && x.held))) return 'Your other hand is busy with that';
  const mine = `Not with your ${x.you.bottom.s} done up`, hersOn = i => `Not with her ${i.s} on`;
  if (act === 'spank' && x.no.includes(act)) return 'She’s said no to this';
  if (act === 'finger' && x.act.cock === 'vaginal') return 'Not while you’re inside her';
  if (act === 'finger' || act === 'oral') return g.lvl ? hersOn(g.item) : '';
  if (act === 'blow' && x.hidden) return 'She’d see there’s no condom';
  if (act === 'stroke' || act === 'blow') return cockOut(x) ? '' : mine;
  if (act === 'tits') return coverB(w).lvl ? hersOn(coverB(w).item) : '';
  if (act === 'thighs') return !cockOut(x) ? mine : g.lvl === 2 ? hersOn(g.item) : '';
  if (act === 'vaginal' || act === 'anal') return x.no.includes(act) ? act === 'vaginal' && x.barred ? 'Put on a condom first' : 'She’s said no to this' : x.strict && x.condom === null ? 'She wants a new condom first' : !cockOut(x) ? mine : g.lvl ? hersOn(g.item) : x.condom === null ? 'Talk about a condom first' : '';
  return '';
}
function sexParts(S) { return S.sex ? Object.keys(PARTS).map(p => ({ part: p, now: S.sex.act[p], list: Object.keys(ACTS[p]).map(a => ({ act: a, label: ACTS[p][a][0], lock: actLock(S, p, a) })).filter(a => a.lock !== null) })) : []; }
function sexPick(S, part, act) {
  const x = S.sex; if (!x || x.done || x.mount || !PARTS[part] || actLock(S, part, act) !== '') return false;
  x.act[part] = act; if (act === 'stroke') x.act.cock = 'none'; if (act === 'vaginal') for (const h of ['lh', 'rh']) if (x.act[h] === 'finger') x.act[h] = 'rub'; if (part === 'cock' && act !== 'none') for (const h of ['lh', 'rh']) if (x.act[h] === 'stroke') x.act[h] = 'none'; return true;
}
function settle(S) { const x = S.sex, pos = POS[x.pos]; for (const p in PARTS) if (actLock(S, p, x.act[p]) !== '') x.act[p] = p !== 'mouth' && p !== 'cock' && pos.hands ? pos.hands[0] : 'none'; }
function setPos(S, pos, surf) { const x = S.sex; if (!x.pair && POS[pos] && POS[pos].pair) pos = 'mission'; const [k, s] = fitPos(x.place, pos, surf); x.shifted = k !== pos || s !== surf; Object.assign(x, { pos: k, surf: s, held: '', holder: '' }); settle(S); }
function fitPos(place, pos, surf) {   // a position only stands if the surface can hold it
  const surfs = SURFACES[place] || SURFACES.room, ok = (k, s) => POS[k] && surfs.includes(s) && SURF[s].kind === POS[k].kind && !(SURF[s].no || []).includes(k);
  if (ok(pos, surf)) return [pos, surf];
  const s = surfs.find(s => ok(pos, s)) || surfs.find(s => SURF[s].kind === 'flat') || surfs.find(s => SURF[s].kind === 'wall') || surfs[0];
  const k = ok(pos, s) ? pos : Object.keys(POS).find(k => ok(k, s) && !POS[k].pair && !POS[k].up && !POS[k].down) || Object.keys(POS).find(k => ok(k, s) && !POS[k].pair);
  return [k, s];
}
function openPose(place) {   // where a session starts: the bed at home, otherwise the first surface that fits
  if (place === 'room') return fitPos(place, 'mission', 'bed');
  const wall = (SURFACES[place] || []).find(s => SURF[s].kind === 'wall');
  return wall ? fitPos(place, 'standing', wall) : fitPos(place, 'mission', (SURFACES[place] || [])[0]);
}

// ---------- clothes ----------
const freeHand = x => ['lh', 'rh'].filter(h => x.held !== h).sort((a, b) => (x.act[a] !== 'none') - (x.act[b] !== 'none'))[0];
function stripList(x) {
  const w = x.wear, g = coverG(w), o = [];
  if (on(w.top)) o.push(['top', `Take off her ${w.top.s}`]); if (on(w.bra)) o.push(['bra', /sport/i.test(w.bra.s) ? `Pull off her ${w.bra.s}` : on(w.top) ? `Unhook her ${w.bra.s} underneath` : `Take off her ${w.bra.s}`]);
  if (on(w.bottom)) o.push(['bottom', `Take off her ${w.bottom.s}`]);
  if (on(w.under) && g.lvl < 2) { o.push(['under', `Take off her ${w.under.s}`]); if (!w.under.aside) o.push(['aside', `Pull her ${w.under.s} aside`]); }
  return o;
}
function reveal(S, n, x) { const g = coverG(x.wear); if (coverB(x.wear).lvl || g.lvl || n.seenBody || n.knowBody) return ''; n.seenBody = true; return ` Nothing is left to guess: ${intimate(n)}.`; }
function strip(S, n, x, what, byHer) {   // takes one thing off her and says what's under it
  const w = x.wear, i = w[what === 'aside' ? 'under' : what], s = i.s, me = byHer ? 'She' : 'You', underTop = what === 'bra' && on(w.top); if (what === 'aside') i.aside = true; else i.on = false; if (n.exhib >= KINKY) { n.knowExhib = true; x.partnerAro = Math.min(100, x.partnerAro + 3); }
  const sport = what === 'bra' && /sport/i.test(s), hem = coverG(w).skirt ? ` Her ${coverG(w).skirt.s} is still on.` : '', how = what === 'aside' ? `${me} ${byHer ? 'pulls' : 'pull'} her ${s} to one side.${hem}` : sport ? `${me} ${byHer ? 'pulls' : 'pull'} her ${s} up and off.` : underTop ? `${me} ${byHer ? 'reaches' : 'reach'} under her ${w.top.s}, ${byHer ? 'unhooks' : 'unhook'} her ${s} and ${byHer ? 'draws' : 'draw'} it out.` : what === 'bra' ? `${me} ${byHer ? 'unhooks' : 'unhook'} her ${s} and ${byHer ? 'lets' : 'let'} it fall.` : what === 'top' ? (i.dress ? `${me} ${byHer ? 'slides' : 'slide'} her ${s} off her shoulders. It falls open and drops.` : `${me} ${byHer ? 'pulls' : 'pull'} her ${s} up and over her head.`) : `${me} ${byHer ? 'works' : 'work'} her ${s} down her legs and off.`;
  const seen = what === 'bra' && !underTop || what === 'top' && !on(w.bra) ? ` Her ${bustWord(n)} breasts are bare.` : what === 'top' ? ` Underneath is ${w.bra.n}.` : what === 'bottom' && on(w.under) ? ` Underneath, ${w.under.n}.` : '';
  settle(S); return how + seen + (what === 'bra' ? '' : reveal(S, n, x));
}
const yourNext = x => on(x.you.bottom) && x.you.top.on ? (x.playerAro > 45 ? 'bottom' : 'top') : on(x.you.top) ? 'top' : on(x.you.bottom) ? 'bottom' : '';
const herNext = x => ['top', 'bottom', 'bra', 'under'].find(k => on(x.wear[k]));

// ---------- everything else you can choose ----------
function sexMoves(S) {
  const x = S.sex; if (!x || x.done) return []; if (x.edge) return edgeMoves(S); if (x.mount) return mountMoves(S); if (x.fight || x.claim) return fightMoves(S); const o = [], n = S.npcs[x.id], hand = freeHand(x), busy = POS[x.pos].hands ? 'Your hands are holding her up' : hand ? '' : 'She has your hands';
  if (x.taken) o.push(...tactics(S, n, 'break'));
  const add = (tab, kind, arg, label, hint = '', lock = '') => o.push({ tab, kind, arg, label, hint, lock });
  for (const [k, l] of stripList(x)) add('her', 'strip', k, l, '', busy); if (herNext(x)) add('her', 'ask', 'strip', 'Ask her to undress', n.knowExhib && n.exhib >= KINKY ? 'She’ll enjoy it' : 'One thing at a time');
  if (on(x.you.top)) add('you', 'mine', 'top', `Take off your ${x.you.top.s}`, '', busy); if (on(x.you.bottom)) add('you', 'mine', 'bottom', `Get your ${x.you.bottom.s} off`, '', busy);
  for (const s of SURFACES[x.place]) for (const [k, p] of Object.entries(POS)) if (p.kind === SURF[s].kind && !(SURF[s].no || []).includes(k) && !(k === x.pos && s === x.surf)) add('pos', 'pos', `${k}.${s}`, `As a ${p.role}, ${p.kind === 'flat' ? p.go.replace(' {at}', '') : posText(p.go, s, x.place)}`, '', x.taken ? LOCKED : '');
  const early = x.playerAro < SEX_CLOSE ? 'You’re not close yet' : '', said = w => ({ hint: wishHint[w], lock: early || (w === 'no' ? 'She doesn’t want that' : '') });
  if (x.condom === null && x.strict) add('condom', 'condom', 'new', 'Put on another condom', 'She won’t go on without one'); else if (x.condom === null) { add('condom', 'condom', 'ask', 'Ask about a condom', 'She decides'); add('condom', 'condom', 'refuse', 'Say you’d rather not', 'She may rule some things out'); }
  if (x.condom === false && !x.hidden) add('condom', 'condom', 'wear', 'Put on a condom', x.barred ? 'Then you can ask her again' : 'She’ll worry less', cockOut(x) ? '' : `Not with your ${x.you.bottom.s} done up`);
  if (x.condom === true && cockOut(x)) add('condom', 'condom', 'sneak', 'Sneak the condom off', 'Without telling her. She may love it, or never forgive you', x.act.cock === 'blow' ? 'Not while she’s looking right at it' : '');
  add('more', 'hold', '', 'Hold back', 'Slow down and last longer', early);
  for (const [k, label] of [['home', 'your place'], ['hers', 'her place'], ...emptyNooks(S).map(k => [k, TO[k] || k])]) if (k !== (x.spot || (isPrivate(S, n) ? (S.convo.where === 'home' ? 'home' : 'hers') : ''))) add('more', 'move', k, 'Go to ' + label, 'She decides', x.taken ? LOCKED : '');
  if (coverG(x.wear).lvl < 2) add('more', 'ask', 'self', 'Ask her to touch herself', n.knowExhib ? 'She loves being watched' : 'Some like an audience more than others');
  if (isIn(x)) { const w = said(wish(S, n, x, 'inside')); add('more', 'cum', 'inside', 'Finish inside her', [x.condom ? 'With the condom on' : x.hidden ? 'She thinks you’re wearing one' : 'Without a condom', w.hint].filter(Boolean).join('. '), early); }
  if (x.act.cock === 'blow') { const w = said(wish(S, n, x, 'mouth')); add('more', 'cum', 'mouth', 'Finish in her mouth', w.hint, w.lock); }
  add('more', 'cum', 'on', !cockOut(x) ? `Finish in your ${x.you.bottom.s}` : isIn(x) ? 'Pull out and finish on her' : 'Finish on her', '', early || (x.taken ? LOCKED : '')); return o;
}

function edgeMoves(S) {   // at 100 you choose: fight it and carry on, or finish, and where
  const x = S.sex, l = [{ kind: 'resist', arg: '', label: 'Resist, and keep going', hint: 'You won’t be asked again for a while' }];
  const n = S.npcs[x.id], said = w => ({ hint: wishHint[w], lock: w === 'no' ? 'She’s told you not to' : '' }), w = said(wish(S, n, x, isIn(x) ? 'inside' : 'mouth'));
  if (isIn(x)) l.push({ kind: 'cum', arg: 'inside', label: 'Finish inside her', hint: [x.condom ? 'With the condom on' : x.hidden ? 'She thinks you’re wearing one' : 'Without a condom', w.hint].filter(Boolean).join('. '), lock: '' }); if (x.act.cock === 'blow') l.push({ kind: 'cum', arg: 'mouth', label: 'Finish in her mouth', ...w });
  l.push({ kind: 'cum', arg: 'on', label: !cockOut(x) ? `Finish in your ${x.you.bottom.s}` : isIn(x) ? 'Pull out and finish on her' : 'Finish on her', hint: '', lock: x.taken && w.hint === wishHint.beg ? 'She won’t let go of you' : '' }); return l.map(m => ({ tab: 'edge', lock: '', ...m }));
}

// ---------- describing what you do ----------
function touchText(S, n, x, act, who) {   // [singular verb, plural verb, object]
  const w = x.wear, b = coverB(w), g = coverG(w), sk = g.skirt ? ` under her ${g.skirt.s}` : '', st = stageOf(x.partnerAro);
  if (act === 'breasts') return [...pick([['gropes', 'grope'], ['kneads', 'knead'], ['squeezes', 'squeeze']]), b.lvl === 0 ? `${who} bare, ${bustWord(n)} breasts` : `${who} ${bustWord(n)} breasts ${b.lvl === 1.5 ? `through her ${b.item.s}, with nothing underneath` : `over her ${b.item.s}`}`];
  if (act === 'ass') return [...pick([['gropes', 'grope'], ['grips', 'grip'], ['squeezes', 'squeeze']]), g.lvl === 0 ? `${who} bare, ${assWord(n)} ass${sk}` : `${who} ${assWord(n)} ass${sk ? sk + ',' : ''} over her ${g.item.s}`];
  if (act === 'light') return ['trails', 'trail', `one fingertip along ${who} ${pick(['throat', 'inner thigh', 'ribs', 'hip'])}, barely touching`];
  if (act === 'spank') return ['lands', 'land', `a smack on ${who} ${g.lvl === 0 ? 'bare, ' : ''}${assWord(n)} ass${sk}${g.lvl ? `${sk ? ',' : ''} over her ${g.item.s}` : ''}`];
  if (act === 'rub') return g.lvl === 2 ? ['rubs', 'rub', `between ${who} legs over her ${g.item.s}`] : g.lvl === 1 ? ['strokes', 'stroke', `${who} pussy${sk ? sk + ',' : ''} through her ${['', 'damp ', 'soaked '][st]}${g.item.s}`] : ['circles', 'circle', `${who} clit${sk}, ${['slowly', 'slick with how wet she is', 'soaked by now'][st]}`];
  if (act === 'finger') return ['slides', 'slide', `${pick(['two fingers', 'a finger, then two,'])} into ${who} ${wetWord(x)} pussy${sk}`];
  if (act === 'hair') return ['winds', 'wind', `into ${who} hair and holds on`]; if (act === 'hold') return ['holds', 'hold', `${who} hand, fingers laced`];
  return ['strokes', 'stroke', `your own ${cockWord(S)} while she watches`];
}
function mouthText(S, n, x, act, who) {
  return { kiss: `You kiss ${who === 'her' ? 'her' : nm(n)}${pick([' deeply', ' hard', ', slow and open-mouthed'])}`, neck: `Your mouth works down ${who} neck`, tits: `You take one of ${who} nipples into your mouth and suck`, oral: `Your tongue moves over ${who} ${wetWord(x)} pussy${coverG(x.wear).skirt ? `, your head under her ${coverG(x.wear).skirt.s}` : ''}` }[act];
}
function cockText(S, n, x, act, who) {
  const c = cockWord(S), back = !POS[x.pos].face, g = coverG(x.wear), bottom = POS[x.pos].role === 'bottom', rub = x.condom ? ', the condom slick between you' : '';
  if (act === 'grind') return cockOut(x) ? `Your ${c} presses against ${who} ${back ? 'ass' : 'stomach'}` : `You grind against ${who} ${back ? 'ass' : 'hips'}, hard in your ${x.you.bottom.s}`;
  if (act === 'thighs') return `Your ${c} rubs between ${who} thighs${g.lvl ? `, against her ${g.item.s}` : ', along her bare pussy'}`;
  const hem = g.skirt ? `, her ${g.skirt.s} still on, the hem pushed up` : '';
  if (act === 'vaginal' && x.inside !== act) return (bottom ? `${who === 'her' ? 'She' : nm(n)} sinks down onto your ${c}, and it pushes up into her ${wetWord(x)} pussy${rub}` : `Your ${c} pushes into ${who} ${wetWord(x)} pussy${rub}`) + hem;
  if (act === 'anal' && x.inside !== act) return `Your ${c} eases, slowly, into ${who} ass${rub}${hem}`;
  if (act === 'vaginal' || act === 'anal') return strokeText(S, n, x, act, who !== 'her');
  return `Your ${c} slides between ${who} lips`;
}
function reaction(n, x, act) { const st = stageOf(x.partnerAro), l = [...(RX[act] ? RX[act][st] : []), ...(['blow', 'kiss', 'hold', 'hair'].includes(act) ? [] : sayAs(FEEL, n)[st])].filter(t => !(x.rx || []).includes(t)); const t = l.length ? pick(l) : ''; if (t) x.rx = [t, ...(x.rx || [])].slice(0, 7); return t ? ', ' + t : ''; }
function gain(S, n, x, act, g) {
  const [p, h, skill] = GAIN[act], b = coverB(x.wear).lvl, c = coverG(x.wear).lvl, m = l => l === 2 ? 0.6 : l ? 0.8 : 1, layer = act === 'breasts' ? m(b) : ['ass', 'spank', 'rub', 'thighs'].includes(act) ? m(c) : act === 'grind' && !cockOut(x) ? 0.6 : 1;
  const mine = S.player.skills[skill] ?? 50, theirs = n.skills[act === 'blow' ? 'oral' : skill] ?? 50;
  if (isIn(x) && ['vaginal', 'anal'].includes(act)) { const k = PACES[x.beat], fave = FAVE[n.per] === x.beat ? 1.25 : 1; g.n += h * (k[2] * fave - 1) * (0.6 + mine / 125); g.p += p * (k[1] - 1) * (0.6 + theirs / 125); }
  g.n += h * layer * (0.6 + mine / 125) + (act === 'stroke' ? n.voy * 0.09 : 0); g.p += p * layer * (0.6 + theirs / 125) * (x.condom && ['vaginal', 'anal'].includes(act) ? 0.8 : 1);
  if (masochist(n) && (['spank', 'hair'].includes(act) || isIn(x) && ['vaginal', 'anal'].includes(act) && /rough/.test(x.beat))) { n.knowMaso = true; g.n += n.maso * (act === 'spank' ? 0.1 : 0.05); } else if (act === 'spank') g.n += 3;
  if (act === 'stroke' && n.voy >= KINKY) n.knowVoy = true; if (skill && !x.used.includes(skill)) x.used.push(skill); if (!['kiss', 'neck', 'hold', 'hair', 'light', 'grind'].includes(act)) x.touched = true;
}
function yourTurn(S, n, x, g, skip) {
  const out = [], most = sexTier(S) + 1; let first = true, said = 0; const rx = act => said++ < most ? reaction(n, x, act) : ''; const who = () => { const w = first ? `${nm(n)}’s` : 'her'; first = false; return w; }, a = x.act, l = a.lh, r = a.rh;
  if (l === r && ['breasts', 'ass'].includes(l) && !skip) { const [, many, obj] = touchText(S, n, x, l, who()); out.push(`Both your hands ${many} ${obj}${rx(l)}.`); gain(S, n, x, l, g); gain(S, n, x, l, g); }
  else for (const h of ['lh', 'rh']) if (h !== skip && a[h] !== 'none' && a[h] !== 'free' && x.held !== h) { if (a[h] === 'hold' && x.wasHold === h) { gain(S, n, x, 'hold', g); continue; } const [one, , obj] = touchText(S, n, x, a[h], who()); const own = a[h] === 'spank' && (!x.smacked || Math.random() < 0.3) ? smackLine(n, mouthBusy(x) || x.spoke) : ''; if (own) { x.smacked = true; aloud(x, own); } out.push(`Your ${SIDE[h]} hand ${one} ${obj}${own ? '. ' + own : rx(a[h]) + '.'}`); gain(S, n, x, a[h], g); }
  x.wasHold = ['lh', 'rh'].find(h => a[h] === 'hold') || '';
  if (a.mouth !== 'none') { out.push(`${mouthText(S, n, x, a.mouth, who())}${rx(a.mouth)}.`); gain(S, n, x, a.mouth, g); }
  if (isIn(x)) {   // when she's on top and in charge, she may set the pace herself
    x.beat = x.pace || 'deep'; let own = ''; if (POS[x.pos].role === 'bottom' && FAVE[n.per] !== x.beat && (x.taken || (n.dom >= 60 && Math.random() < 0.35 && !leads(S, n)))) { x.beat = FAVE[n.per]; own = 'She has her own ideas about the pace. '; }
    const start = x.inside !== a.cock, w = who(); out.push(`${start ? '' : own}${cockText(S, n, x, a.cock, w)}.`); x.moan = start && !(x.entered || []).includes(a.cock) ? entered(S, n, x, a.cock) : start ? '' : strokeReact(S, n, x); aloud(x, x.moan); if (start) x.entered = [...(x.entered || []), a.cock]; gain(S, n, x, a.cock, g);
  } else if (a.cock !== 'none') { out.push(`${cockText(S, n, x, a.cock, who())}${rx(a.cock)}.`); gain(S, n, x, a.cock, g); }
  x.inside = isIn(x) ? a.cock : ''; return out;
}

// ---------- what she does ----------
function herReach(S, n, x) {   // she may want one of your hands before you've used it, and dominance settles it
  if (x.held || POS[x.pos].hands || POS[x.pos].no.split(' ').includes('hold') || Math.random() > 0.08 + n.dom / 350) return ''; const h = pick(['lh', 'rh']), was = x.act[h]; if (Object.values(x.act).includes('hold')) return '';
  if (was !== 'none' && leads(S, n)) return `She reaches for your ${SIDE[h]} hand, but you keep it where it is.`;
  x.held = h; x.holder = OTHER[h]; x.act[h] = 'hold'; const to = { breasts: 'her breasts', ass: 'her ass', rub: 'the heat between her legs', finger: 'the heat between her legs', hair: 'her hair', stroke: 'your cock' }[was];
  return to ? `Your ${SIDE[h]} hand goes to ${to}, but she catches it first and laces her fingers through yours.` : `She takes your ${SIDE[h]} hand and laces her fingers through it.`;
}
function herTurn(S, n, x, g, fresh, self) {
  const pos = POS[x.pos], a = x.act, out = [], st = stageOf(x.partnerAro), w = x.wear, taken = [], yours = ['lh', 'rh'].map(h => a[h]), onHer = yours.some(y => ['rub', 'finger'].includes(y)) || a.mouth === 'oral' || isIn(x);
  if (x.held) {
    if (!fresh && Math.random() < 0.35) { out.push(`She lets go of your ${SIDE[x.held]} hand.`); a[x.held] = 'none'; x.held = x.holder = ''; }
    else { taken.push(x.holder); if (!fresh) out.push(`Her ${SIDE[x.holder]} hand still has your ${SIDE[x.held]} one, fingers locked${pos.role === 'top' ? '' : ', pressed down beside you'}.`); }
  } else if (yours.includes('hold')) taken.push('lh');
  const used = []; for (const h of ['rh', 'lh']) if (!taken.includes(h)) {
    const o = [['rest', Math.max(0.2, 1.9 - st * 0.7 - n.dom / 110)]], add = (k, v) => { if (!used.includes(k)) o.push([k, (x.hands || []).includes(k) ? v * 0.2 : v]); }, me = `Her ${SIDE[h]} hand`, touched = yours.findIndex(y => ['breasts', 'ass', 'rub'].includes(y));
    if (pos.up) { add('thigh', 2); if (a.cock === 'blow') add('base', 2.5); } else if (pos.down) { add('yourhair', 3); add('grip', 1); } else if (pos.face) { add('back', 1.5); add('yourhair', 1); } else add('grip', 2);
    if (pos.reach && !isIn(x) && !yours.includes('stroke')) add('cock', 1 + st * 1.5); if (touched >= 0 && !pos.up) add('guide', 0.6 + n.dom / 60);
    if (coverG(w).lvl < 2 && (self ? true : !(yours.some(y => ['rub', 'finger'].includes(y)) || a.mouth === 'oral'))) add('self', self || x.hers ? 50 : 0.3 + n.exhib / 50 + (isIn(x) && !pos.face ? 1 : 0));
    if (yourNext(x) && !pos.down) add('undress', 1.4 + st); if (herNext(x) && x.turn > 1 && !pos.hands) add('strip', 0.4 + n.exhib / 60);
    const k = weighted(o); used.push(k); if (k === 'rest') continue; x.hands = [k, ...(x.hands || [])].slice(0, 3);
    if (k === 'strip') { out.push(strip(S, n, x, herNext(x), true)); continue; }
    if (k === 'undress') { const bottom = yourNext(x) !== 'top', i = x.you[yourNext(x)]; out.push(yourNext(x) === 'top' ? `${me} works your ${i.s} up and off.` : `${me} undoes your ${i.s}, pushes them down, and frees your cock.`); i.on = false; g.p += 3; if (bottom) { const note = sizeNote(S, n); if (note) out.push(note); } continue; }
    if (k === 'self') { if (n.exhib >= KINKY) n.knowExhib = true; g.n += (6 + n.exhib * 0.08) * (self ? 1.6 : 1); g.p += self ? 6 : 2; x.touched = true; const sg = coverG(w); out.push(`${me} slips ${sg.skirt ? `under her ${sg.skirt.s}` : 'between her own legs'} and ${sg.lvl ? `rubs herself through her ${sg.item.s}` : !self && isIn(x) ? pick(['circles her clit', 'rubs her clit in time with you', 'presses down where you’re joined, to feel you move']) : 'circles her clit'}${self ? n.exhib >= KINKY ? ', and she makes sure you can see all of it' : ', shyly at first, and then less so' : ''}.`); continue; }
    if (k === 'cock') { g.p += (cockOut(x) ? 8 : 4) * (0.6 + n.skills.hands / 125); x.touched = true; out.push(cockOut(x) ? `${me} wraps round your cock and strokes it${pick([' slowly', ', twisting at the top', ' in time with her breath'])}.` : `${me} rubs you through your ${x.you.bottom.s}, tracing how hard you are.`); continue; }
    if (k === 'guide') { g.n += 2; out.push(n.dom >= 60 ? `${me} closes over your ${SIDE[['lh', 'rh'][touched]]} one and shows you exactly how hard.` : `${me} covers your ${SIDE[['lh', 'rh'][touched]]} one, holding it there.`); continue; }
    if (k === 'base') g.p += 3; out.push({ thigh: `${me} grips your thigh.`, base: `${me} works the base of your cock, following her lips.`, yourhair: pos.down ? `${me} ${st > 1 ? 'twists' : 'slides'} into your hair and pulls you closer.` : `${me} ${pick(st > 1 ? ['twists into your hair', 'grips the back of your neck', 'drags your head down to her'] : ['slides into your hair', 'cups the back of your head', 'rests on the back of your neck, thumb moving'])}.`, back: on(x.you.top) ? `${me} slides up under your ${x.you.top.s}, nails out.` : ['cowgirl', 'squat', 'leanride'].includes(x.pos) ? `${me} ${pick(st > 1 ? ['rakes its nails down your chest', 'braces hard against your chest'] : ['spreads flat on your chest', 'runs its nails down your chest'])}.` : `${me} ${pick(st > 1 ? ['rakes its nails down your bare back', 'digs into your shoulder hard enough to leave marks', 'clutches at your back and can’t keep still'] : ['runs its nails down your bare back', 'settles between your shoulder blades and holds you there', 'strokes slowly along your spine'])}.`, grip: `${me} grips ${{ flat: x.surf === 'bed' ? 'the sheets' : x.surf === 'grass' ? 'a fistful of grass' : 'at the floor', wall: SURF[x.surf].at.replace('against ', ''), seat: SURF[x.surf].the }[SURF[x.surf].kind]}.` }[k]);
  }
  if (a.cock === 'blow') out.push(pick(['Her tongue circles the head before she takes you in again.', 'She hums, and you feel it all the way down.', 'She draws back to breathe, lips shining, then goes further than before.']));
  else if (isIn(x)) { g.p += 1; if (Math.random() < 0.55) { const pose = POSFEEL[x.pos]; x.hips = other(pose || (pos.role === 'bottom' ? ['She rolls her hips on the way down.', 'She leans her weight into it, using you.', 'She clenches as she rises, and you feel all of it.', 'She grinds down and stays there a second, greedy.'] : ['She pushes back to meet you.', 'Her hips tilt to take you deeper.', 'She rocks into it, wanting every inch.', 'She clenches round you as you pull out, trying to keep you.']), x.hips); out.push(x.hips); } }
  else if (pos.face && a.mouth === 'none' && Math.random() < 0.6) { g.p += 3; out.push(pick([`Her mouth finds yours.`, 'She sucks a mark into the side of your neck.', 'She catches your earlobe in her teeth.'])); }
  else if (!out.length) out.push(onHer ? 'She holds still and lets you work.' : 'She waits, watching to see what you’ll do.');
  return out;
}
function herMove(S, n, x) {   // someone who likes to lead sometimes rearranges you, or takes you inside her
  if (x.hers && x.lead === 'her' && !isIn(x) && POS[x.pos].role !== 'bottom' && Math.random() < 0.7) { const o = sexMoves(S).filter(m => m.kind === 'pos').map(m => m.arg.split('.')).filter(([k]) => POS[k].role === 'bottom' && (!POS[k].up || cockOut(x))); if (o.length) { const [k, s] = pick(o); setPos(S, k, s); x.movedAt = x.turn; return `${said(TAKEN[n.per].use)} ${posNow(x)}`; } }
  if (wantsYouIn(S, n, x)) { const t = goesForIt(S, n, x); if (t) return t; }
  const st = stageOf(x.partnerAro); if (!pliable(S, n) && forceful(n, x.partnerAro) && x.turn > 2 && !x.lead && (x.fights || 0) < 2 && !isIn(x) && Math.random() < 0.12 + n.dom / 500) { startFight(S, n); return `${pick(['She’s had enough of waiting.', 'Something in her snaps.', 'Her patience runs out.'])} She gets a grip on you and pushes, hard, breath hot on your cheek. She means to have you her way.`; }
  if (n.dom < 60 - st * 10 || x.turn < 3 || isIn(x) && POS[x.pos].role === 'bottom' || Math.random() > 0.05 + st * 0.05 + n.dom / 1200) return ''; const o = sexMoves(S).filter(m => m.kind === 'pos').map(m => m.arg.split('.')).filter(([k]) => POS[k].role === 'bottom' && (!POS[k].up || cockOut(x))); if (!o.length) return '';
  if (leads(S, n)) return unsaid(x, ['She tries to turn you over. You hold her where she is, and she gives in with a shiver.', 'She pushes at your shoulder to roll you. You don’t roll, and you feel her smile against you.', 'She tests your grip, finds she can’t shift you, and settles back into it.']) || 'She thinks about moving you, and thinks better of it.'; const [k, s] = pick(o); setPos(S, k, s); x.movedAt = x.turn; return `She’s had enough of being led, and moves you both. ${posNow(x)}`;
}
// She says, or shows, what she wants next. The player can go along with it or not; x.plea lasts one turn.
function herPlea(S, n, x) {
  const st = stageOf(x.partnerAro), inn = isIn(x); if (x.partnerAro >= 85 || x.movedAt === x.turn) return '';   // too close to want anything changed
  if (Math.random() > 0.06 + st * 0.11 + n.dom / 800 + (n.lib - 50) / 500) return ''; const o = [], idle = ['lh', 'rh'].filter(h => x.held !== h).sort((a, b) => (x.act[a] !== 'none') - (x.act[b] !== 'none'))[0], doing = Object.values(x.act);
  for (const [part, act, from, w] of [['mouth', 'neck', 0, 1], [idle, 'breasts', 0, 1], ['mouth', 'tits', 1, 1.5], [idle, 'finger', 1, 2], ['mouth', 'oral', 1, 2], ['cock', 'vaginal', 1, 1 + st * 2], ...(masochist(n) && (!repressed(n) || pliable(S, n)) ? [[idle, 'spank', 1, 2.5]] : [])]) if (part && st >= from && !(part === 'mouth' && x.act.mouth !== 'none') && !(inn && ['finger', 'oral', 'vaginal'].includes(act)) && !doing.includes(act) && actLock(S, part, act) === '') o.push([{ kind: 'act', part, act, key: act, label: ACTS[part][act][0] }, w]);
  if (x.condom === null && st && cockOut(x)) o.push([{ kind: 'condom', arg: x.strict ? 'new' : 'ask', key: 'condom', label: x.strict ? 'Put on another condom' : 'Talk about a condom' }, 3]);
  if (st && x.turn > 2 && x.turn - (x.movedAt ?? -9) > 3) { const role = n.dom >= 55 ? 'bottom' : 'top', l = sexMoves(S).filter(m => m.kind === 'pos' && POS[m.arg.split('.')[0]].role === role && !POS[m.arg.split('.')[0]].up); if (l.length) { const near = l.filter(m => m.arg.endsWith('.' + x.surf)), m = pick(near.length ? near : l); o.push([{ kind: 'pos', arg: m.arg, key: role, label: m.label }, 1.5]); } }
  const news = o.filter(i => i[0].key !== x.lastPlea); if (!news.length) return ''; x.plea = weighted(news); x.lastPlea = x.plea.key; return aloud(x, PLEA[x.plea.key][!mouthBusy(x) && !x.spoke && speaks(n) ? 0 : 1]);
}
const pleaOpen = S => { const x = S.sex, q = x && !x.done && !x.edge && !x.fight && !x.claim && !x.mount && x.plea; return !!q && (q.kind === 'act' ? actLock(S, q.part, q.act) === '' : sexMoves(S).some(m => m.kind === q.kind && m.arg === q.arg && !m.lock)); };   // you may have changed something since she asked
const noticed = w => { const k = w.voy >= KINKY ? 'watch' : Math.random() < 0.45 ? 'leave' : 'stay'; if (k === 'watch') w.knowVoy = true; return k; };
function crowdTurn(S, n, x) {   // people nearby notice, and it does something to her
  if (Math.random() < 0.03 && ['cafe', 'bar', 'lobby', 'supper', 'clinic', 'playground', 'corridor'].includes(x.spot)) { x.done = x.caught = true; return 'A hand comes down on your shoulder. “Not in here,” says whoever’s in charge, looking hard at a spot above your heads. “Out. Both of you.”'; }
  if (!x.crowd.length || Math.random() > 0.55) return ''; const w = S.npcs[pick(x.crowd)], k = noticed(w); if (k === 'leave') x.crowd = x.crowd.filter(i => i !== w.id);
  x.partnerAro = Math.min(100, x.partnerAro + n.exhib / 25); if (n.exhib >= KINKY) n.knowExhib = true; return pick(ONLOOKER[k])(w) + (k !== 'leave' && Math.random() < 0.6 ? ' ' + pick(sayAs(PLACE_TALK, n).seen) : '');
}
const fitsPlace = (t, x) => !(/\b(sheet|pillow)\b/i.test(t) && x.surf !== 'bed') && !(/\bthe bed\b/i.test(t) && x.surf !== 'bed');
function sexReact(n, x) {   // something to end on that fits what's happening: said if she hasn't spoken yet this turn, otherwise shown
  const hush = mouthBusy(x) || x.spoke; if (!hush && speaks(n)) { const t = talk(n, x); if (t) return aloud(x, t); } if (x.partnerAro < 45) return '';
  const bank = n.main && typeof MAIN_SEX !== 'undefined' && MAIN_SEX[n.main] ? MAIN_SEX[n.main] : CLOSE[n.per].sex;
  return aloud(x, unsaid(x, bank.filter(t => fitsPlace(t, x) && !(hush && t.includes('“')))));
}

// ---------- a turn ----------
const CONDOM_ON = {
  minah: 'She taps the packet against your chest. “Condom first, lah. Then you can have me.”',
  abg: 'She holds the packet up between two fingers. “Put it on. I’m not doing this bare.”',
  tai: 'She doesn’t smile. “Condom. I won’t go on without one.”',
  church: 'She looks at the packet, then at you, and her voice stays small. “Please. I need you to wear one.”',
  indo: 'She presses the packet into your hand. “Pakai dulu. I won’t open my legs without it.”',
  polite: 'She sets the packet on your palm. “I’d like you to wear one, please.”',
  homely: 'She finds one in the drawer and holds it out. “On. I’m not taking the risk.”',
  cool: 'She puts the packet on your stomach and waits. She doesn’t have to say it twice.',
};
const CONDOM_BARE_NO = {
  minah: 'You say you’d rather skip it. She closes her knees. “Then not inside, lah. Hands, mouth, whatever. Not my pussy.”',
  abg: 'You say you’d rather skip it. She shakes her head. “Nope. No condom, no fucking me.”',
  tai: 'You say you’d rather skip it. “Then you don’t get inside me,” she says. “Ask for something else.”',
  church: 'You say you’d rather skip it. She draws back, flushed. “Then please don’t come inside me. I can’t.”',
  indo: 'You say you’d rather skip it. She shakes her head. “Tidak. Bukan di dalam.”',
  polite: 'You say you’d rather skip it. “Then not in me,” she says. “I’m sorry. That’s the line.”',
  homely: 'You say you’d rather skip it. She covers herself with one hand. “Then keep it out of me.”',
  cool: 'You say you’d rather skip it. She shakes her head once and closes her thighs.',
};
const CONDOM_BARE_YES = {
  minah: 'You say you’d rather skip it. She bites her lip, then pulls you in. “Okay. Bare. Don’t make me regret it.”',
  abg: 'You say you’d rather skip it. She grins, already wet. “Fine. Raw. Just this time.”',
  tai: 'You say you’d rather skip it. She considers you, then opens her legs. “Bare, then. Don’t waste it.”',
  church: 'You say you’d rather skip it. She hesitates, pink, then whispers, “All right. Just tonight.”',
  indo: 'You say you’d rather skip it. She exhales. “Sekali ini. Bare.”',
  polite: 'You say you’d rather skip it. She thinks, then nods. “All right. Without one. Be careful with me.”',
  homely: 'You say you’d rather skip it. She laughs under her breath and pulls you down. “Go on, then. Bare.”',
  cool: 'You say you’d rather skip it. She looks at you, then draws you in without the packet.',
};
const CONDOM_NEW = {
  minah: 'You tear open another and roll it on. She watches, impatient. “Good. Inside. Now.”',
  abg: 'You roll on a fresh one. She hooks a finger in your waistband. “Okay. Again.”',
  tai: 'You put on another. She checks the rim with one finger and pulls you back.',
  church: 'You roll on another. She lets out a breath. “Thank you. Come back to me.”',
  indo: 'You put on another. She nods. “Lagi. Come here.”',
  polite: 'You roll on another. “Good,” she says, and opens for you again.',
  homely: 'You put on a fresh one. She pats the bed. “Right. Back in.”',
  cool: 'You roll on another. She checks it, then draws you down.',
};
function condomTalk(S, n, x, arg) {
  if (arg === 'new') { x.condom = true; return CONDOM_NEW[n.per] || CONDOM_NEW.cool; }
  if (arg === 'wear') { x.condom = true; if (x.barred) { x.no = x.no.filter(a => a !== 'vaginal'); x.barred = false; } return `You find a condom after all, and roll it on. ${said(sayAs(WORN, n))}`; }
  if (arg === 'sneak') { x.condom = false; x.hidden = true; return isIn(x) ? 'You draw all the way back, and slip the condom off where she can’t see. When you push into her again there’s nothing between you. You don’t tell her.' : 'You look away for a second, and roll the condom off where she can’t see. You don’t tell her.'; }
  if (arg === 'ask') { x.condom = !!n.wary || n.lib < 70 && n.per !== 'minah' && n.per !== 'abg' && Math.random() > 0.35; x.covered = !x.condom; const line = x.condom ? (CONDOM_ON[n.per] || CONDOM_ON.cool) : said(NOCONDOM[n.per] || NOCONDOM.cool); const body = x.condom ? wantHold(n, x) : ''; return [line, body].filter(Boolean).join(' '); }
  x.condom = false; if (n.per === 'church' || n.per === 'tai' || (n.lib < 50 && Math.random() > 0.4)) { x.no.push('vaginal'); x.barred = true; return CONDOM_BARE_NO[n.per] || CONDOM_BARE_NO.cool; }
  return CONDOM_BARE_YES[n.per] || CONDOM_BARE_YES.cool;
}
function after(S, n, x, plain) {   // the first is just the first; after that she says, or shows, what it's doing to her
  const k = x.orgasms.partner; if (k < 2) return plain && ' ' + plain; const t = spent(S, n, x, x.act.cock === 'blow', true);
  return ` ${ORDINAL[k] ? `It’s her ${ORDINAL[k]}.` : 'You’ve both lost count.'}${t ? ' ' + t : plain && ' ' + plain}`;
}
const FULL = 99.5;   // what the bar shows as 100
function climax(S, n, x) {   // she comes every time she reaches 100, whatever got her there
  if (x.done || x.partnerAro < FULL) return ''; x.orgasms.partner++; x.partnerAro = 60; const again = x.orgasms.partner > 1, wet = Math.random() < squirtChance(S, n, x), lost = wet && n.knowSquirt;   // lost: it's happened before, and she's got no words for it
  return (!lost && speaks(n) && x.act.cock !== 'blow' ? pick([`“Oh God, don’t stop—” ${nm(n)} comes hard, shaking against you.`, '“Yes, there, there—” Her whole body locks, and then lets go.', again ? `“Again? I’m— oh, again—” ${nm(n)} sounds astonished, and comes a second time before she’s finished being surprised.`.replace('a second time', x.orgasms.partner > 2 ? 'once more' : 'a second time') : `“I’m coming,” ${nm(n)} says, and only just gets it out in time.`]) : pick([`${nm(n)} comes without a word, every muscle tight, then loose.`, 'Her back bows, her mouth opens, and she comes in long, shaking waves.', again ? 'It takes her by surprise this time, quick and hard, and leaves her blinking.' : 'She goes rigid, toes to fingertips, and then it breaks over her.']))
    + (wet ? ` ${gush(S, n, x)}${again ? ` ${ORDINAL[x.orgasms.partner] ? `It’s her ${ORDINAL[x.orgasms.partner]}.` : 'You’ve both lost count.'}` : ''}${x.orgasms.partner > EUPHORIC ? [spent(S, n, x, lost || x.act.cock === 'blow', true)].filter(Boolean).map(t => ' ' + t).join('') : ''}` : (isIn(x) && (!again || Math.random() < 0.35) ? pick([' You feel it all the way along you.', ' She clamps down on you in pulses.', ' You have to stop moving; she’s holding you too tightly.']) : '') + after(S, n, x, sexTier(S) ? pick(AFTERSHOCK) : ''));
}
function sexTurn(S, kind = 'go', arg = '') {
  if (kind === 'plea') {
    if (!pleaOpen(S)) return false; const x = S.sex, q = x.plea; if (q.kind === 'act') sexPick(S, q.part, q.act); x.partnerAro = Math.min(100, x.partnerAro + 4);
    return q.kind === 'act' ? sexTurn(S) : sexTurn(S, q.kind, q.arg);
  }
  const x = S.sex; if (!x || x.done || (kind === 'go' && (x.edge || x.fight || x.claim || x.mount)) || (kind !== 'go' && !sexMoves(S).some(m => m.kind === kind && m.arg === arg && !m.lock))) return false;
  const n = S.npcs[x.id], g = { p: 0, n: 0 }, you = [], her = [], end = []; let around = '', soften = '', skip = '', fresh = false, act = true, where = '';
  x.plea = null; x.moan = ''; if (x.dazed) x.dazed--; x.spoke = !!x.dazed;
  if (kind === 'condom') { x.text = [condomTalk(S, n, x, arg), climax(S, n, x)].filter(Boolean); return true; }
  x.turn++; if (x.calm) x.calm--; if (kind === 'fight' || kind === 'claim') { x.text = kind === 'fight' ? fightTurn(S, n, x, arg) : claimTurn(S, n, x, arg); const c = climax(S, n, x); if (c) x.text.push(c); return true; }
  if (kind === 'mount' || kind === 'break') { x.text = (kind === 'mount' ? mountTurn : breakFree)(S, n, x, arg); const c = climax(S, n, x); if (c) x.text.push(c); return true; }
  if (x.leadFor && !--x.leadFor) x.lead = x.hers ? 'her' : ''; if (x.hers) { x.lead = x.lead === 'you' ? 'you' : 'her'; x.leadFor = Math.max(x.leadFor || 0, 4); } if (x.taken) { if (isIn(x)) x.lead = 'her'; else x.taken = null; }
  if (kind === 'go' && (condomFails(S, n, x) || noticesIt(S, n, x))) return true;
  if (kind === 'pos') {
    const [k, s] = arg.split('.'), top = POS[k].role === 'top'; act = false;
    if (top && n.dom >= 55 && !leads(S, n)) you.push('You try to move her. She shakes her head, smiling, and keeps you right where you are.'); else { setPos(S, k, s); you.push(`${x.shifted ? 'That won’t hold here, so you use what the place allows. ' : ''}${top ? n.dom <= 35 ? 'She lets you move her exactly how you like.' : 'You move her, and she goes with it.' : pick(['You let her have the upper hand.', 'You give way, and she takes over.', 'You let her put you where she wants you.'])} ${posNow(x)}`); }
  }
  if (kind === 'strip') {
    skip = freeHand(x); if (n.dom >= 60 && yourNext(x) && !leads(S, n)) { const k = yourNext(x), i = x.you[k]; i.on = false; you.push(`Your ${SIDE[skip]} hand reaches for her ${x.wear[arg === 'aside' ? 'under' : arg].s}, but she bats it away. “You first.” She has your ${i.s} off before you can argue.`); } else you.push(strip(S, n, x, arg, false));
    x.act[skip] = 'none'; settle(S);
  }
  if (kind === 'mine') { skip = freeHand(x); x.act[skip] = 'none'; x.you[arg].on = false; you.push(arg === 'top' ? `You pull your ${x.you.top.s} off over your head.` : `You get your ${x.you.bottom.s} off. Your ${cockWord(S)} springs free, and she looks.`); if (arg === 'bottom') { const note = sizeNote(S, n); if (note) you.push(note); } if (n.voy >= KINKY) { n.knowVoy = true; g.n += 6; } settle(S); }
  if (kind === 'ask' && arg === 'strip') { act = false; you.push(`You ask her to undress for you. ${strip(S, n, x, herNext(x), true)}`); g.n += n.exhib * 0.08; g.p += 5; }
  if (kind === 'ask' && arg === 'self') { act = false; you.push('You ask her to touch herself while you watch.'); }
  if (kind === 'move') {
    const ok = arg === 'home' || arg === 'hers' || willing(S, n, arg) || n.exhib >= 40;
    if (!ok) { x.text = [`You ask if she’d rather go to ${TO[arg] || arg}. She shakes her head. “Not there.”`]; return true; }
    const spot = arg === 'home' || arg === 'hers' ? '' : arg; x.spot = spot; x.place = spot || 'room'; x.surf = SURFACES[x.place][0]; x.pos = Object.keys(POS).find(k => POS[k].kind === SURF[x.surf].kind && !POS[k].up && !POS[k].pair) || x.pos; settle(S);
    if (arg === 'home') { S.loc = 'home'; S.guest = n.id; S.convo.where = 'home'; } else if (arg === 'hers') { S.convo.where = 'apt'; } else { S.convo.where = arg === 'lift' || arg === 'toilet' ? arg : 'place'; if (PLACES[arg]) S.loc = arg; }
    const [k, s] = openPose(x.place); setPos(S, k, s); x.crowd = []; x.seen = false; x.text = [`You ask her to move. She nods. You put yourselves in order enough to cross the building, and nothing that was still on comes off. ${posNow(x)} ${undressedDesc(n, x.wear)}`]; return true;
  }
  if (kind === 'hold') { x.playerAro = Math.max(45, x.playerAro - 10 - S.player.skills.control * 0.12); you.push('You slow right down and hold back, breathing hard.'); if (!x.used.includes('control')) x.used.push('control'); }
  if (kind === 'resist') {
    x.edge = false; x.calm = RESPITE; x.playerAro = 68; if (!x.used.includes('control')) x.used.push('control');
    x.text = [pick(RESIST), x.act.cock === 'blow' ? 'She lets you slip from her mouth and waits, lips wet, until you’re ready.' : said(sayAs(RESISTED, n))]; return true;
  }
  if (kind === 'cum') { x.playerAro = 100; x.edge = false; where = arg; }
  if (kind === 'go') {
    for (const h of ['lh', 'rh']) if (x.act[h] === 'free') { if (leads(S, n)) { x.held = x.holder = ''; x.act[h] = 'none'; you.push(`You work your ${SIDE[h]} hand free.`); } else { x.act[h] = 'hold'; you.push(`You try to slip your ${SIDE[h]} hand free. She tightens her grip and smiles.`); } }
    const t = herReach(S, n, x); if (t) { you.push(t); fresh = !!x.held; }
    for (const h of ['lh', 'rh']) if (x.act[h] === 'spank' && n.maso < 35) { if (!x.no.includes('spank')) { x.no.push('spank'); n.noSpank = true; you.push(`Your ${SIDE[h]} hand comes down on her ass. ${said(sayAs(SMACK, n).no)}`); } x.act[h] = 'none'; }
    if (['lh', 'rh'].some(h => x.act[h] === 'light') && repressed(n) && x.partnerAro >= YIELDS && !pliable(S, n)) { n.soft = tick(S); n.knowMaso = true; x.lead = 'you'; x.leadFor = 6; g.n += 6; soften = pick(SOFTEN.filter(t => !(t.includes('“') && (x.act.mouth === 'kiss' || x.act.cock === 'blow')))); }
    if (x.act.cock === 'anal' && !x.okAnal) { if (n.skills.anal >= 40 || x.partnerAro >= 70) x.okAnal = true; else { x.no.push('anal'); x.act.cock = 'grind'; you.push('You nudge against her ass, and she stops you with a hand on your hip. “Not there,” she says. You leave it.'); } }
  }
  if (act && kind !== 'cum') { you.push(...yourTurn(S, n, x, g, skip)); if (!you.length) you.push('You hold still for a moment, and just look at her.'); }
  if (soften) you.push(aloud(x, soften));
  if (kind !== 'cum') { const m = kind === 'go' ? herMove(S, n, x) : ''; if (m) her.push(m); else her.push(...herTurn(S, n, x, g, fresh, arg === 'self')); }
  if (kind !== 'hold') x.playerAro += g.p * 0.45; x.partnerAro += g.n * 0.45 * (0.85 + (S.player.sex ?? 20) / 250); x.playerAro = clamp(x.playerAro, 0, x.calm ? 99 : 100); x.partnerAro = clamp(x.partnerAro, 0, 100); if (x.partnerAro >= FULL) x.peaked = true;
  const joy = act && kind !== 'cum' && x.partnerAro < FULL && x.movedAt !== x.turn ? (x.orgasms.partner > 1 && Math.random() < (x.orgasms.partner > EUPHORIC ? 0.6 : 0.3) && aloud(x, spent(S, n, x, mouthBusy(x) || x.spoke))) || enjoy(S, n, x) : ''; let last = [];
  const came = aloud(x, climax(S, n, x)); if (x.dazed) { x.spoke = true; if (x.moan.includes('“')) x.moan = unsaid(x, sayAs(MANNER_THRUST, n)[x.beat] || []); } if (came) end.push(came); else if (squirts(n) && x.partnerAro >= 85 && Math.random() < 0.4) end.push(pick(SURF[x.surf].kind === 'flat' || POS[x.pos].down ? PRESSURE.slice(0, 2) : PRESSURE));
  else if (x.playerAro < 100 && kind !== 'pos' && kind !== 'cum' && !x.fight && !x.mount && x.movedAt !== x.turn) { const t = aloud(x, partnerTalk(S, n, x) || loveTalk(n, x)) || (Math.random() < (sexTier(S) > 1 ? 0.35 : 0.5) ? sexReact(n, x) : ''); if (t) end.push(t); }
  if (kind === 'cum') { x.fight = null; last = finish(S, n, x, where); } else if (x.playerAro >= (x.calm === 0 ? 98.9 : FULL)) { x.playerAro = 100; x.edge = true; x.mount = null; last = [pick(EDGE), wishSaid(S, n, x)]; }
  if (!x.done && !x.fight && !x.mount && x.playerAro < 100 && kind !== 'cum') { const t = x.dazed ? '' : herPlea(S, n, x); if (t) end.push(t); }
  if (x.spot && x.seen && !x.done) { const t = crowdTurn(S, n, x); if (t) around = t; if (x.caught) x.plea = x.fight = x.mount = null; }
  else if (x.spot && !x.done && !S.convo.watched && Math.random() < (NOOKS[x.spot] || [0, 0.2])[1] * (isIn(x) && /rough/.test(x.pace) ? 0.5 : 0.35)) { end.push(walkIn(S, n, x.spot)); if (S.convo.watched) x.partnerAro = Math.min(100, x.partnerAro + 10); if (S.convo.caught) { x.done = x.caught = true; x.fight = x.mount = null; } }
  const late = climax(S, n, x); if (late) end.push(late);
  if (x.done) x.edge = false; x.text = [you.join(' '), x.moan, her.join(' '), joy, end.join(' '), around, ...last].filter(Boolean);
  if (!x.done && !x.fight && !x.claim && !x.mount && !x.edge && !x.rushed && rushCharge(S, n)) { x.rushed = true; startFight(S, n); x.text.push(RUSH[n.per] || RUSH.cool); }
  return true;
}
function finish(S, n, x, where) {   // [what you do, then how she takes it]
  const c = cockWord(S), b = coverB(x.wear), g = coverG(x.wear), pos = POS[x.pos], hot = x.partnerAro; where = where || (isIn(x) ? 'inside' : x.act.cock === 'blow' ? 'mouth' : 'on'); const w = wish(S, n, x, where), hole = x.act.cock === 'anal' ? 'ass' : 'pussy';
  const own = where === 'inside' ? x.condom ? `You bury your ${c} in her ${hole} and come hard, the condom still on.` : `You bury your ${c} in her ${hole} and come deep inside her.` : where === 'mouth' ? 'You come in her mouth, one hand braced beside her.' : !cockOut(x) ? `You come in your ${x.you.bottom.s}, pressed up against her.`
    : `${isIn(x) ? 'You pull out and come' : 'You come'} across her ${pos.up ? b.lvl ? b.item.s : `${bustWord(n)} breasts` : pos.face ? b.lvl ? b.item.s : 'stomach and breasts' : g.lvl ? g.item.s : g.skirt ? 'thighs' : 'back and ass'}.`;
  let together = ''; if (where === 'inside' && hot >= 85) { x.partnerAro = 100; together = `It tips her over with you. ${climax(S, n, x)}`; }
  const asks = !x.told && (w === 'torn' || w === 'no') && where !== 'on' ? where === 'mouth' ? said(sayAs(FINISH, n).mouth[1]) : w === 'no' ? said(sayAs(FINISH, n).out) : said(FINALE[n.per].torn) : '';   // you didn't wait for the edge, so she says it now
  x.done = true; x.touched = true; x.orgasms.player++; if (where === 'inside' && !x.condom) x.cream = (x.cream || 0) + 1; const after = takesIt(S, n, x, where, w, hot, !!together); return [asks, own, together, ...after, ...startGlow(S, n, x, where)].filter(Boolean);
}

// Leave the session: on to the "after" scene, or back to the conversation if it never got past kissing.
function endSex(S) {
  const x = S.sex, n = S.npcs[x.id]; S.sex = null; S.convo.offer = S.convo.near = false; const p = partnerOf(S, n), h = history(n);
  if (x.touched || x.done) { if (!h.sex++) n.past = (n.past || 0) + 1; h.her += x.orgasms.partner; h.you += x.orgasms.player; h.cream += x.cream || 0; maybeConceive(S, n, x); }   // what goes on her sheet
  if (x.seen && (x.touched || x.done)) { news(S, `You and ${nm(n)} were seen at it ${x.spot === 'rooftop' ? 'on' : 'in'} the ${PLACES[x.spot].name.toLowerCase()}, in front of everyone. Nobody is talking about anything else.`); if (p && !isOpen(n)) up(p, 'sus', 40); }
  if (x.caught) { S.convo.lines = [`You both scramble for your clothes. ${nm(n)} is dressed first.`]; S.convo.beats = 0; return; }
  if ((x.mount || x.taken) && !x.done) { S.convo.lines = [`“Stop,” you say, and she does, that second. ${x.taken ? 'She lifts herself off you, and lets go of your wrist.' : 'Her hands come off you.'} “Okay,” says ${nm(n)}, out of breath. “Okay. Are you all right?”`, 'You tell her you are. She sits beside you and gets her breath back, and leaves it to you whether she stays.']; up(n, 'tr', 2); return; }
  if (x.fight && !x.done) { S.convo.lines = [`“Stop,” you say, and she does, that second. Her hands come off you. “Okay,” says ${nm(n)}, getting her breath back. “You all right?”`, 'You are. She sits down next to you, not touching, until you lean over and bump her shoulder.']; up(n, 'tr', 2); return; }
  if (!x.touched && !x.done) { S.convo.lines = [`You slow down, and stop there. ${nm(n)} rests her head on your shoulder for a while.`]; return; }
  for (const k of x.used) S.player.skills[k] = Math.min(95, S.player.skills[k] + 1);
  if (x.cross) { up(n, 'tr', x.betrayed ? -40 : -14); up(n, 'att', x.betrayed ? -25 : -6); turnedDown(S, n); if (x.betrayed) n.noDay = S.day + 3; }
  if (x.orgasms.partner && !x.cross) charm(S, n, 3); const was = S.player.sex ?? 20, now = Math.min(100, was + Math.max(1, Math.round((3 + x.orgasms.partner * 2) * (1 - was / 130)))); S.player.sex = now;
  S.scene = { id: n.id, pages: x.betrayed ? [`${n.first} gets dressed with her back to you, and she doesn’t hurry, and she doesn’t speak. She won’t want to see you for some days. She’ll remember it for longer than that.`] : x.cross ? [`She’s dressed before you are. ${speaks(n) ? `“I’m not talking about it today,” says ${n.first}. “Ask me how I am tomorrow. Mean it.”` : `${n.first} stops on her way past, looks at you, and thinks better of whatever it was.`} Then she’s gone.`] : x.cuddled ? [x.cuddleText || `You stay like that for a long time, with ${n.first} asleep against you, and don’t think about anything at all.`] : x.spot ? [`${n.first} puts her clothes straight, checks yours, and does up your top button. Then she kisses you once more and slips out first, so nobody sees you leave together.`] : fillScene(chooseScene(LIB, S, n, 'after'), S, n), i: 0, then: 'sex', wet: !x.cross && !x.spot && x.squirts && x.surf === 'bed', note: now > was ? `Your sex skill is now ${now}.` : '', stay: !x.spot && !x.cross && !x.betrayed && !x.awol && (S.loc === 'home' || String(S.loc).startsWith('apt:')), came: x.orgasms.partner > 0, where: S.loc };
  if (x.awol && p && p.id === x.awol && secretly(n) && !x.betrayed) { S.scene.pages.push(`${x.cream ? 'She goes back with your come still inside her. ' : ''}${said(sayAs(BACK_TO_HIM, n)).replace(/\{he\}/g, p.first)}`); up(p, 'sus', 8 * P[p.per].sus); } S.convo.awol = '';
  if (S.scene.wet) S.scene.pages.unshift(pick([`The sheets are a lost cause. You and ${n.first} pull them off together, laughing, and lie down on the bare mattress.`, `${n.first} finds the one dry corner of the bed and makes room in it for two.`]));
}
