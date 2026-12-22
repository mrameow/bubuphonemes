/* objects.js — the little picture models for the word cards.
   Each maker returns one toon mesh facing +Z, already scaled to size 1 so every outline is the same weight. */
import * as THREE from 'three';
import { PAL, G, Builder, softEdge } from './art.js';

const PI = Math.PI, V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);
const INK = 0x1d1512;

/* rotate the whole model, bring it to size 1, then add the outline */
function done(b, ry = 0, rx = 0) {
  const g = b.geometry();
  g.rotateY(ry); g.rotateX(rx);
  g.computeBoundingBox();
  const s = g.boundingBox.getSize(new THREE.Vector3()), k = 1 / Math.max(s.x, s.y, s.z);
  g.scale(k, k, k);
  const o = new Builder(); o.parts = [g];
  return o.build({ outline: 0.018 });
}

/* ---- helpers ---- */
/* spheres get only as many triangles as their size needs */
const sph = (r, size = r) => { const n = size < 0.07 ? 8 : size < 0.15 ? 11 : size < 0.3 ? 14 : 18; return new THREE.SphereGeometry(r, n, Math.round(n * 0.65)); };
/* ellipsoid */
const oval = (b, color, p, s, r) => b.add(sph(1, Math.max(...s)), color, { p, s, r });
/* straight rod between two points */
function bar(b, a, c, r, color, r2 = r, seg = r < 0.03 ? 5 : 8) {
  const d = V(c).sub(V(a)), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize());
  const m = new THREE.Matrix4().compose(V(a).add(V(c)).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  b.add(G.cyl(r2, r, len, seg), color, { m });
}
/* limb with round ends */
function limb(b, a, c, r, color, r2 = r) {
  bar(b, a, c, r, color, r2, r < 0.06 ? 7 : 12);
  b.add(sph(r), color, { p: a }); b.add(sph(r2), color, { p: c });
}
/* big friendly eye looking +Z, turned a little by yaw */
function eye(b, x, y, z, r = 0.09, yaw = 0) {
  const m = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
  b.add(new THREE.SphereGeometry(r, 12, 8), INK, { s: [0.92, 1.1, 0.6], m });
  b.add(new THREE.SphereGeometry(r * 0.36, 6, 4), 0xffffff, { p: [r * 0.3, r * 0.42, r * 0.58], m });
}
/* place a sub-assembly: everything added by fn gets this transform */
function place(b, p, r, fn) {
  const sub = new Builder(); fn(sub);
  const m = new THREE.Matrix4().compose(V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1));
  for (const g of sub.parts) { g.applyMatrix4(m); b.parts.push(g); }
}
const ring = (R, r, seg = 24, arc = PI * 2) => new THREE.TorusGeometry(R, r, r < 0.04 ? 5 : 8, seg, arc);
const tri = (w, h, d = 0.1) => G.slab([[-w / 2, 0], [w / 2, 0], [0, h]], d, 0.035);
function wheel(b, x, y, z, r) {
  b.add(G.cyl(r, r, r * 0.6, 18), INK, { p: [x, y, z], r: [PI / 2, 0, 0] });
  b.add(G.cyl(r * 0.45, r * 0.45, r * 0.68, 14), PAL.metal, { p: [x, y, z], r: [PI / 2, 0, 0] });
}

/* ================= animals ================= */
function cat() {
  const b = new Builder(), fur = 0xf2a93b, dk = 0xb8661d, w = PAL.white;
  oval(b, fur, [0, 0.42, -0.05], [0.36, 0.45, 0.34]);
  oval(b, w, [0, 0.4, 0.2], [0.2, 0.3, 0.12]);
  for (const x of [-1, 1]) {
    limb(b, [x * 0.13, 0.4, 0.24], [x * 0.14, 0.07, 0.34], 0.085, fur);
    oval(b, w, [x * 0.14, 0.06, 0.38], [0.11, 0.07, 0.12]);
    oval(b, fur, [x * 0.3, 0.2, 0], [0.17, 0.2, 0.25]);
    place(b, [x * 0.27, 1.27, 0.02], [0, 0, -x * 0.3], (s) => {
      s.add(tri(0.32, 0.34), fur);
      s.add(tri(0.17, 0.2, 0.04), PAL.pink, { p: [0, 0.04, 0.085] });
    });
    eye(b, x * 0.18, 1.04, 0.43, 0.105, x * 0.25);
    for (const k of [-1, 1]) bar(b, [x * 0.2, 0.89 + k * 0.025, 0.49], [x * 0.53, 0.9 + k * 0.075, 0.45], 0.008, 0x8a5a32);
    oval(b, w, [x * 0.085, 0.86, 0.43], [0.12, 0.095, 0.09]);
  }
  oval(b, fur, [0, 1.02, 0.08], [0.48, 0.4, 0.4]);
  oval(b, PAL.pink, [0, 0.915, 0.525], [0.055, 0.04, 0.035]);
  for (const x of [-0.14, 0, 0.14]) oval(b, dk, [x * 0.9, 1.33, 0.355], [0.028, 0.1, 0.045], [-0.7, 0, 0]);
  const tail = [[0.1, 0.15, -0.35], [0.55, 0.18, -0.3], [0.68, 0.55, -0.2], [0.58, 0.86, -0.15], [0.72, 1.02, -0.12]];
  b.add(G.tube(tail, 0.095, 24), fur); oval(b, dk, tail[4], [0.11, 0.11, 0.11]);
  for (const y of [0.45, 0.62]) b.add(ring(0.335, 0.028, 24, PI * 0.5), dk, { p: [0, y, -0.05], r: [PI / 2, 0, -PI * 0.25 - PI / 2] });
  return done(b, -0.22);
}

function bat() {
  const b = new Builder(), fur = 0x6b4a8e, wing = 0x4a3168, bone = 0x8a62b5;
  for (const x of [-1, 1]) {
    const pts = [[0.18, 0.2], [0.5, 0.55], [1.08, 0.5], [0.96, 0.2], [0.93, -0.15], [0.76, 0.02], [0.62, -0.28], [0.46, -0.04], [0.24, -0.22]];
    b.add(G.slab(pts.map(q => [q[0] * x, q[1]]), 0.07, 0.015), wing, { p: [0, 0.75, -0.05] });
    bar(b, [x * 0.2, 0.95, 0], [x * 0.52, 1.3, 0], 0.04, bone);
    bar(b, [x * 0.52, 1.3, 0], [x * 1.07, 1.25, 0], 0.04, bone, 0.022);
    bar(b, [x * 0.52, 1.3, 0.01], [x * 0.62, 0.49, 0.01], 0.022, bone);
    bar(b, [x * 0.52, 1.3, 0.01], [x * 0.93, 0.62, 0.01], 0.022, bone);
    place(b, [x * 0.24, 1.12, 0.05], [0, 0, -x * 0.38], (s) => {
      s.add(tri(0.28, 0.45), fur);
      s.add(tri(0.14, 0.27, 0.04), PAL.pink, { p: [0, 0.05, 0.085] });
    });
    eye(b, x * 0.14, 1.0, 0.33, 0.1, x * 0.2);
    b.add(G.cone(0.035, 0.09, 8), PAL.white, { p: [x * 0.065, 0.79, 0.355], r: [PI, 0, 0] });
    limb(b, [x * 0.13, 0.45, 0.02], [x * 0.14, 0.28, 0.06], 0.055, wing);
  }
  oval(b, fur, [0, 0.66, 0], [0.27, 0.32, 0.24]);
  oval(b, 0xb596d3, [0, 0.62, 0.18], [0.16, 0.2, 0.09]);
  oval(b, fur, [0, 0.98, 0.05], [0.38, 0.32, 0.31]);
  oval(b, PAL.pink, [0, 0.89, 0.36], [0.06, 0.045, 0.04]);
  b.add(ring(0.085, 0.018, 12, PI), INK, { p: [0, 0.855, 0.34], r: [0, 0, PI] });
  return done(b);
}

function rat() {
  const b = new Builder(), fur = 0x9aa0a8, belly = 0xd8d8da, pink = 0xf09aa0;
  oval(b, fur, [-0.12, 0.4, 0], [0.55, 0.34, 0.32], [0, 0, 0.12], 22);
  oval(b, belly, [-0.05, 0.27, 0.03], [0.4, 0.2, 0.31]);
  oval(b, fur, [0.42, 0.58, 0.02], [0.3, 0.27, 0.27]);
  b.add(G.cone(0.21, 0.42, 18), fur, { p: [0.72, 0.52, 0.02], r: [0, 0, -PI / 2 - 0.18] });
  oval(b, pink, [0.935, 0.485, 0.02], [0.065, 0.065, 0.065]);
  for (const z of [-1, 1]) {
    place(b, [0.3, 0.88, z * 0.22], [z * 0.2, 0.55, 0], (s) => {
      oval(s, fur, [0, 0, 0], [0.23, 0.24, 0.06]);
      oval(s, pink, [0, -0.01, 0.045], [0.16, 0.17, 0.035]);
    });
    eye(b, 0.57, 0.66, 0.02 + z * 0.215, 0.085, z > 0 ? 0.45 : PI - 0.45);
    for (const k of [-0.09, 0.07]) bar(b, [0.76, 0.5, z * 0.1], [0.82, 0.5 + k, z * 0.45], 0.014, INK);
    oval(b, pink, [0.3, 0.08, z * 0.2], [0.13, 0.06, 0.09]);
    oval(b, pink, [-0.33, 0.08, z * 0.23], [0.15, 0.065, 0.1]);
    oval(b, fur, [-0.35, 0.3, z * 0.22], [0.25, 0.24, 0.15]);
  }
  const tail = [[-0.6, 0.34, 0], [-0.95, 0.13, 0.1], [-1.18, 0.18, 0.25], [-1.25, 0.5, 0.2], [-1.05, 0.75, 0.12], [-0.85, 0.7, 0.1]];
  b.add(G.tube(tail, 0.05, 40), pink); b.add(sph(0.05), pink, { p: tail[5] });
  return done(b, -0.35);
}

function hen() {
  const b = new Builder(), w = 0xfff6e4, sh = 0xead5ae, red = PAL.red;
  oval(b, w, [-0.05, 0.6, 0], [0.5, 0.39, 0.36], [0, 0, 0.08], 24);
  oval(b, w, [0.25, 0.76, 0], [0.29, 0.33, 0.28]);
  oval(b, w, [0.35, 1.08, 0], [0.26, 0.26, 0.24]);
  for (const [a, l, z] of [[0.35, 0.36, 0], [0.75, 0.32, 0.09], [0.02, 0.3, -0.09]])
    oval(b, a > 0.3 ? w : sh, [-0.45 - Math.cos(a) * 0.12, 0.76 + Math.sin(a) * 0.18, z], [l, 0.12, 0.09], [0, 0, PI - a]);
  for (const [x, y, r] of [[0.24, 1.33, 0.085], [0.36, 1.39, 0.105], [0.48, 1.32, 0.08]]) oval(b, red, [x, y, 0], [r, r * 1.1, 0.065]);
  b.add(G.cone(0.1, 0.24, 14), PAL.orange, { p: [0.67, 1.06, 0], r: [0, 0, -PI / 2 - 0.1] });
  oval(b, red, [0.55, 0.92, 0], [0.065, 0.12, 0.06]);
  for (const z of [-1, 1]) {
    eye(b, 0.46, 1.14, z * 0.205, 0.075, z > 0 ? 0.4 : PI - 0.4);
    oval(b, sh, [-0.08, 0.62, z * 0.33], [0.3, 0.2, 0.09], [0, 0, -0.12]);
    for (const k of [0, 1]) oval(b, sh, [-0.3, 0.57 - k * 0.09, z * 0.32], [0.17, 0.06, 0.07], [0, 0, -0.25]);
    bar(b, [0.02, 0.32, z * 0.14], [0.04, 0.05, z * 0.14], 0.045, PAL.orange);
    for (const t of [-0.5, 0, 0.5]) limb(b, [0.04, 0.045, z * 0.14], [0.04 + Math.cos(t) * 0.2, 0.035, z * 0.14 + Math.sin(t) * 0.16], 0.032, PAL.orange);
  }
  return done(b, -0.45);
}

function pig() {
  const b = new Builder(), pink = 0xf6a0ae, dk = 0xe0758a, deep = 0xa8455c;
  oval(b, pink, [-0.22, 0.55, 0], [0.62, 0.45, 0.44]);
  oval(b, pink, [0.32, 0.72, 0.02], [0.42, 0.4, 0.4]);
  place(b, [0.68, 0.64, 0.05], [0, PI / 2, 0], (s) => {
    s.add(G.cyl(0.19, 0.2, 0.2, 24), dk, { r: [PI / 2, 0, 0], s: [1, 1, 0.82] });
    for (const x of [-0.07, 0.07]) oval(s, deep, [x, 0, 0.11], [0.038, 0.062, 0.025]);
  });
  for (const z of [-1, 1]) {
    eye(b, 0.65, 0.86, 0.02 + z * 0.19, 0.075, z > 0 ? 0.75 : PI - 0.75);
    place(b, [0.32, 1.03, z * 0.25], [z * 0.55, PI / 2, 0], (s) => {
      s.add(tri(0.27, 0.3), pink);
      s.add(tri(0.14, 0.18, 0.04), dk, { p: [0, 0.04, 0.085] });
    });
    for (const x of [-0.55, 0.18]) {
      limb(b, [x, 0.35, z * 0.24], [x, 0.09, z * 0.25], 0.11, pink);
      b.add(G.cyl(0.11, 0.115, 0.08, 14), deep, { p: [x, 0.05, z * 0.25] });
    }
  }
  const curl = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20, a = t * PI * 3.4; curl.push([-0.82 - t * 0.2, 0.7 + Math.sin(a) * 0.12 + t * 0.06, Math.cos(a) * 0.11]); }
  b.add(G.tube(curl, 0.035, 48), dk);
  return done(b, -0.6);
}

function dog() {
  const b = new Builder(), fur = 0xa8683a, ear = 0x5d3620, muz = 0xf3dcb4;
  oval(b, fur, [0, 0.45, -0.08], [0.37, 0.47, 0.35]);
  oval(b, muz, [0, 0.45, 0.18], [0.22, 0.32, 0.12]);
  for (const x of [-1, 1]) {
    limb(b, [x * 0.16, 0.45, 0.22], [x * 0.17, 0.07, 0.33], 0.1, fur);
    oval(b, muz, [x * 0.17, 0.065, 0.39], [0.13, 0.08, 0.14]);
    oval(b, fur, [x * 0.33, 0.2, -0.02], [0.18, 0.21, 0.27]);
    oval(b, ear, [x * 0.53, 1.02, 0.03], [0.15, 0.37, 0.12], [0, 0, x * 0.28]);
    eye(b, x * 0.18, 1.19, 0.46, 0.095, x * 0.25);
    oval(b, ear, [x * 0.19, 1.33, 0.43], [0.09, 0.028, 0.04], [0, 0, x * 0.2]);
  }
  oval(b, fur, [0, 1.13, 0.1], [0.46, 0.42, 0.4]);
  oval(b, muz, [0, 0.97, 0.45], [0.25, 0.18, 0.24]);
  oval(b, INK, [0, 1.07, 0.685], [0.105, 0.072, 0.06]);
  bar(b, [0, 1.03, 0.69], [0, 0.93, 0.685], 0.014, INK);
  oval(b, 0xe8606e, [0, 0.82, 0.58], [0.09, 0.14, 0.05], [-0.25, 0, 0]);
  oval(b, PAL.red, [0, 0.77, 0.08], [0.31, 0.065, 0.31]);
  oval(b, PAL.yellow, [0, 0.69, 0.39], [0.075, 0.075, 0.04]);
  limb(b, [0.2, 0.25, -0.35], [0.62, 0.62, -0.3], 0.1, fur, 0.055);
  return done(b, -0.22);
}


function bug() {
  const b = new Builder(), red = 0xe23b2e;
  b.add(new THREE.SphereGeometry(0.6, 26, 10, 0, PI * 2, 0, PI / 2), red, { p: [0, 0.25, -0.1], s: [1, 0.85, 1.1] });
  oval(b, INK, [0, 0.26, -0.1], [0.56, 0.09, 0.62]);
  const top = (x, z) => 0.25 + 0.51 * Math.sqrt(Math.max(0, 1 - (x / 0.6) ** 2 - ((z + 0.1) / 0.66) ** 2));
  const seam = []; for (let i = 0; i <= 10; i++) { const z = -0.76 + i * 0.13; seam.push([0, top(0, z) + 0.005, z]); }
  b.add(G.tube(seam, 0.022, 18, false, 6), INK);
  for (const x of [-1, 1]) for (const [px, pz, r] of [[0.26, 0.2, 0.11], [0.4, -0.18, 0.12], [0.2, -0.46, 0.11]]) {
    const n = new THREE.Vector3(px / 0.36, (top(px, pz) - 0.25) / (0.51 * 0.51), (pz + 0.1) / 0.4356).normalize();
    n.x *= x;
    const q = new THREE.Quaternion().setFromUnitVectors(UP, n);
    const m = new THREE.Matrix4().compose(V([x * px, top(px, pz), pz]), q, V([1, 1, 1]));
    b.add(sph(r), INK, { s: [1, 0.22, 1], m });
  }
  oval(b, INK, [0, 0.42, 0.55], [0.34, 0.28, 0.24]);
  for (const x of [-1, 1]) {
    oval(b, PAL.white, [x * 0.14, 0.49, 0.755], [0.11, 0.125, 0.05], [0, x * 0.3, 0]);
    eye(b, x * 0.135, 0.48, 0.8, 0.075, x * 0.3);
    b.add(G.tube([[x * 0.12, 0.65, 0.57], [x * 0.2, 0.92, 0.62], [x * 0.36, 1.0, 0.68]], 0.025, 14), INK);
    b.add(sph(0.06), INK, { p: [x * 0.36, 1.0, 0.68] });
    for (const [z, dz] of [[0.25, 0.25], [-0.1, 0], [-0.45, -0.22]]) {
      limb(b, [x * 0.45, 0.25, z], [x * 0.73, 0.2, z + dz * 0.6], 0.045, INK);
      limb(b, [x * 0.73, 0.2, z + dz * 0.6], [x * 0.84, 0.035, z + dz], 0.04, INK);
    }
  }
  b.add(ring(0.09, 0.018, 12, PI), PAL.white, { p: [0, 0.35, 0.79], r: [0, 0, PI] });
  return done(b, -0.3, 0.3);
}

/* ================= things ================= */
function hat() {
  const b = new Builder(), straw = 0xe8c264, dk = 0xc39a42;
  b.add(G.lathe([[0.01, 0.09], [0.45, 0.1], [0.8, 0.04], [1, 0.07], [1.02, 0.11], [0.98, 0.13], [0.78, 0.11], [0.47, 0.17], [0.45, 0.45], [0.38, 0.6], [0.22, 0.68], [0.001, 0.7]], 36), straw);
  for (const [R, y] of [[0.99, 0.125], [0.82, 0.11], [0.64, 0.14]]) b.add(ring(R, 0.016, 40), dk, { p: [0, y, 0], r: [PI / 2, 0, 0] });
  b.add(ring(0.34, 0.014, 32), dk, { p: [0, 0.632, 0], r: [PI / 2, 0, 0] });
  b.add(G.cyl(0.467, 0.485, 0.17, 36), PAL.red, { p: [0, 0.265, 0] });
  for (const x of [-1, 1]) {
    oval(b, PAL.red, [x * 0.14, 0.27, 0.5], [0.14, 0.085, 0.045], [0, 0, x * 0.3]);
    b.add(G.slab([[-0.05, 0], [0.05, 0], [0.08, -0.25], [0, -0.19], [-0.08, -0.25]], 0.035), PAL.red, { p: [x * 0.07, 0.25, 0.53], r: [-0.75, 0, x * 0.35] });
  }
  oval(b, 0xb5352a, [0, 0.27, 0.525], [0.06, 0.07, 0.04]);
  return done(b, 0, 0.12);
}

function bag() {
  const b = new Builder(), main = 0x2f86d0, dk = 0x1f5f9c, acc = PAL.yellow;
  b.add(G.rbox(0.9, 1.05, 0.46, 0.2), main, { p: [0, 0.54, 0] });
  b.add(G.rbox(0.68, 0.46, 0.22, 0.09), acc, { p: [0, 0.34, 0.27] });
  b.add(G.box(0.56, 0.04, 0.02), INK, { p: [0, 0.47, 0.39] });
  b.add(G.box(0.05, 0.13, 0.04), PAL.metal, { p: [0.19, 0.41, 0.405] });
  b.add(ring(0.36, 0.022, 24, PI), INK, { p: [0, 0.72, 0.24], s: [1, 0.55, 1] });
  b.add(G.box(0.05, 0.14, 0.04), PAL.metal, { p: [-0.24, 0.81, 0.265] });
  b.add(ring(0.17, 0.055, 16, PI), dk, { p: [0, 1.06, -0.04] });
  for (const x of [-1, 1]) {
    b.add(G.rbox(0.18, 0.42, 0.3, 0.07), dk, { p: [x * 0.5, 0.31, 0] });
    b.add(G.tube([[x * 0.3, 1.02, -0.2], [x * 0.56, 0.88, -0.22], [x * 0.62, 0.55, -0.18], [x * 0.45, 0.14, -0.2]], 0.065, 20), dk);
  }
  return done(b, -0.45);
}

function pan() {
  const b = new Builder(), iron = 0x4a5058, rim = 0xaab4bc;
  b.add(G.lathe([[0.001, 0], [0.56, 0], [0.7, 0.2], [0.65, 0.21], [0.54, 0.07], [0.001, 0.07]], 40), iron);
  b.add(ring(0.675, 0.032, 40), rim, { p: [0, 0.21, 0], r: [PI / 2, 0, 0] });
  /* fried egg */
  const white = [];
  for (let i = 0; i < 32; i++) { const a = i / 32 * PI * 2, r = 0.33 + 0.055 * Math.sin(a * 4 + 0.6) + 0.025 * Math.sin(a * 3); white.push([Math.cos(a) * r, Math.sin(a) * r]); }
  b.add(G.slab(white, 0.03, 0.012), PAL.white, { p: [0, 0.095, 0], r: [-PI / 2, 0, 0] });
  oval(b, 0xffb21e, [0.02, 0.12, 0.02], [0.165, 0.12, 0.165]);
  oval(b, 0xffffff, [-0.035, 0.228, 0.06], [0.04, 0.015, 0.03]);
  bar(b, [0.64, 0.15, 0], [0.86, 0.2, 0], 0.055, rim);
  limb(b, [0.86, 0.2, 0], [1.46, 0.32, 0], 0.085, 0x8a4f28, 0.1);
  b.add(ring(0.045, 0.018, 12), rim, { p: [1.42, 0.405, 0], r: [PI / 2, 0, 0] });
  return done(b, -0.45, 0.6);
}

function map() {
  const b = new Builder(), paper = 0xf7e3ae, shade = 0xe6cc8c, sea = 0x8fcfe4, land = 0x6fae47;
  const W = 0.56, a = 0.38, dz = Math.sin(a) * W / 2;
  [-1, 0, 1].forEach((k) => {
    place(b, [k * W * (1 + Math.cos(a)) / 2, 0.6, k ? dz : 0], [0, -k * a, 0], (s) => {
      s.add(G.box(W + 0.01, 1.15, 0.05), k ? shade : paper);
      s.add(G.box(W - (k ? 0.07 : 0), 1.0, 0.02), sea, { p: [-k * 0.02, 0, 0.03] });
      const blob = (pts, col, z) => s.add(G.slab(pts, 0.02), col, { p: [0, 0, z] });
      if (k === -1) blob([[-0.19, 0.4], [0.08, 0.44], [0.2, 0.24], [0.05, 0.1], [0.14, -0.06], [-0.04, -0.14], [-0.2, 0.06]], land, 0.048);
      if (k === 0) blob([[-0.2, -0.16], [0.04, -0.08], [0.2, -0.2], [0.18, -0.42], [-0.06, -0.45], [-0.22, -0.34]], land, 0.048);
      if (k === 1) blob([[-0.12, 0.34], [0.14, 0.4], [0.2, 0.14], [0.06, -0.02], [-0.16, 0.1]], land, 0.048);
    });
  });
  const route = [[-0.6, 0.62], [-0.48, 0.45], [-0.3, 0.34], [-0.14, 0.4], [0, 0.55], [0.13, 0.71], [0.3, 0.8], [0.46, 0.74]];
  const zAt = (x) => Math.max(0, (Math.abs(x) - W / 2) * Math.tan(a)) + 0.08;
  for (let i = 0; i < route.length - 1; i++) {
    const p = route[i], q = route[i + 1], at = (t) => { const x = p[0] + (q[0] - p[0]) * t; return [x, p[1] + (q[1] - p[1]) * t, zAt(x)]; };
    bar(b, at(0.15), at(0.7), 0.022, 0x6b3a1c);
  }
  for (const r of [PI / 4, -PI / 4]) b.add(G.box(0.3, 0.075, 0.03), PAL.red, { p: [0.6, 0.77, zAt(0.6) + 0.025], r: [0, -a, r] });
  oval(b, PAL.orange, [-0.61, 0.63, zAt(-0.61)], [0.06, 0.06, 0.03]);
  return done(b, 0, -0.18);
}

function van() {
  const b = new Builder(), body = 0x2fae9e, glass = 0xbfeaf5;
  const side = [[-1, 0.25], [1, 0.25], [1.03, 0.6], [0.82, 0.72], [0.55, 1.14], [0.4, 1.2], [-0.92, 1.2], [-1.02, 1.05]];
  b.add(G.slab(side, 0.72, 0.07), body);
  for (const z of [-1, 1]) {
    const zz = z * 0.435;
    b.add(G.slab([[0.28, 0.75], [0.74, 0.75], [0.5, 1.11], [0.28, 1.11]], 0.025), glass, { p: [0, 0, zz] });
    for (const x of [-0.2, -0.68]) b.add(G.rbox(0.4, 0.36, 0.03, 0.012), glass, { p: [x, 0.93, zz] });
    b.add(G.box(1.95, 0.08, 0.025), PAL.white, { p: [0, 0.58, zz] });
    b.add(G.box(0.025, 0.42, 0.02), 0x1f6f66, { p: [0.22, 0.48, zz + z * 0.012] });
    b.add(G.box(0.14, 0.04, 0.03), INK, { p: [0.08, 0.68, zz + z * 0.01] });
    for (const x of [-0.62, 0.62]) wheel(b, x, 0.25, z * 0.43, 0.25);
    oval(b, 0xfff0a0, [1.07, 0.46, z * 0.26], [0.05, 0.09, 0.11]);
    oval(b, PAL.red, [-1.07, 0.55, z * 0.29], [0.035, 0.1, 0.07]);
  }
  b.add(G.box(0.03, 0.42, 0.62), glass, { p: [0.75, 0.96, 0], r: [0, 0, 0.58] });
  b.add(G.rbox(0.16, 0.14, 0.88, 0.04), PAL.metal, { p: [1.02, 0.29, 0] });
  b.add(G.rbox(0.16, 0.14, 0.88, 0.04), PAL.metal, { p: [-1.02, 0.29, 0] });
  return done(b, -0.45);
}

function yam() {
  const b = new Builder(), skin = 0x8e3f68, dk = 0x6a2a4c, flesh = 0xf79a2c;
  const tuber = [[0.001, -0.75], [0.07, -0.7], [0.2, -0.52], [0.31, -0.2], [0.33, 0.12], [0.27, 0.42], [0.14, 0.62], [0.04, 0.75], [0.001, 0.77]];
  const body = (p, r, s = 1) => {
    place(b, p, r, (t) => {
      t.add(G.lathe(tuber, 20), skin, { s });
      for (const [y, a, R] of [[-0.3, 0.3, 0.295], [0.15, -0.5, 0.33], [0.4, 0.8, 0.275], [-0.05, 1.2, 0.33]])
        oval(t, dk, [Math.sin(a) * R * s, y * s, Math.cos(a) * R * s], [0.07 * s, 0.02 * s, 0.035 * s], [0, a, 0]);
    });
  };
  body([-0.05, 0.62, -0.28], [0, 0, PI / 2 - 0.25]);
  body([-0.3, 0.3, 0.18], [0, 0.3, PI / 2 + 0.05]);
  /* cut piece showing the orange inside */
  place(b, [0.55, 0.34, 0.36], [0, -1.05, 0.12], (s) => {
    s.add(G.lathe([[0.001, -0.55], [0.1, -0.5], [0.24, -0.32], [0.32, 0]], 24), skin, { r: [0, 0, -PI / 2] });
    place(s, [0, 0, 0], [0, 0, 0], (t) => {
      t.add(G.cyl(0.32, 0.32, 0.04, 28), skin, { r: [0, 0, PI / 2] });
      t.add(G.cyl(0.27, 0.27, 0.04, 28), flesh, { p: [0.02, 0, 0], r: [0, 0, PI / 2] });
      t.add(ring(0.15, 0.016, 24), 0xffc35a, { p: [0.043, 0, 0], r: [0, PI / 2, 0] });
    });
  });
  limb(b, [0.66, 0.77, -0.45], [0.92, 0.85, -0.45], 0.04, dk, 0.025);
  return done(b, -0.15, 0.12);
}

function bed() {
  const b = new Builder(), wood = 0xa8682f, dk = 0x7d4a20;
  b.add(G.rbox(1.6, 0.18, 0.95, 0.04), wood, { p: [0, 0.3, 0] });
  b.add(G.rbox(1.52, 0.2, 0.87, 0.08), PAL.white, { p: [0.01, 0.47, 0] });
  b.add(G.rbox(1.0, 0.16, 0.97, 0.07), PAL.red, { p: [0.29, 0.56, 0] });
  b.add(G.rbox(0.17, 0.19, 0.99, 0.06), PAL.cream, { p: [-0.21, 0.57, 0] });
  for (const x of [0.08, 0.42, 0.72]) b.add(G.box(0.08, 0.02, 0.95), PAL.yellow, { p: [x, 0.645, 0] });
  b.add(G.rbox(0.36, 0.19, 0.66, 0.09), 0x8ecdf0, { p: [-0.53, 0.66, 0], r: [0, 0, 0.14] });
  for (const z of [-0.47, 0.47]) {
    b.add(G.rbox(0.14, 1.04, 0.14, 0.04), dk, { p: [-0.84, 0.52, z] });
    b.add(sph(0.095), wood, { p: [-0.84, 1.08, z] });
    b.add(G.rbox(0.14, 0.66, 0.14, 0.04), dk, { p: [0.82, 0.33, z] });
    b.add(sph(0.085), wood, { p: [0.82, 0.69, z] });
  }
  b.add(G.rbox(0.09, 0.56, 0.86, 0.03), wood, { p: [-0.84, 0.66, 0] });
  b.add(G.rbox(0.09, 0.28, 0.86, 0.03), wood, { p: [0.82, 0.36, 0] });
  return done(b, -0.6);
}

function pen() {
  const b = new Builder(), blue = 0x2473d0, dk = 0x164a8c;
  /* built upright, tip down */
  b.add(G.cone(0.035, 0.11, 14), INK, { p: [0, 0.055, 0], r: [PI, 0, 0] });
  b.add(G.cyl(0.13, 0.035, 0.27, 24), PAL.metal, { p: [0, 0.245, 0] });
  b.add(G.cyl(0.14, 0.14, 0.34, 24), dk, { p: [0, 0.55, 0] });
  for (const y of [0.46, 0.55, 0.64]) b.add(ring(0.14, 0.016, 24), INK, { p: [0, y, 0], r: [PI / 2, 0, 0] });
  b.add(G.cyl(0.13, 0.13, 0.86, 24), blue, { p: [0, 1.13, 0] });
  b.add(G.cyl(0.15, 0.15, 0.4, 24), dk, { p: [0, 1.75, 0] });
  b.add(G.cyl(0.152, 0.152, 0.06, 24), PAL.metal, { p: [0, 1.57, 0] });
  b.add(G.cyl(0.07, 0.07, 0.17, 16), PAL.metal, { p: [0, 2.02, 0] });
  b.add(G.rbox(0.09, 0.1, 0.14, 0.025), dk, { p: [0.15, 1.9, 0] });
  b.add(G.rbox(0.065, 0.68, 0.1, 0.022), dk, { p: [0.22, 1.6, 0] });
  b.add(sph(0.05), dk, { p: [0.2, 1.3, 0] });
  const g = b.geometry(); g.rotateZ(-0.75); b.parts = [g];
  return done(b);
}

function net() {
  const b = new Builder(), wood = 0x9a5f2c, rim = 0xe0582f, cord = 0xfffaf0;
  const R = 0.6, depth = 0.78, c = [0.25, 1.25, 0];
  place(b, c, [0.38, 0, -0.25], (s) => {
    s.add(ring(R, 0.055, 40), rim, { r: [PI / 2, 0, 0] });
    const P = (t, a) => { const r = R * Math.cos(t * PI / 2 * 0.86); return [Math.cos(a) * r, -depth * Math.sin(t * PI / 2), Math.sin(a) * r]; };
    const n = 12, rows = 4;
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
      const a = i / n * PI * 2, t0 = j / rows, t1 = (j + 1) / rows, h = PI / n;
      bar(s, P(t0, a + j * h), P(t1, a + (j + 1) * h), 0.019, cord, 0.019, 5);
      bar(s, P(t0, a + j * h), P(t1, a + (j - 1) * h), 0.019, cord, 0.019, 5);
    }
    for (let i = 0; i < n; i++) { const h = PI / n * rows, a = i / n * PI * 2 + h, a2 = a + PI * 2 / n; bar(s, P(1, a), P(1, a2), 0.019, cord, 0.019, 5); }
  });
  limb(b, [-0.3, 1.1, 0.02], [-1.05, 0.1, 0.25], 0.07, wood, 0.065);
  limb(b, [-0.87, 0.34, 0.195], [-1.08, 0.06, 0.26], 0.095, 0x2f86d0);
  return done(b);
}

function web() {
  const b = new Builder(), wood = 0x8a5a2c, silk = 0xffffff;
  const C = [0, 1, 0], n = 8, P = (i, r, z = 0) => { const a = i / n * PI * 2 + PI / 8; return [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r, z]; };
  /* dark backing so the white silk shows */
  b.add(G.cyl(0.92, 0.92, 0.04, n), 0x34506b, { p: [0, 1, -0.08], r: [PI / 2, 0, 0], s: 1 });
  for (let i = 0; i < n; i++) {
    bar(b, C, P(i, 0.94), 0.018, silk, 0.018, 6);
    for (const r of [0.28, 0.5, 0.72]) {
      const a = P(i, r), c = P(i + 1, r), mid = [(a[0] + c[0]) / 2 * 0.92, 1 + ((a[1] + c[1]) / 2 - 1) * 0.92, 0];
      bar(b, a, mid, 0.018, silk, 0.018, 6); bar(b, mid, c, 0.018, silk, 0.018, 6);
    }
    const p = P(i, 0.98), q = P(i + 1, 0.98), d = [(q[0] - p[0]) * 0.1, (q[1] - p[1]) * 0.1];
    bar(b, [p[0] - d[0], p[1] - d[1], (i % 2) * 0.03], [q[0] + d[0], q[1] + d[1], (i % 2) * 0.03], 0.055, wood);
    if (i % 3 === 0) oval(b, PAL.leaf, [p[0] * 1.08, 1 + (p[1] - 1) * 1.08, 0.06], [0.14, 0.07, 0.03], [0, 0, i / n * PI * 2 + 0.9]);
  }
  /* small spider */
  const s = [0.12, 0.82, 0.12];
  bar(b, [s[0], 1.7, 0.03], [s[0], s[1], 0.1], 0.015, silk);
  oval(b, 0x3b2a4a, s, [0.18, 0.17, 0.13]);
  for (const x of [-1, 1]) {
    eye(b, s[0] + x * 0.065, s[1] + 0.02, s[2] + 0.125, 0.05);
    oval(b, PAL.white, [s[0] + x * 0.065, s[1] + 0.02, s[2] + 0.11], [0.062, 0.07, 0.03]);
    for (const [dy, ey] of [[0.09, 0.22], [0.03, 0.07], [-0.04, -0.09], [-0.1, -0.23]]) {
      const k = [s[0] + x * 0.27, s[1] + dy + (ey > 0 ? 0.09 : 0.02), s[2]];
      limb(b, [s[0] + x * 0.12, s[1] + dy, s[2]], k, 0.022, INK);
      limb(b, k, [s[0] + x * 0.36, s[1] + ey, s[2]], 0.022, INK);
    }
  }
  return done(b);
}

function leg() {
  const b = new Builder(), skin = PAL.skin, shorts = 0x2f6fc0, dk = 0x1f4f90;
  /* bent knee, big bare foot: one smooth tube from hip to ankle */
  const path = new THREE.CatmullRomCurve3([[-0.22, 1.34, 0], [-0.07, 1.1, 0], [0.04, 0.83, 0], [0.0, 0.58, 0], [-0.09, 0.36, 0], [-0.11, 0.2, 0]].map(V));
  const widths = [0.23, 0.2, 0.155, 0.17, 0.115, 0.125], N = 30, M = 16;
  const tube = new THREE.TubeGeometry(path, N, 1, M), pos = tube.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    const o = path.getPointAt(i / N), t = i / N * 5, j0 = Math.min(4, t | 0), k = widths[j0] + (widths[j0 + 1] - widths[j0]) * (t - j0);
    for (let j = 0; j <= M; j++) { const n = i * (M + 1) + j; v.fromBufferAttribute(pos, n).sub(o).multiplyScalar(k).add(o); pos.setXYZ(n, v.x, v.y, v.z); }
  }
  tube.computeVertexNormals(); b.add(tube, skin);
  oval(b, skin, [0.1, 0.13, 0], [0.36, 0.13, 0.18]);
  oval(b, skin, [-0.13, 0.17, 0], [0.14, 0.17, 0.14]);
  for (let i = 0; i < 4; i++) oval(b, skin, [0.5 - i * 0.05, 0.1 - i * 0.008, 0.15 - i * 0.1], [0.095 - i * 0.009, 0.085 - i * 0.007, 0.052]);
  /* shorts end above the knee */
  bar(b, [-0.32, 1.5, 0], [-0.11, 1.18, 0], 0.29, shorts, 0.26, 20);
  bar(b, [-0.125, 1.2, 0], [-0.085, 1.14, 0], 0.278, dk, 0.278, 20);
  b.add(sph(0.29), shorts, { p: [-0.32, 1.5, 0] });
  return done(b, -0.4);
}

function numeral(b, color, side, strokes) {
  /* chunky rounded stroke with a lighter face */
  for (const [pts, closed] of strokes) {
    for (const [r, z, c] of [[0.16, 0, side], [0.115, 0.075, color]]) {
      const p3 = pts.map(p => [p[0], p[1], z]);
      b.add(G.tube(p3, r, closed ? 32 : 28, closed, 12), c);
      if (!closed) for (const e of [p3[0], p3[p3.length - 1]]) b.add(sph(r, 0.14), c, { p: e });
    }
  }
}
function ten() {
  const b = new Builder();
  numeral(b, 0xffca2c, 0xe07b1c, [
    [[[-0.82, 1.15], [-0.65, 1.3], [-0.53, 1.42]], false],
    [[[-0.53, 1.42], [-0.53, 1.0], [-0.53, 0.6], [-0.53, 0.18]], false],
    [[[0.3, 1.42], [0.58, 1.22], [0.66, 0.8], [0.58, 0.38], [0.3, 0.18], [0.02, 0.38], [-0.06, 0.8], [0.02, 1.22]], true],
  ]);
  return done(b, -0.2);
}

function jet() {
  const b = new Builder(), w = 0xf7f9fc, red = PAL.red, win = 0x2b5f8a;
  b.add(G.lathe([[0.001, -1.1], [0.09, -1.05], [0.2, -0.65], [0.26, -0.2], [0.26, 0.55], [0.22, 0.82], [0.13, 0.99], [0.001, 1.06]], 28), w, { r: [0, 0, -PI / 2] });
  for (let x = -0.45; x < 0.55; x += 0.19) for (const z of [-1, 1]) oval(b, win, [x, 0.08, z * 0.252], [0.055, 0.065, 0.025]);
  oval(b, win, [0.8, 0.13, 0], [0.13, 0.085, 0.2], [0, 0, -0.35]);
  for (const z of [-1, 1]) {
    const flat = (pts, col, y) => b.add(G.slab(pts.map(q => [q[0], q[1] * z]), 0.06, 0.015), col, { p: [0, y, 0], r: [PI / 2, 0, 0] });
    flat([[0.35, 0.18], [-0.35, 1.2], [-0.62, 1.2], [-0.25, 0.18]], red, -0.07);
    flat([[-0.68, 0.1], [-1.0, 0.56], [-1.14, 0.56], [-1.0, 0.1]], red, 0.06);
    bar(b, [-0.2, -0.22, z * 0.52], [0.2, -0.22, z * 0.52], 0.12, PAL.metal, 0.13, 18);
    oval(b, INK, [0.205, -0.22, z * 0.52], [0.02, 0.095, 0.095]);
  }
  b.add(G.slab([[-0.62, 0.15], [-0.98, 0.78], [-1.2, 0.78], [-1.06, 0.1]], 0.07, 0.015), red);
  b.add(G.box(1.55, 0.04, 0.53), 0x3f88c5, { p: [-0.02, -0.04, 0] });
  return done(b, -0.6, 0.22);
}

function lip() {
  const b = new Builder(), red = 0xd9313f, dk = 0x9c1d30;
  b.add(G.slab([[-0.85, 0.12], [-0.4, 0.2], [0, 0.17], [0.4, 0.2], [0.85, 0.12], [0.5, -0.22], [0, -0.33], [-0.5, -0.22]], 0.1), 0x6d1522);
  b.add(G.slab([[-0.62, 0.14], [0, 0.11], [0.62, 0.14], [0.5, -0.03], [-0.5, -0.03]], 0.06), PAL.white, { p: [0, 0, 0.08] });
  for (const x of [-0.3, 0, 0.3]) b.add(G.box(0.016, 0.13, 0.02), 0xcfc4bc, { p: [x, 0.055, 0.115] });
  /* a tube that thins towards the mouth corners */
  const path = (pts, r, col, z) => {
    const c = new THREE.CatmullRomCurve3(pts.map(q => V([q[0], q[1], z]))), N = 36, M = 12;
    const g = new THREE.TubeGeometry(c, N, r, M), p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i <= N; i++) {
      const o = c.getPointAt(i / N), k = 0.3 + 0.7 * Math.pow(Math.sin(PI * (0.04 + 0.92 * i / N)), 0.6);
      for (let j = 0; j <= M; j++) { const n = i * (M + 1) + j; v.fromBufferAttribute(p, n).sub(o).multiplyScalar(k).add(o); p.setXYZ(n, v.x, v.y, v.z); }
    }
    g.computeVertexNormals(); b.add(g, col);
    for (const t of [0, 1]) oval(b, col, c.getPoint(t).toArray(), [r * 0.45, r * 0.45, r * 0.45]);
  };
  path([[-0.9, 0.17], [-0.6, 0.3], [-0.27, 0.4], [0, 0.26], [0.27, 0.4], [0.6, 0.3], [0.9, 0.17]], 0.16, red, 0.09);
  path([[-0.88, 0.12], [-0.55, -0.2], [0, -0.38], [0.55, -0.2], [0.88, 0.12]], 0.22, red, 0.08);
  for (const x of [-1, 1]) oval(b, dk, [x * 0.93, 0.19, 0.08], [0.06, 0.05, 0.05]);
  oval(b, 0xffa9b0, [-0.24, -0.39, 0.255], [0.14, 0.05, 0.025], [0, 0, -0.1]);
  oval(b, 0xffa9b0, [-0.33, 0.42, 0.23], [0.09, 0.033, 0.02], [0, 0, 0.3]);
  return done(b);
}

function pin() {
  const b = new Builder(), red = 0xe5352f;
  /* built upright, needle down */
  b.add(G.cone(0.055, 0.62, 16), PAL.metal, { p: [0, 0.31, 0], r: [PI, 0, 0] });
  b.add(G.cyl(0.055, 0.055, 0.3, 16), PAL.metal, { p: [0, 0.76, 0] });
  b.add(G.lathe([[0.001, 0.86], [0.28, 0.87], [0.3, 0.93], [0.26, 0.98], [0.14, 1.04], [0.13, 1.18], [0.2, 1.27], [0.001, 1.28]], 28), red);
  b.add(sph(0.36), red, { p: [0, 1.52, 0] });
  oval(b, 0xffffff, [-0.13, 1.65, 0.3], [0.08, 0.1, 0.04], [-0.35, -0.4, 0]);
  const g = b.geometry(); g.rotateZ(-0.6); g.rotateX(0.2); b.parts = [g];
  return done(b);
}

function tin() {
  const b = new Builder(), steel = 0xb9c3cb, dk = 0x86929c, label = 0x2f7fd0;
  b.add(G.cyl(0.52, 0.52, 0.84, 36), steel, { p: [0, 0.42, 0] });
  for (const y of [0.03, 0.1, 0.74, 0.81]) b.add(ring(0.525, 0.024, 36), dk, { p: [0, y, 0], r: [PI / 2, 0, 0] });
  b.add(G.cyl(0.535, 0.535, 0.55, 36), label, { p: [0, 0.42, 0] });
  b.add(ring(0.51, 0.028, 36), PAL.white, { p: [0, 0.845, 0], r: [PI / 2, 0, 0] });
  b.add(G.cyl(0.48, 0.48, 0.02, 36), 0x56626c, { p: [0, 0.845, 0] });
  /* fish drawing on the label, bent round the can */
  const fish = [];
  for (let i = 0; i <= 20; i++) { const a = i / 20 * PI * 2; fish.push([0.07 + Math.cos(a) * 0.25, Math.sin(a) * 0.15]); }
  const wrap = (pts, col, R) => {
    const g = G.slab(pts, 0.02), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = p.getX(i) / 0.535, r = R + p.getZ(i); p.setXYZ(i, Math.sin(a) * r, p.getY(i) + 0.42, Math.cos(a) * r); }
    g.computeVertexNormals(); b.add(g, col);
  };
  /* thin vertical strips so the flat drawing follows the curve */
  for (let x = -0.18; x < 0.32; x += 0.05) {
    const h = (u) => 0.16 * Math.sqrt(Math.max(0, 1 - ((u - 0.07) / 0.25) ** 2));
    wrap([[x, -h(x)], [x + 0.051, -h(x + 0.051)], [x + 0.051, h(x + 0.051)], [x, h(x)]], 0xffd84a, 0.552);
  }
  for (let x = -0.32; x < -0.14; x += 0.045) {
    const h = (u) => 0.025 + (-0.14 - u) * 0.75;
    wrap([[x, -h(x)], [x + 0.046, -h(x + 0.046)], [x + 0.046, h(x + 0.046)], [x, h(x)]], 0xffd84a, 0.552);
  }
  oval(b, INK, [0.35, 0.46, 0.47], [0.035, 0.04, 0.025], [0, 0.6, 0]);
  /* peeled lid standing up at the back */
  place(b, [0, 0.86, -0.49], [-0.35, 0, 0], (s) => {
    s.add(G.cyl(0.49, 0.49, 0.045, 36), steel, { p: [0, 0.47, 0], r: [PI / 2, 0, 0] });
    for (const R of [0.44, 0.28]) s.add(ring(R, 0.02, 32), dk, { p: [0, 0.47, 0.035] });
    s.add(ring(0.09, 0.028, 16), dk, { p: [0, 0.75, 0.06] });
  });
  return done(b, -0.12);
}

function bin() {
  const b = new Builder(), green = 0x3f9a4a, dk = 0x2b6e36, lid = 0x4fb45a;
  const body = new THREE.CylinderGeometry(0.64, 0.5, 1.2, 4, 1, false, PI / 4);
  b.add(body, green, { p: [0, 0.74, 0], flat: true });
  b.add(G.rbox(1.02, 0.12, 1.02, 0.04), dk, { p: [0, 1.34, 0] });
  b.add(G.box(0.8, 0.05, 0.8), INK, { p: [0, 1.4, 0] });
  place(b, [0, 1.45, -0.5], [-0.3, 0, 0], (s) => {
    s.add(G.rbox(1.06, 0.13, 1.08, 0.05), lid, { p: [0, 0.03, 0.53] });
    s.add(G.rbox(0.76, 0.08, 0.76, 0.03), green, { p: [0, 0.12, 0.54] });
    s.add(G.rbox(0.45, 0.08, 0.09, 0.03), dk, { p: [0, 0.02, 1.11] });
  });
  /* ribs and a recycling-style white patch */
  for (const x of [-0.27, 0, 0.27]) bar(b, [x * 0.85, 0.24, 0.375], [x, 1.18, 0.455], 0.04, dk);
  for (const x of [-1, 1]) wheel(b, x * 0.42, 0.18, -0.36, 0.18);
  b.add(G.rbox(0.56, 0.09, 0.12, 0.03), dk, { p: [0, 1.36, -0.6] });
  return done(b, -0.45);
}

function pot() {
  const b = new Builder(), body = 0xe0543a, dk = 0xa83422, inner = 0x8a929a;
  b.add(G.lathe([[0.001, 0], [0.56, 0], [0.66, 0.07], [0.7, 0.2], [0.7, 0.7], [0.001, 0.7]], 36), body);
  b.add(ring(0.7, 0.042, 40), PAL.metal, { p: [0, 0.7, 0], r: [PI / 2, 0, 0] });
  b.add(G.lathe([[0.72, 0.73], [0.7, 0.78], [0.5, 0.9], [0.22, 0.97], [0.001, 0.98]], 36), body);
  b.add(ring(0.715, 0.028, 40), inner, { p: [0, 0.755, 0], r: [PI / 2, 0, 0] });
  b.add(G.cyl(0.07, 0.1, 0.11, 16), INK, { p: [0, 1.01, 0] });
  oval(b, INK, [0, 1.11, 0], [0.17, 0.09, 0.17]);
  for (const x of [-1, 1]) {
    b.add(ring(0.17, 0.06, 18, PI), INK, { p: [x * 0.69, 0.52, 0], r: [PI / 2, 0, -x * PI / 2] });
  }
  for (const y of [0.18, 0.27]) b.add(ring(0.705, 0.02, 40), dk, { p: [0, y, 0], r: [PI / 2, 0, 0] });
  return done(b, -0.12);
}

function log() {
  const b = new Builder(), bark = 0x8a5428, dk = 0x61391a, wood = 0xf0cc8a, grain = 0xb98240;
  bar(b, [-0.8, 0.4, 0], [0.8, 0.4, 0], 0.4, bark, 0.4, 24);
  for (const x of [-1, 1]) {
    bar(b, [x * 0.79, 0.4, 0], [x * 0.83, 0.4, 0], 0.355, wood, 0.355, 28);
    for (const R of [0.26, 0.16, 0.06]) b.add(ring(R, 0.018, 28), grain, { p: [x * 0.833, 0.4, 0], r: [0, PI / 2, 0] });
  }
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * PI * 2 + 0.2, y = 0.4 + Math.sin(a) * 0.395, z = Math.cos(a) * 0.395, x = ((i * 4) % 9 - 4) * 0.07;
    bar(b, [x - 0.33, y, z], [x + 0.33, y, z], 0.028, dk);
  }
  bar(b, [-0.15, 0.7, 0], [-0.28, 0.98, 0.08], 0.11, bark, 0.09, 14);
  bar(b, [-0.278, 0.975, 0.078], [-0.29, 1.0, 0.085], 0.075, wood, 0.075, 14);
  bar(b, [0.3, 0.75, 0.05], [0.52, 1.05, 0.12], 0.03, dk);
  for (const [x, y, r] of [[0.66, 1.1, 0.25], [0.44, 1.15, 1.9]]) oval(b, PAL.leaf, [x, y, 0.13], [0.18, 0.09, 0.035], [0, 0, r]);
  return done(b, -0.65);
}


function rod() {
  const b = new Builder(), pole = 0xb06a2a, grip = 0x2b2b30, line = 0x2a4a6a;
  const pts = [[-0.95, 0.12, 0], [-0.45, 0.68, 0], [0.05, 1.18, 0], [0.45, 1.45, 0], [0.8, 1.52, 0], [1.02, 1.36, 0]];
  const rs = [0.055, 0.048, 0.04, 0.034, 0.03];
  for (let i = 0; i < pts.length - 1; i++) limb(b, pts[i], pts[i + 1], rs[i], pole);
  limb(b, [-1.02, 0.04, 0], [-0.68, 0.42, 0], 0.085, grip);
  /* reel */
  bar(b, [-0.48, 0.64, 0], [-0.34, 0.51, 0], 0.035, grip);
  b.add(G.cyl(0.2, 0.2, 0.14, 24), PAL.red, { p: [-0.29, 0.45, 0.02], r: [PI / 2, 0, 0] });
  b.add(G.cyl(0.11, 0.11, 0.17, 18), PAL.metal, { p: [-0.29, 0.45, 0.02], r: [PI / 2, 0, 0] });
  limb(b, [-0.29, 0.45, 0.13], [-0.14, 0.33, 0.14], 0.028, grip);
  b.add(sph(0.055), grip, { p: [-0.14, 0.33, 0.15] });
  bar(b, [1.02, 1.36, 0], [1.02, 0.36, 0], 0.016, line);
  oval(b, PAL.red, [1.02, 0.74, 0], [0.13, 0.15, 0.13]);
  oval(b, PAL.white, [1.02, 0.66, 0], [0.133, 0.09, 0.133]);
  b.add(ring(0.11, 0.028, 18, PI * 1.35), 0x56626c, { p: [0.91, 0.26, 0], r: [0, 0, PI * 0.82] });
  bar(b, [1.02, 0.37, 0], [1.02, 0.25, 0], 0.028, 0x56626c);
  return done(b);
}

function mop() {
  const b = new Builder(), string = [0xf4ead2, 0xe2d3b0, 0xfff8e6];
  bar(b, [0, 0.62, 0], [0, 2.1, 0], 0.055, 0x2f86d0); b.add(sph(0.075), 0x1f5f9a, { p: [0, 2.1, 0] });
  bar(b, [0, 0.5, 0], [0, 0.72, 0], 0.13, PAL.red, 0.09);
  bar(b, [-0.24, 0.52, 0], [0.24, 0.52, 0], 0.1, PAL.red);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) {
    const t = (i - 4) / 4, z = k ? 0.1 : -0.08;
    b.add(G.tube([[t * 0.24, 0.52, z * 0.6], [t * 0.4, 0.4, z * 1.8], [t * 0.52, 0.16, z * 2.2], [t * 0.62 + 0.03 * (i % 2), 0.03, z * 2.6]], 0.062, 8, false, 6), string[(i + k) % 3]);
  }
  return done(b, 0.35);
}
function sun() {
  const b = new Builder(), y = 0xffd632, o = 0xf79a1e;
  b.add(G.cyl(0.58, 0.58, 0.24, 40), y, { r: [PI / 2, 0, 0] });
  oval(b, y, [0, 0, 0.09], [0.55, 0.55, 0.16]);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * PI * 2 + PI / 2;
    b.add(G.slab([[-0.14, 0], [0.14, 0], [0.025, 0.34], [-0.025, 0.34]], 0.1, 0.035), o, { p: [Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0], r: [0, 0, a - PI / 2] });
  }
  for (const x of [-1, 1]) {
    eye(b, x * 0.19, 0.11, 0.235, 0.085, x * 0.15);
    oval(b, 0xf7786a, [x * 0.33, -0.09, 0.2], [0.09, 0.06, 0.04], [0, x * 0.5, 0]);
  }
  b.add(ring(0.19, 0.033, 20, PI), 0x8a3b16, { p: [0, -0.07, 0.25], r: [0.2, 0, PI] });
  return done(b);
}

function bus() {
  const b = new Builder(), yel = 0xffc31f, glass = 0xbfeaf5;
  b.add(G.rbox(2.2, 0.92, 0.82, 0.13), yel, { p: [0, 0.75, 0] });
  b.add(G.rbox(0.42, 0.45, 0.8, 0.09), yel, { p: [1.2, 0.52, 0] });
  b.add(G.rbox(1.9, 0.12, 0.7, 0.05), PAL.white, { p: [-0.05, 1.23, 0] });
  for (const z of [-1, 1]) {
    const zz = z * 0.415;
    for (const x of [-0.84, -0.46, -0.08, 0.3]) b.add(G.rbox(0.3, 0.32, 0.03, 0.012), glass, { p: [x, 0.93, zz] });
    b.add(G.rbox(0.3, 0.72, 0.03, 0.012), glass, { p: [0.77, 0.74, zz] });
    b.add(G.box(0.025, 0.72, 0.025), INK, { p: [0.77, 0.74, zz + z * 0.018] });
    for (const yy of [0.66, 0.48]) b.add(G.box(1.65, 0.05, 0.025), INK, { p: [-0.27, yy, zz] });
    for (const x of [-0.65, 0.8]) wheel(b, x, 0.27, z * 0.42, 0.27);
    oval(b, 0xfff4b0, [1.41, 0.52, z * 0.24], [0.035, 0.08, 0.09]);
    oval(b, PAL.red, [-1.1, 0.55, z * 0.27], [0.03, 0.09, 0.07]);
  }
  b.add(G.box(0.03, 0.4, 0.64), glass, { p: [1.105, 0.94, 0] });
  b.add(G.rbox(0.14, 0.13, 0.86, 0.04), INK, { p: [1.39, 0.31, 0] });
  b.add(G.rbox(0.14, 0.13, 0.86, 0.04), INK, { p: [-1.11, 0.31, 0] });
  return done(b, -0.45);
}

function cup() {
  const b = new Builder(), body = 0x2f97d8, w = PAL.white;
  b.add(G.lathe([[0.001, 0], [0.4, 0], [0.47, 0.06], [0.52, 1.0], [0.49, 1.04], [0.45, 1.0], [0.42, 0.8], [0.001, 0.8]], 36), body);
  b.add(ring(0.485, 0.035, 36), w, { p: [0, 1.015, 0], r: [PI / 2, 0, 0] });
  b.add(G.cyl(0.445, 0.445, 0.05, 36), 0x8a4a22, { p: [0, 0.905, 0] });
  b.add(ring(0.3, 0.085, 24, PI * 1.15), body, { p: [0.5, 0.54, 0], r: [0, 0, -PI * 0.575] });
  /* white heart */
  for (const x of [-1, 1]) oval(b, w, [x * 0.085, 0.57, 0.49], [0.11, 0.11, 0.035]);
  b.add(G.slab([[-0.19, 0.545], [0.19, 0.545], [0, 0.32]], 0.05), w, { p: [0, 0, 0.482] });
  return done(b, -0.15, 0.2);
}

function hut() {
  const b = new Builder(), bam = PAL.bamboo, dk = PAL.bambooDark, th = 0xc58f3c, thd = 0x9a6a28;
  for (const x of [-0.6, 0.6]) for (const z of [-0.42, 0.42]) bar(b, [x, 0, z], [x, 0.6, z], 0.065, dk);
  b.add(G.box(1.5, 0.12, 1.1), dk, { p: [0, 0.6, 0] });
  b.add(G.box(1.28, 0.64, 0.86), bam, { p: [0, 0.98, -0.02] });
  for (let x = -0.62; x <= 0.63; x += 0.155) bar(b, [x, 0.67, 0.42], [x, 1.3, 0.42], 0.035, PAL.bambooLight);
  b.add(G.box(0.36, 0.52, 0.06), 0x4a2c14, { p: [-0.05, 0.92, 0.45] });
  b.add(G.box(0.24, 0.22, 0.05), 0x4a2c14, { p: [0.41, 1.05, 0.45] });
  /* thatched roof: two slopes, gables and tassels */
  for (const z of [-1, 1]) {
    place(b, [0, 1.92, 0], [z * 0.78, 0, 0], (s) => {
      s.add(G.box(1.66, 0.11, 0.92), th, { p: [0, 0, z * 0.45] });
      for (const [k, c] of [[0.34, thd], [0.62, thd], [0.9, thd]]) s.add(G.box(1.7, 0.05, 0.09), c, { p: [0, 0.065, z * k] });
      for (let x = -0.76; x < 0.8; x += 0.19) s.add(G.cone(0.085, 0.17, 6), thd, { p: [x, 0, z * 0.97], r: [z * PI / 2, 0, 0] });
    });
  }
  for (const x of [-0.6, 0.6]) b.add(G.slab([[-0.45, 0], [0.45, 0], [0, 0.56]], 0.06), bam, { p: [x, 1.3, -0.01], r: [0, PI / 2, 0] });
  bar(b, [-0.88, 1.94, 0], [0.88, 1.94, 0], 0.07, thd);
  /* ladder */
  for (const x of [-0.27, 0.17]) bar(b, [x, 0.0, 0.95], [x, 0.7, 0.54], 0.042, PAL.bambooLight);
  for (let i = 1; i <= 4; i++) { const t = i / 4.6; bar(b, [-0.27, 0.7 * t, 0.95 - 0.41 * t], [0.17, 0.7 * t, 0.95 - 0.41 * t], 0.035, PAL.bambooLight); }
  return done(b, -0.45);
}

function nut() {
  const b = new Builder(), shell = 0xdfb066, ridge = 0xb6843c, seed = 0xb0522f;
  /* waisted peanut profile along y */
  const rad = (y) => { const t = y / 0.75; return Math.abs(t) >= 1 ? 0.001 : 0.36 * Math.sqrt(1 - Math.pow(Math.abs(t), 2.6)) * (1 - 0.25 * Math.exp(-t * t * 14)); };
  const prof = []; for (let i = 0; i <= 28; i++) { const y = -0.75 * Math.cos(i / 28 * PI); prof.push([Math.max(0.001, rad(y)), y]); }
  place(b, [-0.3, 0.75, -0.12], [0, 0, -0.55], (s) => {
    s.add(G.lathe(prof, 20), shell);
    for (const y of [-0.55, -0.38, -0.2, 0, 0.2, 0.38, 0.55]) s.add(ring(rad(y), 0.015, 20), ridge, { p: [0, y, 0], r: [PI / 2, 0, 0] });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * PI * 2, pts = [];
      for (let y = -0.72; y <= 0.73; y += 0.12) pts.push([Math.sin(a) * rad(y), y, Math.cos(a) * rad(y)]);
      s.add(G.tube(pts, 0.015, 14, false, 4), ridge);
    }
  });
  /* opened half shell with two nuts, lying in front */
  place(b, [0.33, 0.3, 0.34], [-0.45, 0, 1.15], (s) => {
    const half = new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(q[0], q[1])), 20, PI / 2, PI);
    s.add(half, shell, { s: [1, 1, 0.75] });
    s.add(G.slab(prof.map(q => [q[0], q[1]]).concat(prof.slice().reverse().map(q => [-q[0], q[1]])), 0.03), 0xf6dca4);
    for (const y of [-0.33, 0.33]) oval(s, seed, [0, y, 0.07], [0.215, 0.29, 0.17]);
    for (const y of [-0.33, 0.33]) oval(s, 0xe08a62, [-0.07, y + 0.08, 0.232], [0.035, 0.08, 0.015]);
  });
  return done(b);
}

export const WORD_MODELS = {
  cat, bat, rat, hat, bag, pan, map, van, yam, hen, bed, pen, net, web, leg, ten, jet, pig, lip, pin, tin, bin, dog,
  pot, log, rod, mop, sun, bus, cup, bug, hut, nut,
};

/* centred on x/z, sitting on y=0, largest side exactly 1 */
export function makeObject(word) {
  const model = WORD_MODELS[word]();
  const box3 = new THREE.Box3().setFromObject(model, true), size = box3.getSize(new THREE.Vector3()), c = box3.getCenter(new THREE.Vector3());
  const k = 1 / Math.max(size.x, size.y, size.z);
  const inner = new THREE.Group();
  inner.add(model); model.position.set(-c.x, -box3.min.y, -c.z);
  inner.scale.setScalar(k);
  const out = new THREE.Group(); out.add(inner); out.name = word;
  return softEdge(out);
}
