/* music.mjs — writes the game's own river tune: bamboo stamping tubes, plucked bamboo
   zither, soft wooden flute, seed rattle, river, birds and crickets. All original. */
export const SR = 32000, BPM = 96, BARS = 20, EIGHTH = 60 / BPM / 2, LOOP = BARS * 8 * EIGHTH;
const N = Math.round(LOOP * SR), TAU = Math.PI * 2;
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const L = new Float32Array(N), R = new Float32Array(N), wetL = new Float32Array(N), wetR = new Float32Array(N);
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const hz = (n) => { const m = /^([A-G])(#?)(\d)$/.exec(n); return 440 * 2 ** ((NOTE[m[1]] + (m[2] ? 1 : 0) + (+m[3] - 4) * 12 - 9) / 12); };
function put(buf, at, gain, pan = 0, wet = 0.25) { let i = Math.round(at * SR); const l = gain * Math.cos((pan + 1) * Math.PI / 4), r = gain * Math.sin((pan + 1) * Math.PI / 4); for (let k = 0; k < buf.length; k++, i++) { const j = ((i % N) + N) % N; L[j] += buf[k] * l; R[j] += buf[k] * r; wetL[j] += buf[k] * l * wet; wetR[j] += buf[k] * r * wet; } }

function tube(f, dur = 0.42) { /* bamboo tube stamped on the ground */
  const n = dur * SR | 0, o = new Float32Array(n); let ph = 0, p2 = 0, lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += TAU * f * (1 + 0.12 * Math.exp(-t * 60)) / SR; p2 += TAU * f * 2.76 / SR; lp += 0.12 * ((rnd() * 2 - 1) - lp);
    o[i] = (Math.sin(ph) * Math.exp(-t * 11) + 0.28 * Math.sin(p2) * Math.exp(-t * 26) + lp * 1.5 * Math.exp(-t * 70)) * Math.min(1, t * 500); }
  return o;
}
function pluck(f, dur = 1.5, bright = 0.5) { /* tube zither: a damped string on bamboo */
  const n = dur * SR | 0, o = new Float32Array(n), per = SR / f, D = Math.floor(per - 0.5), fr = per - 0.5 - D, line = new Float32Array(D + 1); let lp = 0, prev = 0;
  for (let i = 0; i <= D; i++) { lp += bright * ((rnd() * 2 - 1) - lp); line[i] = lp; }
  const mean = line.reduce((a, b) => a + b) / line.length; for (let i = 0; i <= D; i++) line[i] -= mean;
  const damp = Math.pow(0.001, 1 / (f * dur * 0.8)); let w = 0;
  for (let i = 0; i < n; i++) { const a = line[w], b = line[(w + 1) % (D + 1)], y = a * (1 - fr) + b * fr; const v = damp * 0.5 * (y + prev); prev = y; const t = i / SR; o[i] = (a + 0.35 * Math.sin(TAU * f * t) * Math.exp(-t * 6)) * Math.min(1, (n - i) / 800); line[w] = v; w = (w + 1) % (D + 1); }
  return o;
}
function flute(f, dur, from = 0) {
  const n = (dur + 0.18) * SR | 0, o = new Float32Array(n); let ph = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, env = Math.min(1, t / 0.075) * (t > dur ? Math.max(0, 1 - (t - dur) / 0.18) : 1), vib = 1 + 0.0055 * Math.sin(TAU * 5 * t) * Math.min(1, Math.max(0, t - 0.22) * 4);
    const glide = from ? f + (from - f) * Math.exp(-t * 45) : f * (1 - 0.018 * Math.exp(-t * 35)); ph += TAU * glide * vib / SR;
    /* breath: noise tuned round the note */
    const w = TAU * f * 2 / SR, q = 0.985; const x = (rnd() * 2 - 1) * 0.02, y = x + 2 * q * Math.cos(w) * b1 - q * q * b2; b2 = b1; b1 = y;
    o[i] = env * ((Math.sin(ph) + 0.2 * Math.sin(2 * ph) + 0.07 * Math.sin(3 * ph)) * (0.9 + 0.1 * Math.sin(TAU * 5 * t)) + y * (0.35 + 0.9 * Math.exp(-t * 18))); }
  return o;
}
function rattle(g = 1) { const n = 0.09 * SR | 0, o = new Float32Array(n); let p = 0; for (let i = 0; i < n; i++) { const x = rnd() * 2 - 1, t = i / SR; o[i] = (x - p) * 0.5 * g * Math.min(1, t * 90) * Math.exp(-t * 46); p = x; } return o; }

const T = (bar, e) => (bar * 8 + e) * EIGHTH + (e % 2 ? 0.012 : 0) + (rnd() - 0.5) * 0.007;
/* harmony walks D  D  B  B  G  A  D  D, all inside the five-note scale */
const roots = ['D', 'D', 'B', 'B', 'G', 'A', 'D', 'D', 'G', 'G', 'D', 'D', 'B', 'B', 'A', 'A', 'D', 'B', 'G', 'D'];
const arp = { D: ['D4', 'A4', 'F#4', 'D5', 'A4', 'F#4', 'B4', 'A4'], B: ['B3', 'F#4', 'D4', 'B4', 'F#4', 'D4', 'A4', 'F#4'], G: ['B3', 'D4', 'A4', 'D5', 'B4', 'D4', 'E4', 'B4'], A: ['A3', 'E4', 'A4', 'B4', 'E4', 'A4', 'E5', 'B4'] };
const low = { D: ['D3', 'A3'], B: ['B2', 'F#3'], G: ['G2', 'D3'], A: ['A2', 'E3'] };
for (let b = 0; b < BARS; b++) {
  const r = roots[b], thin = b >= 8 && b < 12;
  [[0, 0, 0.42], [3, 1, 0.24], [4, 0, 0.3], [6, 1, 0.28]].forEach(([e, k, g]) => put(tube(hz(low[r][k])), T(b, e), g, k ? 0.35 : -0.35, 0.2));
  if (!thin) [[2, 0.1], [5, 0.08], [7, 0.1]].forEach(([e, g]) => put(tube(hz(low[r][1]) * 2, 0.22), T(b, e), g, 0.6, 0.3));
  arp[r].forEach((n, e) => { if (thin && e % 2) return; if (b % 4 === 3 && e > 5) return; put(pluck(hz(n), 1.6, 0.42), T(b, e), (e % 4 ? 0.2 : 0.27) * (0.88 + rnd() * 0.2), -0.25 + 0.12 * (e % 3), 0.35); });
  for (let e = 0; e < 8; e++) if (!thin || e % 4 === 2) put(rattle(e % 4 === 2 ? 1 : 0.5), T(b, e), 0.085, 0.45, 0.1);
}
/* flute tune: note, eighths; "-" rests */
const tune = `A4 3 B4 1 D5 4 | E5 2 D5 2 B4 4 | A4 3 F#4 1 A4 2 B4 2 | A4 6 - 2 | D5 3 E5 1 F#5 4 | E5 2 D5 2 B4 2 A4 2 | B4 2 A4 2 F#4 2 E4 2 | D4 6 - 2 |
- 8 | - 4 B4 2 D5 2 | A4 6 - 2 | - 8 | F#5 3 E5 1 D5 4 | B4 2 D5 2 E5 4 | E5 2 F#5 2 E5 2 D5 2 | B4 2 A4 4 - 2 | A4 3 B4 1 D5 4 | E5 2 D5 2 B4 4 | A4 2 B4 2 A4 2 F#4 2 | D4 6 - 2`;
{ let at = 0, last = 0; const tk = tune.replace(/\|/g, ' ').trim().split(/\s+/); for (let i = 0; i < tk.length; i += 2) { const d = +tk[i + 1]; if (tk[i] !== '-') { const f = hz(tk[i]); put(flute(f, d * EIGHTH * 0.93, last), at * EIGHTH + 0.01, 0.135, 0.12, 0.7); last = d > 3 ? 0 : f; } else last = 0; at += d; } if (at !== BARS * 8) throw new Error('tune is ' + at); }
/* zither answers in the open section */
[['D5', 0], ['E5', 1], ['F#5', 2], ['D5', 4], ['B4', 6], ['A4', 8]].forEach(([n, e]) => { put(pluck(hz(n), 1.8, 0.6), T(8, e), 0.24, 0.3, 0.5); put(pluck(hz(n), 1.8, 0.6), T(11, Math.min(7, e)), 0.2, 0.3, 0.5); });

/* echo of the valley: small stereo reverb, run twice so the loop has no seam */
function reverb(inp, combs, out) { const lines = combs.map(d => ({ b: new Float32Array(d), i: 0, lp: 0 })), ap = [347, 113].map(d => ({ b: new Float32Array(d), i: 0 }));
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) { let s = 0; for (const c of lines) { const y = c.b[c.i]; c.lp += 0.45 * (y - c.lp); c.b[c.i] = inp[i] + c.lp * 0.79; c.i = (c.i + 1) % c.b.length; s += y; } s *= 0.25; for (const a of ap) { const y = a.b[a.i]; const v = s + y * 0.5; a.b[a.i] = v; s = y - v * 0.5; a.i = (a.i + 1) % a.b.length; } if (pass) out[i] += s * 0.75; } }
reverb(wetL, [1187, 1361, 1499, 1613], L); reverb(wetR, [1213, 1327, 1523, 1657], R);

/* river: slow-moving soft noise, cross-faded so it wraps */
for (const ch of [L, R]) { const X = SR * 2, raw = new Float32Array(N + X); let a = 0, b = 0, c = 0; for (let i = 0; i < raw.length; i++) { const x = rnd() * 2 - 1; a += 0.09 * (x - a); b += 0.012 * (a - b); c += 0.25 * ((a - b) - c); raw[i] = c * (0.8 + 0.2 * Math.sin(TAU * i / SR * 0.31) * Math.sin(TAU * i / SR * 0.13)); } for (let i = 0; i < N; i++) { const k = i < X ? i / X : 1; ch[i] += 0.2 * (raw[i] * Math.sqrt(k) + (i < X ? raw[N + i] * Math.sqrt(1 - k) : 0)); } }
/* birds and a cricket far away */
function bird(kind) { const n = (kind ? 0.5 : 0.36) * SR | 0, o = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR, u = t * (kind ? 6 : 8.5) % 1, f = kind ? 2100 + 500 * Math.sin(u * 3.1) : 3000 - 900 * u; ph += TAU * f / SR; o[i] = Math.sin(ph) * Math.pow(Math.sin(Math.PI * u), 1.5) * (1 - t / (n / SR)); } return o; }
[[3.1, 0, -0.8], [9.4, 1, 0.7], [15.2, 0, 0.5], [16.1, 0, 0.5], [22.7, 1, -0.6], [28.5, 0, -0.9], [34.8, 1, 0.8], [41.3, 0, 0.2], [46.2, 1, -0.4]].forEach(([t, k, p]) => put(bird(k), t, 0.028, p, 0.9));

export function render() {
  let pk = 0, sq = 0; for (let i = 0; i < N; i++) { pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); sq += L[i] * L[i]; }
  const g = 1.15 / pk, pre = Math.round(0.5 * SR), M = N + 2 * pre, out = [L, R].map(c => { const o = new Int16Array(M); for (let i = 0; i < M; i++) o[i] = Math.tanh(c[(i - pre + N) % N] * g) * 29000; return o; });
  return { sr: SR, chans: out, loopStart: 0.25, loop: N / SR, peak: pk, rms: Math.sqrt(sq / N) * g, bad: L.some(Number.isNaN) || R.some(Number.isNaN) };
}
