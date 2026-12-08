// Envision: the nav bar's behaviour, the same on every page (components/site/SiteNav.tsx, styles/site-nav.css).
//   1. the bar turns to glass once the page has scrolled
//   2. the light/dark switch (the bar's, and the one in the menu)
//   3. the Services panel: open while the pointer is on Services or the panel, or either has keyboard focus
//   4. the menu behind the menu button, below 960px
//   5. the link for the part of this page you are in is lit while you are in it (the homepage's "Our work")
// It also runs the one pass a frame that everything following the scroll shares (followScroll, below; the homepage's
// scripts use it too).

// ---- one pass a frame for everything that follows the scroll: the bar's own parts here, and the homepage's ----
// Asking where something is (scrollY, a box's size or place) makes the browser bring its styles and layout up to date
// first, if anything has changed them since. So in each frame every part reads first, and only then does any part
// write: the page is brought up to date for the reads once, instead of again after each part's writes.
var jobs = [], ticking = false;
function pass() {
  ticking = false;
  var seen = jobs.map(function (j) { return j.read(); });
  jobs.forEach(function (j, i) { j.write(seen[i]); });
}
// read() measures and returns what write() needs; write(seen) changes the page. Both run once now, then once a frame
// while the page scrolls.
export function followScroll(read, write) {
  if (!jobs.length) addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(pass); } }, { passive: true });
  jobs.push({ read: read, write: write });
  write(read());
}

export function initNav() {
  var nav = document.querySelector('[data-nav]'); if (!nav) return;
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 1. scrolled ----
  var glass = null;
  followScroll(function () { return scrollY > 8; }, function (on) { if (on !== glass) { glass = on; nav.toggleAttribute('data-scrolled', on); } });

  // ---- 2. light / dark: saved, and read back before the first paint by the root layout ----
  var toggles = [].slice.call(nav.querySelectorAll('[data-theme-toggle]'));
  function label() {
    var text = root.dataset.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    toggles.forEach(function (b) {
      var words = b.querySelector('[data-theme-label]');
      if (words) words.textContent = text; else { b.setAttribute('aria-label', text); b.title = text; }
    });
  }
  function apply(light) {
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    label();
    try { localStorage.setItem('envision-theme', light ? 'light' : 'dark'); } catch (e) {}
  }
  label();
  toggles.forEach(function (b) {
    b.addEventListener('click', function () {
      var light = root.dataset.theme !== 'light';
      if (!document.startViewTransition || reduce) { apply(light); return; }
      // the new theme opens out from the button in a circle
      var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      var vt = document.startViewTransition(function () { apply(light); });
      vt.ready.then(function () {
        root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + far + 'px at ' + x + 'px ' + y + 'px)'] },
                     { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
      });
    });
  });

  // ---- 3. the Services panel (screens with a pointer; on touch screens Services goes straight to its page) ----
  var link = nav.querySelector('[data-nav-services]'), panel = nav.querySelector('[data-nav-panel]');
  if (link && panel && !matchMedia('(hover: none)').matches) {
    var timer = 0;
    link.setAttribute('aria-haspopup', 'true'); link.setAttribute('aria-expanded', 'false'); link.setAttribute('aria-controls', panel.id);
    var setPanel = function (open) { nav.toggleAttribute('data-panel-open', open); link.setAttribute('aria-expanded', open); };
    var openPanel = function () { clearTimeout(timer); setPanel(true); };
    var closePanel = function () { clearTimeout(timer); timer = setTimeout(function () { setPanel(false); }, 180); };
    [link, panel].forEach(function (el) { el.addEventListener('pointerenter', openPanel); el.addEventListener('pointerleave', closePanel); });
    var quiet = false;   // true while Escape hands the focus back to Services, so that focus doesn't open the panel again
    link.addEventListener('focus', function () { if (!quiet) openPanel(); }); panel.addEventListener('focusin', openPanel);
    panel.addEventListener('focusout', function (e) { if (!panel.contains(e.relatedTarget) && e.relatedTarget !== link) closePanel(); });
    link.addEventListener('blur', function (e) { if (!panel.contains(e.relatedTarget)) closePanel(); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) { clearTimeout(timer); setPanel(false); } });
    // on the keyboard, the down arrow on Services steps into the panel (Tab carries on along the bar)
    link.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown') return;
      var first = panel.querySelector('a'); if (!first) return;
      e.preventDefault(); openPanel(); first.focus();
    });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.hasAttribute('data-panel-open')) { clearTimeout(timer); setPanel(false); quiet = true; link.focus(); quiet = false; } });
  }

  // ---- 4. the menu ----
  var btn = nav.querySelector('[data-nav-menu-btn]'), sheet = nav.querySelector('[data-nav-sheet]');
  if (btn && sheet) {
    var setMenu = function (open) {
      sheet.hidden = !open;
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      root.toggleAttribute('data-menu-open', open);
    };
    btn.addEventListener('click', function () { setMenu(sheet.hidden); });
    // picking a link closes the menu, a moment later: the homepage's pop-up and its jumps to a section read the
    // link's place on screen as they start, and need it still there
    var closeSoon = function () { setTimeout(function () { setMenu(false); }, 0); };
    sheet.addEventListener('click', function (e) { if (e.target.closest('a')) closeSoon(); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); btn.focus(); } });
    // the call button sits beside the menu button: picking it also closes the menu
    nav.querySelector('.site-nav__actions').addEventListener('click', function (e) { if (e.target.closest('a') && !sheet.hidden) closeSoon(); });
    // wide enough for the links again: the menu closes itself
    matchMedia('(min-width: 960px)').addEventListener('change', function (e) { if (e.matches && !sheet.hidden) setMenu(false); });
  }

  // ---- 5. the part of this page you are in ----
  // A link to a part of this page takes over the moment that part's top slides under the bar, which is also where a
  // click on it lands, and gives it up once the part's foot has slid under the bar too, or the visitor scrolls back
  // above it.
  var here = [].slice.call(nav.querySelectorAll('.site-nav__link[href^="#"], .site-nav__row[href^="#"]'))
    .map(function (a) { return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) }; })
    .filter(function (p) { return p.el; });
  if (here.length) {
    var where = function () {
      var line = nav.offsetHeight + 2;
      return here.map(function (p) { var r = p.el.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
    };
    var mark = function (inside) {
      here.forEach(function (p, i) {
        if (inside[i] === p.lit) return;
        p.lit = inside[i];
        if (p.lit) p.a.setAttribute('aria-current', 'true'); else p.a.removeAttribute('aria-current');
      });
    };
    followScroll(where, mark);
    addEventListener('resize', function () { mark(where()); });
  }
}
