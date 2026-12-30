// Ogle / look at body parts during conversation.
// Reactions depend on clothing, arousal, attraction and personality.

const OGLE_PARTS = ['chest', 'ass', 'legs', 'face'];

function ogleReact(n, part) {
  const noBra = !(n.wear && n.wear.bra);
  const likes = n.att > 35;
  const hot = n.aro > 45;
  const shy = n.per === 'shy' || n.per === 'conservative';
  const bold = n.per === 'performer' || n.per === 'party' || n.exhib > 60;

  if (part === 'chest' || part === 'tits') {
    if (noBra && hot && likes) return 'You let your eyes drop to her chest. She notices and doesn\'t mind. Her nipples show through the fabric.';
    if (noBra && shy) return 'You look at her chest. She crosses her arms, a little self-conscious.';
    if (noBra) return 'You look at her chest. She shifts under your gaze.';
    if (bold) return 'You glance at her chest. She tilts her shoulders a little, letting you look.';
    return 'You glance at her chest. She raises an eyebrow.';
  }
  if (part === 'ass') {
    if (likes && hot) return 'You look at her ass. She catches you and smiles, shifting her weight.';
    if (shy) return 'You look at her ass. She frowns and turns a little away.';
    return 'You look at her ass. She notices.';
  }
  if (part === 'legs') {
    return likes ? 'You look at her legs. She doesn\'t seem to mind.' : 'You look at her legs. She tugs her skirt a little lower.';
  }
  return 'You look her over. She notices your gaze.';
}

function doOgle(S, n, part) {
  const c = S.convo;
  if (!c || n.g !== 'f') return;
  c.beats--;
  c.lines = [ogleReact(n, part || 'chest')];
  if (n.aro < 80) n.aro = Math.min(100, n.aro + (n.att > 40 ? 4 : 1));
}
