// Makes lib/client/globe-land.bin: the land masks the About page's globe (lib/client/globe.js) tests its points of
// light against, worked out once here so the page does not draw the world's coastlines itself on every visit.
//   node scripts/globe-land.cjs            (from the site's folder; writes the file again, the same bytes each time)
//
// What it reads: the land of the world-atlas map (world-atlas/land-50m.json, Natural Earth at 1:50m, through
// topojson-client), both dev dependencies. Run it again only if one of them changes or globe.js needs other masks.
//
// What it makes: two masks on a flat (equirectangular) grid of longitude and latitude, one bit a pixel, 1 for land:
//   the world      -180..180 east, -90..90 north, 2048 x 1024
//   near Victoria   138..152 east, -42..-32 north, 2200 x 1572 (the finer field round Victoria and Melbourne)
// A pixel is land when the coastlines, filled even-odd as a canvas fills them, cover more than 120/255 of it: the same
// test the page made of the canvas's antialiased pixels (alpha > 120). Coverage is measured on 16 lines across each
// pixel row, each exactly along its length.
//
// The file, deflated (zlib) as a whole, so the page inflates it with the browser's DecompressionStream:
//   for each mask, six 16-bit little-endian integers: width, height, west, east, south, north (degrees)
//   then each mask's rows, top (north) first, one bit a pixel, the first pixel in the byte's top bit
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const topojson = require('topojson-client');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'lib', 'client', 'globe-land.bin');
const MASKS = [
  { W: 2048, H: 1024, box: [-180, 180, -90, 90] },
  { W: 2200, H: 1572, box: [138, 152, -42, -32] },
];
const SUB = 16, THRESHOLD = 120;

const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-50m.json'), 'utf8'));
const land = topojson.feature(topo, topo.objects.land);
const geoms = land.type === 'FeatureCollection' ? land.features.map((f) => f.geometry) : [land.geometry];
const rings = geoms.flatMap((g) => (!g ? [] : g.type === 'MultiPolygon' ? g.coordinates : g.type === 'Polygon' ? [g.coordinates] : [])).flat();

// one mask: the coverage of each pixel by the land, filled even-odd, then the threshold
function mask({ W, H, box: [lo0, lo1, la0, la1] }) {
  const px = (lon) => ((lon - lo0) / (lo1 - lo0)) * W, py = (lat) => ((la1 - lat) / (la1 - la0)) * H;
  // every edge of every ring (closed back to its start), top to bottom, as the sub-lines it crosses
  const NS = H * SUB, start = Array.from({ length: NS }, () => []);
  for (const ring of rings) {
    for (let k = 0; k < ring.length; k++) {
      const a = ring[k], b = ring[(k + 1) % ring.length];
      let x0 = px(a[0]), y0 = py(a[1]), x1 = px(b[0]), y1 = py(b[1]);
      if (y0 === y1) continue;
      if (y0 > y1) { [x0, x1] = [x1, x0]; [y0, y1] = [y1, y0]; }
      // the sub-lines this edge crosses: those whose y (s + 0.5) / SUB lies in [y0, y1)
      const s0 = Math.max(0, Math.ceil(y0 * SUB - 0.5)), s1 = Math.min(NS - 1, Math.ceil(y1 * SUB - 0.5) - 1);
      if (s1 < s0) continue;
      start[s0].push({ x0, y0, k: (x1 - x0) / (y1 - y0), s1 });
    }
  }
  const bits = new Uint8Array((W / 8) * H), cov = new Float64Array(W + 1);
  let active = [];
  for (let s = 0; s < NS; s++) {
    if (s % SUB === 0) cov.fill(0);
    active = active.filter((e) => e.s1 >= s).concat(start[s]);
    const y = (s + 0.5) / SUB, xs = active.map((e) => e.x0 + (y - e.y0) * e.k).sort((p, q) => p - q);
    // even-odd: inside between the first and second crossing, the third and fourth, and so on
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.max(0, xs[i]), b = Math.min(W, xs[i + 1]);
      if (b <= a) continue;
      const ia = Math.floor(a), ib = Math.floor(b);
      if (ia === ib) { cov[ia] += b - a; continue; }
      cov[ia] += ia + 1 - a;
      for (let c = ia + 1; c < ib; c++) cov[c] += 1;
      if (ib < W) cov[ib] += b - ib;
    }
    if (s % SUB === SUB - 1) {
      const j = (s - SUB + 1) / SUB;
      for (let i = 0; i < W; i++) if (Math.round((cov[i] / SUB) * 255) > THRESHOLD) bits[j * (W / 8) + (i >> 3)] |= 0x80 >> (i & 7);
    }
  }
  return bits;
}

const parts = [];
for (const m of MASKS) {
  const head = Buffer.alloc(12);
  [m.W, m.H, ...m.box].forEach((v, i) => head.writeInt16LE(v, i * 2));
  parts.push(head);
}
for (const m of MASKS) parts.push(Buffer.from(mask(m)));
const raw = Buffer.concat(parts), packed = zlib.deflateSync(raw, { level: 9 });
fs.writeFileSync(OUT, packed);
console.log(`${path.relative(ROOT, OUT)}: ${packed.length} bytes (${raw.length} inflated)`);
