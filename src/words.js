/* words.js — the reading plan.
   Rule: CVC only, one letter = one sound. Short vowels only (a e i o u as in cat, hen, pig, dog, sun).
   Left out on purpose: letters with two sounds in one ("x" in box, fox, six; "qu"),
   double letters, and letter teams (sh, ch, th, ng, ee ...). */
export const LEVELS = [
  { id: 'a', show: 'cat', words: ['cat', 'bat', 'hat', 'bag', 'pan', 'map', 'van', 'rat', 'dad', 'yam'] },
  { id: 'e', show: 'hen', words: ['hen', 'bed', 'pen', 'net', 'web', 'leg', 'ten', 'jet'] },
  { id: 'i', show: 'pig', words: ['pig', 'bin', 'lip', 'pin', 'tin', 'kid'] },
  { id: 'o', show: 'dog', words: ['dog', 'pot', 'log', 'rod', 'mop'] },
  { id: 'u', show: 'sun', words: ['sun', 'bus', 'cup', 'bug', 'hut', 'nut', 'mum'] },
  { id: 'mix', show: 'hut', words: [] },
];
export const ALL_WORDS = LEVELS.flatMap(l => l.words);
LEVELS[5].words = ALL_WORDS;
/* the practice screen: the whole alphabet (q says /kw/, x says /ks/; the reading words still leave them out) */
export const LETTERS = [...'abcdefghijklmnopqrstuvwxyz'];
if (ALL_WORDS.some(w => !/^[bcdfghjklmnprstvwyz][aeiou][bcdfgklmnpstvz]$/.test(w))) throw new Error('not a simple CVC word');
