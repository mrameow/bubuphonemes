/* sounds.mjs — packs every sound into sounds.js.
   Your own recordings in my-sounds/letters and my-sounds/words are used first. */
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import lame from '@breezystack/lamejs';
import { ALL_WORDS as WORDS } from '../src/words.js';
const STRETCH = 1.2;   /* words last 20% longer, same pitch. 1 = natural speed */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p);
const LETTERS = [...new Set(WORDS.join(''))].sort(), KINDS = ['.mp3', '.wav', '.m4a', '.ogg'];

function mp3(chans, sr, kbps) { const enc = new lame.Mp3Encoder(chans.length, sr, kbps), out = []; for (let i = 0; i < chans[0].length; i += 1152) { const b = enc.encodeBuffer(...chans.map(c => c.subarray(i, i + 1152))); if (b.length) out.push(Buffer.from(b)); } const e = enc.flush(); if (e.length) out.push(Buffer.from(e)); return Buffer.concat(out); }
function wav(file) { const b = fs.readFileSync(file); let i = 12, fmt, data; while (i < b.length - 8) { const id = b.toString('latin1', i, i + 4), n = b.readUInt32LE(i + 4); if (id === 'fmt ') fmt = { type: b.readUInt16LE(i + 8), ch: b.readUInt16LE(i + 10), sr: b.readUInt32LE(i + 12), bits: b.readUInt16LE(i + 22) }; if (id === 'data') data = b.subarray(i + 8, i + 8 + n); i += 8 + n + (n & 1); }
  const n = data.length / (fmt.bits / 8) / fmt.ch, o = new Float32Array(n); for (let k = 0; k < n; k++) { const p = k * fmt.ch * fmt.bits / 8; o[k] = fmt.type === 3 ? data.readFloatLE(p) : data.readInt16LE(p) / 32768; } return { sr: fmt.sr, x: o }; }
/* WSOLA: overlap 30 ms pieces further apart, sliding each to where it fits the last one best */
export function stretch(x, sr, by) {
  if (by === 1) return x; const W = Math.round(sr * 0.03) & ~1, H = W / 2, S = Math.round(sr * 0.008), n = Math.round(x.length * by), o = new Float32Array(n + W), sum = new Float32Array(n + W), win = Float32Array.from({ length: W }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * (i + 0.5) / W)), at0 = (i) => (i >= 0 && i < x.length ? x[i] : 0);
  let prev = 0; for (let k = 0; k * H < n; k++) { let best = 0; const want = Math.round(k * H / by); if (k) { const goal = prev + H; let top = -Infinity; for (let d = -S; d <= S; d++) { let c = 0, e = 1e-9; for (let i = 0; i < W; i += 2) { const v = at0(want + d + i); c += v * at0(goal + i); e += v * v; } const q = c / Math.sqrt(e); if (q > top) { top = q; best = d; } } } const p = prev = want + best; for (let i = 0; i < W; i++) { o[k * H + i] += at0(p + i) * win[i]; sum[k * H + i] += win[i]; } }
  for (let i = 0; i < n; i++) o[i] /= Math.max(0.5, sum[i]); return o.slice(0, n);
}
/* trim the silence, even out the loudness, fade the edges */
function tidy({ sr, x }) { let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); const w = sr * 0.01 | 0, on = (i) => { let s = 0; for (let k = i; k < i + w && k < x.length; k++) s += x[k] * x[k]; return Math.sqrt(s / w) > pk * 0.012; }; let a = 0, b = x.length - w; while (a < b && !on(a)) a += w; while (b > a && !on(b)) b -= w; a = Math.max(0, a - sr * 0.03 | 0); b = Math.min(x.length, b + sr * 0.09 | 0);
  const y = stretch(x.slice(a, b), sr, STRETCH); pk = 0; let s = 0; for (const v of y) { s += v * v; pk = Math.max(pk, Math.abs(v)); } const g = Math.min(0.92 / pk, 0.15 / Math.sqrt(s / y.length)), f = sr * 0.012 | 0; const o = new Int16Array(y.length); for (let i = 0; i < y.length; i++) o[i] = y[i] * g * Math.min(1, i / f, (y.length - 1 - i) / (f * 4)) * 32000; return { sr, x: o }; }

/* the teacher's own files: a.mp3, cat.wav ... (capital letters are fine) */
const notes = [];
function mine(kind, names) {
  const dir = at('my-sounds', kind), got = {}; fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir).sort()) { const { name, ext } = path.parse(f), n = name.trim().toLowerCase(), e = ext.toLowerCase(); if (f.startsWith('.') || e === '.txt' || e === '.ini') continue;
    if (!KINDS.includes(e)) notes.push(`SKIPPED  ${kind}/${f}: please use an mp3, wav, m4a or ogg file.`);
    else if (!names.includes(n)) notes.push(`SKIPPED  ${kind}/${f}: the game has no ${kind === 'letters' ? 'letter' : 'word'} called "${name}".`);
    else if (fs.statSync(path.join(dir, f)).size < 200) notes.push(`SKIPPED  ${kind}/${f}: the file is empty.`);
    else if (got[n]) notes.push(`SKIPPED  ${kind}/${f}: there are two files for "${n}". Keep only one.`);
    else got[n] = fs.readFileSync(path.join(dir, f)).toString('base64'); }
  return got;
}
export async function pack(newMusic) {
  const from = { a: 'a-short', e: 'e-short', i: 'i-short', o: 'o-short', u: 'u-short', c: 'k' }, L = mine('letters', LETTERS), W = mine('words', WORDS), P = { ph: {}, w: {}, own: { ph: Object.keys(L), w: Object.keys(W) } };
  for (const ch of LETTERS) P.ph[ch] = L[ch] || fs.readFileSync(at('tools', 'phonemes', (from[ch] || ch) + '.mp3')).toString('base64');
  for (const w of WORDS) { if (W[w]) P.w[w] = W[w]; else { const t = tidy(wav(at('tools', 'voice', w + '.wav'))); P.w[w] = mp3([t.x], t.sr, 96).toString('base64'); } }
  const out = at('sounds.js'), HEAD = 'window.FT_SOUNDS='; if (!newMusic && fs.existsSync(out)) P.music = JSON.parse(fs.readFileSync(out, 'utf8').slice(HEAD.length, -1)).music;
  else { const m = (await import('./music.mjs')).render(); if (m.bad) throw new Error('music has NaN'); P.music = { d: mp3(m.chans, m.sr, 96).toString('base64'), start: m.loopStart, len: m.loop }; }
  fs.writeFileSync(out + '.new', HEAD + JSON.stringify(P) + ';'); fs.renameSync(out + '.new', out);
  console.log('Your own letters: ' + (P.own.ph.join(' ') || 'none yet')); console.log('Your own words:   ' + (P.own.w.join(' ') || 'none yet')); notes.forEach(n => console.log(n)); console.log('\nDONE. Close the game and open it again to hear the new sounds.');
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await pack(process.argv.includes('--music'));
