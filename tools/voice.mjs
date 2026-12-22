/* voice.mjs — makes the spoken words in tools/voice/.
   Speed must stay 1.0: Kokoro warps the sound when asked to talk slowly.
   Needs kokoro-js (not part of this project): node voice.mjs <words.js> <output folder> */
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { createRequire } from 'module';
const [list, out] = process.argv.slice(2), VOICE = 'af_heart', SPEED = 1.0;
const kokoro = createRequire(path.join(process.cwd(), 'x.js')).resolve('kokoro-js');
const { KokoroTTS } = await import(pathToFileURL(kokoro)); const { ALL_WORDS } = await import(pathToFileURL(list));
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });
fs.mkdirSync(out, { recursive: true });
for (const w of ALL_WORDS) { const a = await tts.generate(w[0].toUpperCase() + w.slice(1) + '.', { voice: VOICE, speed: SPEED }); await a.save(path.join(out, w + '.wav')); }
console.log('made', ALL_WORDS.length);
