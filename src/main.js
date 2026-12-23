/* main.js — Bubu Phonemes: hear three letter fish, catch them in order, read the word. */
import { keepFresh, version } from './update.js'; import { homeButton, screenButton } from './hub.js'; import * as W from './who.js';
import * as THREE from 'three';
import { clamp, lerp, smooth, rng } from './art.js';
import { buildWorld, basket, height } from './world.js';
import { makePerson, PEOPLE_MODELS } from './people.js';
import { makeBubu, makeLetterFish, makeTray, makeRing, makeParticles, plainFish } from './river-things.js';
import { makeObject } from './objects.js';
import { LEVELS, ALL_WORDS, LETTERS } from './words.js';
import { ICON } from './icons.js';
import * as A from './audio.js';

/* ---------- saved progress ---------- */
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const TEST = location.search === '?test'; /* testing never touches a child's progress */
const save = (k, v) => { if (TEST) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window: play without saving */ } };
const stars = {}, caught = new Set(); /* each pupil has their own (who.js) */
const count = () => W.prize('bubuphonemes', caught.size, ALL_WORDS.length, 'words');
function mine() { for (const k in stars) delete stars[k]; Object.assign(stars, W.load('fishtrap-stars2', {})); caught.clear(); const c = W.load('fishtrap-catch', []); (Array.isArray(c) ? c : Object.keys(c || {})).forEach(w => ALL_WORDS.includes(w) && caught.add(w)); if (W.now()) count(); }
mine(); W.setup({ sound: (k) => { A.start(); A.fx(k === 'yes' ? 'yes' : 'tap'); }, changed() { mine(); title(); } });
let openAll = !!load('fishtrap-unlock-all', false);
const isOpen = (i) => openAll || i === 0 || (stars[LEVELS[i - 1].id] || 0) > 0;

/* ---------- page ---------- */
const $ = (q, r = document) => r.querySelector(q), ui = $('#ui');
function el(tag, cls = '', html = '', parent = ui) { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (parent) parent.append(e); return e; }
function button(cls, icon, text, parent, fn, name = text) { const b = el('button', cls, (icon ? `<i>${ICON[icon]}</i>` : '') + (text ? `<span>${text}</span>` : ''), parent); b.setAttribute('aria-label', name); b.addEventListener('click', (e) => { A.start(); idle = 0; fn(e, b); }); return b; }
let layer = null, lookForNew = () => {};
function newLayer(cls) { if (layer) layer.remove(); layer = el('div', 'layer ' + cls); ui.prepend(layer); if (cls === 'title') { el('div', 'ver', 'v' + version, layer); lookForNew(); } return layer; }

/* ---------- three.js ---------- */
const canvas = $('#view');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
let dpr = Math.min(devicePixelRatio || 1, 2);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 0.5, 260);
const world = buildWorld(scene), bits = makeParticles(scene);

const boy = makePerson({}), girl = makePerson({ girl: true }); boy.scale.setScalar(1.36); girl.scale.setScalar(1.36); scene.add(boy, girl);
const bubu = makeBubu(); scene.add(bubu);
const store = basket(0.42, 0.42); scene.add(store);
const ring = makeRing(); scene.add(ring);
/* small fish that just swim by */
const passers = [0, 1, 2].map(i => { const f = plainFish(i); f.scale.setScalar(0.5); scene.add(f); return f; });

/* ---------- time: everything runs on the game clock, so nothing fires after a scene is left ---------- */
let now = 0, jobs = [], idle = 0;
const after = (sec, fn) => { const j = { end: now + sec, fn }; jobs.push(j); return j; };
const EASE = { io: t => t * t * (3 - 2 * t), out: t => 1 - (1 - t) ** 3, back: t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, line: t => t };
const tween = (sec, step, done, ease = 'io') => { const j = { start: now, end: now + sec, sec, step, fn: done, ease: EASE[ease] }; jobs.push(j); step(0); return j; };
const clearJobs = () => { jobs = []; };
function runJobs() { for (const j of jobs.slice()) { if (!jobs.includes(j)) continue; if (j.step) j.step(j.ease(clamp((now - j.start) / j.sec))); if (now >= j.end) { const k = jobs.indexOf(j); if (k >= 0) jobs.splice(k, 1); if (j.fn) j.fn(); } } }

/* ---------- camera: fits the play area to any screen shape ---------- */
let narrow = 0, view = 'title', camNow = null, spread = 2.5;
const VIEWS = {
  title: () => ({ t: [lerp(0.4, 0.1, narrow), lerp(1.75, 1.9, narrow), -0.6], w: lerp(11, 6.8, narrow), h: 7.2, d: [0.05, 0.24, 1] }),
  play: () => ({ t: [0, lerp(0.25, 1.0, narrow), lerp(1.15, 1.0, narrow)], w: lerp(9.8, 6.7, narrow), h: 7.1, d: [0, 0.46, 1] }),
  camp: () => ({ t: [7.15, height(7.15, -3.4) + 1.35, -3.4], w: lerp(5.4, 4.3, narrow), h: 5.0, d: [-0.1, 0.17, 1] }),
};
function camGoal() { const v = VIEWS[view](), fov = lerp(33, 46, narrow), tan = Math.tan(fov * Math.PI / 360), dist = Math.max(v.h / 2 / tan, v.w / 2 / (tan * cam.aspect)); return { t: new THREE.Vector3(...v.t), d: new THREE.Vector3(...v.d).normalize(), dist, fov }; }
function moveCam(dt, snap) {
  const g = camGoal(); if (!camNow || snap) camNow = { t: g.t.clone(), d: g.d.clone(), dist: g.dist, fov: g.fov };
  const k = 1 - Math.exp(-dt * 2.6); camNow.t.lerp(g.t, k); camNow.d.lerp(g.d, k).normalize(); camNow.dist += (g.dist - camNow.dist) * k; camNow.fov += (g.fov - camNow.fov) * k;
  cam.position.copy(camNow.t).addScaledVector(camNow.d, camNow.dist); cam.position.x += Math.sin(now * 0.25) * 0.12; cam.position.y += Math.sin(now * 0.32) * 0.06; cam.lookAt(camNow.t);
  if (Math.abs(cam.fov - camNow.fov) > 0.01) { cam.fov = camNow.fov; cam.updateProjectionMatrix(); }
  world.far(camNow.dist);
}
const spot = { boy: [0, 0], girl: [0, 0] };
function placeCast() {
  if (view === 'camp') {
    boy.position.set(6.25, height(6.25, -3.4), -3.4); boy.rotation.y = 0.15; girl.position.set(8.05, height(8.05, -3.4), -3.4); girl.rotation.y = -0.2;
    boy.userData.pose('cheer'); girl.userData.pose('cheer'); bubu.position.set(7.1, height(7.1, -4.4) + 0.58, -4.4); bubu.rotation.set(0, -0.35, 0); store.position.set(7.15, height(7.15, -2.7), -2.7);
    world.moveLegs(0, -99); return;
  }
  const bx = lerp(-3.7, -2.35, narrow), gx = lerp(3.9, 2.35, narrow), gz = lerp(-1.3, -1.7, narrow);
  boy.position.set(bx, -0.42, -0.35); boy.rotation.y = 0.5; world.moveLegs(bx, -0.35);
  girl.position.set(gx - 0.1, 0.44, gz + 0.3); girl.rotation.y = -0.38; world.moveSeat(gx, gz);
  store.position.set(gx + 0.78, 0.72, gz + 0.12);
  bubu.position.set(bx + 1.0, 0.3, 0.62); bubu.rotation.set(0, -0.16, 0.05);
}
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = w / h; narrow = clamp((1.3 - cam.aspect) / 0.7); spread = lerp(2.6, 2.0, narrow); cam.updateProjectionMatrix(); placeCast(); if (game) layout(); moveCam(0, true);
}

/* ---------- speech bubbles and the pointing hand ---------- */
const says = { boy: el('div', 'say'), girl: el('div', 'say') }, hand = el('div', 'hand', ICON.hand);
for (const s of Object.values(says)) s.setAttribute('role', 'status');
let speaker = null;
function say(who, text) { speaker = who; for (const k in says) says[k].classList.toggle('on', k === who && !!text); if (!who) return; const b = says[who]; b.innerHTML = text; b.classList.remove('side'); b.tall = b.offsetHeight; b.classList.add('side'); b.classList.remove('wrap'); b.wide = b.offsetWidth; /* width on one line */ (who === 'boy' ? boy : girl).userData.say(0.5 + text.length * 0.05); }
const v3 = new THREE.Vector3();
const project = (p) => { v3.copy(p).project(cam); return [(v3.x + 1) / 2 * innerWidth, (1 - v3.y) / 2 * innerHeight]; };
let pointAt = null, pointWait = 0;      /* a function giving [x, y] on screen */
const point = (fn, wait = 3) => { pointAt = fn; pointWait = wait; idle = 0; };
const onEl = (e) => () => { if (!e.isConnected) return null; const r = e.getBoundingClientRect(); return [r.left + r.width * 0.62, r.top + r.height * 0.62]; };
const onObj = (o, dy = 0) => () => o.parent ? project(new THREE.Vector3(0, dy, 0).add(o.getWorldPosition(new THREE.Vector3()))) : null;
/* top edge of the letters or pictures between two screen positions: bubbles stay above it */
function lettersTop(x0, x1) {
  let low = innerHeight; if (!game || !['listen', 'catch', 'read'].includes(game.phase)) return low; const read = game.phase === 'read';
  for (let i = 0; i < 3; i++) { const c = project(new THREE.Vector3(fishX(i), read ? 1.62 : 1.66, FZ)), e = project(new THREE.Vector3(fishX(i) + (read ? 0.95 : 0.62), 1, FZ)), r = Math.abs(e[0] - c[0]); if (c[0] + r > x0 && c[0] - r < x1) low = Math.min(low, c[1]); }
  return low;
}
function overlay() {
  if (speaker) { const who = speaker === 'boy' ? boy : girl, b = says[speaker], [x, y] = project(who.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, who.userData.poseName.startsWith('sit') ? 2.2 : 2.35, 0))), w = b.offsetWidth, h = b.offsetHeight, u = innerWidth / 100, top = layer && $('.bar', layer) ? $('.bar', layer).getBoundingClientRect().bottom + 6 : 8, X = clamp(x - w / 2, u * 1.5, innerWidth - w - u * 1.5), camp = view === 'camp' && narrow < 0.5, room = y - b.tall - 18 >= top && !camp, toLeft = speaker === 'girl' && !camp; let X2 = X, Y = y - h - 18;
    /* no room over the head: sit beside it, over the river, so no face is covered */
    b.classList.toggle('side', !room); b.classList.toggle('left', !room && toLeft); if (!room) { const g = project(who.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(toLeft ? -0.62 : 0.62, 1.35, 0))); b.classList.toggle('wrap', b.wide > (toLeft ? g[0] : innerWidth - g[0]) - 24 - u); X2 = clamp(toLeft ? g[0] - w - 16 : g[0] + 16, u, innerWidth - w - u); const low = lettersTop(X2, X2 + w), bar = $('.bar', layer), br = bar && bar.getBoundingClientRect(), up = br && X2 < br.right + 8 && X2 + w > br.left - 8 ? top : 8;
      Y = Math.max(up, Math.min(g[1] - h * 0.62, low - h - 8)); b.style.setProperty('--ty', clamp((g[1] - Y) / h * 100, 22, 78) + '%'); }
    b.style.transform = `translate(${X2 | 0}px,${Y | 0}px)`; b.style.setProperty('--tail', clamp((x - X) / w * 100, 14, 86) + '%'); }
  const p = pointAt && idle > pointWait ? pointAt() : null; hand.classList.toggle('on', !!p);
  if (p) { const k = Math.abs(Math.sin(now * 3.4)); hand.style.transform = `translate(${p[0] - hand.offsetWidth * 0.4 + k * 7}px,${p[1] - 6 + k * 12}px) rotate(-14deg)`; }
}

/* ---------- pictures of the 3D models for cards ---------- */
const pics = {}; let shotR = null;
function person(w) { const p = PEOPLE_MODELS[w](), g = new THREE.Group(), b = new THREE.Box3().setFromObject(p), k = 1 / (b.max.y - b.min.y); p.scale.setScalar(k * 1.12); p.position.y = -b.min.y * k; g.add(p); return g; }
const models = {};
const model = (w) => models[w] ||= PEOPLE_MODELS[w] ? person(w) : makeObject(w);
function picture(w) {
  if (pics[w]) return pics[w];
  if (!shotR) { shotR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); shotR.setSize(200, 200, false); shotR.sc = new THREE.Scene(); shotR.sc.add(new THREE.HemisphereLight(0xeaf6ff, 0x9a8a5a, 1.7)); const d = new THREE.DirectionalLight(0xfff0d0, 2.4); d.position.set(3, 6, 5); shotR.sc.add(d); shotR.cam = new THREE.PerspectiveCamera(22, 1, 0.1, 20); }
  const o = PEOPLE_MODELS[w] ? person(w) : makeObject(w); shotR.sc.add(o); const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()); shotR.cam.position.set(c.x, c.y + 0.75, c.z + 3.2); shotR.cam.lookAt(c); shotR.render(shotR.sc, shotR.cam); pics[w] = shotR.domElement.toDataURL(); shotR.sc.remove(o);
  o.traverse(m => m.geometry && m.geometry.dispose()); return pics[w];
}
const donePics = () => { if (shotR) { shotR.dispose(); shotR.forceContextLoss(); shotR = null; } };

/* ---------- shared corner buttons ---------- */
function soundButton(parent) { button('btn round small', A.isMuted() ? 'off' : 'on', '', parent, (e, b) => { A.mute(!A.isMuted()); $('i', b).innerHTML = ICON[A.isMuted() ? 'off' : 'on']; }, 'Sound'); }

/* ---------- title ---------- */
let game = null;
function clean() { clearJobs(); A.hush(); say(null); point(null); ring.visible = false; if (game) { [...game.fish, ...game.trays].forEach(o => o.parent && o.parent.remove(o)); game = null; } bubu.visible = true; }
function title() {
  clean(); view = 'title'; placeCast(); boy.userData.pose('wave'); girl.userData.pose('sit'); [boy, girl].forEach(p => p.userData.look('smile'));
  const L = newLayer('title'), sign = el('div', 'logo', '<h1><img src="logo.png" alt="Bubu Phonemes" draggable="false"></h1><p hidden></p>', L);
  homeButton((tap) => { if (L.isConnected) button('btn round small', 'home', '', el('div', 'corner l', '', L), () => { A.fx('tap'); tap(); }, 'All games'); });
  const menu = el('div', 'menu', '', L), go = button('btn go', 'play', 'Play', menu, () => { A.fx('yes'); W.need(map); }); button('btn', 'ear', 'Letter sounds', menu, practice);
  W.chip(L); const c = el('div', 'corner r', '', L); soundButton(c);
  screenButton((tap) => button('btn round small', 'full', '', c, tap, 'Full screen'));
  /* teacher: hold the logo for 3 seconds to open or close every level */
  let held = 0; const off = () => clearTimeout(held); sign.addEventListener('pointerdown', () => { off(); held = setTimeout(() => { openAll = !openAll; save('fishtrap-unlock-all', openAll); $('p', sign).hidden = false; $('p', sign).textContent = openAll ? 'All places are open.' : 'Places open one by one.'; }, 3000); }); for (const e of ['pointerup', 'pointerleave', 'pointercancel']) sign.addEventListener(e, off);
  point(onEl(go), 1.5);
}

/* ---------- practice: tap any letter, hear its sound, as often as you like ---------- */
function practice() {
  clean(); view = 'title'; placeCast(); boy.userData.pose('idle'); girl.userData.pose('sit');
  const L = newLayer('board'); el('h2', '', 'Tap a letter. Listen!', L); const grid = el('div', 'letters', '', L); let turn = 0;
  const first = LETTERS.map(ch => button(`letter ${'aeiou'.includes(ch) ? 'v' : ''}`, null, ch, grid, (e, b) => { const mine = ++turn; A.start().then(() => { if (mine !== turn || !b.isConnected) return; for (const x of grid.children) x.classList.remove('lit'); b.classList.add('lit', 'heard'); after(Math.max(0.45, A.sound(ch)), () => { if (mine === turn) b.classList.remove('lit'); }); }); point(null); }, 'letter ' + ch))[0];
  button('btn round small', 'home', '', el('div', 'corner l', '', L), title, 'Home'); soundButton(el('div', 'corner r', '', L)); point(onEl(first), 2);
}

/* ---------- choose a fishing place ---------- */
const starRow = (n) => [0, 1, 2].map(i => ICON.star.replace('<svg', `<svg style="--c:${i < n ? '#ffc933' : '#d8cba6'}"`)).join('');
function map() {
  clean(); view = 'title'; placeCast(); boy.userData.pose('idle'); girl.userData.pose('sit');
  const L = newLayer('board'); el('h2', '', 'Pick a place to fish', L); const grid = el('div', 'cards', '', L);
  let nowI = LEVELS.findIndex((l, i) => isOpen(i) && !stars[l.id]); if (nowI < 0) nowI = LEVELS.length - 1; let target = null;
  LEVELS.forEach((l, i) => { const open = isOpen(i), mix = l.id === 'mix'; const b = button(`card ${open ? '' : 'shut'} ${mix ? 'mix' : ''} ${i === nowI ? 'now' : ''}`, null, '', grid, () => { if (!open) { A.fx('no'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); idle = 99; return; } A.fx('tap'); start(i); }, open ? `Letter ${l.id}` : `Letter ${l.id}, locked`);
    b.innerHTML = `<b>${mix ? 'aeiou' : l.id}</b><img alt="" src="${picture(l.show)}">` + (open ? `<div class="st">${starRow(stars[l.id] || 0)}</div>` : `<u>${ICON.lock}</u>`); if (i !== nowI) b.style.animationDelay = i * 0.05 + 's'; else target = b; });
  donePics();
  const a = el('div', 'corner l', '', L); button('btn round small', 'home', '', a, title, 'Home');
  const c = el('div', 'corner r', '', L); button('btn round small', 'basket', '', c, shelf, 'My catch'); soundButton(c);
  point(onEl(target), 2);
}
function shelf() {
  A.fx('tap'); clean(); const L = newLayer('board'); el('h2', '', `My catch: ${caught.size}`, L); const s = el('div', 'shelf', '', L);
  [...ALL_WORDS].sort((a, b) => caught.has(b) - caught.has(a)).forEach(w => { if (!caught.has(w)) return el('div', 'got none', '', s).style.height = 'calc(var(--u) * 10.4)'; const b = button('got', null, '', s, () => { A.word(w); }, w); b.innerHTML = `<img alt="" src="${picture(w)}"><span>${w}</span>`; });
  donePics(); const a = el('div', 'corner l', '', L); const h = button('btn round small', 'home', '', a, map, 'Back'); point(onEl(h), 9);
}

/* ---------- one level: five words ---------- */
const CLASH = [['dad', 'mum', 'kid'], ['tin', 'bin', 'pot'], ['net', 'rod'], ['bug', 'web'], ['bus', 'van'], ['pan', 'pot'], ['pin', 'pen'], ['rat', 'bat']];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function pickWords(l) { const pool = shuffle(l.words).sort((a, b) => caught.has(a) - caught.has(b)); if (l.id !== 'mix') return shuffle(pool.slice(0, 5)); return shuffle([...'aeiou'].map(v => pool.find(w => w[1] === v))); }
function options(w) { const ok = shuffle(ALL_WORDS.filter(x => x !== w && !CLASH.some(c => c.includes(w) && c.includes(x)))), near = ok.find(x => x[1] === w[1]), far = ok.find(x => x[1] !== w[1] && !CLASH.some(c => c.includes(near) && c.includes(x))); return shuffle([w, near, far]); }
function start(i) {
  clean(); view = 'play'; placeCast(); boy.userData.pose('hold'); girl.userData.pose('sit');
  game = { li: i, level: LEVELS[i], words: pickWords(LEVELS[i]), n: 0, slips: 0, fish: [], trays: [], phase: '' };
  const L = newLayer('play'); const a = el('div', 'corner l', '', L); button('btn round small', 'home', '', a, map, 'Home'); soundButton(el('div', 'corner r', '', L));
  game.bar = el('div', 'bar', game.words.map(() => `<i>${ICON.fish}</i>`).join(''), L); game.dock = el('div', 'dock', '', L);
  after(0.5, nextWord);
}
const fishX = (i) => (i - 1) * spread + 0.1, FZ = 2.0;
function layout() { /* after the screen turns or resizes */
  game.fish.forEach((f, i) => { if (f.userData.home) f.userData.home.x = fishX(i); if (f.userData.rest) f.position.x = fishX(i); }); game.trays.forEach((t, i) => { if (t.userData.rest) t.position.x = fishX(i); });
}
function nextWord() {
  const g = game; g.word = g.words[g.n]; g.slip = false; g.phase = 'listen'; g.dock.innerHTML = ''; g.trays.forEach(t => scene.remove(t)); g.trays = []; g.caught = 0; say(null); point(null);
  boy.userData.pose('hold'); girl.userData.pose('sit'); [boy, girl].forEach(p => p.userData.look('smile'));
  g.fish = [...g.word].map((ch, i) => {
    const f = makeLetterFish(ch, (i + g.n) % 3); f.position.set(9 + i * 1.6, 0.12, FZ + 0.4); f.userData.i = i; scene.add(f);
    after(0.15 + i * 0.28, () => tween(1.5, (t) => { f.position.x = lerp(9 + i * 1.6, fishX(i), t); f.position.z = lerp(FZ + 0.6, FZ, t); }, () => { f.userData.rest = true; world.splash(f.position.x, FZ, 0.8); }, 'out')); return f; });
  A.fx('small');
  after(1.6, () => { say('girl', g.n === 0 ? 'Tap a fish. <br>Listen!' : 'Listen to the fish.'); aimListen(g.n === 0 ? 0.6 : 3); });
}
function aimListen(wait) { const f = game.fish.find(x => !x.userData.heard); ring.visible = false; if (f) { ring.visible = true; ring.userData.on = f; point(onObj(f, 0.55), wait); } }
/* the fish says its sound: letter turns gold, fish hops */
function sing(f, hop = 0.75) { A.sound(f.userData.ch); f.userData.mark(true); f.userData.glow = now + 0.7; if (f.userData.hop) return; f.userData.hop = true; const y = 0.12; world.splash(f.position.x, f.position.z, 1); bits.drops(f.position.x, f.position.z, 12, 0.8); tween(0.55, (t) => { f.position.y = y + Math.sin(t * Math.PI) * hop; f.rotation.z = -Math.sin(t * 6.28) * 0.25; }, () => { f.userData.hop = false; f.position.y = y; f.rotation.z = 0; bits.drops(f.position.x, f.position.z, 10, 0.7); }, 'line'); }
function tapFish(f) {
  const g = game, u = f.userData; if (!u.rest) return; idle = 0;
  if (g.phase === 'listen') {
    sing(f); u.heard = true;
    if (g.fish.every(x => x.userData.heard)) { if (!g.ready) { g.ready = true; ring.visible = false; after(0.8, () => { if (g !== game || g.phase !== 'listen') return; say('boy', 'Tap again, <br>or catch!'); const b = button('btn go', 'bubu', 'Catch', g.dock, toCatch); point(onEl(b), 4); }); } }
    else aimListen(2.2);
    return;
  }
  if (g.phase !== 'catch' || u.taken) return;
  if (u.i !== g.caught) { sing(f, 0.3); say('boy', g.caught ? 'Not yet. <br>Tap the ring.' : 'Start here. <br>Tap the ring.'); point(onObj(g.fish[g.caught], 0.55), 0.7); return; }
  /* right fish: swims into the bubu, its letter lands on the board */
  u.taken = true; u.rest = false; g.caught++; sing(f, 0.2); ring.visible = false; const from = f.position.clone(), i = u.i;
  after(0.6, () => { const to = new THREE.Vector3(); tween(0.75, (t) => { to.copy(bubu.position).add(new THREE.Vector3(1.25, -0.05, 0.1)); f.position.lerpVectors(from, to, t); f.position.y += Math.sin(t * 3.14) * 0.9; f.scale.setScalar(lerp(1, 0.42, t)); u.sprite.material.opacity = 1 - smooth(0.7, 1, t); }, () => { scene.remove(f); A.fx('in'); bits.drops(bubu.position.x + 1.2, bubu.position.z, 18); world.splash(bubu.position.x + 1.1, bubu.position.z, 1.2); boy.userData.pose('pull'); after(0.6, () => { if (g.phase !== 'end' && boy.userData.poseName === 'pull') boy.userData.pose('hold'); }); fillTile(i); }); });
  const mine = g.caught; /* fast tapping: only the newest catch moves the game on, and only once */
  after(0.7, () => { if (g.caught !== mine) return; if (mine < 3) { ring.visible = true; ring.userData.on = g.fish[g.caught]; say('boy', g.caught === 1 ? 'Now this one.' : 'Last one!'); point(onObj(g.fish[g.caught], 0.55), 2.5); } else { say(null); point(null); after(1.15, toRead); } });
}
function board(empty) { const g = game; g.dock.innerHTML = ''; const t = el('div', 'tiles', '', g.dock); g.tiles = [...g.word].map((ch, i) => { const b = button(`tile ${'aeiou'.includes(ch) ? 'v' : ''} ${empty ? 'empty' : ''}`, null, empty ? '' : ch, t, () => { if (b.classList.contains('empty')) return; if (g.lit) { g.lit.forEach(j => { const k = jobs.indexOf(j); if (k >= 0) jobs.splice(k, 1); }); g.lit = null; g.tiles.forEach(x => x.classList.remove('lit')); } A.sound(ch); light(i, 0.5); }, 'letter ' + ch); return b; }); }
function fillTile(i) { const b = game.tiles[i]; b.classList.remove('empty'); b.innerHTML = `<span>${game.word[i]}</span>`; }
function light(i, sec) { const b = game.tiles[i]; b.classList.add('lit'); after(sec, () => b.classList.remove('lit')); }
function toCatch() { const g = game; if (g.phase !== 'listen') return; g.phase = 'catch'; A.fx('tap'); board(true); g.fish.forEach(f => f.userData.mark(false)); g.ready = false; ring.visible = true; ring.userData.on = g.fish[0]; say('boy', 'Tap the first fish!'); point(onObj(g.fish[0], 0.55), 1.2); }
function readOut() { const g = game, b = A.blend(g.word); if (g.lit) g.lit.forEach(j => { const k = jobs.indexOf(j); if (k >= 0) jobs.splice(k, 1); }); g.tiles.forEach(t => t.classList.remove('lit')); g.lit = b.steps.flatMap(s => [after(s.at, () => g.tiles[s.i].classList.add('lit')), after(s.at + s.len + 0.03, () => g.tiles[s.i].classList.remove('lit'))]); return b.total; }
function toRead() {
  const g = game; if (g.phase !== 'catch') return; g.phase = 'read'; g.done = false; const hear = button('btn round', 'ear', '', g.dock, () => { readOut(); }, 'Listen again'); g.dock.prepend(hear); g.hear = hear;
  const total = readOut(); say('girl', 'Read the word.');
  const opts = options(g.word); g.opts = opts;
  g.trays = opts.map((w, i) => { const t = new THREE.Group(), tray = makeTray(), m = model(w), hold = new THREE.Group(); m.scale.setScalar(1.42); hold.add(m); hold.position.y = 0.12; t.add(tray, hold); const hit = new THREE.Mesh(new THREE.SphereGeometry(1.12, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.7; hit.userData.owner = t; t.add(hit); t.userData = { w, hold, m, hit, tray }; t.position.set(10 + i * 2, 0.06, FZ - 0.1); scene.add(t);
    after(0.7 + i * 0.2, () => tween(1.7, (k) => { t.position.x = lerp(10 + i * 2, fishX(i), k); }, () => { t.userData.rest = true; world.splash(t.position.x, FZ, 0.9); }, 'out')); return t; });
  after(Math.max(2.8, total), () => { if (g.done || g.missed === g.word) return; say('girl', 'Tap the picture!'); point(onEl(hear), 7); });
}
function tapTray(t) {
  const g = game, u = t.userData; if (g.phase !== 'read' || !u.rest) return; idle = 0;
  if (g.done) { if (u.w === g.word) { A.word(g.word); hopTray(t); } return; }
  if (u.w !== g.word) { if (u.busy) return; u.busy = true; g.slip = true; A.fx('no'); girl.userData.look('think'); say('girl', 'No. <br>Listen again.'); const x = t.position.x; tween(0.5, (k) => { t.position.x = x + Math.sin(k * 18) * 0.13 * (1 - k); }, () => { u.busy = false; layout(); }, 'line'); after(0.6, () => { if (!g.done) readOut(); }); after(2.4, () => { if (!g.done) girl.userData.look('smile'); }); point(onObj(g.trays.find(q => q.userData.w === g.word), 0.6), g.missed === g.word ? 2.5 : 8); g.missed = g.word; return; }
  /* right! */
  g.done = true; if (g.lit) { g.lit.forEach(j => { const k = jobs.indexOf(j); if (k >= 0) jobs.splice(k, 1); }); g.lit = null; } if (g.slip) g.slips++; point(null); A.hush(); const said = A.word(g.word); after(said + 0.15, () => A.fx('yes')); /* the word alone first, then the chime */ caught.add(g.word); W.save('fishtrap-catch', [...caught]); count();
  g.tiles.forEach((b, i) => after(0.35 + i * 0.05, () => b.classList.add('lit'))); after(1.7, () => g.tiles.forEach(b => b.classList.remove('lit')));
  boy.userData.pose('cheer'); boy.userData.look('happy'); girl.userData.pose('sitcheer'); girl.userData.look('happy'); say('girl', `Yes! ${g.word}!`); bits.stars(t.position.x, 1, t.position.z); hopTray(t);
  g.trays.filter(q => q !== t).forEach((q, i) => { q.userData.rest = false; world.splash(q.position.x, q.position.z, 0.8); tween(0.7, (k) => { q.scale.setScalar(Math.max(0.01, 1 - k)); }, () => scene.remove(q)); });
  g.bar.children[g.n].classList.add('on');
  after(1.7, () => { boy.userData.pose('hold'); girl.userData.pose('sit'); g.hear.remove(); const b = button('btn go', 'next', '', g.dock, () => { b.disabled = true; A.fx('tap'); stash(t); }, 'Next'); point(onEl(b), 3); });
}
function hopTray(t) { const h = t.userData.hold; if (t.userData.hop) return; t.userData.hop = true; tween(0.8, (k) => { h.position.y = 0.12 + Math.abs(Math.sin(k * 6.28)) * 0.6 * (1 - k * 0.4); h.rotation.y = k * 6.283; }, () => { t.userData.hop = false; h.rotation.y = 0; h.position.y = 0.12; }, 'line'); }
/* the thing goes into the girl's basket, then the next fish come */
function stash(t) {
  if (game.phase !== 'read') return; const g = game, h = t.userData.hold; g.phase = 'stash'; t.userData.rest = false; g.dock.innerHTML = ''; say(null); point(null); const from = h.getWorldPosition(new THREE.Vector3()), p = new THREE.Vector3();
  tween(0.85, (k) => { p.lerpVectors(from, store.position, k); p.y += Math.sin(k * 3.14) * 1.9 + 0.2; t.worldToLocal(p); h.position.copy(p); h.scale.setScalar(lerp(1, 0.22, k)); h.rotation.y = k * 7; }, () => { h.visible = false; A.fx('star'); bits.stars(store.position.x, store.position.y + 0.5, store.position.z, 16); tween(0.3, (k) => store.scale.setScalar(1 + Math.sin(k * 3.14) * 0.25)); tween(0.6, (k) => t.scale.setScalar(Math.max(0.01, 1 - k)), () => scene.remove(t)); });
  after(1.7, () => { g.n++; if (g.n < g.words.length) nextWord(); else finish(); });
}

/* ---------- the end: by the campfire ---------- */
function finish() {
  const { li, slips, level } = game, got = slips <= 1 ? 3 : slips <= 3 ? 2 : 1; stars[level.id] = Math.max(stars[level.id] || 0, got); W.save('fishtrap-stars2', stars); clean(); view = 'camp'; placeCast(); [boy, girl].forEach(p => p.userData.look('happy')); moveCam(0, true); A.fx('win');
  const L = newLayer('end'), s = el('div', 'stars', ICON.star.repeat(3), L), row = el('div', 'row', '', L); [...s.children].slice(0, got).forEach((e, i) => after(0.5 + i * 0.4, () => { e.classList.add('on'); A.fx('star'); }));
  after(0.4, () => say('girl', 'We did it!')); bits.stars(7.1, 2.6, -3.4, 60); after(0.8, () => bits.stars(6.2, 2.9, -3.4, 40)); after(1.5, () => bits.stars(8.1, 2.9, -3.4, 40));
  const more = li + 1 < LEVELS.length; after(1.4, () => { button('btn', 'again', 'Again', row, () => { A.fx('tap'); start(li); }); const b = button('btn go', more ? 'next' : 'home', more ? 'Next' : 'Home', row, () => { A.fx('tap'); map(); }); b.dataset.back = ''; point(onEl(b), 2.5); });
}

/* ---------- touch ---------- */
const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
canvas.addEventListener('pointerdown', (e) => {
  idle = Math.min(idle, 0.5); m2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(m2, cam);
  if (game) { const set = game.phase === 'read' ? game.trays : ['listen', 'catch'].includes(game.phase) ? game.fish : [], h = ray.intersectObjects(set.filter(o => o.parent).map(o => o.userData.hit))[0]; if (h) { const o = h.object.userData.owner; game.phase === 'read' ? tapTray(o) : tapFish(o); return; } }
  /* touching the water makes rings, just for fun */
  const t = -ray.ray.origin.y / ray.ray.direction.y; if (t > 0) { const x = ray.ray.origin.x + ray.ray.direction.x * t, z = ray.ray.origin.z + ray.ray.direction.z * t; if (height(x, z) < -0.1 && z < 9) { world.splash(x, z, 0.8); bits.drops(x, z, 7, 0.6); A.fx('small'); } }
});
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', () => { idle = 0; });
addEventListener('resize', resize);

/* ---------- main loop ---------- */
let last = 0, slow = 0, frames = 0;
function step(dt) {
  now += dt; idle += dt; runJobs(); world.tick(now, dt); boy.userData.tick(now, dt); girl.userData.tick(now, dt); bits.tick(dt); ring.userData.tick(now); moveCam(dt);
  if (ring.visible && ring.userData.on) ring.position.set(ring.userData.on.position.x - 0.05, 0.08, ring.userData.on.position.z);
  if (view !== 'camp') { bubu.position.y = 0.3 + Math.sin(now * 1.7) * 0.035; bubu.rotation.z = 0.05 + Math.sin(now * 1.3) * 0.02; }
  if (game) { game.fish.forEach((f, i) => { const u = f.userData; if (!f.parent) return; u.fish.position.y = Math.sin(now * 2 + i * 1.7) * 0.05; u.sprite.position.y = 0.95 + Math.sin(now * 2 + i * 1.7) * 0.05; const s = 1.12 * (u.glow > now ? 1.22 : 1); u.sprite.scale.setScalar(lerp(u.sprite.scale.x, s, Math.min(1, dt * 14))); if (u.glow && u.glow < now && !(u.heard && game.phase === 'listen') && !u.taken) { u.mark(false); u.glow = 0; } });
    game.trays.forEach((t, i) => { t.position.y = 0.06 + Math.sin(now * 1.6 + i * 2) * 0.03; t.rotation.z = Math.sin(now * 1.2 + i) * 0.025; if (!t.userData.hop && game.phase === 'read') t.userData.hold.rotation.y = Math.sin(now * 0.9 + i) * 0.3; }); }
  passers.forEach((f, i) => { const s = 17, x = s / 2 - ((now * (0.55 + i * 0.14) + i * 6) % s), z = [0.9, -2.6, 4.6][i]; f.position.set(x, -0.33, z + Math.sin(x + i) * 0.35); f.visible = height(f.position.x, f.position.z) < -0.5; });
  overlay();
}
function frame(ms) {
  requestAnimationFrame(frame); if (W.isOpen()) { last = ms; return; } const raw = (ms - last) / 1000 || 0; last = ms; step(Math.min(raw, 0.05)); renderer.render(scene, cam);
  /* weak phone: draw fewer pixels, then drop shadows */
  if (raw < 0.5 && ++frames > 60) { slow += raw > 0.03 ? 1 : 0; if (frames > 150) { if (slow > 45) { if (dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.35); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); } else if (world.sun.castShadow) world.sun.castShadow = false; else world.lite(); } frames = 60; slow = 0; } }
}

document.fonts.load('700 40px Readable').catch(() => {}).then(() => {
  resize(); title(); step(0.016); renderer.render(scene, cam); requestAnimationFrame(frame); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 600);
});
if (TEST) window.__ft = { VIEWS, look: (v) => { VIEWS.dbg = () => v; view = 'dbg'; moveCam(0, true); renderer.render(scene, cam); }, step: (s) => { for (let t = 0; t < s; t += 0.03) step(0.03); renderer.render(scene, cam); }, info: () => renderer.info.render, get game() { return game; }, A, tapFish, tapTray, start, finish, toCatch, scene, cam, get dpr() { return dpr; }, caught, shelf, ALL_WORDS, practice, world, boy, girl };
lookForNew = keepFresh(() => !!layer && layer.classList.contains('title') && !W.isOpen());
