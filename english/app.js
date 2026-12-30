{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// PACK: build.py жасайтын assets.js болса, файлдар соның ішінен алынады
const file = f => globalThis.PACK?.[f] || f;
const im = (c, alt = '') => `<img src="${file(`img/${c}.webp`)}" alt="${alt}">`;

/* ---------- сақталатын деректер ---------- */
const KEY = 'hello-english-1', AV = ['1f431', '1f436', '1f43b', '1f981', '1f98a', '1f993', '1f434', '1f43a'];
const newP = (name, av) => ({ name, av, grade: 1, st: {}, miss: {} });
let db = { cur: 0, sound: true, players: [newP('Оқушы', AV[0])] };
try { const d = JSON.parse(localStorage.getItem(KEY)); if (d?.players?.length) db = d; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
const me = () => db.players[db.cur] || db.players[db.cur = 0];
const got = (t, g) => me().st[t.id]?.[g] || 0;

/* ---------- ойындар ---------- */
const GAMES = [
  { id: 'learn', kk: 'Үйрен', d: 'Тыңда да, қайтала', c: '1f4ac' },
  { id: 'listen', kk: 'Тыңда да, тап', d: 'Қай сурет?', c: '1f442' },
  { id: 'read', kk: 'Оқы да, тап', d: 'Қай сөз?', c: '1f4d6' },
  { id: 'memory', kk: 'Жұбын тап', d: 'Сурет пен сөз', c: '1f0cf' },
  { id: 'spell', kk: 'Сөз құра', d: 'Әріптерді қой', c: '1f9e9' },
  { id: 'sentence', kk: 'Сөйлем құра', d: 'Сөздерді ретте', c: '270d-fe0f' }];
const games = t => t.say.length ? GAMES : GAMES.slice(0, 5);
const pct = t => games(t).reduce((s, g) => s + got(t, g.id), 0) / (games(t).length * 3) * 100;
const total = p => Object.values(p.st).reduce((s, t) => s + Object.values(t).reduce((a, b) => a + b, 0), 0);
const nextStep = () => { for (const t of TOPICS) for (const g of games(t)) if (!got(t, g.id)) return [t, g]; return null; };

/* ---------- дыбыс ---------- */
let voice = null, player = null, ac;
const findVoice = () => { try {
  const v = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
  voice = v.find(v => /Google US|Samantha|Aria|Jenny|Ava/i.test(v.name)) || v.find(v => /US/i.test(v.lang)) || v[0] || null;
} catch {} };
findVoice(); try { speechSynthesis.addEventListener('voiceschanged', findVoice); } catch {}
const akey = (s, letter) => (letter ? 'letter-' : '') + s.toLowerCase().replace(/[^a-z]+/g, '-');
const canSay = (s, letter) => db.sound && (AUDIO.has(akey(s, letter)) || !!voice);
function say(s, letter) {
  if (!db.sound) return;
  player?.pause(); try { speechSynthesis.cancel(); } catch {}
  const k = akey(s, letter);
  if (AUDIO.has(k)) { player = new Audio(file(`audio/${k}.mp3`)); player.play().catch(() => {}); return; }
  if (!voice) return;
  const u = new SpeechSynthesisUtterance(letter ? s.toLowerCase() : s); u.voice = voice; u.lang = voice.lang; u.rate = .75;
  speechSynthesis.speak(u);
}
const sayW = w => say(w.en, !!w.letter);
function beep(ok) {
  if (!db.sound) return;
  try {
    ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume();
    (ok ? [659, 880] : [294]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1;
      o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .22);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .25); });
  } catch {}
}

/* ---------- суреттер ---------- */
const crayon = c => `<svg viewBox="0 0 120 120" role="img" aria-label="қарындаш"><g transform="rotate(38 60 60)" stroke="#12343a" stroke-width="3" stroke-linejoin="round"><path d="M44 34 60 4l16 30z" fill="#f6d9ae"/><path d="M54 15 60 4l6 11z" fill="${c}"/><path d="M44 34h32v68H44z" fill="${c}"/><path d="M65 36h9v64h-9z" fill="#00000026" stroke="none"/><path d="M44 102h32v12a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4z" fill="#f4a3a3"/></g></svg>`;
const pic = w => w.letter ? `<div class="p"><span class="g">${w.en}</span></div>`
  : w.col ? `<div class="p">${crayon(w.col)}</div>`
  : w.n ? `<div class="p num"><span class="g" style="--fs:clamp(34px,8vh,64px)">${w.n}</span><div>${'<i></i>'.repeat(w.n)}</div></div>`
  : `<div class="p">${im(w.c)}</div>`;
const star = on => `<svg viewBox="0 0 24 24" aria-hidden="true"${on ? '' : ' class="off"'}><path d="m12 2 3 6.6 7.200.8-5.400 4.900 1.500 7.100L12 17.800 5.700 21.400l1.500-7.100L1.800 9.400 9 8.600z"/></svg>`;
const stars = n => `<span class="st" role="img" aria-label="${n} жұлдыз">${[1, 2, 3].map(i => star(i <= n)).join('')}</span>`;
const BARS = `<svg class="bars" viewBox="0 0 300 300" role="img" aria-label="Барыс">
<g class="tail"><path d="M205 270c70 10 88-50 62-92" fill="none" stroke="#12343a" stroke-width="38" stroke-linecap="round"/><path d="M205 270c70 10 88-50 62-92" fill="none" stroke="#eef1ee" stroke-width="29" stroke-linecap="round"/><path d="m251 247 14 13m2-41 17 3m-17-37 16-8" stroke="#5c6f73" stroke-width="8" stroke-linecap="round"/></g>
<path d="M78 300c-8-70 18-112 72-112s80 42 72 112z" fill="#eef1ee" stroke="#12343a" stroke-width="5"/>
<path d="M118 300c-4-44 8-66 32-66s36 22 32 66z" fill="#fff"/>
<path d="M190 200c24 20 36 52 32 100h-22c4-40 2-70-10-100z" fill="#c9d3d1"/>
<path d="M96 246c-34-6-52-30-50-62" fill="none" stroke="#12343a" stroke-width="35" stroke-linecap="round"/><path d="M96 246c-34-6-52-30-50-62" fill="none" stroke="#eef1ee" stroke-width="26" stroke-linecap="round"/>
<path d="M72 60c-14-40 26-48 42-20M228 60c14-40-26-48-42-20" fill="#eef1ee" stroke="#12343a" stroke-width="5"/><path d="M82 50c-6-20 12-22 20-8M218 50c6-20-12-22-20-8" fill="#f2a7a0"/>
<path d="M150 26c58 0 94 34 94 84s-38 84-94 84-94-34-94-84 36-84 94-84z" fill="#eef1ee" stroke="#12343a" stroke-width="5"/>
<path d="M214 52c18 15 28 35 28 58 0 48-36 82-90 82 44-14 76-74 62-140z" fill="#c9d3d1"/>
<g fill="#5c6f73"><ellipse cx="150" cy="46" rx="7" ry="11"/><ellipse cx="124" cy="54" rx="6" ry="9" transform="rotate(20 124 54)"/><ellipse cx="176" cy="54" rx="6" ry="9" transform="rotate(-20 176 54)"/><circle cx="76" cy="104" r="6"/><circle cx="72" cy="126" r="5"/><circle cx="224" cy="104" r="6"/><circle cx="228" cy="126" r="5"/><circle cx="100" cy="280" r="7"/><circle cx="98" cy="256" r="5"/><circle cx="204" cy="272" r="7"/></g>
<ellipse cx="150" cy="146" rx="42" ry="32" fill="#fff"/>
<ellipse cx="112" cy="106" rx="15" ry="19" fill="#12343a"/><ellipse cx="188" cy="106" rx="15" ry="19" fill="#12343a"/><circle cx="107" cy="98" r="6" fill="#fff"/><circle cx="183" cy="98" r="6" fill="#fff"/>
<path d="M136 130h28l-14 14z" fill="#e53d24" stroke="#12343a" stroke-width="3" stroke-linejoin="round"/><path d="M124 148c4 12 22 12 26-3 4 15 22 15 26 3" fill="none" stroke="#12343a" stroke-width="5" stroke-linecap="round"/>
<path d="M88 186c40 22 84 22 124 0l5 22c-44 22-90 22-134 0z" fill="#e53d24" stroke="#12343a" stroke-width="5" stroke-linejoin="round"/><path d="m176 214 28-7 12 46-28 7z" fill="#e53d24" stroke="#12343a" stroke-width="5" stroke-linejoin="round"/></svg>`;
const LAND = `<svg class="land" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200 170 60l90 80L430 10l150 150 130-90 170 130 130-100 190 130v190H0z" fill="#f3b02a"/><path d="M430 10 370 56l40-6 24 22 26-24 30 22z" fill="#fff6d6"/><path d="M0 250c140-90 260-70 380-20s230 20 360-30 300-60 460 20v120H0z" fill="#3fa39a"/><path d="M0 290c200-60 340-10 520-8s380-70 680-10v50H0z" fill="#0b6b74"/></svg>`;
const hear = (s, letter, xl) => `<button class="hear${xl ? ' xl' : ''}" data-say="${s}"${letter ? ' data-l="1"' : ''}>${im('1f50a')}Тыңда</button>`;
app.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say, !!b.dataset.l); });

/* ---------- жоғарғы жолақ ---------- */
function bar(inside) {
  $('#home').hidden = !inside;
  $('#who').innerHTML = `${im(me().av)}<span>${esc(me().name)}</span>`; $('#who').setAttribute('aria-label', 'Оқушы: ' + me().name);
  $('#stars').innerHTML = `${im('2b50', 'Жұлдыз')}${total(me())}`;
  $('#snd').innerHTML = im(db.sound ? '1f50a' : '1f507'); $('#snd').setAttribute('aria-pressed', db.sound);
}
$('#snd').onclick = () => { db.sound = !db.sound; if (!db.sound) { player?.pause(); try { speechSynthesis.cancel(); } catch {} } save(); bar(!$('#home').hidden); };
const go = id => { if (location.hash.slice(1) === id) route(); else location.hash = id; };
$('#home').onclick = () => go('map');

/* ---------- карта ---------- */
function home() {
  bar(false);
  const p = me(), n = nextStep();
  const hard = Object.entries(p.miss).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 10);
  app.innerHTML = `<section class="hero">${LAND}${BARS}<div class="txt">
    <h1 class="en">Hello, English!</h1><p>Барыспен бірге ойнап, ағылшынша алғашқы сөздерді үйренейік</p>
    <div class="row"><button class="go" id="play">${n ? `Ойнау<small>${n[0].kk}: ${n[1].kk}</small>` : 'Қайталау<small>Барлық тақырып өтілді!</small>'}</button>
    ${total(p) && n ? '<button class="go alt" id="rev">Қайталау<small>8 сөз</small></button>' : ''}
    <div class="seg" role="group" aria-label="Сынып">${[1, 2].map(g => `<button data-g="${g}" aria-pressed="${p.grade === g}">${g}-сынып</button>`).join('')}</div></div></div></section>
  <section class="map"><h2>Тақырыпты таңда</h2><div class="stops">${TOPICS.map(t => { const c = pct(t), all = games(t).every(g => got(t, g.id)); return `<button class="stop" data-t="${t.id}">
    ${n && n[0] === t ? '<em>Осында!</em>' : ''}<i style="--p:${c}">${im(t.c)}${all ? `<img class="cup" src="${file('img/1f3c6.webp')}" alt="Өтілді">` : ''}</i><b class="en">${t.en}</b><span>${t.kk}</span></button>`; }).join('')}</div></section>
  <section class="adult"><div><h2>Мұғалім мен ата-анаға</h2><div class="cols">
    <div><h3>${esc(p.name)}: жинаған жұлдыздары</h3>${TOPICS.map(t => `<div class="pr" style="--p:${pct(t)}"><span>${t.kk}</span><u></u><span>${Object.values(p.st[t.id] || {}).reduce((a, b) => a + b, 0)} / ${games(t).length * 3}</span></div>`).join('')}</div>
    <div><h3>Қайталайтын сөздер</h3><p>${hard.length ? hard.map(([w]) => `<b class="en">${esc(w)}</b>`).join(', ') : 'Әзірге жоқ. Бала қателескен сөздер осында шығады.'}</p>
      <h3 style="margin-top:22px">Қалай ойнаған дұрыс</h3><ul><li>Күніне 10 минут, бір тақырыптан 2–3 ойын жеткілікті.</li><li>Бала әр сөзді тыңдап, дауыстап 3 рет қайталасын.</li><li>1-сыныпта сөздің бір әрпі ғана жетіспейді, 2-сыныпта бүкіл сөзді өзі құрайды.</li><li>Бірнеше бала ойнаса, жоғарыдағы аватарды басып, әрқайсысына ат қосыңыз.</li></ul>
      <p style="margin-top:14px"><small>Нәтиже тек осы құрылғының браузерінде сақталады. Суреттер: Microsoft Fluent Emoji (MIT).</small></p></div>
  </div></div></section>`;
  $('#play').onclick = () => n ? start(n[0], n[1].id) : review();
  if ($('#rev')) $('#rev').onclick = review;
  $$('[data-g]').forEach(b => b.onclick = () => { p.grade = +b.dataset.g; save(); $$('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $$('[data-t]').forEach(b => b.onclick = () => go(b.dataset.t));
}

/* ---------- тақырып ---------- */
function topic(t) {
  bar(true);
  const nx = games(t).find(g => !got(t, g.id));
  app.innerHTML = `<section class="sheet"><div class="box"><div class="tt">${im(t.c)}<div><h2 class="en">${t.en}</h2><div class="kk">${t.kk}</div></div></div>
  <div class="games">${games(t).map(g => `<button class="game${g === nx ? ' next' : ''}" data-g="${g.id}">${im(g.c)}<b>${g.kk}</b>${got(t, g.id) ? stars(got(t, g.id)) : `<span>${g.d}</span>`}</button>`).join('')}</div></div></section>`;
  $$('[data-g]').forEach(b => b.onclick = () => start(t, b.dataset.g));
}

/* ---------- ойын қозғалтқышы ---------- */
const PRAISE = [['Well done!', 'Жарайсың!'], ['Great!', 'Керемет!'], ['Super!', 'Тамаша!'], ['Good job!', 'Жақсы!']];
const stage = html => { app.innerHTML = `<section class="sheet"><div class="box">${html}</div></section>`; app.focus({ preventScroll: true }); scrollTo(0, 0); };
const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
const steps = (r) => `<div class="steps" role="img" aria-label="${r.i + 1} / ${r.q.length}">${r.q.map((_, i) => `<i class="${i < r.i ? r.res[i] : i === r.i ? 'c' : ''}"></i>`).join('')}</div>`;
const others = (t, w, n) => mix(t.words.filter(x => x.en !== w.en)).slice(0, n);

function start(t, g) {
  if (location.hash.slice(1) !== t.id) { history.replaceState(null, '', '#' + t.id); }
  bar(true);
  const n = me().grade === 1 ? 6 : 8;
  if (g === 'learn') return learn(t, 0);
  if (g === 'memory') return memory(t);
  const q = g === 'sentence' ? mix(t.say).map(s => ({ s })) : mix(t.words).slice(0, n).map(w => ({ w, t }));
  rounds({ q, i: 0, res: [], first: q.length, kind: () => g, done: s => finish(t, g, s) });
}
function review() {
  bar(true);
  let ts = TOPICS.filter(t => !t.letters && me().st[t.id]); if (!ts.length) ts = TOPICS.filter(t => ['animals', 'food'].includes(t.id));
  const seen = new Set(), pool = mix(ts.flatMap(t => t.words.map(w => ({ w, t })))).filter(x => !seen.has(x.w.en) && seen.add(x.w.en));
  const q = pool.sort((a, b) => (me().miss[b.w.en] || 0) - (me().miss[a.w.en] || 0)).slice(0, 8), k = ['listen', 'read', 'spell'];
  rounds({ q: mix(q), i: 0, res: [], first: q.length, kind: i => k[i % 3], done: s => finish(null, null, s) });
}
function rounds(r) {
  if (r.i >= r.q.length) { const ok = r.res.slice(0, r.first).filter(x => x === 'y').length / r.first; return r.done(ok >= .85 ? 3 : ok >= .5 ? 2 : 1); }
  const it = r.q[r.i]; let missed = false;
  const word = it.s ? null : it.w.en;
  const api = {
    miss(el) { beep(false); shake(el); $('#fb').textContent = 'Тағы бір рет байқап көр!';
      if (!missed) { missed = true; if (word) me().miss[word] = Math.min(5, (me().miss[word] || 0) + 1); save(); if (!it.again) r.q.push({ ...it, again: true }); } },
    win(html, speak) {
      r.res[r.i] = missed ? 'n' : 'y';
      if (!missed && word && me().miss[word]) { me().miss[word]--; save(); }
      beep(true); setTimeout(speak, 350);
      const [a, b] = PRAISE[Math.random() * PRAISE.length | 0];
      $('#fb').innerHTML = `<span><span class="en">${a}</span> ${b}${html ? `<br><span class="kk">${html}</span>` : ''}</span><button class="go" id="nx">Келесі →</button>`;
      $('#nx').onclick = () => { r.i++; rounds(r); }; $('#nx').focus({ preventScroll: true });
      $('#nx').scrollIntoView({ block: 'nearest' });
    } };
  ({ listen, read, spell, sentence })[r.kind(r.i)](r, it, api);
}
const FB = '<div class="fb" id="fb" aria-live="polite"></div>';
const line = w => `<span class="en">${w.letter ? w.en + ' ' + w.letter : w.en}</span> — ${w.letter ? `<span class="en">${w.ex}</span>, ` : ''}${w.kk}`;
function choose(ops, w, api) {
  let done = false;
  $$('.opt').forEach((b, i) => b.onclick = () => {
    if (done || b.classList.contains('wrong')) return;
    if (ops[i] === w) { done = true; b.classList.add('right', 'pop'); api.win(line(w), () => sayW(w)); }
    else { b.classList.add('wrong'); api.miss(b); }
  });
}
function listen(r, { w, t }, api) {
  const ops = mix([w, ...others(t, w, me().grade === 1 ? 2 : 3)]), ok = canSay(w.en, w.letter);
  stage(`${steps(r)}<p class="ask">${ok ? 'Тыңда да, дұрыс суретті тап' : 'Оқы да, дұрыс суретті тап'}</p>
  <div class="show">${ok ? hear(w.en, w.letter, true) : `<span class="en big">${w.letter || w.en}</span><span class="kk">${db.sound ? 'Бұл құрылғыда ағылшын дауысы табылмады' : 'Дыбыс өшірулі'}</span>`}</div>
  <div class="opts pics" style="--n:${ops.length}">${ops.map((o, i) => `<button class="opt" aria-label="${i + 1}-сурет">${pic(o)}</button>`).join('')}</div>${FB}`);
  sayW(w); choose(ops, w, api);
}
function read(r, { w, t }, api) {
  const ops = mix([w, ...others(t, w, me().grade === 1 ? 2 : 3)]);
  stage(`${steps(r)}<p class="ask">${w.letter ? 'Кіші әрпін тап' : 'Бұл ағылшынша қалай?'}</p><div class="show">${pic(w)}${w.letter ? '' : `<span class="kk">${w.kk}</span>`}</div>
  <div class="opts words" style="--n:${ops.length}">${ops.map(o => `<button class="opt w">${o.letter || o.en}</button>`).join('')}</div>${FB}`);
  choose(ops, w, api);
}
function spell(r, { w }, api) {
  const word = w.letter ? w.ex : w.en, gap = w.letter || me().grade === 1, ABC = 'abcdefghijklmnopqrstuvwxyz';
  const at = w.letter ? word.indexOf(w.letter) : Math.random() * word.length | 0;
  const need = gap ? [at] : [...word].map((_, i) => i);
  const keys = gap ? mix([word[at], ...mix([...ABC].filter(c => !word.includes(c))).slice(0, 3)]) : mix([...word]);
  stage(`${steps(r)}<p class="ask">${gap ? 'Қай әріп жетіспейді?' : 'Әріптерден сөз құра'}</p><div class="show">${pic(w.letter ? { c: w.c } : w)}<span class="kk">${w.kk}</span>${canSay(word) ? hear(word) : ''}</div>
  <div class="slots">${[...word].map((c, i) => need.includes(i) ? '<span class="slot"></span>' : `<span class="slot fix">${c}</span>`).join('')}</div>
  <div class="keys">${keys.map(k => `<button class="key">${k}</button>`).join('')}</div>${FB}`);
  let n = 0;
  $$('.key').forEach(b => b.onclick = () => {
    if (n >= need.length) return;
    if (b.textContent !== word[need[n]]) return api.miss(b);
    $$('.slot')[need[n++]].textContent = b.textContent; b.disabled = true; $('#fb').textContent = '';
    if (n === need.length) { $('.slots').classList.add('pop'); api.win(`<span class="en">${word}</span> — ${w.kk}`, () => say(word)); } else beep(true);
  });
}
function sentence(r, { s }, api) {
  const [en, kk, c, n = 1, col] = s, ws = en.split(' '); let i = me().grade === 1 ? 1 : 0; const from = i;
  stage(`${steps(r)}<p class="ask">Сөздерді ретімен бас</p><div class="show">${col ? pic({ col }) : n > 1 ? `<div class="p many" style="--n:${n}">${im(c).repeat(n)}</div>` : pic({ c })}<span class="kk">${kk}</span>${canSay(en) ? hear(en) : ''}</div>
  <div class="slots sent">${ws.map((w, k) => `<span class="slot">${k < from ? w : ''}</span>`).join('')}</div>
  <div class="keys sent">${mix(ws.slice(from)).map(w => `<button class="key">${w}</button>`).join('')}</div>${FB}`);
  $$('.key').forEach(b => b.onclick = () => {
    if (i >= ws.length) return;
    if (b.textContent !== ws[i]) return api.miss(b);
    $$('.slot')[i++].textContent = b.textContent; b.disabled = true; $('#fb').textContent = '';
    if (i === ws.length) api.win(`<span class="en">${en}.</span>`, () => say(en)); else beep(true);
  });
}
function learn(t, i) {
  const w = t.words[i], last = i === t.words.length - 1;
  stage(`<div class="steps">${t.words.map((_, k) => `<i class="${k < i ? 'y' : k === i ? 'c' : ''}"></i>`).join('')}</div>
  <p class="ask">${canSay(w.en, w.letter) ? 'Тыңда да' : 'Оқы да'}, 3 рет қайтала</p><div class="show">${w.letter ? `<div class="row" style="justify-content:center"><span class="en" style="font-size:clamp(80px,16vw,130px);line-height:1.1">${w.en}${w.letter}</span>${pic({ c: w.c })}</div>` : pic(w)}
  <span class="en big">${w.letter ? w.ex : w.en}</span><span class="kk">${w.kk}</span></div>
  <div class="row" style="justify-content:center"><button class="go alt" id="pv"${i ? '' : ' disabled style="visibility:hidden"'}>←</button>${canSay(w.en, w.letter) ? hear(w.en, w.letter) : ''}${w.letter && canSay(w.ex) ? hear(w.ex).replace('Тыңда', w.ex) : ''}<button class="go" id="nx">${last ? 'Дайын!' : 'Келесі →'}</button></div>`);
  sayW(w);
  $('#pv').onclick = () => learn(t, i - 1);
  $('#nx').onclick = () => last ? finish(t, 'learn', 3) : learn(t, i + 1);
}
function memory(t) {
  const set = mix(t.words).slice(0, me().grade === 1 ? 4 : 6), cards = mix(set.flatMap(w => [{ w, p: 1 }, { w, p: 0 }]));
  let open = [], left = set.length, tries = 0, busy = false;
  stage(`<p class="ask">${t.letters ? 'Үлкен және кіші әріптің жұбын тап' : 'Сурет пен сөздің жұбын тап'}</p><div class="mem">${cards.map((_, i) => `<button class="mc" aria-label="${i + 1}-карта">?</button>`).join('')}</div>${FB}`);
  const el = $$('.mc');
  el.forEach((b, i) => b.onclick = () => {
    if (busy || b.classList.contains('up')) return;
    const c = cards[i]; b.classList.add('up'); b.innerHTML = c.p ? pic(c.w) : c.w.letter ? pic({ letter: 1, en: c.w.letter }) : c.w.en;
    b.setAttribute('aria-label', c.p && !c.w.letter ? c.w.kk : c.w.en); sayW(c.w); open.push(i);
    if (open.length < 2) return;
    tries++; const [x, y] = open; open = [];
    if (cards[x].w === cards[y].w) {
      el[x].classList.add('done', 'pop'); el[y].classList.add('done', 'pop'); beep(true); $('#fb').innerHTML = `<span>${line(cards[x].w)}</span>`;
      if (!--left) setTimeout(() => { if (b.isConnected) finish(t, 'memory', tries <= set.length * 2 ? 3 : tries <= set.length * 3 ? 2 : 1); }, 1300);
    } else { busy = true; setTimeout(() => { [x, y].forEach(k => { el[k].classList.remove('up'); el[k].textContent = '?'; el[k].setAttribute('aria-label', `${k + 1}-карта`); }); busy = false; }, 1200); }
  });
}
function finish(t, g, s) {
  const p = me(); let cup = false;
  if (t) { const was = games(t).every(x => got(t, x.id)); (p.st[t.id] ||= {})[g] = Math.max(got(t, g), s); cup = !was && games(t).every(x => got(t, x.id)); save(); }
  bar(true);
  const nx = t ? games(t).find(x => !got(t, x.id)) : null, n = nextStep();
  stage(`<div class="end">${BARS}<h2>${cup ? `«${t.kk}» тақырыбы өтілді!` : s === 3 ? 'Тамаша!' : s === 2 ? 'Жарайсың!' : 'Жақсы бастадың!'}</h2>${cup ? im('1f3c6', 'Кубок').replace('<img', '<img width="96"') : ''}${stars(s)}
  ${s < 3 ? '<p>Қайта ойнап, 3 жұлдыз жина!</p>' : ''}<div class="row" style="justify-content:center">
  ${nx ? `<button class="go" id="a">Келесі ойын<small>${nx.kk}</small></button>` : n ? `<button class="go" id="a">Келесі тақырып<small>${n[0].kk}</small></button>` : ''}<button class="go alt" id="b">Қайта ойнау</button></div></div>`);
  if ($('#a')) $('#a').onclick = () => nx ? start(t, nx.id) : go(n[0].id);
  $('#b').onclick = () => t ? start(t, g) : review();
  say(s === 3 ? 'Well done!' : 'Good job!');
}

/* ---------- оқушылар ---------- */
$('#who').onclick = () => {
  const d = document.createElement('dialog'); document.body.append(d); d.onclose = () => { d.remove(); route(); };
  let av = AV[db.players.length % AV.length], sure = -1;
  const draw = () => {
    d.innerHTML = `<h2>Кім ойнайды?</h2>${db.players.map((p, i) => `<div class="pl"><button data-i="${i}" aria-current="${i === db.cur}">${im(p.av)}<span>${esc(p.name)}</span></button>${db.players.length > 1 ? `<button class="x" data-x="${i}">${sure === i ? 'Иә, өшір' : 'Өшіру'}</button>` : ''}</div>`).join('')}
    <form><h3>Жаңа оқушы</h3><input id="pname" maxlength="24" placeholder="Аты" aria-label="Оқушының аты" autocomplete="off"><div class="avs">${AV.map(a => `<button type="button" data-a="${a}" aria-pressed="${a === av}" aria-label="Аватар">${im(a)}</button>`).join('')}</div>
    <div class="row"><button class="go">Қосу</button><button type="button" class="go alt" id="cl">Жабу</button></div></form>`;
    $$('[data-i]', d).forEach(b => b.onclick = () => { db.cur = +b.dataset.i; save(); d.close(); });
    $$('[data-x]', d).forEach(b => b.onclick = () => { const i = +b.dataset.x; if (sure !== i) sure = i; else { db.players.splice(i, 1); if (db.cur >= i && db.cur) db.cur--; sure = -1; save(); } draw(); });
    $$('[data-a]', d).forEach(b => b.onclick = () => { av = b.dataset.a; $$('[data-a]', d).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('form', d).onsubmit = e => { e.preventDefault(); const n = $('#pname').value.trim(); if (!n) return $('#pname').focus(); db.players.push(newP(n, av)); db.cur = db.players.length - 1; save(); d.close(); };
    $('#cl', d).onclick = () => d.close();
  };
  draw(); d.showModal();
};

function route() { const t = TOPICS.find(t => t.id === location.hash.slice(1)); t ? topic(t) : home(); scrollTo(0, 0); }
addEventListener('hashchange', route); route();
}
