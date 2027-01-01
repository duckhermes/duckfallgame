// Drawing and input. Everything typed or loaded is escaped before it reaches the page.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s), app = $('#app');
let S = null, U = { screen: 'title', tab: 'here', sheet: null, back: [], open: {}, apt: null, setup: defaultSetup(), draft: null, note: '', edit: false, find: '', slots: {}, seg: {}, ogle: false, bodyWho: '' };

const SCENE_EDITOR = false;   // hidden for now; set to true to bring the editor back. Scenes already written still play.
const btn = (a, label, v = '', cls = '') => `<button class="${cls}" data-a="${a}" data-v="${esc(v)}">${label}</button>`;
// One tab strip and one kind of action row, used on every screen, so choices always look the same.
const seg = (key, items) => { const cur = segOf(key, items); return `<div class="seg" role="tablist">${items.map(([k, t]) => `<button role="tab" aria-selected="${k === cur}" class="${k === cur ? 'on' : ''}" data-a="seg" data-v="${key}:${k}">${t}</button>`).join('')}</div>`; };
const segOf = (key, items) => items.some(i => i[0] === U.seg[key]) ? U.seg[key] : items[0][0];
const row = (a, label, v, hintText, o = {}) => `<button class="row1 ${o.cls || ''}" data-a="${a}" data-v="${esc(v)}" ${o.lock ? 'disabled' : ''}><span><b>${label}</b><small>${o.lock || hintText}</small></span>${o.tag && !o.lock ? `<em>${o.tag}</em>` : ''}</button>`;
const TIME = 'Takes time';
const nameBtn = (id, full) => { const n = S && S.npcs[id]; return n ? `<button class="nm" data-a="sheet" data-v="${esc(id)}">${esc(full ? fullName(n) : n.first)}</button>` : 'someone'; };
const rich = t => esc(t).replace(/\[\[(n\d+)\]\]/g, (m, id) => nameBtn(id));
const HUE = { you: 'vy', her: 'vh', other: 'vo' }, tinted = (a, id) => a.map(t => `<p>${voices(t, id).map(v => v.who ? `<span class="${HUE[v.who]}${v.say ? ' say' : ''}">${rich(v.t)}</span>` : rich(v.t)).join('')}</p>`).join('');   // coloured by who's acting or speaking
const paras = a => a.map(t => `<p>${rich(t)}</p>`).join('');
const money = v => cash(S.setup, v);
const fold = (id, title, body) => `<details data-d="${id}" ${U.open[id] ? 'open' : ''}><summary>${title}</summary><div class="in">${body}</div></details>`;
const select = (bind, opts, val) => `<select id="${bind}" data-b="${bind}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
const field = (label, inner, id) => `<div class="field"><label for="${id}">${label}</label>${inner}</div>`;
const showVal = (d, v) => d.unit ? `${d.step ? Math.round(v * 2) / 2 : Math.round(v)}${d.unit}` : `${Math.round(v)}`;
function slider(bind, d, v, label) {
  return `<div class="sl"><label for="${bind}">${label || d.label}</label><output id="o-${bind}">${esc(live(bind, d, v))}</output><input type="range" id="${bind}" data-b="${bind}" min="${d.min}" max="${d.max}" step="${d.step || 1}" value="${v}">${d.ends ? `<small>${d.ends[0]}</small><small>${d.ends[1]}</small>` : ''}</div>`;
}
const PCT = { min: 0, max: 100 }, ODDS = ['Never', 'Rare', 'Normal', 'Often'];
function live(bind, d, v) {
  const p = bind.split('.');
  if (p[1] === 'odds') return ODDS[v]; if (p[1] === 'grown') return v + '%'; if (p[1] === 'women') return v + '% women'; if (p[1] === 'outsiders') return String(v);
  if (p[1] === 'age') { const a = ageRange(U.setup.age[p[2]]); return p[3] === 'min' || p[3] === 'max' ? String(a[p[3] === 'min' ? 0 : 2]) : p[3] === 'vary' ? `${a[0]} to ${a[2]}` : 'around ' + a[1]; }
  if (p[1] === 'body') { const k = p[3], b = BODY[p[2]][k], r = rangeOf(p[2], k, U.setup.body[p[2]][k]); return p[4] === 'vary' ? `${showVal(b, r[0])} to ${showVal(b, r[1])}` : 'average ' + showVal(b, v); }
  return showVal(d, v);
}

// ---------- title and setup ----------
function facade(lit) { let h = ''; for (let f = 10; f >= 1; f--) for (let u = 1; u <= 5; u++) h += `<i class="${lit(f * 100 + u) ? 'lit' : ''}"></i>`; return h; }
function vTitle() {
  const L = U.slots, has = L.auto;
  return `<main class="title"><div class="front" aria-hidden="true">${facade(n => hash(n, 7) < 0.42)}</div><div class="door"><h1>Duckfall</h1><p>Fifty apartments, thin walls, and you’ve just moved in.</p>
  ${has ? btn('continue', `Continue<small>${esc(has.label)}</small>`, '', 'main') : ''}${btn('setup', 'New game', '', has ? '' : 'main')}${btn('saves', 'Saves and import')}${SCENE_EDITOR ? btn('scenes', 'Scene editor') : ''}<p class="fine">Every character is an adult, 21 or older.</p></div></main>`;
}
function vSetup() {
  const s = U.setup, p = s.player;
  const body = g => Object.keys(BODY[g]).map(k => { const d = BODY[g][k], v = s.body[g][k], b = `setup.body.${g}.${k}`; return `<fieldset><legend>${d.label}</legend>${slider(b + '.avg', d, v.avg, 'Average')}${slider(b + '.vary', PCT, v.vary, 'Range')}</fieldset>`; }).join('');
  const odds = l => l.map(q => slider('setup.odds.' + q.id, { min: 0, max: 3 }, s.odds[q.id], `${q.name}<em>${esc(q.blurb)}</em>`)).join('');
  const tabs = [['place', 'Place'], ['you', 'You'], ['others', 'Neighbours']], at = segOf('setup', tabs);
  const parts = {
    place: () => `${field('Country', select('setup.country', Object.entries(COUNTRIES).map(([k, c]) => [k, c.name]), s.country), 'setup.country')}
      ${field('Neighbourhood', select('setup.wealth', Object.entries(WEALTH).map(([k, c]) => [k, c.name]), s.wealth), 'setup.wealth')}
      ${field('Your apartment', select('setup.size', SIZES.slice(0, 4).map(z => [z.id, `${z.name}, ${cash(s, rentFor(s, z.id))} a week`]), s.size), 'setup.size')}
      ${field('Your job', select('setup.job', Object.entries(JOBS).map(([k, j]) => [k, j.name]), s.job), 'setup.job')}<p class="fine">${JOBS[s.job].blurb}</p>`,
    you: () => `${field('Name', `<input id="setup.player.name" data-b="setup.player.name" maxlength="24" value="${esc(p.name)}">`, 'setup.player.name')}
      ${field('Manner', select('setup.player.manner', Object.entries(MANNERS), p.manner), 'setup.player.manner')}${slider('setup.player.age', { min: ADULT, max: 75 }, p.age, 'Age')}${slider('setup.player.dom', { ...PCT, ends: ['Likes being led', 'Likes to lead'] }, p.dom ?? 50, 'Dominance')}${slider('setup.player.sex', { ...PCT, ends: ['Beginner', 'Masterful'] }, p.sex ?? 20, 'Sex skill')}${Object.keys(BODY.m).map(k => slider('setup.player.' + k, BODY.m[k], p[k])).join('')}`,
    others: () => `<p class="fine">Everything here is optional. Open a group to change it.</p>
      ${fold('mix', 'Who lives here', slider('setup.women', { min: 40, max: 85 }, s.women, 'Singles and flatmates') + slider('setup.grown', PCT, s.grown, 'Homes with adult children') + '<p class="fine">Higher means more mothers still live with an adult daughter, so you can meet both. Everyone in the cast is 21 or older, and a parent is at least twenty years older.</p>' + slider('setup.outsiders', { min: 14, max: 50 }, s.outsiders, 'People from outside the building'))}
      ${fold('ages', 'Ages', [['f', 'Women'], ['m', 'Men']].map(([g, t]) => { const a = s.age[g].min != null ? s.age[g] : { min: ageRange(s.age[g])[0], max: ageRange(s.age[g])[2] }; return `<fieldset><legend>${t}</legend>${slider(`setup.age.${g}.min`, AGE, a.min, 'Youngest')}${slider(`setup.age.${g}.max`, AGE, a.max, 'Oldest')}</fieldset>`; }).join('') + '<p class="fine">Everyone who moves in is between these ages. The younger voices turn up more often when the range is young.</p>')}
      ${fold('bf', 'Women’s bodies', body('f'))}${fold('bm', 'Men’s bodies', body('m'))}${fold('of', `Women’s personalities (${WOMEN.length})`, odds(WOMEN))}${fold('om', `Men’s personalities (${MEN.length})`, odds(MEN))}`,
  };
  return `<main class="page">${btn('title', 'Back', '', 'quiet')}<h2>New game</h2>${seg('setup', tabs)}<section>${parts[at]()}</section><div class="stick">${btn('start', 'Move in', '', 'main')}</div></main>`;
}

// ---------- in game ----------
const locName = () => S.loc === 'home' ? `Your apartment, ${S.home}` : S.loc.startsWith('apt:') ? 'Apartment ' + S.loc.slice(4) : PLACES[S.loc].name;
const PLACE_MARK = {
  home: ['#3a1a28', 'Your windows, and everyone else’s.'], lobby: ['#6f3440', 'Letter boxes and stone tables.'], gym: ['#3d2a32', 'Mirrors and rubber mats.'], laundry: ['#3a3340', 'Warm drums, turning.'],
  cafe: ['#4a3028', 'Kopi, toast, and the morning crowd.'], garden: ['#2c3a32', 'Benches under the trees.'], rooftop: ['#243044', 'The city, leaning in.'], bar: ['#3a2430', 'Cold beer and loud tables.'],
  minimart: ['#2c3840', 'Bright aisles and a cold fridge.'], court: ['#2a3330', 'Floodlights and a hoop.'], bikes: ['#33302c', 'Racks, close together.'], parcels: ['#3a3034', 'Lockers and a shut door.'],
  stairs: ['#322830', 'Steps, and a rail worn smooth.'], corridor: ['#342830', 'Doors, shoe racks, one tired light.'], playground: ['#2e3830', 'Sand, swings, an empty slide.'], supper: ['#4a2c24', 'Wok smoke and plastic stools.'], clinic: ['#2c3438', 'Cold chairs and a number ticket.'],
};
const PLACE_DRAW = {
  home: '<rect x="24" y="16" width="70" height="44" fill="#ffd493"/><rect x="36" y="28" width="16" height="14" fill="#3a1a28"/><rect x="64" y="28" width="16" height="14" fill="#3a1a28"/><rect x="210" y="22" width="18" height="18" fill="#ffd493" opacity=".5"/><rect x="240" y="22" width="18" height="18" fill="#3a1a28"/><rect x="270" y="22" width="18" height="18" fill="#ffd493" opacity=".35"/>',
  lobby: '<rect x="20" y="18" width="14" height="18" fill="#ffd493"/><rect x="40" y="18" width="14" height="18" fill="#f8ebe4" opacity=".35"/><rect x="60" y="18" width="14" height="18" fill="#ffd493" opacity=".6"/><rect x="120" y="40" width="70" height="10" rx="2" fill="#f8ebe4" opacity=".3"/><rect x="220" y="24" width="50" height="28" fill="#ff8370" opacity=".45"/>',
  stairs: '<path d="M40 58h40v-12h40v-12h40v-12h40" fill="none" stroke="#ffd493" stroke-width="6"/><path d="M48 20v40" stroke="#f8ebe4" stroke-opacity=".4" stroke-width="3"/>',
  corridor: '<rect x="16" y="14" width="288" height="46" fill="#2a1820"/><rect x="36" y="22" width="28" height="38" fill="#ffd493" opacity=".7"/><rect x="96" y="22" width="28" height="38" fill="#3a1a28"/><rect x="156" y="22" width="28" height="38" fill="#ffd493" opacity=".35"/><rect x="216" y="22" width="28" height="38" fill="#3a1a28"/><circle cx="280" cy="18" r="5" fill="#ffd493"/>',
  playground: '<circle cx="70" cy="40" r="16" fill="none" stroke="#ffd493" stroke-width="4"/><path d="M70 24v32M54 40h32" stroke="#f8ebe4" stroke-opacity=".4"/><path d="M150 52V22h50l-18 30" fill="none" stroke="#ff8370" stroke-width="4"/><rect x="230" y="48" width="60" height="8" fill="#ffd493" opacity=".4"/>',
  supper: '<rect x="30" y="36" width="90" height="16" rx="2" fill="#ff8370" opacity=".7"/><path d="M50 28c8-16 20-16 28 0" fill="none" stroke="#f8ebe4" stroke-opacity=".5" stroke-width="3"/><rect x="160" y="44" width="22" height="10" fill="#ffd493"/><rect x="196" y="44" width="22" height="10" fill="#ffd493" opacity=".6"/><rect x="232" y="44" width="22" height="10" fill="#ffd493" opacity=".35"/>',
  clinic: '<rect x="40" y="16" width="50" height="42" fill="#f8ebe4" opacity=".2"/><path d="M58 28h14M65 21v14" stroke="#ff8370" stroke-width="4"/><rect x="130" y="34" width="28" height="20" fill="#ffd493" opacity=".45"/><rect x="170" y="34" width="28" height="20" fill="#ffd493" opacity=".3"/><rect x="210" y="34" width="28" height="20" fill="#ffd493" opacity=".2"/>',
  rooftop: '<rect x="0" y="48" width="320" height="24" fill="#1a2433"/><rect x="30" y="28" width="16" height="20" fill="#ffd493" opacity=".7"/><rect x="56" y="18" width="16" height="30" fill="#ffd493" opacity=".4"/><rect x="82" y="24" width="16" height="24" fill="#ff8370" opacity=".5"/><circle cx="260" cy="20" r="8" fill="#ffd493"/>',
  cafe: '<rect x="40" y="30" width="70" height="10" fill="#ffd493" opacity=".7"/><rect x="48" y="40" width="8" height="16" fill="#f8ebe4" opacity=".4"/><rect x="94" y="40" width="8" height="16" fill="#f8ebe4" opacity=".4"/><circle cx="200" cy="34" r="12" fill="#ff8370" opacity=".55"/><rect x="230" y="28" width="36" height="22" rx="4" fill="#ffd493" opacity=".4"/>',
  bar: '<rect x="24" y="40" width="180" height="12" fill="#ffd493" opacity=".45"/><rect x="40" y="22" width="10" height="18" fill="#ff8370"/><rect x="60" y="18" width="10" height="22" fill="#f8ebe4" opacity=".4"/><rect x="80" y="24" width="10" height="16" fill="#ff8370" opacity=".6"/><rect x="230" y="28" width="50" height="24" rx="3" fill="#3a1a28"/>',
  garden: '<circle cx="60" cy="36" r="16" fill="#ffd493" opacity=".35"/><circle cx="100" cy="30" r="20" fill="#ffd493" opacity=".25"/><rect x="180" y="42" width="70" height="8" fill="#f8ebe4" opacity=".35"/><rect x="196" y="30" width="8" height="12" fill="#f8ebe4" opacity=".35"/>',
  gym: '<rect x="40" y="24" width="8" height="30" fill="#ffd493"/><rect x="70" y="24" width="8" height="30" fill="#ffd493"/><rect x="40" y="34" width="38" height="8" fill="#ff8370"/><rect x="160" y="18" width="90" height="40" fill="#f8ebe4" opacity=".15"/>',
  laundry: '<circle cx="70" cy="36" r="18" fill="none" stroke="#ffd493" stroke-width="5"/><circle cx="70" cy="36" r="8" fill="#ff8370" opacity=".5"/><circle cx="130" cy="36" r="18" fill="none" stroke="#f8ebe4" stroke-opacity=".35" stroke-width="5"/>',
  minimart: '<rect x="30" y="16" width="120" height="42" fill="#f8ebe4" opacity=".12"/><rect x="42" y="24" width="18" height="26" fill="#ffd493" opacity=".5"/><rect x="68" y="24" width="18" height="26" fill="#ff8370" opacity=".45"/><rect x="94" y="24" width="18" height="26" fill="#ffd493" opacity=".3"/>',
  court: '<rect x="40" y="16" width="160" height="44" fill="none" stroke="#ffd493" stroke-width="3"/><circle cx="120" cy="38" r="10" fill="none" stroke="#ff8370" stroke-width="3"/><path d="M250 20v28" stroke="#f8ebe4" stroke-opacity=".4" stroke-width="3"/>',
  bikes: '<circle cx="70" cy="42" r="14" fill="none" stroke="#ffd493" stroke-width="3"/><circle cx="120" cy="42" r="14" fill="none" stroke="#ffd493" stroke-width="3"/><path d="M70 42l20-18h20l10 18" fill="none" stroke="#f8ebe4" stroke-opacity=".5" stroke-width="3"/>',
  parcels: '<rect x="40" y="16" width="36" height="28" fill="#ffd493" opacity=".45"/><rect x="84" y="16" width="36" height="28" fill="#ffd493" opacity=".3"/><rect x="128" y="16" width="36" height="28" fill="#ff8370" opacity=".4"/><rect x="40" y="48" width="124" height="10" fill="#f8ebe4" opacity=".2"/>',
};
function placeMark(loc) {
  const key = loc === 'home' || String(loc).startsWith('apt:') ? 'home' : loc, m = PLACE_MARK[key]; if (!m) return '';
  const wet = raining(S), rain = wet ? '<path d="M18 6l-7 18M46 2l-7 18M74 8l-7 18M102 0l-7 18M130 6l-7 18M158 2l-7 18M186 8l-7 18M214 0l-7 18M242 6l-7 18M270 2l-7 18M298 8l-7 18" stroke="#d7ecff" stroke-opacity=".75" stroke-width="1.6"/>' : '';
  return `<figure class="place${wet ? ' wet' : ''}" style="--place:${m[0]}"><svg viewBox="0 0 320 72" aria-hidden="true"><rect width="320" height="72" fill="${m[0]}"/>${PLACE_DRAW[key] || ''}${rain}</svg><figcaption>${esc(m[1] + (wet ? ' Rain is coming down.' : ''))}</figcaption></figure>`;
}
function person1(n, a = 'talk') { const p = n.met || S.set.cheats; return `<li><div>${nameBtn(n.id, true)}<span>${p ? esc(P[n.per].name) : 'You haven’t met'}${n.apt ? ', ' + n.apt : ''}</span></div>${btn(a, 'Talk', n.id)}</li>`; }
function vHere() {
  if (S.scene) { const n = S.npcs[S.scene.id]; return `<div class="story scene">${paras([S.scene.pages[S.scene.i]])}</div><div class="acts one">${btn('page', S.scene.i + 1 < S.scene.pages.length ? 'Go on' : 'Close', '', 'main')}</div>`; }
  if (S.sex) return vSex();
  if (S.show) { const n = S.npcs[S.show.id]; return `<h2>${nameBtn(n.id, true)}</h2><div class="story">${paras([...(S.convo ? S.convo.lines : S.text), ...(S.show.at ? [`Across the way there’s a light on in ${n.apt}. It’s ${nm(n)}.`] : []), (S.show.line || (S.show.line = said(SHOW[n.per][S.show.at])))])}</div><div class="acts">${btn('look', 'Look', 'yes', 'main')}${btn('look', 'Look away', 'no')}</div>`; }
  if (S.convo) return vConvo();
  let desc = '', people = '', acts = ''; const pay = `Earns about ${money(baseRent(S.setup) * 0.45 * JOBS[S.setup.job].pay)}`, home = row('go', 'Go home', 'home', 'Back to your apartment');
  if (S.loc === 'home') {
    desc = 'Boxes you still haven’t opened, a good chair, and a window onto everyone else’s windows.'; people = livesHere(S).map(n => person1(n)).join('');
    const j = JOBS[S.setup.job], off = j.weekdays && weekday(S) >= 5 ? 'You’re off at weekends' : `Shifts: ${j.blocks.map(b => BLOCKS[b].toLowerCase()).join(', ')}`;
    acts = row('work', 'Work a shift', '', pay, { tag: TIME, lock: canWork(S) ? '' : off }) + row('pass', 'Let time pass', '', `Skip to ${BLOCKS[(S.block + 1) % 6].toLowerCase()}`, { tag: TIME }) + row('sleep', S.block === 0 ? 'Sleep in' : 'Sleep', '', S.block === 0 ? 'Skip to morning' : 'Skip to early tomorrow', { tag: TIME });
  } else if (S.loc.startsWith('apt:')) {
    const no = +S.loc.slice(4), l = answerDoor(S, no), zz = whoHome(S, no).length; desc = l.length ? 'The door opens.' : zz && S.block === 5 ? 'It’s late. Somebody’s in there, but nobody’s getting up for you.' : zz ? 'You knock. Somebody’s in there, fast asleep by the sound of it.' : 'You knock. Nobody’s in.';
    people = l.map(n => person1(n)).join(''); acts = home;
  } else {
    const l = whoAt(S, S.loc); desc = PLACES[S.loc].desc; people = l.slice(0, 9).map(n => person1(n)).join('') || '<li class="none">Nobody’s here just now.</li>';
    acts = (S.loc === 'gym' ? row('workout', 'Work out', '', 'Builds your muscle tone', { tag: TIME }) : '') + (S.loc === 'bar' && S.setup.job === 'bartender' ? row('work', 'Work a shift', '', pay, { tag: TIME, lock: canWork(S) ? '' : 'Not at this hour' }) : '') + row('pass', 'Stay a while', '', 'See who turns up next', { tag: TIME }) + home;
  }
  const here = S.loc === 'home' || S.loc.startsWith('apt:') ? 'home' : S.loc;
  const keys = Object.keys(PLACES).filter(k => k !== S.loc).sort((a, b) => PLACES[b].open.includes(S.block) - PLACES[a].open.includes(S.block));
  const open = keys.filter(k => PLACES[k].open.includes(S.block)), near = open.filter(k => linked(here, k)), far = open.filter(k => !linked(here, k));
  const closed = keys.filter(k => !PLACES[k].open.includes(S.block)).map(k => PLACES[k].name.toLowerCase());
  const placeBtn = k => btn('go', `${PLACES[k].name}<small>${linked(here, k) ? 'A short walk' : 'Across the block'}</small>`, k);
  const board = S.loc === 'lobby' ? `<h3>Notice board</h3><ul class="list">${S.news.slice(0, 3).map(x => `<li><p>${rich(x.text)}</p><span>${ago(x.t)}</span></li>`).join('') || '<li class="none">Nothing new on the board. The block is quiet, for now.</li>'}</ul>` : '';
  return `<h2>${esc(locName())}</h2>${placeMark(S.loc)}<div class="story">${S.text.length ? paras(S.text) : `<p>${desc}</p>`}</div>${board}${people ? `<h3>Who’s here</h3><ul class="ppl">${people}</ul>` : ''}<h3>What to do</h3>${menu('here', acts)}<h3>Nearby</h3><div class="acts">${near.map(placeBtn).join('')}${S.loc === 'home' || S.loc.startsWith('apt:') || S.did.lift === tick(S) ? '' : ''}${S.did.lift === tick(S) ? '' : btn('lift', 'Ride the lift<small>Bump into someone</small>')}</div>${far.length ? `<h3>Further</h3><div class="acts">${far.map(placeBtn).join('')}</div>` : ''}${closed.length ? `<p class="fine shut">Closed now: ${closed.join(', ')}.</p>` : ''}`;
}
// Tidy a list of rows: what's possible now, with the rest folded away.
const menu = (id, html) => { const l = html.split(/(?=<button class="row1)/), shut = l.filter(r => /^<button class="row1[^>]*disabled>/.test(r)), open = l.filter(r => !shut.includes(r)); return `<div class="rows">${open.join('')}</div>${shut.length ? fold('no-' + id, `Not available yet (${shut.length})`, `<div class="rows">${shut.join('')}</div>`) : ''}`; };
function vSex() {
  const x = S.sex, n = S.npcs[x.id], o = sexMoves(S), of = t => o.filter(m => m.tab === t), rows = l => l.map(m => row('sex', m.label, m.kind + ':' + m.arg, m.hint, { lock: m.lock })).join('');
  const story = `<h2>${nameBtn(n.id, true)}${x.pair ? ` and ${nameBtn(x.pair, true)}` : ''}</h2><div class="story">${tinted(x.text, n.id)}</div><div class="now"><img src="${spriteURL(n, x.wear)}" alt=""><div>${bar('Her arousal', x.partnerAro)}${x.pair && x.pairState ? bar(`${S.npcs[x.pair].first}’s arousal`, x.pairState.aro) : ''}${bar('Your arousal', x.playerAro)}<p class="fine">${esc(undressedDesc(n, x.wear))}</p>${x.pair && x.pairState ? `<p class="fine">${esc(S.npcs[x.pair].first)}: ${esc(undressedDesc(S.npcs[x.pair], x.pairState.wear))}</p>` : ''}${x.orgasms.partner ? `<p class="fine">She’s come ${x.orgasms.partner === 1 ? 'once' : x.orgasms.partner === 2 ? 'twice' : x.orgasms.partner + ' times'}${x.squirts ? ` and squirted ${x.squirts === 1 ? 'once' : x.squirts === 2 ? 'twice' : x.squirts + ' times'}` : ''}${x.orgasms.partner > EUPHORIC ? ', and she’s euphoric' : ''}.</p>` : ''}</div></div>`;
  if (x.done && x.glow) {   // still tangled up together
    const g = x.glow, l = glowMoves(S), lock = againLock(x), grid = t => `<div class="acts pick">${l.filter(m => m.tender === t).map(m => btn('glow', m.label + (m.hint ? `<small>${m.hint}</small>` : ''), m.k)).join('')}</div>`;
    const top = `<h2>${nameBtn(n.id, true)}</h2><div class="story">${tinted(x.text, n.id)}</div><div class="now"><img src="${spriteURL(n, x.wear)}" alt=""><div>${bar('Her arousal', g.her)}${bar('Closeness', g.close)}${bar('Your strength', g.ready)}<p class="fine">${n.knowSpot ? `Her weak spot: ${TOUCH[weakSpot(n)].toLowerCase()}.` : 'Tender things bring her closer. The rest wakes her up.'}</p></div></div>`;
    if (g.pounce) return `${top}<h3>She’s pounced on you</h3><div class="rows">${row('glowpick', 'Let her', 'let', 'Another round, with her in charge', { cls: 'warm' })}${row('glowpick', 'Fight for the lead', 'fight', 'Another round, once you’ve settled who’s in charge', { cls: 'warm' })}${row('glowpick', 'Not yet', 'off', 'She’ll settle down again')}</div>`;
    if (g.over === 'ask') return `${top}<div class="acts">${btn('glowpick', YES_LABEL[g.ask], 'yes', 'main')}${btn('glowpick', 'Not now', 'no')}</div>`;
    if (g.over) return `${top}<div class="acts one">${g.over === 'cuddle' ? btn('glowend', 'Let her sleep', 'cuddle', 'main') : btn('glowend', 'Get dressed', 'up', 'main')}</div>`;
    return `${top}<h3>Be tender</h3>${grid(true)}<h3>Wake her up</h3>${grid(false)}<div class="rows">${row('glowpick', 'Go another round', 'again', x.again ? 'She’s asking for it' : 'She’s ready, and so are you', { cls: 'warm', lock })}${row('glowend', x.spot ? 'Stay like this a while' : 'Just cuddle', 'cuddle', 'Hold her until she drifts off', {})}</div><div class="end"><span>Still tangled up together</span>${btn('glowend', 'Get up', 'up')}</div>`;
  }
  if (x.done) return `${story}${x.again ? `<div class="acts">${btn('again', 'Go another round', '', 'main')}${btn('endsex', 'That’s enough for now')}</div>` : `<div class="acts one">${btn('endsex', 'Go on', '', 'main')}</div>`}`;
  if (x.edge) return `${story}<h3>You’re about to come</h3><div class="rows">${rows(of('edge'))}</div><div class="end"><span>${posNow(x)}</span>${btn('endsex', 'Stop here')}</div>`;
  if (x.mount) return `${story}<h3>${x.mount.boss ? 'She isn’t asking' : 'She wants you inside her'}</h3><div class="rows">${o.map(m => row('sex', m.label, m.kind + ':' + m.arg, m.hint, { cls: m.arg === 'let' ? 'warm' : '' })).join('')}</div><div class="end"><span>${x.mount.boss ? 'Resisting can fail. Stop always works' : 'She’ll stop the moment you say so'}</span>${btn('endsex', 'Stop')}</div>`;
  if (x.fight) return `${story}<h3>Who’s in charge?</h3><p class="fine">You ${x.fight.you}, ${x.fight.pair ? 'them' : 'her'} ${x.fight.her}. First to two. ${esc(x.fight.tell || (STANCE[x.fight.stance] || {}).tell || '')}</p><div class="rows">${rows(of('fight'))}</div><div class="end"><span>${x.fight.pair ? 'They’ll stop the moment you say so' : 'She’ll stop the moment you say so'}</span>${btn('endsex', 'Stop')}</div>`;
  if (x.claim) return `${story}<h3>You’re in charge. What do you want?</h3><div class="rows">${rows(of('claim'))}</div><div class="end"><span>${posNow(x)}</span>${btn('endsex', 'Stop here')}</div>`;
  const tabs = [['touch', 'Touch'], ['clothes', 'Clothes'], ['pos', 'Position'], ['more', 'More']], at = segOf('sex', tabs), surfs = SURFACES[x.place], sf = surfs.includes(U.surf) ? U.surf : x.surf;
  const part = p => { const who = U.aimWho && x.pair ? U.aimWho : (p.who || x.id), cur = p.list.find(a => a.act === p.now && (!a.who || a.who === (p.who || x.id))), held = x.held === p.part, open = U.part === p.part, list = p.list.filter(a => !a.who || ((a.act === 'none' || a.act === 'stroke') ? a.who === (p.who || x.id) : a.who === who)); return `<button class="row1 part ${open ? 'open' : ''}" data-a="part" data-v="${p.part}" aria-expanded="${open}"><span><small>${PARTS[p.part]}${x.pair && p.who ? ' · ' + esc(S.npcs[p.who].first) : ''}</small><b>${held && p.now === 'hold' ? 'Held in hers' : cur ? cur.label : 'Rest'}</b></span><em>${open ? 'Close' : 'Change'}</em></button>${open ? `<div class="acts pick">${x.pair ? [x.id, x.pair].map(id => btn('aim', S.npcs[id].first, id, id === who ? 'on' : '')).join('') : ''}${p.part === 'cock' && cockOut(x) ? of('condom').map(m => btn('sex', `${m.label}<small>${m.hint}</small>`, m.kind + ':' + m.arg, 'warm')).join('') : ''}${list.map(a => `<button data-a="act" data-v="${p.part}:${a.act}${a.who ? ':' + a.who : ''}" class="${a.act === p.now && (!a.who || a.who === (p.who || x.id)) ? 'on' : ''}" ${a.lock ? 'disabled' : ''}>${a.label}${a.lock ? `<small>${a.lock}</small>` : ''}</button>`).join('')}</div>` : ''}`; };
  const role = U.role || POS[x.pos].role;
  const parts = {
    touch: () => `<div class="rows">${sexParts(S).map(part).join('')}</div>${isIn(x) && x.taken && !U.part ? '<p class="fine">She’s setting the pace.</p>' : isIn(x) && !U.part ? `<h3>How you move</h3><div class="acts pick">${Object.entries(PACES).map(([k, v]) => btn('pace', v[0] + (n.knowStroke && FAVE[n.per] === k ? '<small>Her favourite</small>' : ''), k, k === (x.pace || 'deep') ? 'on' : '')).join('')}</div>` : ''}${U.part ? '' : `<div class="go">${btn('sex', 'Go on', 'go:', 'main')}</div>`}`,
    clothes: () => `<h3>${x.pair ? 'Them' : 'Her'}: ${x.pair ? esc(S.npcs[x.id].first) + ' and ' + esc(S.npcs[x.pair].first) : wearText(x.wear)}</h3><div class="rows">${rows(of('her')) || '<p class="fine">There’s nothing left to take off.</p>'}</div><h3>You: ${andList([x.you.top, x.you.bottom].filter(on).map(i => i.n)) || 'nothing'}</h3><div class="rows">${rows(of('you')) || '<p class="fine">There’s nothing left to take off.</p>'}</div>`,
    pos: () => `<p class="fine">${posNow(x)}</p><div class="tabs">${surfs.map(k => btn('surf', surfWords(x.place, k).name, k, k === sf ? 'on' : '')).join('')}</div>${x.pair ? '' : `<div class="seg">${[['top', 'As a top'], ['bottom', 'As a bottom']].map(([k, t]) => btn('role', t, k, k === role ? 'on' : '')).join('')}</div>`}<div class="rows">${rows(of('pos').filter(m => m.arg.endsWith('.' + sf) && (x.pair ? POS[m.arg.split('.')[0]].pair : !POS[m.arg.split('.')[0]].pair && POS[m.arg.split('.')[0]].role === role)))}</div>`,
    more: () => `${menu('sex', rows(of('condom')) + rows(of('more')))}<p class="fine">${x.condom === null ? x.strict ? 'She won’t have you back inside without a new condom.' : 'You haven’t talked about a condom yet.' : x.condom ? 'Using a condom.' : x.hidden ? 'No condom, and she doesn’t know.' : x.barred ? 'She won’t have you inside her without a condom.' : 'No condom.'} At 100 you can resist or finish.</p>`,
  };
  return `${story}${pliable(S, n) ? `<p class="fine">${PLIABLE}</p>` : x.taken ? `<p class="fine">She’s got you inside her, and she isn’t letting go. ${x.taken.loose ? 'You’ve loosened her once. Get free again and she’s off you.' : 'It takes two clean tries to get her off.'} Stop always works.</p>${fold('break', 'Try to get free', `<div class="rows">${rows(of('break'))}</div>`)}` : x.lead ? `<p class="fine">${x.lead === 'you' ? 'You’re in charge for now.' : 'She’s in charge for now.'}</p>` : ''}${pleaOpen(S) ? `<div class="acts one plea">${btn('sex', `Do what she wants<small>${x.plea.label}</small>`, 'plea:', 'main')}</div>` : ''}${seg('sex', tabs)}${parts[at]()}<div class="end"><span>${posNow(x)}</span>${btn('endsex', 'Stop here')}</div>`;
}
const crowd = (S, n) => { const k = onlookers(S, n).length; return S.convo.where !== 'place' ? 'If she’ll risk it' : !k ? 'Nobody else is here right now' : `${k} other ${k === 1 ? 'person is' : 'people are'} here. She’d have to be bold`; };
const portrait = n => { const w = outfitFor(S, n); return `<figure class="look"><img src="${spriteURL(n, w)}" alt=""><figcaption>${esc(spriteDesc(n, w))}</figcaption></figure>`; };
const PLIABLE = 'She’s pliable, and happy to let you lead.';
const lightRow = (S, n) => row('do', 'Touch her lightly', 'light', n.knowMaso && repressed(n) ? pliable(S, n) ? 'She’s putty in your hands' : n.aro >= YIELDS ? 'She’s worked up enough for it to undo her' : 'It would undo her, if she were more worked up' : 'Barely a touch. It affects some more than others', { cls: 'warm', lock: n.noDay >= S.day ? 'She’s said no for today' : '' });
const YES_LABEL = { fwb: 'Be her sex friend', gf: 'Be her boyfriend', fi: 'Say yes', wed: 'Marry her' }, ASK_LABEL = { fwb: 'To be your sex friend', gf: 'To be your girlfriend', fi: 'To marry you', wed: 'To get married now' };
const opener = (key, title, hint, body, warm) => `<button class="row1 ${warm ? 'warm' : ''} ${U.fold === key ? 'open' : ''}" data-a="unfold" data-v="${key}" aria-expanded="${U.fold === key}"><span><b>${title}</b><small>${hint}</small></span><em>${U.fold === key ? 'Close' : 'Choose'}</em></button>${U.fold === key ? `<div class="acts pick">${body}</div>` : ''}`;
function dearRow(S, n) { const l = dearOnes(S, n); return l.length && n.noDay < S.day ? opener('dear', 'Be close to her', isYours(n) ? 'The things you do because she’s yours' : 'As friends go', l.map(o => `<button data-a="dear" data-v="${o.k}" ${o.lock ? 'disabled' : ''}>${o.label}${o.lock ? `<small>${o.lock}</small>` : o.time ? `<small>${TIME}</small>` : ''}</button>`).join(''), true) : ''; }
function beRow(S, n) { const l = canAsk(n); if (!l.length || (!n.kissed && !n.us)) return ''; const lock = n.noDay >= S.day ? 'She’s said no for today' : S.did['q' + n.id] ? 'You’ve asked her today' : ''; return lock ? row('do', 'Ask her…', 'be', '', { lock }) : opener('be', 'Ask her…', 'If she feels the same', l.map(k => btn('be', ASK_LABEL[k], k)).join('')); }
const TOOSHY = 'She’s too embarrassed to carry on here. Try somewhere more private';
function inviteRow(S, n) {   // where to take her
  const lock = n.noDay >= S.day ? 'She’s said no for today' : ''; if (lock) return row('do', 'Go somewhere with her', 'lead', '', { lock });
  return `<button class="row1 ${U.lead ? 'open' : ''}" data-a="leads" aria-expanded="${!!U.lead}"><span><b>Go somewhere with her</b><small>Your place, hers, or a quiet corner</small></span><em>${U.lead ? 'Close' : 'Choose'}</em></button>${U.lead ? `<div class="acts pick">${invites(S, n).map(o => `<button data-a="lead" data-v="${o.k}" ${o.lock ? 'disabled' : ''}>${o.label}<small>${o.hint}</small></button>`).join('')}</div>` : ''}`;
}
function pressRow(S, n) {
  const lock = n.noDay >= S.day ? 'She’s said no for today' : halted(S) ? TOOSHY : '', hint = 'She feels how hard you are, through both your clothes. If she doesn’t want it, she’ll slap you'; if (lock) return row('do', 'Press your cock against her', 'press', hint, { cls: 'warm', lock });
  return `<button class="row1 warm ${U.press ? 'open' : ''}" data-a="presses" aria-expanded="${!!U.press}"><span><b>Press your cock against her</b><small>${hint}</small></span><em>${U.press ? 'Close' : 'Choose'}</em></button>${U.press ? `<div class="acts pick">${btn('press', `${pressLabel(S, n, 'back')}<small>You stand behind her. She feels your cock on her ass</small>`, 'back')}${btn('press', `${pressLabel(S, n, 'front')}<small>You face her. She feels your cock against her stomach</small>`, 'front')}</div>` : ''}`;
}
function gropeRow(S, n) {   // one row that opens into where
  const said = n.noDay >= S.day, lock = said ? 'She’s said no for today' : halted(S) ? TOOSHY : S.did['r' + n.id] ? 'She wasn’t in the mood today' : '', k = onlookers(S, n).length, him = himHere(S, n), hint = him ? `${him.first} is right here. She’d have to want it badly` : isPrivate(S, n) ? 'If she’s in the mood' : !k ? `If she’s in the mood. ${S.convo.where === 'lift' ? 'The doors could open' : 'Somebody could come in'}` : k ? `If she’s in the mood. ${k} other ${k === 1 ? 'person' : 'people'} could see` : '';
  if (lock) return row('do', 'Grope her', 'grope', hint, { cls: 'warm', lock });
  return `<button class="row1 warm ${U.grope ? 'open' : ''}" data-a="gropes" aria-expanded="${!!U.grope}"><span><b>Grope her</b><small>${hint}</small></span><em>${U.grope ? 'Close' : 'Choose'}</em></button>${U.grope ? `<div class="acts pick">${Object.keys(GROPES).map(g => g === 'spank' && noSmack(n) ? `<button disabled>${touchLabel(S, n, g)}<small>She doesn’t like it</small></button>` : btn('grope', touchLabel(S, n, g), g)).join('')}</div>` : ''}`;
}
function vConvo() {
  const c = S.convo, n = S.npcs[c.id], f = n.g === 'f', on = c.beats > 0, priv = isPrivate(S, n), said = n.noDay >= S.day, q = withPartner(S, n) && partnerOf(S, n), him = himHere(S, n);
  const no = 'She’s said no for today', tabs = f ? [['chat', 'Chat'], ['romance', 'Romance'], ['do', 'Actions']] : [['chat', 'Chat'], ['do', 'Actions']], at = segOf('convo', tabs);
  const lists = {
    chat: () => `<div class="topics"><p><b>Talk about</b><small>Builds trust, more if it’s a favourite</small></p>${c.topics.map(t => btn('topic', cap(TOPICS[t][0].replace('the ', '')), t)).join('')}</div>` + row('do', `Ask about ${them(n)}`, 'ask', `Learn about ${hers(n)} life, week and tastes`) + row('do', 'Ask for gossip', 'gossip', 'Learn about somebody else') + (n.phone ? '' : row('do', `Ask for ${hers(n)} number`, 'number', `Message ${them(n)} and invite ${them(n)} over`)),
    romance: () => dearRow(S, n) + row('do', 'Compliment her', 'compliment', 'Safe, with a little attraction') + row('do', 'Flirt', 'flirt', 'More attraction and arousal, but she may not like it', { lock: said && no })
      + `<button class="row1 warm ${U.ogle ? 'open' : ''}" data-a="ogles" aria-expanded="${!!U.ogle}"><span><b>Ogle her</b><small>Look at her body</small></span><em>${U.ogle ? 'Close' : 'Choose'}</em></button>${U.ogle ? `<div class="acts pick">${btn('ogle', 'Her chest', 'chest')}${btn('ogle', 'Her ass', 'ass')}${btn('ogle', 'Her legs', 'legs')}</div>` : ''}`
      + lightRow(S, n)
      + (tightSpot(S) ? pressRow(S, n) : '')
      + row('do', 'Move closer', 'close', him ? `If she’ll risk it with ${him.first} right there` : nook(S, n) ? 'If she’s in the mood. Someone could walk in' : 'If she’s in the mood', { cls: 'warm', lock: said ? no : halted(S) ? TOOSHY : S.did['c' + n.id] ? 'She wasn’t in the mood today' : him ? '' : !priv && !nook(S, n) && !willing(S, n) ? 'Too many eyes. Try the lift, or a quiet corner with nobody else around' : '' })
      + row('do', 'Kiss her', 'kiss', n.att < 20 ? 'She hardly knows you, and most women would say no' : 'If she wants to', { cls: 'warm', lock: said ? no : him && !outOfSight(S, n) && !dozing(S, him) ? `${him.first} would see` : '' })
      + gropeRow(S, n)
      + (spotOf(S) ? row('do', 'Ask her for it, right here', 'here', crowd(S, n), { cls: 'warm', lock: said ? no : n.kissed ? '' : 'You haven’t kissed yet' }) : '')
      + inviteRow(S, n)
      + row('do', 'Ask her to bed', 'bed', 'If she wants to', { cls: 'warm', tag: TIME, lock: said ? no : !n.kissed ? 'You haven’t kissed yet' : !priv ? 'You need to be alone somewhere private' : '' }) + (typeof threeRow === 'function' ? threeRow(S, n) : '') + beRow(S, n),
    do: () => row('do', 'Spend time together', 'hang', f ? 'Builds trust and attraction' : 'Builds trust', { tag: TIME }) + row('do', 'Offer a hand', 'favour', 'Builds trust and earns a little money', { tag: TIME, lock: S.did['f' + n.id] && 'You’ve already helped today' })
      + row('do', f ? 'Give a gift' : 'Buy a round', 'gift', f ? 'Builds trust and attraction' : 'Builds trust', { tag: money(giftCost(S)), lock: S.did['g' + n.id] && 'Once a day is plenty' }) + (f ? inviteRow(S, n) : '') + (n.us ? opener('endit', 'End things with her', `She’s your ${KINDS[n.us.kind]}`, btn('do', 'Yes, end it', 'endit')) : ''),
  };
  const meters = () => `<div class="now"><img src="${spriteURL(n, outfitFor(S, n))}" alt=""><div>${bar('Her arousal', c.play >= LINGER ? n.aro / MELTS * 100 : Math.min(97, n.aro))}${him ? bar(`${him.first}’s suspicion`, eyes(S, n).sus) : priv ? '' : bar('Her embarrassment', c.shy || 0)}${bar('Your arousal', c.you || 0)}<p class="fine">${him ? `${him.first} is ${dozing(S, him) ? 'asleep next door' : { busy: 'busy with something else', look: 'looking your way', gone: 'out of sight for a moment' }[eyes(S, n).at]}.` : pliable(S, n) ? PLIABLE : n.knowSpot ? `Her weak spot: ${TOUCH[weakSpot(n)].toLowerCase()}.` : 'She has a weak spot. Find it.'}</p></div></div>`;
  const near = () => {   // your moves, ways to steady things, and ways out
    const no = k => him && UNSEEN.includes(k) && !outOfSight(S, n) && !dozing(S, him) ? 'He’d see' : c.pinned === k ? 'She’s got your wrist' : k === 'under' && !eager(S, n) ? 'Not yet' : k === 'spank' && noSmack(n) ? 'She doesn’t like it' : '', note = k => n.knowSpot && weakSpot(n) === k ? 'Her weak spot' : c.last === k && c.rep >= 2 ? 'She’s used to it' : '';
    const ways = underWays(S, n), underBtns = ways.map(o => `<button data-a="do" data-v="under:${o.k}" ${no('under') ? 'disabled' : ''}><span>${o.label}</span><small>${no('under') || o.hint}</small></button>`).join('');
    const go = halted(S) ? `<p class="fine">${TOOSHY}.</p>` : `<div class="acts pick">${Object.keys(TOUCH).flatMap(k => k === 'press' ? [['press', pressLabel(S, n, 'back'), 'press', 'back'], ['press', pressLabel(S, n, 'front'), 'press', 'front']] : k === 'under' ? [] : [[k, touchLabel(S, n, k), GROPES[k] ? 'grope' : 'do', k]]).map(([k, t, a, v]) => `<button data-a="${a}" data-v="${v}" ${no(k) ? 'disabled' : ''}>${t}${no(k) || note(k) ? `<small>${no(k) || note(k)}</small>` : ''}</button>`).join('')}${underBtns}${c.play && (n.aro >= 45 || n.us) ? btn('do', 'Let her do it<small>She takes over for a moment</small>', 'yield') : ''}</div>`, calm = steadies(S, n);
    return `<h3>Your move</h3>${go}${calm.length ? `<h3>Steady</h3><div class="acts pick">${calm.map(k => btn('steady', `${STEADY[k][0]}<small>${STEADY[k][1]}</small>`, k)).join('')}</div>` : ''}<div class="rows">${him ? row('do', 'Slip away with her', 'more', 'She’ll need an excuse', { cls: 'warm' }) : row('do', 'Take it further', 'more', priv ? 'If she wants to' : 'If she’ll risk it here', { cls: 'warm', lock: n.kissed ? '' : 'You haven’t kissed yet' })}${inviteRow(S, n)}</div><div class="end"><span>${c.play ? 'This can go on for as long as she lets it' : `Time for ${c.beats} more ${c.beats === 1 ? 'choice' : 'choices'}`}</span>${btn('do', 'Step back', 'back')}</div>`;
  }, close = c.near && on && !c.ask && !c.offer && !c.more || c.brink || c.adv || c.quiz;
  const m = f ? ['att', 'tr', 'aro'] : ['tr'], YES = { kiss: 'Kiss her', close: 'Move closer', sex: 'Yes', toilet: 'Follow her', lift: 'Get in the lift', home: 'Take her home', hers: 'Go home with her', ...YES_LABEL };
  const body = c.tale ? `<h3>She’s waiting for an answer</h3><div class="rows">${c.tale.choices.map(o => row('tale', o.label, o.k, o.hint, { cls: o.k === 'want' || o.k === 'cover' ? 'warm' : '' })).join('')}</div>` : c.adv ? `<div class="rows">${row('adv', c.adv.love ? 'Let her' : 'Let her have you', 'let', 'She does what she likes', { cls: 'warm' })}${row('adv', 'Give as good as you get', 'give', 'Get your hands on her too', { cls: 'warm' })}${row('adv', 'Stop her', 'stop', 'She’ll stop straight away')}</div>` : c.brink ? `<h3>You’re about to come</h3><div class="rows">${row('brink', 'Hold back', 'hold', 'She’ll cool off a little')}${row('brink', 'Let go', 'let', 'Right here, in your clothes')}</div>` : c.quiz ? `<h3>${himHere(S, n) ? partnerOf(S, n).first : 'He'} is waiting for an answer</h3><div class="rows">${quizMoves(S, n).map(([k, t, hint]) => row('quiz', t, k, hint, { cls: k === 'more' ? 'warm' : '' })).join('')}</div>` : c.ask && c.force ? `<div class="rows">${row('asked', 'Let her', 'yes', 'She takes the lead', { cls: 'warm' })}${row('asked', 'Fight back', 'push', c.ask === 'kiss' ? 'Try to get there first' : 'Wrestle for who’s in charge. Win, and you choose', { cls: 'warm' })}${row('asked', 'Stop her', 'no', 'She’ll stop straight away')}</div>` : c.ask ? `<div class="acts">${btn('asked', c.follow ? `Follow her<small>To ${TO[c.ask]}</small>` : YES[c.ask] || `Go to ${TO[c.ask]}`, 'yes', 'main')}${btn('asked', c.follow ? 'Let her go' : 'Not now', 'no')}</div>` : c.offer ? `<div class="acts">${btn('do', 'Yes', 'yes', 'main')}${btn('do', 'Not tonight', 'no')}</div>` : c.more ? `<div class="acts">${btn('do', 'Take it further<small>If she wants to</small>', 'more', 'main')}${btn('do', 'Leave it at a kiss', 'less')}</div>` : on && c.near ? near() : on ? `${seg('convo', tabs)}${menu(at, lists[at]())}<div class="end"><span>Time for ${c.beats} more ${c.beats === 1 ? 'choice' : 'choices'}</span>${btn('do', 'Say goodbye', 'bye')}</div>` : `<div class="acts one">${btn('do', 'Say goodbye', 'bye', 'main')}</div>`;
  return `<h2>${nameBtn(n.id, true)}</h2><p class="fine">${esc(P[n.per].name)}${n.us ? `, your ${KINDS[n.us.kind]}` : ''}${n.rel && (n.knowRel || S.set.cheats) ? `, ${n.rel.kind === 'married' ? 'married to' : 'dating'} ${nameBtn(n.rel.id)}${isOpen(n) ? ', open' : ''}` : ''}${q ? `. ${nameBtn(q.id)} is ${dozing(S, q) ? 'asleep next door' : 'here too'}.` : c.where === 'apt' && familyIn(S, n) ? `. ${cap(hers(n))} family is home.` : ''}${S.guest2 && S.npcs[S.guest2] && S.guest2 !== n.id ? `. ${nameBtn(S.guest2, true)} is here too.` : ''}</p>${f && !close ? portrait(n) : ''}
  <div class="story">${c.mini || close ? tinted(c.lines, n.id) : paras(c.lines)}</div>${close ? meters() : `<div class="hints">${m.map(k => S.set.numbers ? meter(n, k) : `<p><b>${MET[k]}</b>${esc(hint(n, k))}</p>`).join('')}</div>`}${body}`;
}
const MET = { att: 'Attraction', tr: 'Trust', aro: 'Arousal', loy: 'Loyalty', sus: 'Suspicion', lib: 'Libido', exhib: 'Exhibitionist', voy: 'Voyeur', maso: 'Masochist', dom: 'Dominance' };
const bar = (name, v) => `<div class="mt"><span>${name}</span><b>${Math.round(v)}</b><i style="width:${clamp(v, 0, 100)}%"></i></div>`;
const meter = (n, k) => bar(MET[k], n[k]);

function vBuilding() {
  const pos = positions(S), lit = {}; for (const n of Object.values(S.npcs)) { const p = pos[n.id]; if (p.k === 'home' && !p.asleep) lit[p.apt] = 1; } if (S.loc === 'home') lit[S.home] = 1;
  let g = ''; for (let f = 10; f >= 1; f--) { g += `<span>${f}</span>`; for (let u = 1; u <= 5; u++) { const no = f * 100 + u; g += `<button class="${lit[no] ? 'lit' : ''} ${no === S.home ? 'you' : ''} ${no === U.apt ? 'sel' : ''}" data-a="apt" data-v="${no}" aria-label="Apartment ${no}${lit[no] ? ', lights on' : ''}">${no === S.home ? 'You' : no}</button>`; } }
  const a = S.apts.find(x => x.no === U.apt);
  const info = !a ? '<p class="fine">Lit windows have somebody awake inside. Tap one.</p>' : `<h3>${a.no}, ${SIZES[a.size].name.toLowerCase()}</h3>${a.you ? '<p>This one’s yours.</p>' + btn('go', 'Go home', 'home') : `<p>${a.res.length ? 'On the letterbox: ' + a.res.map(i => nameBtn(i, true)).join(', ') : 'Nobody lives here at the moment.'}</p>${btn('knock', 'Knock', a.no, 'main')}`}`;
  return `<h2>The building</h2><div class="house">${g}</div><div class="aptinfo">${info}</div><h3>Ways through the block</h3><div class="acts">${['corridor', 'stairs', 'lobby', 'playground', 'supper', 'clinic'].filter(k => PLACES[k].open.includes(S.block)).map(k => btn('go', `${PLACES[k].name}<small>${linked(S.loc === 'home' || S.loc.startsWith('apt:') ? 'home' : S.loc, k) ? 'A short walk' : 'Across the block'}</small>`, k)).join('')}</div>`;
}
function ago(t) { const d = S.day - Math.floor(t / 6); const b = BLOCKS[t % 6].toLowerCase(); return d === 0 ? b : d === 1 ? 'yesterday, ' + b : `${d} days ago`; }
const _nude = {};
function lowNude(n, w) {
  const key = JSON.stringify([n.id, n.skin, n.hair, n.cut, n.hairStyle, n.clothColor, n.pubic, n.bust, w]);
  if (_nude[key]) return _nude[key];
  const full = createSprite(n, w), c = document.createElement('canvas');
  c.width = Math.max(16, Math.round(full.width / 2)); c.height = Math.max(24, Math.round(full.height / 2));
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(full, 0, 0, c.width, c.height);
  return _nude[key] = c.toDataURL();
}
function textPic(n, w) { return `<img class="nude" src="${lowNude(n, w)}" alt="Photo from ${esc(n.first)}">`; }
const inThread = (x, id) => x.from === 'you' ? x.to === id : x.from === id && (!x.to || x.to === 'you');
function vThread(id) {
  const n = S.npcs[id]; if (!n) return vPhoneList();
  const lines = S.msgs.map((x, i) => ({ x, i })).filter(({ x }) => inThread(x, id)).reverse();
  const body = lines.map(({ x, i }) => `<li class="msg ${x.from === 'you' ? 'mine' : ''} ${x.unread ? 'new' : ''}"><div>${x.from === 'you' ? 'You' : nameBtn(x.from)}<span>${ago(x.t)}</span></div><p>${esc(x.text)}</p>${x.pic && n.g === 'f' ? textPic(n, x.pic) : ''}${x.invite && x.t === tick(S) ? btn('accept', 'Go over', i, 'main') : ''}</li>`).join('');
  const send = (tone, label, hint) => row('text', label, id + ':' + tone, hint, { cls: tone === 'friendly' ? '' : 'warm', lock: textLock(S, n, tone) });
  const who = n.g === 'f' ? 'she is' : 'he is';
  return `<h2>${esc(n.first)}</h2>${btn('thread', 'Back to messages', '', 'quiet')}<ul class="list thread">${body || '<li class="none">No texts yet.</li>'}</ul><div class="rows">${send('friendly', 'Send a friendly text', `Asks how ${who}`)}${n.g === 'f' ? send('flirty', 'Send a flirty text', 'She answers in her own way') + send('sexual', 'Send a sexual text', 'She can say yes, or no') + send('nude', 'Ask for a nude', 'She sends one only if she wants to') : ''}</div>`;
}
function vPhoneList() {
  const ids = [...new Set(S.msgs.map(x => x.from === 'you' ? x.to : x.from).filter(id => id && id !== 'you'))];
  const m = ids.map(id => { const last = S.msgs.find(x => x.from === id || x.to === id), unread = S.msgs.some(x => x.from === id && x.unread); return `<li class="msg ${unread ? 'new' : ''}"><div>${nameBtn(id)}<span>${last ? ago(last.t) : ''}</span></div><p>${esc(last ? last.text : '')}</p>${btn('thread', 'Open', id)}</li>`; }).join('');
  return `<ul class="list">${m || '<li class="none">No messages yet. Get a few numbers first.</li>'}</ul>`;
}
function vPhone() {
  const c = Object.values(S.npcs).filter(n => n.phone);
  const tabs = [['msg', 'Messages'], ['con', 'Contacts'], ['news', 'Building news']], at = segOf('phone', tabs);
  if (U.thread && at === 'msg') return vThread(U.thread);
  return `<h2>Phone</h2>${seg('phone', tabs)}${at === 'msg' ? vPhoneList() : at === 'con' ? `<ul class="ppl">${c.map(n => { const p = positions(S)[n.id], known = n.knowRoutine || S.set.cheats, go = known && p && p.k === 'place' && PLACES[p.id] && PLACES[p.id].open.includes(S.block); return `<li><div>${nameBtn(n.id, true)}<span>${known ? esc(cap(whereText(S, n))) : 'You don’t know their routine'}</span></div>${btn('thread', 'Text', n.id)}${go ? btn('go', 'Go there', p.id) : ''}${btn('invite', 'Invite over', n.id)}</li>`; }).join('') || '<li class="none">Nobody yet. Ask for a number while you’re chatting.</li>'}</ul>` : `<ul class="list">${S.news.map(x => `<li><p>${rich(x.text)}</p><span>${ago(x.t)}</span></li>`).join('') || '<li class="none">All quiet. It won’t last.</li>'}</ul>`}`;
}
function vPeople() {
  const all = Object.values(S.npcs), q = U.find.trim().toLowerCase(), show = U.who || 'met';
  const l = all.filter(n => (show === 'all' || (show === 'met' ? n.met : show === 'f' ? n.g === 'f' : show === 'm' ? n.g === 'm' : show === 'main' ? !!n.main : !n.apt)) && (!q || (fullName(n) + ' ' + (n.apt || '') + ' ' + (n.met || S.set.cheats ? P[n.per].name : '')).toLowerCase().includes(q))).sort((a, b) => (a.apt || 9999) - (b.apt || 9999) || a.first.localeCompare(b.first));
  return `<h2>People</h2><input id="find" data-b="find" type="search" placeholder="Name or apartment" aria-label="Search people" value="${esc(U.find)}"><div class="tabs">${[['met', 'Met'], ['all', 'Everyone'], ['f', 'Women'], ['m', 'Men'], ['out', 'From outside'], ...(S.set.cheats ? [['main', 'Main']] : [])].map(([k, t]) => btn('who', t, k, k === show ? 'on' : '')).join('')}</div>
  <ul class="ppl">${l.map(n => `<li><div>${nameBtn(n.id, true)}<span>${n.met || S.set.cheats ? `${esc(P[n.per].name)}, ${n.age}${n.main && S.set.cheats ? ', main' : ''}${n.us ? `, your ${KINDS[n.us.kind]}` : ''}` : 'You haven’t met'}</span></div><span>${n.apt || 'Visitor'}</span></li>`).join('') || '<li class="none">Nobody to show. Go and say hello to someone.</li>'}</ul>`;
}
function toggle(bind, label, on, sub) { return `<label class="tg"><input type="checkbox" id="${bind}" data-b="${bind}" ${on ? 'checked' : ''}><span>${label}<small>${sub}</small></span></label>`; }
const lookFields = n => { const b = 'n.' + n.id + '.', f = n.g === 'f'; return slider(b + 'age', { min: ageLimits(S, n)[0], max: ageLimits(S, n)[1] }, n.age, 'Age') + Object.keys(BODY[n.g]).map(x => slider(b + x, BODY[n.g][x], n[x])).join('') + (f ? slider(b + 'squirt', { ...PCT, ends: ['Never', `Squirts from ${SQUIRTER}`] }, n.squirt, 'Squirting') : '') + field('Hair colour', select(b + 'hair', opts([...HAIR.dark, ...HAIR.mixed, 'silver', 'greying', 'white', 'dyed pink', 'dyed blue'], n.hair), n.hair), b + 'hair') + field('Hairstyle', select(b + 'cut', opts(CUT[n.g], n.cut), n.cut), b + 'cut') + field('Eyes', select(b + 'eyes', opts([...EYES.dark, ...EYES.mixed], n.eyes), n.eyes), b + 'eyes') + field('Skin', select(b + 'skin', opts(['fair', 'freckled', 'light', 'olive', 'light tan', 'tan', 'warm brown', 'brown', 'deep brown', 'dark brown'], n.skin), n.skin), b + 'skin'); };
function mainCheat() {
  const mains = Object.values(S.npcs).filter(n => n.main).sort((a, b) => a.first.localeCompare(b.first));
  if (!mains.length) return '<h3>Main characters</h3><p class="fine">No main characters in this building. They appear when their personality is allowed at the start.</p>';
  return `<h3>Main characters</h3><p class="fine">These five carry the long story. Open a sheet, or edit their body below.</p><ul class="ppl">${mains.map(n => `<li><div>${nameBtn(n.id, true)}<span>${esc(P[n.per].name)}, ${n.age}, apartment ${n.apt || '—'}${n.rel ? ', married' : ''}</span></div>${btn('sheet', 'Sheet', n.id)}</li>`).join('')}</ul>`;
}
function bodyCheat() {
  const people = Object.values(S.npcs).sort((a, b) => (b.main ? 1 : 0) - (a.main ? 1 : 0) || a.first.localeCompare(b.first));
  const n = S.npcs[U.bodyWho] || people.find(p => p.main) || people[0]; if (!n) return '';
  U.bodyWho = n.id;
  return fold('npcbody', 'Edit physical traits', field('Person', select('bodyWho', people.map(p => [p.id, `${fullName(p)}${p.main ? ' (main)' : ''}, ${P[p.per].name}`]), n.id), 'bodyWho') + `<p class="fine">${esc(fullName(n))} is ${esc(figure(n))}, with ${esc(n.cut)} ${esc(n.hair)} hair, ${esc(n.eyes)} eyes and ${esc(n.skin)} skin.</p>` + lookFields(n) + `<div class="acts one">${btn('sheet', 'Open character sheet', n.id)}</div>`);
}
function vMenu() {
  const c = S.set.cheats, mine = Object.values(S.npcs).filter(n => history(n).sex), often = v => v === 0 ? 'never' : v === 1 ? 'once' : v === 2 ? 'twice' : `${v} times`, sum = k => mine.reduce((t, n) => t + n.hist[k], 0);
  return `<h2>Menu</h2><section>${toggle('S.set.numbers', 'Show exact numbers', S.set.numbers, 'Meters instead of hints')}${toggle('S.set.cheats', 'Cheat mode', c, 'Edit anyone from their character sheet, plus the tools below')}</section>
  ${c ? `<section><h3>Cheats</h3>${toggle('S.set.mellow', 'Nobody gets angry', !!S.set.mellow, 'Groping never costs you, and neither does a sneaked-off condom or coming inside')}<div class="acts">${btn('cheat', `Add ${money(baseRent(S.setup) * 5)}`, 'money')}${btn('cheat', 'Clear unpaid rent', 'rent')}${btn('cheat', 'Skip ahead one day', 'day')}${btn('cheat', 'Skip to the weekend', 'weekend')}${btn('cheat', 'Meet everyone', 'meet', '')}${btn('cheat', 'Get every number', 'phones')}${btn('cheat', 'Reveal all secrets', 'reveal')}${btn('cheat', 'Clear all suspicion', 'calm')}${btn('cheat', 'Make everyone horny', 'horny')}</div>${mainCheat()}${bodyCheat()}${fold('meb', 'Edit yourself', slider('S.player.age', { min: ADULT, max: 75 }, S.player.age, 'Age') + slider('S.player.sex', PCT, S.player.sex, 'Sex skill') + slider('S.player.dom', PCT, Math.round(S.player.dom), 'Dominance') + field('Manner', select('S.player.vibe', Object.entries(MANNERS), S.player.vibe), 'S.player.vibe') + Object.keys(BODY.m).map(k => slider('S.player.' + k, BODY.m[k], S.player[k])).join(''))}</section>` : ''}
  <section><h3>You</h3><p>${esc(S.player.name)}, ${S.player.age}, ${JOBS[S.setup.job].name.toLowerCase()}. ${cap(figure(S.player))}.</p><div class="duo">${bar(`Sex skill: ${step(S.player.sex, SKILL_NAMES).toLowerCase()}`, S.player.sex)}${bar('Dominance', S.player.dom)}</div><p>Rent is ${money(rentDue(S))} a week, due in ${nextRent(S)} ${nextRent(S) === 1 ? 'day' : 'days'}.${S.owed ? ` You also owe ${money(S.owed)}.` : ''}</p>${mine.length ? `<p>You’ve slept with ${mine.length} ${mine.length === 1 ? 'woman' : 'women'}${sum('sex') === 1 ? ', once' : `, ${sum('sex')} times in all`}. You came ${often(sum('you'))} and they came ${often(sum('her'))}, with ${sum('cream') || 'no'} ${sum('cream') === 1 ? 'creampie' : 'creampies'}.</p>` : ''}</section>
  <div class="acts one">${btn('saves', 'Save, load and export')}${SCENE_EDITOR ? btn('scenes', 'Scene editor') : ''}${btn('title', 'Title screen')}</div>`;
}

// ---------- character sheet ----------
function vSheet() {
  const n = S.npcs[U.sheet], p = P[n.per], ch = S.set.cheats, seen = n.knowBody || n.seenBody, k = n.met || ch, f = n.g === 'f', q = partnerOf(S, n), line = (a, b) => b ? `<div class="row"><dt>${a}</dt><dd>${b}</dd></div>` : '', b = 'n.' + n.id + '.';
  const aff = n.affair && (n.knowAffair || ch) ? S.npcs[n.affair] : null, h = n.host && S.npcs[n.host];
  const hist = history(n), times = v => v === 0 ? 'Never' : v === 1 ? 'Once' : v === 2 ? 'Twice' : `${v} times`, pals = friendsOf(S, n).filter(x => ch || (n.knowFriends || []).includes(x.id) || (n.met && insight(n) >= 3));
  const ms = f ? ['att', 'tr', 'aro', ...(q ? ['loy', 'sus'] : [])] : ['tr', ...(q ? ['loy', 'sus'] : [])];
  const chip = x => n.known.includes(x) || ch;
  const likes = n.likes.filter(chip).map(x => PREFS[x].label), dis = n.dislikes.filter(chip).map(x => PREFS[x].label), left = n.likes.length + n.dislikes.length - likes.length - dis.length;
  let edit = '';
  if (ch) edit = `<section class="cheat"><h3>Meters</h3>${['att', 'tr', 'aro', 'lib', 'loy', 'sus', 'exhib', 'voy', 'maso', 'dom'].filter(x => f || !['att', 'maso'].includes(x)).map(x => slider(b + x, PCT, Math.round(n[x]), MET[x])).join('')}
    <p class="fine">Raising a meter changes how ${they(n)} feels. ${cap(they(n))} still decides for ${them(n)}self, and a no stands until tomorrow.</p>
    <div class="acts">${btn('meetnow', 'Talk now', n.id)}${n.phone ? '' : btn('getphone', 'Get number', n.id)}${n.sus > 0 ? btn('calm1', 'Clear suspicion', n.id) : ''}</div>
    ${fold('look', 'Edit physical traits', lookFields(n))}
    ${fold('who', 'Name and personality', field('First name', `<input id="${b}first" data-b="${b}first" maxlength="24" value="${esc(n.first)}">`, b + 'first') + field('Family name', `<input id="${b}last" data-b="${b}last" maxlength="24" value="${esc(n.last)}">`, b + 'last') + field('Personality', select(b + 'per', (f ? WOMEN : MEN).map(x => [x.id, x.name]), n.per), b + 'per') + field('Work', `<input id="${b}job" data-b="${b}job" maxlength="40" value="${esc(n.job)}">`, b + 'job') + field('Background', select(b + 'culture', Object.entries(CULTURE_LABEL), n.culture), b + 'culture') + field('Routine', select(b + 'sched', Object.keys(SCHED).map(k => [k, SCHED[k]]), n.sched), b + 'sched'))}
    ${fold('pref', 'Likes and dislikes', `<p class="fine">Tap to switch between neutral, likes and dislikes.</p><div class="chips">${Object.keys(PREFS).filter(x => !PREFS[x].by || PREFS[x].by === n.g).map(x => btn('pref', cap(PREFS[x].label), x, n.likes.includes(x) ? 'like' : n.dislikes.includes(x) ? 'dis' : '')).join('')}</div>`)}</section>`;
  const tabs = [['about', 'About'], ...(k ? [['feel', 'Feelings']] : []), ...(ch ? [['edit', 'Cheats']] : [])], at = segOf('sheet', tabs);
  return `<div class="shade" data-a="close"></div><aside class="sheet" role="dialog" aria-label="Character sheet"><div class="bar">${U.back.length ? btn('back', 'Back', '', 'quiet') : '<span></span>'}${btn('close', 'Close', '', 'quiet')}</div>
  <h2>${esc(fullName(n))}</h2><p class="lead">${k ? `${esc(p.name)}. ${esc(p.blurb)}.` : 'You haven’t met yet.'}${ch && n.main ? ' Main character.' : ''}</p>
  ${k ? `<p>${cap(they(n))}’s ${figure(n)}, with ${esc(n.cut)} ${esc(n.hair)} hair, ${esc(n.eyes)} eyes and ${esc(n.skin)} skin.${f ? ` ${cap(they(n))} has ${curves(n)}.` : ''} Usually in ${esc(p.style)}.</p>` : ''}
  ${tabs.length > 1 ? seg('sheet', tabs) : ''}${at === 'about' ? `<dl>${line('Age', k ? n.age : '')}${line('To you', n.us ? `Your ${KINDS[n.us.kind]}${secretly(n) ? ', in secret' : ''}, since day ${n.us.since}` : '')}${line('Lives', n.apt === S.home ? 'With you' : n.apt ? `Apartment ${n.apt}` : 'Outside the building')}${line('Here as', !n.apt && k ? cap(rich(roleText(S, n))) : '')}${line('Work', k && (n.knowJob || ch) ? esc(cap(n.job)) : '')}${line('Background', k ? CULTURE_LABEL[n.culture] + (n.foreign ? `, moved to ${COUNTRIES[S.setup.country].name}` : '') : '')}
  ${line('Partner', q && (n.knowRel || q.apt === n.apt && n.apt || ch) ? `${nameBtn(q.id, true)}, ${n.rel.kind}${isOpen(n) && (n.knowRel || ch) ? ', open' : ''}` : k && (ch || n.knowRel) ? 'Single' : '')}${line('Pregnancy', k || ch ? pregNote(S, n, ch) : '')}${line('Children', childNote(n, k, ch))}${line('Family', k ? kin(n) : '')}${line('Seeing', aff ? nameBtn(aff.id, true) + ', quietly' : '')}${line('Routine', n.knowRoutine || ch ? esc(routineText(n)) : '')}${line('Right now', ch || (n.knowRoutine && n.phone) ? esc(cap(whereText(S, n))) : '')}${line('Wearing', f && S.convo && S.convo.id === n.id ? cap(S.sex ? wearText(S.sex.wear) : wearText(outfitFor(S, n))) : '')}${line('Private', seen ? cap(intimate(n)) + (n.knowSquirt ? '. She squirts' : '') : '')}${line('Friends', pals.length ? pals.slice(0, 4).map(x => nameBtn(x.id, true)).join(', ') : '')}${line('Slept with', k ? pastText(n, ch) || 'You don’t know yet' : '')}</dl>${f && hist.sex ? `<h3>With you</h3><dl>${line('Had sex', times(hist.sex))}${line('She came', times(hist.her))}${line('You came', times(hist.you))}${line('Creampies', String(hist.cream))}</dl>` : ''}${field('Your notes', `<textarea id="${b}note" data-b="${b}note" rows="2" maxlength="600">${esc(n.note)}</textarea>`, b + 'note')}` : at === 'feel' ? `${k ? `<h3>How ${they(n)} feels</h3><div class="hints">${ms.map(x => S.set.numbers || ch ? meter(n, x) : `<p><b>${MET[x]}</b>${esc(hint(n, x))}</p>`).join('')}</div><h3>What ${they(n)} likes</h3><p>${likes.length ? `Drawn to ${likes.join(', ')}.` : 'You don’t know yet.'}${dis.length ? ` Not keen on ${dis.join(', ')}.` : ''}${left && likes.length + dis.length ? ' There’s more to find out.' : ''}</p>${kinks(n, ch) ? `<h3>Kinks</h3><p>${kinks(n, ch)}</p>` : ''}${n.knowSecret || ch ? `<h3>Secret</h3><p>${esc(p.secret)}</p>` : ''}` : ''}` : edit}</aside>`;
}
const kin = n => [['parent', 'Lives with parents ', 'Lives with parent '], ['child', 'Grown-up children: ', 'Grown-up child: '], ['sibling', 'Siblings: ', 'Sibling: ']].map(([as, many, one]) => { const l = kinAs(n, as); return l.length ? (l.length > 1 ? many : one) + l.map(i => nameBtn(i, true)).join(' and ') : ''; }).filter(Boolean).join('. ');
const kinks = (n, ch) => [['exhib', n.knowExhib, 'being watched'], ['voy', n.knowVoy, 'watching'], ['maso', n.g === 'f' && n.knowMaso, 'a little pain']].filter(([k, known]) => (known || ch && (k !== 'maso' || n.g === 'f')) && n[k] >= 35).map(([k, , t]) => n[k] >= KINKY ? `Loves ${t}.` : `Curious about ${t}.`).concat((n.knowExhib || ch) && anytime(n) ? 'Says yes to almost any advance.' : [], (n.knowMaso || ch) && repressed(n) ? 'She keeps that hidden. Once she’s worked up, a light touch undoes her.' : [], (n.knowBody || ch) && n.g === 'f' && (n.dom >= 60 || n.dom <= 35) ? n.dom >= 60 ? 'Likes to take the lead.' : 'Likes to be led.' : []).join(' ');
const opts = (l, cur) => [...new Set([cur, ...l])].map(x => [x, cap(x)]);

// ---------- saves ----------
const SLOT = [['s1', 'Slot 1'], ['s2', 'Slot 2'], ['s3', 'Slot 3']];
const label = () => `Day ${S.day}, ${BLOCKS[S.block].toLowerCase()}, ${COUNTRIES[S.setup.country].name}`;
function vSaves() {
  const cl = { on: 'Saves are kept on this device and in your private Claude storage, so they follow you between devices.', none: 'Saves are kept in this browser only. Export now and then to be safe.', checking: 'Checking for saves from your other devices.', failed: 'The last online save didn’t go through. It’s safe on this device, so export a copy to be sure.' }[Store.cloud];
  return `<main class="page">${btn('leave', 'Back', '', 'quiet')}<h2>Saves</h2><p class="fine">${cl} The game also saves itself as you play.</p><ul class="ppl">${SLOT.map(([k, t]) => `<li><div><b>${t}</b><span>${U.slots[k] ? esc(U.slots[k].label) : 'Empty'}</span></div>${S ? btn('save', 'Save', k) : ''}${U.slots[k] ? btn('load', 'Load', k) : ''}</li>`).join('')}</ul>
  <section><h3>Export</h3><p class="fine">${S ? 'Saves a copy of the current game.' : 'Start or continue a game to export it.'}${LIB.length ? ' Your scenes are included.' : ''}</p><div class="acts">${Store.downloads || !window.claude ? btn('export', 'Save as a file') : ''}${btn('copy', 'Copy as text')}</div></section>
  <section><h3>Import</h3>${field('From a file', '<input type="file" id="impfile" accept=".json,.txt,application/json,text/plain">', 'impfile')}${field('Or paste the text', '<textarea id="imptext" rows="3"></textarea>', 'imptext')}<div class="acts one">${btn('import', 'Import pasted text')}</div></section></main>`;
}

// ---------- scene editor ----------
const whoLabel = w => w === 'any' ? 'Any woman' : w.startsWith('p:') ? P[w.slice(2)].name : (S && w.startsWith(`n:${S.seed}:`) && S.npcs[w.split(':')[2]]) ? fullName(S.npcs[w.split(':')[2]]) : 'A character in another game';
function vScenes() {
  const d = U.draft;
  if (d) {
    const who = [['any', 'Any woman'], ...WOMEN.map(p => ['p:' + p.id, p.name]), ...(S ? Object.values(S.npcs).filter(n => n.g === 'f' && (n.met || S.set.cheats)).map(n => [`n:${S.seed}:${n.id}`, `${fullName(n)}, this game only`]) : [])];
    if (!who.some(w => w[0] === d.who)) who.push([d.who, whoLabel(d.who)]);
    return `<main class="page">${btn('undraft', 'Back', '', 'quiet')}<h2>${d.id ? 'Edit scene' : 'New scene'}</h2>${field('When it plays', select('draft.slot', Object.entries(SLOTS).map(([k, s]) => [k, s.name]), d.slot), 'draft.slot')}<p class="fine">${SLOTS[d.slot].when}</p>${field('Who it’s for', select('draft.who', who, d.who), 'draft.who')}
    ${field('Your text', `<textarea id="draft.text" data-b="draft.text" rows="14" placeholder="${esc(SLOTS[d.slot].text)}">${esc(d.text)}</textarea>`, 'draft.text')}<p class="fine">Put --- on its own line to start a new page. Tap a tag to add it:</p><div class="chips">${TAGS.map(t => btn('tag', `{${t}}`, t)).join('')}</div>
    <p class="fine">Scenes play only once she has said yes, so write them for two adults who both want to be there.</p>${U.preview ? `<div class="story scene">${paras(U.preview)}</div>` : ''}<div class="acts">${btn('keep', 'Save scene', '', 'main')}${S ? btn('preview', 'Preview') : ''}${d.id ? btn('toss', U.sure ? 'Tap again to delete' : 'Delete scene') : ''}</div></main>`;
  }
  return `<main class="page">${btn('leave', 'Back', '', 'quiet')}<h2>Scene editor</h2><p>Fill these with your own writing. A scene for one character wins over one for her personality, which wins over one for anybody. If several fit, the game picks one at random.</p>${Object.entries(SLOTS).map(([k, s]) => `<section><h3>${s.name}</h3><p class="fine">${s.when}</p>${LIB.filter(x => x.slot === k).map(x => `<div class="sc">${btn('editsc', `<b>${esc(whoLabel(x.who))}</b><small>${esc(x.text.slice(0, 70))}</small>`, x.id)}</div>`).join('')}${btn('newsc', 'Write one', k)}</section>`).join('')}</main>`;
}

// ---------- frame ----------
function render(top) {
  if (U.screen !== 'game') { app.innerHTML = { title: vTitle, setup: vSetup, saves: vSaves, scenes: vScenes }[U.screen]() + note(); if (top) scrollTo(0, 0); return; }
  const un = S.msgs.filter(m => m.unread).length, sc = $('.sheet') && $('.sheet').scrollTop;
  app.innerHTML = `<header><div><b>${DAYS[weekday(S)]}</b><span>${BLOCKS[S.block]}, day ${S.day}</span></div><div class="at"><b>${esc(whereAmI(S)[0])}</b><span>${esc(whereAmI(S)[1])}</span></div><div><b>${money(S.money)}</b><span>rent in ${nextRent(S)} ${nextRent(S) === 1 ? 'day' : 'days'}</span></div></header><main class="page game">${{ here: vHere, building: vBuilding, phone: vPhone, people: vPeople, menu: vMenu }[U.tab]()}</main>
  <nav>${[['here', 'Here'], ['building', 'Building'], ['phone', `Phone${un ? ` <i>${un}</i>` : ''}`], ['people', 'People'], ['menu', 'Menu']].map(([k, t]) => btn('tab', t, k, U.tab === k ? 'on' : '')).join('')}</nav>${U.sheet ? vSheet() : ''}${note()}`;
  document.body.classList.toggle('lock', !!U.sheet); if (U.sheet && sc && !top) $('.sheet').scrollTop = sc; if (top && !U.sheet) scrollTo(0, 0);
}
const note = () => U.note ? `<div class="note" role="status">${esc(U.note)}</div>` : '';
let noteT; function flash(t) { U.note = t; clearTimeout(noteT); noteT = setTimeout(() => { U.note = ''; const e = $('.note'); if (e) e.remove(); }, 3500); }
let cloudT, dirtyCloud = false;
function persist() { if (!S) return; Store.save('auto', S, label(), false); U.slots.auto = { label: label() }; dirtyCloud = true; clearTimeout(cloudT); cloudT = setTimeout(flush, 6000); }
function flush() { if (S && dirtyCloud && Store.db) { dirtyCloud = false; Store.push('auto', { at: Date.now(), label: label(), data: S }); } }
function saveLib() { Store.save('scenes', LIB, `${LIB.length} scenes`); }

function validGame(d) { return d && d.v === 1 && d.npcs && d.apts && d.setup && COUNTRIES[d.setup.country] && WEALTH[d.setup.wealth] && JOBS[d.setup.job] && d.player && Object.entries(d.npcs).every(([id, n]) => /^n\d+$/.test(id) && n.id === id && P[n.per] && P[n.per].g === n.g && Number(n.age) >= ADULT && Array.isArray(n.likes)); }
function cleanFamily(d) {   // an edited or damaged save can't pair up relatives or point at missing people
  const all = Object.values(d.npcs); for (const n of all) if (n.kin) n.kin = Array.isArray(n.kin) ? n.kin.filter(k => k && d.npcs[k.id] && ['parent', 'child', 'sibling'].includes(k.as)) : [];
  for (const n of all) { const a = n.affair && d.npcs[n.affair], r = n.rel && d.npcs[n.rel.id]; if (a && isKin(n, a)) n.affair = a.affair = null; if (r && isKin(n, r)) n.rel = r.rel = null; }
}
function begin(d) { cleanFamily(d); S = d; settlePast(S); if (S.sex && !(S.sex.act && S.npcs[S.sex.id] && S.convo && wants(S, S.npcs[S.sex.id], 'sex'))) S.sex = null; if (S.show && !S.npcs[S.show.id]) S.show = null; S.player.age = Math.max(ADULT, S.player.age); for (const n of Object.values(S.npcs)) { n.age = Math.max(ADULT, +n.age || ADULT); for (const k in BODY[n.g]) n[k] = clamp(+n[k] || BODY[n.g][k].avg, BODY[n.g][k].min, BODY[n.g][k].max); } _seed = (Date.now() ^ d.seed) >>> 0;
  for (const n of Object.values(S.npcs)) { const r = rollKinks(n.per); for (const k in r) n[k] = Number.isFinite(n[k]) ? clamp(n[k], 0, 100) : r[k]; if (n.g === 'f' && !PASTELS[n.clothColor]) n.clothColor = pick(PASTEL); if (n.g === 'f' && !STYLES.includes(n.hairStyle)) n.hairStyle = STYLE_OF[n.cut] || 'shoulder'; } S.player.dom ??= 50; S.player.sex ??= Math.min(80, 20 + 3 * Object.values(S.npcs).reduce((t, n) => t + n.times, 0));   // saves from before kinks
  dirty(); Object.assign(U, { screen: 'game', tab: 'here', sheet: null, back: [], apt: null }); }
function takeImport(t) {
  try { const d = JSON.parse(t); if (d.app !== 'duckfall') throw 0; let got = [];
    if (Array.isArray(d.scenes)) { const ok = d.scenes.filter(s => s && SLOTS[s.slot] && typeof s.text === 'string' && typeof s.who === 'string' && (s.who === 'any' || /^n:/.test(s.who) || P[s.who.slice(2)])).map(s => ({ id: String(s.id), slot: s.slot, who: s.who, text: s.text })); LIB = [...LIB.filter(x => !ok.some(s => s.id === x.id)), ...ok]; saveLib(); if (ok.length) got.push(`${ok.length} ${ok.length === 1 ? 'scene' : 'scenes'}`); }
    if (validGame(d.game)) { begin(d.game); persist(); got.push('the game'); } flash('Imported ' + (got.join(' and ') || 'nothing') + '.');
  } catch { flash('That doesn’t look like a Duckfall export.'); } render(true);
}
const exportText = () => JSON.stringify({ app: 'duckfall', v: 1, game: S, scenes: LIB });

const A = {
  title() { persist(); U.screen = 'title'; U.sheet = null; }, setup() { U.screen = 'setup'; }, saves() { U.from = U.screen; U.screen = 'saves'; }, scenes() { U.from = U.screen; U.screen = 'scenes'; U.draft = null; }, leave() { U.screen = U.from === 'game' && S ? 'game' : 'title'; },
  async continue() { if (S) { U.screen = 'game'; return; } const b = await Store.newest('auto'); if (b && validGame(b.data)) begin(b.data); else flash('That save couldn’t be opened.'); },
  start() { const s = U.setup; s.player.name = s.player.name.trim() || 'Alex'; const g = newGame(s, Math.floor(Math.random() * 2 ** 31)); begin(g); tell(S, `The keys to ${S.home} are heavier than you expected. The previous tenant left a dead plant, a good view and a note: “The walls are thin. Enjoy.”`, `You have ${money(S.money)}, a job, and fifty letterboxes’ worth of neighbours. Nobody knows you yet.`); Store.put('setup', s); },
  seg(v) { const [k, t] = v.split(':'); U.seg[k] = t; if (k === 'phone') U.thread = ''; }, tab(v) { if (v === 'phone') { if (S.msgs.some(m => m.unread)) U.seg.phone = 'msg'; U.thread = ''; } U.tab = v; U.sheet = null; }, sheet(v) { if (!U.sheet) U.seg.sheet = 'about'; if (U.sheet && U.sheet !== v) U.back.push(U.sheet); U.sheet = v; }, back() { U.sheet = U.back.pop() || null; }, close() { U.sheet = null; U.back = []; },
  go(v) { arrive(S, v); U.tab = 'here'; }, pass() { linger(S); }, look(v) { look(S, v === 'yes'); }, sleep() { sleep(S); }, work() { work(S); }, workout() { workout(S); }, lift() { lift(S); },
  aim(v) { U.aimWho = v; }, talk(v) { U.seg.convo = 'chat'; U.grope = U.lead = U.press = U.ogle = false; U.fold = ''; meet(S, S.npcs[v], S.loc.startsWith('apt:') ? 'apt' : S.loc === 'home' ? 'home' : 'place'); }, do(v) { const i = v.indexOf(':'); if (i > 0) act(S, v.slice(0, i), v.slice(i + 1)); else act(S, v); U.grope = U.lead = U.ogle = false; }, leads() { U.lead = !U.lead; U.grope = U.ogle = false; }, lead(v) { act(S, 'lead', v); U.lead = false; }, gropes() { U.grope = !U.grope; U.lead = U.press = U.ogle = false; }, ogles() { U.ogle = !U.ogle; U.grope = U.lead = U.press = false; }, ogle(v) { act(S, 'ogle', v); U.ogle = false; }, presses() { U.press = !U.press; U.grope = U.lead = U.ogle = false; }, press(v) { act(S, 'press', v); U.press = false; }, grope(v) { act(S, 'grope', v); }, steady(v) { act(S, 'steady', v); }, brink(v) { act(S, 'brink', v); }, quiz(v) { act(S, 'quiz', v); }, tale(v) { act(S, 'tale', v); }, adv(v) { act(S, 'adv', v); }, be(v) { act(S, 'be', v); U.fold = ''; }, dear(v) { act(S, 'dear', v); U.fold = ''; }, unfold(v) { U.fold = U.fold === v ? '' : v; }, asked(v) { act(S, 'asked', v); }, topic(v) { act(S, 'topic', v); }, page() { nextPage(S); }, sex(v) { const i = v.indexOf(':'); sexTurn(S, v.slice(0, i), v.slice(i + 1)); U.part = null; }, part(v) { U.part = U.part === v ? null : v; }, act(v) { sexPick(S, ...v.split(':')); U.part = null; }, surf(v) { U.surf = v; }, role(v) { U.role = v; }, pace(v) { if (S.sex && PACES[v]) S.sex.pace = v; }, endsex() { endSex(S); }, again() { goAgain(S); }, glow(v) { glowTurn(S, v); }, glowpick(v) { glowPick(S, v); }, glowend(v) { glowEnd(S, v); },
  apt(v) { U.apt = +v; }, knock(v) { knock(S, +v); U.tab = 'here'; }, invite(v) { invite(S, S.npcs[v]); U.tab = 'here'; }, accept(v) { accept(S, +v); U.tab = 'here'; }, who(v) { U.who = v; }, thread(v) { U.thread = v || ''; U.tab = 'phone'; U.seg.phone = 'msg'; if (v) S.msgs.forEach(m => { if (m.from === v) m.unread = false; }); }, text(v) { const i = v.indexOf(':'), id = v.slice(0, i), tone = v.slice(i + 1), n = S.npcs[id], lock = textLock(S, n, tone); if (lock) flash(lock); else sendText(S, id, tone); U.thread = id; U.tab = 'phone'; U.seg.phone = 'msg'; if (id) S.msgs.forEach(m => { if (m.from === id) m.unread = false; }); },
  meetnow(v) { if (!S.set.cheats || S.scene) return; delete S.talked[v]; meet(S, S.npcs[v], 'place'); U.tab = 'here'; U.sheet = null; U.back = []; }, getphone(v) { S.npcs[v].phone = S.npcs[v].met = true; }, calm1(v) { S.npcs[v].sus = 0; },
  pref(v) { const n = S.npcs[U.sheet]; if (n.likes.includes(v)) { n.likes = n.likes.filter(x => x !== v); n.dislikes.push(v); } else if (n.dislikes.includes(v)) n.dislikes = n.dislikes.filter(x => x !== v); else n.likes.push(v); },
  cheat(v) {
    if (!S.set.cheats) return; const all = Object.values(S.npcs);
    if (v === 'money') S.money += baseRent(S.setup) * 5; if (v === 'rent') S.owed = 0; if (v === 'meet') all.forEach(n => { n.met = true; }); if (v === 'phones') all.forEach(n => { n.met = n.phone = true; }); if (v === 'calm') all.forEach(n => { n.sus = 0; }); if (v === 'horny') all.forEach(n => { n.aro = 100; });
    if (v === 'reveal') all.forEach(n => { n.knowJob = n.knowRel = n.knowRoutine = n.knowSecret = n.knowAffair = n.knowExhib = n.knowVoy = n.knowMaso = n.knowPast = true; n.known = [...n.likes, ...n.dislikes]; });
    if (v === 'day' || v === 'weekend') { if (S.scene || S.sex || S.show) return flash('Finish the scene first.'); S.convo = null; S.loc = 'home'; const o = advance(S, v === 'day' ? 6 : ((5 - weekday(S) + 7) % 7 || 7) * 6 - S.block); tell(S, 'Time jumps.', ...o); } flash('Done.');
  },
  save(k) { const ok = Store.save(k, S, label()); U.slots[k] = { label: label() }; flash(ok || Store.db ? 'Saved.' : 'This browser won’t keep saves. Export a copy instead.'); },
  async load(k) { const b = await Store.newest(k); if (b && validGame(b.data)) { begin(b.data); flash('Loaded.'); } else flash('That save couldn’t be opened.'); },
  async export() {
    const name = `duckfall-${S ? 'day-' + S.day : 'scenes'}.json`, data = exportText();
    if (Store.downloads) { try { await Store.downloads.save({ filename: name, data }); flash('Exported.'); } catch (e) { flash(e && e.code === 'declined' ? 'Export cancelled.' : 'The file couldn’t be saved. Try Copy as text.'); } }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; a.click(); }
  },
  async copy() { try { await navigator.clipboard.writeText(exportText()); flash('Copied. Paste it somewhere safe, such as Notes.'); } catch { flash('Copying was blocked by the browser.'); } },
  import() { takeImport($('#imptext').value); },
  newsc(k) { U.draft = { slot: k, who: 'any', text: '' }; U.preview = null; U.sure = false; }, editsc(id) { U.draft = { ...LIB.find(x => x.id === id) }; U.preview = null; U.sure = false; }, undraft() { U.draft = null; },
  tag(t) { const e = document.getElementById('draft.text'), i = e.selectionStart ?? e.value.length; U.draft.text = e.value.slice(0, i) + `{${t}}` + e.value.slice(e.selectionEnd ?? i); },
  keep() { const d = U.draft; if (!d.text.trim()) return flash('There’s nothing written yet.'); if (d.id) LIB = LIB.map(x => x.id === d.id ? { ...d } : x); else LIB.push({ ...d, id: 'x' + Date.now().toString(36) }); saveLib(); U.draft = null; flash('Scene saved.'); },
  toss() { if (!U.sure) { U.sure = true; return; } LIB = LIB.filter(x => x.id !== U.draft.id); saveLib(); U.draft = null; U.sure = false; flash('Scene deleted.'); },
  preview() { const d = U.draft, w = d.who.split(':'), all = Object.values(S.npcs).filter(n => n.g === 'f'); const n = (w[0] === 'n' && S.npcs[w[2]]) || all.find(n => w[0] === 'p' && n.per === w[1]) || all.find(n => n.rel) || all[0]; if (!n) return flash('There’s nobody to preview it with.'); U.preview = fillScene(d.text || SLOTS[d.slot].text, S, n); },
};
const LEAVES = ['go', 'knock', 'invite', 'accept', 'meetnow'];   // would walk out of a scene halfway
const STAY = ['seg', 'unfold', 'gropes', 'ogles', 'presses', 'leads', 'part', 'act', 'surf', 'role', 'pace', 'apt', 'pref', 'who', 'getphone', 'calm1', 'cheat', 'save', 'copy', 'export', 'tag', 'preview', 'toss', 'sheet', 'close', 'back', 'text', 'thread'];
document.addEventListener('click', async e => {
  const sm = e.target.closest('summary'); if (sm && sm.parentNode.dataset.d) U.open[sm.parentNode.dataset.d] = !sm.parentNode.open;
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a; if (!Object.hasOwn(A, a)) return;
  if (LEAVES.includes(a) && (S.scene || S.sex || S.show)) { flash('Finish the scene first.'); render(); return; }
  if (a !== 'toss') U.sure = false; await A[a](b.dataset.v);
  if (S && U.screen === 'game') persist(); render(!STAY.includes(a)); if (a === 'apt') $('.aptinfo').scrollIntoView({ block: 'nearest' }); if (a === 'sheet' && $('.sheet')) $('.sheet').scrollTop = 0; if ((a === 'text' || a === 'thread') && $('.thread')) $('.thread').lastElementChild?.scrollIntoView({ block: 'nearest' });
});

// Bound fields. Paths start at U.setup, U.draft, S or a character; numbers are clamped to their adult limits here.
function setBound(path, el) {
  const p = path.split('.'); let v = el.type === 'checkbox' ? el.checked : el.type === 'range' ? clamp(+el.value, +el.min, +el.max) : el.value, o;
  if (p[0] === 'find') { U.find = v; return; } if (p[0] === 'bodyWho') { U.bodyWho = v; return; }
  if (p[0] === 'n') { o = S.npcs[p[1]]; p.splice(0, 2); if (p[0] === 'age') v = clamp(v, ...ageLimits(S, o)); if (p[0] === 'first' && !v.trim()) return; if (p[0] === 'loy') o.loyBase = v; if (p[0] === 'per') dirty(); if (p[0] === 'cut' && STYLE_OF[v]) o.hairStyle = STYLE_OF[v]; }
  else if (p[0] === 'S') { o = S; p.shift(); if (p.at(-1) === 'age') v = Math.max(ADULT, v); } else { o = U; if (path === 'setup.size') v = +v; }
  const k = p.pop(); for (const x of p) o = o[x]; o[k] = v;
}
document.addEventListener('input', e => {
  const t = e.target, b = t.dataset && t.dataset.b; if (!b) return; setBound(b, t);
  if (t.type === 'range') { const q = b.split('.'), show = id => { const x = document.getElementById(id), o = document.getElementById('o-' + id); if (!x || !o) return; const g = q[0] === 'n' ? S.npcs[q[1]].g : 'm', k = q.at(-1); o.textContent = live(id, (q[0] === 'n' || q.includes('player')) && BODY[g][k] || PCT, +x.value); }; show(b); if (q[1] === 'body' || q[1] === 'age') show(q.slice(0, -1).join('.') + '.' + (q.at(-1) === 'avg' ? 'vary' : 'avg')); }
  if (b === 'find') { const at = t.selectionStart; render(); const f = document.getElementById('find'); f.focus(); try { f.setSelectionRange(at, at); } catch {} }
});
document.addEventListener('change', e => {
  const t = e.target; if (t.id === 'impfile') { const f = t.files[0]; if (f) f.text().then(takeImport); return; }
  const b = t.dataset && t.dataset.b; if (!b || b === 'find') return; if (S && (b[0] === 'S' || b[0] === 'n')) persist();
  if (t.tagName === 'SELECT' || t.type === 'checkbox' || b.startsWith('n.') || b.startsWith('S.')) render();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && U.sheet) { A.close(); render(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

async function boot(d) {
  loadSheet(() => { if ($('.look') || $('.now')) render(); });
  const old = Store.get('setup'); if (old && old.body && old.odds) U.setup = { ...defaultSetup(), ...old };
  LIB = (Store.get('scenes') || {}).data || []; for (const k of ['auto', 's1', 's2', 's3']) { const b = Store.get(k); if (b) U.slots[k] = { label: b.label, at: b.at }; }
  if (d && d.U) { Object.assign(U, d.U, { note: '' }); if (d.S && validGame(d.S)) { const keep = { ...U }; begin(d.S); Object.assign(U, keep); } else if (U.screen === 'game') U.screen = 'title'; }
  if (U.screen === 'scenes' && !SCENE_EDITOR) U.screen = S ? 'game' : 'title';
  render(); Store.onchange = () => { if (U.screen === 'saves' && !($('#imptext') || {}).value) render(); };
  await Store.init(); if (!Store.db) return;
  try {   // offer anything newer from another device
    const lib = await Store.newest('scenes'); if (lib && !U.draft && Array.isArray(lib.data)) { const before = JSON.stringify(LIB); if (JSON.stringify(lib.data) !== before) { LIB = lib.data; Store.put('scenes', lib); } }
    for (const k of ['auto', 's1', 's2', 's3']) { const m = await Store.col().doc(k).get(); if (m.exists && !(k === 'auto' && S) && (!U.slots[k] || !U.slots[k].at || m.data().at > U.slots[k].at)) U.slots[k] = { label: m.data().label, at: m.data().at }; }
  } catch {} if (U.screen === 'title' || (U.screen === 'saves' && !($('#imptext') || {}).value) || (U.screen === 'scenes' && !U.draft)) render();
}
if (window.claude && claude.hot) { claude.hot.snapshot(() => ({ S, U })); if (claude.hot.ready) claude.hot.ready(boot); else boot(claude.hot.data); } else boot();
