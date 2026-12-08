// Prints, in full, every rule in the old stylesheets whose selector matches a pattern, with the media query it sits in.
//   node scripts/remake/dump-rules.cjs '<regex>' [max chars per rule]
const fs = require('fs'), path = require('path');
const postcss = require(require.resolve('postcss', { paths: [process.cwd()] }));
const re = new RegExp(process.argv[2]), max = Number(process.argv[3] || 700);
for (const file of fs.readdirSync('styles').filter((f) => f.endsWith('.css') && /@layer legacy/.test(fs.readFileSync(path.join('styles', f), 'utf8'))).sort()) {
  const full = path.join('styles', file);
  postcss.parse(fs.readFileSync(full, 'utf8'), { from: full }).walkRules((rule) => {
    if (!re.test(rule.selector)) return;
    const at = rule.parent && rule.parent.type === 'atrule' ? `@${rule.parent.name} ${rule.parent.params} ` : '';
    console.log(`${file}:${rule.source.start.line}  ${at}${rule.toString().replace(/\s+/g, ' ').slice(0, max)}`);
  });
}
