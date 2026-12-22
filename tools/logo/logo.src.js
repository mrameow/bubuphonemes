/* Draws the logo (#wide) and app icon (#icon) from the game's own 3D bubu and fish. See make.sh */
import * as THREE from 'three';
import { makeBubu, plainFish } from '../../src/river-things.js';
import { clock } from '../../src/world.js';
const icon = location.hash === '#icon', W = icon ? 1024 : 1600, H = icon ? 1024 : 900, INK = '#3a2413';
const NS = document.body; NS.style.cssText = `margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden`;
const layer = (html) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0'; d.innerHTML = html; NS.append(d); return d; };
const defs = `<defs>
 ${[['o', '#ffc56b', '#f0602a'], ['y', '#fff08a', '#f7a823'], ['g', '#cdf07a', '#4f9f35'], ['t', '#9ff3e6', '#1b9aa8'], ['w', '#ffffff', '#ffe9b8'], ['lf', '#a9d957', '#3f8436'], ['wd', '#dba55f', '#a86a2e'], ['sky', '#c9f6e8', '#23a0a8']].map(([i, a, b]) => `<linearGradient id="${i}" x2="0" y2="1"><stop offset=".12" stop-color="${a}"/><stop offset=".88" stop-color="${b}"/></linearGradient>`).join('')}</defs>`;
const svg = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="font-family:Baloo;font-weight:800">${defs}${icon ? s : `<g transform="translate(62 44) scale(.93)">${s}</g>`}</svg>`;
const leaf = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C40-74 150-84 226-8 150 62 44 58 0 0Z" fill="url(#lf)" stroke="${INK}" stroke-width="${11 / s}" stroke-linejoin="round"/><path d="M14-1Q110-22 200-9M70-12l26-30M112-16l28-26M76-10l30 28M120-14l32 22" fill="none" stroke="#2f6a2d" stroke-width="6" stroke-linecap="round" opacity=".75"/></g>`;
const flower = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cx="0" cy="-37" rx="27" ry="35" fill="url(#y)" stroke="${INK}" stroke-width="9"/>`).join('')}<circle r="19" fill="#ee7d2a" stroke="${INK}" stroke-width="8"/></g>`;
const drops = (a) => a.map(([x, y, r, s]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0-26C16-4 20 6 20 14A20 20 0 0 1-20 14C-20 6-16-4 0-26Z" fill="#d9fff6" stroke="${INK}" stroke-width="${8 / s}"/>`).join('');
/* chunky letter: thick shadow side, dark rim, cream rim, coloured face with shine */
let clip = 0; const glyph = (ch, x, y, size, r, fill) => { const t = (o) => `<text x="0" y="0" font-size="${size}" text-anchor="middle" ${o}>${ch}</text>`, k = size / 430, id = 'c' + clip++; return { back: `<g transform="translate(${x} ${y}) rotate(${r})"><g transform="translate(0 ${26 * k})">${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>${t(`fill="${INK}" stroke="${INK}" stroke-width="${76 * k}" stroke-linejoin="round"`)}</g>`, front: `<g transform="translate(${x} ${y}) rotate(${r})">${t(`fill="#fff6da" stroke="#fff6da" stroke-width="${46 * k}" stroke-linejoin="round"`)}${t(`fill="${INK}" stroke="${INK}" stroke-width="${16 * k}" stroke-linejoin="round"`)}${t(`fill="url(#${fill})"`)}<clipPath id="${id}">${t('')}</clipPath><g clip-path="url(#${id})"><ellipse cx="${-size * 0.06}" cy="${-size * 0.62}" rx="${size * 0.42}" ry="${size * 0.26}" fill="#fff" opacity=".36"/></g></g>` }; };
const disc = (ch, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 14 }, (_, i) => `<path transform="rotate(${i * 25.7})" d="M-24-84Q0-134 24-84Z" fill="${i % 2 ? '#ffd45c' : '#f6a92c'}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`).join('')}<circle r="92" fill="#fffaf0" stroke="${INK}" stroke-width="10"/><text y="46" font-size="158" text-anchor="middle" fill="#3a2010">${ch}</text></g>`;

function three(draw, cam) {
  const c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0'; NS.append(c); const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H);
  const s = new THREE.Scene(); s.add(new THREE.HemisphereLight(0xf2faff, 0xb09a60, 1.9)); const d = new THREE.DirectionalLight(0xfff0d0, 2.6); d.position.set(-3, 7, 6); s.add(d); const k = new THREE.PerspectiveCamera(20, W / H, 0.1, 60); k.position.set(...cam); k.lookAt(0, 0, 0); clock.value = 0.35; draw(s); r.render(s, k);
}
const add = (s, o, p, r, z) => { o.position.set(...p); o.rotation.set(...r); o.scale.setScalar(z); s.add(o); };
document.fonts.load('800 40px Baloo').then(() => {
  if (icon) {
    layer(svg(`<rect width="1024" height="1024" fill="url(#sky)"/><g fill="none" stroke="#eafff8" stroke-width="16" stroke-linecap="round" opacity=".55"><path d="M70 850q70-44 140 0t140 0M640 930q70-44 140 0t140 0M730 800q46-30 92 0t92 0"/></g>${leaf(-30, 60, 74, 1.5)}${leaf(60, -40, 14, 1.5)}${leaf(-40, -40, 44, 1.75)}`));
    three((s) => { add(s, makeBubu(), [-0.3, -0.5, 0], [0.12, -0.62, 0.42], 1.5); add(s, plainFish(0), [0.98, 0.86, 0.9], [0.1, -0.25, 0.72], 1.05); }, [0, 0.6, 13]);
    layer(svg(`${disc('b', 442, 622, 1.72)}${drops([[585, 262, -20, 1.2], [868, 560, 35, 1.3], [520, 345, -45, 0.8]])}`));
  } else {
    const L = [glyph('B', 400, 450, 470, -7, 'o'), glyph('u', 672, 462, 470, 4, 'y'), glyph('b', 938, 440, 470, -4, 'g'), glyph('u', 1206, 460, 470, 7, 't')];
    layer(svg(`${leaf(250, 260, -152, 1.15)}${leaf(262, 220, -112, 1.05)}${leaf(236, 330, 172, 0.95)}${leaf(1310, 600, 24, 1.05)}${leaf(1320, 560, -12, 0.95)}`));
    three((s) => { add(s, makeBubu(), [3.62, -0.28, -1], [0.15, -0.5, 0.55], 1.42); }, [0, 0.4, 18]);
    layer(svg(`${L.map(l => l.back).join('')}${L.map(l => l.front).join('')}
      <g transform="translate(0 -14) rotate(-2 800 690)"><path d="M250 640l-104 26 48 62-48 66 126 6zM1350 640l104 26-48 62 48 66-126 6z" fill="#8a5426" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M238 602Q800 560 1362 602 1384 690 1362 794 800 752 238 794 216 690 238 602Z" fill="${INK}" stroke="${INK}" stroke-width="16" transform="translate(0 16)"/><path d="M238 602Q800 560 1362 602 1384 690 1362 794 800 752 238 794 216 690 238 602Z" fill="url(#wd)" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M258 628Q800 588 1342 628M300 700q90-14 190-12M1130 742q100 0 180 14M262 740q60-8 110-8" fill="none" stroke="#f3cf95" stroke-width="7" stroke-linecap="round" opacity=".7"/>
      <text x="800" y="733" font-size="178" text-anchor="middle" letter-spacing="7" fill="${INK}" stroke="${INK}" stroke-width="34" stroke-linejoin="round" transform="translate(0 9)">Phonemes</text><text x="800" y="733" font-size="178" text-anchor="middle" letter-spacing="7" fill="url(#w)" stroke="${INK}" stroke-width="26" stroke-linejoin="round" paint-order="stroke">Phonemes</text></g>
      ${flower(208, 566, 1.15)}${flower(172, 672, 0.7)}${drops([[1262, 92, -25, 1.1], [1560, 380, 40, 1.1], [1190, 150, -45, 0.7]])}`));
    three((s) => { add(s, plainFish(0), [4.02, 1.62, 0.6], [0.1, -0.2, 0.62], 1.12); }, [0, 0.4, 18]);
  }
  document.title = 'ready';
});
