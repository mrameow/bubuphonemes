/* river-things.js — the bubu fish trap, the letter fish, floating trays, rings, splashes. */
import * as THREE from 'three';
import { PAL, G, Builder, softEdge, toon, toonVC, RAMP, OUTLINE, EDGE, hullMaterial, addHullNormals, canvasTex, rng, lerp, smooth, clamp } from './art.js';
import { clock } from './world.js';

/* ---------- bubu: open bamboo barrel, mouth at +x, tied tail at -x ---------- */
export function makeBubu() {
  const b = new Builder(), N = 30;
  /* radius along the trap: wide mouth, slight belly, tapering to the tied tail */
  const prof = [[1.0, 0.5], [0.62, 0.515], [0.2, 0.52], [-0.2, 0.49], [-0.55, 0.38], [-0.82, 0.24], [-0.98, 0.17]];
  const rad = (x) => { for (let i = 1; i < prof.length; i++) if (x >= prof[i][0]) return lerp(prof[i][1], prof[i - 1][1], (x - prof[i][0]) / (prof[i - 1][0] - prof[i][0])); return 0.17; };
  for (let i = 0; i < N; i++) {
    const a = i / N * 6.283, c = Math.cos(a), s = Math.sin(a);
    b.add(G.tube(prof.map(([x, r]) => [x, c * r, s * r]), 0.021, 12, false, 5), [PAL.bamboo, PAL.bambooLight, 0xc3934a][i % 3]);
    /* inner funnel that lets fish in but not out */
    if (i % 2 === 0) b.add(G.tube([[0.98, c * 0.46, s * 0.46], [0.55, c * 0.3, s * 0.3], [0.2, c * 0.13, s * 0.13]], 0.014, 6, false, 4), 0xb88a44);
  }
  const hoop = (x, r, t, col) => b.add(G.torus(r, t, 30), col, { p: [x, 0, 0], r: [0, Math.PI / 2, 0] });
  hoop(1.0, 0.51, 0.052, PAL.bambooLight); hoop(0.93, 0.52, 0.03, PAL.bambooDark); hoop(-0.02, rad(-0.02) + 0.015, 0.02, PAL.bambooDark);
  for (const x of [0.5, -0.38]) for (const k of [-1, 1]) { const r = rad(x) + 0.022, pts = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 6.283; return [x + k * 0.03 * Math.sin(a * 8), Math.cos(a) * r, Math.sin(a) * r]; }); b.add(G.tube(pts, 0.024, 72, true, 5), PAL.rope); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; b.add(G.torus(0.053, 0.014, 8), PAL.bambooDark, { p: [1.0, Math.cos(a) * 0.51, Math.sin(a) * 0.51], r: [a, 0, 0] }); }
  /* tied tail */
  b.add(G.cyl(0.2, 0.17, 0.16, 12), 0xc79a55, { p: [-1.03, 0, 0], r: [0, 0, Math.PI / 2] }); hoop(-0.95, 0.19, 0.022, PAL.rope); hoop(-0.91, 0.195, 0.02, PAL.rope);
  b.add(G.tube([[-0.93, 0.18, 0.02], [-0.9, 0.28, 0.06], [-0.98, 0.34, 0.1]], 0.014, 6, false, 4), PAL.rope); b.add(G.tube([[-0.93, 0.18, -0.02], [-0.98, 0.27, -0.07], [-0.9, 0.33, -0.1]], 0.014, 6, false, 4), PAL.rope);
  /* twisted rope handle */
  for (const k of [0, Math.PI]) { const pts = Array.from({ length: 30 }, (_, i) => { const t = i / 29, a = t * Math.PI, tw = t * 22 + k; return [0.06 - Math.cos(a) * 0.44 + Math.cos(tw) * 0.018, 0.52 + Math.sin(a) * 0.3 + Math.sin(tw) * 0.018, Math.cos(tw) * 0.018]; }); b.add(G.tube(pts, 0.024, 50, false, 5), k ? PAL.rope : 0xbd9458); }
  for (const x of [0.5, -0.36]) b.add(G.cyl(0.05, 0.05, 0.7, 8), 0xb98d4b, { p: [x, -rad(x) - 0.045, 0], r: [Math.PI / 2, 0, 0] });
  return b.build({ outline: 0.009 });
}

/* ---------- fish ---------- */
const BEND = (inst) => `{ float w = sin(uT*7.0 + modelMatrix[3].x*2.3 + modelMatrix[3].z*3.1 - position.x*-2.6); float k = smoothstep(-0.45, 0.95, position.x); transformed.z += w*0.15*k*k; transformed.z += 0.02*w; }`;
const bendy = (m, key) => { m.onBeforeCompile = (s) => { s.uniforms.uT = clock; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + BEND()); }; m.customProgramCacheKey = () => 'bend' + key; return m; };
let fishKit;
function fishParts() {
  if (fishKit) return fishKit;
  /* body: nose at -x, tail at +x (they swim toward the trap on the left) */
  const prof = (t) => 0.3 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(0.015 + t * 0.93), 0.72)), 0.8) + 0.012 + 0.03 * smooth(0.75, 1, t);
  const nx = 22, na = 20, pos = [], uv = [], idx = [];
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= na; j++) { const t = i / nx, a = j / na * Math.PI * 2, r = prof(t); pos.push(-0.72 + t * 1.24, Math.cos(a) * r * 1.02 - 0.02 * Math.sin(t * 3.1), Math.sin(a) * r * 0.62); uv.push(t, j <= na / 2 ? j / (na / 2) : 2 - j / (na / 2)); }
  for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + na + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const body = new THREE.BufferGeometry(); body.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); body.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); body.setIndex(idx); body.computeVertexNormals();
  const tex = (top, side, belly, fin) => canvasTex(512, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(0.3, side); g.addColorStop(0.62, side); g.addColorStop(0.85, belly); g.addColorStop(1, belly); x.fillStyle = g; x.fillRect(0, h * 0, w, h);
    /* flipY: v=0 is the back, which lands at the bottom of the canvas */
    x.save(); x.translate(0, h); x.scale(1, -1); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.lineWidth = 3; for (let c = 0; c < 17; c++) for (let r = 0; r < 9; r++) { const px = 150 + c * 20, py = 20 + r * 23 + (c % 2) * 11.5; x.strokeStyle = 'rgba(60,66,58,.42)'; x.beginPath(); x.arc(px, py, 12.5, -1.35 + Math.PI, 1.35 + Math.PI); x.stroke(); x.fillStyle = 'rgba(255,255,255,.2)'; x.beginPath(); x.arc(px + 3, py - 2, 5.5, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(60,50,40,.7)'; x.lineWidth = 6; x.beginPath(); x.arc(74, h * 0.5, 62, -1.05, 1.05); x.stroke();
    x.fillStyle = 'rgba(240,120,80,.45)'; x.beginPath(); x.ellipse(98, h * 0.62, 22, 26, 0, 0, 7); x.fill();
    x.strokeStyle = 'rgba(70,45,35,.85)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, h * 0.62); x.quadraticCurveTo(22, h * 0.70, 40, h * 0.6); x.stroke(); x.restore();
  });
  const skins = [['#5f7566', '#c6cfba', '#fbf3dc', 0xef7d3c], ['#557488', '#bcd2d6', '#fbf3dc', 0xf2a03a], ['#7d6e48', '#d8cda0', '#fff3d6', 0xe4604a]].map(([a, b, c, f]) => {
    const fb = new Builder(), dk = new THREE.Color(f).multiplyScalar(0.72).getHex();
    fb.add(G.slab([[0.42, 0.03], [0.62, 0.15], [0.98, 0.34], [0.86, 0.06], [0.84, 0], [0.86, -0.06], [0.98, -0.32], [0.62, -0.15], [0.42, -0.05]], 0.035, 0.012), f);
    for (const k of [-0.22, -0.11, 0.11, 0.22]) fb.add(G.box(0.3, 0.012, 0.075), dk, { p: [0.76, k * 0.75, 0], r: [0, 0, k * 1.7] });
    fb.add(G.slab([[-0.22, 0.24], [-0.1, 0.5], [0.04, 0.46], [0.2, 0.36], [0.28, 0.17]], 0.03, 0.012), f); for (let i = 0; i < 4; i++) fb.add(G.box(0.012, 0.2, 0.065), dk, { p: [-0.07 + i * 0.075, 0.35 - i * 0.035, 0], r: [0, 0, -0.35] });
    fb.add(G.slab([[0.16, -0.18], [0.32, -0.36], [0.4, -0.3], [0.38, -0.11]], 0.03, 0.01), f); fb.add(G.slab([[-0.14, -0.25], [0.0, -0.44], [0.09, -0.4], [0.08, -0.24]], 0.03, 0.01), f);
    for (const s of [-1, 1]) { fb.add(G.slab([[0, 0], [0.24, 0.05], [0.27, -0.1], [0.12, -0.14]], 0.022, 0.008), f, { p: [-0.26, -0.08, s * 0.175], r: [s * 0.35, -s * 0.6, 0] }); fb.add(G.ball(0.063, 12), 0xfffdf4, { p: [-0.485, 0.075, s * 0.13], s: [1, 1, 0.6] }); fb.add(G.ball(0.041, 10), PAL.black, { p: [-0.497, 0.075, s * 0.157], s: [1, 1.1, 0.5] }); fb.add(G.ball(0.015, 6), 0xffffff, { p: [-0.512, 0.095, s * 0.177] }); }
    const fins = fb.geometry(); addHullNormals(fins);
    return { mat: bendy(toon(0xffffff, { map: tex(a, b, c) }), 'body'), fins };
  });
  const vc = bendy(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP }), 'vc');
  const g2 = body.clone(); addHullNormals(g2);
  const edge = (o) => { const hull = new THREE.MeshBasicMaterial({ side: THREE.BackSide, ...o }); hull.onBeforeCompile = (s) => { s.uniforms.uT = clock; s.vertexShader = 'uniform float uT; attribute vec3 hullN;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + hullN*0.016;\n' + BEND()); }; hull.customProgramCacheKey = () => 'bendhull'; return hull; };
  const hull = edge({ color: OUTLINE ? PAL.outline : 0x4d5c58 }), finHull = OUTLINE ? hull : edge({ color: EDGE, vertexColors: true });
  return fishKit = { body, bodyHull: g2, skins, vc, hull, finHull };
}
export function plainFish(kind = 0) {
  const K = fishParts(), s = K.skins[kind % 3], g = new THREE.Group();
  const a = new THREE.Mesh(K.body, s.mat), b = new THREE.Mesh(s.fins, K.vc), c = new THREE.Mesh(K.bodyHull, K.hull), d = new THREE.Mesh(s.fins, K.finHull);
  a.castShadow = true; g.add(a, b, c, d); g.traverse(o => o.raycast = () => {}); return g;
}
/* round leaf-edged disc with a letter: always faces the player */
function letterTexture(ch, on) {
  return canvasTex(256, 256, (x) => {
    x.translate(128, 128); const R = rng(ch.charCodeAt(0));
    x.fillStyle = 'rgba(50,34,18,.28)'; x.beginPath(); x.arc(0, 7, 111, 0, 7); x.fill();
    for (let i = 0; i < 18; i++) { x.save(); x.rotate(i / 18 * 6.283); x.fillStyle = on ? (i % 2 ? '#f6b52e' : '#ffd66a') : (i % 2 ? '#4f8a34' : '#78b048'); x.beginPath(); x.moveTo(-22, -88); x.quadraticCurveTo(-8 + R() * 8, -132, 22, -96); x.quadraticCurveTo(0, -80, -22, -88); x.fill(); x.restore(); }
    x.fillStyle = '#7b5327'; x.beginPath(); x.arc(0, 0, 99, 0, 7); x.fill(); x.fillStyle = on ? '#fff3c4' : '#fffaf0'; x.beginPath(); x.arc(0, 0, 90, 0, 7); x.fill();
    x.fillStyle = '#3a2010'; x.font = '700 150px Readable'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(ch, 0, 'gjpqy'.includes(ch) ? 30 : 'bdfhklt'.includes(ch) ? 54 : 42);
  });
}
export function makeLetterFish(ch, kind) {
  const g = new THREE.Group(), fish = plainFish(kind); fish.scale.setScalar(1.18); g.add(fish);
  const off = letterTexture(ch, false), on = letterTexture(ch, true);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: off, transparent: true, depthTest: false, fog: false })); s.scale.setScalar(1.12); s.position.set(-0.04, 0.95, 0.1); s.renderOrder = 6; s.raycast = () => {}; g.add(s);
  const hit = new THREE.Mesh(new THREE.SphereGeometry(0.98, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.45; g.add(hit);
  g.userData = { ch, fish, sprite: s, hit, heard: false, mark(v) { s.material.map = v ? on : off; } };
  hit.userData.owner = g; return g;
}

/* ---------- floating woven tray for the picture choices ---------- */
export function makeTray() {
  const b = new Builder();
  b.add(G.cyl(0.92, 0.8, 0.13, 26), 0xc4934b, { p: [0, 0, 0], top: 0xe2bc74 }); b.add(G.torus(0.9, 0.065, 30), PAL.bambooDark, { p: [0, 0.07, 0], r: [Math.PI / 2, 0, 0] });
  for (let i = -5; i <= 5; i++) { const L = 2 * Math.sqrt(0.7 - (i * 0.15) ** 2); if (L > 0) { b.add(G.box(L, 0.012, 0.05), i % 2 ? 0xf0d49a : 0xcfa25a, { p: [0, 0.072, i * 0.15] }); b.add(G.box(0.05, 0.014, L), i % 2 ? 0xd9b26a : 0xf0d49a, { p: [i * 0.15, 0.073, 0] }); } }
  return softEdge(b.build({ outline: 0.018 }));
}

/* ---------- green ring that says "tap here" ---------- */
export function makeRing(color = 0x9dff7a) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color, transparent: true, depthTest: false, fog: false });
  const r = [0, 1].map(() => { const q = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.0, 40), m.clone()); q.rotation.x = -Math.PI / 2; q.renderOrder = 2; q.raycast = () => {}; g.add(q); return q; });
  g.visible = false;
  g.userData.tick = (t) => { if (g.visible) r.forEach((q, i) => { const k = (t * 0.75 + i * 0.5) % 1; q.scale.setScalar(0.75 + k * 0.65); q.material.opacity = 1 - k; }); };
  return g;
}

/* ---------- droplets and sparkles ---------- */
export function makeParticles(scene, max = 160) {
  const g = new THREE.IcosahedronGeometry(0.06, 0), m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ fog: false }), max), P = Array.from({ length: max }, () => ({ life: 0 })), o = new THREE.Object3D(), c = new THREE.Color();
  m.frustumCulled = false; m.raycast = () => {}; for (let i = 0; i < max; i++) { o.scale.setScalar(0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(0xffffff)); } scene.add(m);
  let n = 0;
  const emit = (x, y, z, count, colors, { up = 3, out = 1.6, life = 0.8, grav = 8, size = 1 } = {}) => { for (let i = 0; i < count; i++) { const p = P[n], a = Math.random() * 6.283, r = Math.random() * out; Object.assign(p, { x, y, z, vx: Math.cos(a) * r, vz: Math.sin(a) * r, vy: up * (0.45 + Math.random() * 0.7), life, max: life, grav, size: size * (0.6 + Math.random() * 0.8) }); m.setColorAt(n, c.set(colors[i % colors.length])); n = (n + 1) % max; } m.instanceColor.needsUpdate = true; };
  return {
    drops: (x, z, count = 22, s = 1) => emit(x, 0.1, z, count, [0xffffff, 0xcdf7f2, 0x9fe6e2], { up: 3 * s, out: 1.6 * s, size: 1.05 * s }),
    stars: (x, y, z, count = 34) => emit(x, y, z, count, [0xffd84a, 0xfff2b0, 0xff9a5a, 0x9fe26a, 0xffffff], { up: 3.4, out: 2.4, life: 1.15, grav: 4.5, size: 1.5 }),
    tick: (dt) => { P.forEach((p, i) => { if (p.life <= 0 && p.dead) return; p.life -= dt; if (p.life > 0) { p.dead = false; p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; o.position.set(p.x, p.y, p.z); o.rotation.set(p.life * 5, i, 0); o.scale.setScalar(p.size * Math.min(1, p.life / p.max * 1.8)); } else { p.dead = true; o.scale.setScalar(0); } o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; },
  };
}
