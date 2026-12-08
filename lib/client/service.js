// Envision service pages: the torch, beams on cards, the lens, reveals, and a quiet return home.
import { slot } from './sequence';
import { initSculpture } from './sculpture';
import { initIcon3D } from './icon3d';

export function initServicePage() {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;

  // going back to the home page (by a link or the browser's back button) skips its opening animation
  try { sessionStorage.setItem('envision-skip-intro', '1'); } catch (e) {}

  // the torch, and a beam inside each card
  var torch = document.querySelector('.torch');
  if (!touch && !reduce && torch) {
    addEventListener('pointermove', function (e) { torch.style.setProperty('--mx', e.clientX + 'px'); torch.style.setProperty('--my', e.clientY + 'px'); torch.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', function () { torch.classList.remove('on'); });
  }
  document.querySelectorAll('.beam').forEach(function (el) {
    el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.setProperty('--x', (e.clientX - r.left) + 'px'); el.style.setProperty('--y', (e.clientY - r.top) + 'px'); });
    el.addEventListener('pointerleave', function () { el.style.setProperty('--x', '-999px'); el.style.setProperty('--y', '-999px'); });
  });

  // the staircase of steps (components/services/More.tsx): its line draws itself step by step as it comes into view, the
  // torch lights the step under it, and on touch screens the light climbs the stairs once behind the line
  var stairs = document.querySelector('.stairs');
  if (stairs) {
    var stairSteps = [].slice.call(stairs.querySelectorAll('.stair'));
    stairSteps.forEach(function (a) {
      a.addEventListener('pointermove', function (e) { var r = a.getBoundingClientRect(); a.style.setProperty('--lx', (e.clientX - r.left) + 'px'); a.style.setProperty('--ly', (e.clientY - r.top) + 'px'); });
      a.addEventListener('pointerleave', function () { a.style.setProperty('--lx', '-999px'); a.style.setProperty('--ly', '-999px'); });
    });
    if (reduce || !('IntersectionObserver' in window)) { stairs.classList.add('in'); [].slice.call(stairs.children).forEach(function (li) { li.classList.add('up'); }); }
    else {
      var so = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        so.disconnect(); stairs.classList.add('in');
        if (touch) stairSteps.forEach(function (a, i) { var li = a.parentNode; setTimeout(function () { li.classList.add('lit'); }, 200 + i * 300); setTimeout(function () { li.classList.remove('lit'); }, 900 + i * 300); });
      }, { threshold: .25 });
      so.observe(stairs);
    }
  }

  // steps that follow the scroll (the "How we…" steps and the staircase): a line fills along them as the visitor scrolls
  // through, and each step lights up as the line reaches it; scrolling back up unlights them
  var tracks = [].slice.call(document.querySelectorAll('.steps, .stairs'));
  if (tracks.length && !reduce) {
    root.classList.add('js-sp');
    var spTick = false;
    var spUpdate = function () {
      spTick = false;
      tracks.forEach(function (tr) {
        var r = tr.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3)));
        tr.style.setProperty('--sp', p.toFixed(3));
        var lis = tr.children, n = lis.length;
        for (var i = 0; i < n; i++) lis[i].classList.toggle('up', p >= (i + 0.35) / n);
      });
    };
    addEventListener('scroll', function () { if (!spTick) { spTick = true; requestAnimationFrame(spUpdate); } }, { passive: true });
    addEventListener('resize', spUpdate); spUpdate();
  } else tracks.forEach(function (tr) { [].slice.call(tr.children).forEach(function (li) { li.classList.add('up'); }); });

  // tabs (the questions as tabs, and the switch between two sides): a click or the arrow keys pick one, its panel shows
  document.querySelectorAll('[data-tabs], [data-flip]').forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[role="tab"]'));
    function pick(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (box.hasAttribute('data-flip')) { box.classList.toggle('r', i === 1); box.classList.add('used'); }
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length, j = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % n;
        else if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + n) % n;
        else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
        if (j !== null) { e.preventDefault(); pick(j, true); }
      });
    });
  });

  // things that play once as they come into view (the conversation, the checklist ticking itself)
  var plays = [].slice.call(document.querySelectorAll('[data-play]'));
  if (reduce || !('IntersectionObserver' in window)) plays.forEach(function (el) { el.classList.add('play'); });
  else {
    var po = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { po.unobserve(en.target); en.target.classList.add('play'); } });
    }, { threshold: .3 });
    plays.forEach(function (el) { po.observe(el); });
  }

  initSculpture();
  initIcon3D();

  // the lens follows the torch; on touch screens its light drifts on its own
  var lens = document.querySelector('.lens');
  if (lens && !reduce) {
    if (!touch) addEventListener('pointermove', function (e) { var r = lens.getBoundingClientRect(); lens.style.setProperty('--lx', (e.clientX - r.left) + 'px'); lens.style.setProperty('--ly', (e.clientY - r.top) + 'px'); }, { passive: true });
    else (function drift(t) { var w = lens.offsetWidth; lens.style.setProperty('--lx', (w * (.5 + .3 * Math.sin(t / 1900))) + 'px'); lens.style.setProperty('--ly', (w * (.5 + .25 * Math.sin(t / 1300 + 1))) + 'px'); requestAnimationFrame(drift); })(0);
  }

  // reveal: only things below the first screen start hidden, so the page is complete as it loads
  if (!reduce && 'IntersectionObserver' in window) {
    // on a slow load the page has been on show for a while before this script starts: what is on screen by then (the
    // title, the line under it) stays exactly as it is, never hidden and raised again. A quick load rises as always.
    var late = shownFor() >= 1000;
    root.classList.add('mo');   // motion is on: styles/motion.css hides what will rise into view only once this is set
    // things that arrive together float up one after another
    var io = new IntersectionObserver(function (es) {
      es.filter(function (en) { return en.isIntersecting; })
        .sort(function (a, b) { return (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left); })
        .forEach(function (en) {
          var el = en.target; io.unobserve(el);
          if (el.classList.contains('mo-small')) {       // a page title's line keeps its timing; below the hero, each waits its turn
            var hero = el.closest('.hero, .ag-hero'), withHead = hero && hero.querySelector('h1.mo-split');
            el.style.setProperty('--mb', hero ? (withHead ? '260ms' : '100ms') : slot(el, 420) + 'ms'); el.classList.add('mo-in');
          } else if (el.classList.contains('mo-split')) {
            if (!el.closest('.hero, .ag-hero')) el.style.setProperty('--hb', slot(el, 460) + 'ms');
            el.classList.add('mo-in');
          } else { el.style.setProperty('--rd', slot(el) + 'ms'); el.classList.add('in'); el.classList.remove('pre'); }
        });
    }, { rootMargin: '0px 0px -12% 0px' });
    // a title or paragraph split into words: on a slow load, one already on screen is shown in place at once (.mo-now
    // takes away the rise); every other one rises as it comes into view
    var settle = function (els) {
      var now = late ? els.filter(function (el) { return el.getBoundingClientRect().top < innerHeight; }) : [];
      els.forEach(function (el) { if (now.indexOf(el) > -1) el.classList.add('mo-in', 'mo-now'); else io.observe(el); });
    };
    // below the hero, a section's opening comes in piece by piece, the way Who we are does on the home page: its label,
    // then its heading rising whole, then the line under it word by word (so the heading, label and the rest each get
    // their own reveal instead of arriving as one block)
    [].slice.call(document.querySelectorAll('.sec-head.rv, .cta.rv')).forEach(function (box) {
      if (box.closest('.hero, .ag-hero')) return;
      box.classList.remove('rv');
      [].slice.call(box.children).forEach(function (c) { if (!(c.tagName === 'P' && !c.classList.contains('label') && !c.classList.contains('contact-line'))) c.classList.add('rv'); });
    });
    // the page title in the hero (on every page the same): split into words that rise from behind a mask as they arrive
    var heads = [].slice.call(document.querySelectorAll('.hero h1, .ag-hero h1'));
    heads.forEach(function (h) {
      var i = 0;
      (function walk(node) { [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 1 && /^(SPAN|EM|STRONG|B|I)$/.test(n.tagName)) { walk(n); return; }
        if (n.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (p) {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          var m = document.createElement('span'), w = document.createElement('span');
          m.className = 'mo-m'; w.className = 'mo-w'; w.textContent = p; w.style.setProperty('--wi', i++); m.appendChild(w); frag.appendChild(m);
        });
        n.replaceWith(frag);
      }); })(h);
      h.classList.add('mo-split');
    });
    settle(heads);
    // the smaller text: paragraphs rise word by word, each waiting its turn in the section (a page title's line waits for the title).
    // .wr marks any other paragraph that should do the same (the About page uses it)
    var paras = [].slice.call(document.querySelectorAll('.lede, .prose p, .fit-t, .sec-head > p:not(.label), .cta > p:not(.contact-line):not(.label), .wr'));
    paras.forEach(function (p) {
      var i = 0;
      (function walk(node) {
        [].slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 1 && /^(SPAN|EM|STRONG|B|I|A)$/.test(n.tagName)) { walk(n); return; }
          if (n.nodeType !== 3) return;
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t, k) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            var w = document.createElement('span'); w.className = 'mo-w'; w.textContent = t; w.style.setProperty('--wi', i++);
            var prev = k === 0 && n.previousSibling && n.previousSibling.nodeType === 1 ? n.previousSibling : null;
            var host = prev ? (prev.classList.contains('mo-m') ? prev : [].slice.call(prev.querySelectorAll('.mo-m')).pop()) : null;
            if (host) { host.appendChild(w); return; }
            var m = document.createElement('span'); m.className = 'mo-m'; m.appendChild(w); frag.appendChild(m);
          });
          n.replaceWith(frag);
        });
      })(p);
      p.classList.add('mo-split', 'mo-small');
    });
    settle(paras);
    document.querySelectorAll('.rv').forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); } });
  }
}

// How long the page has been on show, in milliseconds: since the browser's own record of its first contentful paint.
// A browser that keeps paint records but has none yet has shown nothing (0); one that keeps none at all is counted from
// when the page's HTML arrived.
function shownFor() {
  var p = window.performance;
  if (!p || !p.now) return 0;
  var fcp = p.getEntriesByName ? p.getEntriesByName('first-contentful-paint')[0] : null;
  if (fcp) return p.now() - fcp.startTime;
  var types = window.PerformanceObserver && PerformanceObserver.supportedEntryTypes;
  if (types && types.indexOf('paint') > -1) return 0;
  var nav = p.getEntriesByType ? p.getEntriesByType('navigation')[0] : null;
  return nav && nav.responseEnd ? p.now() - nav.responseEnd : 0;
}
