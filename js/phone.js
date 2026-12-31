// Texts you can send, and the replies. Friendly, flirty, and sexual. A nude only comes if she wants to send one.
const TEXT_MINE = {
  friendly: ['How’s your day going?', 'You around later?', 'Just checking in. You eaten?'],
  flirty: ['I’ve been thinking about you.', 'You looked good today.', 'Tell me you’re free tonight.'],
  sexual: ['I want you. Are you alone?', 'I keep thinking about your mouth.', 'Tell me what you’d let me do.'],
  nude: ['Send me a photo. I want to see you.', 'Show me what you’re wearing. Or what you’re not.', 'I want a picture. Only if you want to send one.'],
};
const TEXT_REPLY = {
  minah: {
    friendly: ['“Eh, I’m downstairs later. You makan already or not?”', '“Can lah. I’m free after this. Don’t disappear.”', '“Aiyo, you text also. Okay, talk. I’m listening.”'],
    flirty: ['“Eh, you ah. Don’t make me smile at my phone like an idiot.”', '“Gila. Say it again. I like when you talk like that.”', '“Careful. I flirt back, and I don’t play.”'],
    sexual: ['“Wah. Okay. I’m wet already, and I’m not even ashamed to type it.”', '“You want me? I’m alone. Tell me what you’d do first.”', '“Fuck. Don’t stop. I’m touching myself reading this.”'],
    no: ['“Tak nak. Not like that. Keep it friendly.”', '“Eh, I said no. Don’t make me shout over text.”', '“No. I’m not in the mood, and I mean it.”'],
    nude: ['“Okay. Don’t show anyone. I mean it.”', '“Fine. Just you. Don’t make me regret this.”', '“Aiyah. Here. Happy now?”'],
    refusePic: ['“No photo. Not today.”', '“Eh, no. I’m not sending that.”', '“Ask me in person if you want to see.”'],
    late: ['“I was asleep. What?”', '“Just woke up. Text properly.”'],
    flirtIn: ['“Eh. I keep thinking about your face. Annoying.”', '“You free? I want to see you. Don’t make it weird.”'],
    sexIn: ['“I’m home, and I’m wet. Come over, or at least text me back dirty.”', '“Can’t sleep. Keep thinking about your hands. You up?”'],
  },
  abg: {
    friendly: ['“Haha okay. I’m outside, but I can text.”', '“What’s the plan? I’m bored already.”', '“Can. Talk. Don’t leave me on read.”'],
    flirty: ['“Wah, you say it like that, I get shy.” She isn’t shy.', '“Okay, I give you a chance. Don’t waste it.”', '“You always like this? Damn naughty.”'],
    sexual: ['“Oh my god. Okay. I’m alone, and I’m thinking about you.”', '“Text me that again. I’m already touching.”', '“Fuck. Okay. I want that too. Don’t stop.”'],
    no: ['“Aiyah, no. You think I’m easy?”', '“Cannot. I’m not in the mood. Bye.”', '“No. I mean it. Don’t follow up with that.”'],
    nude: ['“Okay okay. Don’t screenshot for anyone.”', '“Fine. Only you. I’m serious.”', '“Here. Don’t make it weird.”'],
    refusePic: ['“No. I’m not sending a nude.”', '“Not today.”', '“No photo. Ask me properly another time.”'],
    late: ['“I sleep already. What you want?”', '“Just wake up. Later, okay?”'],
    flirtIn: ['“Hi. I saw you today and now I cannot stop thinking.”', '“You busy? I want you to text me something nice.”'],
    sexIn: ['“I’m alone and damn horny. Text me back.”', '“Cannot sleep. I want your hands. You up?”'],
  },
  tai: {
    friendly: ['“I’m between things. Go on.”', '“Received. What do you need?”', '“I can talk for a minute. Make it worth the minute.”'],
    flirty: ['“That’s forward. I don’t mind.”', '“Mm. I’ll allow that.”', '“Careful. I might answer in kind.”'],
    sexual: ['“Say that when you’re here. For now, yes. I want you.”', '“I’m alone. Keep going. Don’t be coy.”', '“Yes. Tell me exactly what you want, and I’ll tell you what I’ll do.”'],
    no: ['“No. Not over text.”', '“That’s enough.”', '“I’m not doing that.”'],
    nude: ['“This stays between us.”', '“Once. Don’t pass it on.”', '“Here. Be discreet.”'],
    refusePic: ['“No. I don’t send those.”', '“Not today. Not a photo.”', '“Ask me when you’re here.”'],
    late: ['“I was asleep. This can wait until morning.”', '“Later. I’m not awake enough for this.”'],
    flirtIn: ['“I thought of you just now. Don’t let it go to your head.”', '“Are you free this evening? I’d like to see you.”'],
    sexIn: ['“I’m alone, and I’d like you here. If you can’t come, at least tell me what you’d do.”', '“I can’t concentrate. It’s your fault.”'],
  },
  church: {
    friendly: ['“Hello. I’m glad you wrote.”', '“I’m home. How are you?”', '“Thank you for the message. I was hoping you’d write.”'],
    flirty: ['“You shouldn’t say that.” She still replies. “Say it again.”', '“You’re making me blush. I’m alone, thank goodness.”', '“I’ll pretend I didn’t smile.”'],
    sexual: ['“I shouldn’t. I want to. Tell me.”', '“I’m alone, and I’m thinking about you. God help me.”', '“Please. Keep talking to me like that. I’m already wet.”'],
    no: ['“Please don’t. Not like that.”', '“No. I’d rather we didn’t.”', '“I’m not ready for that.”'],
    nude: ['“Please don’t show anyone. I’m trusting you.”', '“Only because it’s you. My hands are shaking.”', '“Here. I can’t believe I’m sending this.”'],
    refusePic: ['“Please don’t ask me for that.”', '“No. I can’t send that.”', '“Not a photo. I’m sorry.”'],
    late: ['“I was asleep. I’ll write properly in the morning.”', '“Sorry. I only just woke.”'],
    flirtIn: ['“I shouldn’t text you this late. I wanted to anyway.”', '“I keep thinking about the way you looked at me.”'],
    sexIn: ['“I can’t sleep. I keep thinking about your hands. Please write back.”', '“I’m alone, and I want you. I shouldn’t say that. I’m saying it.”'],
  },
  indo: {
    friendly: ['“Hai. Aku di rumah. Kamu sudah makan?”', '“Bisa chat. Ada apa?”', '“Oke. Aku baca. Slow, ya, if you write long.”'],
    flirty: ['“Aduh, kamu bisa saja.”', '“Jangan bikin aku senyum sendiri.”', '“Oke. Aku suka. You flirt me, ya?”'],
    sexual: ['“Aku juga mau. Jangan berhenti.”', '“Aku sendiri. Bilang lagi. I’m already wet.”', '“Iya. Aku mau kamu. Come, or keep talking.”'],
    no: ['“Maaf, jangan. Aku tidak mau.”', '“Tidak. Bukan begitu.”', '“Jangan. Not like that.”'],
    nude: ['“Hanya untuk kamu.”', '“Jangan kasih orang lain.”', '“Ini. Only you.”'],
    refusePic: ['“Tidak. Aku tidak kirim itu.”', '“Jangan minta foto itu.”', '“Tidak hari ini.”'],
    late: ['“Aku baru bangun. Nanti, ya.”', '“Maaf, aku tidur. What is it?”'],
    flirtIn: ['“Aku kangen. You free to chat?”', '“I think about you. Jangan ketawa.”'],
    sexIn: ['“Aku sendiri, dan aku mau kamu. Text me back.”', '“Tidak bisa tidur. Aku basah. Please reply.”'],
  },
  polite: {
    friendly: ['“Hello. Nice to hear from you.”', '“I’m free for a moment.”', '“Of course. What is it?”'],
    flirty: ['“Well. That’s charming.”', '“You’re quite forward. I’ll allow it.”', '“I smiled. Don’t let it go to your head.”'],
    sexual: ['“I’m alone. Yes. Tell me what you want.”', '“You’re going to make it hard to concentrate. I’m already warm.”', '“Yes. I want you too. Don’t be polite about it.”'],
    no: ['“I’d rather you didn’t.”', '“No. Not like that.”', '“Please don’t.”'],
    nude: ['“This is just for you.”', '“Please be careful with it.”', '“Here. I hope that’s what you wanted.”'],
    refusePic: ['“No. I won’t send that.”', '“I’d rather not.”', '“Not today, please.”'],
    late: ['“I was asleep. I’ll reply properly later.”', '“Sorry, I’ve only just woken up.”'],
    flirtIn: ['“I thought I’d write. I hope that’s all right.”', '“Are you free later? I’d like to see you.”'],
    sexIn: ['“I’m alone, and I can’t stop thinking about you. Tell me if that’s too much.”', '“I want you. There. I’ve said it.”'],
  },
  homely: {
    friendly: ['“Hello dear. Have you eaten?”', '“I’m home. Talk to me, the flat is quiet.”', '“Aiyah, nice of you to text. How was your day?”'],
    flirty: ['“Aiyah, you. Don’t make me blush at my age.”', '“Okay, sweet mouth. I like it.”', '“Text me like that again. I’m smiling like a fool.”'],
    sexual: ['“Aiyah. I’m alone, and I want you. There, I said it.”', '“Don’t tease. Tell me properly. I’m already wet.”', '“Yes. Come here, or keep talking like that.”'],
    no: ['“No, dear. Not like that.”', '“Aiyah, don’t. Let’s just talk.”', '“I’m not doing that over the phone.”'],
    nude: ['“Only you. Don’t show the neighbours.”', '“Aiyah. Here. Don’t laugh.”', '“Fine. Just you.”'],
    refusePic: ['“No. I’m not sending a photo like that.”', '“Not today, dear.”', '“Ask me face to face.”'],
    late: ['“I was sleeping, dear. What is it?”', '“Just woke up. Give me a minute.”'],
    flirtIn: ['“I cooked too much again. I thought of you.”', '“Are you home? I wouldn’t mind seeing you.”'],
    sexIn: ['“The flat is empty, and I want you. Come, or write back.”', '“I can’t settle. I keep thinking about your hands.”'],
  },
  cool: {
    friendly: ['“Hey.”', '“I’m here.”', '“Yeah. What’s going on?”'],
    flirty: ['“Hm. Okay.”', '“Say that again.”', '“You’re bold.”'],
    sexual: ['“Yes. I’m alone.”', '“Keep going. Stay.”', '“I want that. Don’t stop.”'],
    no: ['“No.”', '“Don’t.”', '“Not like that.”'],
    nude: ['“Here.”', '“Just you.”', '“Don’t pass it on.”'],
    refusePic: ['“No.”', '“Not a photo.”', '“No.”'],
    late: ['“Asleep. Later.”', '“Just woke. What.”'],
    flirtIn: ['“Thinking about you. That’s all.”', '“You free?”'],
    sexIn: ['“Alone. Want you.”', '“Can’t sleep. Text me.”'],
  },
};
const MAN_REPLY = {
  workaholic: ['“Can’t talk long. Still at it.”', '“Got your text. Reply properly later.”'],
  charmer: ['“There he is. Don’t steal my lines.”', '“Ha. Save the charm for someone who falls for it.”'],
  jealous: ['“Noted.”', '“Why are you texting me?”'],
  easygoing: ['“Beer later? I’m easy.”', '“Got it. All good.”'],
  gymbro: ['“Bro. Text received.”', '“Leg day. Talk after.”'],
  observer: ['“You text at odd hours. I noticed.”', '“Received.”'],
  cheat: ['“If anyone asks, we didn’t talk.”', '“Yeah. Later.”'],
  romantic: ['“How kind of you to write.”', '“A message is a small gift. Thank you.”'],
  oblivious: ['“Oh! Hi! Is something wrong?”', '“Lovely to hear from you. I think.”'],
  goodnatured: ['“Hey. Need anything?”', '“Got it. I’m around if you need a hand.”'],
  idiot: ['“Did you know phones get lonely? Mine told me.”', '“Text received. I think. The screen is sticky.”'],
};
const cloneWear = w => JSON.parse(JSON.stringify(w));
function picWear(S, n) {
  const w = cloneWear(outfitFor(S, n)), bold = n.exhib * 0.55 + n.aro * 0.45;
  if (w.top) w.top.on = false;
  if (w.bottom) w.bottom.on = false;
  if (bold >= 78) { if (w.bra) w.bra.on = false; }
  if (bold >= 112 || (n.exhib >= 72 && n.aro >= 78)) { if (w.bra) w.bra.on = false; if (w.under) w.under.on = false; }
  return w;
}
function picState(w) {
  const top = !!(w.top && w.top.on), bra = !!(w.bra && w.bra.on), bottom = !!(w.bottom && w.bottom.on), dress = top && w.top.dress, under = !!(w.under && w.under.on && !w.under.aside);
  const coveredTop = top || bra, coveredLow = bottom || dress || under;
  if (!coveredTop && !coveredLow) return 'nude';
  if (!coveredTop) return 'topless';
  if (!coveredLow) return 'bottomless';
  if (!top && !bottom && !dress) return 'underwear';
  return 'dressed';
}
function picCaption(n, w) {
  const state = picState(w);
  if (state === 'nude') return `${n.first} is fully nude in the photo.`;
  if (state === 'topless') return `${n.first} is topless in the photo. ${undressedDesc(n, w)}`;
  if (state === 'underwear') return `${n.first} is in her underwear in the photo. ${undressedDesc(n, w)}`;
  return `${n.first} sent a photo. ${undressedDesc(n, w)}`;
}
function pushText(S, msg) { S.msgs.unshift(msg); S.msgs.length = Math.min(S.msgs.length, 120); dirty(); }
function textBank(n) { return TEXT_REPLY[n.per] || TEXT_REPLY.cool; }
function textLock(S, n, tone) {
  if (!n || !n.phone) return n ? `You don’t have ${hers(n)} number` : 'You don’t have that number';
  if (n.age < ADULT || S.player.age < ADULT) return 'Adults only';
  if (n.textWait) return `${cap(they(n))} hasn’t answered the last one yet`;
  if (n.textAt === tick(S)) return 'You just texted. Give it a while';
  if (n.g !== 'f' && tone !== 'friendly') return 'Keep it friendly with him';
  if ((tone === 'sexual' || tone === 'nude') && n.textNo === S.day) return `${cap(they(n))} already said no today`;
  return '';
}
function sexualYes(S, n) {
  if (n.g !== 'f' || n.age < ADULT || n.noDay >= S.day || n.textNo === S.day) return false;
  return wants(S, n, 'sex') || (n.kissed && n.att >= 42 && n.tr >= 28 && n.aro >= 40 && pull(n) >= 36);
}
function nudeYes(S, n) {
  if (!sexualYes(S, n) || !n.kissed || n.tr < 32 || n.att < 48) return false;
  return wants(S, n, 'show') || n.exhib >= 48 || n.aro >= 68;
}
function replyYes(S, n, tone) {
  if (tone === 'friendly') return true;
  if (n.g !== 'f') return false;
  if (tone === 'flirty') return n.att >= 28 && n.tr >= 16 && n.noDay < S.day;
  if (tone === 'sexual') return sexualYes(S, n);
  if (tone === 'nude') return nudeYes(S, n);
  return false;
}
function replyText(n, tone, yes, late) {
  if (n.g !== 'f') return pick(MAN_REPLY[n.per] || ['“Got your text.”', '“Yeah. Later.”']);
  const bank = textBank(n);
  if (late) return pick(bank.late);
  if (!yes) return pick(tone === 'nude' ? bank.refusePic : tone === 'flirty' ? bank.no : bank.no);
  return pick(bank[tone] || bank.friendly);
}
function markNude(n, w) { if (picState(w) === 'nude') n.seenBody = true; }
function applyTextStats(S, n, tone, yes) {
  if (tone === 'friendly') { up(n, 'tr', 2); if (n.g === 'f' && n.att >= 18) charm(S, n, 1); return; }
  if (n.g !== 'f') return;
  if (tone === 'flirty' && yes) { charm(S, n, 5); heat(S, n, 6); up(n, 'tr', 1); }
  else if (tone === 'flirty') { up(n, 'att', -2); up(n, 'tr', -1); }
  else if ((tone === 'sexual' || tone === 'nude') && yes) { heat(S, n, tone === 'nude' ? 12 : 10); charm(S, n, tone === 'nude' ? 3 : 4); up(n, 'tr', 2); }
  else if (tone === 'sexual' || tone === 'nude') { up(n, 'tr', -4); up(n, 'att', -3); n.textNo = S.day; }
}
function answerText(S, n, tone, late) {
  const yes = !late && replyYes(S, n, tone);
  const reply = { t: tick(S), from: n.id, to: 'you', text: replyText(n, tone, yes, late), tone, unread: true };
  if (yes && tone === 'nude') {
    reply.pic = picWear(S, n);
    reply.text += ' ' + picCaption(n, reply.pic);
    markNude(n, reply.pic);
  }
  pushText(S, reply);
  if (!late) applyTextStats(S, n, tone, yes);
  return reply;
}
function sendText(S, id, tone) {
  const n = S.npcs[id]; if (!n || !TEXT_MINE[tone]) return false;
  const lock = textLock(S, n, tone); if (lock) return false;
  n.textAt = tick(S);
  pushText(S, { t: tick(S), from: 'you', to: n.id, text: pick(TEXT_MINE[tone]), tone, unread: false });
  const at = positions(S)[n.id];
  if (at && at.asleep) { n.textWait = tone; return true; }
  answerText(S, n, tone, false);
  return true;
}
function flushTexts(S) {
  for (const n of Object.values(S.npcs)) {
    if (!n.textWait) continue;
    const at = positions(S)[n.id];
    if (at && at.asleep) continue;
    const tone = n.textWait; n.textWait = null;
    answerText(S, n, tone, false);
  }
}
function recentFrom(S, n) { return S.msgs.some(m => m.from === n.id && tick(S) - m.t < 12); }
function aloneAtHome(S, n) {
  const at = positions(S)[n.id];
  return !!(n.apt && at && at.k === 'home' && !at.asleep && at.apt === n.apt && !withPartner(S, n));
}
function sendHerText(S, n, tone, text, pic) {
  const msg = { t: tick(S), from: n.id, to: 'you', text, tone, unread: true };
  if (pic) { msg.pic = pic; msg.text += ' ' + picCaption(n, pic); markNude(n, pic); heat(S, n, 8); charm(S, n, 3); }
  else if (tone === 'sexual') { heat(S, n, 4); charm(S, n, 2); }
  else if (tone === 'flirty') charm(S, n, 2);
  pushText(S, msg);
  return true;
}
function maybeHerText(S) {
  const women = Object.values(S.npcs).filter(n => n.g === 'f' && n.phone && n.age >= ADULT && n.noDay < S.day && n.textNo !== S.day && !n.textWait && !recentFrom(S, n) && aloneAtHome(S, n));
  if (!women.length) return false;
  const n = pick(women), bank = textBank(n);
  if (n.kissed && nudeYes(S, n) && n.aro >= 70 && Math.random() < 0.18) return sendHerText(S, n, 'nude', pick(bank.nude), picWear(S, n));
  if (sexualYes(S, n) && n.aro >= 55 && Math.random() < 0.16) return sendHerText(S, n, 'sexual', pick(bank.sexIn));
  if (n.att >= 40 && n.tr >= 20 && Math.random() < 0.12) return sendHerText(S, n, 'flirty', pick(bank.flirtIn));
  return false;
}
const advancePhone = advance;
advance = function(S, blocks = 1) {
  const out = advancePhone(S, blocks);
  flushTexts(S);
  maybeHerText(S);
  return out;
};
