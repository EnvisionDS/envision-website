// Records the computed look of every element on a set of pages, so two runs can be compared (styles-diff.cjs).
// Used to prove that a change to how the stylesheets are layered changes nothing it shouldn't.
//   node scripts/remake/styles-snapshot.cjs <out.json>
const fs = require('fs');
const { chromium } = require('./browser.cjs');
const base = require('./browser.cjs').SITE_URL;
const out = process.argv[2];
const PAGES = ['/', '/about', '/services', '/services/website-design-and-development', '/location-strategy', '/blog', '/blog/google-business-profile-basics', '/contact', '/privacy-policy'];
// properties that describe the look and are not driven frame by frame by the page's animations
const PROPS = ['color', 'background-color', 'font-family', 'font-size', 'font-weight', 'font-style', 'letter-spacing', 'line-height', 'text-transform', 'text-align', 'text-decoration-line',
  'display', 'position', 'z-index', 'box-sizing', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border-top-width', 'border-top-color', 'border-top-style', 'border-bottom-width', 'border-bottom-color', 'border-left-width', 'border-left-color', 'border-radius',
  'max-width', 'min-height', 'gap', 'flex-direction', 'justify-content', 'align-items', 'grid-template-columns', 'overflow-x', 'overflow-y', 'outline-style', 'outline-color', 'list-style-type', 'white-space', 'cursor'];

(async () => {
  const browser = await chromium.launch();
  const result = {};
  for (const width of [1440, 375]) {
    for (const theme of ['dark', 'light']) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      await ctx.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));   // nothing here can send a form
      await ctx.addInitScript((t) => { try { localStorage.setItem('envision-theme', t); sessionStorage.setItem('envision-skip-intro', '1'); } catch (e) {} }, theme);
      const page = await ctx.newPage();
      for (const p of PAGES) {
        await page.goto(base + p, { waitUntil: 'load' });
        await page.waitForTimeout(1200);
        result[`${width} ${theme} ${p}`] = await page.evaluate((PROPS) => {
          const rows = {};
          const pathOf = (el) => { const parts = []; for (let e = el; e && e !== document.documentElement; e = e.parentElement) { const i = [...e.parentElement.children].indexOf(e); parts.unshift(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ':' + i); } return parts.join('>'); };
          for (const el of document.querySelectorAll('body, body *')) {
            if (el.closest('nextjs-portal, script, style, [data-nextjs-toast]')) continue;
            const cs = getComputedStyle(el);
            rows[pathOf(el)] = PROPS.map((p) => cs.getPropertyValue(p)).join('|');
          }
          return rows;
        }, PROPS);
      }
      await ctx.close();
    }
  }
  fs.writeFileSync(out, JSON.stringify({ props: PROPS, result }));
  console.log('saved', out, Object.keys(result).length, 'page states,', Object.values(result).reduce((n, r) => n + Object.keys(r).length, 0), 'elements');
  await browser.close();
})().catch((e) => { console.error('FAILED', e); process.exit(1); });
