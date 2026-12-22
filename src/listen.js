/* listen.js — a page for the teacher: hear every sound exactly as the game plays it */
import * as A from './audio.js';
import { LEVELS } from './words.js';
const S = window.FT_SOUNDS, main = document.querySelector('main'), mk = (t, c, h, p) => { const e = document.createElement(t); e.className = c; e.innerHTML = h; p.append(e); return e; };
function group(title, items, own, play) { mk('h2', '', title, main); const g = mk('div', 'grid', '', main); for (const k of items) { const b = mk('button', own.includes(k) ? 'own' : '', k + (own.includes(k) ? '<small>yours</small>' : ''), g); b.onclick = async () => { document.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); await A.start(true); play(k); }; } }
group('Letter sounds', Object.keys(S.ph), S.own.ph, A.sound);
group('Words', LEVELS.slice(0, 5).flatMap(l => l.words), S.own.w, A.word);
