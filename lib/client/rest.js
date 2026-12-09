// Envision: is anyone using the page right now? The scenes and canvases that move on their own draw every frame while a
// visitor scrolls, moves the pointer, touches or types, and about 30 times a second once the page has been left alone
// for a moment. That roughly halves what an open page costs a phone's battery. Motion keeps its speed, because each
// loop times itself by the clock, never by counting frames; only how often it is redrawn changes.
//
//   import { due } from './rest';
//   let drawn = 0;
//   function loop(now) {
//     requestAnimationFrame(loop);
//     if (!due(drawn, now)) return;      // at rest, and drawn less than a thirtieth of a second ago
//     drawn = now;
//     …draw…
//   }
const REST_AFTER = 1500;   // ms without scrolling, pointer, touch or keys before the page counts as at rest
const REST_GAP = 29;       // ms between draws at rest: every other frame at 60Hz, every fourth at 120Hz

let last = 0;
let listening = false;
function listen() {
  if (listening || typeof addEventListener === 'undefined') return;
  listening = true;
  last = performance.now();
  const wake = () => { last = performance.now(); };
  ['scroll', 'wheel', 'pointermove', 'pointerdown', 'touchstart', 'touchmove', 'keydown']
    .forEach((type) => addEventListener(type, wake, { passive: true, capture: true }));
}

// true once nobody has scrolled, moved the pointer, touched or typed for a moment
export function atRest(now = performance.now()) {
  listen();
  return now - last > REST_AFTER;
}

// true when a loop that last drew at `drawn` should draw again at `now` (both from requestAnimationFrame's clock)
export function due(drawn, now = performance.now()) {
  return !atRest(now) || now - drawn >= REST_GAP;
}
