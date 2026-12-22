/* build.mjs — `npm run build`: bundles the game and packs every sound inside sounds.js.
   No audio file is ever fetched on its own, so download managers (IDM) have nothing to catch. */
import esbuild from 'esbuild'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { pack } from './sounds.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p);
if (process.argv.includes('--audio') || !fs.existsSync(at('sounds.js'))) await pack(process.argv.includes('--music'));
/* all the writing is in Readable, the teacher's own font (made from Azim) */
const font = (w) => fs.readFileSync(at('tools/fonts', `Readable-${w}.ttf`)).toString('base64');
fs.writeFileSync(at('style.css'), [[400, 'Regular'], [700, 'Bold']].map(([n, w]) => `@font-face{font-family:Readable;font-weight:${n};src:url(data:font/ttf;base64,${font(w)}) format("truetype")}`).join('\n') + '\n' + fs.readFileSync(at('src/style.css'), 'utf8'));
const VERSION = /-v(\d+)'/.exec(fs.readFileSync(at('sw.js'), 'utf8'))[1]; /* one number for both: change it in sw.js, then build */
const r = await esbuild.build({ entryPoints: [at('src/main.js')], define: { VERSION }, bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: at('game.js'), metafile: true, legalComments: 'none' });
await esbuild.build({ entryPoints: [at('src/listen.js')], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: at('listen.js') });
console.log('version', VERSION, 'game.js', (fs.statSync(at('game.js')).size / 1024 | 0) + ' KB');
