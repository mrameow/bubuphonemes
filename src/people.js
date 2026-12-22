/* people.js — the two children (and a mum and dad) built from the character sheets:
   bark-cloth clothes, woven headband, leaf sash, bead necklace, flower crown. */
import * as THREE from 'three';
import { PAL, G, Builder, softEdge, toon, toonVC, toonVC2, canvasTex, mergeGeometries, rng, lerp } from './art.js';

/* ---------- face: painted on a curved patch so it can change expression ---------- */
const FW = 384, FH = 288;
function drawFace(x, { girl, adult, moustache }, look, blink) {
  x.clearRect(0, 0, FW, FH);
  const cx = FW / 2, ey = 146, dx = 74, ew = adult ? 22 : 30, eh = adult ? 28 : 41;
  const closed = blink || look === 'happy';
  for (const s of [-1, 1]) {
    const X = cx + s * dx;
    x.lineCap = 'round'; x.lineJoin = 'round';
    /* brows */
    x.strokeStyle = '#3b281c'; x.lineWidth = girl ? 5 : 8; x.beginPath();
    const lift = look === 'wow' ? -10 : look === 'think' ? s * 5 : 0;
    x.moveTo(X - 25, ey - 60 + lift + (s < 0 ? 3 : -4)); x.quadraticCurveTo(X, ey - 74 + lift, X + 25, ey - 60 + lift + (s < 0 ? -4 : 3)); x.stroke();
    if (closed) { x.strokeStyle = '#2c1c14'; x.lineWidth = 8; x.beginPath(); if (look === 'happy') { x.moveTo(X - 25, ey + 12); x.quadraticCurveTo(X, ey - 24, X + 25, ey + 12); } else { x.moveTo(X - 25, ey + 4); x.quadraticCurveTo(X, ey + 18, X + 25, ey + 4); } x.stroke(); }
    else {
      x.fillStyle = '#fffdf8'; x.beginPath(); x.ellipse(X, ey, ew, eh, 0, 0, 7); x.fill();
      const g = x.createLinearGradient(0, ey - eh, 0, ey + eh); g.addColorStop(0, '#24140d'); g.addColorStop(0.55, '#4f2f1c'); g.addColorStop(1, '#9a6236');
      x.fillStyle = g; x.beginPath(); x.ellipse(X - s * 3, ey + 2, ew * 0.8, eh * 0.86, 0, 0, 7); x.fill();
      x.fillStyle = '#1a0e09'; x.beginPath(); x.ellipse(X - s * 3, ey, ew * 0.4, eh * 0.45, 0, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(X - s * 3 - 8, ey - 14, 8.5, 10.5, 0, 0, 7); x.fill(); x.beginPath(); x.arc(X - s * 3 + 9, ey + 15, 4.5, 0, 7); x.fill();
      x.strokeStyle = '#2c1c14'; x.lineWidth = girl ? 9 : 7; x.beginPath(); x.moveTo(X - ew - 1, ey - 12); x.quadraticCurveTo(X, ey - eh - 13, X + ew + 1, ey - 12); x.stroke();
      if (girl) { x.lineWidth = 5; x.beginPath(); x.moveTo(X + s * ew, ey - 14); x.lineTo(X + s * (ew + 11), ey - 24); x.moveTo(X + s * (ew + 1), ey - 6); x.lineTo(X + s * (ew + 12), ey - 11); x.stroke(); }
    }
    x.fillStyle = `rgba(236,110,86,${girl ? 0.42 : 0.26})`; x.beginPath(); x.ellipse(cx + s * 108, ey + 56, 25, 14, 0, 0, 7); x.fill();
  }
  x.strokeStyle = 'rgba(110,60,34,.75)'; x.lineWidth = 5; x.beginPath(); x.moveTo(cx - 6, ey + 44); x.quadraticCurveTo(cx, ey + 50, cx + 6, ey + 44); x.stroke();
  const my = ey + 78;
  if (look === 'happy' || look === 'talk') { const o = look === 'happy' ? 26 : 16; x.fillStyle = '#7c2a20'; x.beginPath(); x.moveTo(cx - 30, my - 8); x.quadraticCurveTo(cx, my - 1, cx + 30, my - 8); x.quadraticCurveTo(cx + 22, my + o, cx, my + o); x.quadraticCurveTo(cx - 22, my + o, cx - 30, my - 8); x.fill(); x.save(); x.clip(); x.fillStyle = '#fffaf2'; x.fillRect(cx - 30, my - 12, 60, 13); x.fillStyle = '#e2736a'; x.beginPath(); x.ellipse(cx, my + o, 16, 9, 0, 0, 7); x.fill(); x.restore(); x.strokeStyle = '#4b2318'; x.lineWidth = 4; x.stroke(); }
  else if (look === 'wow') { x.fillStyle = '#7c2a20'; x.beginPath(); x.ellipse(cx, my + 2, 10, 13, 0, 0, 7); x.fill(); }
  else { x.strokeStyle = '#5b2c1d'; x.lineWidth = 6; x.beginPath(); const w = look === 'think' ? 10 : 21; x.moveTo(cx - w, my - 4); x.quadraticCurveTo(cx, my + (look === 'think' ? -4 : 13), cx + w, my - 4); x.stroke(); }
  if (moustache) { x.fillStyle = '#2e2019'; x.beginPath(); x.moveTo(cx, ey + 58); x.quadraticCurveTo(cx + 26, ey + 52, cx + 40, ey + 74); x.quadraticCurveTo(cx + 18, ey + 74, cx, ey + 67); x.quadraticCurveTo(cx - 18, ey + 74, cx - 40, ey + 74); x.quadraticCurveTo(cx - 26, ey + 52, cx, ey + 58); x.fill(); }
}

/* wavy-hem bark cloth: a flared open tube with torn edge */
function cloth(r0, r1, y0, y1, { seg = 22, tear = 0.05, depth = 0.8, seed = 1, slit = false } = {}) {
  const g = new THREE.CylinderGeometry(r1, r0, y1 - y0, seg, 4, true), p = g.attributes.position, R = rng(seed), j = Array.from({ length: seg }, () => R());
  for (let i = 0; i < p.count; i++) { const col = i % (seg + 1) % seg, t = (p.getY(i) + (y1 - y0) / 2) / (y1 - y0); const f = 1 + (col % 2 ? 0.05 : -0.02) * (1 - t); let y = p.getY(i); if (t < 0.02) y += j[col] * tear + (slit && col % 5 === 0 ? 0.09 : 0); p.setXYZ(i, p.getX(i) * f, y + (y0 + y1) / 2, p.getZ(i) * f * depth); }
  g.computeVertexNormals(); return g;
}
/* plaited leaf band along a curve */
function plait(b, pts, closed, r = 0.034, n = 26) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), q = new THREE.Quaternion(), m = new THREE.Matrix4(), up = new THREE.Vector3(1, 0, 0);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, p = c.getPointAt(t), d = c.getTangentAt(t); q.setFromUnitVectors(up, d); for (const s of [-1, 1]) { m.compose(p, q, new THREE.Vector3(1, 1, 1)); b.add(G.ball(r, 6), (i + (s > 0 ? 1 : 0)) % 2 ? PAL.leaf : PAL.leafLight, { p: [0, s * r * 0.55, 0], r: [0, 0, s * 0.7], s: [1.45, 0.75, 0.75], m }); } }
}
const flower = (b, m, s = 1, col = 0xf7c933) => { for (let i = 0; i < 5; i++) { const a = i * 1.2566; b.add(G.ball(0.052 * s, 6), col, { p: [Math.cos(a) * 0.058 * s, Math.sin(a) * 0.058 * s, 0], r: [0, 0, a], s: [1.15, 0.8, 0.42], m }); } b.add(G.ball(0.028 * s, 8), 0xe88a22, { p: [0, 0, 0.022 * s], m }); };

export function makePerson(opt = {}) {
  const { girl = false, adult = false, moustache = false, baby = false } = opt;
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const seed = girl ? 5 : 3;

  /* ---- torso and clothes ---- */
  const b = new Builder();
  b.add(G.capsule(0.15, 0.2), PAL.skin, { p: [0, 0.62, 0], s: [1, 1, 0.8] });
  b.add(G.cyl(0.062, 0.075, 0.14, 12), PAL.skin, { p: [0, 0.87, 0] });
  if (girl) {
    b.add(cloth(0.285, 0.18, 0.17, 0.5, { seed: 4, tear: 0.05 }), PAL.barkDark, { top: PAL.bark });
    b.add(cloth(0.255, 0.165, 0.34, 0.57, { seed: 9, tear: 0.07, slit: true }), PAL.bark, { top: PAL.barkLight });
    b.add(cloth(0.172, 0.155, 0.5, 0.83, { seed: 2, tear: 0.0 }), PAL.bark, { top: PAL.barkLight });
  } else {
    b.add(cloth(0.25, 0.165, 0.38, 0.56, { seed: 7, tear: 0.07, slit: true }), PAL.barkDark, { top: PAL.bark });
    b.add(cloth(0.176, 0.165, 0.5, 0.83, { seed: 2, tear: 0 }), PAL.bark, { top: PAL.barkLight });
    b.add(G.ball(0.17, 14), PAL.barkDark, { p: [0, 0.42, 0], s: [1, 0.55, 0.85] });
  }
  /* collar shoulders */
  b.add(G.ball(0.165, 14), PAL.barkLight, { p: [0, 0.775, 0], s: [1.08, 0.5, 0.82] });
  b.add(G.box(0.012, 0.24, 0.02), PAL.barkDark, { p: [0, 0.68, 0.135] });
  /* leaf belt and sash */
  const ring = (r, y, d) => Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * 6.283) * r, y, Math.sin(i / 12 * 6.283) * r * d]);
  plait(b, ring(0.196, 0.525, 0.84), true, 0.036, 24);
  if (!girl) { plait(b, [[0.165, 0.83, 0.03], [0.1, 0.76, 0.145], [0, 0.67, 0.165], [-0.1, 0.58, 0.155], [-0.18, 0.53, 0.06], [-0.13, 0.62, -0.13], [0, 0.72, -0.155], [0.12, 0.81, -0.1]], true, 0.031, 34);
    for (const s of [-1, 0, 1]) b.add(G.ball(0.05, 8), PAL.leaf, { p: [s * 0.045, 0.445, 0.185], s: [0.55, 1.3, 0.3], r: [0, 0, s * 0.35] }); }
  /* beads */
  for (let i = 0; i < 17; i++) { const t = i / 16, a = lerp(-1.35, 1.35, t); b.add(G.ball(i === 8 ? 0.026 : 0.018, 6), i % 2 ? 0x7a4a24 : 0xd9ab62, { p: [Math.sin(a) * 0.108, 0.865 - Math.cos(a) * 0.105, 0.09 + Math.cos(a) * 0.062] }); }
  if (baby) { b.add(G.ball(0.15, 14), 0xc9694a, { p: [0.05, 0.64, 0.2], s: [1.25, 0.8, 0.75], r: [0, 0, 0.35] }); b.add(G.ball(0.1, 14), PAL.skin, { p: [0.15, 0.74, 0.25] }); b.add(G.ball(0.102, 12), PAL.hair, { p: [0.16, 0.765, 0.235] }); for (const s of [-1, 1]) b.add(G.ball(0.013, 6), PAL.black, { p: [0.148 + s * 0.035, 0.73, 0.345], s: [1.2, 0.5, 0.6] }); }
  body.add(b.build({ outline: 0.011, material: toonVC2 }));

  /* ---- legs ---- */
  const legs = [-1, 1].map(s => {
    const l = new Builder();
    l.add(G.capsule(0.056, 0.2), PAL.skin, { p: [0, -0.2, 0] });
    l.add(G.ball(0.075, 12), PAL.skin, { p: [0, -0.355, 0.04], s: [0.82, 0.5, 1.4] });
    for (let i = 0; i < 4; i++) l.add(G.ball(0.02, 6), PAL.skin, { p: [(i - 1.5) * 0.03, -0.368, 0.137 - Math.abs(i - 1) * 0.008] });
    if (!girl) l.add(cloth(0.112, 0.105, -0.17, 0.06, { seed: 5, tear: 0.03, depth: 1, seg: 12 }), PAL.barkDark, { top: PAL.bark });
    const g = new THREE.Group(); g.add(l.build({ outline: 0.011, material: toonVC2 })); g.position.set(s * 0.088, 0.39, 0); body.add(g); return g;
  });

  /* ---- arms: pivot at the shoulder ---- */
  const arms = [-1, 1].map(s => {
    const a = new Builder();
    a.add(G.capsule(0.047, 0.24), PAL.skin, { p: [0, -0.15, 0] });
    a.add(G.ball(0.055, 10), PAL.skin, { p: [0, -0.335, 0.004], s: [0.85, 1.05, 0.7] });
    a.add(G.capsule(0.016, 0.03, 5), PAL.skin, { p: [-s * 0.04, -0.325, 0.03], r: [0.3, 0, -s * 0.7] });
    for (let i = 0; i < 3; i++) a.add(G.capsule(0.0165, 0.035, 6), PAL.skin, { p: [(i - 1) * 0.027, -0.39, 0.004] });
    if ((s > 0) || girl) plait(a, ring(0.054, -0.1, 1), true, 0.017, 10);
    const g = new THREE.Group(); g.add(a.build({ outline: 0.011 })); g.position.set(s * 0.168, 0.79, 0); g.rotation.z = s * 0.5; body.add(g); return g;
  });

  /* ---- head ---- */
  const head = new THREE.Group(); head.position.y = 0.92; body.add(head);
  const HR = 0.335, HC = 0.29, h = new Builder();
  h.add(G.ball(HR, 26), PAL.skin, { p: [0, HC, 0], s: [1, 0.93, 0.94] });
  h.add(G.ball(HR * 0.72, 18), PAL.skin, { p: [0, HC - 0.13, 0.045], s: [1.08, 0.78, 0.98] });
  for (const s of [-1, 1]) { h.add(G.ball(0.07, 12), PAL.skin, { p: [s * 0.332, HC - 0.03, -0.01], s: [0.5, 1, 0.8] }); h.add(G.ball(0.04, 8), PAL.skinDark, { p: [s * 0.352, HC - 0.03, 0.012], s: [0.4, 1, 0.8] }); }
  head.add(h.build({ outline: 0.012 }));
  const cv = document.createElement('canvas'); cv.width = FW; cv.height = FH; const cx = cv.getContext('2d');
  const ft = new THREE.CanvasTexture(cv); ft.colorSpace = THREE.SRGBColorSpace; ft.anisotropy = 4;
  const fg = new THREE.SphereGeometry(HR * 1.012, 24, 18, Math.PI / 2 - 0.92, 1.84, 0.98, 1.36);
  const face = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false })); face.position.set(0, HC, 0.012); face.scale.set(1, 0.95, 0.97); face.raycast = () => {}; head.add(face);

  /* hair in faceted chunks */
  const R = rng(seed * 7), hr = new Builder();
  const lock = (dir, len, wid, col, base = 0.96, droop = 0) => { /* a tapered lump growing out of the scalp */
    const d = new THREE.Vector3(...dir).normalize(), p = d.clone().multiplyScalar(HR * base), t = d.clone(); t.y -= droop; t.normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), t), m = new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y * 0.96 + HC, p.z * 0.96), q, new THREE.Vector3(1, 1, 1));
    hr.add(new THREE.SphereGeometry(1, 6, 5), col, { s: [wid, len, wid * 0.7], m, flat: true }); };
  hr.add(new THREE.SphereGeometry(HR * 1.05, 16, 10, 0, Math.PI * 2, 0, 1.52), PAL.hair, { p: [0, HC + 0.012, -0.018], r: [-0.3, 0, 0], s: [1.01, 0.98, 1], flat: true, top: PAL.hairLight });
  const shade = () => R() < 0.4 ? PAL.hairLight : PAL.hair;
  if (!girl) {
    for (let i = 0; i < 34; i++) { const a = R() * 6.283, y = 0.35 + R() * 0.65, r = Math.sqrt(1 - Math.min(1, y * y)); lock([Math.cos(a) * r, y, Math.sin(a) * r - 0.05], 0.11 + R() * 0.045, 0.085, shade(), 0.98, 0.5 * (1 - y)); }
    for (let i = 0; i < 12; i++) { const a = Math.PI + 0.35 + i / 11 * (Math.PI - 0.7); lock([Math.cos(a), -0.1 - R() * 0.12, Math.sin(a)], 0.13, 0.075, shade(), 0.98, 1.6); }
    if (!adult) [[-0.62, 0.58, 0.72], [-0.3, 0.68, 0.86], [0.02, 0.72, 0.88], [0.34, 0.66, 0.84], [0.64, 0.56, 0.7]].forEach((d, i) => lock(d, 0.125, 0.07, i % 2 ? PAL.hair : PAL.hairLight, 1.03, 1.35));
    if (!adult) for (const s of [-1, 1]) lock([s * 0.95, 0.12, 0.36], 0.11, 0.05, PAL.hair, 1.0, 2.6);
  } else {
    const L = adult ? 0 : 1;
    for (let k = 0; k < 3; k++) for (let i = 0; i < 15; i++) { const a = Math.PI - 0.32 + i / 14 * (Math.PI + 0.64), w = Math.sin(i * 1.9 + k) * 0.02, rr = HR * (1.02 + k * 0.03); if (!L && k > 0) continue; hr.add(new THREE.SphereGeometry(1, 6, 5), shade(), { p: [Math.cos(a) * rr + w, HC - 0.06 - k * 0.145, Math.sin(a) * rr * 0.92 - 0.015], s: [0.078, 0.135, 0.062], r: [0, -a, w * 6], flat: true }); }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = 1.57 - s * (0.14 + i * 0.25); lock([Math.cos(a), 0.78 - i * 0.11, Math.sin(a)], 0.12, 0.066, i % 2 ? PAL.hair : PAL.hairLight, 1.02, 1.0 + i * 0.12); }
    for (let i = 0; i < 16; i++) { const a = R() * 6.283; lock([Math.cos(a) * 0.6, 0.85, Math.sin(a) * 0.6 - 0.1], 0.1, 0.1, shade(), 0.95, 0.9); }
    if (adult) hr.add(new THREE.SphereGeometry(0.15, 9, 7), PAL.hair, { p: [0, HC + 0.31, -0.14], flat: true, top: PAL.hairLight });
  }
  head.add(hr.build({ outline: 0.012 }));

  /* headwear */
  const hw = new Builder(), tilt = -0.13;
  if (!girl) {
    const n = 34; for (let i = 0; i < n; i++) { const a = i / n * 6.283, c = Math.cos(a), s = Math.sin(a), y = HC + 0.168 + s * tilt * 0.3; hw.add(G.box(0.074, 0.088, 0.022), i % 2 ? 0xe6cb8b : 0xd2ad66, { p: [c * 0.367, y, s * 0.352 - 0.006], r: [0, -a + Math.PI / 2, 0] }); for (const k of [-1, 1]) hw.add(G.box(0.078, 0.008, 0.012), 0x9c7538, { p: [c * 0.38, y, s * 0.365 - 0.006], r: [0, -a + Math.PI / 2, k * 0.7] }); }
    for (const e of [-0.047, 0.047]) hw.add(G.torus(0.366, 0.011, 34), 0xb48c48, { p: [0, HC + 0.168 + e, -0.006], r: [Math.PI / 2 - tilt * 0.82, 0, 0], s: [1, 0.96, 1] });
  } else {
    const n = 30; for (let i = 0; i < n; i++) { const a = i / n * 6.283, y = HC + 0.205 + Math.sin(a) * -0.012, m = new THREE.Matrix4().compose(new THREE.Vector3(Math.cos(a) * 0.35, y, Math.sin(a) * 0.335 - 0.01), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -a + Math.PI / 2, 0)), new THREE.Vector3(1, 1, 1)); hw.add(G.ball(0.07, 6), [PAL.leaf, PAL.leafDark, PAL.leafLight][i % 3], { p: [0, (i % 2 ? 0.025 : -0.02), 0.012], r: [0.3, 0, (i % 2 ? 1 : -1) * 0.75], s: [1.15, 0.5, 0.28], m }); if (i % 4 === 1 && (!adult || i < 16)) { m.multiply(new THREE.Matrix4().makeTranslation(0, 0.006, 0.045)); flower(hw, m, 1.25, adult ? 0xf28d8d : 0xf7c933); } }
  }
  head.add(hw.build({ outline: 0.008 }));

  /* grown-ups: smaller head, longer body */
  if (adult) { head.scale.setScalar(0.8); body.scale.set(1.08, 1.22, 1.08); head.scale.y = 0.8 / 1.13; }

  root.traverse(o => { if (o.isMesh) o.castShadow = o !== face && !!o.userData.hull; });
  head.traverse(o => { if (o.isMesh) o.receiveShadow = false; }); /* clean anime face, no hair shadow */

  /* ---- acting ---- */
  const st = { look: 'smile', blink: false, nextBlink: 1 + R() * 2, pose: 'idle', t0: 0, talk: 0 };
  const paint = () => { drawFace(cx, { girl, adult, moustache }, st.look, st.blink); ft.needsUpdate = true; }; paint();
  root.userData = {
    arms, legs, head, body,
    look(l) { if (st.look !== l) { st.look = l; paint(); } },
    pose(p) { st.pose = p; st.t0 = st.t; },
    get poseName() { return st.pose; },
    say(sec) { st.talk = sec; },
    tick(t, dt) {
      st.t = t; const u = t - st.t0, ph = girl ? 1.3 : 0;
      if (t > st.nextBlink) { st.blink = !st.blink; st.nextBlink = t + (st.blink ? 0.13 : 1.8 + Math.random() * 2.8); paint(); }
      if (st.talk > 0) { st.talk -= dt; const open = Math.floor(t * 7) % 2 === 0; if (st.look !== 'happy') root.userData.look(open && st.talk > 0 ? 'talk' : 'smile'); }
      const br = Math.sin(t * 2.1 + ph); body.position.y = 0; let ax = [0, 0], az = [-0.42 - br * 0.03, 0.42 + br * 0.03], hx = br * 0.02, hz = Math.sin(t * 0.8 + ph) * 0.05, lx = [0, 0], by = 0, sy = 1 + br * 0.006;
      if (st.pose === 'hold') { ax = [-1.15 + br * 0.03, -1.15 - br * 0.03]; az = [0.12, -0.12]; hx += 0.12; }
      if (st.pose === 'basket') { ax = [-0.95, -0.95]; az = [0.18, -0.18]; }
      if (st.pose === 'sit') { lx = [-1.35 + 0.12 * Math.sin(t * 2.2), -1.35 - 0.12 * Math.sin(t * 2.2)]; ax = [-0.95, -0.95]; az = [0.2, -0.2]; }
      if (st.pose === 'sitcheer') { lx = [-1.35, -1.35]; az = [-2.6 + 0.25 * Math.sin(t * 13), 2.6 - 0.25 * Math.sin(t * 13)]; by = 0.05 * Math.abs(Math.sin(t * 7)); }
      if (st.pose === 'wave') { az[1] = 2.45 + 0.35 * Math.sin(t * 9); hz += 0.08; }
      if (st.pose === 'cheer') { const j = Math.abs(Math.sin(u * 6.2)); by = j * 0.2; az = [-2.55 + 0.2 * Math.sin(t * 12), 2.55 - 0.2 * Math.sin(t * 12)]; lx = [-0.3 * j, 0.25 * j]; sy = 0.96 + j * 0.07; }
      if (st.pose === 'pull') { const j = Math.sin(Math.min(1, u * 1.6) * Math.PI); ax = [-1.15 - j * 0.5, -1.15 - j * 0.5]; az = [0.12, -0.12]; body.rotation.x = -j * 0.18; } else body.rotation.x *= 0.85;
      const k = Math.min(1, dt * 11);
      arms.forEach((a, i) => { a.rotation.x += (ax[i] - a.rotation.x) * k; a.rotation.z += (az[i] - a.rotation.z) * k; });
      legs.forEach((l, i) => { l.rotation.x += (lx[i] - l.rotation.x) * k; });
      head.rotation.x += (hx - head.rotation.x) * k; head.rotation.z += (hz - head.rotation.z) * k;
      body.position.y = by; body.scale.y = (adult ? 1.22 : 1) * sy;
    },
  };
  return softEdge(root, 1.3);
}

/* the three "people" words */
export const PEOPLE_MODELS = {
  dad: () => { const p = makePerson({ adult: true, moustache: true }); p.userData.look('happy'); const g = new THREE.Group(), c = makePerson({}); c.scale.setScalar(0.62); c.position.set(0.52, 0, 0.12); c.userData.look('happy'); c.userData.arms[0].rotation.z = -1.5; c.userData.arms[1].rotation.z = 2.3; p.position.x = -0.12; p.userData.arms[1].rotation.z = 0.62; g.add(p, c); return g; },
  mum: () => makePerson({ adult: true, girl: true, baby: true }),
  kid: () => { const g = new THREE.Group(), p = makePerson({}); p.userData.look('happy'); p.userData.arms[1].rotation.z = 2.4; p.userData.arms[0].rotation.z = -2.4; g.add(p); return g; },
};
