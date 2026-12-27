// node test/run.js : checks the generator and rules, then plays random games.
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const src = ['names', 'people', 'gen', 'clothes', 'sprites', 'scenes', 'heat', 'strokes', 'sex', 'sim', 'play'].map(f => fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8')).join('\n');
const G = vm.runInNewContext(src + '\n;({P,WOMEN,MEN,PREFS,COUNTRIES,WEALTH,JOBS,BODY,PLACES,ADULT,NAMES,defaultSetup,newGame,positions,advance,meet,act,wants,nextPage,go,work,lift,knock,answerDoor,whoAt,invite,accept,sleep,pass,discover,startSex,sexTurn,sexMoves,sexParts,sexPick,actLock,setPos,leads,endSex,outfitFor,outfitText,STYLES,STYLE_OF,CUT,PASTELS,PASTEL,SKIN,HAIR_TONE,HAIR,spriteDesc,undressedDesc,patchOf,PATCH,POS,SURF,SURFACES,EXPOSED,PLACE_TALK,ASK,PLEA,ENJOY,willing,climax,GUSH,SPILL,SQUIRTER,squirts,RESPITE,AGAIN,RAPTURE,entered,PACES,FAVE,THRUST,SIZED,MANNER_THRUST,STROKE,FIRST_KISS,sizeOf,chooseScene,startFight,fightOdds,FORCE,TACTICS,WEAKNESS,pleaOpen,elsewhere,dare,herAsk,forward,arrive,enjoy,coverB,coverG,fullName,react,prefMult,ageRange,isKin,kinOf,ageLimits,tick,rentDue,look,linger,KINKS,KINKY,SHOW,CLOSE,CAUGHT,NOOKS,setLib:l=>{LIB=l}})', { console, Math });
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

// Clothes: every outfit is complete, and what's in the way is worked out from it
{ const S = G.newGame(G.defaultSetup(), 3); let bare = 0; for (let d = 0; d < 20; d++) { S.day = d + 1; for (const n of all(S).filter(n => n.g === 'f')) for (const where of ['place', 'apt']) { S.convo = { where }; const w = G.outfitFor(S, n), t = G.outfitText(S, n); ok(w.top && w.top.n && (w.top.dress ? !w.bottom : w.bottom && w.bottom.n), 'dressed'); ok(!/undefined|nothing at all/.test(t), t); ok(G.coverB(w).lvl >= 1.5); if (!w.bra) bare++; } } ok(bare > 0); S.convo = null; }

// Pictures: women have a fixed pastel, every skin and hair word can be drawn, and the caption never changes between taps
{ for (const c in G.NAMES) for (const k of G.NAMES[c].skin) ok(G.SKIN[k], 'skin ' + k); for (const h of [...G.HAIR.dark, ...G.HAIR.mixed, 'silver', 'greying', 'white']) ok(G.HAIR_TONE[h], 'hair ' + h);
  ok(new Set(G.CUT.f.map(c => G.STYLE_OF[c])).size === G.STYLES.length, 'every hairstyle is used'); const S = G.newGame(G.defaultSetup(), 3), used = new Set(); for (const n of all(S)) { ok(n.g === 'f' ? G.PASTELS[n.clothColor] && G.STYLES.includes(n.hairStyle) && n.hairStyle === G.STYLE_OF[n.cut] : !n.clothColor && !n.hairStyle, 'pastel and hair'); if (n.g !== 'f') continue; used.add(n.clothColor); S.convo = { where: 'place' }; const w = G.outfitFor(S, n), t = G.spriteDesc(n, w); ok(t === G.spriteDesc(n, w) && !/undefined|  /.test(t) && t.includes(w.top.s) && t.includes(n.hair), t); } ok(used.size === G.PASTEL.length, 'all the pastels'); S.convo = null;
  const n = all(S).find(n => n.g === 'f'), i = (n, s, o) => ({ n, s, on: true, ...o }), w = { top: i('a shirt', 'shirt'), bottom: i('jeans', 'jeans'), bra: i('a plain white bra', 'bra'), under: i('white cotton knickers', 'cotton knickers') }, d = () => G.undressedDesc(n, w); ok(/^Still in a .*shirt and .*jeans\.$/.test(d()), d()); w.top.on = false; ok(/^Down to a plain white bra and .*jeans\.$/.test(d()), d()); w.bottom.on = w.bra.on = false; ok(d() === 'Down to white cotton knickers.', d()); w.under.on = false; ok(d() === 'Everything’s off.', d());
  ok([0, 10, 30, 50, 70, 100].map(pubic => G.PATCH.indexOf(G.patchOf({ pubic }))).join() === '0,0,1,2,3,4' && !G.patchOf({}).length, 'patch follows her setting, and bare has none'); }

// Sessions: need her yes and somewhere to be, one job per hand, clothes in the way, and her answers are final
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel), T = (...a) => G.sexTurn(S, ...a), lock = (p, a) => G.actLock(S, p, a);
  S.loc = 'home'; S.guest = n.id; G.meet(S, n, 'home'); ok(!G.startSex(S, n) && !S.sex, 'no session without her yes');
  Object.assign(n, { att: 100, tr: 100, dom: 0, exhib: 0, aro: 10 }); S.player.dom = 100; S.convo.where = 'place'; ok(!G.startSex(S, n), 'no session where there’s nowhere'); S.convo.where = 'lift'; ok(!G.startSex(S, n), 'she won’t risk the lift'); n.exhib = 80; ok(G.startSex(S, n) && S.sex.place === 'lift' && !G.sexMoves(S).some(m => /\.bed$/.test(m.arg)), 'no bed in a lift');
  S.sex = null; S.convo.where = 'home'; const start = () => { S.sex = null; ok(G.startSex(S, n), 'session starts'); return S.sex; }; let x = start(), item = s => ({ n: 'a ' + s, s, on: true });
  Object.assign(x.wear, { top: item('blouse'), bra: item('bra'), bottom: item('leggings'), under: item('knickers') });
  ok(lock('mouth', 'tits') === 'Not with her blouse on' && lock('lh', 'finger') === 'Not with her leggings on' && lock('cock', 'vaginal') && lock('lh', 'breasts') === '', 'clothes in the way'); G.sexPick(S, 'lh', 'breasts'); T(); ok(/over her blouse/.test(x.text[0]), x.text[0]);
  T('strip', 'top'); T('strip', 'bra'); x.wear.top.on = x.wear.bra.on = false; ok(lock('mouth', 'tits') === ''); x.held = ''; x.act.lh = 'breasts'; x.act.rh = 'none'; G.sexPick(S, 'lh', 'breasts'); let t = ''; for (let i = 0; i < 9 && !/bare/.test(t); i++) { x.held = ''; x.act.lh = 'breasts'; x.playerAro = 5; x.partnerAro = 5; T(); t = x.text.join(' '); } ok(/bare, \w+ breasts/.test(t), t);
  x.wear.bottom.on = x.wear.under.on = x.you.bottom.on = false; ok(/condom/.test(lock('cock', 'vaginal')), 'condom talk first'); x.condom = true; x.held = ''; ok(!G.sexMoves(S).some(m => m.kind === 'condom') && !T('condom', 'refuse') && x.condom === true, 'her answer stands');
  G.sexPick(S, 'lh', 'rub'); ok(lock('rh', 'finger'), 'one hand there at a time'); x.held = 'lh'; x.act.lh = 'hold'; ok(lock('lh', 'breasts') === null && !G.sexPick(S, 'lh', 'breasts'), 'a held hand is busy'); x.held = '';
  x.no = ['vaginal']; ok(!G.sexPick(S, 'cock', 'vaginal') && lock('cock', 'vaginal') === 'She’s said no to this', 'her limits hold'); x.no = []; ok(G.sexPick(S, 'cock', 'vaginal')); G.setPos(S, 'between', 'bed'); ok(x.act.cock === 'none' && lock('mouth', 'oral') === '' && lock('cock', 'vaginal') === null, 'position decides reach');
  G.setPos(S, 'mission', 'bed'); G.sexPick(S, 'cock', 'vaginal'); ok(!T('cum', 'inside'), 'not close yet'); x.playerAro = 70; T('cum', 'inside'); ok(x.done && /condom still on/.test(x.text.join(' ')) && !G.sexMoves(S).length, 'finish');
  G.endSex(S); ok(!S.sex && S.scene.then === 'sex', 'after scene'); while (S.scene) G.nextPage(S); ok(n.times === 1 && n.knowBody, 'counted once');
  S.guest = n.id; S.loc = 'home'; G.meet(S, n, 'home'); start(); G.endSex(S); ok(S.convo && !S.scene && n.times === 1, 'stopping early goes back to talking');
  const wins = (a, b) => { let k = 0; for (let i = 0; i < 400; i++) { S.player.dom = a; n.dom = b; if (G.leads(S, n)) k++; } return k / 400; }; ok(wins(90, 20) > 0.85 && wins(10, 90) < 0.2, 'dominance decides'); }

// Anywhere, if she dares: more people take more nerve, and she offers the boldest place she'd accept
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel && !G.kinOf(n).length); for (const p in G.POS) ok(Object.values(G.SURF).some(s => s.kind === G.POS[p].kind) && G.POS[p].now && G.POS[p].go, p); for (const k in G.SURFACES) for (const s of G.SURFACES[k]) ok(G.SURF[s], s); ok(Object.keys(G.POS).length >= 30);
  for (const v in G.ASK) ok(['kiss', 'close', 'sex', 'toilet', 'lift', 'home'].every(k => G.ASK[v][k]) && ['yes', 'alt', 'home', 'seen'].every(k => G.PLACE_TALK[v][k].length), v);
  Object.assign(n, { met: true, kissed: true, att: 100, tr: 100, lib: 80 }); while (G.whoAt(S, 'cafe').filter(o => o.id !== n.id).length < 2) G.advance(S, 1); S.loc = 'cafe'; const at = (exhib, aro) => { Object.assign(n, { exhib, aro, noDay: 0 }); S.sex = null; S.convo = { id: n.id, where: 'place', beats: 6, lines: [], topics: [] }; return G.startSex(S, n) ? 'here' : G.elsewhere(S, n); };
  ok(at(100, 100) === 'here' && S.sex.seen && S.sex.crowd.length >= 2, 'bold enough for a full café'); ok(at(30, 45) === 'lift' || at(30, 45) === 'toilet'); ok(at(5, 50) === 'toilet', 'the toilets take less nerve'); ok(at(0, 20) === 'home', 'nowhere public'); S.sex = null;
  n.noDay = S.day; ok(at(100, 100) && (n.noDay = S.day, S.sex = null, !G.startSex(S, n)), 'a no still counts anywhere');
  let shy = 0, keen = 0; for (let i = 0; i < 300; i++) for (const hot of [0, 1]) { S.did = {}; S.sex = null; S.loc = 'home'; S.guest = n.id; Object.assign(n, { noDay: 0, aro: hot ? 95 : 20, dom: hot ? 80 : 20 }); S.convo = { id: n.id, where: 'home', beats: 6, lines: [], topics: [] }; G.herAsk(S, n); if (S.convo.ask) hot ? keen++ : shy++; } ok(keen > 120 && shy < 20, `forward ${keen} ${shy}`);
  S.did = {}; S.convo.ask = 'sex'; G.act(S, 'asked', 'no'); ok(!S.sex && !S.convo.ask, 'the player can say no'); S.convo.ask = 'sex'; G.act(S, 'asked', 'yes'); ok(S.sex, 'or yes');
  const words = sex => { let t = 0; S.player.sex = sex; for (let i = 0; i < 200; i++) { const x = { partnerAro: 80, act: { lh: 'breasts', rh: 'none', mouth: 'none', cock: 'vaginal' } }; t += G.enjoy(S, n, x).split(' ').filter(Boolean).length; } return t / 200; }; const w = [10, 45, 70, 95].map(words); ok(w[0] < w[1] && w[1] < w[2] && w[2] < w[3], 'skill makes it richer ' + w); console.log('  words on her enjoyment by skill:', w.map(Math.round).join(', ')); }

// Forceful: only dominant, aroused women who want it. The contest settles who leads; stopping always works
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel && !G.kinOf(n).length); for (const p of G.WOMEN) ok(G.FORCE[p.vibe] && G.TACTICS[G.WEAKNESS[p.vibe]], p.id);
  const ask = m => { let forced = 0; for (let i = 0; i < 200; i++) { S.did = {}; S.sex = S.scene = null; S.loc = 'home'; S.guest = n.id; Object.assign(n, { met: true, kissed: true, att: 100, tr: 100, lib: 80, noDay: 0, aro: 90, dom: 90 }, m); S.convo = { id: n.id, where: 'home', beats: 6, lines: [], topics: [] }; G.herAsk(S, n, 1); if (S.convo.force) forced++; } return forced; };
  ok(ask({ dom: 40 }) === 0 && ask({ aro: 50 }) === 0 && ask({ att: 10 }) === 0 && ask({}) > 100, 'who gets forceful'); const force = () => { ask({}); S.convo.ask = 'sex'; S.convo.force = true; };
  force(); G.act(S, 'asked', 'no'); ok(!S.sex && !S.convo.ask && n.noDay < S.day, 'stop works at once'); force(); G.act(S, 'asked', 'yes'); ok(S.sex.lead === 'her' && !S.sex.fight && G.POS[S.sex.pos].role === 'bottom', 'letting her');
  for (const kissed of [false, true]) { ask({ kissed }); S.convo.ask = 'kiss'; S.convo.force = true; S.convo.more = false; G.act(S, 'asked', 'push'); ok(n.kissed && S.convo.more, 'fighting for the kiss still ends in one'); }
  force(); G.act(S, 'asked', 'push'); ok(S.sex.fight && !G.sexTurn(S) && G.sexMoves(S).every(m => m.kind === 'fight'), 'a struggle'); const times = n.times; G.endSex(S); ok(!S.sex && !S.scene && S.convo && n.times === times, 'stop in the middle'); force(); G.act(S, 'asked', 'push'); S.sex.touched = true; G.endSex(S); ok(!S.sex && !S.scene && S.convo && n.times === times, 'stop means stop, however far it had gone');
  const won = (dom, sex, muscle) => { let k = 0; for (let i = 0; i < 200; i++) { force(); Object.assign(S.player, { dom, sex, muscle }); G.act(S, 'asked', 'push'); while (S.sex.fight) G.sexTurn(S, 'fight', some3()); if (S.sex.claim) { k++; ok(S.sex.lead === 'you'); const c = G.sexMoves(S); ok(c.length >= 3 && G.sexTurn(S, 'claim', c[i % c.length].arg) && !S.sex.claim, 'your want'); } else ok(S.sex.lead === 'her'); } return k; }, some3 = () => ['strength', 'tease', 'nerve'][Math.floor(Math.random() * 3)];
  const weak = won(10, 10, 20), strong = won(95, 90, 90); ok(weak < 80 && strong > 130, `struggle ${weak} ${strong}`); console.log(`  struggles won: weak player ${weak / 2}%, strong player ${strong / 2}%`); }

// She comes whenever she reaches 100; at 100 you can resist or finish. Every woman has her own strokes, size lines and first kiss
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel), T = (...a) => G.sexTurn(S, ...a), lines = new Set(); Object.assign(n, { met: true, kissed: true, att: 100, tr: 100, lib: 80, dom: 10, noDay: 0 });
  for (const p of G.WOMEN) { ok(G.THRUST[p.id].length === 4 && G.SIZED[p.id].length === 3 && G.PACES[G.FAVE[p.id]] && G.MANNER_THRUST[p.vibe], p.id); const k = G.chooseScene([], S, { per: p.id, id: 'x' }, 'kiss'); ok(k === G.FIRST_KISS[p.id] && !/took you/i.test(k), 'kiss ' + p.id); for (const t of [...G.THRUST[p.id], ...G.SIZED[p.id], k]) { ok(!lines.has(t), 'unique'); lines.add(t); } }
  const start = () => { S.sex = S.scene = null; S.loc = 'home'; S.guest = n.id; S.convo = { id: n.id, where: 'home', beats: 6, lines: [], topics: [] }; ok(G.startSex(S, n)); const x = S.sex; for (const k in x.wear) if (x.wear[k]) x.wear[k].on = false; x.you.bottom.on = false; x.condom = false; G.setPos(S, 'mission', 'bed'); return x; };
  for (const [kind, arg] of [['go', ''], ['pos', 'doggy.bed'], ['ask', 'self']]) { const x = start(); x.partnerAro = 99.6; T(kind, arg); ok(x.orgasms.partner === 1 && x.partnerAro < 99, 'comes on ' + kind); }
  for (const [len, girth, size] of [[20, 14, 0], [14, 12, 1], [10, 10, 2]]) { Object.assign(S.player, { length: len, girth }); const x = start(); n.likes = []; let hit = 0; for (let i = 0; i < 12; i++) { x.entered = []; if (G.entered(S, n, x, 'vaginal').includes(G.SIZED[n.per][size])) hit++; } ok(hit > 2, 'size ' + size); G.sexPick(S, 'cock', 'vaginal'); x.partnerAro = 40; T(); for (const p in G.PACES) { x.pace = p; x.en = []; x.playerAro = 20; x.partnerAro = 40; x.held = ''; x.plea = null; x.act.cock = 'vaginal'; T(); ok(x.beat === p && x.moan, p); } }
{ const x = start(); G.sexPick(S, 'cock', 'vaginal'); x.playerAro = 99; x.partnerAro = 10; T(); ok(x.edge && !x.done && !T() && !T('strip', 'top'), 'a choice at 100');
    for (let r = 0; r < 20; r++) { ok(T('resist') && !x.done && !x.edge && x.playerAro < 70, 'resisting always works'); for (let k = 1; k <= G.RESPITE; k++) { Object.assign(x, { playerAro: 99, partnerAro: 10, held: '', fight: null, claim: false, plea: null }); x.act.cock = 'vaginal'; ok(!x.edge, 'no prompt yet'); T(); ok(x.edge === (k === G.RESPITE), `prompt after ${k}`); } } T('cum', 'on'); ok(x.done && !x.edge); }
  for (const p of G.WOMEN) { const l = [...G.AGAIN[p.id], ...G.RAPTURE[p.id]]; ok(G.AGAIN[p.id].length === 2 && G.RAPTURE[p.id].length === 3 && [G.AGAIN, G.RAPTURE].every(m => m[p.id].some(t => !t.includes('“'))), p.id); for (const t of l) { ok(!lines.has(t)); lines.add(t); } }
  { for (const p of G.WOMEN) { const g = G.GUSH[p.id]; ok(g.first && g.then.length === 2 && g.then.some(t => !t.includes('“')), 'gush ' + p.id); for (const t of [g.first, ...g.then]) { ok(!lines.has(t)); lines.add(t); } } for (const l of Object.values(G.SURFACES)) for (const k of l) ok(G.SPILL[k], k);
    let yes = 0, tot = 0; for (let i = 0; i < 12; i++) for (const w of all(G.newGame(G.defaultSetup(), 700 + i)).filter(w => w.g === 'f')) { tot++; if (G.squirts(w)) yes++; } ok(yes / tot > 0.22 && yes / tot < 0.4, 'about three in ten ' + yes / tot);
    const run = (squirt, wear) => { n.squirt = squirt; n.knowSquirt = false; let k = 0, t = '', first = ''; for (let i = 0; i < 100; i++) { const x = start(); if (wear) Object.assign(x.wear, { top: { n: 'a top', s: 'top', on: true }, bottom: { n: 'leggings', s: 'leggings', on: true } }); x.act.lh = wear ? 'rub' : 'finger'; x.partnerAro = 100; t = G.climax(S, n, x); if (x.squirts) { k++; if (!first) first = t; else ok(!t.includes(G.GUSH[n.per].first), 'first only once'); if (wear) ok(/soaks straight through her leggings/.test(t), t); x.orgasms.partner = 6; for (let j = 0; j < 9 && (x.squirts || 0) < 2; j++) { x.partnerAro = 100; t = G.climax(S, n, x); } if (x.squirts > 1) ok(G.RAPTURE[n.per].some(l => t.includes(l)), 'still euphoric'); } } return [k, first]; };
    ok(run(20)[0] === 0 && !n.knowSquirt, 'not everyone'); const [k, first] = run(95); ok(k > 35 && k < 90 && first.includes(G.GUSH[n.per].first) && n.knowSquirt, 'squirts ' + k); run(95, true); n.squirt = 0; }
  { const x = start(), seen = k => { x.en = []; x.orgasms.partner = k - 1; x.partnerAro = 100; return G.climax(S, n, x); }, has = (t, m) => m[n.per].some(l => t.includes(l)); ok(!has(seen(1), G.AGAIN) && !has(seen(1), G.RAPTURE)); for (const k of [2, 5]) ok(has(seen(k), G.AGAIN), 'enjoyment at ' + k); for (const k of [6, 9, 14]) ok(has(seen(k), G.RAPTURE), 'euphoria at ' + k); }
  S.sex = null; }

// A kiss in private can lead straight into a session, and only if she wants that too
{ const S = G.newGame(G.defaultSetup(), 3), n = all(S).find(n => n.g === 'f' && !n.rel), kiss = (where, m) => { delete S.talked[n.id]; Object.assign(n, { kissed: true, noDay: 0, aro: 0, lib: 50, ...m }); S.loc = 'home'; S.guest = n.id; G.meet(S, n, where); S.convo.offer = false; G.act(S, 'kiss'); };
  kiss('work', { att: 100, tr: 100 }); ok(!S.convo.more, 'not in public'); G.act(S, 'more'); ok(!S.sex, 'more needs an offer');
  kiss('home', { att: 100, tr: 100 }); ok(S.convo.more); G.act(S, 'less'); ok(!S.sex && !S.convo.more, 'leave it'); G.act(S, 'more'); ok(!S.sex, 'the moment is gone');
  kiss('home', { att: 32, tr: 25 }); ok(S.convo.more && !G.wants(S, n, 'sex')); G.act(S, 'more'); ok(!S.sex && n.noDay === S.day, 'her no counts');
  kiss('home', { att: 100, tr: 100 }); G.act(S, 'more'); ok(S.sex && S.sex.id === n.id, 'kiss leads to a session'); }

// Moving closer: libido, arousal and attraction all have to be high, and touch does nothing until she has welcomed it
{ for (const p of G.WOMEN) { const c = G.CLOSE[p.id]; ok(c.voice > 0 && c.voice < 1 && ['flirt', 'kiss', 'yes', 'touch', 'later', 'sex'].every(k => c[k].length >= 2 && c[k].some(t => !t.includes('“'))) && G.CAUGHT[p.vibe], 'reactions, some wordless: ' + p.id); } for (const k in G.NOOKS) ok(['lift', 'toilet'].includes(k) || G.PLACES[k], k);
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
let st = { kissed: 0, nights: 0, scenes: 0, news: 0, msgs: 0, owed: 0, turns: 0, finished: 0, touches: 0, caught: 0, shows: 0, watched: 0, risky: 0, asked: 0, pleas: 0, seen: 0, forced: 0, rounds: 0, edges: 0, orgasms: 0, squirts: 0 };
const some = a => a[Math.floor(Math.random() * a.length)];
for (let g = 0; g < 24; g++) {
  const s = G.defaultSetup(); s.job = some(Object.keys(G.JOBS)); s.country = some(Object.keys(G.COUNTRIES)); s.wealth = some(Object.keys(G.WEALTH)); const S = G.newGame(s, 100 + g); let last = G.tick(S);
  for (let i = 0; i < 2500; i++) {
    if (S.scene) { ok(S.scene.pages.length && S.scene.pages.every(p => !/undefined|\{\w+\}/.test(p)), S.scene.pages.join()); const n = S.npcs[S.scene.id]; if (S.scene.then === 'start' && S.scene.i === 0) ok(G.wants(S, n, 'sex'), 'scene needs consent'); st.scenes++; G.nextPage(S); }
    else if (S.show) { const n = S.npcs[S.show.id], c = S.convo, yes = Math.random() < 0.7; ok(n.exhib >= G.KINKY && G.wants(S, n, 'show'), 'only if she wants to'); G.look(S, yes); ok(!S.show && S.convo === c && (!yes || n.seenBody)); st.shows++; }
    else if (S.sex) { ok(G.wants(S, S.npcs[S.sex.id], 'sex'), 'session needs consent'); const x = S.sex; if (x.done || Math.random() < 0.02) { if (x.done) st.finished++; st.orgasms += x.orgasms.partner; st.squirts += x.squirts || 0; ok(!x.squirts || G.squirts(S.npcs[x.id]), 'only squirters'); G.endSex(S); } else { for (const p of G.sexParts(S)) if (Math.random() < 0.5) { const l = p.list.filter(a => !a.lock); if (l.length) G.sexPick(S, p.part, some(l).act); } if (Math.random() < 0.3) x.pace = some(Object.keys(G.PACES)); ok(x.partnerAro < 99.5, 'she never sits at 100'); const m = x.edge ? (st.edges++, some(G.sexMoves(S))) : x.fight || x.claim ? (st.rounds++, some(G.sexMoves(S))) : G.pleaOpen(S) && Math.random() < 0.6 ? (st.pleas++, { kind: 'plea', arg: '' }) : Math.random() < 0.5 ? some(G.sexMoves(S).filter(m => !m.lock)) : null; ok(G.sexTurn(S, m ? m.kind : 'go', m ? m.arg : ''), 'turn ' + JSON.stringify(m)); if (x.seen) st.seen++; const t = x.text.join(' '); ok(t && !/undefined|NaN|null|\{|  |\.\./.test(t), t); if (!S.sex.done && !x.edge && !x.fight && !x.claim) for (const p of G.sexParts(S)) ok(p.list.some(a => a.act === p.now && a.lock === ''), p.part + ' ' + p.now + ' ' + x.pos); if (x.spot) st.risky++; st.turns++; } }
    else if (S.convo && S.convo.ask) { st.asked++; if (S.convo.force) { st.forced++; ok(S.npcs[S.convo.id].dom >= 60, 'only dominant women'); } G.act(S, 'asked', some(['yes', 'push', 'no'])); }
    else if (S.convo) { const a = S.convo.offer ? some(['yes', 'no']) : S.convo.more ? some(['more', 'less']) : S.convo.near && Math.random() < 0.8 ? some(['touch', 'touch', 'under', 'kiss', 'back', 'more', 'home']) : S.convo.beats < 1 ? 'bye' : some(['topic', 'topic', 'ask', 'gossip', 'compliment', 'flirt', 'flirt', 'gift', 'number', 'favour', 'hang', 'kiss', 'close', 'toilet', 'here', 'touch', 'home', 'bed', 'bye']); const was = S.convo, w = S.npcs[was.id]; if (['touch', 'under'].includes(a) && was.near) { ok(G.wants(S, w, 'touch'), 'touch needs her yes'); st.touches++; } G.act(S, a, a === 'topic' ? some(S.convo.topics) : undefined); if (S.convo) ok(S.convo.lines.length, 'silent: ' + a); }
    else { const friends = all(S).filter(n => n.phone), r = Math.random(), inv = S.msgs.findIndex(m => m.invite && m.t === G.tick(S));
      if (inv >= 0) G.accept(S, inv); else if (friends.length && r < 0.4) G.invite(S, some(friends)); else if (r < 0.55) G.lift(S); else if (r < 0.7) { const a = some(S.apts.filter(a => !a.you)).no; G.knock(S, a); const l = G.answerDoor(S, a); if (l.length) G.meet(S, some(l), 'apt'); }
      else if (r < 0.85) { const p = some(Object.keys(G.PLACES).filter(p => G.PLACES[p].open.includes(S.block))); if (p) { G.arrive(S, p); const l = G.whoAt(S, p); if (l.length && !S.convo) G.meet(S, some(l), 'place'); } } else if (r < 0.9) G.work(S); else if (r < 0.95) G.linger(S); else G.sleep(S); }
    const txt = JSON.stringify([S.text, S.convo && S.convo.lines, S.news[0], S.msgs[0]].filter(Boolean)); ok(!/undefined|NaN|\[null|,null|\[object/.test(txt), txt); ok(G.tick(S) >= last); last = G.tick(S);
    for (const m of txt.matchAll(/\[\[(n\d+)\]\]/g)) ok(S.npcs[m[1]], 'name link');
  }
  for (const n of all(S)) for (const k of ['att', 'tr', 'aro', 'loy', 'sus']) ok(n[k] >= 0 && n[k] <= 100, k);
  st.kissed += all(S).filter(n => n.kissed).length; st.nights += all(S).reduce((x, n) => x + n.times, 0); st.news += S.news.length; st.watched += all(S).filter(n => n.knowVoy).length; st.caught += S.news.filter(x => /walked in on you/.test(x.text)).length; st.msgs += S.msgs.length; st.owed += S.owed > 0 ? 1 : 0; st.days = S.day; st.size = JSON.stringify(S).length; ok(JSON.stringify(JSON.parse(JSON.stringify(S))).length === st.size);
}
console.log('  24 random games:', JSON.stringify(st)); console.log('All checks passed.');
