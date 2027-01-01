// What the player can do. Each function changes S and writes story lines; ui.js only draws.
const other = (a, last) => { const o = a.filter(x => x !== last); return pick(o.length ? o : a); };
const speaks = n => Math.random() < (CLOSE[n.per] ? CLOSE[n.per].voice : 1);
function react(n, kind, more = [], skip) {   // spoken or physical, by how talkative she is, and never the same line twice running
  const all = [...more, ...CLOSE[n.per][kind]].filter(t => t !== n.lastReact && !(skip && skip.test(t))), aloud = speaks(n), l = all.filter(t => t.includes('“') === aloud), t = pick(l.length ? l : all);
  n.lastReact = t; return t;
}
const giftCost = S => roundMoney(baseRent(S.setup) * 0.06, baseRent(S.setup));
const shiftPay = S => { const b = baseRent(S.setup), j = JOBS[S.setup.job]; return roundMoney(b * 0.45 * j.pay * (j.vary ? 0.5 + Math.random() * 1.1 : 1), b); };
const tell = (S, ...t) => { S.text = t.filter(Boolean); };
const isPrivate = (S, n) => ['home', 'apt'].includes(S.convo && S.convo.where) && !withPartner(S, n) && !(S.convo.where === 'apt' && familyIn(S, n)) && !(S.convo.where === 'home' && livesHere(S, n).length);
// Quiet corners where the two of you might not be seen, the hours they're quiet, and the odds of being walked in on.
const NOOKS = { lift: [[0, 1, 2, 3, 4, 5], 0.12], laundry: [[0, 1, 2, 3, 4], 0.16], gym: [[0, 4], 0.14], garden: [[4], 0.12], rooftop: [[4, 5], 0.08], toilet: [[0, 1, 2, 3, 4, 5], 0.06], bikes: [[0, 1, 2, 3, 4, 5], 0.1], parcels: [[0, 1, 2, 3, 4], 0.1], stairs: [[0, 1, 2, 3, 4, 5], 0.11], corridor: [[4, 5], 0.07] }, TOILETS = ['cafe', 'bar', 'gym', 'clinic'];
const nook = (S, n) => { const c = S.convo, k = c && (c.where === 'lift' || c.where === 'toilet' ? c.where : c.where === 'place' ? S.loc : ''); return NOOKS[k] && NOOKS[k][0].includes(S.block) && (k === c.where || whoAt(S, k).every(x => x.id === n.id)) ? k : ''; };
// She may offer to show herself. The player looks or doesn't; her private details are learned only by looking, or by intimacy.
const mayShow = (S, n, odds) => { if (S.did['s' + n.id] || !wants(S, n, 'show') || !(isPrivate(S, n) || nook(S, n)) || Math.random() > odds) return; S.did['s' + n.id] = 1; S.show = { id: n.id, at: 0, line: said(SHOW[n.per][0]) }; };
// She doesn't wait to be asked. How likely she is to make a move rises with arousal, and with how much she likes to lead.
const forward = n => clamp((n.aro - 35) / 130 + (n.dom - 50) / 250 + ((P[n.per].pace || 1) - 1) / 3 + (n.lib - 55) / 300, 0, 0.7);
const maxed = n => n.g === 'f' && n.att >= 100 && n.aro >= 100;
function hersTo(S, n) {   // where she can have you: here if it suits her, otherwise somewhere that does
  const c = S.convo, priv = isPrivate(S, n), shy = PRIM.includes(n.per);
  if (priv && !(c.where === 'apt' && familyIn(S, n)) && wants(S, n, 'sex', true)) return 'sex';
  if (!shy && !withPartner(S, n) && willing(S, n) && wants(S, n, 'sex', true)) return 'sex';
  if (c.where === 'apt' && familyIn(S, n)) return 'home';
  if (withPartner(S, n) && !risksIt(S, n)) return '';
  const k = elsewhere(S, n); return k && joins(S, n, k) ? k : wants(S, n, 'sex', true) ? 'home' : '';
}
function takeHer(S, n, lead = []) {   // she takes the lead. The player can still stop her
  const c = S.convo; if (!c || !maxed(n) || n.noDay >= S.day || S.did['t' + n.id] || !wants(S, n, 'sex', true)) return false;
  const k = hersTo(S, n); if (!k) return false; S.did['t' + n.id] = 1; S.did['a' + n.id] = 1;
  const line = said(TAKEN[n.per][k === 'sex' ? 'here' : 'take']);
  Object.assign(c, { ask: k, force: true, hers: true, offer: false, more: false, adv: null });
  c.lines = [...lead, ...(c.lines || []).filter(t => !(lead || []).includes(t)), line, k === 'sex' ? '' : `She’s taking you to ${TO[k]}.`].filter(Boolean);
  return true;
}
function herAsk(S, n, boost = 0) {   // puts a question to the player: c.ask, answered with act 'asked'
  const c = S.convo; if (!c || n.g !== 'f' || c.beats <= 0 || c.more || c.offer || c.ask || S.show || S.sex || S.scene || S.did['a' + n.id] || n.noDay >= S.day || (withPartner(S, n) && !(maxed(n) && risksIt(S, n))) || (c.where === 'apt' && familyIn(S, n) && !maxed(n))) return;
  if (maxed(n) && (n.dom > (S.player.dom ?? 50) || Math.random() < 0.7) && takeHer(S, n)) return;
  const step = wouldAsk(S, n, 0.35); if (step) { c.ask = step; c.lines.push(proposes(S, n, step)); return; } if (Math.random() > forward(n) + boost) return;
  const priv = isPrivate(S, n), spot = spotOf(S), k = n.kissed && n.aro >= 45 && wants(S, n, 'sex', true) && (priv || spot) ? priv || willing(S, n) ? 'sex' : elsewhere(S, n) : !n.kissed && wants(S, n, 'kiss', true) ? 'kiss' : !c.near && (priv || nook(S, n)) && wants(S, n, 'touch', true) ? 'close' : ''; if (!k) return;
  c.ask = k; c.force = k !== 'close' && !pliable(S, n) && ((n.aro >= 100 && n.dom > (S.player.dom ?? 50)) || (forceful(n, n.aro) && Math.random() < 0.75)); const v = P[n.per].vibe; c.lines.push(!c.force ? askLine(n, k) : k === 'kiss' || k === 'sex' ? said(sayAs(FORCE, n)[k]) : `${said(sayAs(FORCE, n).go)} She’s heading for ${TO[k]}.`);
}
function approach(S) {   // someone who's been thinking about you comes over
  if (PLACES[S.loc] && !S.convo && !S.show) { const hot = whoAt(S, S.loc).filter(n => n.g === 'f' && n.met && n.exhib >= KINKY && n.aro > 80 && n.noDay < S.day && !withPartner(S, n) && !S.did['x' + n.id]); if (hot.length && Math.random() < 0.45) { const n = pick(hot); S.did['x' + n.id] = 1; n.knowExhib = true; meet(S, n, 'place'); S.convo.lines.push(pick(FLASH[n.per])); heat(S, n, 4); if (n.exhib >= 75 && n.att >= 30) S.convo.more = true; return; } }
  if (!PLACES[S.loc] || S.convo || S.show) return; const l = whoAt(S, S.loc).filter(n => n.g === 'f' && n.met && S.talked[n.id] !== tick(S) && n.noDay < S.day && n.att >= 35 && n.aro >= 45 && !withPartner(S, n)); if (!l.length) return;
  const hot = l.filter(maxed); if (hot.length && Math.random() < 0.75) { const n = pick(hot), before = S.text; meet(S, n, 'place'); if (takeHer(S, n, [...before, `${nm(n)} sees you, and comes straight over.`])) return; }
  const n = weighted(l.map(n => [n, 0.1 + forward(n)])); if (Math.random() > 0.12 + forward(n)) return; const before = S.text; meet(S, n, 'place'); S.convo.lines.unshift(...before, `${nm(n)} sees you, and comes straight over.`); herAsk(S, n, 0.25);
}
const WALKS = {
  stairs: ['You take the stairs. Your footsteps come back at you off the walls.', 'The stairwell smells of rain and someone’s dinner.', 'You climb, one hand on the rail, and listen for who else is using it.'],
  corridor: ['You step out into the corridor. A door shuts somewhere along it.', 'The corridor light buzzes. Someone’s slippers are outside a door.', 'You walk the length of your floor, past shoe racks and a folded umbrella.'],
  playground: ['You cut behind the block to the playground. Sand sticks to your shoes.', 'The swings creak even when nobody is on them.', 'You walk to the playground, past the fence and the sand.'],
  supper: ['You follow the wok smoke to the supper stall.', 'Plastic stools scrape. The stall is still frying.', 'You walk past the bar to the supper stall, where the night is louder.'],
  clinic: ['You walk to the clinic under the next block.', 'The clinic door sticks, then gives.', 'You take a number without meaning to, and put it back.'],
  lobby: ['You come down to the void deck.', 'The letter boxes tick as the lift doors open.', 'You step onto the void deck, where the block does its talking.'],
  rooftop: ['You take the last stairs to the roof.', 'The roof door is heavy. The city is louder up here.', 'You climb to the rooftop and the wind finds you.'],
};
function walkLine(from, to) {
  if (!PLACES[to]) return '';
  const here = from === 'home' || String(from).startsWith('apt:') ? 'home' : from;
  if (linked(here, to)) return pick(WALKS[to] || [`You walk the short way to the ${PLACES[to].name.toLowerCase()}.`]);
  return `You cross the block to the ${PLACES[to].name.toLowerCase()}.`;
}
function passNote(S) {
  if (S.loc !== 'clinic') return '';
  const n = whoAt(S, 'clinic').find(w => w.g === 'f' && w.met && w.preg && (w.preg.known || (w.tale && w.tale.told) || S.set.cheats));
  return n ? `${nm(n)} is in the clinic, one hand resting low on her stomach. She sees you and doesn’t look away.` : '';
}
function walkInto(S, from, to) {
  if (S.convo || !PLACES[to]) return false;
  const mid = linked(from === 'home' || String(from).startsWith('apt:') ? 'home' : from, to) ? '' : 'stairs';
  if (!mid || !PLACES.stairs.open.includes(S.block)) return false;
  const n = whoAt(S, 'stairs').find(w => w.g === 'f' && w.met && w.noDay < S.day);
  if (!n || Math.random() > 0.4) return false;
  S.loc = 'stairs'; dirty(); meet(S, n, 'place');
  if (S.convo) S.convo.lines.unshift(`On the way to the ${PLACES[to].name.toLowerCase()}, you meet ${nm(n)} in the stairwell.`);
  return !!S.convo;
}
const HOUR_NOTE = {
  lobby: ['The void deck is almost empty.', 'A few people cross with breakfast.', 'The stone tables are taken.', 'Neighbours stop to talk.', 'The void deck is louder after dinner.', ''],
  cafe: ['The kopitiam is still waking up.', 'Breakfast is the whole room.', 'Lunch fills every table.', 'The kopitiam has gone quiet.', '', ''],
  stairs: ['The stairwell is cool.', 'Footsteps, then quiet.', 'The stairwell holds the afternoon heat.', 'People are coming home.', 'The stairwell is dim.', 'Someone is still awake below.'],
  corridor: ['The corridor is still.', 'Doors open for work.', 'The corridor is empty.', 'Cooking starts behind the doors.', 'The corridor is busy.', 'Only one light is on.'],
  playground: ['The playground is wet with dew.', 'A parent crosses with a child.', 'The sand is hot.', 'Children have the swings.', 'The playground is emptying.', ''],
  supper: ['', '', '', 'The stall is just lighting the wok.', 'The stools are full.', 'The stall is still frying.'],
  clinic: ['', 'The clinic has just opened.', 'The last tickets are being called.', '', '', ''],
  rooftop: ['', 'The roof is bright and empty.', 'The roof is too hot to linger.', 'The city is turning gold.', 'The string lights are on.', 'The roof is windy and late.'],
  bar: ['', '', '', 'The bar is just opening.', 'The bar is loud.', 'The bar is still going.'],
  gym: ['The gym is already busy.', 'The morning crowd is thinning.', 'The gym is quiet.', 'People come in after work.', 'The gym is busy again.', ''],
};
const OVERHEAR = {
  minah: '“Eh, later lah. Not here.”',
  abg: '“Don’t look. Later I tell you.”',
  tai: '“This is not a conversation for the corridor.”',
  church: '“Please. Not where people can hear.”',
  indo: '“Nanti saja. Jangan di sini.”',
  polite: '“We’ll talk properly another time.”',
  homely: '“Aiyah, the whole block will know by dinner.”',
  cool: 'She answers with a look, and the other person stops talking.',
};
function overheard(S) {
  if (!PLACES[S.loc]) return '';
  const l = whoAt(S, S.loc).filter(n => n.met); if (l.length < 2 || Math.random() > 0.4) return '';
  const a = pick(l), b = pick(l.filter(n => n.id !== a.id)), line = OVERHEAR[a.per] || 'They stop talking when they see you.';
  return `${nm(a)} is talking to ${nm(b)}. ${line} They both look over when they notice you.`;
}
const OUTSIDE = ['lobby', 'garden', 'rooftop', 'court', 'playground', 'bikes', 'stairs'];
const RAIN_NOTE = {
  lobby: 'Rain blows across the void deck. People wait under the block.',
  garden: 'Rain darkens the path. The herbs smell sharper.',
  rooftop: 'Rain blows across the roof. The city goes soft.',
  court: 'The court shines. Rain ticks on the fence.',
  playground: 'The swings are wet. Rain ticks on the slide.',
  bikes: 'Rain beads on the racks.',
  stairs: 'Rain finds the stairwell windows.',
  home: 'Rain streaks your window. The other flats have their lights on early.',
};
function rainNote(S) {
  if (!raining(S)) return '';
  const key = S.loc === 'home' || String(S.loc).startsWith('apt:') ? 'home' : S.loc;
  if (RAIN_NOTE[key]) return RAIN_NOTE[key];
  if (PLACES[S.loc] && !OUTSIDE.includes(S.loc)) return 'Rain drums outside. People have come in out of it.';
  return '';
}
const RAIN_TALK = {
  minah: ['She shakes water off her sleeve. “Wah, this rain. Nobody warned me.”', 'She steps in out of the drip and laughs. “Stay here first.”'],
  abg: ['She pushes wet hair back and grins. “Rain. Okay. Dramatic.”', 'She huddles closer. “I’m dripping. Don’t look so pleased.”'],
  tai: ['She closes her umbrella with care. “This weather has no manners.”', 'She glances at the rain, then at you. “We can wait.”'],
  church: ['She holds her bag over her hair. “I didn’t bring an umbrella.”', 'Rain sits on her lashes. She smiles anyway. “It passes.”'],
  indo: ['She shakes her umbrella. “Hujan. Tunggu dulu.”', 'She stays close to the wall, out of the rain.'],
  polite: ['She brushes rain from her sleeve. “I should have checked the sky.”', 'She smiles. “Shall we wait until it eases?”'],
  homely: ['She tuts at the sky. “Aiyah, rain. Don’t stand in it.”', 'She pats the dry spot beside her. “Here. Drier.”'],
  cool: ['Rain beads in her hair. She doesn’t wipe it.', 'She watches the rain and stays where she is.'],
};
function arrive(S, loc) { const from = S.loc; if (walkInto(S, from, loc)) return; go(S, loc); const walk = walkLine(from, loc), note = passNote(S), hour = HOUR_NOTE[loc] && HOUR_NOTE[loc][S.block], wet = rainNote(S); if (walk || note || hour || wet) S.text = [walk, hour, wet, note, ...S.text].filter(Boolean); if (storyEncounter(S, 'place') || comesOn(S) || approach(S)) return; const heard = overheard(S); if (heard) S.text.push(heard); }
function moveTo(S, n, k) {   // the two of you go somewhere else, and she's really there until time moves on
  const c = S.convo, keen = c.near && welcomes(S, n), from = c.from || { at: c.where, loc: S.loc }; S.guest = S.guest2 = S.out = null;
  if (k === 'home') { S.loc = 'home'; S.guest = n.id; } else if (k === 'hers') { S.loc = 'apt:' + n.apt; S.out = { id: n.id, to: k }; } else if (PLACES[k]) { S.loc = k; S.out = { id: n.id, to: k }; }
  dirty(); Object.assign(c, { from, where: k === 'hers' ? 'apt' : PLACES[k] ? 'place' : k, more: false, near: false, play: 0, you: Math.round((c.you || 0) * 0.7), warm: c.warm, cover: 0, calm: 0, pinned: '', last: '', shy: 0, shyAt: '', watched: '', beats: Math.max(c.beats, 4) }); c.near = keen && (isPrivate(S, n) || !!nook(S, n)); return c.near;
}
function takeTo(S, n, k) {   // off somewhere together, and straight into it if she wants that; otherwise you carry on where you left off
  const c = S.convo; moveTo(S, n, k); if (startSex(S, n, { fromKiss: true })) { n.kissed = true; S.sex.text.unshift({ lift: 'The doors close. She’s on you before the lift has moved.', home: 'You barely get the door shut behind you.', hers: 'She gets the key in at the third try, with her other hand already in your belt.' }[k] || goingLine(n, k)); return true; }
  if (!welcomes(S, n)) return false; c.near = true; c.lines = [goingLine(n, k), react(n, 'yes', [], odd(S, n))]; return true;
}
// Where you could take her, and whether she'd come. A public place takes a little trust, a quiet one more, and a front door more again, unless she's already in the mood.
function invites(S, n) {
  const c = S.convo, out = c.where === 'place', l = []; if (c.where !== 'home') l.push('home'); if (n.apt && n.apt !== S.home && c.where !== 'apt') l.push('hers'); if (out && TOILETS.includes(S.loc)) l.push('toilet'); if (c.where !== 'lift') l.push('lift');
  return [...l, ...Object.keys(PLACES).filter(k => TO[k] && !(out && k === S.loc) && PLACES[k].open.includes(S.block))].map(k => { const o = PLACES[k] ? whoAt(S, k).filter(x => x.id !== n.id).length : 0, full = PLACES[k] && PLACES[k].cap && o >= PLACES[k].cap; return { k, label: cap(TO[k]), hint: full ? 'Only room for one' : PLACES[k] ? o ? `${o} ${o === 1 ? 'person' : 'people'} there` : 'Nobody there' : k === 'hers' && !herPlaceFree(S, n) ? 'Somebody’s in' : 'Just the two of you', lock: (k === 'hers' && !herPlaceFree(S, n)) || full }; });
}
function joins(S, n, k) {
  if (n.noDay >= S.day) return false; if (withPartner(S, n)) return !!himHere(S, n) && risksIt(S, n) && (['toilet', 'lift', 'home'].includes(k) || emptyNooks(S).includes(k)); if (anytime(n) || (pliable(S, n) && n.att >= 20)) return true; const keen = welcomes(S, n);
  if (k === 'toilet') return keen && dare(n) + 15 >= EXPOSED.toilet; if (k === 'home' || k === 'hers') return keen || (n.att >= 25 && n.tr >= 25); if (k === 'lift' || emptyNooks(S).includes(k)) return keen || (n.att >= 15 && n.tr >= 15); return n.tr >= 10;
}
const PLACE_STAY = {
  stairs: ['Someone’s radio leaks down the stairwell, then stops.', 'Footsteps pass two floors below, and don’t come up.', 'The stairwell holds the day’s heat.'],
  corridor: ['A door opens, and shuts again before you see who it was.', 'Someone’s cooking drifts under a door.', 'The corridor light ticks, and settles.'],
  playground: ['A swing moves, though nobody pushed it.', 'Sand shifts under the slide.', 'The playground is quieter than the road.'],
  supper: ['The wok flares, and the cook shouts an order.', 'Someone laughs over a late plate.', 'Smoke hangs over the plastic stools.'],
  clinic: ['A number is called, and nobody stands.', 'The clinic radio is on low.', 'Someone comes out holding a small paper bag.'],
  lobby: ['The letter boxes click. Nobody takes anything.', 'A neighbour crosses the void deck without looking up.', 'The notice board lifts in the breeze.'],
  cafe: ['Cups knock. Someone asks for kopi-o.', 'The kopitiam fan turns slowly.', 'A plate lands on the next table.'],
  bar: ['The match on the screen gets a shout.', 'Ice hits a glass.', 'Someone leaves, and the door swings back.'],
  rooftop: ['The city hums below the rail.', 'A plane crosses, small and late.', 'The string lights tick in the wind.'],
  garden: ['The herbs smell stronger after dark.', 'Someone’s cat crosses the path and thinks better of you.', 'A bench is still warm.'],
  gym: ['A machine resets with a clack.', 'The mirror holds the empty room.', 'Someone’s towel is still on the bench.'],
  laundry: ['A drum finishes and beeps.', 'Warm air sits in the room.', 'Someone’s shirt turns, and turns.'],
  minimart: ['The fridge hums.', 'The auntie at the till counts the same notes again.', 'A door chime, and nobody you know.'],
  court: ['A ball hits the fence and rolls back.', 'The floodlights buzz.', 'The court keeps the day’s heat.'],
  bikes: ['A pedal ticks as it settles.', 'The bay smells of rubber and rain.', 'One bike is unlocked. Nobody comes for it.'],
  parcels: ['A locker clicks, empty.', 'The parcel room holds its breath.', 'Someone’s box is still waiting.'],
};
function linger(S) {   // letting time pass: at home there's a view of the other windows, and sometimes a knock
  const home = S.loc === 'home', stay = !home && PLACE_STAY[S.loc] ? pick(PLACE_STAY[S.loc]) : 'You let the hours go by.'; pass(S, stay); const wet = rainNote(S); if (wet) S.text.push(wet); if (comesOn(S)) return; if (!home) { approach(S); if (!S.convo) { const heard = overheard(S); if (heard) S.text.push(heard); } return; }
  const at = positions(S), k = Object.values(S.npcs).filter(n => { const p = at[n.id]; return n.g === 'f' && n.met && n.apt && p.k === 'home' && !p.asleep && p.apt === n.apt && n.noDay < S.day && n.apt !== S.home && ((n.att >= 45 && n.tr >= 25 && n.aro >= 50) || (n.us && n.aro >= 20)) && !withPartner(S, n) && !S.did['k' + n.id]; });
  if (k.length && Math.random() < (k.some(n => n.us) ? 0.55 : 0.3)) { const n = weighted(k.map(n => [n, 0.1 + forward(n) + rankOf(n) * 0.2])); if (Math.random() < 0.2 + forward(n) + rankOf(n) * 0.2) { const before = S.text; S.did['k' + n.id] = 1; S.guest = n.id; dirty(); meet(S, n, 'home'); S.convo.lines.unshift(...before, `There’s a knock. ${nm(n)} is at your door, and she didn’t come to borrow sugar.`); if ((n.us || n.aro >= 72) && Math.random() < 0.65) return startsIt(S, n, [...before, 'There’s a knock.'], isYours(n) ? `It’s ${nm(n)}. She’s in your arms before you’ve got the door open.` : `It’s ${nm(n)}, and she didn’t come to borrow sugar. She pushes the door shut behind her.`); return herAsk(S, n, 0.3); } }
  if (S.saw) { const w = S.npcs[S.saw]; S.saw = ''; if (w && w.g === 'f' && w.aro > 80 && w.noDay < S.day && wants(S, w, 'sex', true)) { meet(S, w, 'place'); S.convo.lines = [said(AFTERWATCH[w.per])]; S.convo.ask = 'sex'; return; } }
  if (S.block < 3 || Math.random() > 0.35) return;
  const pos = positions(S), l = Object.values(S.npcs).filter(n => { const p = pos[n.id]; return n.met && n.apt && p.k === 'home' && !p.asleep && p.apt === n.apt && !S.did['s' + n.id] && !withPartner(S, n) && !familyIn(S, n) && wants(S, n, 'show'); });
  if (l.length) { const n = pick(l); S.did['s' + n.id] = 1; S.show = { id: n.id, at: 1, line: said(SHOW[n.per][1]) }; }
}

// Voyeurs and exhibitionists, once arousal is past 80. Each personality acts on it in her own words.
const VOYEUR = {
  minah: ['“Eh, I just… I watch only, can?” She stays, and her hand slips between her own legs.', 'She doesn’t leave. She leans on the doorframe and touches herself, eyes on you.', '“Don’t stop. I just want to see.”'],
  abg: ['“I look only,” she says, and stays, fingers already moving.', 'She watches, flushed, and touches herself without looking away.', '“Wah. Okay. I stay.”'],
  tai: ['“Don’t mind me,” she says, and stays to watch, one hand between her legs.', 'She leans in the doorway and touches herself, calm about it.', '“Go on. I’m watching.”'],
  church: ['“I shouldn’t,” she whispers, and stays, hand trembling between her legs.', 'She watches, ashamed, and touches herself anyway.', '“Forgive me. I can’t look away.”'],
  indo: ['“Aku lihat saja,” she says, and stays, her hand already moving.', 'She watches, and touches herself.', '“Jangan berhenti. Aku mau lihat.”'],
  polite: ['“I’ll just watch,” she says, and stays, touching herself.', 'She doesn’t leave. Her hand slips under her skirt.', '“Please, don’t stop on my account.”'],
  homely: ['“I watch only, ah,” she says, and stays, hand between her legs.', 'She leans in and touches herself, flushed.', '“Don’t mind me, dear. Go on.”'],
  cool: ['She stays, and watches, and touches herself.', 'She doesn’t leave. Her hand moves.', 'She watches without a word.'],
};
const AFTERWATCH = {
  minah: ['“Eh. I see you just now. I want also. Can?”', '“I watched. Now I want the same. Come.”', '“Don’t pretend I didn’t see. I want you.”'],
  abg: ['“I saw. I want. Okay?”', '“I watched. Now my turn.”', '“Don’t stop. I want also.”'],
  tai: '“I watched. Now I want you.”',
  church: '“I saw. I shouldn’t ask. I’m asking.”',
  indo: '“Aku lihat tadi. Aku mau juga.”',
  polite: '“I saw you. I’d like the same, if you want.”',
  homely: '“I saw, dear. I want also.”',
  cool: '“I watched. I want you.”',
};
const FLASH = {
  minah: ['She lifts her top, grinning. “You look or not?”', 'She pulls her skirt up, just for you. “Like or not?”', 'She flashes you and laughs.'],
  abg: ['She lifts her top. “You see ah?”', 'She flashes you and giggles.', 'She pulls her top down and watches your face.'],
  tai: ['She opens her blouse, deliberately.', 'She lets you see, and waits.', 'She undoes her top and doesn’t cover herself.'],
  church: ['She opens her blouse with shaking hands.', 'She shows you, and looks away.', 'She lets her top fall open.'],
  indo: ['She opens her blouse. “Lihat.”', 'She shows herself, cheeks red.', 'She undoes a button, and waits.'],
  polite: ['She opens her top and lets you look.', 'She shows you, flushed.', 'She undoes her blouse.'],
  homely: ['She lifts her blouse. “Aiyah, look lah.”', 'She shows you and laughs.', 'She opens her blouse, laughing.'],
  cool: ['She opens her top without a word.', 'She lets you see.', 'She shows you, and waits.'],
};
function look(S, yes) {
  const s = S.show, n = S.npcs[s.id], out = []; S.show = null;
  if (yes) { out.push(said(SHOW[n.per][2]), `Nothing is left to guess: ${curves(n)}, ${intimate(n)}.`); n.seenBody = n.knowExhib = true; heat(S, n, 12); charm(S, n, 3); }
  else { out.push(s.at ? 'You step away from the window and leave her to her evening.' : 'You look away and give her a moment. She fixes her clothes, not offended, and squeezes your hand.'); up(n, 'tr', 2); }
  if (S.convo) S.convo.lines = out; else tell(S, ...out);
}
function walkIn(S, n, spot) {
  const pos = positions(S), o = Object.values(S.npcs).filter(x => x.apt && x.id !== n.id && !isKin(x, n) && !pos[x.id].asleep && pos[x.id].k !== 'away'); if (!o.length) return '';
  const w = weighted(o.map(x => [x, P[x.per].spots.includes(spot) ? 4 : 1])), p = partnerOf(S, n), c = S.convo;
  if (w.g === 'f' && w.voy >= KINKY && w.aro > 80 && !(p && w.id === p.id && !isOpen(n))) { w.knowVoy = true; S.saw = w.id; up(w, 'aro', 6); c.watched = w.id; return `${spot === 'lift' ? 'The lift doors open' : 'The door opens'}. It’s ${nm(w)}. ${pick(VOYEUR[w.per])}`; }
  if (w.voy >= KINKY && !(p && w.id === p.id && !isOpen(n))) {   // someone who likes to watch keeps it quiet, and stays only if she wants an audience
    w.knowVoy = true; const stops = `${spot === 'lift' ? 'The lift doors open' : 'The door opens'}. It’s ${nm(w)}, who stops dead and doesn’t look away.`;
    if (n.exhib >= KINKY) { n.knowExhib = true; c.watched = w.id; up(n, 'aro', 12); return `${stops} ${nm(n)} looks straight back and puts your hand where it was. ${nm(w)} stays to watch.`; }
    c.near = false; return `${stops} ${nm(n)} shakes her head. ${nm(w)} nods, and leaves without a word.`;
  }
  c.near = false; c.beats = 0; c.caught = true;
  if (p && !isOpen(n)) up(p, 'sus', w.id === p.id ? 60 : w.per === 'gossip' ? 30 : 15);
  news(S, `${nm(w)} walked in on you and ${nm(n)} ${spot === 'rooftop' ? 'on' : 'in'} the ${PLACES[spot] ? PLACES[spot].name.toLowerCase() : spot === 'toilet' ? 'toilets' : 'lift'}. The whole building has heard.`);
  return `${spot === 'lift' ? 'The lift doors open' : 'The door opens'}. It’s ${nm(w)}${p && w.id === p.id ? `, ${hers(n)} ${n.rel.kind === 'married' ? 'husband' : 'boyfriend'}` : ''}. ${said(CAUGHT[n.per])}`;
}
const list = (S, ids) => ids.map(i => nm(S.npcs[i])).join(' and ');
function familyLine(S, n) { const p = kinAs(n, 'parent'), c = kinAs(n, 'child'); return p.length ? `, and shares a place with ${hers(n)} ${p.length > 1 ? 'parents' : S.npcs[p[0]].g === 'f' ? 'mother' : 'father'}, ${list(S, p)}` : c.length ? `, and shares the place with ${list(S, c)}, ${hers(n)} grown-up ${c.length > 1 ? 'children' : S.npcs[c[0]].g === 'f' ? 'daughter' : 'son'}` : ''; }

// ---------- moving and passing time ----------
function whereAmI(S) {   // [where you are, who else is about]
  const c = S.convo, n = c && S.npcs[c.id], at = c && c.where, two = 'Just the two of you', place = k => PLACES[k].name;
  if (at === 'lift') return ['The lift', two]; if (at === 'toilet') return [`${PLACES[S.loc] ? place(S.loc) + ' ' : ''}toilets`, two]; if (at === 'work') return ['At work', ''];
  if (S.loc === 'home') { const o = livesHere(S, n); return ['Your apartment', o.length ? `${o[0].first} is home${c ? ' too' : ''}` : c ? two : 'On your own']; }
  if (S.loc.startsWith('apt:')) { const o = n ? whoHome(S, +S.loc.slice(4)).filter(x => x.id !== n.id).length : 0; return [n && n.apt === +S.loc.slice(4) ? `${n.first}’s place` : `Apartment ${S.loc.slice(4)}`, n ? o ? `${o === 1 ? 'Somebody else is' : `${o} others are`} home` : two : '']; }
  const o = whoAt(S, S.loc).filter(x => !n || x.id !== n.id).length; return [place(S.loc), o ? n ? `${o} ${o === 1 ? 'other' : 'others'} here` : `${o} ${o === 1 ? 'person' : 'people'} here` : n ? two : 'Nobody here'];
}
function go(S, loc) { S.convo = S.out = null; if (loc !== 'home') S.guest = S.guest2 = null; S.loc = loc; dirty(); tell(S); }
function pass(S, text) { S.convo = null; const o = advance(S); if (S.loc.startsWith('apt:')) S.loc = 'home'; if (PLACES[S.loc] && !PLACES[S.loc].open.includes(S.block)) { o.push(`The ${PLACES[S.loc].name.toLowerCase()} is closing, so you head home.`); S.loc = 'home'; } tell(S, text, ...o); }
function sleep(S) { S.convo = null; S.loc = 'home'; const n = S.block === 0 ? 1 : 6 - S.block; const o = advance(S, n); tell(S, n === 1 && S.block === 1 ? 'You roll over and sleep in.' : 'You sleep. The building hums, creaks and keeps its secrets.', ...o); }
function workout(S) { const p = S.player, m = p.muscle, eyes = whoAt(S, 'gym').filter(n => n.g === 'f' && n.voy >= KINKY && n.lib >= 40); p.muscle = clamp(p.muscle + 1.5, 0, 100); p.build = clamp(p.build + (p.build > 45 ? -0.8 : 0.2), 0, 100); pass(S, m < 60 && p.muscle >= 60 ? 'You catch yourself in the mirror and look twice. It’s starting to show.' : 'You work until your arms argue back. Tomorrow they’ll win.'); if (eyes.length && Math.random() < 0.5) { const n = pick(eyes); n.knowVoy = true; heat(S, n, 8); charm(S, n, 2); S.text.push(`In the mirror you catch ${nm(n)} watching you. She doesn’t pretend otherwise.`); } }

const canWork = S => { const j = JOBS[S.setup.job]; return j.blocks.includes(S.block) && !(j.weekdays && weekday(S) >= 5); };
function work(S) {
  const j = S.setup.job, pay = shiftPay(S), pos = positions(S), all = Object.values(S.npcs), awake = n => pos[n.id].k === 'home' ? !pos[n.id].asleep : pos[n.id].k === 'place';
  let n = null, line = '', extra = '';
  const by = f => { const o = all.filter(x => awake(x) || x.role === 'colleague').map(x => [x, f(x)]).filter(x => x[1] > 0); return o.length ? weighted(o) : null; };
  if (j === 'remote') { const o = all.filter(x => x.apt && !x.knowRoutine); if (o.length) { const x = pick(o); x.knowRoutine = true; extra = `From your desk you notice the pattern of ${nm(x)} in ${x.apt}. ${routineText(x)}`; } line = 'You work from the table by the window.'; }
  if (j === 'bartender') { n = by(x => (P[x.per].spots.includes('bar') ? 6 : 1) * (x.g === 'f' ? 2 : 1)); line = 'You pull pints, wipe the bar and listen.'; }
  if (j === 'trainer') { n = by(x => (P[x.per].spots.includes('gym') ? 6 : 1) * (x.g === 'f' ? 2 : 1)); line = 'You count other people’s repetitions for a living, and you’re good at it.'; }
  if (j === 'handyman') { n = by(x => x.apt && pos[x.id].k === 'home' && pos[x.id].apt === x.apt ? (x.g === 'f' ? 2 : 1) : 0); line = n ? `A leaking tap in ${n.apt}. You fix it in ten minutes and take twenty.` : 'A day of small repairs.'; }
  if (j === 'office') { n = by(x => x.role === 'colleague' ? 1 : 0); line = 'Emails, a meeting about emails, lunch.'; }
  if (j === 'photographer') { n = by(x => ['artist', 'influencer', 'performer', 'widow', 'shark'].includes(x.per) ? 6 : 1); line = 'You shoot until the light goes.'; }
  S.money += pay; const o = advance(S); S.loc = 'home';
  if (n && Math.random() < 0.75) { up(n, 'tr', 4); meet(S, n, 'work'); S.convo.lines.unshift(`${line} You earn ${cash(S.setup, pay)}. At the end of it you get talking to ${nm(n)}.`, ...o); }
  else tell(S, `${line} You earn ${cash(S.setup, pay)}.`, extra, ...o);
}
function lift(S) {
  S.did.lift = tick(S); if (storyEncounter(S, 'lift')) { S.convo.lines.unshift('The lift stops between floors, as it likes to, and then thinks better of it.'); return; }
  const p = positions(S), o = Object.values(S.npcs).filter(n => n.apt && !p[n.id].asleep && (p[n.id].k !== 'away' || Math.random() < 0.3));
  if (!o.length || Math.random() < 0.15) { S.convo = null; tell(S, 'The lift arrives empty, sighs, and takes you up and down for nothing.'); return; }
  const w = weighted(o.map(n => [n, n.g === 'f' ? 2 : 1])), k = keenOn(S, w), bold = k > 0 && dares(S, w, 'lift') && Math.random() < k + 0.1, first = !w.met; meet(S, w, 'lift'); if (bold) return startsIt(S, w, ['The lift stops between floors, as it likes to, and then thinks better of it.', ...(first ? S.convo.lines.slice(0, 1) : [])], first ? 'The doors close, and she turns round. You’ve never spoken to her in your life.' : isYours(w) ? `It’s ${nm(w)}, and the doors are hardly shut before she’s next to you.` : `The doors close, and ${nm(w)} turns round.`);
  S.convo.lines.unshift('The lift stops between floors, as it likes to, and then thinks better of it.');
}

// ---------- conversation ----------
const PLACE_CHAT = {
  lobby: { minah: ['She grins at the letter boxes. “Void deck also can talk. Everybody talks here.”', 'She waves at someone, then forgets them.'], abg: ['She giggles. “Void deck. Everyone see. Okay.”', 'She checks her phone, then you.'], tai: ['She keeps her voice low. “The void deck is not private.”', 'She glances at the notice board, unimpressed.'], church: ['She smiles at a neighbour, then back at you.', 'She keeps her hands folded by the letter boxes.'], indo: ['She nods at the void deck. “Ramai, tapi oke.”', 'She stays near the letter boxes.'], polite: ['She smiles. “The void deck is where this block pretends not to listen.”', 'She keeps her voice pleasant.'], homely: ['She knows who just collected a letter.', 'She pats the stone table. “Sit. Tell me.”'], cool: ['She watches the void deck.', 'She stands by the letter boxes and says little.'] },
  cafe: { minah: ['She is already ordering. “Kopi first. Then gossip.”', 'She laughs at the next table.'], abg: ['She wants something sweet. “Then we talk.”', 'She waves at the counter.'], tai: ['She chooses the quieter table.', 'She orders without looking at the menu for long.'], church: ['She asks for tea.', 'She sits and smiles at the morning noise.'], indo: ['She smiles. “Teh saja.”', 'She sits by the window.'], polite: ['She orders carefully.', 'She keeps her voice easy over the cups.'], homely: ['She knows what you should eat.', 'She greets the uncle at the stall.'], cool: ['She takes the corner seat.', 'She drinks slowly.'] },
  bar: { minah: ['She claims a stool. “Loud. Good. Nobody hear us.”', 'She grins at the screen.'], abg: ['She wants the music louder.', 'She pulls the stool close.'], tai: ['She looks at the bar, then sits anyway.', 'She orders something decent.'], church: ['She stays close in the noise.', 'She looks unsure, and stays.'], indo: ['She stays near you in the noise.', 'She asks for something not too strong.'], polite: ['She smiles at the noise. “One drink.”', 'She sits where she can still hear you.'], homely: ['She laughs at the football shout.', 'She orders and keeps your seat.'], cool: ['She takes the end stool.', 'She watches the room.'] },
  rooftop: { minah: ['She laughs at the wind. “Wah. Worth it.”', 'She leans on the rail.'], abg: ['She takes a photo of the lights, then of you.', 'She laughs. “Okay. Nice.”'], tai: ['She looks at the city and says little.', 'The wind moves her hair. She lets it.'], church: ['She looks at the lights and goes quiet.', 'She stays by the rail.'], indo: ['She looks out and smiles. “Tinggi.”', 'She holds the rail.'], polite: ['She looks at the city. “This was a good idea.”', 'She stands close to the rail.'], homely: ['She points out a block she knows.', 'She laughs at the wind.'], cool: ['She looks at the city for a long time.', 'She stays at the rail.'] },
  garden: { minah: ['She finds the bench. “Mosquito later. Sit now.”', 'She laughs at the dark path.'], abg: ['She keeps your hand on the path.', 'She giggles. “Garden. Very sweet.”'], tai: ['She sits as if the bench were chosen.', 'She looks at the herbs.'], church: ['She smiles at the quiet path.', 'She sits and leaves a little room, then not.'], indo: ['She walks close on the path.', 'She sits and keeps her voice soft.'], polite: ['She takes the bench. “This is kinder than the corridor.”', 'She smiles at the dark.'], homely: ['She names a plant, probably correctly.', 'She sits and pats the bench.'], cool: ['She walks the path without hurrying.', 'She sits and watches the hedge.'] },
  laundry: { minah: ['She sits on a machine. “Warm. Good.”', 'She laughs at the soap smell.'], abg: ['She hops onto a machine.', 'She giggles. “Laundry date.”'], tai: ['She looks at the machines. “Not elegant. Private.”', 'She stays by the door.'], church: ['She smiles, nervous. “Nobody here.”', 'She sits carefully.'], indo: ['She smiles. “Tidak ada orang.”', 'She sits and pats the seat.'], polite: ['She glances at the machines. “Not elegant. Private.”, still smiling.', 'She leans on a washer.'], homely: ['She checks a drum like it is hers.', 'She laughs. “Laundry. Very romantic.”'], cool: ['She listens to the drums.', 'She leans on a machine.'] },
  gym: { minah: ['She eyes the mirror and laughs.', 'She pats the bench.'], abg: ['She checks her hair in the mirror.', 'She sits and grins.'], tai: ['She looks at the empty gym. “Acceptable.”', 'She sits, composed.'], church: ['She looks at the empty gym and blushes.', 'She sits on the end of the bench.'], indo: ['She looks at the empty gym, pink.', 'She sits carefully, cheeks hot.'], polite: ['She smiles at the mirror. “Just us.”', 'She sits and waits.'], homely: ['She laughs. “I did not come to exercise.”', 'She sits on the bench, warm.'], cool: ['She looks at the empty gym.', 'She sits and waits, and she says nothing.'] },
  stairs: { minah: ['She lowers her voice, which for her is still loud. “Stairwell gossip hits different.”', 'She sits on the step like she owns the landing.'], abg: ['She giggles. “Stairwell. Very secret. Not secret.”', 'She peeks down the stairs, then back at you.'], tai: ['She keeps one hand on the rail. “I don’t usually take the stairs.”', 'She looks down the stairwell, then at you.'], church: ['She keeps her voice small. “Someone could be coming down.”', 'She stands close to the wall and waits.'], indo: ['She holds the rail. “Tangga ini sepi.”', 'She glances down, then smiles at you.'], polite: ['She lowers her voice. “The stairwell hears everything.”', 'She smiles. “I took the stairs for the quiet.”'], homely: ['She fans herself. “Aiyah, these stairs.”', 'She sits and pats the step. “Rest first.”'], cool: ['She listens to the stairwell before she looks at you.', 'She stays on the landing.'] },
  corridor: { minah: ['She glances at the doors. “Your floor also can gossip.”', 'She grins. “Don’t let them hear us.”'], abg: ['She whispers, then forgets to whisper. “Corridor. Dangerous.”', 'She checks both ends of the corridor.'], tai: ['She keeps her voice level. “Your neighbours have ears.”', 'She stands as if the corridor were a lobby.'], church: ['She looks at the closed doors. “I hope nobody looks out.”', 'She keeps her hands folded.'], indo: ['She whispers. “Jangan keras-keras.”', 'She stays close to the wall.'], polite: ['She smiles politely at a shut door. “Good evening, if anyone is listening.”', 'She keeps her voice down.'], homely: ['She lowers her voice, then laughs anyway.', 'She looks at the shoe racks. “People leave everything outside.”'], cool: ['She looks down the corridor and says nothing yet.', 'She waits until the corridor is quiet.'] },
  playground: { minah: ['She laughs at the empty swings. “Wah, nostalgia.”', 'She kicks the sand and grins.'], abg: ['She sits on a swing. “Push. Don’t tell anyone.”', 'She laughs. “Playground. Cute.”'], tai: ['She looks at the sand and stays on the path.', '“I came for the air,” she says.'], church: ['She watches the empty swings. “It’s gentle here, once the children leave.”', 'She sits on the bench.'], indo: ['She smiles at the swings. “Sepi. Saya suka.”', 'She sits on the bench, cheeks hot.'], polite: ['She laughs softly. “I haven’t been on a swing in years.”', 'She takes the bench.'], homely: ['She looks at the slide. “I used to stand here for hours.”', 'She pats the bench beside her.'], cool: ['She watches the swings move.', 'She sits on the bench and says little.'] },
  supper: { minah: ['She is already looking at the menu. “Eat first. Talk later.”', 'She waves at the cook.'], abg: ['She grins. “Supper. Best decision.”', 'She pulls the stool closer.'], tai: ['She looks at the stall, then sits. “Just this once.”', 'She orders without raising her voice.'], church: ['She looks at the late crowd. “I don’t usually stay out this late.”', 'She sits carefully.'], indo: ['She smiles at the wok. “Baunya enak.”', 'She sits close to the stall.'], polite: ['She smiles. “I haven’t done a late supper in ages.”', 'She sits and sets her bag down neatly.'], homely: ['She greets the cook. “The usual, and something for him.”', 'She pulls a stool out for you.'], cool: ['She takes the end stool.', 'She watches the wok and waits.'] },
  clinic: { minah: ['She turns the ticket in her fingers. “Don’t look so serious.”', 'She keeps her voice down in the waiting room.'], abg: ['She giggles, too bright. “Clinic. So adult.”', 'She sits and bumps your knee.'], tai: ['She sits straight. “I prefer not to discuss it here.”', 'She keeps the ticket folded.'], church: ['She holds the ticket and touches her cross.', 'She whispers. “Thank you for waiting.”'], indo: ['She holds the ticket carefully. “Temani aku sebentar.”', 'She sits quietly.'], polite: ['She smiles, a little tight. “Hospitals make me formal.”', 'She keeps her bag on her lap.'], homely: ['She pats the chair beside her. “Sit. Waiting is easier with company.”', 'She keeps her voice soft.'], cool: ['She holds the ticket and waits.', 'She looks at you, not the posters.'] },
};
function placeChat(S, n) {
  if (S.loc === 'clinic' && n.g === 'f' && n.preg && (n.preg.known || (n.tale && n.tale.told) || S.set.cheats)) return `${n.first} keeps one hand low on her stomach. “The clinic,” she says quietly. “I’d rather you heard it from me than from the waiting room.”`;
  const bank = PLACE_CHAT[S.loc] && PLACE_CHAT[S.loc][n.per];
  if (bank) return pick(bank);
  const other = whoAt(S, S.loc).find(o => o.id !== n.id && o.met);
  if (other && Math.random() < 0.45) return `${nm(other)} is here too, and pretends not to be listening.`;
  return PLACE_STAY[S.loc] ? pick(PLACE_STAY[S.loc]) : '';
}
function meet(S, n, where, offer) {
  if (n.angry > S.day) { S.convo = { id: n.id, where, beats: 0, lines: [`${nm(n)} looks at you, and then past you. “We’ve got nothing to say to each other,” ${they(n)} says.`], topics: topicsFor(n), offer: false }; S.talked[n.id] = tick(S); return; }
  const p = P[n.per], first = !n.met, lines = []; n.met = true;
  if (first) lines.push(`You haven’t met before. This is ${nm(n)}${n.apt ? ` from ${n.apt}` : `, ${roleText(S, n)}`}: ${figure(n)}, with ${n.cut} ${n.hair} hair and ${n.eyes} eyes${n.g === 'f' ? '' : `, in ${p.style}`}.`);
  lines.push(other(n.us ? greets(n) : p.hi, n.lastHi)); n.lastHi = lines[lines.length - 1];
  const again = S.talked[n.id] === tick(S), was = n.lastWear;
  S.convo = { id: n.id, where, beats: again ? 0 : 6, lines, topics: topicsFor(n), offer: false }; S.talked[n.id] = tick(S);
  if (n.g === 'f') { const t = outfitText(S, n); if (t !== was) lines.splice(first ? 1 : 0, 0, t); n.lastWear = t; }
  if (again) lines.push(`You’ve only just talked. ${cap(they(n))} has things to do. Try again later.`);
  else if (isPrivate(S, n) && wants(S, n, 'sex', true) && (offer || (n.aro > 65 && Math.random() < 0.5))) { S.convo.offer = true; const keen = KEEN_OFFER[n.per]; lines.push(said(!speaks(n) ? keen.quiet : n.times ? keen.again : keen.first)); }
  else if (!first) mayShow(S, n, 0.25);
  const him = introducesHim(S, n); if (him) lines.push(him);
  const tale = again ? '' : storyMeet(S, n, where); if (tale) lines.push(tale);
  const here = where === 'place' && PLACES[S.loc] ? placeChat(S, n) : ''; if (here && !again) lines.push(here);
  if (!again && n.g === 'f' && raining(S) && RAIN_TALK[n.per] && (where === 'place' || where === 'lift')) lines.push(pick(RAIN_TALK[n.per]));
}
function topicsFor(n) { const all = Object.keys(TOPICS), out = new Set([pick(P[n.per].topics)]); while (out.size < 3) out.add(pick(all)); return [...out].sort(() => rnd() - 0.5); }
function roleText(S, n) {
  const h = n.host && S.npcs[n.host];
  if (n.role === 'service') return `the ${n.job}`; if (n.role === 'colleague') return 'a colleague of yours'; if (n.role === 'ex') return 'who used to come by more often';
  if (n.role === 'lover') return n.knowAffair ? `who sees ${nm(h)}` : 'a regular visitor to the building'; if (n.role === 'partner') return h && n.rel ? `who is dating ${nm(h)}` : 'a visitor'; return h ? `a friend of ${nm(h)}` : 'a visitor';
}
// Groping needs no build-up, only a woman who wants it and a place she's bold enough for. It takes less nerve than sex would.

const clothPlural = s => /(?:s|ings)$/.test(s);
const clothAre = s => clothPlural(s) ? 'are' : 'is';
const clothThey = s => clothPlural(s) ? 'they’re' : 'it’s';
function lowerOf(w) { return on(w.bottom) ? w.bottom : on(w.top) && w.top.dress ? w.top : null; }
function pantiesOn(w) { return !!(w.under && w.under.on && !w.under.aside); }
function underText(S, n, way) {   // what your hand actually does, named by the cloth and the body
  const w = outfitFor(S, n), low = lowerOf(w), hot = stageNow(S, n) > 1, u = pantiesOn(w) ? w.under.s : '';
  if (way.k === 'top') {
    const into = w.top.dress ? `inside the neck of her ${w.top.s}` : `under her ${w.top.s}`;
    if (hot) return w.bra ? `You slide your hand ${into} and squeeze her breast through her ${w.bra.s}, rolling the nipple until it stands out against the cloth.` : `You slide your hand ${into} and squeeze her bare breast, rolling the nipple between your fingers.`;
    return w.bra ? `You slip your hand ${into}. Her ${w.bra.s} is warm under your palm, and you cup her breast through it.` : `You slip your hand ${into}. There’s no bra. Her bare breast fills your hand, and her nipple tightens against your palm.`;
  }
  if (way.k === 'bra') return hot ? `You work your fingers inside her ${w.bra.s}${on(w.top) ? `, under her ${w.top.s},` : ''} and pinch her nipple. She arches into your hand.` : `You slip your fingers inside her ${w.bra.s}${on(w.top) ? `, under her ${w.top.s}` : ''}. Her bare breast is warm, and her nipple tightens against your fingers.`;
  if (way.k === 'skirt') return hot ? `You slide your hand up under her ${low.s} and rub her${u ? ` through her ${u}, and ${clothThey(u)} soaked` : ', and she’s wet against your fingers'}.` : `You slide your hand up under her ${low.s}. ${u ? `You press your palm between her legs, over her ${u}.` : 'There’s nothing under it. Your fingers find her bare and warm.'}`;
  if (way.k === 'pants') {
    const into = low.short ? `up the leg of her ${low.s}` : `inside the waistband of her ${low.s}`;
    return hot ? `You work your hand further ${into} and rub her${u ? ` through her ${u}` : ''}. She rocks against your fingers.` : `You slide your hand ${into}. ${u ? `Her ${u} ${clothAre(u)} in the way, and you press against her through ${clothPlural(u) ? 'them' : 'it'}.` : 'Your fingers find her bare.'}`;
  }
  if (way.k === 'panties') return hot ? `You slip two fingers inside her ${w.under.s}${low ? `, under her ${low.s},` : ''} and stroke her. She’s wet enough that your fingers slide.` : `You slip your fingers inside her ${w.under.s}${low ? `, under her ${low.s}` : ''}. She’s bare under them, and already warm.`;
  if (way.k === 'barechest') return hot ? 'You take her bare breast in your hand and roll the nipple. She pushes into your palm.' : 'You cup her bare breast. Her nipple tightens against your fingers.';
  return hot ? 'You rub her, bare, and she moves on your hand.' : 'You touch her between the legs. There’s nothing in the way.';
}
const eager = (S, n) => anytime(n) || pliable(S, n) || n.aro >= 65 - openness(n) * 0.4;   // ready for a hand under her clothes
function gropeHere(S, n) { if (isPrivate(S, n)) return true; if (withPartner(S, n) && !isOpen(n) || familyIn(S, n)) return false; const spot = spotOf(S); return dare(n) + 30 >= (spot ? exposure(S, n, spot) : 40); }
const fresh = (c, l) => { const o = l.filter(t => !(c.said || []).includes(t)), t = pick(o.length ? o : l); c.said = [t, ...(c.said || [])].slice(0, 8); return t; };   // nothing twice running
const stageNow = (S, n) => S.convo.play ? stageOf(n.aro) : 0;   // the first touch is always just a touch
const answer = (S, n, own) => { const c = S.convo, st = stageNow(S, n); return st && Math.random() < 0.6 ? fresh(c, sayAs(FLUSTER, n)[st - 1]) : own(); };

// How she reacts to the part you touched, and to the cloth your hand went under. Three lines each, and no two personalities share one.
const TOUCHED = {
  minah: {
    ass: ['“Eh, you grab my ass like that,” she says, loud enough, and pushes it back into your palm.', 'She squeals, laughs, and stays exactly where your hand is, hips rolling once against you.', '“Gila you,” she mutters, and reaches back to press your hand harder into her ass.'],
    breasts: ['“Eh, careful, people can see,” she whispers, and still doesn’t move your hand off her breast.', 'She looks down at your fingers on her nipple and bites her lip, cheeks hot.', '“Aduh,” she breathes, and her nipple hardens under the cloth, right against your thumb.'],
    between: ['“Eh…” She catches your wrist between her thighs, then lets it stay there.', 'She presses her legs together around your hand, then opens them again, breath shaky.', '“Don’t stop now,” she says, very quietly, and rocks onto your palm.'],
    skirt: ['Your hand under her skirt makes her go still. Then she leans into it, thighs parting.', '“Malu lah,” she whispers, and still shifts so your palm sits properly between her legs.', 'She grabs your arm under the cloth, not to pull you out, to keep you there.'],
    pants: ['She sucks in a breath as your hand slides inside her waistband, stomach jumping under your wrist.', '“Can ah?” she whispers, and doesn’t pull your hand back out.', 'Her hips tilt so your fingers have more room against her.'],
    panties: ['She gasps when your fingers slip inside her panties, and her hand flies to your shoulder.', '“Aduh, wet already,” she whispers, embarrassed, and doesn’t stop you.', 'She holds your wrist and presses it closer, so your fingers stay on her bare skin.'],
    top: ['Your hand under her top makes her shiver, and she glances down at your wrist disappearing under the cloth.', '“Slow lah,” she says, and arches so your palm cups her breast properly.', 'She laughs once, nervous, and presses her chest into your hand.'],
    bra: ['She feels your fingers inside her bra and her breath catches. Her nipple is hard against them.', '“Eh, bold,” she says, and lets your hand stay inside the cup.', 'She looks down, then up, and pushes her breast into your fingers.'],
    bare: ['She looks down at your hand on her bare skin and laughs, breathless. “Straight to it, ah?”', 'Her thighs open around your fingers, and she holds your wrist there.', '“Eh,” she whispers, and rocks onto your hand.'],
    barechest: ['She glances down at your hand on her bare breast and bites her lip.', '“Aduh,” she breathes, and her nipple tightens under your thumb.', 'She presses into your palm and doesn’t cover herself.'],
  },
  abg: {
    ass: ['“Wah, you grab like that,” she giggles, and pushes her ass back into your hand on purpose.', 'She wiggles against your palm, looking over her shoulder. “Again leh.”', 'She laughs, short and pleased, and stays pressed into your grip.'],
    breasts: ['“Oh my god,” she whispers, and presses her breast into your hand.', 'She looks down at your fingers, then up, cheeks pink. “You damn bold.”', 'Her nipple hardens under your thumb, and she doesn’t move your hand away.'],
    between: ['She bites her lip and rocks against your fingers between her legs.', '“There,” she whispers, and her knees soften. She holds your arm.', 'She giggles once, then stops, breath catching as you rub her.'],
    skirt: ['She feels your hand under her skirt and giggles, nervous, then opens her stance.', '“Paiseh lah,” she says, and holds your wrist under the cloth.', 'She leans into your palm between her legs, still smiling.'],
    pants: ['She laughs, breathless, as your hand slides inside. “Inside already ah?”', 'She shifts her hips so you can reach her, cheeks pink.', 'She grabs your sleeve and doesn’t pull your hand out.'],
    panties: ['She gasps and grabs your shoulder when your fingers slip inside her panties.', '“Already wet,” she whispers, and rocks onto your fingers.', 'She hides her face against you and rocks onto your fingers.'],
    top: ['Your hand under her top makes her squeak, then smile, and she arches into your palm.', '“Shiok,” she breathes, and glances down at your wrist under the cloth.', 'She presses her breast into your hand and giggles, shaky.'],
    bra: ['She gasps when your fingers find her nipple inside her bra.', '“Oh my god,” she says, and stays, pressing into your hand.', 'Her breath hitches, and she lets your fingers stay on her bare breast.'],
    bare: ['She looks down at your fingers on her bare skin and laughs, breathless.', '“There lah,” she whispers, and opens her thighs.', 'She holds your wrist against her and rocks.'],
    barechest: ['She looks down at your hand on her bare breast and giggles, pink.', 'Her nipple tightens under your thumb, and she presses in.', '“Damn,” she whispers, and doesn’t cover herself.'],
  },
  tai: {
    ass: ['She glances back at your hand on her ass. “Go on,” she says, and lets it stay.', 'She presses back, unhurried, settling into your grip.', 'She says nothing. She just shifts her weight so you’ve got more of her.'],
    breasts: ['She looks down at your hand on her breast and raises an eyebrow.', 'Her breath catches once as your thumb finds her nipple.', '“Harder,” she says quietly, and doesn’t look away.'],
    between: ['She parts her legs a fraction, enough for your hand.', '“There,” she says, and her own hand closes over yours and presses.', 'She holds still, then rolls her hips once against your palm.'],
    skirt: ['She feels your hand under her skirt and doesn’t step away.', '“Bold,” she murmurs, and shifts to give your fingers room between her legs.', 'She watches your wrist disappear under the hem, and stays.'],
    pants: ['She breathes out through her nose as your hand slides inside her waistband.', '“Go on,” she says, and tips her hips toward your fingers.', 'She doesn’t stop you. She just breathes out, slow.'],
    panties: ['She draws a slow breath as your fingers slip inside her panties.', '“Yes,” she says, and holds you there against her bare skin.', 'Her hand covers yours, keeping your fingers where they are.'],
    top: ['Your hand under her top makes her go still, then lean in.', 'She watches your wrist, and presses her breast into your palm.', '“Don’t stop,” she says, quiet.'],
    bra: ['Her breath catches once when your fingers slip inside her bra.', 'She shuts her eyes as you find her nipple.', '“There,” she says, and lets your hand stay on her bare breast.'],
    bare: ['She parts her legs and looks at you. “Go on.”', 'She presses your hand against her bare skin and holds it.', 'Her breath changes, and she doesn’t step back.'],
    barechest: ['She glances down at your hand on her bare breast, then back at you.', '“Harder,” she says, as your thumb finds her nipple.', 'She stays still and lets you.'],
  },
  church: {
    ass: ['She gasps and goes still, then leans back into your hand on her ass.', '“You shouldn’t,” she whispers, and doesn’t move away. Her fingers tighten on your sleeve.', 'She looks down, flushed, and presses back, just a little.'],
    breasts: ['She looks down at your hand on her breast, flushed, and lets it stay.', 'Her breath shakes as your thumb brushes her nipple.', '“Please,” she whispers, and it isn’t a no. She leans in.'],
    between: ['She presses her thighs around your hand, then opens them.', '“Oh,” she whispers, and holds your wrist without pulling it away.', 'She hides her face against your shoulder and rocks, ashamed and wanting.'],
    skirt: ['She feels your hand under her skirt and trembles.', '“Not here,” she whispers, and stays, thighs parting for your palm.', 'She grips your arm under the cloth and doesn’t push it out.'],
    pants: ['She sucks in a breath as your hand slides inside her waistband.', '“Forgive me,” she whispers, and doesn’t stop you.', 'Her stomach jumps under your wrist, and she stays.'],
    panties: ['She gasps when your fingers slip inside her panties, onto bare skin.', 'She hides her face and presses closer, breath shaking.', '“Please don’t stop,” she whispers, and holds your wrist there.'],
    top: ['Your hand under her top makes her shiver. She looks away, then back.', 'She arches into your palm, cheeks burning.', 'She catches your wrist under the cloth and keeps it on her breast.'],
    bra: ['She gasps when your fingers find her bare breast inside her bra.', '“Oh,” she whispers, and lets you. Her nipple is hard against your fingers.', 'She closes her eyes and leans into your hand.'],
    bare: ['She gasps at your hand on her bare skin, and doesn’t close her legs.', '“Oh,” she whispers, and holds your wrist.', 'She trembles, and stays open to your fingers.'],
    barechest: ['She looks down at your hand on her bare breast, flushed.', 'Her breath shakes as you touch her nipple.', 'She doesn’t cover herself. She leans in.'],
  },
  indo: {
    ass: ['“Eh,” she says, and pushes her ass back into your hand.', 'She laughs, nervous, and stays. “Lagi,” she whispers.', 'She looks over her shoulder, cheeks red, and presses into your palm.'],
    breasts: ['She looks down at your hand on her breast and flushes.', '“Aduh,” she breathes, as your thumb finds her nipple.', 'She presses into your palm and doesn’t move your hand.'],
    between: ['She catches your wrist between her legs, then lets it stay.', '“Di situ,” she whispers, and her hips move against your hand.', 'She holds your arm and rocks, breath short.'],
    skirt: ['She feels your hand under her skirt and goes still.', '“Malu,” she whispers, and parts her legs for your palm.', 'She holds your arm under the cloth and stays.'],
    pants: ['She jumps a little as your hand slides inside her waistband.', '“Pelan-pelan,” she whispers, and shifts to give you room.', 'She doesn’t pull your hand out. Her hips tip toward your fingers.'],
    panties: ['“Aduh,” she whispers, as your fingers slip inside her panties.', '“Basah,” she whispers, and presses your hand closer to her bare skin.', 'She hides her face and holds your wrist there.'],
    top: ['Your hand under her top makes her shiver. She looks down at your wrist.', 'She arches into your palm, cheeks hot.', 'She keeps your hand on her breast under the cloth.'],
    bra: ['She gasps, small, when your fingers slip inside her bra.', '“Aduh,” she says, as you find her nipple.', 'She leaves your hand on her bare breast, and looks down, then up.'],
    bare: ['She looks down at your hand on her bare skin and flushes.', '“Di situ,” she whispers, and opens her thighs.', 'She holds your wrist against her, cheeks hot.'],
    barechest: ['She looks down at your bare breast in your hand, and flushes.', '“Aduh,” she breathes, nipple tight under your thumb.', 'She presses into your palm.'],
  },
  polite: {
    ass: ['She looks over her shoulder, pink, and leaves your hand on her ass.', '“Oh,” she says, and presses back into your palm.', 'She doesn’t move your hand. She just settles against it.'],
    breasts: ['She looks down at your hand on her breast and colours.', 'Her breath catches as your thumb brushes her nipple.', '“That’s…” She doesn’t finish. She leans in.'],
    between: ['She makes room for your hand, careful and flushed.', '“There,” she whispers, and holds your wrist.', 'She breathes out slowly and rocks against your palm.'],
    skirt: ['She feels your hand under her skirt and goes quiet.', '“Someone might see,” she whispers, and stays, shifting so you can reach between her legs.', 'She holds your wrist under the hem and doesn’t pull it away.'],
    pants: ['She lets out a careful breath as your hand slides inside her waistband.', '“All right,” she whispers, and tips her hips toward your fingers.', 'She covers your wrist with her hand and leaves it there.'],
    panties: ['She catches her breath when your fingers slip inside her panties.', 'She holds your wrist closer, onto her bare skin.', '“Please,” she whispers, and doesn’t stop you.'],
    top: ['Your hand under her top makes her shiver. She watches your wrist.', 'She leans into your palm, breast filling your hand.', 'She doesn’t pull away. She presses closer.'],
    bra: ['Her breath catches, and she holds still, when your fingers slip inside her bra.', 'She lowers her eyes as you find her nipple.', 'She leaves your hand on her bare breast, cheeks pink, and says nothing.'],
    bare: ['She watches your hand on her bare skin and colours.', '“There,” she whispers, and parts her legs.', 'She holds your wrist and stays.'],
    barechest: ['She looks down at your hand on her bare breast and colours.', 'Her bare nipple tightens under your thumb.', 'She leans her chest into your palm.'],
  },
  homely: {
    ass: ['“Aiyah,” she laughs, and pushes her ass back into your hand.', 'She looks over her shoulder. “Naughty,” she says, and stays.', 'She settles against your palm, still smiling.'],
    breasts: ['She looks down at your hand on her breast, flushed, and laughs softly.', '“Aiyah,” she says, and leans in as your thumb finds her nipple.', 'She doesn’t move your hand. She presses into it.'],
    between: ['She squeezes her thighs around your hand, then opens them with a shaky laugh.', '“There, dear,” she whispers, and holds your arm.', 'She laughs, breathless, and rocks against your palm.'],
    skirt: ['She feels your hand under her skirt and laughs, flustered.', '“Aiyah, not here,” she whispers, and stays, thighs parting.', 'She holds your wrist under the cloth.'],
    pants: ['She laughs, startled, as your hand slides inside her waistband.', '“Okay, okay,” she whispers, and shifts to give you room.', 'She pats your wrist and leaves your hand where it is.'],
    panties: ['She sucks in a breath when your fingers slip inside her panties.', '“Aiyah, I’m soaked,” she whispers, and keeps your hand there.', 'She hides a smile and holds your wrist against her bare skin.'],
    top: ['Your hand under her top makes her shiver. She laughs, breathless.', 'She settles her breast into your palm.', '“Aiyah,” she says, and keeps your hand on her breast.'],
    bra: ['She gives a small gasp when your fingers slip inside her bra.', '“Aiyah,” she says, as you find her nipple.', 'She lets you keep your hand on her bare breast.'],
    bare: ['She looks down at your hand and laughs, flustered.', '“Yes, there,” she whispers, and opens her thighs.', 'She holds your wrist against her bare skin.'],
    barechest: ['She looks down at your hand on her bare breast and laughs softly.', '“Aiyah,” she says, nipple tight under your thumb.', 'She presses her bare breast into your palm.'],
  },
  cool: {
    ass: ['She looks back once at your hand on her ass, and lets it stay.', 'She presses back without a word, into your palm.', 'Her breath changes. She doesn’t move away.'],
    breasts: ['She looks down at your hand on her breast.', 'Her nipple hardens under the cloth, against your thumb.', 'She stays. She doesn’t cover herself.'],
    between: ['She parts her legs slightly for your hand.', 'She holds your wrist between her thighs.', 'She doesn’t step away. She rocks, once.'],
    skirt: ['She feels your hand under her skirt and stills.', 'She shifts to give your palm room between her legs.', 'She says nothing. She stays.'],
    pants: ['She breathes out, quiet, as your hand slides inside her waistband.', 'She doesn’t stop you. Her hips tip toward your fingers.', 'She watches your wrist, and stays.'],
    panties: ['She goes still when your fingers slip inside her panties.', 'She holds you there, against her bare skin.', 'She says nothing. She presses closer.'],
    top: ['Your hand under her top makes her still.', 'She watches your wrist, and leans into your palm.', 'She keeps your hand on her breast.'],
    bra: ['Her breath catches, barely, when your fingers slip inside her bra.', 'She closes her eyes and lets you find her nipple.', 'She keeps your hand on her bare breast.'],
    bare: ['Her eyes drop to your hand on her bare skin, then lift to yours.', 'She parts her legs and stays.', 'She holds your wrist there, silent.'],
    barechest: ['She looks down at your hand on her bare breast, and says nothing.', 'Her nipple draws tight under your thumb.', 'She stays, and lets you.'],
  },
};
const touched = (n, part) => { const l = TOUCHED[n.per] && TOUCHED[n.per][part]; return l ? pick(l) : ''; };
function gropeText(S, n, at) {
  const w = outfitFor(S, n), low = lowerOf(w) || w.top, st = stageNow(S, n), c = S.convo, a = assWord(n), t = on(w.top) ? w.top.s : on(w.bra) ? w.bra.s : '', l = low ? low.s : '', u = pantiesOn(w) ? w.under.s : '', say = o => [fresh(c, o)];
  if (st) {
    if (at === 'ass') return say(st === 1 ? [`You work both hands under the curve of her ${a} ass and lift, and she comes up on her toes.`, `You knead her ${a} ass through her ${l}, slowly, spreading your fingers.`, 'You let your hand slide lower, to where her ass meets her thigh, and squeeze there.'] : ['You pull her onto your thigh by the ass, and she starts to move on it.', `You’ve got two fistfuls of her ${a} ass, and you’re rocking her against you with them.`, 'You grip her hard enough to leave marks, and drag her hips in to yours.']);
    if (at === 'breasts') return say(t ? (st === 1 ? [`You roll her nipple between finger and thumb through her ${t}, until it stands.`, 'You take a breast in each hand and squeeze, and feel her heart going.', `You circle one nipple with your thumb, round and round, through her ${t}.`] : [`You squeeze harder, thumbs working her nipples through her ${t}, and she lets her head fall back.`, `You bend and bite her nipple, gently, through her ${t}. The cloth comes away damp.`, 'You weigh her breasts in your hands and pinch, and her knees dip.']) : (st === 1 ? ['You roll her bare nipple between finger and thumb, until it stands.', 'You take a bare breast in each hand and squeeze, and feel her heart going.', 'You circle one bare nipple with your thumb, round and round.'] : ['You squeeze harder, thumbs working her bare nipples, and she lets her head fall back.', 'You bend and bite her bare nipple, gently.', 'You weigh her bare breasts in your hands and pinch, and her knees dip.']));
    if (at === 'spank') return say(l ? [`You smack her other cheek, harder, through her ${l}.`, `You smack her ${a} ass again, and leave your hand there to feel the heat of it.`, 'You give her two, quickly, one after the other.'] : ['You smack her other bare cheek, harder.', `You smack her bare ${a} ass again, and leave your hand there to feel the heat of it.`, 'You give her two, quickly, one after the other.']);
    return say(l ? st === 1 ? [`You find the seam of her ${l}, and work it against her with two fingers.`, `You cup her between the legs and squeeze, through her ${l}, in time with her breath.`] : [`You can feel how wet she is through her ${l}. You press harder, and she rocks against your palm.`, `You rub her hard and fast through her ${l}, and her thighs clamp round your wrist.`]
      : u ? st === 1 ? [`You rub her in small circles through her ${u}.`, `You stroke her through her ${u}, up and down, and feel the cloth cling.`] : [`The cloth of her ${u} is soaked. You rub faster, and she rides your hand.`, `You press two fingers against her through her ${u}, and she grinds down on them.`]
      : st === 1 ? ['There’s nothing in your way. You slide your fingers along her, slowly.', 'You part her with one finger, and stroke.'] : ['She’s dripping down your fingers. You circle her clit, and her legs shake.', 'She’s so wet that you can hear your hand moving on her.']);
  }
  if (at === 'breasts') return [pick(on(w.top) ? [`You cup her ${bustWord(n)} breast through her ${w.top.s} and squeeze.`, `You slide a hand up her ribs, fill it with her ${bustWord(n)} breast, and knead it slowly through her ${w.top.s}.`] : on(w.bra) ? [`You cup her ${bustWord(n)} breast through her ${w.bra.s} and squeeze.`, `You fill your hand with her ${bustWord(n)} breast, over her ${w.bra.s}, and knead it slowly.`] : [`You cup her bare ${bustWord(n)} breast and squeeze.`, `You slide a hand up her ribs and fill it with her bare ${bustWord(n)} breast.`]), on(w.top) && !w.bra ? 'There’s no bra in the way, and her nipple hardens against your palm.' : ''];
  if (at === 'spank') return [on(low) ? `You bring your hand down on her ${assWord(n)} ass with a smack you can hear through her ${low.s}.` : `You bring your hand down on her bare ${assWord(n)} ass with a smack.`];
  if (at === 'ass') return [pick(on(low) ? [`Your hand slides down her back and takes hold of her ${assWord(n)} ass through her ${low.s}.`, `You get a good handful of her ${assWord(n)} ass through her ${low.s} and pull her hips against yours.`] : [`Your hand slides down her back and takes hold of her bare ${assWord(n)} ass.`, `You get a good handful of her bare ${assWord(n)} ass and pull her hips against yours.`])];
  if (low) return [pick([`You push your hand between her legs and rub her slowly through her ${low.s}.`, `You press the heel of your hand between her thighs, and feel the heat of her through her ${low.s}.`])];
  if (pantiesOn(w)) return [`You press your palm between her legs, over her ${w.under.s}, and rub her slowly.`];
  return ['You press your palm between her bare legs and rub her slowly.'];
}
// With the cheat on, a no to your hands costs nothing and warms her to you a little, so you can try again.
function brushOff(S, n) { S.convo.near = false; up(n, 'att', 2); up(n, 'tr', 1.5); up(n, 'aro', 4); return other(sayAs(BRUSH, n), n.lastReact); }
function grope(S, n, at) {
  const c = S.convo, p = P[n.per], v = p.vibe, priv = isPrivate(S, n), spot = spotOf(S), out = [], say = (...x) => out.push(...x.filter(Boolean)), before = c.near;
  if (!wants(S, n, 'touch') && !(c.near && hushed(S, n)) && !enjoying(S, n)) {
    if (mellow(S)) return ['You reach for her.', n.lastReact = brushOff(S, n)]; c.near = false; if (n.att >= 25 && n.noDay < S.day) { S.did['r' + n.id] = 1; return ['You reach for her. She catches your hand halfway.', react(n, 'later')]; }
    turnedDown(S, n); up(n, 'tr', -6); up(n, 'att', -2); return ['You reach for her.', said(sayAs(REBUFF, n)), said(p.no)];
  }
  if (!gropeHere(S, n)) return ['She stops your hand, and holds on to it.', placeLine(S, n, 'home'), ledAway(S, n)];
  if (at === 'between' && !eager(S, n)) { heat(S, n, 4); return ['Your hand starts down between her legs. She takes your wrist and moves it back up to her hip.', speaks(n) ? '“Not there yet,” she says. She keeps your hand where she’s put it.' : 'She keeps it there, and leans into you. Not yet, then. But not no.']; }
  if (at === 'spank' && n.maso < 35) { n.noSpank = true; if (!mellow(S)) up(n, 'tr', -1); return [...gropeText(S, n, at), said(sayAs(SMACK, n).no)]; }
  const crowd = onlookers(S, n), hurts = at === 'spank', bold = !priv && n.exhib >= KINKY, sudden = !before && !wants(S, n, 'touch', true) && n.tr < 20;
  if (crowd.length && !hurts && !c.play) say(pick(['You turn so your back hides most of it.', 'You don’t go to much trouble to hide it.']));
  say(...gropeText(S, n, at), hurts && crowd.length ? 'A couple of heads turn at the sound.' : '', hurts ? smackLine(n) : sudden ? pick(sayAs(BRAZEN, n).filter(t => !(odd(S, n) || /^$/).test(t))) : touched(n, at === 'spank' ? 'ass' : at) || answer(S, n, () => react(n, 'touch', GROPE[n.per], odd(S, n))));
  if (bold && !n.knowExhib) say(crowd.length ? said(sayAs(ONSHOW, n)) : 'She keeps glancing at the door. It takes you a moment to see that she’s hoping.'); if (bold || sudden) n.knowExhib = true;
  heat(S, n, (at === 'between' || hurts && masochist(n) ? 12 : 8) * (bold ? 1.3 : 1) * flow(S, n, at)); charm(S, n, 3); if (n.rel && !isOpen(n)) up(n, 'loy', -2); risk(S, n, priv ? 1 : 4);
  say(...landed(S, n, at)); return out;
}
// Each touch she lets you have goes on from the last, for as long as she can take it. Arousal rises with every one, and so does her embarrassment
// when she could be seen: faster for the shy and the buttoned-up, slower the more worked up she is, and not at all for an exhibitionist.
const BLUSH = { let: 4, ass: 6, breasts: 9, spank: 12, press: 10, between: 16, under: 18, neck: 5, kiss: 5 }, MELTS = 95, KEEN = 80, LINGER = 5;   // at MELTS she's had all she can stand, but never before the fifth touch; from KEEN she'd rather go on elsewhere than stop
const here = S => S.convo.where + S.loc, halted = S => S.convo.shyAt === here(S);
// Once it's under way and she hasn't stopped you, cooling off a little doesn't undo her yes. A no still does.
const enjoying = (S, n) => { const c = S.convo; return !!c && c.id === n.id && c.near && c.play > 0 && n.noDay < S.day && Math.min(n.age, S.player.age) >= ADULT; };
const welcomes = (S, n) => wants(S, n, 'touch') || hushed(S, n) || enjoying(S, n);
function blush(S, n, kind) {
  const priv = isPrivate(S, n), spot = spotOf(S); if (pliable(S, n) || anytime(n) || (!priv && n.exhib >= KINKY)) return 0;
  const tight = ['lift', 'toilet'].includes(S.convo.where) ? 8 : 0;   // nobody else fits
  return Math.max(priv ? 0 : 3, BLUSH[kind] + (PRIM.includes(n.per) ? 6 : 0) - n.aro * (priv ? 0.3 : 0.1) + (priv ? 0 : Math.max(0, KEEN - n.aro) * 0.35) + (priv ? 0 : ((spot ? exposure(S, n, spot) : 40) + 6 - tight - dare(n)) * 0.8));
}
function landed(S, n, kind) {
  const c = S.convo, add = blush(S, n, kind) * (c.cover ? 0.35 : 1) * 0.9; c.mini = c.warm = true; if (c.cover) c.cover--; c.play = (c.play || 0) + 1; c.you = Math.min(100, (c.you || 0) + (TOLL[kind] || 0)); c.near = true; c.beats = Math.max(c.beats, 1);
  const seen = seenBy(S, n); if (!c.near) { c.play = 0; return [seen].flat(); } c.shy = Math.min(100, (c.shy || 0) + add + (seen && add ? 8 : 0));
  const said = flowSaid(c); if (n.aro >= MELTS && c.play >= LINGER) return [said, seen, ...melts(S, n)].flat(); if (c.shy >= 100) return [said, seen, ...flees(S, n)].flat();
  const back = answersBack(S, n); if (c.you >= 100) { c.brink = true; return [said, seen, back, pick(BRINK).replace('{jeans}', playerWear(S).bottom.s)].flat(); }
  return [said, seen, back, c.shy >= 50 && Math.random() < 0.6 ? fresh(c, nerves(S, n)) : ''].flat();
}
function melts(S, n) {   // too turned on to stand there any longer
  const c = S.convo, v = P[n.per].vibe, out = [said(LIMIT[n.per].hot)]; if (!wants(S, n, 'sex')) { Object.assign(c, { near: false, play: 0 }); n.aro = 75; return [...out, 'Then she steps back and holds you off at arm’s length, breathing hard. “If you don’t stop, I won’t either,” she says. “Give me a minute.”']; }
  c.ask = isPrivate(S, n) || willing(S, n) ? 'sex' : elsewhere(S, n); c.hot = true; return [...out, askLine(n, c.ask)];
}
function flees(S, n) {   // too embarrassed to carry on here, which isn't a no
  const c = S.convo; Object.assign(c, { near: false, play: 0 }); if (isPrivate(S, n)) { c.shy = 40; return ['She catches your hands and holds them still, out of breath, laughing a little into your shoulder. She needs a moment.']; }
  c.shyAt = here(S); return [alone(S, n) && said(LIMIT[n.per].alone) || said(LIMIT[n.per].shy), ledAway(S, n)];
}
function ledAway(S, n) {   // worked up enough to want the rest of it somewhere nobody's looking
  const c = S.convo, v = P[n.per].vibe; if (isPrivate(S, n) || n.aro < KEEN || !welcomes(S, n) || withPartner(S, n)) return ''; c.ask = elsewhere(S, n); c.follow = true; c.near = false; c.play = 0; return inLift(S) ? `She reaches past you and presses a button. ${askLine(n, c.ask)}` : placed(said(sayAs(FOLLOW, n)), c.ask, v !== 'mysterious');
}
function seenBy(S, n) {   // who notices, if anybody does
  const c = S.convo, spot = spotOf(S), crowd = onlookers(S, n); if (isPrivate(S, n)) return '';
  const q = isOpen(n) && withPartner(S, n) && partnerOf(S, n); if (q && Math.random() < 0.4) return fillHim(S, n, fresh(c, KNOWN));   // he's here, and he doesn't mind
  if (crowd.length && Math.random() < (c.play > 1 ? 0.35 : 0.55)) {
    const w = pick(crowd); if (n.exhib < KINKY && Math.random() < 0.55) return coversUp(S, n, w); const k = noticed(w);
    if (w.per === 'gossip') { const q = partnerOf(S, n); if (q && !isOpen(n)) up(q, 'sus', 20); news(S, `${nm(w)} saw where your hands were on ${nm(n)}, and has told everyone twice.`); }
    return pick(ONLOOKER[k])(w) + (n.exhib >= KINKY && k !== 'leave' ? ' ' + pick(sayAs(PLACE_TALK, n).seen) : '');
  }
  return nook(S, n) && !c.watched && Math.random() < NOOKS[spot][1] * (c.play > 1 ? 0.15 : 0.4) ? walkIn(S, n, spot) : '';
}
// Pressing up against her from behind, where there's no room not to: the lift, a toilet, or once she's close.
// A conservative woman who's worked up wants it without saying so (hushed); anybody who doesn't want it slaps you.
const tightSpot = S => { const c = S.convo; return !!c && (c.near || ['lift', 'toilet'].includes(c.where)); };
const hushed = (S, n) => PRIM.includes(n.per) && Math.min(n.age, S.player.age) >= ADULT && n.noDay < S.day && n.aro >= YIELDS && n.att >= 25 && n.tr >= 10 && pull(n) >= 25;
function pressLabel(S, n, side = 'back') {
  const jeans = playerWear(S).bottom.s, w = outfitFor(S, n), low = lowerOf(w), cloth = low ? low.s : pantiesOn(w) ? w.under.s : '';
  const through = cloth ? `through your ${jeans} and her ${cloth}` : `through your ${jeans}, against her bare skin`;
  return side === 'front' ? `Press your cock against her front, ${through}` : `Press your cock against her ass, ${through}`;
}
// Where a hand can go under what she is wearing right now. Each way names the cloth and the body.
function underWays(S, n) {
  const w = outfitFor(S, n), low = lowerOf(w), u = pantiesOn(w) ? w.under.s : '', o = [];
  if (on(w.top)) o.push({ k: 'top', label: w.top.dress ? `Slip a hand inside the neck of her ${w.top.s}` : `Slip a hand under her ${w.top.s}`, hint: on(w.bra) ? `Her breasts, over her ${w.bra.s}` : 'Her bare breasts', part: 'top' });
  if (on(w.bra)) o.push({ k: 'bra', label: on(w.top) ? `Slip your fingers inside her ${w.bra.s}, under her ${w.top.s}` : `Slip your fingers inside her ${w.bra.s}`, hint: 'Her bare breast and nipple', part: 'bra' });
  else if (!on(w.top)) o.push({ k: 'barechest', label: 'Squeeze her bare breasts', hint: 'Nothing in the way', part: 'barechest' });
  if (low && low.skirt) o.push({ k: 'skirt', label: `Slide a hand up under her ${low.s}`, hint: u ? `Between her legs, over her ${u}` : 'Between her bare legs', part: 'skirt' });
  else if (low) o.push({ k: 'pants', label: low.short ? `Slide a hand up the leg of her ${low.s}` : `Work a hand inside the waistband of her ${low.s}`, hint: u ? `Between her legs, over her ${u}` : 'Between her bare legs', part: 'pants' });
  if (u) o.push({ k: 'panties', label: low ? `Slip your fingers inside her ${u}, under her ${low.s}` : `Slip your fingers inside her ${u}`, hint: 'Her bare skin', part: 'panties' });
  if (!low && !u) o.push({ k: 'bare', label: 'Rub her bare, between her legs', hint: 'Nothing in the way', part: 'bare' });
  return o;
}
function touchLabel(S, n, k) {
  const w = outfitFor(S, n), low = lowerOf(w), u = pantiesOn(w) ? w.under.s : '';
  if (k === 'ass') return low ? `Grab her ass through her ${low.s}` : 'Grab her bare ass';
  if (k === 'breasts') return on(w.top) ? `Squeeze her breasts through her ${w.top.s}` : on(w.bra) ? `Squeeze her breasts through her ${w.bra.s}` : 'Squeeze her bare breasts';
  if (k === 'between') return low ? `Rub her through her ${low.s}` : u ? `Rub her through her ${u}` : 'Rub her between her bare legs';
  if (k === 'spank') return low ? `Spank her ass through her ${low.s}` : 'Spank her bare ass';
  if (k === 'under') return 'Put a hand under her clothes';
  if (k === 'neck') return 'Kiss the side of her neck';
  if (k === 'kiss') return 'Kiss her on the mouth';
  if (k === 'press') return 'Press your cock against her';
  if (k === 'light') return 'Touch her lightly';
  return TOUCH[k] || k;
}
function pressOn(S, n, side = 'back') {
  const c = S.convo, l = PRESS[n.per], priv = isPrivate(S, n), jeans = playerWear(S).bottom.s, cock = cockWord(S), worn = outfitFor(S, n), lowItem = lowerOf(worn), low = lowItem ? lowItem.s : pantiesOn(worn) ? worn.under.s : '';
  const cloth = low ? `your ${jeans} and her ${low}` : `your ${jeans}`;
  const st = stageNow(S, n), face = side === 'front', from = face ? st ? fresh(c, st === 1 ? [`You rock against her front, hip to hip, so she gets the whole length of your ${cock} through ${cloth}.`, 'You work your thigh between hers, and grind your cock against her.'] : [`You’re grinding against her front, between her legs, your ${cock} pressed to the seam of her ${low || 'bare skin'} through your ${jeans}.`, 'You lift one of her knees to your hip and push your cock against her front, hard, again and again.']) : c.near ? pick([`You pull her against you, front to front, and press your ${cock} against her stomach through ${cloth}.`, `You step in until there’s no space left, and press your ${cock} against her front, through ${cloth}.`]) : pick([`There isn’t room in ${c.where === 'lift' ? 'the lift' : 'here'} to stand apart. You face her, and press your ${cock} against her front through ${cloth}.`, `You face her, close the last few inches, and press your ${cock} against her stomach through ${cloth}.`]) : '', you = from || (st ? fresh(c, st === 1 ? [`You rock your ${cock} against her ass, slowly, through ${cloth}.`, 'You take hold of her hips and grind your cock into her ass.'] : [`You’re grinding against each other now, your ${cock} riding her ass through ${cloth}.`, 'You hold her hips still and push your cock against her ass, hard, again and again.']) : c.near ? pick([`You turn her round, pull her back against you, and press your ${cock} against her ass through ${cloth}.`, `You step in behind her and press your ${cock} against her ${assWord(n)} ass, through ${cloth}.`]) : pick([`There isn’t much room in ${c.where === 'lift' ? 'the lift' : 'here'}. You stand behind her and press your ${cock} against her ass through ${cloth}.`, `You move up behind her until your ${cock} is snug against her ${assWord(n)} ass, through ${cloth}.`])); c.side = side;
  if (!welcomes(S, n) && mellow(S)) return [you, n.lastReact = brushOff(S, n)];
  if (!welcomes(S, n)) { c.near = false; c.beats = 0; c.caught = true; turnedDown(S, n); up(n, 'tr', n.att >= 25 ? -5 : -10); up(n, 'att', -4); return [you, said(l.slap)]; }
  const bold = !priv && n.exhib >= KINKY, t = other(face ? l.front : l.yes, n.lastReact); n.lastReact = t; heat(S, n, 12 * (bold ? 1.3 : 1) * flow(S, n, 'press', side)); charm(S, n, 3); if (n.rel && !isOpen(n)) up(n, 'loy', -2); risk(S, n, priv ? 1 : 3);
  const heatLine = st && Math.random() < 0.5 ? fresh(c, sayAs(FLUSTER, n)[st - 1]) : '', note = sizeNote(S, n); return [you, t, heatLine, note, partnerSmaller(S, n) ? 'She presses back, curious, as if comparing.' : '', ...landed(S, n, 'press')].filter(Boolean);
}
function lightly(S, n) {   // barely a touch. It does most to the woman trying hardest not to show it
  const c = S.convo, out = [pick(LIGHTLY)], v = P[n.per].vibe, spot = spotOf(S); if (n.att < 15 && !anytime(n) && !givesIn(n)) { up(n, 'tr', -1); return [...out, 'She shifts out of reach, and carries on as though nothing had happened.']; }
  if (repressed(n) && n.aro >= YIELDS && n.att >= 20) { const again = pliable(S, n); n.soft = tick(S); n.knowMaso = true; heat(S, n, 6); charm(S, n, 3); if (gropeHere(S, n) && (isPrivate(S, n) || nook(S, n) || (spot && willing(S, n)))) c.near = true; const t = other(HUSH[n.per].yields, n.lastReact); n.lastReact = t; return [...out, t, again ? '' : 'You could lead her anywhere with one finger.']; }
  heat(S, n, repressed(n) ? 6 : 4); charm(S, n, 1.5); if (repressed(n)) return [...out, said(HUSH[n.per].tense)]; if (masochist(n) && n.aro >= YIELDS) { n.knowMaso = true; return [...out, said(sayAs(MORE, n))]; } return [...out, other([].concat(sayAs(LIGHT, n)), n.lastReact)];
}
const turnedDown = (S, n) => { n.noDay = Math.max(n.noDay, S.day); };

function act(S, a, arg) {   // the same, but with an eye on her partner if he's here
  const c = S.convo, n = S.npcs[c.id], q = himHere(S, n), was = n.noDay, lines = c.lines;
  if (c.tale && a !== 'bye') { if (a === 'tale') doAct(S, a, arg); return; }
  if (c.quiz && !c.brink && a !== 'bye') { if (a === 'quiz') c.lines = answerHim(S, n, arg); return; }
  if (q && !c.adv && NEAR_HIM.includes(a) && !(c.brink && a !== 'brink') && (c.beats > 0 || c.near || c.brink)) {
    c.ask = ''; c.force = c.slip = c.more = false; const t = underHisNose(S, n, a, arg); if (t) { c.lines = t.filter(Boolean); if (c.beats <= 0 && !c.near && !c.caught && !c.ask && !c.quiz) c.lines.push(`${nm(n)} looks at the time. “I should get on.”`); return; }
  }
  const off = q && ((a === 'asked' && arg === 'yes' && c.slip) || a === 'lead') ? leaves(S, n) : ''; if (off && !dozing(S, q)) c.awol = q.id; if (a !== 'bye') c.slip = false;
  doAct(S, a, arg); if (S.convo !== c) return; if (off) { if (himHere(S, n)) c.awol = ''; else { c.him = null; (S.sex ? S.sex.text : c.lines).unshift(off); } }
  if (!q || S.sex || S.scene || c.lines === lines || !himHere(S, n)) return;
  if (NEAR_HIM.includes(a) && n.noDay > was) c.lines.push(heStepsIn(S, n)); else if (['flirt', 'compliment', 'topic', 'ask', 'gossip'].includes(a) && !c.ask) { const t = [smallTalk(S, n, a)].flat(); if (t.length > 1) c.lines.splice(1, 0, t.shift()); c.lines.push(...t); }
  c.lines = c.lines.filter(Boolean);
}
function doAct(S, a, arg) {
  const c = S.convo, n = S.npcs[c.id], p = P[n.per], L = [], f = n.g === 'f', priv = isPrivate(S, n);
  const say = (...x) => L.push(...x.filter(Boolean)); const used = () => { c.beats--; }, touching = () => { if (!c.play) used(); };   // once your hands are on her, it goes on for as long as she lets it
  if (a === 'bye') { S.convo = null; tell(S, `You leave ${nm(n)} to ${hers(n)} ${BLOCKS[S.block].toLowerCase().replace('late ', '').replace('early ', '')}.`); return; }
  if (c.adv) { if (a === 'adv') c.lines = takeAdvance(S, n, arg).filter(Boolean); return; }
  if (c.brink && a !== 'brink') return; c.mini = false; if (c.pinned && c.pinned === (a === 'grope' ? arg : a)) return;
  if (a === 'brink') { if (c.brink) c.lines = brink(S, n, arg !== 'let'); return; }
  if (a === 'yes' && c.offer) return together(S, n, 'hers');
  const ask = c.ask, force = c.force, taken = c.hers; let turned = ''; c.ask = ''; c.force = false; c.hers = false;
  if (a === 'asked') {
    if (!ask) return; S.did['a' + n.id] = 1; const { follow, hot } = c; c.follow = c.hot = false;
    if (KINDS[ask]) { c.lines = arg === 'yes' ? [SAID[ask], become(S, n, ask)] : ['You tell her you’d rather leave things as they are.', turnDown(S, n)]; return; }
    if (arg !== 'yes' && !(arg === 'push' && force)) { up(n, 'tr', 1); if (follow) { c.lines = ['You stay where you are. A minute later she comes back, still pink, laughs at herself, and picks up the conversation from a safe distance.']; return; } if (hot) { n.aro = Math.min(n.aro, 75); Object.assign(c, { near: false, play: 0 }); } if (force) { c.lines = [`“Stop,” you say, and she does, at once, both hands off you. ${speaks(n) ? '“Got it,” she says, a bit breathless. “Not now.”' : 'She steps back, nods, and gives you room.'}`]; return; } c.lines = [speaks(n) ? pick(['“Your loss,” she says, not offended at all.', '“Fair enough. I’ll ask again.”', '“Worth a try,” she says, and gives you a crooked smile.']) : 'She nods, lets out a breath, and goes back to being good.']; return; }
    if (ask === 'kiss') { a = 'kiss'; if (arg === 'push') { heat(S, n, 5); turned = leads(S, n) ? 'You turn the two of you round, so it’s her back against the wall, and you get there first.' : 'You try to turn her. She’s having none of it, and laughs into your mouth.'; } } else if (ask === 'close') { c.near = true; c.lines = ['You close the last of the distance.', react(n, 'yes', [], odd(S, n))]; return; }
    else { if (!(ask === 'sex' ? startSex(S, n, { fromKiss: true }) && (n.kissed = true) : takeTo(S, n, ask))) { c.lines = ['The moment passes, and neither of you chases it.']; return; }
      if (force && S.sex) { startFight(S, n); if (arg === 'yes') sexTurn(S, 'fight', 'yield'); else S.sex.text.push('You push back. She likes that. For a second neither of you gives way.'); }
      if (taken && S.sex) { S.sex.hers = true; if (arg === 'yes') { S.sex.lead = 'her'; S.sex.leadFor = 12; } S.sex.text.push(said(TAKEN[n.per].use)); } return; }
  }
  const spot = spotOf(S), quiet = nook(S, n) || (spot && willing(S, n) ? spot : ''), more = c.more || (c.near && n.kissed); c.more = false;   // open only straight after a kiss, or while she's close
  if (a === 'more' && more) {
    if (startSex(S, n, { fromKiss: true })) return;
    if (!priv && wants(S, n, 'sex')) { const k = elsewhere(S, n); c.ask = k; c.lines = [placeLine(S, n, ['home', 'hers'].includes(k) ? 'home' : 'alt'), askLine(n, k)]; return; }
    c.near = false; turnedDown(S, n); say('She catches your hand and holds it still. “Just this, tonight,” she says. You tell her that’s fine, and it is.');
  }
  if (a === 'less' && more) say('You let the kiss be a kiss. She straightens your collar, smiling.');
  if (L.length) { c.lines = L; if (c.beats <= 0) c.lines.push(`${nm(n)} looks at the time. “I should get on.”`); return; }
  if (a === 'no' && c.offer) { c.offer = false; up(n, 'tr', 3); say('“Not tonight,” you tell her. She nods, and kisses your cheek. “Fair enough. Sit with me a bit anyway.”'); c.lines = L; return; }
  if (a === 'tale' && c.tale) { taleAnswer(S, n, arg); return; }
  if (c.beats <= 0) return;
  if (a === 'topic') {
    used(); const liked = p.topics.includes(arg); say(TOPICS[arg][1 + int(0, 1)]); const quiet = f && CLOSE[n.per].chat, t = other(quiet && !speaks(n) ? quiet : p.talk, n.lastTalk); n.lastTalk = t; say(t);
    up(n, 'tr', liked ? 5 : 3); if (f) charm(S, n, liked ? 3 : 1.5); say(liked ? `${cap(they(n))} could talk about ${TOPICS[arg][0]} all day.` : '');
    if (n.rel && n.sus > 0 && n.tr >= 25) { up(n, 'sus', -4); }
    c.topics = topicsFor(n);
  }
  if (a === 'ask') {
    used(); up(n, 'tr', 2); const q = partnerOf(S, n), o = [];
    if (!n.knowJob) { n.knowJob = true; say(`You ask what ${they(n)} does. ${/^(retired|between jobs)$/.test(n.job) ? `${cap(they(n))}’s ${n.job}` : `${cap(they(n))} works as ${/^[aeiou]/.test(n.job) ? 'an' : 'a'} ${n.job.replace('your ', '')}`}${familyLine(S, n) || (n.kids ? `, and has ${n.kids}` : '')}.`.replace('works as a university student', 'is a university student')); }
    else if (q && !n.knowRel) { n.knowRel = true; say(`${cap(they(n))} tells you about ${nm(q)}, ${n.rel.kind === 'married' ? `${hers(n)} ${q.g === 'm' ? 'husband' : 'wife'}` : `who ${they(n)}’s seeing`}. ${isOpen(n) ? 'They keep things open, and are happy to say so.' : hint(n, 'loy')}`); }
    else if (!n.knowRoutine && n.tr >= 12) { n.knowRoutine = true; say(`You ask about ${hers(n)} week. ${routineText(n)}`); }
    else { const k = n.tr >= 20 && learnPref(n); if (k) say(k.like ? `The talk turns to types. ${cap(they(n))} admits a weakness for ${PREFS[k.k].label}.` : `The talk turns to types. ${cap(PREFS[k.k].label)} does nothing for ${them(n)}, ${they(n)} says.`); else if (n.tr >= 50 && n.exhib >= KINKY && !n.knowExhib) { n.knowExhib = true; say(`${cap(they(n))} hesitates, then admits ${they(n)} likes being looked at. Really looked at.`); } else if (n.tr >= 50 && n.voy >= KINKY && !n.knowVoy) { n.knowVoy = true; say(`${cap(they(n))} hesitates, then admits ${they(n)} likes to watch.`); } else if (n.tr >= 40 && !n.knowPast) { n.knowPast = true; say(`The talk gets round to old flames, and you ask how many. ${confess(n)}`); } else if (n.tr >= 50 && masochist(n) && !n.knowMaso) { n.knowMaso = true; say(repressed(n) ? 'She starts to tell you something, stops, and tugs her sleeve down over her wrist. It comes out in pieces: she’d like somebody to take her in hand. She’s never told a soul.' : 'She tells you, quite cheerfully, that she likes it to hurt a little.'); } else if (!n.knowSecret && n.tr >= 65) { n.knowSecret = true; say(`${cap(they(n))} goes quiet, then tells you something ${they(n)} doesn’t tell people.`, p.secret); } else say(n.tr < 65 ? `${cap(they(n))} smiles and changes the subject. ${cap(they(n))} doesn’t know you well enough yet.` : `There isn’t much left about ${them(n)} you don’t know.`); }
  }
  if (a === 'gossip') { used(); up(n, 'tr', 1); say(n.tr < 10 && n.per !== 'gossip' ? `“I don’t really know you well enough for that,” says ${nm(n)}.` : gossip(S, n.id)); if (n.per === 'gossip') say(gossip(S, n.id)); }
  if (a === 'ogle' && f) { doOgle(S, n, arg || 'chest'); if (c.beats <= 0) c.lines.push(`${nm(n)} looks at the time. “I should get on.”`); return; }
  if (a === 'compliment' && f) { used(); say(pick(['You tell her she looks wonderful, and mean it.', 'You tell her the room got better when she walked in.', 'You notice the small thing she changed, and say so.'])); charm(S, n, 3.5); up(n, 'tr', 1); say(n.att > 25 ? react(n, 'flirt', p.yes) : speaks(n) ? '“That’s kind of you,” she says.' : 'She dips her head, pleased, and doesn’t quite know where to look.'); risk(S, n, 0.5); }
  if (a === 'flirt' && f) {
    used(); const ok = n.noDay < S.day && (anytime(n) || Math.random() < openness(n) / 200 + 0.3 + n.att / 80 + n.tr / 160 + (isOpen(n) ? 0.2 : 0) - barrier(n) / 130);
    if (ok) { say(pick(['You hold her eye a second longer than you need to.', 'You lower your voice, so she has to lean in to hear.', 'You say something that could be taken two ways.']), react(n, 'flirt', p.yes)); charm(S, n, 6); heat(S, n, 9); if (n.rel && !isOpen(n)) up(n, 'loy', -1.5); risk(S, n, priv ? 0.5 : 2); mayShow(S, n, 0.35); }
    else { say(said(p.no)); up(n, 'tr', -1); }
  }
  if (a === 'close' && f && !S.did['c' + n.id] && !halted(S) && (priv || quiet)) {   // stepping closer comes first; hands only follow if she welcomes it
    used(); if (wants(S, n, 'touch')) { c.near = true; charm(S, n, 2); say('You step in close, and leave her room to step away.', react(n, 'yes', [], odd(S, n))); }
    else { S.did['c' + n.id] = 1; if (n.att >= 25 && n.noDay < S.day) say('You step in close, and leave her room to step away.', react(n, 'later')); else { turnedDown(S, n); up(n, 'tr', -3); say('You step in close. She steps back.', said(p.no)); } }
  }
  if (a === 'light' && f && n.noDay < S.day) { touching(); say(...lightly(S, n).filter(Boolean)); }
  if (a === 'press' && f && n.noDay < S.day && tightSpot(S) && !halted(S)) { touching(); say(...pressOn(S, n, arg === 'front' ? 'front' : 'back')); }
  if (a === 'grope' && f && GROPES[arg] && !(arg === 'spank' && noSmack(n)) && !S.did['r' + n.id] && !halted(S)) { touching(); say(...grope(S, n, arg)); }
  if (a === 'under' && eager(S, n) && c.near && welcomes(S, n) && !halted(S)) {
    const ways = underWays(S, n), way = ways.find(o => o.k === arg) || ways[0]; if (!way) { say('There’s nothing left for your hand to slip under.'); c.lines = L; return; }
    touching(); say(underText(S, n, way), touched(n, way.part) || react(n, 'touch', [], odd(S, n)));
    const bold = !priv && spot && n.exhib >= KINKY; if (bold && !n.knowExhib) { n.knowExhib = true; say('She keeps glancing at the door. It takes you a moment to see that she’s hoping.'); }
    heat(S, n, 12 * (bold ? 1.3 : 1) * flow(S, n, 'under')); charm(S, n, 4); if (n.rel && !isOpen(n)) up(n, 'loy', -2); risk(S, n, 1);
    say(...landed(S, n, 'under'));
  }
  if (a === 'neck' && f && c.near && welcomes(S, n) && !halted(S)) {
    touching(); say(fresh(c, THROAT[stageNow(S, n)]), answer(S, n, () => react(n, 'touch', [], odd(S, n)))); heat(S, n, 8 * flow(S, n, 'neck')); charm(S, n, 3); if (n.rel && !isOpen(n)) up(n, 'loy', -1); risk(S, n, priv ? 1 : 3); say(...landed(S, n, 'neck'));
  }
  if (a === 'yield' && f && c.near && c.play && !halted(S)) say(...letHer(S, n));
  if (a === 'be' && f && canAsk(n).includes(arg) && !S.did['q' + n.id] && n.noDay < S.day) { used(); say(...youAsk(S, n, arg)); }
  if (a === 'endit' && n.us) { c.beats = 0; c.caught = true; say(...endThings(S, n)); }
  if (a === 'dear' && f && dearOnes(S, n).some(o => o.k === arg && !o.lock) && n.noDay < S.day) { if (arg === 'date') { const home = c.where === 'home'; pass(S, dearTurn(S, n, arg)[0]); if (home) S.loc = 'home'; return; } used(); say(...dearTurn(S, n, arg)); }
  if (a === 'steady' && f && c.near && steadies(S, n).includes(arg)) say(...steady(S, n, arg));
  if (a === 'back' && c.near) { c.you = Math.max(0, (c.you || 0) - 20); c.near = false; c.play = 0; c.shy = Math.max(0, (c.shy || 0) - 20); say('You ease back. She fixes her hair, still watching you.'); }
  if (a === 'three' && f) { used(); say(...askThree(S, n)); if (S.sex) return; }
  if (a === 'threeinvite' && f) { used(); say(...inviteOther(S, n)); }
  if (a === 'here' && f && n.kissed && spot) {   // anywhere at all, if she's bold enough for it; otherwise she says where she would
    used(); if (!wants(S, n, 'sex')) { turnedDown(S, n); say(said(p.no)); }
    else if (startSex(S, n, { fromKiss: true })) return; else { const k = elsewhere(S, n); c.ask = k; c.lines = [placeLine(S, n, ['home', 'hers'].includes(k) ? 'home' : 'alt'), askLine(n, k)]; return; }
  }
  if (a === 'gift' && !S.did['g' + n.id]) { const cost = giftCost(S); if (S.money < cost) say('You check your wallet and think better of it.'); else { used(); S.money -= cost; S.did['g' + n.id] = 1; up(n, 'tr', 4); if (f) { charm(S, n, 5); risk(S, n, 1); } say(f ? pick(['You’ve brought her the small thing she mentioned once, in passing.', 'You hand her flowers, badly wrapped.', 'You’ve brought the good chocolate.']) : 'You’ve brought a couple of good beers.', `“You didn’t have to,” says ${nm(n)}, already unwrapping.`.replace('unwrapping', f ? 'smiling' : 'opening one')); } }
  if (a === 'number') { used(); if (n.tr >= 12) { n.phone = true; say(`${nm(n)} types ${hers(n)} number into your phone, and adds a duck emoji for reasons of ${hers(n)} own.`); } else say(`“Let’s bump into each other a few more times first,” says ${nm(n)}.`); }
  if (a === 'favour' && !S.did['f' + n.id]) {
    S.did['f' + n.id] = 1; const b = baseRent(S.setup), pay = roundMoney(b * 0.15, b); S.money += pay; up(n, 'tr', 9); if (f) charm(S, n, 3);
    pass(S, pick(['You carry a wardrobe up one floor and a mattress down two.', 'You fix a shelf that was never level to begin with.', 'You wait in for a parcel, sign for it, and are thanked like a hero.']) + ` ${nm(n)} presses ${cash(S.setup, pay)} into your hand and won’t hear a word about it.`); return;
  }
  if (a === 'hang') {
    if (n.tr < 10) { used(); say(`“Maybe another time,” says ${nm(n)}. ${cap(they(n))} hardly knows you.`); }
    else { up(n, 'tr', 9); if (f) { charm(S, n, 6); if (n.att > 35) heat(S, n, 8); risk(S, n, 2); } const where = c.where; pass(S, pick([`You and ${nm(n)} lose track of time. Neither of you minds.`, `You spend the hours with ${nm(n)}, talking about everything except the time.`, `${nm(n)} laughs until ${they(n)} has to sit down.`]) + (f && n.att > 45 ? ' When you get up to go, she doesn’t let go of your sleeve straight away.' : '')); if (where === 'home') S.loc = 'home'; return; }
  }
  if (a === 'kiss' && f) {
    touching(); if (!wants(S, n, 'kiss')) { turnedDown(S, n); say(said(p.no), 'You step back and leave it there.'); if (n.att < 20) up(n, 'tr', -3); }
    else { const going = c.near && c.play; heat(S, n, 10 * (going ? flow(S, n, 'kiss') : 1)); charm(S, n, 5); if (n.rel && !isOpen(n)) up(n, 'loy', -3); risk(S, n, priv ? 1 : 5); c.more = !c.play && (priv || !!quiet); if (!n.kissed) { n.kissed = true; c.lines = [speaks(n) ? (CLOSE[n.per] && CLOSE[n.per].kiss ? pick(CLOSE[n.per].kiss) : `“Well,” says ${nm(n)}, a little out of breath.`) : react(n, 'kiss')]; S.scene = { id: n.id, pages: [...(turned ? [turned] : []), ...fillScene(chooseScene(LIB, S, n, 'kiss'), S, n)], i: 0, then: 'kiss' }; return; } say(turned || (going ? fresh(c, ['You kiss her, with your hands still on her.', 'You find her mouth again.', 'You kiss her hard, and swallow the sound she makes.']) : ''), react(n, 'kiss')); if (going) say(...landed(S, n, 'kiss')); }
  }
  if (a === 'lead' && f && invites(S, n).some(o => o.k === arg && !o.lock)) {
    used(); if (!joins(S, n, arg)) say(withPartner(S, n) ? `She glances at ${nm(partnerOf(S, n))}. “Not a good moment,” she murmurs.` : arg === 'toilet' ? 'She looks at the door, then at you. “In there? Not today,” she says.' : '“Not today,” she says, and it sounds like it might be true another day.');
    else { const keen = moveTo(S, n, arg), o = PLACES[arg] ? whoAt(S, arg).filter(x => x.id !== n.id).length : 0; say(goingLine(n, arg), PLACES[arg] ? o ? `${o === 1 ? 'Somebody else is' : `${o} other people are`} here.` : 'There’s nobody else about.' : '', keen ? 'She hasn’t let go of you the whole way.' : ''); }
  }
  if (a === 'bed' && f && priv && n.kissed) {
    if (wants(S, n, 'sex')) return together(S, n);
    used(); turnedDown(S, n); say(n.att >= 45 ? '“I like this,” she says. “But not that. Not tonight.” You tell her that’s fine, and it is.' : said(p.no));
  }
  if (n.noDay >= S.day || c.beats <= 0) c.near = false; if (!c.near) { c.play = 0; c.pinned = ''; }
  if (L.length) c.lines = L; if (['topic', 'ask', 'gossip', 'compliment', 'flirt', 'gift'].includes(a)) herAsk(S, n);
  if (L.length) c.lines = L; if (c.beats <= 0 && !c.more && !c.caught) c.lines.push(`${nm(n)} looks at the time. “I should get on.”`);
}
function together(S, n, slot) {
  if (!wants(S, n, 'sex') || !isPrivate(S, n)) { S.convo.offer = false; S.convo.lines = ['The moment passes, and neither of you chases it.']; return; }
  const secret = n.rel && !isOpen(n), key = slot || (secret ? 'affair' : n.times ? 'again' : 'first'); n.kissed = true;
  S.scene = { id: n.id, pages: fillScene(chooseScene(LIB, S, n, key), S, n), i: 0, then: 'start' };
}
const STAYING = {
  minah: ['She doesn’t reach for her shoes. “Stay a bit. I’m not done being here.”', 'She flops back on the bed, laughing. “Five more minutes. Or more.”', 'She stays, still flushed. “You going somewhere? I’m not.”'],
  abg: ['She doesn’t get up. “Stay. I don’t want to go yet.”', 'She pulls the sheet up and stays. “Later can.”', 'She’s still here. “Don’t chase me out.”'],
  tai: ['She stays where she is. “I’m not leaving yet.”', 'She doesn’t reach for her clothes straight away. “A little longer.”', 'She remains, unhurried. “Not yet.”'],
  church: ['She stays, quiet, and doesn’t reach for the door. “A little longer?”', 'She sits back down, still flushed. “I don’t want to go yet.”', 'She lingers, hands folded. “Not yet.”'],
  indo: ['She stays, and doesn’t reach for the door. “Sebentar lagi.”', 'She sits back down, still flushed. “Jangan pergi dulu.”', 'She lingers. “Aku mau di sini.”'],
  polite: ['She stays, and smiles. “I don’t have to rush off.”', 'She doesn’t reach for her bag yet. “A little longer.”', 'She lingers. “Not just yet.”'],
  homely: ['She stays, and pats the bed. “I’m not ready to go, dear.”', 'She doesn’t reach for her shoes. “Stay a bit.”', 'She lingers, flushed and smiling. “Later.”'],
  cool: ['She stays. She doesn’t reach for the door.', 'She remains where she is, in no hurry.', 'She lingers, and doesn’t explain.'],
};
function lingerAfter(S, n, s, learned) {
  const home = s.where === 'home'; S.convo = null; S.loc = home ? 'home' : s.where;
  if (home && n.apt !== S.home) S.guest = n.id; else if (!home) S.out = { id: n.id, to: 'hers' };
  if (s.came) n.aro = Math.max(n.aro, 74); dirty();
  meet(S, n, home ? 'home' : 'apt');
  const line = said(STAYING[n.per] || STAYING.cool), wear = S.convo.lines.find(t => /^She’s wearing/.test(t));
  S.convo.beats = 6; S.convo.lines = [wear, line, learned && `You learned something: ${learned.like ? 'she likes' : 'she’s not keen on'} ${PREFS[learned.k].label}.`, s.note].filter(Boolean);
  if (wants(S, n, 'sex', true) && (n.us || n.aro >= 72) && Math.random() < 0.45) startsIt(S, n, S.convo.lines, `She’s still here, and she wants you again.`);
}
function nextPage(S) {
  const s = S.scene; if (++s.i < s.pages.length) return; S.scene = null; const n = S.npcs[s.id];
  if (s.then === 'start') { startSex(S, n, { fromKiss: true }); return; }
  if (s.then === 'sex') {
    afterSex(S, n); const k = learnPref(n);
    const alone = s.where === 'home' ? !livesHere(S, n).length : s.where && String(s.where).startsWith('apt:') && !familyIn(S, n) && !withPartner(S, n);
    if (s.stay && s.came && alone && Math.random() < 0.62) return lingerAfter(S, n, s, k);
    S.convo = null; S.loc = 'home'; const o = advance(S); tell(S, `Time has gone somewhere. ${nm(n)} is on your mind.`, k && `You learned something: ${k.like ? 'she likes' : 'she’s not keen on'} ${PREFS[k.k].label}.`, s.note, ...o);
  }
}

// ---------- phone ----------
function knock(S, apt) { go(S, 'apt:' + apt); }
function answerDoor(S, apt) { return whoHome(S, apt).filter(n => !positions(S)[n.id].asleep && (S.block < 5 || n.tr >= 30)); }
function invite(S, n) {
  const p = positions(S)[n.id]; S.convo = null; S.loc = 'home';
  if (S.did['i' + n.id] === tick(S)) return tell(S, `You’ve already asked ${nm(n)}. Give it a while.`); S.did['i' + n.id] = tick(S);
  if (p.asleep) return tell(S, `No answer from ${nm(n)}. ${cap(they(n))}’s probably asleep.`);
  if (p.k === 'away' && Math.random() < (n.apt ? 1 : 0.4)) return tell(S, `“Can’t, I’m out,” writes ${nm(n)}. “Another time?”`);
  if (withPartner(S, n) && !isOpen(n)) return tell(S, `“Not now, we’re both in,” writes ${nm(n)}.`);
  if (n.noDay >= S.day || Math.random() > 0.25 + n.tr / 100 + (n.g === 'f' ? n.att / 150 : 0)) return tell(S, `“Not today,” writes ${nm(n)}. “Ask me again, though.”`);
  S.guest = n.id; S.guest2 = null; dirty(); meet(S, n, 'home'); S.convo.lines.unshift(`A knock. ${nm(n)} is at your door.`);
}
function accept(S, i) {
  const m = S.msgs[i], n = S.npcs[m.from], p = positions(S)[n.id]; const kind = m.invite; m.invite = null;
  if (m.t !== tick(S) || p.k !== 'home' || p.asleep || p.apt !== n.apt || !n.apt) { S.loc = 'home'; S.convo = null; return tell(S, `You’re too late. ${nm(n)} isn’t free any more, but ${they(n)}’ll have liked that you tried.`); }
  S.guest = S.guest2 = null; S.loc = 'apt:' + n.apt; dirty(); meet(S, n, 'apt', kind === 'sex');
}
let LIB = [];
