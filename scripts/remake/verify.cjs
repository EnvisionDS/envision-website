// Behaviour checks for the nav bar and the homepage's first screen, against a running server (SITE_URL names it; the
// default is http://localhost:3211). Prints PASS or FAIL per check and a count at the end; exits 1 when one fails.
const { chromium, LAUNCH } = require('./browser.cjs');
const dir = require('./browser.cjs').shotsDir();
const base = require('./browser.cjs').SITE_URL;
const results = [];
const check = (name, ok, detail = '') => { results.push((ok ? 'PASS  ' : 'FAIL  ') + name + (detail ? '  [' + detail + ']' : '')); };

(async () => {
  const browser = await chromium.launch(LAUNCH);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await ctx.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));   // nothing here can send a form
  const page = await ctx.newPage();
  const bad = [];
  // a failed request counts, except Vercel's own scripts (/_vercel/…, the analytics): they exist only on the deployed site
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('/_vercel/')) bad.push(r.status() + ' ' + r.url().replace(base, '')); });
  page.on('pageerror', (e) => bad.push('PAGEERROR ' + page.url().replace(base, '') + ' ' + String(e).slice(0, 160)));
  const go = async (path, wait = 1500) => { await page.goto(base + path, { waitUntil: 'load' }); await page.waitForTimeout(wait); };

  // ---- every page type renders the one nav bar, in the same place ----
  const pages = ['/about', '/services', '/services/website-design-and-development', '/location-strategy', '/blog', '/blog/google-business-profile-basics', '/contact', '/privacy-policy', '/terms-and-conditions'];
  const spots = {};
  for (const p of pages) {
    await go(p, 900);
    spots[p] = await page.evaluate(() => {
      const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)].join(','); };
      return { navs: document.querySelectorAll('[data-nav]').length, old: document.querySelectorAll('.top, .nav-links, #topLinks, .nav-drop').length, logo: r('.site-nav__logo'), cta: r('.site-nav__cta'), bar: r('.site-nav'), overflow: document.documentElement.scrollWidth > innerWidth, current: [...document.querySelectorAll('.site-nav__link[aria-current]')].map((a) => a.textContent.trim() + '=' + a.getAttribute('aria-current')).join('|') };
    });
  }
  await go('/', 7500);
  spots['/'] = await page.evaluate(() => {
    const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)].join(','); };
    return { navs: document.querySelectorAll('[data-nav]').length, old: document.querySelectorAll('.top, .nav-links, #topLinks, .nav-drop').length, logo: r('.site-nav__logo'), cta: r('.site-nav__cta'), bar: r('.site-nav'), overflow: document.documentElement.scrollWidth > innerWidth, current: '', waiting: document.querySelector('#logo').classList.contains('waiting'), introGone: document.querySelector('#intro').classList.contains('gone') };
  });
  const logos = new Set(Object.values(spots).map((s) => s.logo)), ctas = new Set(Object.values(spots).map((s) => s.cta)), bars = new Set(Object.values(spots).map((s) => s.bar));
  check('one nav bar on each of ' + Object.keys(spots).length + ' pages, no old nav markup', Object.values(spots).every((s) => s.navs === 1 && s.old === 0));
  check('wordmark in the same place on every page', logos.size === 1, [...logos].join(' / '));
  check('call button in the same place on every page', ctas.size === 1, [...ctas].join(' / '));
  check('bar the same size on every page', bars.size === 1, [...bars].join(' / '));
  check('no page scrolls sideways at 1440', Object.values(spots).every((s) => !s.overflow));
  check('current page lit: about, services, a service, blog, a post', spots['/about'].current === 'About us=page' && spots['/services'].current === 'Services=page' && spots['/services/website-design-and-development'].current === 'Services=true' && spots['/blog'].current === 'Blogs=page' && spots['/blog/google-business-profile-basics'].current === 'Blogs=true', JSON.stringify([spots['/about'].current, spots['/services'].current, spots['/services/website-design-and-development'].current, spots['/blog'].current, spots['/blog/google-business-profile-basics'].current]));
  check('homepage: the intro lands and shows the wordmark', spots['/'].waiting === false && spots['/'].introGone === true);

  // ---- homepage first screen: the remake's values win over the old stylesheets ----
  const hero = await page.evaluate(() => { const t = getComputedStyle(document.querySelector('.home-hero__title')); return { ratio: (parseFloat(t.letterSpacing) / parseFloat(t.fontSize)).toFixed(3), lead: getComputedStyle(document.querySelector('.home-hero__lead')).color, svc: getComputedStyle(document.querySelector('.home-hero__services')).color }; });
  check('homepage headline uses its own letter spacing (-0.02em)', hero.ratio === '-0.020', JSON.stringify(hero));
  check('homepage first screen text uses the named colours', hero.lead === 'rgb(179, 194, 211)' && hero.svc === 'rgb(91, 155, 230)', JSON.stringify(hero));
  await page.focus('.home-hero__actions .button');
  const ring = await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; const el = document.querySelector('.home-hero__actions .button'); el.focus(); const c = getComputedStyle(el).outlineColor; delete document.documentElement.dataset.theme; return c; });
  check('light mode: a focused button shows the remake\'s focus ring colour', ring === 'rgb(34, 117, 204)', ring);

  // ---- homepage: Our work lights when its section is reached; the call button opens the pop-up ----
  await page.evaluate(() => document.getElementById('work').scrollIntoView()); await page.waitForTimeout(900);
  check('homepage: "Our work" is lit inside its section', await page.evaluate(() => document.querySelector('.site-nav__link[href="#work"]').getAttribute('aria-current') === 'true'));
  check('homepage: bar turns to glass once scrolled', await page.evaluate(() => document.querySelector('[data-nav]').hasAttribute('data-scrolled')));
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(700);
  await page.evaluate(() => document.getElementById('faq').scrollIntoView()); await page.waitForTimeout(900);
  check('homepage: "Our work" is not lit once its section is passed', await page.evaluate(() => !document.querySelector('.site-nav__link[href="#work"]').hasAttribute('aria-current')));
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(700);
  check('homepage: "Our work" is not lit at the top', await page.evaluate(() => !document.querySelector('.site-nav__link[href="#work"]').hasAttribute('aria-current')));
  await page.click('.site-nav__cta'); await page.waitForTimeout(1800);
  const modal = await page.evaluate(() => { const m = document.getElementById('modal'); return { url: location.pathname, shown: !!m && getComputedStyle(m).display !== 'none' && getComputedStyle(m).visibility !== 'hidden' }; });
  check('homepage: the call button opens the contact pop-up', modal.url === '/contact' && modal.shown, JSON.stringify(modal));
  await page.screenshot({ path: dir + '30-home-1440-popup.png' });
  await page.keyboard.press('Escape'); await page.waitForTimeout(700);

  // ---- the Services panel: hover across the gap, keyboard, Escape ----
  await go('/about');
  const link = await page.locator('[data-nav-services]').boundingBox();
  await page.mouse.move(link.x + link.width / 2, link.y + link.height / 2); await page.waitForTimeout(350);
  check('panel opens on hover', await page.evaluate(() => document.querySelector('[data-nav]').hasAttribute('data-panel-open')));
  // travel slowly straight down from the link into the panel (slower than the 180ms close delay)
  for (let y = link.y + link.height / 2; y <= 200; y += 6) { await page.mouse.move(link.x + link.width / 2, y); await page.waitForTimeout(60); }
  await page.waitForTimeout(400);
  check('panel stays open while the pointer travels down into it', await page.evaluate(() => document.querySelector('[data-nav]').hasAttribute('data-panel-open')));
  await page.mouse.move(700, 860); await page.waitForTimeout(500);
  check('panel closes when the pointer leaves', await page.evaluate(() => !document.querySelector('[data-nav]').hasAttribute('data-panel-open')));
  await page.focus('[data-nav-services]'); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(300);
  check('keyboard: down arrow on Services moves into the panel', await page.evaluate(() => !!document.activeElement.closest('[data-nav-panel]')));
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  check('keyboard: Escape closes the panel and returns to Services', await page.evaluate(() => !document.querySelector('[data-nav]').hasAttribute('data-panel-open') && document.activeElement.hasAttribute('data-nav-services')));

  // ---- the light/dark switch: saved, and kept on the next page ----
  await page.click('.site-nav__actions [data-theme-toggle]'); await page.waitForTimeout(1100);
  const t1 = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, saved: localStorage.getItem('envision-theme'), label: document.querySelector('.site-nav__actions [data-theme-toggle]').getAttribute('aria-label') }));
  check('switch turns light mode on, saves it, and relabels itself', t1.theme === 'light' && t1.saved === 'light' && t1.label === 'Switch to dark mode', JSON.stringify(t1));
  await go('/services');
  check('light mode is kept on the next page', await page.evaluate(() => document.documentElement.dataset.theme === 'light'));
  await page.screenshot({ path: dir + '31-services-1440-light.png', clip: { x: 0, y: 0, width: 1440, height: 420 } });
  await page.click('.site-nav__actions [data-theme-toggle]'); await page.waitForTimeout(1100);
  check('switch turns dark mode back on', await page.evaluate(() => !document.documentElement.dataset.theme && localStorage.getItem('envision-theme') === 'dark'));

  // ---- phone: 375 wide ----
  await page.setViewportSize({ width: 375, height: 760 });
  const phone = {};
  for (const p of ['/services/website-design-and-development', '/contact', '/blog']) {
    await go(p, 900);
    phone[p] = await page.evaluate(() => ({ menuBtn: getComputedStyle(document.querySelector('[data-nav-menu-btn]')).display !== 'none', overflow: document.documentElement.scrollWidth > innerWidth, btn: document.querySelector('[data-nav-menu-btn]').getBoundingClientRect().width, cta: document.querySelector('.site-nav__cta').getBoundingClientRect().height }));
  }
  check('phone: menu button on every inner page, 44px targets, no sideways scroll', Object.values(phone).every((s) => s.menuBtn && !s.overflow && s.btn >= 44 && s.cta >= 44), JSON.stringify(phone));
  // the case the first round of checks missed: open the menu after scrolling down the page
  for (const p of ['/about', '/services/website-design-and-development']) {
    await go(p, 900);
    await page.evaluate(() => window.scrollTo(0, 1200)); await page.waitForTimeout(500);
    await page.click('[data-nav-menu-btn]'); await page.waitForTimeout(400);
    const open = await page.evaluate(() => ({ bar: Math.round(document.querySelector('[data-nav]').getBoundingClientRect().top), sheet: Math.round(document.querySelector('[data-nav-sheet]').getBoundingClientRect().top), sheetBottom: Math.round(document.querySelector('[data-nav-sheet]').getBoundingClientRect().bottom), vh: innerHeight, y: Math.round(scrollY) }));
    await page.mouse.move(180, 400); await page.mouse.wheel(0, 500); await page.waitForTimeout(400);
    const wheeled = await page.evaluate(() => Math.round(scrollY));
    if (p === '/about') await page.screenshot({ path: dir + '37-about-375-menu-after-scrolling.png' });
    await page.click('[data-nav-menu-btn]'); await page.waitForTimeout(400);
    const closed = await page.evaluate(() => ({ bar: Math.round(document.querySelector('[data-nav]').getBoundingClientRect().top), y: Math.round(scrollY), hidden: document.querySelector('[data-nav-sheet]').hidden }));
    check('phone ' + p + ': menu opened after scrolling keeps the bar and menu on screen', open.bar === 0 && open.sheet === 64 && open.sheetBottom === open.vh, JSON.stringify(open));
    check('phone ' + p + ': the page behind the open menu does not scroll, and is where it was after closing', wheeled === open.y && closed.y === open.y && closed.bar === 0 && closed.hidden, JSON.stringify({ wheeled, closed }));
  }
  await go('/blog', 900);
  await page.screenshot({ path: dir + '32-blog-375-top.png' });
  await page.click('[data-nav-menu-btn]'); await page.waitForTimeout(350);
  await page.click('.site-nav__fold > summary'); await page.waitForTimeout(250);
  await page.click('.site-nav__fold-group > summary'); await page.waitForTimeout(250);
  await page.click('.site-nav__fold-group .site-nav__service'); await page.waitForTimeout(1500);
  check('phone: a service picked from the menu opens its page', await page.evaluate(() => location.pathname.startsWith('/services/')), await page.evaluate(() => location.pathname));
  await go('/', 7500);
  await page.screenshot({ path: dir + '33-home-375-top.png' });
  await page.click('[data-nav-menu-btn]'); await page.waitForTimeout(350);
  await page.click('.site-nav__row[href="#work"]'); await page.waitForTimeout(1200);
  const afterWork = await page.evaluate(() => ({ closed: document.querySelector('[data-nav-sheet]').hidden, unlocked: !document.documentElement.hasAttribute('data-menu-open'), top: Math.round(document.getElementById('work').getBoundingClientRect().top) }));
  check('phone homepage: "Our work" in the menu closes it and goes to the section', afterWork.closed && afterWork.unlocked && afterWork.top < 120 && afterWork.top > -40, JSON.stringify(afterWork));
  await page.setViewportSize({ width: 375, height: 760 });
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
  await page.click('[data-nav-menu-btn]'); await page.waitForTimeout(300);
  await page.click('.site-nav__sheet [data-theme-toggle]'); await page.waitForTimeout(1100);
  check('phone: the switch in the menu changes the theme and its own words', await page.evaluate(() => document.documentElement.dataset.theme === 'light' && document.querySelector('[data-theme-label]').textContent === 'Switch to dark mode'));
  await page.screenshot({ path: dir + '34-home-375-light-menu.png' });
  await page.click('.site-nav__sheet [data-theme-toggle]'); await page.waitForTimeout(1100);
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  await page.screenshot({ path: dir + '35-home-375-dark-top-after.png' });

  // ---- tablet 820: homepage first screen ----
  await page.setViewportSize({ width: 820, height: 1100 });
  await go('/', 7500); await page.screenshot({ path: dir + '36-home-820-dark.png' });

  check('no script error and no failed request on any page opened', bad.length === 0, [...new Set(bad)].join(' | '));
  console.log(results.join('\n'));
  await browser.close();
  const failed = results.filter((r) => r.startsWith('FAIL')).length;
  console.log(`\nPASS: ${results.length - failed}  FAIL: ${failed}`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log(results.join('\n')); console.error('SCRIPT FAILED', e); process.exit(1); });
