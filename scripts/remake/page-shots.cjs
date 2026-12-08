// Screenshots of every page but the homepage, to compare a rebuilt page before and after.
//   node scripts/remake/page-shots.cjs <tag> [dark|light] [width] [name,name]      (defaults: dark, 1440, every page)
// For each page: its first screen, and the whole page cut into columns on one sheet (a third of real size at 1440).
// Names: services, service (one with the staircase), service-steps (one with the plain steps list), location, about,
// blog, post, contact, legal.
// Files: _proto/shots/<tag>-first-<n>.png (sheets of four first screens), _proto/shots/<tag>-full-<name>.png, and the
// full-size originals in _proto/shots/tmp-<tag>/. Reduced motion is on, so everything that would rise into view is there.
const b = require('./browser.cjs');
const fs = require('fs'), path = require('path');
const { chromium } = b, base = b.SITE_URL, dir = b.shotsDir();
const tag = process.argv[2] || 'inner', theme = process.argv[3] || 'dark', width = Number(process.argv[4] || 1440);
const only = (process.argv[5] || '').split(',').filter(Boolean);

const PAGES = [
  ['services', '/services'],
  ['service', '/services/website-design-and-development'],
  ['service-steps', '/services/website-development'],
  ['location', '/location-strategy'],
  ['about', '/about'],
  ['blog', '/blog'],
  ['post', '/blog/google-business-profile-basics'],
  ['contact', '/contact'],
  ['legal', '/privacy-policy'],
].filter(([n]) => !only.length || only.includes(n));

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await ctx.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));   // nothing here can send a form
  await ctx.addInitScript((t) => { try { localStorage.setItem('envision-theme', t); sessionStorage.setItem('envision-skip-intro', '1'); } catch (e) {} }, theme);
  const tmp = path.join(dir, 'tmp-' + tag); fs.mkdirSync(tmp, { recursive: true });
  const info = [];
  for (const [name, p] of PAGES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)));
    await page.goto(base + p, { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(tmp, `first-${name}.png`) });
    // scroll through so everything that waits to be seen is shown, then back up
    const h = await page.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); return document.documentElement.scrollHeight; });
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(tmp, `full-${name}.png`), fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    info.push({ name, p, h, overflow, errors });
    console.log(`${name} ${p}: ${h}px tall${overflow ? ', SCROLLS SIDEWAYS' : ''}${errors.length ? ', ERRORS: ' + errors.join(' | ') : ''}`);
    await page.close();
  }
  // sheets
  const sheet = await browser.newContext({ viewport: { width: 1600, height: 900 } });
  const sp = await sheet.newPage();
  const firsts = info.map((i) => i.name);
  for (let k = 0; k < firsts.length; k += 4) {
    const group = firsts.slice(k, k + 4);
    const html = `<body style="margin:0;background:#888;display:grid;grid-template-columns:720px 720px;gap:6px;width:1446px">${group.map((n) => `<div style="position:relative"><img src="file://${path.join(tmp, `first-${n}.png`)}" style="width:720px;display:block"><b style="position:absolute;left:0;top:0;background:#ff0;color:#000;font:12px monospace;padding:2px 5px">${n}</b></div>`).join('')}</body>`;
    const f = path.join(tmp, `sheet-first-${k / 4 + 1}.html`); fs.writeFileSync(f, html);
    await sp.goto('file://' + f); await sp.waitForTimeout(300);
    await (await sp.$('body')).screenshot({ path: `${dir}${tag}-first-${k / 4 + 1}.png` });
  }
  const W = width >= 1000 ? 480 : 300, COL = 1500;
  for (const i of info) {
    const scaled = Math.round(i.h * W / width), cols = Math.ceil(scaled / COL);
    const html = `<body style="margin:0;background:#888;display:flex;gap:6px;width:${cols * (W + 6)}px">${Array.from({ length: cols }, (_, c) => `<div style="flex:none;width:${W}px;height:${COL}px;background:#444 url(file://${path.join(tmp, `full-${i.name}.png`)}) 0 ${-c * COL}px / ${W}px auto no-repeat"></div>`).join('')}</body>`;
    const f = path.join(tmp, `sheet-full-${i.name}.html`); fs.writeFileSync(f, html);
    await sp.goto('file://' + f); await sp.waitForTimeout(300);
    await (await sp.$('body')).screenshot({ path: `${dir}${tag}-full-${i.name}.png` });
  }
  await browser.close();
})().catch((e) => { console.error('FAILED', e); process.exit(1); });
