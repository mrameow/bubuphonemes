/* scenes.js — three short scenes from this game, filmed for its window in the "All games" menu. Not part of the game itself.
   len = seconds, ready = get the scene ready, play = what happens at which second. */
window.SCENES = (F, at) => [
  { len: 3.6, ready: () => { F.start(0); F.step(1); }, play: () => at([[1.4, () => F.tapFish(F.game.fish[0])], [2.0, () => F.tapFish(F.game.fish[1])], [2.6, () => F.tapFish(F.game.fish[2])]]) },
  { len: 3.4, ready: () => { F.start(1); F.step(3.2); for (const f of F.game.fish.slice()) { F.tapFish(f); F.step(0.8); } F.toCatch(); F.step(0.4); }, play: () => at([0.2, 1.0, 1.8].map((t, i) => [t, () => F.tapFish(F.game.fish[i])])) },
  { len: 3, ready: () => { F.start(0); F.step(2); F.finish(); F.step(0.6); }, play: () => at([]) }];
