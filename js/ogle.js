// Ogle / look at body parts during conversation.
// The look names what she is actually wearing. Her reaction is her own.

const OGLE = {
  minah: {
    chest: ['She catches you and laughs, loud. “Eh, my eyes up here. Or not, can also.”', 'She pushes her chest out and grins, daring you to keep looking.', '“Stare lah. I dressed for it.”'],
    ass: ['She looks back. “You looking at my ass ah?” She sounds pleased.', 'She shifts her hips and laughs under her breath.', '“Enjoy. I know you looking.”'],
    legs: ['She sticks one leg out. “What, you checking?”', 'She laughs and leaves her legs exactly where you can see them.', '“Like the view or not?”'],
    bareChest: ['She laughs and doesn’t cover herself. “See already, what.”', '“Like or not?” she says, bare, and waits.', 'She laughs and lets you look.'],
    bareAss: ['She looks back, bare, and wiggles once. “Well?”', 'She doesn’t turn away. She wants you looking.', '“Still looking? Good.”'],
    bareLegs: ['She opens her knees and grins.', 'She slides one bare foot up her calf and watches your face.', 'She laughs and leaves her legs open.'] },
  abg: {
    chest: ['She notices and adjusts her top, then leaves it lower than before.', '“Oh my god, you’re staring,” she says, and doesn’t mind.', 'She giggles and doesn’t pull the top back up.'],
    ass: ['She looks back over her shoulder and giggles.', 'She pops one hip and waits for you to say something.', '“You like?” she asks, and doesn’t turn away.'],
    legs: ['She crosses her legs and makes sure you see.', 'She swings one slipper and watches your eyes.', 'She uncrosses them slowly and giggles.'],
    bareChest: ['She covers herself for a second, then drops her hands, giggling.', '“Don’t tell anyone,” she whispers, bare, and lets you look.', 'She giggles and stays bare.'],
    bareAss: ['She looks back, bare, and squeaks, then stays there.', 'She peeks over her shoulder and doesn’t cover up.', 'She giggles and lets you look.'],
    bareLegs: ['She stretches her bare legs and giggles.', 'She lets her knees fall open and bites her lip.', 'She watches your face and doesn’t close them.'] },
  tai: {
    chest: ['She notices and lets you look, unhurried.', 'She doesn’t adjust a thing. She waits to see if you look again.'],
    ass: ['She glances back once, cool, and leaves the view as it is.', 'She shifts her weight and says nothing.'],
    legs: ['She crosses her legs towards you and holds still.', 'She lets you look, and doesn’t hurry to cover them.'],
    bareChest: ['She stands bare and lets you look, chin level.', 'She doesn’t cover herself. She watches your face.'],
    bareAss: ['She looks back, bare, and waits.', 'She stays still and lets you see her.'],
    bareLegs: ['She stretches one bare leg and keeps her eyes on you.', 'She leaves her knees easy and doesn’t look away.'] },
  church: {
    chest: ['She notices and touches the cross at her throat, ears pink.', 'She looks down, then away, and doesn’t quite cover herself.'],
    ass: ['She feels the look and goes still, then glances back, flushed.', 'She draws her clothes straight and leaves them there.'],
    legs: ['She presses her knees together and keeps her eyes lowered.', 'She tugs her hem, then stops, aware of you.'],
    bareChest: ['She covers her breasts, then slowly lowers her hands.', 'She looks at you, bare, and her lips move without a sound.'],
    bareAss: ['She looks back, bare, face burning, and doesn’t turn away.', 'She reaches for nothing. She lets you see her.'],
    bareLegs: ['She draws her bare knees up, then lets them down again.', 'She watches your eyes and forgets to look away.'] },
  indo: {
    chest: ['She follows your eyes, understands, and smiles at the floor.', 'She looks down at herself, then up at you, pink and curious.'],
    ass: ['She glances back, surprised, then pleased that you looked.', 'She shifts, not sure whether to turn away or stay.'],
    legs: ['She looks at her legs as if seeing them the way you do.', 'She smooths the cloth over her legs and leaves her hand there.'],
    bareChest: ['She covers herself, then peeks at you and lowers her hands.', '“You like?” she asks, quiet, and lets you look.'],
    bareAss: ['She looks back, startled, then smiles and stays bare.', 'She doesn’t know where to put her hands. She leaves them at her sides.'],
    bareLegs: ['She looks at her bare legs, then at you, and smiles.', 'She presses her knees together, then lets them ease apart.'] },
  polite: {
    chest: ['She notices and smiles, a little flushed, and lets you look.', 'She tucks her hair back and doesn’t tell you off.'],
    ass: ['She glances back, surprised, then smiles and stays.', 'She smooths her clothes and lets your eyes stay.'],
    legs: ['She crosses her ankles, then sees you looking, and leaves them.', 'She smiles down at her legs, then at you.'],
    bareChest: ['She covers herself, then lowers her hands, cheeks pink.', 'She lets you look, and her breath catches.'],
    bareAss: ['She looks back, bare, and smiles despite herself.', 'She holds still, pink, and lets you see her.'],
    bareLegs: ['She lets her bare knees ease apart, watching you.', 'She doesn’t reach for her clothes. She waits.'] },
  homely: {
    chest: ['She catches you and laughs, warm. “Aiyah. Looking, is it?”', 'She pats her blouse and lets you look anyway.'],
    ass: ['She looks back. “I felt that,” she says, smiling.', 'She shifts her hips and doesn’t fuss.'],
    legs: ['She looks down at her legs and laughs.', 'She leaves them where you can see, still smiling.'],
    bareChest: ['She covers herself, then laughs and lowers her hands.', '“Oh, look at you,” she says, bare, and lets you.'],
    bareAss: ['She looks back, bare, and shakes her head, smiling.', 'She stays where she is and lets you look.'],
    bareLegs: ['She stretches her bare legs and laughs, soft.', 'She lets her knees ease and watches you.'] },
  cool: {
    chest: ['She notices. She doesn’t move. She lets you look.', 'Her eyes stay on yours. She offers no help and no rebuke.'],
    ass: ['She glances back once, and looks away again.', 'She stays where she is. The look is allowed.'],
    legs: ['She keeps her legs still and lets your eyes stay.', 'She doesn’t hide them.'],
    bareChest: ['She stands bare and doesn’t cover her breasts.', 'She meets your eyes and lets the look continue.'],
    bareAss: ['She looks back, bare, expression unchanged.', 'She stays bare and lets the look go on.'],
    bareLegs: ['She leaves her bare legs as they are.', 'She watches you look, and her breath gives her away.'] },
};

function ogleLook(S, n, part) {
  const w = outfitFor(S, n), b = coverB(w), g = coverG(w);
  if (part === 'chest' || part === 'tits') return b.lvl === 0 ? 'You look at her bare breasts.' : b.lvl === 1 ? `You look at her chest, ${b.item.n} and nothing over it.` : b.lvl === 1.5 ? `You look at her chest. Her ${b.item.s} is thin, and there’s no bra under it.` : `You look at her chest, at her ${b.item.s}.`;
  if (part === 'ass') return g.lvl === 0 && !g.skirt ? 'You look at her bare ass.' : g.skirt ? `You look at her ass under her ${g.skirt.s}.` : `You look at her ass in her ${g.item.s}.`;
  if (part === 'legs') { const leg = on(w.bottom) ? w.bottom : on(w.top) && w.top.dress ? w.top : null; return leg ? `You look at her legs, ${leg.skirt ? 'under' : 'in'} her ${leg.s}.` : 'You look at her bare legs.'; }
  return 'You look her over.';
}
function ogleBare(S, n, part) {
  const w = outfitFor(S, n);
  if (part === 'chest' || part === 'tits') return coverB(w).lvl === 0;
  if (part === 'ass') { const g = coverG(w); return g.lvl === 0 && !g.skirt; }
  if (part === 'legs') return !on(w.bottom) && !(on(w.top) && w.top.dress);
  return false;
}
function ogleReact(S, n, part) {
  part = part || 'chest';
  const lines = OGLE[n.per], bare = ogleBare(S, n, part), key = bare ? { chest: 'bareChest', tits: 'bareChest', ass: 'bareAss', legs: 'bareLegs' }[part] : part;
  const react = lines && lines[key] ? pick(lines[key]) : 'She notices your eyes and lets the look sit.';
  return `${ogleLook(S, n, part)} ${react}`;
}
function doOgle(S, n, part) {
  const c = S.convo;
  if (!c || n.g !== 'f') return;
  c.beats--;
  c.lines = [ogleReact(S, n, part || 'chest')];
  if (n.aro < 80) n.aro = Math.min(100, n.aro + (n.att > 40 ? 4 : 1));
}
