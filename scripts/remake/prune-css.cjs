// Removes old style rules for markup that has been rebuilt, from the old stylesheets (the ones wrapped in
// "@layer legacy"). A rule goes only when every one of its selectors matches; a rule shared with other selectors
// keeps those. Without --write it only reports what it would do.
//
//   node scripts/remake/prune-css.cjs '<regex>' ['<regex>' ...] [--keep '<regex>'] [--in '<regex>'] [--write]
//
// Each regex is tested against one selector at a time. Anchor class names so ".pm" does not also match ".pm-row":
//   node scripts/remake/prune-css.cjs '\.pm-[\w-]+' '\.promise(?![\w-])' '#promise(?![\w-])'
// --keep protects selectors that match it (for a name that is also used by a part not yet rebuilt).
// --in limits the run to the stylesheets whose file name matches (for a rule written the same way in two pages' sheets).
const fs = require('fs'), path = require('path');
const postcss = require(require.resolve('postcss', { paths: [process.cwd()] }));

const args = process.argv.slice(2), write = args.includes('--write');
const keep = [], dead = [], only = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--write') continue;
  if (args[i] === '--keep') { keep.push(new RegExp(args[++i])); continue; }
  if (args[i] === '--in') { only.push(new RegExp(args[++i])); continue; }
  dead.push(new RegExp(args[i]));
}
if (!dead.length) { console.error("usage: prune-css.cjs '<regex>' ['<regex>' ...] [--keep '<regex>'] [--in '<regex>'] [--write]"); process.exit(1); }
const isDead = (sel) => !keep.some((re) => re.test(sel)) && dead.some((re) => re.test(sel));

let removed = 0, trimmed = 0;
for (const file of fs.readdirSync('styles').filter((f) => f.endsWith('.css')).sort()) {
  const full = path.join('styles', file), css = fs.readFileSync(full, 'utf8');
  if (!/@layer legacy/.test(css)) continue;   // the remake's own stylesheets are never pruned
  if (only.length && !only.some((re) => re.test(file))) continue;
  const root = postcss.parse(css, { from: full });
  let touched = false;
  root.walkRules((rule) => {
    if (rule.parent && rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    const sels = rule.selectors, gone = sels.filter(isDead);
    if (!gone.length) return;
    const where = `${file}:${rule.source.start.line}`;
    if (gone.length === sels.length) { console.log(`REMOVE ${where}  ${rule.selector.replace(/\s+/g, ' ').slice(0, 160)}`); rule.remove(); removed++; }
    else { console.log(`TRIM   ${where}  drop [${gone.join(' | ').replace(/\s+/g, ' ').slice(0, 110)}]  keep [${sels.filter((s) => !isDead(s)).join(' | ').replace(/\s+/g, ' ').slice(0, 90)}]`); rule.selectors = sels.filter((s) => !isDead(s)); trimmed++; }
    touched = true;
  });
  // a media query left with nothing in it goes too (the legacy layer itself stays)
  let again = true;
  while (again) { again = false; root.walkAtRules((at) => { if (at.nodes && at.nodes.length === 0 && !/keyframes|layer|property|font-face/.test(at.name)) { at.remove(); again = true; touched = true; } }); }
  if (touched && write) fs.writeFileSync(full, root.toString());
}
console.log(`\n${removed} rules removed, ${trimmed} trimmed${write ? ' (written)' : ' (dry run: add --write to apply)'}`);
