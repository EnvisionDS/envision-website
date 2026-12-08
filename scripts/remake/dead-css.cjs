// Finds, and with --write removes, old style rules that can never apply: their selector needs a class or id that no
// markup renders and no script adds. Conservative on purpose:
//   - a name counts as alive if it appears as a word anywhere in the source that a page can reach (components reached
//     from app/, and every script in lib/), or matches a prefix a script builds names from ('gp-' + x, `s${i}`)
//   - names inside :not() are ignored; selectors using :is(), :where() or :has() are never called dead
//   node scripts/remake/dead-css.cjs [--write] [--names]      (run from the site's folder)
const fs = require('fs'), path = require('path');
const postcss = require(require.resolve('postcss', { paths: [process.cwd()] }));
const write = process.argv.includes('--write'), showNames = process.argv.includes('--names');

// ---- which source files can a page reach? start from app/, follow imports ----
const exts = ['.tsx', '.ts', '.js', '.jsx'];
const resolveImport = (from, spec) => {
  let base = spec.startsWith('@/') ? path.join(process.cwd(), spec.slice(2)) : spec.startsWith('.') ? path.resolve(path.dirname(from), spec) : null;
  if (!base) return null;
  for (const c of [base, ...exts.map((e) => base + e), ...exts.map((e) => path.join(base, 'index' + e))]) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  return null;
};
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const reached = new Set(), queue = walk('app').filter((f) => exts.includes(path.extname(f))).map((f) => path.resolve(f));
while (queue.length) {
  const f = queue.pop(); if (reached.has(f)) continue; reached.add(f);
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g)) { const r = resolveImport(f, m[1] || m[2] || m[3]); if (r && exts.includes(path.extname(r))) queue.push(r); }
}
const allSource = [...walk('components'), ...walk('lib'), ...walk('app')].filter((f) => exts.includes(path.extname(f))).map((f) => path.resolve(f));
const orphans = allSource.filter((f) => !reached.has(f));

// ---- every word in reachable source, and the prefixes scripts build names from ----
const words = new Set(), prefixes = new Set();
for (const f of reached) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/[A-Za-z][\w-]*/g)) { words.add(m[0]); for (const part of m[0].split(/(?=[A-Z])/)) words.add(part); }
  for (const m of src.matchAll(/['"`]([A-Za-z][\w-]*?-?)['"`]\s*\+|([A-Za-z][\w-]*-)\$\{|['"`\s]([A-Za-z][\w-]*)\$\{/g)) { const p = m[1] || m[2] || m[3]; if (p && p.length >= 1) prefixes.add(p); }
}
const alive = (name) => words.has(name) || [...prefixes].some((p) => name.startsWith(p) && name.length > p.length && /^[\w-]*$/.test(name.slice(p.length)));

// ---- walk the old stylesheets ----
const strip = (sel) => { let s = sel, prev; do { prev = s; s = s.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, ''); } while (s !== prev); return s; };
const deadNames = {}; let removed = 0, trimmed = 0, total = 0;
const perFile = {};
for (const file of fs.readdirSync('styles').filter((f) => f.endsWith('.css') && /@layer legacy/.test(fs.readFileSync(path.join('styles', f), 'utf8'))).sort()) {
  const full = path.join('styles', file);
  const rootNode = postcss.parse(fs.readFileSync(full, 'utf8'), { from: full });
  let touched = false; perFile[file] = { before: 0, removed: 0 };
  rootNode.walkRules((rule) => {
    if (rule.parent && rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    total++; perFile[file].before++;
    const isDead = (sel) => {
      if (/:(is|where|has)\(/.test(sel)) return false;
      const ns = [...strip(sel).matchAll(/[.#]([A-Za-z][\w-]*)/g)].map((m) => m[1]);
      const d = ns.filter((n) => !alive(n));
      for (const n of d) deadNames[n] = (deadNames[n] || 0) + 1;
      return d.length > 0;
    };
    const sels = rule.selectors, dead = sels.filter(isDead);
    if (!dead.length) return;
    if (dead.length === sels.length) { rule.remove(); removed++; perFile[file].removed++; } else { rule.selectors = sels.filter((s) => !dead.includes(s)); trimmed++; }
    touched = true;
  });
  let again = true;
  while (again) { again = false; rootNode.walkAtRules((at) => { if (at.nodes && at.nodes.length === 0 && !/keyframes|layer|property|font-face/.test(at.name)) { at.remove(); again = true; touched = true; } }); }
  if (touched && write) fs.writeFileSync(full, rootNode.toString());
}
console.log(`source files a page can reach: ${reached.size}; not reachable: ${orphans.map((f) => path.relative(process.cwd(), f)).join(', ') || 'none'}`);
console.log(`${total} old rules; ${removed} can never apply, ${trimmed} more have a selector that can't${write ? ' (written)' : ' (dry run)'}`);
console.log('per file:', Object.entries(perFile).filter(([, v]) => v.removed).map(([f, v]) => `${f} ${v.removed}/${v.before}`).join(', '));
const list = Object.entries(deadNames).sort((a, b) => b[1] - a[1]);
console.log(`${list.length} names no markup or script uses` + (showNames ? ':\n' + list.map(([n, c]) => `${n}(${c})`).join(' ') : `; top: ${list.slice(0, 60).map(([n, c]) => `${n}(${c})`).join(' ')}`));
