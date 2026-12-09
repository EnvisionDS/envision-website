// The homepage's behaviour: the intro, the torch, the headlines, the pop-up, the finder, the services stack and the
// motion. Every part is one block below, in the order the page used to load them.
import { initContactForm } from './contact-form';
import { slot } from './sequence';
import { initWork } from './work';
import { token } from './tokens';
import { followScroll } from './nav';
import { due } from './rest';

export function initHome() {
  (function () {
    const box = document.getElementById('introWord');
    const intro = document.getElementById('intro');
    const stage = document.getElementById('stage');
    let resolveIntro;
    window.introDone = new Promise(res => { resolveIntro = res; });
    // coming back from a service page, or arriving on a link to a section, skips the opening
    let skipIntro = false;
    try { skipIntro = sessionStorage.getItem('envision-skip-intro') === '1'; sessionStorage.removeItem('envision-skip-intro'); } catch (e) {}
    if (skipIntro || /^#[\w-]+$/.test(location.hash)) {
      intro.classList.add('gone');
      const arrive = () => {
        document.getElementById('logo').classList.remove('waiting');
        const t = location.hash && document.getElementById(location.hash.slice(1)), html = document.documentElement;
        if (t) { html.style.scrollBehavior = 'auto'; t.scrollIntoView(); requestAnimationFrame(() => { html.style.scrollBehavior = ''; }); }
        else document.dispatchEvent(new Event('intro:dock'));          // back to where you were
        resolveIntro();
      };
      // (after the rest of this script has run: the part that remembers your place starts by going to the top)
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrive); else queueMicrotask(arrive);
      return;
    }

    // the live word: one box per letter, laid out exactly like the nav logo so the dock lands on it
    [...'envision'].forEach(ch => box.appendChild(Object.assign(document.createElement('span'), { textContent: ch })));

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {    // no motion: the word is simply there, then docks
      intro.classList.add('mark-still'); setTimeout(dock, 900); return;
    }

    // 1. THE MARK: build the logo in the middle of the screen (a 100 x 100 drawing, the same as favicon.svg)
    intro.classList.add('mark-on');
    const NS = 'http://www.w3.org/2000/svg', EASE_OUT = 'cubic-bezier(.2,.8,.2,1)', EASE_IN = 'cubic-bezier(.6,0,.8,.4)';
    const markEl = Object.assign(document.createElement('div'), { id: 'introMark' });
    const glow = Object.assign(document.createElement('div'), { className: 'glow' });
    const spin = Object.assign(document.createElement('div'), { className: 'spin' });   // turns the disc, arms and rings together
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 100 100');
    // night version of the logo, to match the site: a dark disc with a fine outline, and arms that light up from the
    // centre outwards in the site's blue-to-ice gradient (the gradient is drawn along the top arm and turns with each copy);
    // the opening plays in the dark in both themes, so the blues are ones that hold in both
    const brand = token('--color-brand'), tone = token('--color-tone'), lit = token('--color-night-glow');
    svg.innerHTML = '<defs><radialGradient id="imDisc"><stop offset="0" stop-color="#16202e"/><stop offset="1" stop-color="#0b1017"/></radialGradient>'
      + '<linearGradient id="imArm" gradientUnits="userSpaceOnUse" x1="50" y1="47" x2="50" y2="14"><stop offset="0" stop-color="' + brand + '"/><stop offset=".5" stop-color="' + tone + '"/><stop offset="1" stop-color="' + lit + '"/></linearGradient>'
      + '<filter id="imGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
      + '<circle cx="50" cy="50" r="48" fill="url(#imDisc)" stroke="#3d5a80" stroke-width=".8"/><g filter="url(#imGlow)"></g>';
    const disc = svg.querySelector('circle'), armLayer = svg.querySelector('g[filter]'), arms = [], rings = [];
    const RING = { x: 44.7, y: 13.5, d: 16.4, w: 3.6 };   // the top arm's ring (centre, outer size, line width); the other seven turn in 45° steps
    for (let i = 0; i < 8; i++) {
      const g = document.createElementNS(NS, 'g'); g.setAttribute('transform', `rotate(${i * 45} 50 50)`);
      g.innerHTML = '<g><polygon points="50.3,45 53.6,30 57.6,31.2" fill="url(#imArm)"/><polyline points="55.6,30.6 48,18.7" fill="none" stroke="url(#imArm)" stroke-width="3.6" stroke-linecap="round"/></g>';
      armLayer.appendChild(g); arms.push(g.firstChild);
      const t = i * Math.PI / 4, ox = RING.x - 50, oy = RING.y - 50;
      const cx = 50 + ox * Math.cos(t) - oy * Math.sin(t), cy = 50 + ox * Math.sin(t) + oy * Math.cos(t);
      const ring = Object.assign(document.createElement('div'), { className: 'intro-ring' });
      Object.assign(ring.style, { left: (cx - RING.d / 2) + '%', top: (cy - RING.d / 2) + '%', width: RING.d + '%', height: RING.d + '%',
                                  borderWidth: `calc(var(--marksz) * ${RING.w / 100})` });
      rings.push(ring);
    }
    [disc, ...arms].forEach(el => { el.style.transformOrigin = '50px 50px'; });   // grow and shrink from the centre of the disc
    spin.append(svg, ...rings); markEl.append(glow, spin); stage.insertBefore(markEl, box);

    // the build: disc rises, arms grow out one after another, a ring pops onto each, and the whole mark turns into place
    glow.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 1000, easing: EASE_OUT, fill: 'both' });
    disc.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1.05)', offset: .7 }, { opacity: 1, transform: 'scale(1)' }], { duration: 700, easing: EASE_OUT, fill: 'both' });
    arms.forEach((a, i) => a.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 450, delay: 300 + i * 45, easing: EASE_OUT, fill: 'both' }));
    rings.forEach((r, i) => r.animate([{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.2)', offset: .65 }, { opacity: 1, transform: 'scale(1)' }],
                                     { duration: 380, delay: 640 + i * 45, easing: EASE_OUT, fill: 'both' }));
    const turn = spin.animate([{ transform: 'rotate(-110deg)' }, { transform: 'rotate(0deg)' }], { duration: 1900, easing: 'cubic-bezier(.3,.7,.25,1)', fill: 'both' });

    // let go once the mark has finished turning (waiting on the animation itself, not a clock, so a slow or
    // background tab can't start the release before the logo is built), and once the word's font is in so its
    // letters can be measured (the word's font is the first family the --font-sans token names, whatever the font
    // loader has called it)
    const family = token('--font-sans').split(',')[0].trim() || 'sans-serif';
    const font = document.fonts && document.fonts.load ? document.fonts.load('700 1em ' + family).catch(() => {}) : Promise.resolve();
    Promise.all([Promise.race([font, new Promise(r => setTimeout(r, 1200))]), turn.finished]).then(() => setTimeout(release, 50));
    // safety net: if the browser stops drawing frames (some background or power-saving states), the animations stall
    // and their 'finished' never comes, so after a few seconds on screen, jump each step to its end and carry on
    const rescue = () => setTimeout(() => {
      if (document.hidden) { document.addEventListener('visibilitychange', rescue, { once: true }); return; }
      if (intro.classList.contains('docking')) return;
      intro.querySelectorAll('*').forEach(el => el.getAnimations().forEach(a => { try { a.finish(); } catch (e) {} }));
      rescue();                                              // the next step's animations may now be waiting too
    }, 3500);
    setTimeout(rescue, 1500);

    // 2. THE RELEASE: the disc and arms fold away; each ring flies to a letter and becomes it
    function release() {
      const sr = stage.getBoundingClientRect(), fs = parseFloat(getComputedStyle(box).fontSize);
      const letters = [...box.children];
      // pair rings with letters left to right, so the rings on the left of the logo become the first letters
      const from = rings.map(r => { const b = r.getBoundingClientRect(); return { x: b.left + b.width / 2 - sr.left, y: b.top + b.height / 2 - sr.top, d: b.width, bw: r.style.borderWidth }; })
                        .sort((a, b) => a.x - b.x);
      rings.forEach(r => { r.style.visibility = 'hidden'; });
      arms.forEach((a, i) => a.animate([{ transform: 'scale(1)' }, { transform: 'scale(0)' }], { duration: 320, delay: i * 20, easing: EASE_IN, fill: 'forwards' }));
      const folded = disc.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.2)' }], { duration: 560, delay: 120, easing: EASE_IN, fill: 'forwards' });
      const faded = glow.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.7)' }], { duration: 900, easing: 'ease-out', fill: 'forwards' });

      const FLY = 720, STEP = 40, landed = [];
      letters.forEach((letter, k) => {
        const f = from[k], b = letter.getBoundingClientRect();
        const tx = b.left + b.width / 2 - sr.left, ty = b.top + b.height * .58 - sr.top;   // land on the body of the letter (below the cap line)
        const end = fs * .5 / f.d;                                                           // shrink to about the letter's x-height
        const ring = Object.assign(document.createElement('div'), { className: 'intro-ring' });
        Object.assign(ring.style, { left: (f.x - f.d / 2) + 'px', top: (f.y - f.d / 2) + 'px', width: f.d + 'px', height: f.d + 'px', borderWidth: f.bw });
        stage.appendChild(ring);
        const dx = tx - f.x, dy = ty - f.y, lift = -fs * .35;                                // a slight arc on the way
        ring.animate([{ transform: 'translate(0,0) scale(1)' },
                      { transform: `translate(${dx * .55}px, ${dy * .55 + lift}px) scale(${(1 + end) / 2})`, offset: .55 },
                      { transform: `translate(${dx}px, ${dy}px) scale(${end})` }],
                     { duration: FLY, delay: k * STEP, easing: 'cubic-bezier(.55,0,.3,1)', fill: 'forwards' });
        // as it lands, the ring tightens and fades while its letter sharpens into place
        const landAt = k * STEP + FLY - 140;
        ring.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: landAt, easing: 'ease-out', fill: 'forwards' }).onfinish = () => ring.remove();
        landed.push(letter.animate([{ opacity: 0, transform: 'scale(.55)', filter: 'blur(6px)' }, { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' }],
                                   { duration: 420, delay: landAt, easing: EASE_OUT, fill: 'forwards' }).finished);
      });
      Promise.all([folded.finished, faded.finished]).then(() => markEl.remove());
      Promise.all(landed).then(() => setTimeout(dock, 370));   // a beat with the whole word, then it docks
    }

    // 4. THE DOCK: the word flies into the nav logo (FLIP: measure both, then one transform does the journey)
    function dock() {
      const from = box.getBoundingClientRect();      // FIRST: the big word, centre of screen
      const logo = document.getElementById('logo');  // (looked up here: the sidebar is further down the page than this script)
      const to   = document.getElementById('logoText').getBoundingClientRect();   // LAST: the small word (letters only, not the icon)
      const sx = to.width / from.width, sy = to.height / from.height;   // INVERT: how much smaller (width and height separately, so it can't be off by a pixel)
      const dx = to.left - from.left, dy = to.top - from.top;

      document.dispatchEvent(new Event('intro:dock'));   // (the page can now jump to a remembered scroll position, unseen behind the backdrop)
      intro.classList.add('docking');                // (in light mode the word turns dark on the way)
      box.classList.add('dock');                     // PLAY: one transform does the whole journey
      box.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;

      const lightMode = document.documentElement.getAttribute('data-theme') === 'light';
      setTimeout(() => intro.classList.add('unveil'), lightMode ? 250 : 450);   // backdrop fades while it's still travelling (sooner in light mode, as the word turns dark)
      setTimeout(resolveIntro, 700);                          // homepage animations begin
      // the moment the journey ends, show the real logo and drop the intro layer in the same frame
      let landed = false;
      const land = () => { if (landed) return; landed = true; logo.classList.remove('waiting'); intro.classList.add('gone'); const m = document.getElementById('introMark'); if (m) m.remove(); };
      box.addEventListener('transitionend', e => { if (e.propertyName === 'transform') land(); });
      setTimeout(land, 1300);   // safety net
    }
  })();

  // ================= THE TORCH (JS half): follow the cursor, with a little lag so it feels like a held light =================
  (function () {
    const torch = document.getElementById('torch');
    if (!torch || matchMedia('(hover: none)').matches) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');   // the stylesheet hides the torch then: no frames for it
    const target = { x: -1000, y: -1000 }, pos = { x: -1000, y: -1000 };
    let seen = false, looping = false, last = -1;
    addEventListener('pointermove', e => { target.x = e.clientX; target.y = e.clientY; if (!seen) { seen = true; pos.x = e.clientX; pos.y = e.clientY; } start(); }, { passive: true });
    document.addEventListener('pointerleave', () => { target.x = -1000; target.y = -1000; start(); });
    // lerp: the beam trails the cursor slightly, closing 18% of the gap every sixtieth of a second (timed by the clock,
    // so it trails the same at any frame rate). Once it has caught up it stops until the pointer moves again.
    function tick(now) {
      if (still.matches) { looping = false; return; }
      const k = 1 - Math.pow(1 - 0.18, (last < 0 ? 1000 / 60 : Math.min(100, Math.max(0, now - last))) / (1000 / 60)); last = now;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      const caught = Math.abs(target.x - pos.x) < .05 && Math.abs(target.y - pos.y) < .05;
      if (caught) { pos.x = target.x; pos.y = target.y; }
      torch.style.setProperty('--mx', pos.x + 'px');
      torch.style.setProperty('--my', pos.y + 'px');
      if (caught) looping = false; else requestAnimationFrame(tick);
    }
    function start() { if (!looping && !still.matches) { looping = true; last = -1; requestAnimationFrame(tick); } }
    still.addEventListener('change', start);        // (motion switched back on while the page is open)
    start();
  })();

  // ================= ROTATING HEADLINES: read by torchlight =================
  // Each title is a list of pieces; a piece marked g:true is painted with the brand gradient. A soft light travels across
  // the title letter by letter, like a torch, and each letter appears as the light reaches it. After a pause a cursor
  // appears at the end and the title is backspaced away, letter by letter, before the light reads in the next. The first is the brand line;
  // the rest are one hook line for each main group of services.
  (async function () {
    const h1 = document.getElementById('slot');
    const TITLES = [
      Object.assign([{ t: 'We bring your ' }, { t: 'visions', g: true }, { t: ' to life, and the ' }, { t: 'customers', g: true }, { t: ' to you.' }],
        { label: null }),
      Object.assign([{ t: 'A website that turns ' }, { t: 'visitors', g: true }, { t: ' into ' }, { t: 'enquiries.', g: true }],
        { label: ['Website Design', 'Conversion'] }),
      Object.assign([{ t: 'Be ' }, { t: 'found', g: true }, { t: ' first, in the suburbs that ' }, { t: 'matter.', g: true }],
        { label: ['SEO', 'Location Strategy'] }),
      Object.assign([{ t: 'Ads and socials that reach people ' }, { t: 'ready to buy.', g: true }],
        { label: ['Paid Ads', 'Social Media'] }),
      Object.assign([{ t: 'Every enquiry ' }, { t: 'followed up', g: true }, { t: ', even after hours.' }],
        { label: ['Email & CRM', 'Automation'] }),
    ];   // label: the services a title speaks for, shown under the fixed label above the headline (none for the first)
    const HOLD = 3800, STEP = 42, FADE = 380;
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const torch = Object.assign(document.createElement('i'), { className: 'slot-torch' });
    const caret = Object.assign(document.createElement('i'), { className: 'slot-caret' });
    torch.setAttribute('aria-hidden', 'true'); caret.setAttribute('aria-hidden', 'true');
    let chars = [];
    // one <span> per letter, all unseen to begin with, inside a block that the headline box centres
    function build(title, box, hidden) {
      const inner = Object.assign(document.createElement('span'), { className: 'slot-in' }), letters = [];
      title.forEach(piece => {
        const wrap = piece.g ? Object.assign(document.createElement('span'), { className: 'grad' }) : inner;
        [...piece.t].forEach(ch => { const sp = Object.assign(document.createElement('span'), { textContent: ch }); if (hidden) sp.className = 'hide'; wrap.appendChild(sp); letters.push(sp); });
        if (piece.g) inner.appendChild(wrap);
      });
      box.textContent = ''; box.appendChild(inner);
      return letters;
    }
    function layout(title) { chars = build(title, h1, true); h1.appendChild(torch); h1.appendChild(caret); boxes = null; }
    // where each letter sits, from the headline's corner, measured all at once: asking where one letter is makes the
    // browser lay the page out first if anything has changed, so measuring between the steps' writes would lay it out
    // again at every step. The letters only fade in and out, so they stay put; a resize measures again (reserve, below).
    let boxes = null;
    const box = k => {
      if (!boxes) { const b = h1.getBoundingClientRect(); boxes = chars.map(sp => { const r = sp.getBoundingClientRect(); return { left: r.left - b.left, right: r.right - b.left, top: r.top - b.top, width: r.width, height: r.height }; }); }
      return boxes[k];
    };
    const at = k => { const r = box(k); return `translate(${r.left + r.width / 2}px, ${r.top + r.height / 2}px)`; };
    // the torch travels across the title; each letter lights up as it passes, and stays lit
    async function read() {
      const first = at(0);
      torch.style.transition = 'none'; torch.style.transform = first; torch.offsetWidth; torch.style.transition = '';
      torch.classList.add('on');
      for (let k = 0; k < chars.length; k++) {
        const sp = chars[k];
        torch.style.transform = at(k);
        sp.classList.remove('hide'); sp.classList.add('lit'); setTimeout(() => sp.classList.remove('lit'), 300);
        await sleep(sp.textContent === ' ' ? STEP * 1.5 : STEP);
      }
      torch.classList.remove('on');
    }
    // the cursor sits just after a letter (or before the first one)
    function place(k, before) {
      const r = box(k);
      caret.style.height = r.height * .82 + 'px';
      caret.style.transform = `translate(${before ? r.left : r.right}px, ${r.top + r.height * .09}px)`;
    }
    // backspace: the cursor blinks at the end for a moment, then the letters go one by one from the last
    async function erase() {
      const last = chars.length - 1;
      place(last); caret.classList.add('on');
      await sleep(700);
      caret.classList.add('typing');
      for (let k = last; k >= 0; k--) {
        chars[k].classList.add('gone');
        if (k > 0) place(k - 1); else place(0, true);
        await sleep(chars[k].textContent === ' ' ? 45 : 28);
      }
      caret.classList.remove('typing');
      await sleep(380);
      caret.classList.remove('on');
    }
    // the services line under the fixed label: fades out with the old headline, and in with the new one
    const svc = document.getElementById('heroSvc');
    function relabel(label) {
      if (!svc) return;
      svc.classList.remove('on');
      if (!label) return;
      setTimeout(() => { svc.innerHTML = label.map(t => `<span>${t}</span>`).join('<i></i>'); svc.classList.add('on'); }, FADE + 900);
    }
    // Reserve the height of the tallest title so the copy around the headline never moves between titles.
    // The hidden copy is absolutely placed inside the hero column, so it gets the same width the real headline would.
    function reserve() {
      const ghost = h1.cloneNode(false);
      ghost.removeAttribute('id'); ghost.setAttribute('aria-hidden', 'true');
      Object.assign(ghost.style, { position: 'absolute', left: '0', top: '0', visibility: 'hidden', pointerEvents: 'none', minHeight: '0' });
      h1.parentNode.appendChild(ghost);
      let tallest = 0;
      TITLES.forEach(title => { build(title, ghost, false); tallest = Math.max(tallest, ghost.getBoundingClientRect().height); });
      ghost.remove();
      h1.style.minHeight = Math.ceil(tallest) + 'px';
      boxes = null;                                            // the letters may have moved: measure them again
    }
    let resizing = 0;
    addEventListener('resize', () => { boxes = null; cancelAnimationFrame(resizing); resizing = requestAnimationFrame(reserve); });

    layout(TITLES[0]);                                         // the first title waits, unseen, behind the intro…
    reserve();
    await window.introDone;
    await document.fonts.ready;                                // measure only once the real font is in, so the torch lands on each letter
    reserve();
    await sleep(450);
    for (let i = 0, first = true; ; i = (i + 1) % TITLES.length, first = false) {   // …then each title is read, held, and swapped for the next
      if (!first) { layout(TITLES[i]); await sleep(300); }
      await read();
      await sleep(HOLD);
      relabel(TITLES[(i + 1) % TITLES.length].label);            // the services line changes over while the title is backspaced
      await erase();
    }
  })();

  // ================= LIGHT CHAPTER FADE =================
  // Once the light section's top passes the middle of the screen, --t is set to 1 and the whole section eases from
  // dark to light in under a second (--t is registered with @property so it can be animated). It goes back to 0,
  // and fades back to dark, once the section's bottom rises above 40% of the screen or you scroll back up.
  (function () {
    const secs = [...document.querySelectorAll('section.block.light')]; if (!secs.length) return;
    let ticking = false;
    function update() {
      ticking = false;
      const H = innerHeight;
      const on = secs.some(sec => { const r = sec.getBoundingClientRect(); return r.top <= H * 0.5 && r.bottom >= H * 0.4; });
      document.body.style.setProperty('--t', on ? 1 : 0);
    }
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update); update();
  })();

  // ================= THE HERO MARK DRAWS ITSELF once the intro word has docked into the nav =================
  (function () {
    const mark = document.getElementById('heroMark'); if (!mark) return;
    (window.introDone || Promise.resolve()).then(() => setTimeout(() => mark.classList.add('drawn'), 250));
  })();

  // ================= REMEMBER WHERE YOU WERE =================
  // The scroll position is saved as you go. On a refresh the intro plays as normal, and the moment
  // it starts docking (while the page is still hidden behind the intro's backdrop) the page jumps
  // back to where you were — so when the backdrop fades you're on the same section, not the top.
  (function () {
    const KEY = 'envision-scroll';
    try { history.scrollRestoration = 'manual'; } catch (e) {}           // stop the browser doing its own (badly-timed) restore
    let saved = 0;
    try { saved = Number(sessionStorage.getItem(KEY)) || 0; } catch (e) {}
    window.scrollTo(0, 0);                                                 // the intro always starts from a still page
    let t, first = true;
    const save = (y = window.scrollY) => { try { sessionStorage.setItem(KEY, String(y)); } catch (e) {} };
    // saved a moment after the scrolling stops, with the place the last scrolled frame read (the shared pass, nav.js)
    followScroll(() => scrollY, y => { if (first) { first = false; return; } clearTimeout(t); t = setTimeout(() => save(y), 150); });
    addEventListener('pagehide', () => save()); addEventListener('beforeunload', () => save());   // and right before a refresh, just in case
    document.addEventListener('intro:dock', () => {
      if (saved < 10) return;
      const html = document.documentElement, prev = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';                                  // jump, don't glide
      window.scrollTo(0, Math.min(saved, html.scrollHeight - innerHeight));
      requestAnimationFrame(() => { html.style.scrollBehavior = prev; });
    }, { once: true });
  })();

  // ================= CONTACT POP-UP (behaviour) =================
  // /contact is the contact page. Every link to it on this page opens its frame here instead, as a pop-up: the frame
  // is loaded in from /contact (once, ahead of time), and while it's open the address bar shows /contact, so the
  // back button closes it and a reload lands on the page itself. Esc, the ×, or clicking the backdrop closes it too.
  // The form's own behaviour is in contact.js. If the frame can't be loaded, the link simply goes to the page.
  // (the enquiry form's behaviour is imported from contact-form.js)

  (function () {
    const modal = document.getElementById('modal'), morph = document.getElementById('morph');
    let frame = document.getElementById('contactFrame');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastFocus = null, origin = null, timers = [], loading = null, pushed = false;
    const setBox = (el, r) => Object.assign(el.style, { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px' });
    // the shape starts as the button (the logo blue, square) and becomes the frame (the raised surface): the design tokens,
    // so it follows the theme (styles/tokens.css, styles/contact-form.css)
    const FRAME_BG = 'var(--color-raised)', BUTTON_BG = 'var(--color-brand)', FRAME_R = 'var(--radius-surface)', BUTTON_R = 'var(--radius-control)';
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    // fetch /contact and swap its frame in for the empty one here
    function load() {
      if (!loading) loading = fetch('/contact').then(r => { if (!r.ok) throw 0; return r.text(); }).then(html => {
        const src = new DOMParser().parseFromString(html, 'text/html').getElementById('contactFrame');
        if (!src) throw 0;
        const fresh = document.importNode(src, true);
        frame.replaceWith(fresh); frame = fresh;
        initContactForm(frame);
        frame.querySelector('.close').addEventListener('click', e => { e.preventDefault(); close(); });
        return frame;
      }).catch(() => { loading = null; return null; });
      return loading;
    }
    const firstField = () => frame.querySelector('input');

    // OPEN: (1) freeze the page, (2) park the pill exactly on the clicked button, (3) let it grow into the frame's box,
    // (4) fade the real frame in over it, (5) hide the pill.
    function show(btn) {
      clearTimers();
      lastFocus = document.activeElement; origin = btn || null;
      modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
      if (reduce || !btn) { modal.classList.add('show'); timers.push(setTimeout(() => firstField().focus(), 300)); return; }
      const from = btn.getBoundingClientRect();                       // measured after the scrollbar is gone, so it lines up exactly
      morph.style.transition = 'none';
      setBox(morph, from); Object.assign(morph.style, { borderRadius: BUTTON_R, background: BUTTON_BG, opacity: 1 });
      btn.classList.add('lift');
      morph.offsetWidth;                                               // force the browser to paint the start position
      morph.style.transition = '';
      setBox(morph, frame.getBoundingClientRect());
      Object.assign(morph.style, { borderRadius: FRAME_R, background: FRAME_BG });
      timers.push(setTimeout(() => modal.classList.add('show'), 420));
      timers.push(setTimeout(() => { morph.style.opacity = 0; firstField().focus(); }, 700));
    }
    // CLOSE: the reverse; the frame's contents drop away and the pill shrinks back into the button.
    function hide() {
      clearTimers();
      modal.classList.remove('show'); modal.setAttribute('aria-hidden', 'true');
      const btn = origin, canReturn = btn && !reduce && (() => { const r = btn.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; })();
      if (canReturn) {
        morph.style.transition = 'none';
        setBox(morph, frame.getBoundingClientRect()); Object.assign(morph.style, { borderRadius: FRAME_R, background: FRAME_BG, opacity: 1 });
        morph.offsetWidth; morph.style.transition = '';
        timers.push(setTimeout(() => {                                 // wait a beat for the contents to fade, then shrink
          document.body.classList.remove('modal-open');
          setBox(morph, btn.getBoundingClientRect()); Object.assign(morph.style, { borderRadius: BUTTON_R, background: BUTTON_BG });
        }, 180));
        timers.push(setTimeout(() => { morph.style.opacity = 0; btn.classList.remove('lift'); modal.classList.remove('open'); }, 760));
      } else {
        document.body.classList.remove('modal-open'); modal.classList.remove('open'); morph.style.opacity = 0;
        if (btn) btn.classList.remove('lift');
      }
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    const isOpen = () => modal.classList.contains('open') && modal.getAttribute('aria-hidden') === 'false';
    // the address bar follows the pop-up: open adds a /contact entry, closing steps back off it
    // a link can name a service (/contact?service=seo, or data-service) and a note (data-note, the service finder's
    // answers): pick that service in the form, adding it to the list if it isn't one of the menu's, and write the note
    // into the message, unless the visitor has already written something of their own
    let lastNote = '';
    function prefill(a) {
      const f = frame.querySelector('#enquiry'); if (!a || !f || f.classList.contains('ok') || f.classList.contains('done')) return;
      const key = a.dataset.service || ((a.getAttribute('href') || '').match(/[?&]service=([a-z-]+)/) || [])[1];
      const sel = f.elements.namedItem('service'), msg = f.elements.namedItem('message');
      if (key && sel) {
        let opt = sel.querySelector('option[data-slug="' + key + '"]');
        if (!opt && a.dataset.serviceName) { opt = new Option(a.dataset.serviceName); opt.dataset.slug = key; sel.appendChild(opt); }
        if (opt) opt.selected = true;
      }
      if (a.dataset.note && msg && (!msg.value.trim() || msg.value === lastNote)) { msg.value = a.dataset.note; lastNote = a.dataset.note; }
    }
    function open(btn) {
      return load().then(f => {
        if (!f) { location.href = (btn && btn.getAttribute('href') && btn.getAttribute('href').startsWith('/contact')) ? btn.getAttribute('href') : '/contact'; return; }
        prefill(btn);
        if (!pushed) { history.pushState({ envContact: true }, '', '/contact'); pushed = true; }
        show(btn);
      });
    }
    function close() { if (pushed) history.back(); else hide(); }
    addEventListener('popstate', e => {
      const want = !!(e.state && e.state.envContact);
      pushed = want;
      if (want && !isOpen()) show(null); else if (!want && isOpen()) hide();
    });

    document.addEventListener('click', e => {
      const a = e.target.closest('a[href="/contact"], a[href^="/contact?"], a[href^="mailto:"]');
      if (!a || a.closest('footer, #contactFrame') || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); open(a);
    });
    modal.addEventListener('click', e => { if (!frame.contains(e.target)) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) close(); });
    // older links to /#contact still open it
    if (location.hash === '#contact') (window.introDone || Promise.resolve()).then(() => setTimeout(() => open(null), 350));
    // load the frame ahead of time, once the page has settled
    (window.introDone || Promise.resolve()).then(() => ('requestIdleCallback' in window ? requestIdleCallback(load) : setTimeout(load, 1500)));
  })();

  // ================= SERVICE DETAILS ACCORDION: click a row to open it (and close the others).
  // Any link to a service (#svc-1 … #svc-8: the carousel's "Read more", the side rail) opens that row and scrolls to it. =================
  (function () {
    const items = [...document.querySelectorAll('.svc-detail')]; if (!items.length) return;
    function set(item, open) { item.classList.toggle('open', open); item.querySelector('.svc-head').setAttribute('aria-expanded', open); }
    function toggle(item, force) {
      const open = force !== undefined ? force : !item.classList.contains('open');
      items.forEach(it => set(it, it === item ? open : false));
    }
    items.forEach(it => it.querySelector('.svc-head').addEventListener('click', () => toggle(it)));
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#svc-"]'); if (!a) return;
      const item = document.querySelector(a.getAttribute('href')); if (!item || !item.classList.contains('svc-detail')) return;
      e.preventDefault(); e.stopImmediatePropagation();
      toggle(item, true);
      setTimeout(() => item.scrollIntoView({ block: 'start' }), 60);
    }, true);
  })();

  // ================= LAYER 2: REVEAL-ON-SCROLL (JS half) =================
  // things that arrive together fade up one after another, top to bottom, left to right, each waiting its turn in its section
  const observer = new IntersectionObserver((entries) => {
    entries.filter(e => e.isIntersecting)
      .sort((a, b) => (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left))
      .forEach((e) => {
        const el = e.target; observer.unobserve(el);
        if (el.classList.contains('mo-split')) {                       // headings and paragraphs split into words (below)
          const small = el.classList.contains('mo-small');
          el.style.setProperty(small ? '--mb' : '--hb', slot(el, small ? 420 : 460) + 'ms'); el.classList.add('mo-in');
          return;
        }
        if (!el.classList.contains('reveal')) return;
        // (the entry's box was measured along with the frame; offsetHeight here would lay the page out again after the
        // writes to the entries before it)
        el.style.setProperty('--rd', slot(el) + 'ms'); if (Math.round(e.boundingClientRect.height) > 420) el.style.setProperty('--rb', '0px'); el.classList.add('visible');
      });
  }, { threshold: 0.12, rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ================================================================
  // EXERCISES
  // 1. --grad in :root is the brand gradient used for the words, the card labels and the logo cubes.
  // 2. Which words get the gradient: wrap them in <span class="grad">.
  // 3. LOGO_SIZE in the 3D script sets the logo's size; #logoStage height/margin-bottom set how much
  // of it runs off the bottom of the screen.
  // ================================================================
  // ================= HERO LENS (JS half) =================
  // Thin rings and a ring of tick marks, like an iris or a camera aperture. Each frame they are drawn twice: once
  // very faint everywhere, and once bright but masked to the torch beam, so only the part you point at lights up.
  // The lens centre leans a little towards the cursor, the tick ring turns slowly, and a click "refocuses" it.
  // With reduced motion nothing turns or wanders by itself: the lens is drawn when something changes (the pointer, a
  // click, the window's size, the theme) and until it has settled, and not again until the next change. With motion on,
  // it draws every frame while someone is using the page and about 30 times a second once it is left alone (rest.js);
  // everything in it is timed by the clock, so it moves at the same speed either way.
  (function () {
    const hero = document.getElementById('hero'), cv = document.getElementById('heroLens'); if (!cv) return;
    const ctx = cv.getContext('2d'), lit = document.createElement('canvas'), lctx = lit.getContext('2d');
    const torch = document.getElementById('torch');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
    let W = 0, H = 0, CH = 0, DPR = 1, R = 260, rot = 0, focus = 0, focusAt = -1e9, running = true, last = -1;
    const beam = { x: 0, y: 0, tx: 0, ty: 0, k: 1 };
    let user = false, inside = false, looping = false, drawn = 0;
    function wake() { if (!looping && running) { looping = true; last = -1; requestAnimationFrame(frame); } }
    function size() {
      const r = hero.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); CH = Math.round(H * 1.3);   // the canvas runs 30% into the next section
      DPR = Math.min(2, devicePixelRatio || 1); R = W < 700 ? 170 : 260;
      cv.width = lit.width = W * DPR; cv.height = lit.height = CH * DPR; cv.style.height = CH + 'px';
    }
    function lens(c, a, cx, cy, sc) {                       // draws the whole aperture at opacity a
      c.save(); c.translate(cx, cy); c.scale(sc, sc);
      const base = Math.min(H * .54, W * .48) / (770 * 1.15);  // sized so the outer ring always fits on screen
      c.strokeStyle = `rgba(152,193,217,${a})`; c.lineWidth = 1 / sc;
      [140, 230, 330, 450, 600, 770].forEach(r => { c.beginPath(); c.arc(0, 0, r * base * 1.15, 0, 7); c.stroke(); });
      // the tick ring (turns slowly)
      c.save(); c.rotate(rot); const tr = 520 * base * 1.15;
      for (let k = 0; k < 180; k++) { const ang = k / 180 * Math.PI * 2, long = k % 15 === 0, L = long ? 16 : 6;
        c.beginPath(); c.moveTo(Math.cos(ang) * tr, Math.sin(ang) * tr); c.lineTo(Math.cos(ang) * (tr + L), Math.sin(ang) * (tr + L)); c.stroke(); }
      // one coral marker riding the tick ring: the single warm accent
      c.fillStyle = `rgba(91,155,230,${Math.min(1, a * 1.6)})`; c.beginPath(); c.arc(tr + 8, 0, 3.2, 0, 7); c.fill();
      c.restore();
      // a dashed ring turning the other way
      c.save(); c.rotate(-rot * 1.6); c.setLineDash([2, 10]); c.beginPath(); c.arc(0, 0, 380 * base * 1.15, 0, 7); c.stroke(); c.restore();
      // crosshair hairlines through the centre, fading out
      c.beginPath(); c.moveTo(-900 * base, 0); c.lineTo(-170 * base, 0); c.moveTo(170 * base, 0); c.lineTo(900 * base, 0);
      c.moveTo(0, -700 * base); c.lineTo(0, -170 * base); c.moveTo(0, 170 * base); c.lineTo(0, 700 * base); c.stroke();
      c.restore();
    }
    addEventListener('pointermove', e => {
      // (with the hero off the screen the pointer can't be inside it, so there is no need to ask where it is: asking makes
      // the browser lay the page out first if anything has changed)
      let x = 0, y = 0; const was = inside;
      if (running) { const r = hero.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top; inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height; }
      else inside = false;
      if (torch && !touch) torch.classList.toggle('off', inside || torch.dataset.explore === '1');
      if (!inside) { if (was) wake(); return; }                     // (the cursor ring goes)
      user = true; beam.tx = x; beam.ty = y; wake();
    }, { passive: true });
    hero.addEventListener('pointerdown', e => {
      if (e.target.closest('a, button')) return;
      const r = hero.getBoundingClientRect(); beam.tx = e.clientX - r.left; beam.ty = e.clientY - r.top; user = true; focusAt = performance.now(); wake();
    });
    function frame(now) {
      if (!running) { looping = false; return; }
      if (!reduce && !due(drawn, now)) { requestAnimationFrame(frame); return; }   // left alone: about 30 draws a second
      drawn = now;
      const dt = last < 0 ? 1000 / 60 : Math.max(0, Math.min(50, now - last)); last = now;
      if (!user || touch) {
        if (reduce) { beam.tx = W / 2; beam.ty = H * .46; }       // held where it starts, rather than wandering
        else { const t = now / 1000; beam.tx = W * (.5 + .3 * Math.sin(t * .31)); beam.ty = H * (.46 + .22 * Math.sin(t * .47 + 1)); }
      }
      // the beam eases towards its target, closing a share of the gap every sixtieth of a second
      const e = 1 - Math.pow(1 - (user && !touch ? .18 : .04), dt / (1000 / 60)); beam.x += (beam.tx - beam.x) * e; beam.y += (beam.ty - beam.y) * e;
      if (reduce && Math.abs(beam.tx - beam.x) < .01 && Math.abs(beam.ty - beam.y) < .01) { beam.x = beam.tx; beam.y = beam.ty; }
      if (!reduce) rot += dt * .00004;
      // a click refocuses the lens: it tightens, then settles back
      // (kept to 0..1: a click can be timed a moment after the frame it is drawn in, which put f above 1, gave the
      // focus ring below a negative radius, and stopped the lens with an error)
      const f = Math.min(1, Math.max(0, 1 - (now - focusAt) / 700)); focus = Math.sin(f * Math.PI) * .07;
      const cx = W / 2 + (beam.x - W / 2) * .06, cy = H * .56 + (beam.y - H * .56) * .06, sc = 1 - focus;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      lens(ctx, .07, cx, cy, sc);                                     // the faint everywhere-pass
      lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.clearRect(0, 0, lit.width, lit.height); lctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      lens(lctx, .75, cx, cy, sc);                                    // the bright pass…
      lctx.globalCompositeOperation = 'destination-in';               // …kept only inside the beam
      let g = lctx.createRadialGradient(beam.x, beam.y, 0, beam.x, beam.y, R);
      g.addColorStop(0, 'rgba(0, 0, 0,1)'); g.addColorStop(.5, 'rgba(0, 0, 0,.45)'); g.addColorStop(1, 'rgba(0, 0, 0,0)');
      lctx.fillStyle = g; lctx.fillRect(0, 0, W, CH); lctx.globalCompositeOperation = 'source-over';
      ctx.setTransform(1, 0, 0, 1, 0, 0); if (lit.width && lit.height) ctx.drawImage(lit, 0, 0); ctx.setTransform(DPR, 0, 0, DPR, 0, 0);   // (a hero with no size yet has nothing to draw)
      // the light itself: a soft wash
      ctx.globalCompositeOperation = 'lighter';
      g = ctx.createRadialGradient(beam.x, beam.y, 0, beam.x, beam.y, R * 1.3);
      const wk = document.documentElement.dataset.theme === 'light' ? .45 : 1;   // softer on the light page, where it shows as a shadow
      g.addColorStop(0, `rgba(170,215,240,${.13 * wk})`); g.addColorStop(.45, `rgba(120,180,225,${.05 * wk})`); g.addColorStop(1, 'rgba(0, 0, 0,0)');
      ctx.fillStyle = g; ctx.fillRect(beam.x - R * 1.3, beam.y - R * 1.3, R * 2.6, R * 2.6);
      ctx.globalCompositeOperation = 'source-over';
      // the focus ring that runs out from the centre on a click
      if (f > 0) { ctx.strokeStyle = `rgba(152,193,217,${.5 * f})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, (1 - f) * Math.max(W, H) * .7, 0, 7); ctx.stroke(); }
      // the cursor: a small lens ring
      if (!touch && inside) { ctx.strokeStyle = 'rgba(234, 243, 250,.85)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(beam.tx, beam.ty, 12, 0, 7); ctx.stroke(); ctx.fillStyle = '#eaf3fa'; ctx.beginPath(); ctx.arc(beam.tx, beam.ty, 1.8, 0, 7); ctx.fill(); }
      if (reduce && f === 0 && beam.x === beam.tx && beam.y === beam.ty) { looping = false; return; }   // settled: drawn until the next change
      requestAnimationFrame(frame);
    }
    size(); beam.x = beam.tx = W / 2; beam.y = beam.ty = H * .46;
    addEventListener('resize', () => { size(); drawn = 0; wake(); });   // (a new size clears the canvas: draw in the next frame)
    new MutationObserver(wake).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });   // (the light is softer on the light page)
    new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting; if (running && !was) wake(); }).observe(hero);
    wake();
  })();

  // ================= QUESTION AND SERVICES CARDS (JS half): a soft glow follows the cursor inside each card =================
  (function () {
    document.querySelectorAll('.bq').forEach(c => c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px');
    }, { passive: true }));
  })();

  // ================= FIND YOUR SERVICE: scoring + the constellation =================
  (function () {
    const sec = document.getElementById('finder'); if (!sec) return;
    const SV = [  // n: the short label on the constellation; pg: the service's own page; full and page: that page's own name
      // (full as it reads mid-sentence in the result, page as written on the page), so the result names exactly what it links to
      { id: 1, n: 'Website', key: 'website-design', pg: '/services/website-design-and-development',     full: 'Website Design', page: 'Website Design', why: 'Your website is where people decide whether to get in touch. We would build one that is clear, fast and set up to turn visitors into enquiries, so everything else you do has somewhere good to land.' },
      { id: 2, n: 'SEO', key: 'seo', pg: '/services/seo-and-content-strategy',         full: 'SEO & Local Search', page: 'SEO & Local Search',        why: 'Your customers are already searching. We would make sure they find you first, with local SEO and content that keeps working for you month after month.' },
      { id: 3, n: 'Paid Ads', key: 'paid-ads', pg: '/services/paid-ads-management',    full: 'Google Ads & Meta Ads', page: 'Google Ads & Meta Ads',                        why: 'You need people calling soon. Google and Meta ads put you in front of the right people this month, and we keep the spend on audiences that actually convert.' },
      { id: 4, n: 'Social', key: 'social-media', pg: '/services/social-media',      full: 'Social Media Management', page: 'Social Media Management',          why: 'People need to see you, trust you and remember you. Consistent social content built around your audience keeps you front of mind until they are ready.' },
      { id: 5, n: 'Conversion', key: 'conversion', pg: '/services/conversion',  full: 'Conversion Optimisation', page: 'Conversion Optimisation',         why: 'People are already finding you, but too few get in touch. We would fix the gaps between visit and enquiry before you pay for more traffic.' },
      { id: 6, n: 'Email & CRM', key: 'email-crm', pg: '/services/email-crm', full: 'Email and CRM Nurture', page: 'Email and CRM Nurture',           why: 'Most leads do not buy straight away. A simple nurture system keeps them warm and brings them back when they are ready, instead of letting them go cold.' },
      { id: 7, n: 'Automation', key: 'automation', pg: '/services/automation',  full: 'Workflow Automation', page: 'Workflow Automation',                      why: 'Your follow-up is eating time you do not have. We would automate the repetitive parts so every lead gets a fast reply without you chasing it.' },
      { id: 8, n: 'Location', key: 'location-strategy', pg: '/location-strategy',    full: 'Location Strategy', page: 'Location Strategy',               why: 'Where you show up matters as much as how. We would map demand, competitors and opportunity gaps first, so every dollar after that goes to the right area.' },
    ];
    // points each answer sends to each service (by id)
    const PTS = {
      launch: { 8: 3, 1: 3, 2: 1 },   quiet: { 2: 3, 3: 2, 4: 1 },   stalled: { 5: 3, 6: 2, 7: 1 },   expand: { 8: 4, 3: 1, 2: 1 },
      site:   { 1: 4, 5: 1 },         found: { 2: 4, 3: 1 },         convert: { 5: 4, 1: 1 },         follow: { 7: 3, 6: 3 },       where: { 8: 4, 4: 1 },
      now:    { 3: 3, 5: 1 },         months: { 4: 2, 2: 1, 3: 1, 6: 1 }, long: { 2: 2, 1: 1, 6: 1 }, before: { 8: 3 },
    };
    const MAX = 9;
    const svg = sec.querySelector('.fd-sky svg'), gB = svg.querySelector('.beams'), gS = svg.querySelector('.fd-stars'), NS = 'http://www.w3.org/2000/svg';
    const mk = (tag, at, p) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); (p || svg).appendChild(e); return e; };
    const R = 120, stars = SV.map((sv, i) => {
      const a = -Math.PI / 2 + i * Math.PI / 4, x = 200 + R * Math.cos(a), y = 200 + R * Math.sin(a);
      const beam = mk('line', { class: 'beam', x1: 200, y1: 200, x2: x, y2: y }, gB);
      const g = mk('g', { class: 'fd-star' }, gS);
      mk('circle', { class: 'halo', cx: x, cy: y, r: 16 }, g); mk('circle', { class: 'win-ring', cx: x, cy: y, r: 14 }, g); mk('circle', { class: 'dot', cx: x, cy: y, r: 5 }, g);
      const c = Math.cos(a), lx = 200 + (R + 20) * c, ly = 200 + (R + 20) * Math.sin(a) + 4;
      const t = mk('text', { class: 'lbl', x: lx, y: ly, 'text-anchor': Math.abs(c) < .3 ? 'middle' : c > 0 ? 'start' : 'end' }, g); t.textContent = sv.n;
      return { sv, beam, g };
    });
    const qs = [...sec.querySelectorAll('.fd-q')], res = sec.querySelector('.fd-res'), back = sec.querySelector('.fd-back'), tip = sec.querySelector('.fd-tip');
    const bars = [...sec.querySelectorAll('.fd-prog i')], count = sec.querySelector('.fd-count'), prog = sec.querySelector('.fd-prog');
    let step = 0, picks = [];

    function scores(list) { const s = {}; SV.forEach(v => s[v.id] = 0); list.forEach(k => { for (const id in PTS[k]) s[id] += PTS[k][id]; }); return s; }
    function paint(preview) {
      const s = scores(picks), p = preview ? PTS[preview] : {};
      stars.forEach(st => {
        const v = Math.min(1, s[st.sv.id] / MAX), h = p[st.sv.id] ? Math.min(1, p[st.sv.id] / 4) : 0;
        [st.beam, st.g].forEach(el => { el.style.setProperty('--v', v.toFixed(3)); el.style.setProperty('--h', h.toFixed(3)); });
        st.beam.style.opacity = h ? Math.min(1, .05 + v * .85 + h * .6) : '';
      });
    }
    function show(n) {
      step = n; sec.classList.remove('done'); res.classList.remove('on');
      stars.forEach(st => st.g.classList.remove('win', 'pair'));
      qs.forEach((q, i) => q.classList.toggle('on', i === n));
      bars.forEach((b, i) => b.classList.toggle('on', i <= n));
      prog.style.display = ''; count.textContent = 'Question ' + (n + 1) + ' of ' + qs.length;
      back.hidden = n === 0; tip.style.display = '';
      qs[n].querySelectorAll('.fd-opt').forEach(o => o.classList.toggle('picked', picks[n] === o.dataset.a));
      paint();
    }
    function finish() {
      const s = scores(picks), order = [...SV].sort((a, b) => s[b.id] - s[a.id] || (PTS[picks[1]][b.id] || 0) - (PTS[picks[1]][a.id] || 0));
      const win = order[0], pairs = order.slice(1, 3).filter(v => s[v.id] > 0);
      qs.forEach(q => q.classList.remove('on')); prog.style.display = 'none'; tip.style.display = 'none';
      res.querySelector('h3 em').textContent = win.full;
      res.querySelector('.why').textContent = win.why;
      const pb = res.querySelector('.pairs'); pb.querySelectorAll('a').forEach(a => a.remove());
      pairs.forEach(v => { const a = document.createElement('a'); a.className = 'card card--link'; a.href = v.pg; a.textContent = v.page; pb.appendChild(a); });
      pb.style.display = pairs.length ? '' : 'none';
      res.querySelector('.fd-see').href = win.pg;
      const ans = qs.map((q, i) => '- ' + q.querySelector('h3').textContent + ' ' + q.querySelector('[data-a="' + picks[i] + '"] span:last-child').textContent).join('\n');
      // "Talk to us about this" opens the contact form with this service already picked, and the finder's suggestion and
      // the visitor's answers written into the message for them to add to (see the contact pop-up's prefill, above)
      const talk = res.querySelector('.fd-talk');
      talk.href = '/contact?service=' + win.key;
      talk.dataset.service = win.key; talk.dataset.serviceName = win.page;
      talk.dataset.note = 'Your service finder suggested ' + win.page + ' for us.\n\nOur answers:\n' + ans + '\n\n';
      stars.forEach(st => { st.g.classList.toggle('win', st.sv === win); st.g.classList.toggle('pair', pairs.includes(st.sv)); });
      sec.classList.add('done'); res.classList.add('on'); back.hidden = false;
      paint();
      stars.forEach(st => { const v = st.sv === win ? '1' : pairs.includes(st.sv) ? null : '.04'; if (v) [st.beam, st.g].forEach(el => el.style.setProperty('--v', v)); });
    }
    sec.querySelectorAll('.fd-opt').forEach(o => {
      o.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') paint(o.dataset.a); });
      o.addEventListener('focus', () => paint(o.dataset.a));
      o.addEventListener('pointerleave', () => paint()); o.addEventListener('blur', () => paint());
      o.addEventListener('click', () => {
        picks[step] = o.dataset.a; picks.length = step + 1; o.classList.add('picked'); paint();
        setTimeout(() => step < qs.length - 1 ? show(step + 1) : finish(), 380);
      });
    });
    back.addEventListener('click', () => show(sec.classList.contains('done') ? qs.length - 1 : Math.max(0, step - 1)));
    sec.querySelector('.fd-again').addEventListener('click', () => { picks = []; show(0); });
    // the torch glow inside the constellation follows the pointer, and so does the glow inside the answer under it
    // (both boxes are read before either is written, so the page is laid out once)
    const sky = sec.querySelector('.fd-sky');
    sec.addEventListener('pointermove', e => {
      const o = e.target.closest('.fd-opt'), ro = o && o.getBoundingClientRect(), r = sky.getBoundingClientRect();
      if (o) { o.style.setProperty('--x', (e.clientX - ro.left) + 'px'); o.style.setProperty('--y', (e.clientY - ro.top) + 'px'); }
      sky.style.setProperty('--x', (e.clientX - r.left) + 'px'); sky.style.setProperty('--y', (e.clientY - r.top) + 'px');
    }, { passive: true });
    // clicking a star (after the result) jumps to that service
    stars.forEach(st => st.g.addEventListener('click', () => { const a = document.createElement('a'); a.href = st.sv.pg; document.body.appendChild(a); a.click(); a.remove(); }));
    if (matchMedia('(hover: none)').matches) tip.textContent = 'Tap an answer to send the light';
    show(0);
  })();

  // ================= BACK TO TOP (the light/dark switch is part of the nav bar: lib/client/nav.js) =================
  (function () {
    const top = document.getElementById('toTop'), hero = document.getElementById('hero');
    // (in the shared pass that follows the scroll, nav.js: everything is read before anything is written, and only what
    // has changed is written)
    let on = null, p = null;
    followScroll(() => ({ max: document.documentElement.scrollHeight - innerHeight, y: scrollY, h: hero.offsetHeight }), s => {
      const now = s.y > s.h * .8, q = String(s.max > 0 ? Math.min(1, s.y / s.max).toFixed(3) : 0);
      if (now !== on) { on = now; top.classList.toggle('on', on); }
      if (q !== p) { p = q; top.style.setProperty('--p', q); }
    });
    top.addEventListener('click', () => { scrollTo({ top: 0, behavior: 'instant' }); arriveAt(document.getElementById('hero')); document.getElementById('logo').focus({ preventScroll: true }); });
  })();

  // ================= MOTION (JS half): headings rise into view whole, the way "One Team." does in Who we are (the
  // paragraphs under them rise word by word, further down), and the hero copy floats away as you leave it =================
  (function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement; root.classList.add('mo');
    // a heading that already arrives with its card or panel keeps doing that; the rest take the same rise as everything else
    document.querySelectorAll('section.block > h2, .about-intro > h2, .about-head, .gp-h, .pm-head > h3').forEach(h => {
      if (h.classList.contains('st-vh') || h.classList.contains('reveal') || h.closest('.reveal')) return;
      h.classList.add('reveal'); observer.observe(h);
    });
    const hero = document.getElementById('hero'); if (!hero) return;
    let hs = null;   // (in the shared pass that follows the scroll, nav.js; written only when it changes)
    followScroll(() => Math.max(0, Math.min(1, scrollY / (hero.offsetHeight * .9))).toFixed(3), v => { if (v !== hs) { hs = v; hero.style.setProperty('--hs', v); } });
  })();

  // ================= OUR WORK: "See how we helped" opens each project in a browser-like window (lib/client/work.js) =================
  initWork();

  // ================= MOTION, SMALLER TEXT (v133, JS half): the paragraphs under the headings rise word by word =================
  (function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('mo');
    const paras = [...document.querySelectorAll('section.block > p:not(.eyebrow):not(.email), .about-intro > p:not(.eyebrow), .who-cell > .who-p, .gp-p, .proof-sub > p')];
    paras.forEach(p => {
      let wi = 0;
      (function walk(node) {
        [...node.childNodes].forEach(n => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach((t, k) => {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
              const w = document.createElement('span'); w.className = 'mo-w'; w.textContent = t; w.style.setProperty('--wi', wi++);
              // punctuation straight after a link or bold word joins that word's mask so it can't wrap on its own
              const prev = k === 0 && n.previousSibling && n.previousSibling.nodeType === 1 ? n.previousSibling : null;
              const host = prev ? (prev.classList.contains('mo-m') ? prev : [...prev.querySelectorAll('.mo-m')].pop()) : null;
              if (host) { host.appendChild(w); return; }
              const m = document.createElement('span'); m.className = 'mo-m'; m.appendChild(w); frag.appendChild(m);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && /^(SPAN|EM|STRONG|B|I|A|SMALL)$/.test(n.tagName)) walk(n);
        });
      })(p);
      p.classList.remove('reveal'); p.classList.add('mo-split', 'mo-small');
    });
    // each paragraph waits its turn in the section
    paras.forEach(p => observer.observe(p));
  })();

  function arriveAt(el) {
    if (!el) return;
    el.classList.remove('arrive'); void el.offsetWidth; el.classList.add('arrive');
    el.addEventListener('animationend', () => el.classList.remove('arrive'), { once: true });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'), id = a && a.getAttribute('href').slice(1);
    if (!id || e.defaultPrevented) return;
    const t = document.getElementById(id); if (!t) return;
    e.preventDefault();
    history.pushState(null, '', '#' + id);
    t.scrollIntoView({ behavior: 'instant', block: 'start' });
    arriveAt(t.closest('section') || t);
  });
}
