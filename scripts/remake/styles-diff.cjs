// Compares two styles-snapshot.cjs files and lists every element whose computed look differs.
//   node scripts/remake/styles-diff.cjs before.json after.json
const fs = require('fs');
const a = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), b = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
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
    samples.push(`${state}  …${path.slice(-90)}  {${diffs.join('; ').slice(0, 260)}}`);
  }
}
console.log(`${total} elements compared; ${changed} differ; ${missing} missing in the second run`);
console.log('by property:', JSON.stringify(byProp));
const seen = new Set();
for (const s of samples) { const key = s.replace(/^\S+ \S+ /, '').replace(/:\d+/g, ''); if (seen.has(key)) continue; seen.add(key); console.log(s); if (seen.size >= 60) { console.log('… (more, same kinds)'); break; } }
