# Bubu Phonemes

<img src="logo.png" alt="Bubu Phonemes" width="480">

A reading game for beginners. Children hear three letter fish, catch them in the bubu, then read the word and tap its picture.

**Play:** open `index.html`. It works by double-click, or as an installable offline app when served from a website (open it once with internet first).

## How a word works
1. **Listen.** Tap any fish, as many times as you like. When all three have been heard, the green Catch button appears.
2. **Catch.** Tap the fish from left to right. The green ring shows the next one.
3. **Read.** The letters sound out, slowly then quickly. The ear button repeats this, and each letter can be tapped. Tap the matching picture.

Five words make one level. There are six levels: a, e, i, o, u, and all five mixed.

## Letter sounds
The second button on the title screen shows 24 letters. Tap one to hear its sound, as many times as you like. `q` and `x` are left out because they make two sounds.

## Word rule
Only CVC words where one letter makes one simple sound: plain consonants and short vowels. `x` (two sounds, k + s), `qu`, double letters and letter teams are left out. The list is in `src/words.js`, and the build stops if a word breaks the pattern.

## For the teacher
- Hold the logo for 3 seconds to open every level. Do it again to go back to one by one.
- Progress is saved on the device.

## Changing a sound
1. Put a recording in `my-sounds/letters` (`a.mp3`) or `my-sounds/words` (`cat.mp3`).
2. Double-click `Update sounds` (Windows, needs Node.js; run `npm install` once in a fresh copy).
3. Close and reopen the game.

`Listen to sounds.html` plays every sound. Delete your file and update again to go back.

## Changing the game
`npm install`, then `npm run build` (`npm run build -- --audio --music` also remakes the tune).
- `bash tools/logo/make.sh <folder>` redraws the logo and icon.
- `src/` game code, `tools/music.mjs` the tune, `tools/voice/` spoken words (made by `tools/voice.mjs`; keep the voice speed at 1.0, slower speeds distort).
- Phonemes come from `tools/phonemes`. All sound is packed inside `sounds.js`, so download managers have no audio file to catch.
- Needed to play: `index.html`, `style.css`, `sounds.js`, `game.js`, `sw.js`, `manifest.json`, `logo.png`, `icon-192.png`, `icon-512.png`.

Uses Three.js (MIT), the Andika and Baloo 2 fonts (OFL) and word voices made with Kokoro (Apache 2.0).
