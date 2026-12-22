/* Draws the logo (#wide) and app icon (#icon) with the game's own 3D fish. See make.sh */
import * as THREE from 'three';
import { plainFish } from '../../src/river-things.js';
import { clock } from '../../src/world.js';
const icon = location.hash === '#icon', W = icon ? 1024 : 1600, H = icon ? 1024 : 900, INK = '#3a2413';
const NS = document.body; NS.style.cssText = `margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden`;
const layer = (html) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0'; d.innerHTML = html; NS.append(d); return d; };
const defs = `<defs>
 ${[['o', '#ffc56b', '#f0602a'], ['y', '#fff08a', '#f7a823'], ['g', '#cdf07a', '#4f9f35'], ['t', '#9ff3e6', '#1b9aa8'], ['w', '#ffffff', '#ffe9b8'], ['lf', '#a9d957', '#3f8436'], ['wd', '#dba55f', '#a86a2e'], ['bm', '#7a4a22', '#4f2c12']].map(([i, a, b]) => `<linearGradient id="${i}" x2="0" y2="1"><stop offset=".12" stop-color="${a}"/><stop offset=".88" stop-color="${b}"/></linearGradient>`).join('')}</defs>`;
const svg = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="font-family:Baloo;font-weight:800;overflow:visible">${defs}${s}</svg>`;
const drops = (a) => a.map(([x, y, r, s]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0-26C16-4 20 6 20 14A20 20 0 0 1-20 14C-20 6-16-4 0-26Z" fill="#d9fff6" stroke="${INK}" stroke-width="${8 / s}"/>`).join('');
/* the bamboo strips of the bubu, from -1 to 1 */
const ribs = (path, n, w) => Array.from({ length: n + 1 }, (_, i) => path(i / n * 2 - 1)).map(d => [['#6b3f1d', w + 9, 0], ['#f3cd80', w, 0], ['#fff0c0', w * 0.22, -w * 0.22]].map(([c, q, y]) => `<path d="${d}" stroke="${c}" stroke-width="${q}" transform="translate(0 ${y})"/>`).join('')).join('');
/* chunky letter: thick shadow side, dark rim, cream rim, coloured face with shine */
let clip = 0; const glyph = (ch, x, y, size, r, fill) => { const t = (o) => `<text x="0" y="0" font-size="${size}" text-anchor="middle" ${o}>${ch}</text>`, k = size / 430, id = 'c' + clip++; return { back: `<g transform="translate(${x} ${y}) rotate(${r})"><g transform="translate(0 ${26 * k})">${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>`, front: `<g transform="translate(${x} ${y}) rotate(${r})">${t(`fill="#fff6da" stroke="#fff6da" stroke-width="${46 * k}" stroke-linejoin="round"`)}${t(`fill="${INK}" stroke="${INK}" stroke-width="${16 * k}" stroke-linejoin="round"`)}${t(`fill="url(#${fill})"`)}<clipPath id="${id}">${t('')}</clipPath><g clip-path="url(#${id})"><ellipse cx="${-size * 0.06}" cy="${-size * 0.62}" rx="${size * 0.42}" ry="${size * 0.26}" fill="#fff" opacity=".36"/></g></g>` }; };

function three(draw, cam) {
  const c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;filter:' + [[3, 0], [-3, 0], [0, 3], [0, -3]].map(([x, y]) => `drop-shadow(${x}px ${y}px 0 ${INK})`).join(' '); NS.append(c); const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H);
  const s = new THREE.Scene(); s.add(new THREE.HemisphereLight(0xf2faff, 0xb09a60, 1.9)); const d = new THREE.DirectionalLight(0xfff0d0, 2.6); d.position.set(-3, 7, 6); s.add(d); const k = new THREE.PerspectiveCamera(20, W / H, 0.1, 60); k.position.set(...cam); k.lookAt(0, 0, 0); clock.value = 0.35; draw(s); r.render(s, k);
}
const add = (s, o, p, r, z) => { o.position.set(...p); o.rotation.set(...r); o.scale.setScalar(z); s.add(o); };
document.fonts.load('800 40px Baloo').then(() => {
  if (icon) {
    /* a fish looks out of a bubu. No letters: the teacher wants only the picture */
    const body = 'M150 500C170 690 300 880 420 960Q512 1002 604 960C724 880 854 690 874 500Q512 640 150 500Z';
    layer(svg(`<ellipse cx="512" cy="480" rx="380" ry="112" fill="#5b3617" stroke="${INK}" stroke-width="24"/>`));
    three((s) => add(s, plainFish(0), [-0.02, 0.62, 0], [0.12, -0.2, -1.12], 2.5), [0, 0, 15]);
    NS.lastChild.style.clipPath = 'inset(0 0 454px 0)'; /* the tail stays inside the bubu */
    layer(svg(`<path d="${body}" fill="${INK}" stroke="${INK}" stroke-width="40" stroke-linejoin="round" transform="translate(0 6)"/><clipPath id="bd"><path d="${body}"/></clipPath><path d="${body}" fill="url(#bm)"/>
      <g clip-path="url(#bd)" fill="none" stroke-linecap="round">${ribs((t) => `M${512 + t * 372} 470C${512 + t * 350} 690 ${512 + t * 190} 880 ${512 + t * 92} 1000`, 8, 62)}${[[700, 372, 80], [850, 300, 62]].map(([y, w, d]) => `<path d="M${512 - w} ${y - d}Q512 ${y + d} ${512 + w} ${y - d}" stroke="${INK}" stroke-width="38"/><path d="M${512 - w} ${y - d}Q512 ${y + d} ${512 + w} ${y - d}" stroke="#e08a3a" stroke-width="22"/>`).join('')}</g>
      <path d="M132 482A380 112 0 0 0 892 482" fill="none" stroke="${INK}" stroke-width="74" stroke-linecap="round"/><path d="M132 482A380 112 0 0 0 892 482" fill="none" stroke="#f6cf7e" stroke-width="50" stroke-linecap="round"/><path d="M142 472A380 112 0 0 0 882 472" fill="none" stroke="#fff0c0" stroke-width="12" stroke-linecap="round" opacity=".8"/>
      ${drops([[200, 270, -30, 1.8], [850, 250, 32, 1.9]])}`));
  } else {
    /* big letters, one fish, and the bubu itself carries the second word */
    const L = [glyph('B', 330, 500, 560, -5, 'o'), glyph('u', 660, 512, 560, 3, 'y'), glyph('b', 976, 494, 560, -3, 'g'), glyph('u', 1296, 512, 560, 5, 't')];
    const body = 'M214 742C330 640 640 628 980 628C1180 628 1320 606 1420 584V894C1320 872 1180 856 980 856C640 856 330 844 214 742Z';
    layer(svg(`${L.map(l => l.back).join('')}${L.map(l => l.front).join('')}
      <path d="${body}" fill="${INK}" stroke="${INK}" stroke-width="34" stroke-linejoin="round" transform="translate(0 14)"/><ellipse cx="1420" cy="753" rx="70" ry="149" fill="${INK}" stroke="${INK}" stroke-width="34"/><clipPath id="bd"><path d="${body}"/></clipPath><path d="${body}" fill="url(#bm)" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>
      <g clip-path="url(#bd)" fill="none">${ribs((t) => `M200 742C340 ${742 + t * 92} 640 ${742 + t * 104} 980 ${742 + t * 104}C1180 ${742 + t * 104} 1320 ${740 + t * 126} 1440 ${740 + t * 146}`, 6, 30)}${[[316, 80], [1262, 122]].map(([x, h]) => `<path d="M${x} ${742 - h - 14}Q${x + 44} 742 ${x} ${742 + h + 14}" stroke="${INK}" stroke-width="38"/><path d="M${x} ${742 - h - 14}Q${x + 44} 742 ${x} ${742 + h + 14}" stroke="#e08a3a" stroke-width="22"/>`).join('')}</g>
      <ellipse cx="1420" cy="739" rx="62" ry="137" fill="#5b3617" stroke="${INK}" stroke-width="56"/><ellipse cx="1420" cy="739" rx="62" ry="137" fill="none" stroke="#f6cf7e" stroke-width="32"/>${[['#3a2413', 30], ['#f3cd80', 14]].map(([c, w]) => `<path d="M214 742L112 676M214 742L92 742M214 742L112 808" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('')}<rect x="186" y="700" width="40" height="84" rx="18" fill="#e08a3a" stroke="${INK}" stroke-width="13"/>
      ${[`fill="${INK}" stroke="${INK}" stroke-width="46" transform="translate(0 9)"`, `fill="url(#w)" stroke="${INK}" stroke-width="40" paint-order="stroke"`].map(o => `<text x="800" y="802" font-size="184" text-anchor="middle" letter-spacing="8" stroke-linejoin="round" ${o}>Phonemes</text>`).join('')}
      ${drops([[1130, 60, -28, 1.3], [1545, 300, 38, 1.3]])}`));
    three((s) => add(s, plainFish(0), [3.75, 1.98, 0.6], [0.1, -0.2, 0.5], 1.42), [0, 0, 18]);
  }
  if (!icon) NS.style.transform = 'translateY(6px) scale(.92)';
  document.title = 'ready';
});
