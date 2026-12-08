// Compares two styles-snapshot.cjs files and lists every element whose computed look differs.
//   node scripts/remake/styles-diff.cjs before.json after.json [--by-position]
// An element is matched by its path, which includes its first two class names. When a rebuilt part renames classes, add
// --by-position: elements are then matched by tag, id and place in the page alone, so a renamed element is compared
// with what it was instead of showing as missing.
const fs = require('fs');
const files = process.argv.slice(2).filter((x) => !x.startsWith('--')), byPosition = process.argv.includes('--by-position');
const a = JSON.parse(fs.readFileSync(files[0], 'utf8')), b = JSON.parse(fs.readFileSync(files[1], 'utf8'));
if (byPosition) {
  const bare = (path) => path.split('>').map((seg) => seg.replace(/^([a-z0-9-]+(?:#[^.:]+)?)\.[^:]*(:\d+)$/i, '$1$2')).join('>');
  const named = {};
  for (const snap of [a, b]) for (const state of Object.keys(snap.result)) {
    const rows = {};
    for (const [path, v] of Object.entries(snap.result[state])) { rows[bare(path)] = v; if (snap === b) named[state + ' ' + bare(path)] = path; }
    snap.result[state] = rows;
  }
  a.named = named;
}
const props = a.props;
let changed = 0, missing = 0, total = 0;
const byProp = {}, samples = [];
for (const state of Object.keys(a.result)) {
  const A = a.result[state], B = b.result[state] || {};
  for (const path of Object.keys(A)) {
    total++;
    if (!(path in B)) { missing++; if (missing <= 5) samples.push(`MISSING  ${state}  ${path.slice(-110)}`); continue; }
    if (A[path] === B[path]) continue;
    changed++;
    const x = A[path].split('|'), y = B[path].split('|');
    const diffs = props.map((p, i) => (x[i] !== y[i] ? `${p}: ${x[i]} -> ${y[i]}` : null)).filter(Boolean);
    for (const d of diffs) { const p = d.split(':')[0]; byProp[p] = (byProp[p] || 0) + 1; }
    // group by the part of the page the element is in
    const shown = (a.named && a.named[state + ' ' + path]) || path;
    samples.push(`${state}  …${shown.slice(-90)}  {${diffs.join('; ').slice(0, 260)}}`);
  }
}
console.log(`${total} elements compared; ${changed} differ; ${missing} missing in the second run`);
console.log('by property:', JSON.stringify(byProp));
const seen = new Set();
for (const s of samples) { const key = s.replace(/^\S+ \S+ /, '').replace(/:\d+/g, ''); if (seen.has(key)) continue; seen.add(key); console.log(s); if (seen.size >= 60) { console.log('… (more, same kinds)'); break; } }
