// node test/run.js : checks the generator and rules, then plays random games.
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const src = ['names', 'people', 'gen', 'scenes', 'sex', 'sim', 'play'].map(f => fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8')).join('\n');
const G = vm.runInNewContext(src + '\n;({P,WOMEN,MEN,PREFS,COUNTRIES,WEALTH,JOBS,BODY,PLACES,ADULT,NAMES,defaultSetup,newGame,positions,advance,meet,act,wants,nextPage,go,work,lift,knock,answerDoor,whoAt,invite,accept,sleep,pass,discover,startSex,sexAction,sexOptions,endSex,fullName,react,prefMult,ageRange,isKin,kinOf,ageLimits,tick,rentDue,look,linger,KINKS,KINKY,SHOW,CLOSE,CAUGHT,NOOKS,setLib:l=>{LIB=l}})', { console, Math });
const all = S => Object.values(S.npcs), ok = (n, m) => assert(n, m);

ok(G.WOMEN.length === 20 && G.MEN.length === 11, 'cast size');
for (const c in G.COUNTRIES) for (const k of [...Object.keys(G.COUNTRIES[c].mix), ...Object.keys(G.COUNTRIES[c].intl)]) ok(G.NAMES[k], `${c}: ${k}`);
for (const p of Object.values(G.P)) { ok(p.age[0] >= 21, p.id); for (const s of p.spots) ok(G.PLACES[s], p.id + s); ok(p.hi.length && p.talk.length && p.secret, p.id); }

let foreign = {};
for (const country in G.COUNTRIES) for (const wealth in G.WEALTH) {
  const s = G.defaultSetup(); Object.assign(s, { country, wealth }); const S = G.newGame(s, 11), l = all(S);
  ok(S.apts.length === 50 && S.apts.every(a => a.you || a.res.length), 'apartments filled'); ok(l.filter(n => !n.apt).length === 50, 'fifty outsiders');
  ok(new Set(l.map(G.fullName)).size > l.length * 0.98, 'names mostly unique ' + country);
  for (const n of l) { ok(n.age >= G.ADULT, 'age'); ok(Object.keys(n.skills).length === 5 && Object.values(n.skills).every(v => v >= 5 && v <= 98), 'skills'); for (const k in G.BODY[n.g]) ok(n[k] >= G.BODY[n.g][k].min && n[k] <= G.BODY[n.g][k].max, k); ok(n.likes.length >= 2 && n.dislikes.length === 1); if (n.rel) ok(S.npcs[n.rel.id].rel.id === n.id && S.npcs[n.rel.id].g !== n.g, 'couple'); const ap = G.P[n.per]; if (ap.st === 'single') ok(!n.rel || n.rel.kind === 'dating', ap.id); }
  if (country === 'singapore') foreign[wealth] = l.filter(n => n.apt && n.foreign).length / l.filter(n => n.apt).length;
}
ok(foreign.rich > foreign.working, 'rich areas are more international');

// Turned-off personalities stay out
{ const s = G.defaultSetup(); for (const id in s.odds) s.odds[id] = ['party', 'newlywed', 'widow', 'goodnatured'].includes(id) ? 2 : 0; const used = new Set(all(G.newGame(s, 5)).map(n => n.per)); ok(used.size === 4, 'odds of Never are respected: ' + [...used]); }

// Age settings: 18 is the floor however low they go, and ages stay inside the chosen range
for (const [avg, vary] of [[18, 0], [18, 100], [-5, 100], [25, 20], [45, 0], [65, 30], [80, 100]]) for (const country of ['usa', 'japan']) {
  const s = G.defaultSetup(); s.country = country; s.age = { f: { avg, vary }, m: { avg, vary } }; const l = all(G.newGame(s, 9)), [lo, mid, hi] = G.ageRange(s.age.f), mean = l.reduce((t, n) => t + n.age, 0) / l.length;
  ok(lo >= G.ADULT && l.every(n => n.age >= lo && n.age <= hi), `ages for ${avg}/${vary}`); console.log(`  average ${avg}, spread ${vary}: ${lo} to ${hi}, mean ${mean.toFixed(0)}`);
}
// Grown-up children: adults, believable gaps, real residents, and never paired with family
{ let grown = 0, homes = 0, both = 0;
  for (let i = 0; i < 60; i++) { const s = G.defaultSetup(); s.country = Object.keys(G.COUNTRIES)[i % 15]; if (i % 3 === 0) s.age = { f: { avg: 18 + i, vary: 80 }, m: { avg: 18 + i, vary: 80 } }; const S = G.newGame(s, 300 + i);
    const check = () => { for (const n of all(S)) { ok(n.age >= G.ADULT); for (const k of G.kinOf(n)) { const o = S.npcs[k.id], back = G.kinOf(o).find(x => x.id === n.id); ok(back && back.as === { parent: 'child', child: 'parent', sibling: 'sibling' }[k.as], 'mutual'); if (k.as === 'parent') { ok(o.age - n.age >= 20, 'age gap'); } ok(n.affair !== o.id && (!n.rel || n.rel.id !== o.id), 'relatives paired'); } } };
    check(); for (const n of all(S)) if (G.kinOf(n).some(k => k.as === 'parent')) { grown++; ok(n.apt && S.apts.find(a => a.no === n.apt).res.includes(n.id)); ok(!n.kids); }
    const before = all(S).length; if (i < 12) { for (const n of all(S)) n.loy = n.loyBase = 5; for (let d = 0; d < 120; d++) { G.advance(S, 6); check(); } ok(all(S).length === before, 'nobody ages into the cast'); }
  }
  ok(grown > 60, 'grown-up children appear'); const s = G.defaultSetup(); s.grown = 0; ok(!all(G.newGame(s, 4)).some(n => G.kinOf(n).length), 'can be turned off'); console.log('  grown-up children per building:', (grown / 60).toFixed(1)); }
// Consent: arousal alone never counts, and a no holds against cheated meters until the next day
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel);
  Object.assign(n, { att: 10, tr: 10, aro: 100, lib: 100 }); ok(!G.wants(S, n, 'sex') && !G.wants(S, n, 'kiss'), 'arousal alone');
  Object.assign(n, { att: 100, tr: 100 }); ok(G.wants(S, n, 'sex'), 'wants'); n.noDay = S.day; ok(!G.wants(S, n, 'sex'), 'no holds'); G.advance(S, 6); ok(G.wants(S, n, 'sex'), 'asks again tomorrow');
  n.age = 17; ok(!G.wants(S, n, 'sex'), 'adult only'); }

// Sessions: need her yes and privacy, and only offered, unlocked choices do anything
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel), open = a => G.sexOptions(S).some(o => o.action === a && !o.lock);
  S.loc = 'home'; S.guest = n.id; G.meet(S, n, 'home'); ok(!G.startSex(S, n) && !S.sex, 'no session without her yes');
  Object.assign(n, { att: 100, tr: 100 }); S.convo.where = 'place'; ok(!G.startSex(S, n), 'no session in public'); S.convo.where = 'home'; const start = () => ok(G.startSex(S, n), 'session starts');
  start(); ok(!open('vaginal') && !open('anal') && G.sexAction(S, 'vaginal') === undefined && S.sex.turn === 0, 'condom talk comes first'); ok(!open('hold') && !open('cum'), 'not close yet');
  S.sex.condom = true; ok(open('vaginal') && !open('refuse_condom') && !open('ask_condom'), 'her answer stands'); G.sexAction(S, 'refuse_condom'); ok(S.sex.condom === true, 'cannot overrule her');
  G.sexAction(S, 'vaginal'); S.sex.playerAro = 70; ok(/condom still on/.test(G.sexAction(S, 'cum', 'inside')) && S.sex.done && !G.sexOptions(S).length, 'finish');
  G.endSex(S); ok(!S.sex && S.scene.then === 'sex', 'after scene'); while (S.scene) G.nextPage(S); ok(n.times === 1 && n.knowBody, 'counted once');
  S.guest = n.id; S.loc = 'home'; G.meet(S, n, 'home'); start(); S.sex.condom = false; S.sex.blockVaginal = true; ok(!open('vaginal') && G.sexAction(S, 'vaginal') === undefined && open('anal'), 'her limits hold');
  S.sex.playerAro = 62; G.sexAction(S, 'hold'); ok(S.sex.playerAro <= 62, 'holding back never adds'); G.endSex(S); ok(S.convo && !S.scene && n.times === 1, 'stopping early goes back to talking'); }

// A kiss in private can lead straight into a session, and only if she wants that too
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel), kiss = (where, m) => { delete S.talked[n.id]; Object.assign(n, { kissed: true, noDay: 0, aro: 0, lib: 50, ...m }); S.loc = 'home'; S.guest = n.id; G.meet(S, n, where); S.convo.offer = false; G.act(S, 'kiss'); };
  kiss('lift', { att: 100, tr: 100 }); ok(!S.convo.more, 'not in public'); G.act(S, 'more'); ok(!S.sex, 'more needs an offer');
  kiss('home', { att: 100, tr: 100 }); ok(S.convo.more); G.act(S, 'less'); ok(!S.sex && !S.convo.more, 'leave it'); G.act(S, 'more'); ok(!S.sex, 'the moment is gone');
  kiss('home', { att: 32, tr: 25 }); ok(S.convo.more && !G.wants(S, n, 'sex')); G.act(S, 'more'); ok(!S.sex && n.noDay === S.day, 'her no counts');
  kiss('home', { att: 100, tr: 100 }); G.act(S, 'more'); ok(S.sex && S.sex.id === n.id, 'kiss leads to a session'); }

// Moving closer: libido, arousal and attraction all have to be high, and touch does nothing until she has welcomed it
{ for (const p of G.WOMEN) { const c = G.CLOSE[p.id]; ok(c.voice > 0 && c.voice < 1 && ['flirt', 'kiss', 'yes', 'touch', 'later', 'sex'].every(k => c[k].length >= 2 && c[k].some(t => !t.includes('“'))) && G.CAUGHT[p.vibe], 'reactions, some wordless: ' + p.id); } for (const k in G.NOOKS) ok(k === 'lift' || G.PLACES[k], k);
  const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel), hot = { att: 80, tr: 60, aro: 90, lib: 90 };
  const close = (m, where = 'lift') => { S.did = {}; delete S.talked[n.id]; Object.assign(n, { noDay: 0 }, hot, m); G.meet(S, n, where); S.convo.offer = false; G.act(S, 'close'); return S.convo.near; };
  ok(close({}) === true, 'welcomed'); for (const m of [{ lib: 30 }, { aro: 20 }, { att: 10 }, { tr: 5 }, { noDay: S.day }]) { ok(!close(m), JSON.stringify(m)); const aro = n.aro; G.act(S, 'touch'); G.act(S, 'under'); ok(n.aro === aro, 'no touch without a welcome'); }
  S.loc = 'cafe'; ok(!close({}, 'place'), 'not in a busy place'); close({}); G.act(S, 'back'); ok(!S.convo.near, 'step back'); }

// Quiet women mostly show it, talkative ones mostly say it, and nobody repeats herself straight away
{ const said = per => { const n = { per, lastReact: '' }; let k = 0, was = ''; for (let i = 0; i < 600; i++) { const t = G.react(n, 'flirt', G.P[per].yes); ok(t && t !== was, 'repeat ' + per); was = t; if (t.includes('“')) k++; } return k / 600; };
  const quiet = said('icequeen'), loud = said('gossip'); ok(quiet < 0.3 && loud > 0.6, `voices ${quiet} ${loud}`); console.log(`  flirting out loud: ice queen ${Math.round(quiet * 100)}%, gossip ${Math.round(loud * 100)}%`); }

// Kinks: everyone has them, showing is always her offer, and private details need a look or intimacy
{ for (const p of Object.values(G.P)) ok(G.KINKS[p.id].length === 2 && G.SHOW[p.vibe].length === 3, p.id);
  const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel); ok(all(S).every(x => x.exhib >= 0 && x.exhib <= 100 && x.voy >= 0 && x.voy <= 100 && !x.seenBody && !x.knowBody), 'rolled, nothing seen');
  const offers = m => { let k = 0; for (let i = 0; i < 200; i++) { S.did = {}; S.talked = {}; S.show = null; Object.assign(n, { met: true, noDay: 0, att: 60, tr: 40, aro: 50, exhib: 90, lib: 50 }, m); S.loc = 'home'; S.guest = n.id; G.meet(S, n, 'home'); if (S.show) k++; } return k; };
  for (const m of [{ exhib: 30 }, { att: 10 }, { tr: 5 }, { aro: 5 }, { noDay: S.day }]) ok(offers(m) === 0, 'no offer ' + JSON.stringify(m)); ok(offers({}) > 20, 'offers');
  S.show = { id: n.id, at: 0 }; G.look(S, false); ok(!n.seenBody, 'looking away shows nothing'); S.show = { id: n.id, at: 0 }; G.look(S, true); ok(n.seenBody && n.knowExhib && !n.knowBody, 'seen'); }

// Random play
let st = { kissed: 0, nights: 0, scenes: 0, news: 0, msgs: 0, owed: 0, turns: 0, finished: 0, touches: 0, caught: 0, shows: 0, watched: 0 };
const some = a => a[Math.floor(Math.random() * a.length)];
for (let g = 0; g < 24; g++) {
  const s = G.defaultSetup(); s.job = some(Object.keys(G.JOBS)); s.country = some(Object.keys(G.COUNTRIES)); s.wealth = some(Object.keys(G.WEALTH)); const S = G.newGame(s, 100 + g); let last = G.tick(S);
  for (let i = 0; i < 2500; i++) {
    if (S.scene) { ok(S.scene.pages.length && S.scene.pages.every(p => !/undefined|\{\w+\}/.test(p)), S.scene.pages.join()); const n = S.npcs[S.scene.id]; if (S.scene.then === 'start' && S.scene.i === 0) ok(G.wants(S, n, 'sex'), 'scene needs consent'); st.scenes++; G.nextPage(S); }
    else if (S.show) { const n = S.npcs[S.show.id], c = S.convo, yes = Math.random() < 0.7; ok(n.exhib >= G.KINKY && G.wants(S, n, 'show'), 'only if she wants to'); G.look(S, yes); ok(!S.show && S.convo === c && (!yes || n.seenBody)); st.shows++; }
    else if (S.sex) { ok(G.wants(S, S.npcs[S.sex.id], 'sex'), 'session needs consent'); const o = G.sexOptions(S).filter(o => !o.lock); if (S.sex.done || Math.random() < 0.03) { if (S.sex.done) st.finished++; G.endSex(S); } else { const c = some(o), line = G.sexAction(S, c.action, c.detail); ok(line && !/undefined|NaN/.test(line), c.action); st.turns++; } }
    else if (S.convo) { const a = S.convo.offer ? some(['yes', 'no']) : S.convo.more ? some(['more', 'less']) : S.convo.near && Math.random() < 0.8 ? some(['touch', 'touch', 'under', 'kiss', 'back', 'more', 'home']) : S.convo.beats < 1 ? 'bye' : some(['topic', 'topic', 'ask', 'gossip', 'compliment', 'flirt', 'flirt', 'gift', 'number', 'favour', 'hang', 'kiss', 'close', 'touch', 'home', 'bed', 'bye']); const was = S.convo, w = S.npcs[was.id]; if (['touch', 'under'].includes(a) && was.near) { ok(G.wants(S, w, 'touch'), 'touch needs her yes'); st.touches++; } G.act(S, a, a === 'topic' ? some(S.convo.topics) : undefined); if (S.convo) ok(S.convo.lines.length, 'silent: ' + a); }
    else { const friends = all(S).filter(n => n.phone), r = Math.random(), inv = S.msgs.findIndex(m => m.invite && m.t === G.tick(S));
      if (inv >= 0) G.accept(S, inv); else if (friends.length && r < 0.4) G.invite(S, some(friends)); else if (r < 0.55) G.lift(S); else if (r < 0.7) { const a = some(S.apts.filter(a => !a.you)).no; G.knock(S, a); const l = G.answerDoor(S, a); if (l.length) G.meet(S, some(l), 'apt'); }
      else if (r < 0.85) { const p = some(Object.keys(G.PLACES).filter(p => G.PLACES[p].open.includes(S.block))); if (p) { G.go(S, p); const l = G.whoAt(S, p); if (l.length) G.meet(S, some(l), 'place'); } } else if (r < 0.9) G.work(S); else if (r < 0.95) G.linger(S); else G.sleep(S); }
    const txt = JSON.stringify([S.text, S.convo && S.convo.lines, S.news[0], S.msgs[0]].filter(Boolean)); ok(!/undefined|NaN|\[null|,null|\[object/.test(txt), txt); ok(G.tick(S) >= last); last = G.tick(S);
    for (const m of txt.matchAll(/\[\[(n\d+)\]\]/g)) ok(S.npcs[m[1]], 'name link');
  }
  for (const n of all(S)) for (const k of ['att', 'tr', 'aro', 'loy', 'sus']) ok(n[k] >= 0 && n[k] <= 100, k);
  st.kissed += all(S).filter(n => n.kissed).length; st.nights += all(S).reduce((x, n) => x + n.times, 0); st.news += S.news.length; st.watched += all(S).filter(n => n.knowVoy).length; st.caught += S.news.filter(x => /walked in on you/.test(x.text)).length; st.msgs += S.msgs.length; st.owed += S.owed > 0 ? 1 : 0; st.days = S.day; st.size = JSON.stringify(S).length; ok(JSON.stringify(JSON.parse(JSON.stringify(S))).length === st.size);
}
console.log('  24 random games:', JSON.stringify(st)); console.log('All checks passed.');
