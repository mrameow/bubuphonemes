/* hub.js — joins a game to the "All games" menu. This is the SAME file in every game.
   Change it only in _shared/game-kit, then run "Update menu.bat" in 00-edusemaihub: it copies this file to every game.

   The menu opens a game inside itself, so full screen and the music rules go on from game to game.
   Opened alone (double-click, or its own website) the game works by itself and needs no menu.

   homeButton((tap) => button)        makes the Home button, only when there is a menu
   screenButton((tap) => button, {})  makes the full screen button; its picture changes by itself.
                                      A picture is enough. Only in a game where every small button has a name under it: { names: 'cap' } (the class of those names) */
import { backButton, smallScreen } from './back.js';
const inside = window.parent !== window && window.name === 'all-games', tell = (what) => window.parent.postMessage({ allGames: what }, '*');

/* ---- home ---- */
/* opened alone: the menu may still be next door. It is the folder 00-edusemaihub on a computer, and edusemaihub on GitHub.
   We ask for one tiny picture there. No picture: no button, and nothing else changes. */
const PLACES = ['../00-edusemaihub/', '../edusemaihub/']; let found = '', waiting = null;
if (location.protocol.startsWith('http')) { if (!/\/\d\d-[^/]*\/[^/]*$/.test(location.pathname)) PLACES.reverse(); } else PLACES.pop();
function ask(i) { if (i >= PLACES.length) return; const p = new Image(); p.onload = () => { found = PLACES[i]; if (waiting) waiting(); }; p.onerror = () => ask(i + 1); p.src = PLACES[i] + 'here.png'; }
if (!inside) ask(0);
let gone = false; const goHome = () => { if (gone) return; gone = true; setTimeout(() => { gone = false; }, 1500); inside ? tell('home') : (location.href = found + 'index.html'); };
export function homeButton(make) { waiting = () => { waiting = null; make(goHome); }; if (inside || found) waiting(); }

/* ---- full screen ---- */
const O = 'fill="none" stroke-linecap="round" stroke-linejoin="round"', arrows = (d) => `<path d="${d}" ${O} stroke="#3a2413" stroke-width="19"/><path d="${d}" ${O} stroke="#fffaf0" stroke-width="9"/>`;
const pic = (d) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${arrows(d)}</svg>`;
const GROW = pic('M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43'), SHRINK = pic('M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75');
let full = !!document.fullscreenElement, can = inside || !!document.fullscreenEnabled, made = [];
const flip = () => { if (inside) return tell('screen'); document.fullscreenElement ? smallScreen() : document.documentElement.requestFullscreen().catch(() => {}); };
function paint() {
  made = made.filter(m => m.fresh || m.b.isConnected);
  for (const m of made) { const word = full ? m.small : m.big, i = m.b.querySelector('i'); if (i) i.innerHTML = full ? SHRINK : GROW; m.b.setAttribute('aria-label', word.replace(/<[^>]+>/g, ' ')); m.b.hidden = !can; m.b.style.display = can ? '' : 'none'; if (m.names) { let c = m.b.querySelector('.' + m.names); if (!c) { c = document.createElement('span'); c.className = m.names; m.b.append(c); } c.innerHTML = word; } }
}
export function screenButton(make, { big = 'Full screen', small = 'Small screen', names = '' } = {}) { if (!can) return null; const m = { b: make(flip), big, small, names, fresh: true }; made.push(m); paint(); setTimeout(() => { m.fresh = false; }, 1000); return m.b; }
document.addEventListener('fullscreenchange', () => { if (!inside) { full = !!document.fullscreenElement; paint(); } });
addEventListener('message', (e) => { if (!inside || e.source !== window.parent || !e.data) return; if (e.data.allGames === 'back') { tell('heard'); onTitle() ? goHome() : pageBack(); return; } if (e.data.allGames !== 'state') return; full = !!e.data.full; can = !!e.data.can; paint(); });

/* ---- the phone's Back button: it presses the page's own back button (top left). A page or a card with another way back marks that button with data-back.
   On the first screen: home to the menu, or out of the game when it was opened alone. ---- */
const onTitle = () => !!document.querySelector('.layer.title') && !document.querySelector('.who-is'); /* .who-is: the players' screen lies on top (who.js) */
function pageBack() { const b = [...document.querySelectorAll('.who-is [data-back]'), ...document.querySelectorAll('.layer [data-back]'), ...document.querySelectorAll('.layer .corner.l button')].find(x => x.getClientRects().length && !x.disabled); if (b) b.click(); }
if (inside) { for (const e of ['pointerup', 'click', 'keydown']) addEventListener(e, (x) => { if (x.isTrusted) tell('touch'); }, true); } else backButton({ back: () => { if (!onTitle()) pageBack(); }, first: onTitle });

if (inside) tell('hello');
