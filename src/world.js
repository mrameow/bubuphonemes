/* world.js — the Semai village by the river: terrain, anime water, jungle, huts. */
import * as THREE from 'three';
import { PAL, G, Builder, toon, toonVC, toonVC2, RAMP, hullMaterial, addHullNormals, mergeGeometries, rng, noise2, smooth, clamp, lerp, canvasTex, css } from './art.js';

export const clock = { value: 0 };            /* shared time for wind and water */

/* ---------- lie of the land ---------- */
export const riverX = (z) => z > -3 ? 0 : -(-3 - z) * 0.34 + 1.3 * Math.sin((-3 - z) * 0.26);
const riverW = (z) => z > 0 ? 5.6 + smooth(1, 9, z) * 4 : lerp(5.6, 2.3, smooth(0, -10, z));
const bankD = (x, z) => Math.abs(x - riverX(z)) - riverW(z) + (noise2(x * 0.5 + 9, z * 0.5) - 0.5) * 0.9;
const village = (x, z) => smooth(3, 5.5, x) * smooth(19, 14, x) * smooth(-17, -13, z) * smooth(4, 0, z);
export function height(x, z) {
  const d = bankD(x, z);
  if (d < 0) return -0.04 - 0.95 * smooth(0, 2.6, -d);
  let h = 0.5 * smooth(0, 0.8, d) + 0.22 * noise2(x * 0.35, z * 0.35) * smooth(0, 2, d);
  let hill = smooth(4, 24, d) * 8 + smooth(-14, -44, z) * smooth(1, 7, d) * 11;
  hill *= 0.75 + 0.5 * noise2(x * 0.11 + 3, z * 0.11);
  hill *= 1 - 0.93 * village(x, z);
  /* farm terraces cut in the hillside, as in the photos */
  const terr = smooth(9, 12, x) * smooth(30, 24, x) * smooth(-32, -28, z) * smooth(-14, -17, z);
  if (terr > 0) { const q = Math.floor(hill / 0.8) * 0.8 + 0.8 * smooth(0.75, 1, (hill / 0.8) % 1); hill = lerp(hill, q, terr); }
  return h + hill;
}

/* rocks that sit in the water; the water shader draws foam rings round them */
export const ROCKS = [[4.15, -1.35, 1.15], [-4.9, 2.5, 1.25], [-4.2, -3.6, 0.85], [-3.1, -5.2, 0.5], [2.2, -5.4, 0.7], [5.4, 3.9, 0.8], [-1.6, -6.6, 0.42], [3.1, -3.7, 0.36], [-5.7, 0.2, 0.5], [6.4, 1.6, 0.55], [0, -99, 0.34]];
/* 0 = the girl's stone (it can move to suit narrow screens), last = foam round the boy's legs */

function terrain() {
  /* grid is finer near the play area */
  const nx = 130, nz = 120, pos = [], col = [], uv = [], idx = [];
  const map = (t, a, b) => { const s = t * 2 - 1; return Math.sign(s) * Math.pow(Math.abs(s), 1.7) * (s < 0 ? a : b); };
  const c = new THREE.Color(), cs = Object.fromEntries(['grass', 'grassDark', 'soil', 'soilDark', 'sand'].map(k => [k, new THREE.Color(PAL[k])]));
  const pebble = new THREE.Color(0xb9b48c), deep = new THREE.Color(0x6e9a86), lush = new THREE.Color(0x4f8136);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = map(i / nx, 48, 48), z = -2 + map(j / nz, 56, 17), y = height(x, z), d = bankD(x, z);
    pos.push(x, y, z); uv.push(x * 0.16, z * 0.16);
    if (d < 0) c.copy(pebble).lerp(deep, smooth(0.2, 2.4, -d));
    else {
      c.copy(cs.grass).lerp(cs.grassDark, noise2(x * 0.45, z * 0.45));
      c.lerp(lush, smooth(5, 14, d) * 0.8);
      c.lerp(cs.soil, smooth(0.75, 0.35, d));
      c.lerp(cs.soilDark, smooth(0.3, 0.05, d) * 0.6);
      /* earth path from the river to the huts */
      const px = 6.2 + 1.6 * Math.sin(z * 0.45), path = smooth(1.15, 0.55, Math.abs(x - px)) * smooth(-13, -10, z) * smooth(2, 0, z);
      const yard = smooth(3.4, 2.2, Math.hypot(x - 9.2, z + 6.8));
      c.lerp(cs.sand, Math.max(path, yard) * 0.8);
      const terr = smooth(10, 12, x) * smooth(28, 24, x) * smooth(-30, -28, z) * smooth(-15, -17, z);
      if (terr > 0.4) c.lerp(Math.floor(x * 1.4 + z) % 2 ? cs.soil : cs.grass, 0.55 * terr);
    }
    col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, e = a + nx + 1, f = e + 1; idx.push(a, e, b, b, e, f); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  /* soft brush strokes, so the ground looks painted */
  const R = rng(4);
  const tex = canvasTex(256, 256, (x) => {
    x.fillStyle = '#f4f4f4'; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 520; i++) { const v = 205 + R() * 50 | 0; x.fillStyle = `rgba(${v},${v},${v - 12},.55)`; const px = R() * 256, py = R() * 256; for (const ox of [0, -256, 256]) for (const oy of [0, -256, 256]) { x.beginPath(); x.ellipse(px + ox, py + oy, 4 + (i % 9), 2 + (i % 4), (i % 7) * 0.45, 0, 7); x.fill(); } }
  }, { repeat: [1, 1] });
  const m = new THREE.Mesh(g, new THREE.MeshToonMaterial({ vertexColors: true, map: tex, gradientMap: RAMP }));
  m.receiveShadow = true; return m;
}

/* ---------- anime water ---------- */
function water() {
  /* tiling cell-edge pattern: R = bright cell edges, G = soft blotches */
  const N = 256, cells = 9, R = rng(12), pts = [];
  for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) pts.push([(i + 0.15 + R() * 0.7) / cells, (j + 0.15 + R() * 0.7) / cells]);
  const data = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let a = 9, b = 9; const u = x / N, v = y / N, ci = Math.floor(u * cells), cj = Math.floor(v * cells);
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const q = pts[((cj + dj + cells) % cells) * cells + (ci + di + cells) % cells];
      let dx = Math.abs(u - q[0]), dy = Math.abs(v - q[1]); dx = Math.min(dx, 1 - dx); dy = Math.min(dy, 1 - dy);
      const d = Math.hypot(dx, dy) * cells; if (d < a) { b = a; a = d; } else if (d < b) b = d;
    }
    const k = (y * N + x) * 4; data[k] = 255 * clamp(1 - (b - a) * 2.2); data[k + 1] = 255 * clamp(a); data[k + 2] = 0; data[k + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, N, N); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.needsUpdate = true;

  const g = new THREE.PlaneGeometry(36, 66, 84, 140); g.rotateX(-Math.PI / 2); g.translate(-5, 0, -18);
  const p = g.attributes.position, dep = new Float32Array(p.count), flow = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); dep[i] = -height(x, z); flow[i] = x - riverX(z); }
  g.setAttribute('aDepth', new THREE.BufferAttribute(dep, 1)); g.setAttribute('aX', new THREE.BufferAttribute(flow, 1));
  const splashes = Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uT: clock, uTex: { value: tex }, uRocks: { value: ROCKS.map(r => new THREE.Vector3(...r)) }, uSplash: { value: splashes }, uFar: { value: 14 }, uFog: { value: new THREE.Color(0xcfe9dc) } },
    vertexShader: `attribute float aDepth; attribute float aX; varying float vD; varying vec2 vP; varying float vF; varying vec3 vW; uniform float uT;
      void main(){ vD=aDepth; vW=position; vP=vec2(aX,position.z); vec3 q=position; q.y+=sin(q.x*1.3+uT*1.4)*.022+sin(q.z*1.7-uT*1.9)*.022; vec4 mv=modelViewMatrix*vec4(q,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `precision highp float; varying float vD; varying vec2 vP; varying float vF; varying vec3 vW; uniform float uT; uniform sampler2D uTex; uniform vec3 uRocks[${ROCKS.length}]; uniform vec4 uSplash[6]; uniform vec3 uFog; uniform float uFar;
      void main(){
        vec2 p=vec2(vP.x,vP.y-uT*.42);
        vec2 w=(texture2D(uTex,p*.05+uT*.006).rg-.5)*.09;
        vec4 a=texture2D(uTex,p*vec2(.115,.075)+w), b=texture2D(uTex,p*vec2(.2,.13)-w+vec2(.31,uT*.012));
        float d=clamp(vD,0.,1.);
        vec3 shallow=vec3(.56,.89,.78), mid=vec3(.20,.74,.72), deep=vec3(.07,.55,.62);
        vec3 c=mix(shallow,mid,smoothstep(.05,.5,d)); c=mix(c,deep,smoothstep(.45,1.,d)*.85);
        /* reflected jungle: broad darker green shapes */
        c=mix(c,vec3(.12,.60,.52),smoothstep(.40,.72,a.g)*.42);
        /* bright cell lines, two sizes, hard edged like a painted cel */
        float gate=smoothstep(.42,.60,texture2D(uTex,p*vec2(.05,.028)+vec2(.2,uT*.004)).g);
        float l1=smoothstep(.84,.92,a.r)*smoothstep(.12,.4,d)*(.25+.75*gate), l2=smoothstep(.86,.94,b.r)*(1.-gate*.7);
        c=mix(c,vec3(.66,.97,.90),l1*.5); c=mix(c,vec3(.84,1.,.96),l2*.2);
        float glint=smoothstep(.93,.98,a.r*b.r+.12*sin(uT*2.+vP.x*3.)); c=mix(c,vec3(1.),glint*.8);
        /* foam on the shore and round the stones */
        float wob=.045*sin(uT*1.6+vW.x*2.3+vW.z*1.7)+.05*(a.g-.5);
        float foam=smoothstep(.13+wob,.09+wob,vD);
        foam=max(foam,.6*smoothstep(.02,.0,abs(vD-.24-wob*1.6)));
        for(int i=0;i<${ROCKS.length};i++){ float r=length(vW.xz-uRocks[i].xy)-uRocks[i].z; float n=.09*(a.g-.5)+.03*sin(uT*2.+vW.x*4.);
          foam=max(foam,smoothstep(.10,.06,r+n)); foam=max(foam,.55*smoothstep(.035,.015,abs(r-.30-n*1.8-.05*sin(uT*1.4)))); }
        for(int i=0;i<6;i++){ float t=uT-uSplash[i].z; if(t<1.6&&t>0.){ float r=length(vW.xz-uSplash[i].xy); float f=1.-t/1.6; foam=max(foam,f*smoothstep(.07,.03,abs(r-t*1.1*uSplash[i].w))); foam=max(foam,.7*f*smoothstep(.05,.02,abs(r-t*.62*uSplash[i].w))); } }
        c=mix(c,vec3(.97,1.,.98),clamp(foam,0.,1.));
        float al=mix(.42,.74,smoothstep(.0,.8,d)); al=max(al,foam); al=max(al,smoothstep(uFar-2.,uFar+16.,vF)*.95);
        c=mix(c,uFog,smoothstep(uFar+6.,uFar+52.,vF)*.75);
        if(vD<-.02) discard;
        gl_FragColor=vec4(c,al);
        #include <colorspace_fragment>
      }`,
  });
  /* the colours above are display colours: convert so output matches */
  mat.fragmentShader = mat.fragmentShader.replace('gl_FragColor=vec4(c,al);', 'gl_FragColor=vec4(pow(c,vec3(2.2)),al);');
  const m = new THREE.Mesh(g, mat); m.renderOrder = 1;
  let next = 0;
  m.userData.splash = (x, z, size = 1) => { splashes[next].set(x, z, clock.value, size); next = (next + 1) % 6; };
  m.userData.rocks = mat.uniforms.uRocks.value; m.userData.far = mat.uniforms.uFar;
  return m;
}

/* ---------- plants ---------- */
/* wind for anything leafy; normals are never flipped so foliage stays soft */
export function windy(mat, amount = 0.05, instanced = true) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = clock;
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { ${instanced ? 'vec3 ip=instanceMatrix[3].xyz;' : 'vec3 ip=modelMatrix[3].xyz;'} float k=max(0.,position.y)*${amount.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;');
  };
  mat.customProgramCacheKey = () => 'windy' + amount + instanced;
  return mat;
}
/* one curved leaf blade: [length, width, droop] with a pale midrib */
function blade(len, wid, droop, base, tip, { seg = 5, notch = 0, yaw = 0, pitch = 0.6, y = 0, twist = 0 } = {}) {
  const pos = [], col = [], idx = [], cb = new THREE.Color(base), ct = new THREE.Color(tip), c = new THREE.Color();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, a = pitch - droop * t * t, r = len * t;
    const px = r * Math.cos(a * 0.85), py = y + r * Math.sin(a) * 0.9;
    let w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)), 0.75) * (i === seg ? 0.05 : 1);
    if (notch && i % 2) w *= 1 - notch;
    c.copy(cb).lerp(ct, t * 0.9);
    for (const s of [-1, 0, 1]) { pos.push(px, py - Math.abs(s) * w * 0.25, s * w); const k = s ? 1 : 1.18; col.push(Math.min(1, c.r * k), Math.min(1, c.g * k), Math.min(1, c.b * k)); }
    if (i) { const q = (i - 1) * 3; idx.push(q, q + 3, q + 1, q + 1, q + 3, q + 4, q + 1, q + 4, q + 2, q + 2, q + 4, q + 5); }
  }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  if (twist) g.rotateX(twist);
  g.rotateY(yaw); g.computeVertexNormals();
  /* light them from above: keeps thin leaves bright and even */
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) { const s = n.getY(i) < 0 ? -1 : 1; n.setXYZ(i, n.getX(i) * s * 0.6, Math.abs(n.getY(i)) + 0.5, n.getZ(i) * s * 0.6 + 0.2); }
  g = g.toNonIndexed(); return g;
}
const strip = (b) => { const g = b.geometry(); return g; };

const plantGeo = {
  fern() { const R = rng(2), a = []; for (let i = 0; i < 11; i++) a.push(blade(1 + R() * 0.35, 0.17, 1.5 + R() * 0.5, 0x3d7a2c, 0x8cc04a, { seg: 9, notch: 0.55, yaw: i * 0.571 + R() * 0.3, pitch: 1.0 + R() * 0.25 })); return mergeGeometries(a); },
  grass() { const R = rng(3), a = []; for (let i = 0; i < 8; i++) a.push(blade(0.4 + R() * 0.3, 0.035, 0.7, 0x4f8a30, 0xa8cf5a, { seg: 3, yaw: R() * 6.28, pitch: 1.2 + R() * 0.25 })); return mergeGeometries(a); },
  broad() { const R = rng(5), a = []; for (let i = 0; i < 9; i++) a.push(blade(0.75 + R() * 0.3, 0.26, 1.2, 0x2f6b34, 0x6fae44, { seg: 5, yaw: i * 0.72, pitch: 0.85 + R() * 0.4 })); return mergeGeometries(a); },
  crop() { const R = rng(15), a = []; for (let i = 0; i < 6; i++) a.push(blade(0.7 + R() * 0.3, 0.26, 1.2, 0x3f7d34, 0x86bf4c, { seg: 2, yaw: i * 1.05, pitch: 0.95 + R() * 0.3 })); return mergeGeometries(a); },
  banana() {
    const R = rng(6), a = [], b = new Builder();
    b.add(G.cyl(0.11, 0.18, 1.7, 9), 0x8a9a4a, { p: [0, 0.85, 0], top: 0x9ab552 }); b.add(G.cyl(0.185, 0.2, 0.5, 9), 0x7a5a34, { p: [0, 0.25, 0] });
    a.push(strip(b)); for (let i = 0; i < 9; i++) a.push(blade(1.5 + R() * 0.5, 0.3, 1.5 + R() * 0.6, 0x4a9235, 0x9fd052, { seg: 8, notch: 0.12, yaw: i * 0.7 + R() * 0.3, pitch: 0.95 + R() * 0.5, y: 1.62 }));
    a.forEach(g => { delete g.attributes.uv; }); return mergeGeometries(a);
  },
  palm() {
    const R = rng(7), a = [], b = new Builder();
    for (let i = 0; i < 9; i++) b.add(G.cyl(0.115 - i * 0.004, 0.14 - i * 0.004, 0.5, 8), i % 2 ? 0x94744a : 0xa8875a, { p: [Math.sin(i * 0.16) * 0.35, 0.25 + i * 0.47, 0] });
    a.push(strip(b)); for (let i = 0; i < 13; i++) { const g = blade(1.9 + R() * 0.4, 0.27, 2.0 + R() * 0.6, 0x3f8432, 0x92c74c, { seg: 11, notch: 0.6, yaw: i * 0.483, pitch: 0.9 + R() * 0.45, y: 0 }); g.translate(0.35, 4.3, 0); a.push(g); }
    return mergeGeometries(a);
  },
  bamboo() {
    const R = rng(8), a = [], b = new Builder();
    for (let k = 0; k < 7; k++) {
      const an = R() * 6.28, rr = 0.1 + R() * 0.42, x = Math.cos(an) * rr, z = Math.sin(an) * rr, lean = [x * 0.16, z * 0.16], H = 9 + R() * 3 | 0, col = [0x86a83e, 0x9ab84a, 0x789a38][k % 3];
      for (let i = 0; i < H; i++) { const y = i * 0.55; b.add(G.cyl(0.062, 0.066, 0.53, 6), col, { p: [x + lean[0] * y, y + 0.27, z + lean[1] * y] }); b.add(G.cyl(0.076, 0.076, 0.045, 5), 0xc3cf7e, { p: [x + lean[0] * y, y + 0.54, z + lean[1] * y] });
        if (i > 4) for (let q = 0; q < 3; q++) { const g = blade(0.7 + R() * 0.35, 0.065, 1.2, 0x5a962f, 0xa9d158, { seg: 3, yaw: R() * 6.28, pitch: 0.5 + R() * 0.4 }); g.translate(x + lean[0] * y, y + 0.5, z + lean[1] * y); a.push(g); } }
    }
    a.push(strip(b)); return mergeGeometries(a);
  },
};
/* fluffy painted tree crown: leaf-cluster cards on spheres, lit as one soft ball */
function crownGeo(seed, blobs, cards) {
  const R = rng(seed), pos = [], nor = [], uv = [], col = [], lo = new THREE.Color(0x2f6a35), hi = new THREE.Color(0xa6d054), c = new THREE.Color(), q = new THREE.Quaternion(), v = new THREE.Vector3(), n = new THREE.Vector3(), zx = new THREE.Vector3(0, 0, 1);
  let ymin = 9, ymax = -9; blobs.forEach(b => { ymin = Math.min(ymin, b[1] - b[3]); ymax = Math.max(ymax, b[1] + b[3]); });
  blobs.forEach(([bx, by, bz, br]) => { for (let i = 0; i < cards; i++) {
    const y = 1 - 2 * (i + 0.5) / cards, r = Math.sqrt(1 - y * y), th = i * 2.39996 + seed; n.set(Math.cos(th) * r, y, Math.sin(th) * r);
    q.setFromUnitVectors(zx, v.copy(n).add(new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.9)).normalize());
    const s = br * (0.62 + R() * 0.25), rot = R() * 6.28, ca = Math.cos(rot) * s, sa = Math.sin(rot) * s;
    const quad = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of quad) { v.set(a * ca - b * sa, a * sa + b * ca, 0).applyQuaternion(q).addScaledVector(n, br * 0.72); const py = by + v.y; pos.push(bx + v.x, py, bz + v.z); nor.push(n.x, n.y * 0.9 + 0.35, n.z); uv.push((a + 1) / 2, (b + 1) / 2); c.copy(lo).lerp(hi, Math.pow(clamp((py - ymin) / (ymax - ymin)), 1.2)); col.push(c.r, c.g, c.b); }
  } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
}
const leafTex = () => { const R = rng(21); return canvasTex(128, 128, (x) => { x.clearRect(0, 0, 128, 128); for (let i = 0; i < 46; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 46, v = 190 + R() * 65 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.save(); x.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d); x.rotate(a + R() * 1.4); x.beginPath(); x.moveTo(-14, 0); x.quadraticCurveTo(0, -9, 15, 0); x.quadraticCurveTo(0, 9, -14, 0); x.fill(); x.restore(); } }); };

function scatter(geo, mat, list, { shadow = false, tint = 0.15 } = {}) {
  const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color(), R = rng(list.length + 7);
  list.forEach(([x, z, s = 1, ry = R() * 6.28, y = null, sy = 1], i) => { o.position.set(x, y ?? height(x, z) - 0.04, z); o.rotation.set(0, ry, 0); o.scale.set(s, s * sy, s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const k = 1 - tint + R() * tint * 2; c.setRGB(k * (0.96 + R() * 0.1), k, k * (0.9 + R() * 0.12)); m.setColorAt(i, c); });
  m.castShadow = shadow; m.receiveShadow = false; m.frustumCulled = false; m.raycast = () => {}; return m;
}

function jungle() {
  const g = new THREE.Group(), R = rng(99);
  const leafy = windy(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP, side: THREE.DoubleSide }), 0.05);
  const stiff = windy(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP, side: THREE.DoubleSide }), 0.012);
  const crownMat = windy(new THREE.MeshToonMaterial({ vertexColors: true, map: leafTex(), alphaTest: 0.45, gradientMap: RAMP, side: THREE.DoubleSide }), 0.012);
  const ok = (x, z, min = 0.4) => bankD(x, z) > min;
  const inYard = (x, z) => x > 3.6 && x < 16 && z > -14 && z < 2.5;

  /* tall jungle trees with bare trunks, thick on the hills */
  const crowns = [crownGeo(1, [[0, 0, 0, 1.6], [1.4, -0.5, 0.3, 1.1], [-1.3, -0.4, -0.3, 1.2], [0.2, 0.2, 1.2, 1.0], [0.1, 0.9, -0.3, 1.0]], 22), crownGeo(2, [[0, 0, 0, 1.4], [0.9, 0.9, 0, 1.0], [-0.9, 0.6, 0.4, 1.0], [0, 1.6, 0, 0.8]], 24)];
  const bush = crownGeo(3, [[0, 0.5, 0, 0.8], [0.7, 0.3, 0.2, 0.55], [-0.6, 0.35, 0.2, 0.6]], 18);
  const tb = new Builder(); tb.add(G.cyl(0.13, 0.26, 7, 8), 0x9a8a70, { p: [0, 3.5, 0], top: 0xb7a88a }); for (let i = 0; i < 5; i++) tb.add(G.cone(0.13, 1.1, 4), 0x8a7a60, { p: [Math.cos(i * 1.256) * 0.24, 0.45, Math.sin(i * 1.256) * 0.24] });
  const trunkGeo = strip(tb), trees = [];
  for (let i = 0; i < 900 && trees.length < 230; i++) {
    const x = -46 + R() * 92, z = -52 + R() * 50;
    if (!ok(x, z, 4.5) || inYard(x, z) || (x > 9 && x < 27 && z > -30 && z < -13)) continue;
    if (x > 0 && z > -12 && x < 20) continue;
    if (trees.some(t => Math.hypot(t[0] - x, t[1] - z) < 2.1)) continue;
    trees.push([x, z, 0.85 + R() * 0.65]);
  }
  [[-9.4, -3.5, 1.05], [-11.5, 0.6, 1.2], [17.6, -9, 1.2], [18.4, -3, 1.1], [15.8, 1, 1.0], [3.4, -15, 1.2], [6.2, -17.2, 1.25]].forEach(t => trees.push(t));
  const trunks = scatter(trunkGeo, toonVC, trees.map(([x, z, s], i) => [x, z, s, i, null, 0.8 + (i % 5) * 0.09]), { shadow: false }); g.add(trunks);
  [0, 1].forEach(k => g.add(scatter(crowns[k], crownMat, trees.filter((_, i) => i % 2 === k).map(([x, z, s], j) => { const i = j * 2 + k; return [x, z, s * 1.12, i * 1.7, height(x, z) + 7 * s * (0.8 + (i % 5) * 0.09), 0.9]; }), { tint: 0.16 })));
  const bushes = [];
  for (let i = 0; i < 900 && bushes.length < 170; i++) { const x = -40 + R() * 80, z = -44 + R() * 48; if (!ok(x, z, 1.8) || inYard(x, z) || (z > 1 && x > 6)) continue; bushes.push([x, z, 0.8 + R() * 1.4]); }
  [[4.2, -14.2, 1.2], [15.5, -11.5, 1.6], [16, -5.5, 1.4], [15.3, -1.2, 1.3], [-7.6, -5.5, 1.3], [-8.4, -1.8, 1.5]].forEach(b => bushes.push(b));
  g.add(scatter(bush, crownMat, bushes, { tint: 0.15 }));

  /* plants that frame the river, as in the picture */
  const near = { bamboo: [[-7.6, -3.4, 1.15], [-8.6, -1.2, 1.25], [-7.4, -7.4, 1.05], [4.6, -4.8, 0.62], [15.4, -7.6, 1.15], [-9.8, 1.4, 1.3], [2.2, -11.5, 1]],
    banana: [[13.6, -2.2, 1.25], [12.6, 1.2, 1.35], [4.3, -9.2, 1.05], [-7.2, -9.6, 1.1], [14.4, -9.6, 1.2], [-10.6, -5, 1.2], [9.9, 2.6, 1.3]],
    palm: [[5.0, -12.6, 1.05], [14.9, -12.4, 1.2], [-6.6, -12.4, 1.1], [2.4, -14, 1.15], [-12, -7, 1.2]],
    fern: [[-7.0, 1.6, 1.2], [-7.7, 3.4, 1.5], [-6.6, -1.6, 0.9], [8.2, 2.9, 1.2], [10.4, 1.4, 1.1], [7.4, -2.6, 0.8], [-9.0, 5.0, 1.6], [9.6, 4.6, 1.5], [4.9, -6.4, 0.8], [-6.2, -5.2, 0.9]],
    broad: [[-6.9, 0.3, 1.0], [-8.3, 2.3, 1.2], [7.4, 1.1, 0.8], [9.3, 0.2, 1.0], [-6.0, -7, 0.9], [11.4, 3.2, 1.3], [5.6, -10.6, 0.9]] };
  for (let i = 0; i < 60; i++) { const x = -20 + R() * 42, z = -16 + R() * 20; if (ok(x, z, 0.9) && !inYard(x, z)) near[['fern', 'broad', 'fern', 'banana'][i % 4]].push([x, z, 0.8 + R() * 0.6]); }
  for (const k of ['bamboo', 'palm']) g.add(scatter(plantGeo[k](), stiff, near[k], { shadow: k === 'palm', tint: 0.08 }));
  for (const k of ['banana', 'fern', 'broad']) g.add(scatter(plantGeo[k](), leafy, near[k], { shadow: true, tint: 0.1 }));
  const tufts = []; for (let i = 0; i < 1200 && tufts.length < 300; i++) { const x = -14 + R() * 30, z = -15 + R() * 21; if (ok(x, z, 0.55) && Math.hypot(x - 9.2, z + 6.8) > 2.4) tufts.push([x, z, 0.7 + R() * 0.8]); }
  const gr = scatter(plantGeo.grass(), leafy, tufts, { tint: 0.14 }); gr.userData.small = true; g.add(gr);
  /* rows of young crops on the terraces */
  const crops = []; for (let x = 11; x < 26; x += 0.75) for (let z = -29; z < -15; z += 1.15) crops.push([x + R() * 0.2, z + R() * 0.2, 0.75]);
  const cr = scatter(plantGeo.crop(), leafy, crops, { tint: 0.12 }); cr.userData.small = true; g.add(cr);
  /* small flowers */
  const fb = new Builder(); fb.add(G.cyl(0.012, 0.012, 0.3, 4), 0x5a8a3a, { p: [0, 0.15, 0] }); for (let i = 0; i < 5; i++) fb.add(new THREE.OctahedronGeometry(0.055, 1), 0xffffff, { p: [Math.cos(i * 1.256) * 0.055, 0.31, Math.sin(i * 1.256) * 0.055], s: [1, 0.5, 1] }); fb.add(new THREE.OctahedronGeometry(0.035, 0), PAL.yellow, { p: [0, 0.33, 0] });
  const fl = []; for (let i = 0; i < 400 && fl.length < 70; i++) { const x = -11 + R() * 26, z = -10 + R() * 15; if (ok(x, z, 0.7)) fl.push([x, z, 0.9 + R() * 0.7]); }
  const fm = scatter(strip(fb), leafy, fl); const fc = [0xffd9e2, 0xfff6d8, 0xf6b3c0, 0xffe48a].map(c => new THREE.Color(c)); fl.forEach((_, i) => fm.setColorAt(i, fc[i % 4])); fm.userData.small = true; g.add(fm);
  return g;
}

/* ---------- huts: woven bamboo walls, thatch or zinc roof, on stilts ---------- */
let hutMats;
function hutMaterials() {
  if (hutMats) return hutMats;
  const R = rng(31);
  const wall = canvasTex(512, 256, (x, w, h) => {
    x.fillStyle = '#b08d62'; x.fillRect(0, 0, w, h);
    const tones = ['#c9a573', '#b99668', '#d6bd92', '#a98458', '#cbb798', '#bfa27a'];
    for (let j = 0; j < 4; j++) for (let i = -1; i < 7; i++) { const px = i * 82 + (j % 2) * 38, py = j * 64; x.fillStyle = tones[R() * 6 | 0]; x.fillRect(px, py, 80, 62);
      for (let k = 0; k < 9; k++) { x.fillStyle = `rgba(70,42,20,${0.16 + R() * 0.16})`; x.fillRect(px, py + 5 + k * 7, 80, 1.6); x.fillStyle = 'rgba(255,240,210,.18)'; x.fillRect(px, py + 7 + k * 7, 80, 1.6); }
      x.strokeStyle = 'rgba(70,40,18,.55)'; x.lineWidth = 2; x.strokeRect(px, py, 80, 62); }
  });
  const thatch = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#b99a62'; x.fillRect(0, 0, w, h); const t = ['#d9bd84', '#a88750', '#cfae72', '#8f7040', '#e4cd98']; for (let i = 0; i < 1500; i++) { x.strokeStyle = t[R() * 5 | 0]; x.globalAlpha = 0.7; x.lineWidth = 1 + R() * 1.8; const px = R() * w, py = R() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (R() - 0.5) * 7, py + 24 + R() * 24); x.stroke(); } x.globalAlpha = 1; for (let j = 0; j < 4; j++) { const gr = x.createLinearGradient(0, j * 64 + 44, 0, j * 64 + 64); gr.addColorStop(0, 'rgba(70,45,15,0)'); gr.addColorStop(1, 'rgba(70,45,15,.5)'); x.fillStyle = gr; x.fillRect(0, j * 64 + 44, w, 20); } }, { repeat: [1, 1] });
  const zinc = canvasTex(256, 128, (x, w, h) => { for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? '#a9b6b8' : '#d5dedd'; x.fillRect(i * 8, 0, 8, h); } for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(150,84,46,${0.1 + R() * 0.25})`; x.fillRect(R() * w, R() * h, 10 + R() * 40, 8 + R() * 40); } });
  return hutMats = { wall: toon(0xffffff, { map: wall }), thatch: toon(0xffffff, { map: thatch, side: THREE.DoubleSide }), zinc: toon(0xffffff, { map: zinc, side: THREE.DoubleSide }), dark: toon(0x3a261a) };
}
export function hut({ w = 3, d = 2.4, h = 1.5, stilt = 1.1, roof = 'thatch', porch = true, ladder = true } = {}) {
  const M = hutMaterials(), g = new THREE.Group(), b = new Builder(), R = rng(w * 31 + d * 7), P = porch ? 1.0 : 0;
  const pole = (x, z, y0, y1, r = 0.075, c = 0x9a7a4c) => b.add(G.cyl(r, r * 1.1, y1 - y0, 8), c, { p: [x, (y0 + y1) / 2, z], top: 0xb7965f });
  const zF = d / 2 + P;
  for (const x of [-w / 2 + 0.1, 0, w / 2 - 0.1]) for (const z of [-d / 2 + 0.1, d / 2, ...(porch ? [zF - 0.06] : [])]) pole(x, z, -0.6, stilt);
  /* diagonal braces, like the real houses */
  b.add(G.cyl(0.05, 0.05, Math.hypot(w * 0.5, stilt), 6), 0xa8885a, { p: [-w * 0.27, stilt * 0.5, zF - 0.02], r: [0, 0, Math.atan2(w * 0.5, stilt)] });
  b.add(G.cyl(0.05, 0.05, Math.hypot(w * 0.5, stilt), 6), 0xa8885a, { p: [w / 2 - 0.1, stilt * 0.5, 0], r: [Math.atan2(d * 0.7, stilt), 0, 0] });
  /* floor of split bamboo */
  const n = Math.round((w + 0.3) / 0.16); for (let i = 0; i < n; i++) b.add(G.cyl(0.07, 0.07, d + P + 0.25, 6), i % 3 ? PAL.bamboo : PAL.bambooLight, { p: [-w / 2 - 0.1 + i * 0.16, stilt + 0.03, P / 2], r: [Math.PI / 2, 0, 0] });
  /* corner posts, rails and door frame */
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) pole(x, z, stilt, stilt + h + 0.1, 0.07, 0x8c6c40);
  if (porch) {
    for (const x of [-w / 2, -w * 0.12, w / 2]) pole(x, zF - 0.05, stilt, x === -w * 0.12 ? stilt + 0.55 : stilt + h * 0.9, 0.055, 0xb38d52);
    for (const y of [0.3, 0.55]) { b.add(G.cyl(0.035, 0.035, w * 0.38, 6), PAL.bamboo, { p: [-w * 0.31, stilt + y, zF - 0.05], r: [0, 0, Math.PI / 2] }); for (const s of [-1, 1]) b.add(G.cyl(0.035, 0.035, P, 6), PAL.bamboo, { p: [s * w / 2, stilt + y, d / 2 + P / 2], r: [Math.PI / 2, 0, 0] }); }
    for (let i = 0; i < 6; i++) b.add(G.cyl(0.025, 0.025, 0.55, 5), PAL.bambooLight, { p: [-w / 2 + 0.12 + i * w * 0.068, stilt + 0.28, zF - 0.05] });
  }
  if (ladder) { const lx = w * 0.17, L = stilt + 0.5, a = 0.5; for (const s of [-0.24, 0.24]) b.add(G.cyl(0.045, 0.045, L / Math.cos(a) + 0.1, 6), 0xb08a50, { p: [lx + s, stilt / 2, zF + 0.32], r: [-a, 0, 0] }); for (let i = 0; i < 5; i++) { const t = (i + 0.6) / 5; b.add(G.cyl(0.035, 0.035, 0.56, 6), PAL.bambooLight, { p: [lx, stilt * t, zF + 0.32 + (0.5 - t) * stilt * Math.tan(a)], r: [0, 0, Math.PI / 2] }); } }
  const frame = b.build({ outline: 0.014 }); g.add(frame);
  /* walls */
  const wg = new THREE.BoxGeometry(w, h, d); const uv = wg.attributes.uv; for (let i = 8; i < 0; i++) uv.setX(i, uv.getX(i));
  const walls = new THREE.Mesh(wg, M.wall); walls.position.y = stilt + h / 2 + 0.08; walls.castShadow = walls.receiveShadow = true; g.add(walls);
  const holes = new Builder();
  holes.add(G.box(0.62, h * 0.8, 0.05), 0x35231a, { p: [w * 0.17, stilt + h * 0.4 + 0.1, d / 2 + 0.01] });
  holes.add(G.box(0.6, 0.46, 0.05), 0x35231a, { p: [-w * 0.28, stilt + h * 0.62, d / 2 + 0.01] });
  holes.add(G.box(0.05, 0.46, 0.6), 0x35231a, { p: [w / 2 + 0.01, stilt + h * 0.62, 0] }); holes.add(G.box(0.05, 0.46, 0.6), 0x35231a, { p: [-w / 2 - 0.01, stilt + h * 0.62, 0] });
  for (const s of [-1, 1]) holes.add(G.box(0.07, h * 0.84, 0.09), 0x8c6c40, { p: [w * 0.17 + s * 0.34, stilt + h * 0.42 + 0.1, d / 2 + 0.03] });
  holes.add(G.box(0.75, 0.07, 0.09), 0x8c6c40, { p: [w * 0.17, stilt + h * 0.86, d / 2 + 0.03] });
  /* propped-open window shutter */
  holes.add(G.box(0.62, 0.45, 0.04), 0xc9a573, { p: [-w * 0.28, stilt + h * 0.82, d / 2 + 0.2], r: [-1.0, 0, 0] });
  g.add(holes.build({ outline: 0 }));
  /* roof */
  const rw = w + 0.9, rise = roof === 'zinc' ? 0.5 : 1.25, zB = -d / 2 - 0.45, zR = P * 0.25, zE = zF + 0.4, y0 = stilt + h - 0.05, yr = y0 + rise + (roof === 'zinc' ? 0.15 : 0.1);
  const faces = [], tiers = roof === 'thatch' ? 5 : 1;
  for (const [z1, sgn] of [[zE, 1], [zB, -1]]) for (let t = 0; t < tiers; t++) {
    const seg = roof === 'thatch' ? 22 : 1, f0 = t / tiers, f1 = (t + 1.22) / tiers, geo = new THREE.PlaneGeometry(1, 1, seg, 1), pp = geo.attributes.position, uu = geo.attributes.uv;
    for (let i = 0; i < pp.count; i++) { const bottom = pp.getY(i) < 0, jag = bottom && roof === 'thatch' ? (R() * 0.1) : 0, f = bottom ? Math.min(f1 + jag, 1.12 + jag) : f0, x = pp.getX(i) * (rw - 0.12 * (1 - f)); pp.setXYZ(i, x, lerp(yr, y0, f) + (tiers - t) * 0.008 + (bottom ? 0.05 : 0), lerp(zR, z1, f)); uu.setXY(i, x * 0.5 + t * 0.3, bottom ? 0 : 0.5); }
    if (sgn < 0) { const ix = geo.index; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } }
    geo.computeVertexNormals(); faces.push(geo);
  }
  const rf = new THREE.Mesh(mergeGeometries(faces), roof === 'zinc' ? M.zinc : M.thatch); rf.castShadow = true; g.add(rf);
  const rb = new Builder(); if (roof === 'thatch') { rb.add(G.cyl(0.13, 0.13, rw + 0.05, 8), 0xb08d54, { p: [0, yr + 0.04, zR], r: [0, 0, Math.PI / 2] }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) rb.add(G.cyl(0.03, 0.03, 0.7, 5), 0x8f7040, { p: [-rw / 2 + 0.3 + i * (rw - 0.6) / 5, yr + 0.1, zR + s * 0.1], r: [s * 0.8, 0, 0] }); } else for (let i = 0; i < 3; i++) rb.add(G.cyl(0.05, 0.05, d + P + 0.8, 6), 0x9a7a4c, { p: [-w * 0.4 + i * w * 0.4, y0 + 0.08, P / 2], r: [Math.PI / 2, 0, 0] });
  /* gable ends */
  for (const s of [-1, 1]) rb.add(G.slab([[-d / 2, 0], [d / 2 + 0.05, 0], [-zR, (yr - y0) * 0.86]], 0.06), 0xb8945f, { p: [s * w / 2, y0 + 0.1, 0], r: [0, -Math.PI / 2, 0], s: [-1, 1, 1] });
  g.add(rb.build({ outline: roof === 'thatch' ? 0.012 : 0, material: toonVC2 }));
  return g;
}

/* ---------- things around the village ---------- */
export function basket(r = 0.3, h = 0.34, open = true) {
  const b = new Builder(), rows = 7;
  for (let j = 0; j < rows; j++) { const t = j / (rows - 1), rr = r * (0.72 + 0.28 * Math.sin(t * 1.9)), n = 16; for (let i = 0; i < n; i++) { const a = (i + (j % 2) * 0.5) / n * 6.283; b.add(G.rbox(rr * 0.43, h / rows * 1.05, 0.04, 0.012), (i + j) % 2 ? 0xc99750 : 0xe0b86f, { p: [Math.cos(a) * rr, h * (t * 0.92 + 0.05), Math.sin(a) * rr], r: [0, -a + Math.PI / 2, 0] }); } }
  b.add(G.torus(r * 0.99, 0.035, 24), 0xb58443, { p: [0, h, 0], r: [Math.PI / 2, 0, 0] }); b.add(G.torus(r * 0.73, 0.03, 20), 0xa87a3c, { p: [0, 0.02, 0], r: [Math.PI / 2, 0, 0] });
  b.add(G.cyl(r * 0.8, r * 0.72, 0.03, 16), open ? 0x8a6230 : 0xd0a55a, { p: [0, open ? 0.05 : h, 0] });
  return b.build({ outline: 0.012 });
}
export function raft(len = 2.6, n = 7, r = 0.11) {
  const b = new Builder(), R = rng(n);
  for (let i = 0; i < n; i++) { const L = len * (0.94 + R() * 0.1), z = (i - (n - 1) / 2) * r * 2; b.add(G.cyl(r, r, L, 9), [PAL.bamboo, PAL.bambooLight, 0xc89a4e][i % 3], { p: [0, 0, z], r: [0, 0, Math.PI / 2] }); for (let k = -1; k <= 1; k++) b.add(G.cyl(r * 1.1, r * 1.1, 0.05, 9), 0xa97f3e, { p: [k * L * 0.31, 0, z], r: [0, 0, Math.PI / 2] }); for (const s of [-1, 1]) b.add(G.cyl(r * 0.66, r * 0.66, 0.02, 8), 0x7d5a2a, { p: [s * L / 2, 0, z], r: [0, 0, Math.PI / 2] }); }
  for (const s of [-1, 1]) b.add(G.cyl(0.05, 0.05, n * r * 2 + 0.16, 7), 0xb58a48, { p: [s * len * 0.36, r * 1.1, 0], r: [Math.PI / 2, 0, 0] });
  return b.build({ outline: 0.016 });
}
function bridge(span) {
  const b = new Builder(), y = (t) => 0.75 + 0.75 * Math.sin(t * Math.PI), n = 26;
  for (let i = 0; i <= n; i++) { const t = i / n; b.add(G.cyl(0.07, 0.07, 1.25, 7), i % 3 ? PAL.bamboo : PAL.bambooLight, { p: [(t - 0.5) * span, y(t), 0], r: [Math.PI / 2, 0, 0] }); }
  for (const s of [-1, 1]) { const line = (o) => Array.from({ length: 9 }, (_, i) => [(i / 8 - 0.5) * span, y(i / 8) + o, s * 0.6]); b.add(G.tube(line(-0.1), 0.075, 24, false, 6), 0xa87c3e); b.add(G.tube(line(0.42), 0.04, 24, false, 6), PAL.bambooLight); b.add(G.tube(line(0.72), 0.05, 24, false, 6), PAL.bamboo); for (let i = 0; i <= 6; i++) b.add(G.cyl(0.05, 0.055, 0.95, 6), 0xb98d4a, { p: [(i / 6 - 0.5) * span, y(i / 6) + 0.33, s * 0.6] }); for (const e of [-0.32, 0.32]) b.add(G.cyl(0.07, 0.08, 2.4, 6), 0x8f6a35, { p: [e * span, 0.15, s * 0.6] }); }
  return b.build({ outline: 0.014 });
}
function campfire() {
  const g = new THREE.Group(), b = new Builder();
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; b.add(G.rock(0.14, i, 0), i % 2 ? PAL.stone : PAL.stoneDark, { p: [Math.cos(a) * 0.45, 0.06, Math.sin(a) * 0.45], flat: true }); }
  for (let i = 0; i < 4; i++) b.add(G.cyl(0.05, 0.06, 0.75, 7), 0x6b4526, { p: [0, 0.13, 0], r: [1.25, i * 0.8, 0] });
  for (const s of [-1, 1]) { b.add(G.cyl(0.035, 0.045, 1.4, 6), 0x7a5632, { p: [s * 0.8, 0.6, 0.18], r: [-0.28, 0, 0] }); b.add(G.cyl(0.035, 0.045, 1.4, 6), 0x7a5632, { p: [s * 0.8, 0.6, -0.18], r: [0.28, 0, 0] }); }
  b.add(G.cyl(0.03, 0.03, 1.8, 6), 0x8f6a3c, { p: [0, 1.18, 0], r: [0, 0, Math.PI / 2] });
  g.add(b.build({ outline: 0.012 }));
  const flames = [[0xff7a1e, 0.24, 0.62], [0xffb02e, 0.17, 0.46], [0xfff0a0, 0.09, 0.28]].map(([c, r, h]) => { const geo = new THREE.LatheGeometry([[0, 0], [r, h * 0.22], [r * 0.72, h * 0.5], [0, h]].map(p => new THREE.Vector2(...p)), 8); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: c })); m.position.y = 0.1; g.add(m); return m; });
  g.userData.tick = (t) => flames.forEach((m, i) => { m.scale.set(1 + 0.12 * Math.sin(t * 9 + i * 2), 1 + 0.22 * Math.sin(t * 11 + i * 1.7), 1 + 0.12 * Math.cos(t * 8 + i)); m.rotation.y = t * (1 + i * 0.4); });
  return g;
}
function laundry() {
  const g = new THREE.Group(), b = new Builder();
  for (const s of [-1, 1]) { b.add(G.cyl(0.04, 0.05, 1.7, 6), 0x9a7a4c, { p: [s * 1.1, 0.8, 0.22], r: [-0.27, 0, 0] }); b.add(G.cyl(0.04, 0.05, 1.7, 6), 0x9a7a4c, { p: [s * 1.1, 0.8, -0.22], r: [0.27, 0, 0] }); } b.add(G.cyl(0.03, 0.03, 2.5, 6), PAL.bamboo, { p: [0, 1.52, 0], r: [0, 0, Math.PI / 2] }); g.add(b.build({ outline: 0.01 }));
  [[-0.72, 0xc9694a], [-0.25, 0xe5c26a], [0.24, 0x6d9a8a], [0.74, 0xb65a5a]].forEach(([x, c]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.62, 3, 3).translate(0, -0.31, 0), toon(c, { side: THREE.DoubleSide })); m.position.set(x, 1.52, 0.02); m.castShadow = true; g.add(m); });
  g.userData.tick = (t) => g.children.slice(1).forEach((m, i) => { m.rotation.x = 0.12 * Math.sin(t * 1.6 + i); });
  return g;
}
function clouds() {
  const g = new THREE.Group(), R = rng(17);
  const tex = canvasTex(256, 128, (x) => { x.clearRect(0, 0, 256, 128); for (let i = 0; i < 26; i++) { const px = 40 + R() * 176, k = 1 - Math.abs(px - 128) / 128, r = 12 + k * 30 * R() + 8; const gr = x.createRadialGradient(px, 92 - k * 40 * R(), 0, px, 92 - k * 40 * R(), r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.7, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.beginPath(); x.arc(px, 90 - k * 34 * R(), r, 0, 7); x.fill(); } });
  for (let i = 0; i < 9; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, opacity: 0.92 })); s.position.set(-70 + i * 17, 27 + R() * 20, -88 - R() * 6); const k = 20 + R() * 18; s.scale.set(k, k * 0.5, 1); s.raycast = () => {}; g.add(s); }
  g.userData.tick = (t, dt) => g.children.forEach((s) => { s.position.x += dt * 0.25; if (s.position.x > 90) s.position.x = -90; });
  return g;
}

export function buildWorld(scene) {
  const w = new THREE.Group(), ticks = [];
  scene.background = new THREE.Color(0x9fd6ea); scene.fog = new THREE.Fog(0xcfe9dc, 20, 78);
  /* sky dome */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(110, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float h; void main(){ vec3 c=mix(vec3(.86,.95,.88),vec3(.55,.83,.93),smoothstep(.02,.30,h)); c=mix(c,vec3(.29,.62,.86),smoothstep(.25,.8,h)); gl_FragColor=vec4(c,1.); }' })); sky.renderOrder = -2; w.add(sky);
  w.add(new THREE.HemisphereLight(0xe8f6ff, 0x93a05a, 1.75));
  const sun = new THREE.DirectionalLight(0xffeccb, 2.5); sun.position.set(-9, 17, 9); sun.target.position.set(2, 0, -3); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 14, bottom: -13, near: 1, far: 46 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; w.add(sun, sun.target);

  w.add(terrain()); const wat = water(); w.add(wat); w.add(jungle());
  const cl = clouds(); w.add(cl); ticks.push(cl.userData.tick);

  /* stones */
  const sb = new Builder(), R = rng(55);
  ROCKS.forEach(([x, z, r], i) => i > 0 && i < ROCKS.length - 1 && sb.add(G.rock(1, i * 3 + 1, 2), PAL.stoneDark, { p: [x, r * 0.12, z], s: [r * 1.12, r * 0.66, r * 1.05], r: [0, i, 0], top: PAL.stoneLight, flat: true }));
  for (let i = 0; i < 46; i++) { const z = -26 + R() * 30, s = R() < 0.5 ? -1 : 1, x = riverX(z) + s * (riverW(z) + R() * 0.7 - 0.2), r = 0.14 + R() * 0.34; if (z > 2 && Math.abs(x) < 7) continue; sb.add(G.rock(1, i, 1), PAL.stoneDark, { p: [x, height(x, z) + r * 0.25, z], s: [r, r * 0.7, r], top: PAL.stoneLight, flat: true }); }
  w.add(sb.build({ outline: 0.022 }));
  const pb = new Builder(); for (let i = 0; i < 170; i++) { const x = -6 + R() * 12.5, z = -8 + R() * 15, r = 0.1 + R() * 0.26; pb.add(G.rock(1, i, 0), [0x8f9a86, 0xa9a88c, 0x7f8f84, 0xb8b096][i % 4], { p: [x, height(x, z) + r * 0.1, z], s: [r, r * 0.45, r], flat: true }); } w.add(pb.build({ outline: 0, shadow: false }));

  const put = (o, x, z, ry = 0, s = 1, y = null) => { o.position.set(x, y ?? height(x, z), z); o.rotation.y = ry; o.scale.setScalar(s); w.add(o); if (o.userData.tick) ticks.push(o.userData.tick); return o; };
  /* the village, looking toward the river */
  put(hut({ w: 3.6, d: 2.6, h: 1.6, stilt: 1.15 }), 11.6, -5.4, -0.62, 1.05);
  put(hut({ w: 3.0, d: 2.3, h: 1.45, stilt: 1.0 }), 5.9, -10.4, 0.12, 1.05);
  put(hut({ w: 2.8, d: 2.2, h: 1.4, stilt: 1.1, roof: 'zinc' }), 10.6, -12.3, -0.25, 1.05);
  /* huts higher on the hill, as in the photos */
  [[17, -20, -0.3, 'zinc'], [22.5, -24, -0.4, 'thatch'], [13, -25.5, 0.1, 'zinc'], [-12.5, -17, 0.5, 'thatch'], [-17, -22, 0.6, 'zinc'], [1.5, -28, 0.1, 'zinc']].forEach(([x, z, r, roof]) => put(hut({ w: 2.8, d: 2.1, h: 1.35, stilt: 1.2, roof, porch: false, ladder: false }), x, z, r, 1.1));
  put(bridge(7.4), riverX(-11.5) + 0.1, -11.5, 0.12, 1, 0);
  const fire = put(campfire(), 8.3, -6.6, 0.3); put(laundry(), 6.6, -7.9, 0.35);
  put(basket(0.3, 0.36), 9.6, -5.0); put(basket(0.24, 0.5), 10.0, -4.4, 1); put(basket(0.34, 0.3), 9.0, -8.4, 2);
  const rf = put(raft(2.6, 8, 0.12), 4.9, -3.9, 0.5, 1, 0.07); ticks.push((t) => { rf.position.y = 0.07 + 0.025 * Math.sin(t * 1.2); rf.rotation.z = 0.012 * Math.sin(t); });

  /* smoke from the fire */
  const smokeTex = canvasTex(64, 64, (x) => { const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); });
  const puffs = Array.from({ length: 7 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false })); s.raycast = () => {}; w.add(s); return s; });
  ticks.push((t) => puffs.forEach((s, i) => { const k = (t * 0.16 + i / 7) % 1; s.position.set(fire.position.x + 0.5 * k * Math.sin(i + t * 0.3), fire.position.y + 0.8 + k * 3.4, fire.position.z); s.scale.setScalar(0.4 + k * 1.3); s.material.opacity = 0.34 * Math.sin(k * 3.14); }));

  /* butterflies and drifting petals bring the air to life */
  const wing = new THREE.CircleGeometry(0.09, 8); wing.scale(1, 1.3, 1); wing.translate(0.09, 0, 0);
  const flies = [0xffc23a, 0x7fc8f0, 0xff9ab0, 0xfff2c0].map((c, i) => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }), a = new THREE.Mesh(wing, m), b = new THREE.Mesh(wing, m); b.scale.x = -1; g.add(a, b); g.rotation.x = -1; w.add(g); return { g, a, b, i }; });
  ticks.push((t) => flies.forEach(({ g, a, b, i }) => { g.position.set([-6, 6.6, 7.4, -5][i] + Math.sin(t * 0.4 + i * 2) * 1.5, 1.4 + Math.sin(t * 0.9 + i) * 0.4, [-1, -2.4, 0.6, 1.8][i] + Math.cos(t * 0.33 + i) * 1.1); g.rotation.y = t * 0.4 + i; const f = Math.abs(Math.sin(t * 11 + i)); a.rotation.y = -f * 1.2; b.rotation.y = f * 1.2; }));

  const gb = new Builder(); gb.add(G.rock(1, 1, 2), PAL.stoneDark, { p: [0, 0.14, 0], s: [1.28, 0.76, 1.2], top: PAL.stoneLight, flat: true }); const seat = gb.build({ outline: 0.022 }); w.add(seat);
  const moveSeat = (x, z) => { seat.position.set(x, 0, z); wat.userData.rocks[0].set(x, z, 1.15); };
  const moveLegs = (x, z) => wat.userData.rocks[ROCKS.length - 1].set(x, z, 0.36);
  /* very weak phones: leave out the small plants */
  const lite = () => w.traverse(o => { if (o.isInstancedMesh && o.count > 60 && o.count !== 0 && o.userData.small) o.visible = false; });
  const far = (d) => { scene.fog.near = d + 7; scene.fog.far = d + 66; wat.userData.far.value = d; };
  scene.add(w);
  return { lite, moveSeat, moveLegs, far, fire, group: w, sun, splash: wat.userData.splash, tick: (t, dt) => { clock.value = t; ticks.forEach(f => f(t, dt)); } };
}
