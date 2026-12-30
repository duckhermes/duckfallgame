// Ogle / look at body parts during conversation.
// The look names what she is actually wearing. Her reaction is her own.

const OGLE_PARTS = ['chest', 'ass', 'legs', 'face'];
const OGLE = {
  overachiever: {
    chest: ['She notices, and her pen stops. She lets you look a moment longer than she meant to.', 'She straightens her top, then leaves it, watching to see if you look again.'],
    ass: ['She feels your eyes and glances back, one eyebrow up, and doesn’t turn away.', 'She shifts her weight, as if the look were a mark she intends to beat.'],
    legs: ['She crosses them, then uncrosses them, and pretends that was for comfort.', 'She looks down at her own legs, then at you, and almost smiles.'],
    bareChest: ['Her breath catches. She doesn’t cover herself. “Well,” she says, and lets you look.', 'She stays still, nipples tight, and watches your face instead of hiding.'],
    bareAss: ['She looks back over her shoulder, bare, and holds the look.', 'She doesn’t reach for anything to cover herself. She waits.'],
    bareLegs: ['She lets her knees ease apart a little, watching you notice.', 'She runs a hand down her thigh, slow, and leaves it there.'] },
  party: {
    chest: ['She catches you looking and pushes her chest out, delighted.', '“Enjoying the view?” she says, and doesn’t fix a thing.'],
    ass: ['She looks back, grins, and gives her hips a little shake.', '“Caught you,” she says, pleased, and doesn’t turn round.'],
    legs: ['She sticks one leg out and points her toe, showing it off.', 'She laughs. “Go on, look. I dressed for it.”'],
    bareChest: ['She cups her breasts for a second, then drops her hands and lets you stare.', '“Like them?” she says, and arches so you get a better look.'],
    bareAss: ['She wiggles, bare and shameless, looking back at you.', '“Take your time,” she says, and stays bent just long enough.'],
    bareLegs: ['She slides one bare foot up her other calf and grins.', 'She opens her knees and laughs at your face.'] },
  artist: {
    chest: ['She looks down, sees where your eyes went, and goes pink to the ears.', 'She folds her arms, then unfolds them, not sure which is worse.'],
    ass: ['She turns a little away, then stops, and lets you look.', 'Her ears go red. She doesn’t tell you to stop.'],
    legs: ['She tugs her hem, then leaves it, watching your eyes.', 'She presses her knees together and glances up at you.'],
    bareChest: ['She covers herself with one arm, then lowers it, trembling.', 'She looks at the floor, bare, and lets you see her anyway.'],
    bareAss: ['She freezes, then looks back, face burning.', 'She reaches for a sheet, misses, and leaves herself bare.'],
    bareLegs: ['She draws her knees up, then slowly lets them down again.', 'She watches your eyes on her bare legs and forgets to breathe.'],
  },
  influencer: {
    chest: ['She turns a little, finding the better angle, and lets you look.', 'She notices and adjusts her top as if for a photo, then stops herself.'],
    ass: ['She glances back, checks the angle, and stays where she is.', 'She shifts her weight onto one hip, giving you the view.'],
    legs: ['She crosses her legs the long way and watches you notice.', 'She smooths a hand down her thigh, slow enough to be seen.'],
    bareChest: ['She almost reaches for her phone, then doesn’t. She lets you look.', 'She lifts her chin, bare, and watches your reaction instead of her own.'],
    bareAss: ['She looks back, bare, and holds still as if for a picture she won’t take.', 'She arches a little, then laughs under her breath.'],
    bareLegs: ['She stretches her bare legs out and lets you look.', 'She points one bare foot and waits to see if you keep looking.'] },
  newcomer: {
    chest: ['She follows your eyes, understands, and smiles, looking down.', 'She looks down at herself, then up at you, pink and curious.'],
    ass: ['She glances back, surprised, then pleased that you looked.', 'She shifts, not sure whether to turn away or stay.'],
    legs: ['She looks at her legs as if seeing them the way you do.', 'She smooths the cloth over her legs and leaves her hand there a moment.'],
    bareChest: ['She covers herself, then peeks at you and lowers her hands.', '“You like?” she asks, quiet, and lets you look.'],
    bareAss: ['She looks back, startled, then smiles and stays bare.', 'She doesn’t know where to put her hands. She leaves them at her sides.'],
    bareLegs: ['She looks at her bare legs, then at you, and smiles.', 'She presses her knees together, then lets them ease apart.'] },
  newlywed: {
    chest: ['She catches you looking and touches her ring, colour rising.', 'She looks away, then back, and doesn’t cover herself.'],
    ass: ['She feels the look and glances over her shoulder, guilty and warm.', 'She straightens, then lets her hips settle again.'],
    legs: ['She crosses her legs and holds still, watching you.', 'She tugs her hem down, then stops halfway.'],
    bareChest: ['She covers her breasts, then lets her hands fall, breathing hard.', 'She looks at you, bare, and doesn’t reach for her clothes.'],
    bareAss: ['She looks back, bare, and bites her lip.', 'She stays where she is, ring bright on her hand.'],
    bareLegs: ['She lets her bare knees part, then closes them, then opens them again.', 'She watches your eyes on her legs and doesn’t look away.'] },
  shark: {
    chest: ['She notices and holds your eye, as if the look were a bid.', 'She doesn’t adjust a thing. She waits to see what you do with it.'],
    ass: ['She glances back once, cool, and lets the look land.', 'She shifts her stance and leaves the view exactly as it is.'],
    legs: ['She crosses her legs and keeps her eyes on you.', 'She taps one heel, aware of your attention, and doesn’t mind it.'],
    bareChest: ['She stands bare and lets you look, chin level.', '“Go on,” she says. “You were looking anyway.”'],
    bareAss: ['She looks back, bare, unbothered, and waits.', 'She doesn’t cover herself. She expects you to keep looking.'],
    bareLegs: ['She stretches one bare leg and watches you watch it.', 'She leaves her knees apart and raises an eyebrow.'] },
  freespirit: {
    chest: ['She catches you looking and smiles, loose and pleased.', 'She stretches, slow, and lets the look land where it wants.'],
    ass: ['She looks back, easy, and sways her hips once.', '“Mm,” she says. “I felt that.”'],
    legs: ['She stretches her legs out and wiggles her toes at you.', 'She laughs softly and leaves them where you can see.'],
    bareChest: ['She breathes, bare, and lets you look.', 'She smiles and doesn’t cover her breasts.'],
    bareAss: ['She looks back, bare, humming, and stays there.', 'She shifts her weight and lets you see all of her.'],
    bareLegs: ['She opens her bare knees and smiles at you.', 'She runs a hand down her thigh, unhurried.'] },
  gossip: {
    chest: ['She catches you and grins. “Oh, I’m telling,” she says, and lets you look anyway.', 'She adjusts her sunglasses and pushes her chest out a fraction.'],
    ass: ['She looks back. “Saw that,” she says, delighted.', 'She swishes her hips and waits for you to admit it.'],
    legs: ['She crosses her legs and watches you over the rims of her glasses.', '“My legs,” she says. “I know. Look properly.”'],
    bareChest: ['She covers herself with one hand, laughing, then drops it.', '“Well, now you’ve seen,” she says, bare and pink.'],
    bareAss: ['She looks back, bare, and fans herself.', '“Not a word,” she says, and doesn’t turn away.'],
    bareLegs: ['She kicks one bare foot and grins.', 'She lets her knees fall open and raises her eyebrows.'] },
  nurse: {
    chest: ['She notices, tired and amused, and lets the look pass.', 'She glances down, then at you, and the corner of her mouth moves.'],
    ass: ['She looks back, one hand at the small of her back, and doesn’t fuss.', 'She shifts her weight and lets you look.'],
    legs: ['She stretches her legs, practical, and sees you watching.', 'She rubs one calf and catches your eye.'],
    bareChest: ['She looks down at her bare breasts, then at you, and stays still.', 'She doesn’t cover up. She just breathes out.'],
    bareAss: ['She looks back, bare, too tired to be shy about it.', 'She rests a hand on her hip and lets you look.'],
    bareLegs: ['She stretches her bare legs and watches your face.', 'She leaves them bare and doesn’t reach for a sheet.'] },
  neglected: {
    chest: ['She notices, and something in her face softens. She lets you look.', 'She looks down at herself, surprised, as if she’d forgotten she could be seen.'],
    ass: ['She glances back, hesitant, then stays where she is.', 'She smooths her dress and lets your eyes stay.'],
    legs: ['She looks at her legs, then at you, and almost smiles.', 'She uncrosses them slowly, watching to see if you noticed.'],
    bareChest: ['She covers herself, then lowers her hands because you are still looking.', 'Her eyes shine. She lets you see her bare breasts.'],
    bareAss: ['She looks back, bare, and holds still for you.', 'She doesn’t hide. She looks as if she wants to be looked at.'],
    bareLegs: ['She lets her bare knees part, shy and hopeful.', 'She watches your eyes on her legs and leans a little closer.'] },
  divorcee: {
    chest: ['She catches you looking and laughs, low. “Go on,” she says.', 'She squares her shoulders and lets you have the view.'],
    ass: ['She looks back, red mouth curved. “Like what you see, handsome?”', 'She shifts her hips and doesn’t pretend she didn’t feel it.'],
    legs: ['She crosses her legs slowly, making sure you see.', 'She runs a hand down her thigh and raises an eyebrow.'],
    bareChest: ['She puts her hands on her hips, bare, and lets you stare.', '“Nineteen years,” she says. “Look as long as you like.”'],
    bareAss: ['She looks back, bare, and smacks her own hip lightly.', 'She stays bent a moment, grinning over her shoulder.'],
    bareLegs: ['She stretches her bare legs and points a toe.', 'She opens her knees and watches you watch.'] },
  queenbee: {
    chest: ['She notices and lifts a hand, then lowers it. She lets you look.', 'She touches her pearls and holds still.'],
    ass: ['She glances back, severe, and doesn’t tell you off.', 'She straightens her clothes and leaves the rest to you.'],
    legs: ['She crosses her ankles, then sees your eyes, and uncrosses them.', 'She smooths her clothes and keeps her chin up.'],
    bareChest: ['She stands bare and does not cover herself. Her hand goes to her pearls.', 'She lets you look, colour high in her face, chin still up.'],
    bareAss: ['She looks back, bare, and says nothing.', 'She holds the look, pearls the only thing still in place.'],
    bareLegs: ['She keeps her bare knees together, then lets them ease.', 'She watches you look and doesn’t reach for anything to cover them.'] },
  devout: {
    chest: ['She notices and touches her pendant, colour rising above her collar.', 'She looks down, then away, and doesn’t quite cover herself.'],
    ass: ['She feels the look and goes still, then glances back, troubled and warm.', 'She draws her clothes straight and leaves them there.'],
    legs: ['She presses her knees together and keeps her eyes lowered.', 'She tugs her hem, then stops, aware of you.'],
    bareChest: ['She covers her breasts with both hands, then slowly lowers them.', 'She looks at you, bare, and her lips move without a sound.'],
    bareAss: ['She looks back, bare, face burning, and doesn’t turn away.', 'She reaches for nothing. She lets you see her.'],
    bareLegs: ['She draws her bare knees up, then lets them down again.', 'She watches your eyes and forgets to look away.'] },
  fitness: {
    chest: ['She catches you looking and rolls her shoulders, pleased.', 'She doesn’t hide it. She stands taller.'],
    ass: ['She looks back, grins, and flexes without meaning to.', '“Checking my form?” she says.'],
    legs: ['She stretches one leg and watches you watch the muscle.', 'She bounces once on her toes and lets you look.'],
    bareChest: ['She stands bare, chest rising, and lets you look.', 'She doesn’t cover her breasts. She watches your face.'],
    bareAss: ['She looks back, bare, and holds the pose.', 'She shifts her weight and lets you see her.'],
    bareLegs: ['She stretches her bare legs and grins.', 'She opens her knees and waits, competitive even now.'] },
  widow: {
    chest: ['She notices and smiles, unhurried, and lets you look.', 'She touches the silk at her throat and leaves the view as it is.'],
    ass: ['She glances back, amused. “Take your time, darling.”', 'She shifts her weight and stays where you can see.'],
    legs: ['She crosses one silk knee over the other, slowly.', 'She lets you look, and doesn’t hurry to cover them.'],
    bareChest: ['She lets you look at her bare breasts, calm and pleased.', 'She doesn’t cover herself. She watches you enjoy it.'],
    bareAss: ['She looks back, bare, and smiles.', 'She stays still and lets the look last.'],
    bareLegs: ['She stretches her bare legs and points one foot.', 'She leaves her knees easy and watches you.'] },
  performer: {
    chest: ['She catches you looking and gives you the better profile.', 'She presses a hand to her chest, delighted to be seen.'],
    ass: ['She looks back, lashes lowered. “An audience,” she says.', 'She turns just enough to give you the line of her hip.'],
    legs: ['She extends one leg as if the room were a stage.', 'She points her toe and waits for the applause in your face.'],
    bareChest: ['She lets the look land on her bare breasts and holds the pose.', 'She lifts her chin, bare, and forgets to make it a performance.'],
    bareAss: ['She looks back, bare, and holds it for the full beat.', 'She doesn’t cover herself. She lets you have the scene.'],
    bareLegs: ['She stretches her bare legs and smiles.', 'She opens her knees, then laughs, caught being real.'] },
  matchmaker: {
    chest: ['She notices and goes pink, then pats her sleeve and lets you look.', 'She looks down, flustered, and doesn’t tell you off.'],
    ass: ['She glances back, startled, then smiles despite herself.', 'She smooths her clothes and stays where she is.'],
    legs: ['She crosses her ankles and peeks at you.', 'She tugs her hem, then leaves it, pink.'],
    bareChest: ['She covers herself, then laughs, pink, and lowers her hands.', '“Oh, dear,” she says, bare, and lets you look.'],
    bareAss: ['She looks back, bare, and hides her smile in her shoulder.', 'She stays still, glasses slipping, and lets you see.'],
    bareLegs: ['She presses her bare knees together, then lets them ease.', 'She looks at you, pink, and doesn’t reach for her clothes.'] },
  icequeen: {
    chest: ['She notices. She doesn’t move. She lets you look.', 'Her eyes stay on yours. She offers no help and no rebuke.'],
    ass: ['She glances back once, cool, and looks away again.', 'She stays where she is. The look is allowed.'],
    legs: ['She keeps her legs still and lets your eyes stay.', 'She doesn’t cross them. She doesn’t hide them.'],
    bareChest: ['She stands bare and doesn’t cover her breasts.', 'She meets your eyes and lets the look continue.'],
    bareAss: ['She looks back, bare, expression unchanged.', 'She holds still and lets you see her.'],
    bareLegs: ['She leaves her bare legs as they are.', 'She watches you look, and her breath gives her away.'] },
  latebloomer: {
    chest: ['She catches you looking and beams, startled and pleased.', 'She looks down at herself, then at you. “Oh,” she says.'],
    ass: ['She looks back, delighted. “Were you looking?”', 'She shifts her hips, curious what you’ll do.'],
    legs: ['She looks at her legs, then sticks one out to see your face.', 'She laughs and lets you look.'],
    bareChest: ['She looks down at her bare breasts, amazed, and lets you look too.', '“Is this all right?” she asks, and doesn’t cover them.'],
    bareAss: ['She looks back, bare, grinning. “Go on, then.”', 'She stays bare and watches your reaction.'],
    bareLegs: ['She stretches her bare legs and laughs.', 'She opens her knees, curious, and watches you.'] },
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
