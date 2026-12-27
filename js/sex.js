// Sex combat system. Arousal fills like a health bar; reaching 100 = orgasm.
// Inspired by Course of Temptation / Degrees of Lewdity style turn-based sex.
// Hands, mouth, vaginal, anal. Player can hold or cum and choose where.
// Condom negotiation. Stealth removal is still in sexAction but isn't in sexOptions, so the game never reaches it.

const SEX_SKILLS = ['oral', 'hands', 'vaginal', 'anal', 'control']; // 0-100

// Default skills when generating a character
function rollSexSkills(lib) {
  const base = 35 + lib * 0.25 + bell() * 20;
  return {
    oral: clamp(Math.round(base + bell() * 18), 10, 95),
    hands: clamp(Math.round(base + bell() * 15), 10, 95),
    vaginal: clamp(Math.round(base + bell() * 20), 15, 98),
    anal: clamp(Math.round(base * 0.7 + bell() * 22), 5, 90),
    control: clamp(Math.round(40 + lib * 0.15 + bell() * 25), 15, 95), // ability to hold orgasm
  };
}

// Start a sex session. wants() in sim.js is the consent check, and nothing here skips it.
function startSex(S, n, opts = {}) {
  if (!n || !wants(S, n, 'sex') || !isPrivate(S, n)) return false;
  const condom = opts.condom ?? null; // null = not decided, true/false
  S.sex = {
    id: n.id,
    turn: 0,
    playerAro: opts.fromKiss ? 25 : 10,
    partnerAro: opts.fromKiss ? 20 + n.aro * 0.3 : 15,
    position: opts.position || 'standing',
    condom: condom,
    condomAsked: false,
    stealthRemoved: false,
    discovered: false,
    lastAction: null,
    deep: false,      // the last contact was penetration, which decides how a finish reads
    touched: false,   // anything beyond kissing and talking has happened
    history: [],
    done: false,
    orgasms: { player: 0, partner: 0 },
  };
  // saves from before skills were generated with the character
  if (!n.skills) n.skills = rollSexSkills(n.lib);
  if (!S.player.skills) S.player.skills = rollSexSkills(55);
  return true;
}

const SEX_TOUCH = ['hands', 'mouth', 'vaginal', 'anal'], SEX_DEEP = ['vaginal', 'anal'], SEX_SOLO = ['watch', 'show'], SEX_CLOSE = 60;

// Everything the player can choose this turn. sexAction refuses anything that isn't here or is locked.
function sexOptions(S) {
  const sex = S.sex; if (!sex || sex.done) return [];
  const undecided = sex.condom === null && 'Talk about a condom first', early = sex.playerAro < SEX_CLOSE && 'You’re not close yet', n = S.npcs[sex.id], o = [];
  const add = (group, action, label, hint, lock, detail) => o.push({ group, action, label, hint, lock: lock || '', detail });
  add('touch', 'kiss', 'Kiss her', 'Slow, for both of you');
  add('touch', 'hands', 'Use your hands', 'More for her than for you');
  add('touch', 'mouth', 'Go down on her', 'Mostly for her');
  add('touch', 'vaginal', 'Vaginal sex', 'Builds quickly for both of you', undecided || (sex.blockVaginal && 'She’s said no to this'));
  add('touch', 'anal', 'Anal sex', 'Builds faster for you', undecided);
  add('touch', 'watch', 'Watch her touch herself', n.knowExhib ? 'She loves being watched' : 'Some like an audience more than others');
  add('touch', 'show', 'Let her watch you', n.knowVoy ? 'She loves to watch' : 'Some like watching more than others');
  if (sex.condom === null) {
    add('condom', 'ask_condom', 'Ask about a condom', 'She decides');
    add('condom', 'refuse_condom', 'Say you’d rather not use one', 'She may rule some things out');
  }
  add('finish', 'hold', 'Hold back', 'Lasts longer, if your control is good enough', early);
  if (sex.deep) add('finish', 'cum', 'Finish inside', sex.condom ? 'With the condom on' : 'Without a condom', early, 'inside');
  add('finish', 'cum', sex.deep ? 'Pull out and finish' : 'Finish on her', 'Ends the session', early, 'outside');
  add('finish', 'cum', 'Finish in her mouth', 'Ends the session', early, 'mouth');
  return o;
}

// Resolve one action
function sexAction(S, action, detail) {
  const sex = S.sex;
  if (!sexOptions(S).some(o => o.action === action && o.detail === detail && !o.lock)) return;
  const n = S.npcs[sex.id];
  const pSkill = S.player.skills;
  const nSkill = n.skills;
  let pGain = 0, nGain = 0;
  let line = '';

  sex.turn++;
  sex.lastAction = action;
  if (SEX_TOUCH.includes(action) || SEX_SOLO.includes(action)) sex.touched = true;
  if (SEX_SOLO.includes(action)) sex.deep = false;
  if (action === 'kiss' || SEX_TOUCH.includes(action)) sex.deep = SEX_DEEP.includes(action);

  if (action === 'kiss') {
    pGain = 4 + Math.random() * 4;
    nGain = 5 + nSkill.oral * 0.06 + Math.random() * 5;
    line = pick([
      `${n.first} kisses you back hungrily, tongue sliding against yours.`,
      `She pulls you in by the collar and kisses you deeper.`,
      `The kiss turns messy. Her breath is hot against your mouth.`,
    ]);
  } else if (action === 'hands') {
    pGain = 6 + pSkill.hands * 0.08;
    nGain = 8 + nSkill.hands * 0.1 + Math.random() * 6;
    line = pick([
      `Your hand slides under her clothes. She gasps and presses into your fingers.`,
      `You rub her through the fabric first, then slip inside. She's already wet.`,
      `She grips your wrist but doesn't stop you as your fingers work her.`,
    ]);
  } else if (action === 'mouth') {
    pGain = 5 + pSkill.oral * 0.07;
    nGain = 10 + nSkill.oral * 0.12 + Math.random() * 7;
    line = pick([
      `You go down on her. She threads her fingers through your hair and moans.`,
      `Her thighs tremble as your tongue finds the right spot.`,
      `She tastes clean and wet. You take your time.`,
    ]);
  } else if (action === 'vaginal') {
    if (sex.condom === false && !sex.stealthRemoved) {
      // bare
      pGain = 12 + pSkill.vaginal * 0.1;
      nGain = 11 + nSkill.vaginal * 0.12;
      line = pick([
        `You push into her bare. The heat and wetness are immediate.`,
        `She takes you without a condom. Her eyes flutter as you fill her.`,
      ]);
    } else {
      pGain = 9 + pSkill.vaginal * 0.09;
      nGain = 9 + nSkill.vaginal * 0.1;
      line = pick([
        `You sink into her. Even with the condom the friction is good.`,
        `She wraps her legs around you as you thrust.`,
      ]);
    }
  } else if (action === 'anal') {
    pGain = 10 + pSkill.anal * 0.1;
    nGain = 7 + nSkill.anal * 0.11 + Math.random() * 5;
    line = pick([
      `You press into her ass. She tenses, then slowly relaxes around you.`,
      `It's tighter. She bites her lip and pushes back against you.`,
    ]);
  } else if (action === 'watch') {
    const keen = n.exhib >= KINKY; pGain = 6 + Math.random() * 4; nGain = 4 + n.exhib * 0.14; if (keen) n.knowExhib = true;
    line = pick(keen ? [
      `She lies back where the light falls on her, opens her knees, and makes sure you can see everything her fingers do.`,
      `She watches you watching. Each time your eyes drop, her hand moves faster.`,
    ] : [
      `She covers her eyes with one arm and lets the other hand slide down. After a while the arm comes away.`,
      `She’s shy about it at first, half turned from you, and then less so.`,
    ]);
  } else if (action === 'show') {
    const keen = n.voy >= KINKY; pGain = 9 + Math.random() * 3; nGain = 3 + n.voy * 0.14; if (keen) n.knowVoy = true;
    line = pick(keen ? [
      `She sits back on her heels to watch your hand move, lips parted, not blinking.`,
      `She props herself up on her elbows. Her eyes follow every stroke, and her thighs press together.`,
    ] : [
      `She watches for a bit, smiling, then runs her palm up your thigh to join in.`,
      `She looks, looks at your face, and looks again, curious.`,
    ]);
  } else if (action === 'hold') {
    // player tries to hold orgasm
    const control = pSkill.control;
    if (sex.playerAro > 85 && Math.random() * 100 > control) {
      // fails to hold
      sex.playerAro = 100;
      line = `You try to hold back but it's too much. You start to cum.`;
    } else {
      sex.playerAro = Math.max(60, sex.playerAro - 8 - control * 0.1);
      line = `You grit your teeth and hold back, breathing hard.`;
    }
  } else if (action === 'cum') {
    sex.playerAro = 100;
    line = `You stop holding back.`;
  } else if (action === 'ask_condom') {
    sex.condomAsked = true;
    // personality decides reaction
    const wantsCondom = n.lib < 70 && n.per !== 'freespirit' && n.per !== 'party' && Math.random() > 0.35;
    if (wantsCondom) {
      sex.condom = true;
      line = pick([
        `“Put one on,” she says. “I’m not risking it.”`,
        `She looks at you. “Condom. Non-negotiable.”`,
      ]);
    } else {
      sex.condom = false;
      line = pick([
        `“Just put it in,” she mutters. “I don’t care right now.”`,
        `She shakes her head. “No need. Just fuck me.”`,
      ]);
    }
  } else if (action === 'refuse_condom') {
    sex.condom = false;
    line = `You tell her you’re not using one. She hesitates.`;
    // some will refuse vaginal after this
    if (n.per === 'devout' || n.per === 'overachiever' || (n.lib < 50 && Math.random() > 0.4)) {
      sex.blockVaginal = true;
      line += ` “Fine. But not in my pussy. Ass only, or nothing.”`;
    } else {
      line += ` She bites her lip, then nods. “Okay… just this once.”`;
    }
  } else if (action === 'stealth_remove') {
    if (sex.condom === true && !sex.stealthRemoved) {
      sex.stealthRemoved = true;
      sex.condom = false;
      line = `While she’s distracted you carefully roll the condom off and keep going bare.`;
      // chance she notices later when she cums or you cum inside
    }
  }

  if ((action === 'kiss' || SEX_TOUCH.includes(action)) && Math.random() < 0.5) line += ` ${sexReact(n)}`;

  // apply gains
  sex.playerAro = clamp(sex.playerAro + pGain, 0, 100);
  sex.partnerAro = clamp(sex.partnerAro + nGain, 0, 100);

  // check orgasms
  if (sex.partnerAro >= 100) {
    sex.orgasms.partner++;
    sex.partnerAro = 70; // can go again, lower
    line += `\n\n${n.first} cums hard, thighs shaking, a broken moan escaping her.`;
    // stealth discovery chance
    if (sex.stealthRemoved && !sex.discovered && Math.random() < 0.55) {
      sex.discovered = true;
      line += `\n\nHer eyes widen. “Wait… did you take the condom off?”`;
      // personality reaction
      if (['party', 'freespirit', 'divorcee', 'neglected', 'latebloomer'].includes(n.per)) {
        line += ` She doesn’t sound angry. There’s a flush of something darker in her voice. “You fucking bastard… keep going.”`;
        sex.partnerAro = Math.min(95, sex.partnerAro + 15);
      } else if (['devout', 'overachiever', 'queenbee'].includes(n.per)) {
        line += ` She looks genuinely upset. “You should have asked.”`;
        up(n, 'tr', -8);
      } else {
        line += ` She’s shocked, but her body is still trembling from the orgasm.`;
      }
    }
  }

  if (sex.playerAro >= 100) {
    sex.orgasms.player = 1;
    sex.done = true;
    // where did you cum?
    const where = detail || (sex.deep ? 'inside' : 'outside');
    if (where === 'inside' && !sex.condom) {
      line += `\n\nYou bury yourself deep and cum inside her.`;
      if (sex.stealthRemoved && !sex.discovered) {
        sex.discovered = true;
        line += ` She feels the heat and realises a second later.`;
      }
    } else if (where === 'inside') {
      line += `\n\nYou bury yourself deep and finish, the condom still on.`;
    } else if (where === 'outside') {
      line += `\n\nYou ${sex.deep ? 'pull out and ' : ''}cum across her stomach and tits.`;
    } else if (where === 'mouth') {
      line += `\n\nYou finish in her mouth. She swallows most of it.`;
    }
  }

  sex.history.push({ action, line });
  return line;
}

// Personality-flavoured short reactions during sex
function sexReact(n) {
  const p = n.per;
  // a few spoken lines; the wordless ones are in CLOSE in people.js
  const map = {
    party: ['“Fuck, yes—”', '“Don’t you dare stop.”', 'She laughs breathlessly.'],
    freespirit: ['“Mmm, like that.”', '“Harder is fine.”', 'She guides your hand.'],
    neglected: ['“Please…”', 'She looks at you like she’s starving.', 'A quiet, desperate sound.'],
    devout: ['She bites her own lip hard.', 'A conflicted little moan.', '“We shouldn’t—” even as she moves with you.'],
    shark: ['“Good.”', 'She sets the pace herself.', '“More.”'],
    artist: ['She goes quiet except for her breathing.', 'Her fingers dig into your shoulder.', 'A soft, surprised sound.'],
  };
  return react(n, 'sex', map[p] || ['Her breath hitches.', 'She pulls you closer.']);
}

// Leave the session: on to the "after" scene, or back to the conversation if it never got past kissing.
function endSex(S) {
  const sex = S.sex, n = S.npcs[sex.id]; S.sex = null;
  if (!sex.touched && !sex.done) { S.convo.offer = false; S.convo.lines = [`You slow down, and stop there. ${nm(n)} rests her head on your shoulder for a while.`]; return; }
  for (const k of new Set(sex.history.map(h => ({ mouth: 'oral', hold: 'control' })[h.action] || h.action))) if (SEX_SKILLS.includes(k)) S.player.skills[k] = Math.min(95, S.player.skills[k] + 1);
  if (sex.orgasms.partner) charm(S, n, 3);
  S.scene = { id: n.id, pages: fillScene(chooseScene(LIB, S, n, 'after'), S, n), i: 0, then: 'sex' };
}
