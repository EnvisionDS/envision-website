// Finds a Playwright that can run on this machine, for the remake's checking scripts (verify, styles-snapshot).
// The repo does not depend on Playwright. This looks for a copy npx has already cached (~/.npm/_npx) whose Chromium
// build is in Playwright's browser cache, newest first. Set PLAYWRIGHT_CORE to a playwright-core folder to choose one.
const fs = require('fs'), os = require('os'), path = require('path');

function find() {
  if (process.env.PLAYWRIGHT_CORE) return process.env.PLAYWRIGHT_CORE;
  const npx = path.join(os.homedir(), '.npm', '_npx');
  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(os.homedir(), process.platform === 'darwin' ? 'Library/Caches/ms-playwright' : '.cache/ms-playwright');
  const found = [];
  for (const d of fs.existsSync(npx) ? fs.readdirSync(npx) : []) {
    const dir = path.join(npx, d, 'node_modules', 'playwright-core');
    try {
      const rev = JSON.parse(fs.readFileSync(path.join(dir, 'browsers.json'), 'utf8')).browsers.find((b) => b.name === 'chromium').revision;
      if (fs.existsSync(path.join(cache, 'chromium-' + rev)) || fs.existsSync(path.join(cache, 'chromium_headless_shell-' + rev))) found.push({ dir, rev: Number(rev) });
    } catch (e) {}
  }
  found.sort((a, b) => b.rev - a.rev);
  if (!found.length) throw new Error('No usable Playwright found. Run "npx playwright install chromium" once, or set PLAYWRIGHT_CORE.');
  return found[0].dir;
}

module.exports = require(find());
module.exports.SITE_URL = process.env.SITE_URL || 'http://localhost:3211';
// How the behaviour checks (verify, verify-pages) start the browser: on a Mac, with the pages' 3D drawn on the graphics
// chip, as a visitor's device draws it. Left to itself a headless Chromium draws WebGL on the processor, which takes
// every core and many seconds a scene, so on a machine that is busy with anything else a page's first screen could
// take longer to arrive than the checks wait, and they failed on timing alone (the same build passing and failing by
// turns). What is checked, and how long each check waits, is the same either way. CHECKS_SOFTWARE_3D=1 goes back to
// drawing on the processor; other systems are left as they were.
module.exports.LAUNCH = { args: process.platform === 'darwin' && !process.env.CHECKS_SOFTWARE_3D ? ['--use-angle=metal'] : [] };
// where screenshots go: the repo's ignored working folder, unless SHOTS_DIR says otherwise
module.exports.shotsDir = () => { const d = process.env.SHOTS_DIR || path.join(process.cwd(), '_proto', 'shots'); fs.mkdirSync(d, { recursive: true }); return d + path.sep; };
