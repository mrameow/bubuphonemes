/* icons.js — hand-drawn pictures for buttons (no emoji, no icon fonts) */
const O = 'stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const svg = (s, vb = '0 0 100 100') => `<svg viewBox="${vb}" aria-hidden="true">${s}</svg>`;
export const ICON = {
  play: svg(`<path d="M32 17 L82 50 L32 83 Z" fill="#fffaf0" ${O}/>`),
  next: svg(`<path d="M14 38 H50 V18 L88 50 L50 82 V62 H14 Z" fill="#fffaf0" ${O}/>`),
  again: svg(`<path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round"/><path d="M58 38 L88 40 L80 11 Z" fill="#fffaf0" ${O}/>`),
  home: svg(`<path d="M22 82 V46 H78 V82 Z" fill="#d9ad66" ${O}/><path d="M42 82 V58 H58 V82" fill="#5b3a20" ${O}/><path d="M8 51 L50 14 L92 51 L80 55 L50 32 L20 55 Z" fill="#fffaf0" ${O}/>`),
  ear: svg(`<path d="M27 45 C24 12 76 8 75 42 C74 60 60 60 59 76 C57 94 34 94 33 76" fill="#d59a6c" ${O}/><path d="M39 46 C38 28 62 26 61 43 C60 54 49 53 50 64" fill="none" ${O}/>`),
  on: svg(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${O}/><path d="M64 36 Q74 50 64 64 M76 25 Q94 50 76 75" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>`),
  off: svg(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${O}/><path d="M66 38 L88 62 M88 38 L66 62" stroke="#ffd2c4" stroke-width="9" stroke-linecap="round"/>`),
  full: svg(`<path d="M18 38 V18 H38 M62 18 H82 V38 M82 62 V82 H62 M38 82 H18 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`),
  lock: svg(`<path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#3a2413" stroke-width="17"/><path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#e8dcc0" stroke-width="8"/><rect x="20" y="44" width="60" height="44" rx="10" fill="#e0a83c" ${O}/><circle cx="50" cy="62" r="6" fill="#3a2413"/><path d="M50 62 V74" ${O}/>`),
  star: svg(`<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z" fill="var(--c,#ffc933)" ${O}/>`),
  fish: svg(`<path d="M66 50 L94 28 Q86 50 94 72 Z" fill="var(--f,#ef7d3c)" ${O}/><path d="M6 52 Q32 14 72 50 Q32 88 6 52 Z" fill="var(--b,#c9d6c0)" ${O}/><circle cx="26" cy="46" r="5" fill="#3a2413"/>`),
  bubu: svg(`<path d="M16 50 L30 32 Q60 16 82 20 V80 Q60 84 30 68 Z" fill="#dcb26a" ${O}/><path d="M30 34 V66 M46 26 V74 M63 22 V78 M20 50 H80 M30 40 Q56 30 80 34 M30 60 Q56 70 80 66" fill="none" stroke="#8a5d28" stroke-width="3.5"/><ellipse cx="83" cy="50" rx="9" ry="31" fill="#6b4526" ${O}/><path d="M34 30 Q52 -6 68 20" fill="none" ${O}/>`),
  basket: svg(`<path d="M22 46 Q50 -14 78 46" fill="none" stroke="#3a2413" stroke-width="13"/><path d="M22 46 Q50 -14 78 46" fill="none" stroke="#c18b45" stroke-width="5"/><path d="M12 46 H88 L78 88 H22 Z" fill="#dcb26a" ${O}/><path d="M17 60 H83 M20 74 H80 M34 46 L38 88 M50 46 V88 M66 46 L62 88" stroke="#8a5d28" stroke-width="3.5"/>`),
  hand: svg(`<path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 Z" fill="#c98a5c" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 C34 16 34 14 36 12 Z" fill="#c98a5c" stroke="#3a2413" stroke-width="4.5" stroke-linejoin="round"/>`),
};
