// Behaviour checks on every page but the homepage: the shared first screen (the title rising word by word, the 3D
// scene, the 3D icon, its words in line with the nav bar's wordmark), the reveals as the page scrolls, the closing call,
// and on a phone no sideways scroll and 44px touch targets. Prints PASS or FAIL per check and a count at the end.
//   node scripts/remake/verify-pages.cjs            (SITE_URL names the server; the default is http://localhost:3211)
// Every request that is not a GET is blocked, so no form can send anything.
const b = require('./browser.cjs');
const { chromium } = b, base = b.SITE_URL;

const PAGES = [
  { name: 'services', path: '/services', icon: false, closing: true },
  { name: 'service', path: '/services/website-design-and-development', icon: true, closing: true },
  { name: 'service-steps', path: '/services/website-development', icon: true, closing: true },   // a service with the plain steps list
  { name: 'location', path: '/location-strategy', icon: true, closing: true },
  { name: 'about', path: '/about', icon: false, closing: true },
  { name: 'blog', path: '/blog', icon: false, closing: true },
  { name: 'post', path: '/blog/google-business-profile-basics', icon: true, closing: true },
  { name: 'legal', path: '/privacy-policy', icon: false, closing: false },
  { name: 'terms', path: '/terms-and-conditions', icon: false, closing: false },
];
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) { pass++; console.log('PASS  ' + msg); } else { fail++; console.log('FAIL  ' + msg + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); } };

(async () => {
  const browser = await chromium.launch(b.LAUNCH);
  for (const pg of PAGES) {
    // ---- desktop, motion on
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
    await page.goto(base + pg.path, { waitUntil: 'load' });
    // wait for the first screen to finish arriving (the title's words, the line under it, the scene, the icon), for up
    // to 8 seconds, then read it. How long the words take depends on the length of the line and on the machine, so a
    // fixed wait failed now and then; what is checked below is unchanged: everything must have arrived.
    await page.waitForFunction(() => {
      const q = (s) => document.querySelector(s), vis = (el) => Number(getComputedStyle(el).opacity) > 0.99;
      const h1 = q('.page-hero__title'), lead = q('.page-hero__lead'), words = h1 ? [...h1.querySelectorAll('.mo-w')] : [];
      return words.length > 0 && words.every((w) => vis(w) && getComputedStyle(w).translate === 'none') && !!lead && [...lead.querySelectorAll('.mo-w')].every(vis)
        && !!q('.page-hero > .g-stage.ready') && (!q('.icon-frame__card') || !!q('.icon-frame__card.ready canvas'));
    }, null, { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(400);
    const top = await page.evaluate(() => {
      const q = (s) => document.querySelector(s), vis = (el) => el && Number(getComputedStyle(el).opacity) > 0.99;
      const h1 = q('.page-hero__title'), lead = q('.page-hero__lead'), words = h1 ? [...h1.querySelectorAll('.mo-w')] : [];
      const mark = q('.site-nav__word');
      const copy = q('.page-hero__copy'), nav = q('.site-nav');
      const navInner = nav && nav.querySelector('.shell, .site-nav__inner, div');
      return {
        mo: document.documentElement.classList.contains('mo'),
        split: !!h1 && h1.classList.contains('mo-split') && h1.classList.contains('mo-in'),
        words: words.length, wordsShown: words.every((w) => vis(w) && getComputedStyle(w).translate === 'none'),
        leadShown: !!lead && [...lead.querySelectorAll('.mo-w')].every(vis),
        copyLeft: copy ? Math.round(copy.getBoundingClientRect().left) : null,
        crumbsLeft: q('.page-hero__crumbs') ? Math.round(q('.page-hero__crumbs').getBoundingClientRect().left) : null,
        markLeft: mark ? Math.round(mark.getBoundingClientRect().left) : null,
        heroTop: q('.page-hero') ? Math.round(q('.page-hero').getBoundingClientRect().top) : null,
        viewfinder: !!q('.page-hero .viewfinder .viewfinder__text'),
        stageReady: !!q('.page-hero > .g-stage.ready'),
        icon: !!q('.icon-frame__card.ready canvas'),
        oldNames: ['.vf', '.crumbs', '.ctas', '.cta-band', '.ph-hero', '.hero-grid'].filter((s) => q(s)),
      };
    });
    ok(top.mo && top.split && top.words > 0 && top.wordsShown, `${pg.name}: the title is split into words and they have all risen into place`, top);
    ok(top.leadShown, `${pg.name}: the line under the title is shown`, top.leadShown);
    ok(top.copyLeft === 120 && top.crumbsLeft === 120 && top.markLeft === 120, `${pg.name}: the first screen's words start in line with the wordmark (x=120)`, { copy: top.copyLeft, crumbs: top.crumbsLeft, mark: top.markLeft });
    ok(top.heroTop === 0, `${pg.name}: the first screen runs up behind the nav bar`, top.heroTop);
    ok(top.viewfinder && top.oldNames.length === 0, `${pg.name}: the shared label is used and none of the old names are left`, top.oldNames);
    ok(top.stageReady, `${pg.name}: the 3D scene behind the first screen is drawn`, top.stageReady);
    if (pg.icon) ok(top.icon, `${pg.name}: the icon is drawn in 3D`, top.icon);
    // scroll through, slowly, then check nothing that should have arrived is still hidden
    const after = await page.evaluate(async () => {
      const H = document.documentElement.scrollHeight;
      for (let y = 0; y < H; y += 450) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 220)); }
      scrollTo(0, H); await new Promise((r) => setTimeout(r, 1800));
      const vis = (el) => Number(getComputedStyle(el).opacity) > 0.99;
      const hidden = [...document.querySelectorAll('.rv.pre')].length;
      const closing = document.querySelector('.closing');
      const c = closing ? {
        label: vis(closing.querySelector('.section__label')), title: vis(closing.querySelector('.section__title')),
        lead: [...closing.querySelectorAll('.section__lead .mo-w')].every(vis), actions: vis(closing.querySelector('.closing__actions')),
        buttons: closing.querySelectorAll('.closing__actions .button').length,
        centred: Math.abs((closing.querySelector('.section__title').getBoundingClientRect().left + closing.querySelector('.section__title').getBoundingClientRect().right) / 2 - innerWidth / 2) < 2,
        titleSize: getComputedStyle(closing.querySelector('.section__title')).fontSize,
      } : null;
      return { hidden, c, overflow: document.documentElement.scrollWidth > innerWidth };
    });
    ok(after.hidden === 0, `${pg.name}: after scrolling to the foot, nothing is left waiting to appear`, after.hidden);
    if (pg.closing) ok(after.c && after.c.label && after.c.title && after.c.lead && after.c.actions && after.c.buttons === 1 && after.c.centred, `${pg.name}: the closing call is shown, centred, with its button`, after.c);
    ok(errors.length === 0, `${pg.name}: no script errors`, errors);
    await ctx.close();

    // ---- phone, reduced motion: nothing hidden, no sideways scroll, words inside the screen
    const pctx = await browser.newContext({ viewport: { width: 375, height: 800 }, reducedMotion: 'reduce', hasTouch: true, isMobile: true });
    await pctx.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
    const ph = await pctx.newPage();
    await ph.goto(base + pg.path, { waitUntil: 'load' });
    await ph.waitForTimeout(1500);
    const m = await ph.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const h1 = q('.page-hero__title').getBoundingClientRect(), copy = q('.page-hero__copy').getBoundingClientRect();
      const small = [...document.querySelectorAll('.page-hero a, .page-hero button, .closing a')].filter((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height < 43.5; }).map((a) => a.textContent.trim().slice(0, 24) + ' ' + Math.round(a.getBoundingClientRect().height));
      return { overflow: document.documentElement.scrollWidth > innerWidth, h1Right: Math.round(h1.right), copyLeft: Math.round(copy.left), small };
    });
    ok(!m.overflow, `${pg.name} on a phone: the page does not scroll sideways`, m.overflow);
    ok(m.copyLeft === 20 && m.h1Right <= 356, `${pg.name} on a phone: the title sits inside the page column`, m);
    ok(m.small.length === 0, `${pg.name} on a phone: every link and button in the first screen and the closing call is at least 44px tall`, m.small);
    await pctx.close();
  }
  await browser.close();
  console.log(`\nPASS: ${pass}  FAIL: ${fail}`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('SCRIPT FAILED', e); process.exit(1); });
