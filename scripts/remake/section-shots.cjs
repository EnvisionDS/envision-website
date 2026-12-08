// Screenshots of every homepage section, at three widths in both themes, to compare a rebuilt part before and after.
// Each section is scrolled to the top of the screen (under the nav bar) and the screen is captured. Reduced motion is
// on, so everything that would rise into view is already there; add --motion to see the page as a visitor does.
//   node scripts/remake/section-shots.cjs <tag> [--motion]      (files: _proto/shots/<tag>-<width>-<theme>-<section>.png)
const { chromium } = require('./browser.cjs');
const base = require('./browser.cjs').SITE_URL;
const dir = require('./browser.cjs').shotsDir();
const tag = process.argv[2] || 'shot', motion = process.argv.includes('--motion');

(async () => {
  const browser = await chromium.launch();
  for (const width of [1440, 820, 375]) {
    for (const theme of ['dark', 'light']) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: motion ? 'no-preference' : 'reduce' });
      await ctx.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));   // nothing here can send a form
      await ctx.addInitScript((t) => { try { localStorage.setItem('envision-theme', t); sessionStorage.setItem('envision-skip-intro', '1'); } catch (e) {} }, theme);
      const page = await ctx.newPage();
      await page.goto(base + '/', { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      const ids = await page.evaluate(() => [...document.querySelectorAll('main section[id], body > section[id], section.block')].map((s) => s.id).filter((v, i, a) => v && a.indexOf(v) === i));
      for (const id of ids) {
        await page.evaluate((id) => { const s = document.getElementById(id); window.scrollTo(0, s.getBoundingClientRect().top + scrollY - (id === 'who' ? 0 : 1)); }, id);
        await page.waitForTimeout(motion ? 1600 : 500);
        await page.screenshot({ path: `${dir}${tag}-${width}-${theme}-${id}.png` });
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      console.log(`${width} ${theme}: ${ids.length} sections${overflow ? ', SCROLLS SIDEWAYS' : ''}`);
      await ctx.close();
    }
  }
  await browser.close();
})().catch((e) => { console.error('FAILED', e); process.exit(1); });
