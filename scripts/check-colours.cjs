// Fails when a colour is typed anywhere but styles/tokens.css, where every colour of the site is named once (design
// tokens). Run by scripts/push-gate.sh before every push, and by hand:
//   node scripts/check-colours.cjs            (from the site's folder; prints each place and exits 1 when there is one)
//
// What it reads:
//   - every stylesheet in styles/ and app/, except styles/tokens.css: a hex code, a colour function (rgb(), hsl(),
//     oklch() and the like) or a named colour (white, navy, a system colour such as CanvasText) in a declaration's
//     value, in capitals or not. color-mix() of tokens, transparent and currentColor are fine. A mask may say black:
//     there it means "show", not a colour.
//   - markup and data (.ts and .tsx in app/, components/ and lib/): a hex code or a colour function in the text, a
//     quoted word that is exactly a named colour ("navy"), and a named colour as a one-off Tailwind value (text-[red]).
//     System colours are not read here: in markup "mark", "field" and "canvas" are ordinary words.
// What it leaves alone:
//   - the 3D scenes and other scripts in lib/client/. A scene's own shading (a dim end, a rim light) lives in its
//     script; a site colour there is read from its token (lib/client/tokens.js).
//   - a picture written into a stylesheet as a data URL (url("data:image/svg+xml,…")): it cannot read a token.
const fs = require('fs'), path = require('path');

const TOKENS = path.join('styles', 'tokens.css');
// a colour that is somebody else's, not the site's: say where and why
const ALLOWED = {
  'lib/work.tsx': ['#1d2a22', '#008037'],   // a client's logo, in the client's own colours
};
const NAMED = ('aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral ' +
  'cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred ' +
  'darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite ' +
  'forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen ' +
  'lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray ' +
  'lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue ' +
  'mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid ' +
  'palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon ' +
  'sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white ' +
  'whitesmoke yellow yellowgreen').split(' ');
// the system colours. Read in stylesheets only: in markup "mark", "field" and "canvas" are ordinary words
const SYSTEM = ('accentcolor accentcolortext activetext buttonborder buttonface buttontext canvas canvastext field fieldtext graytext highlight highlighttext linktext mark marktext ' +
  'selecteditem selecteditemtext visitedtext').split(' ');
const HEX = /(?<![&\w])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const FUNC = /(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi;
// in markup, color( is only the colour function when a colour space follows; anything else is a script's own call
const COLOR_SPACE = /^\s*(?:srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)\b/i;
const NAME = new RegExp('(?<![\\w-])(?:' + [...NAMED, ...SYSTEM].join('|') + ')(?![\\w-]|\\s*\\()', 'gi');

const found = [];
const lineOf = (text, i) => text.slice(0, i).split('\n').length;
const blank = (s) => s.replace(/[^\n]/g, ' ');
const walk = (dir, exts, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, exts, out); else if (exts.includes(path.extname(e.name))) out.push(p);
  }
  return out;
};
const report = (file, text, i, what) => {
  const rel = file.split(path.sep).join('/');
  if ((ALLOWED[rel] || []).includes(what.toLowerCase())) return;
  found.push(`${rel}:${lineOf(text, i)}  ${what}`);
};

// ---- stylesheets: only a declaration's value is read, so an id like #faded in a selector is not mistaken for a colour
for (const file of [...walk('styles', ['.css']), ...walk('app', ['.css'])]) {
  if (path.normalize(file) === TOKENS) continue;
  const text = fs.readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, blank)                                  // comments
    .replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/g, blank)                  // pictures written into the stylesheet
    .replace(/"[^"\n]*"|'[^'\n]*'/g, blank);                              // font names and other quoted text
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '{') { start = i + 1; continue; }                          // what came before was a selector or an at-rule
    if (ch !== ';' && ch !== '}') continue;
    const decl = text.slice(start, i), colon = decl.indexOf(':');
    if (colon > -1 && !decl.trimStart().startsWith('@')) {
      const prop = decl.slice(0, colon).trim().toLowerCase(), value = decl.slice(colon + 1), at = start + colon + 1;
      for (const m of value.matchAll(HEX)) report(file, text, at + m.index, m[0]);
      for (const m of value.matchAll(FUNC)) report(file, text, at + m.index, m[0] + '…)');
      for (const m of value.matchAll(NAME)) {
        if (/mask/.test(prop) && m[0].toLowerCase() === 'black') continue;
        report(file, text, at + m.index, m[0]);
      }
    }
    start = i + 1;
  }
}

// ---- markup and data
for (const file of ['app', 'components', 'lib'].flatMap((d) => walk(d, ['.ts', '.tsx']))) {
  const text = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, blank).replace(/(^|[^:"'`\w])\/\/[^\n]*/g, (m, a) => a + blank(m.slice(a.length)));
  for (const m of text.matchAll(HEX)) {
    const before = text.slice(Math.max(0, m.index - 1), m.index);
    if (before === '/' || /^(?:href|id)=["'{]/.test(text.slice(Math.max(0, m.index - 12), m.index).split(/\s/).pop() || '')) continue;   // a link to a place on a page
    report(file, text, m.index, m[0]);
  }
  for (const m of text.matchAll(FUNC)) {
    if (m[0].toLowerCase() === 'color(' && !COLOR_SPACE.test(text.slice(m.index + m[0].length))) continue;
    report(file, text, m.index, m[0] + '…)');
  }
  // a quoted word that is exactly a named colour, given as a value: fill="white", color: "navy", "--c": "red"
  for (const m of text.matchAll(/[=:]\s*\{?\s*["'`]([a-zA-Z]+)["'`]/g)) {
    if (NAMED.includes(m[1].toLowerCase())) report(file, text, m.index, m[1]);
  }
  // a named colour as a one-off Tailwind value: text-[red], bg-[navy]
  for (const m of text.matchAll(/-\[([a-zA-Z]+)\]/g)) {
    if (NAMED.includes(m[1].toLowerCase())) report(file, text, m.index, m[1]);
  }
}

if (found.length) {
  console.error(`check-colours: ${found.length} colour${found.length === 1 ? '' : 's'} typed outside ${TOKENS.split(path.sep).join('/')}:\n` + found.map((f) => '  ' + f).join('\n') +
    '\nUse a design token (var(--color-…)). A role that is missing gets a new token in styles/tokens.css, for both themes.');
  process.exit(1);
}
console.log('check-colours: no colour is typed outside styles/tokens.css');
