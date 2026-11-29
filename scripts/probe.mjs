#!/usr/bin/env node
// Atelier probe: measure a rendered screenshot (PNG), which a static check cannot do.
// Usage:
//   node probe.mjs contrast <png> <x,y,w,h> <textColor>   worst-case contrast of the text color over a region
//   node probe.mjs bands <png> [minHeight=240]            empty horizontal bands of one flat color
//   node probe.mjs palette <png> [count=8]                dominant colors, and how much of the picture is chromatic
// Add --crop=x,y,w,h to any command to look at one part of the picture. The mobile captures of shoot.mjs are 500 wide
// with a grey band on the right, so use --crop=0,0,390,<height> on them.
// For `contrast`, pick a region where the text sits. Pixels close to the text color are ignored,
// so the rendered letters do not count as background. Check at the smallest and busiest spot.
// Reads 8-bit non-interlaced PNG (what headless Edge and Chrome write). No dependencies.

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

export function decodePNG(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('Not a PNG file');
  let off = 8, w = 0, h = 0, depth = 0, type = 0, inter = 0, plte = null;
  const idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off), kind = buf.toString('ascii', off + 4, off + 8), body = buf.subarray(off + 8, off + 8 + len);
    if (kind === 'IHDR') { w = body.readUInt32BE(0); h = body.readUInt32BE(4); depth = body[8]; type = body[9]; inter = body[12]; }
    else if (kind === 'PLTE') plte = body;
    else if (kind === 'IDAT') idat.push(body);
    else if (kind === 'IEND') break;
    off += 12 + len;
  }
  if (depth !== 8 || inter !== 0) throw new Error('Only 8-bit non-interlaced PNG is supported');
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type];
  if (!ch) throw new Error('Unsupported PNG color type ' + type);
  const raw = zlib.inflateSync(Buffer.concat(idat)), stride = w * ch, out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, dst = y * stride;
    for (let i = 0; i < stride; i++) {
      const x = raw[src + i], a = i >= ch ? out[dst + i - ch] : 0, b = y ? out[dst - stride + i] : 0, c = y && i >= ch ? out[dst - stride + i - ch] : 0;
      let v;
      if (f === 0) v = x; else if (f === 1) v = x + a; else if (f === 2) v = x + b; else if (f === 3) v = x + ((a + b) >> 1);
      else { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = x + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
      out[dst + i] = v & 255;
    }
  }
  const rgba = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    let r, g, b, a = 255;
    if (type === 6) { r = out[i * 4]; g = out[i * 4 + 1]; b = out[i * 4 + 2]; a = out[i * 4 + 3]; }
    else if (type === 2) { r = out[i * 3]; g = out[i * 3 + 1]; b = out[i * 3 + 2]; }
    else if (type === 0) { r = g = b = out[i]; }
    else if (type === 4) { r = g = b = out[i * 2]; a = out[i * 2 + 1]; }
    else { const p = out[i] * 3; r = plte[p]; g = plte[p + 1]; b = plte[p + 2]; }
    rgba.set([r, g, b, a], i * 4);
  }
  return { width: w, height: h, data: rgba };
}

const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
const parseHex = (s) => { s = s.replace('#', ''); if (s.length === 3) s = [...s].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)); };
const toHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

export function crop(png, x, y, w, h) {
  w = Math.min(w, png.width - x); h = Math.min(h, png.height - y);
  const data = new Uint8Array(w * h * 4);
  for (let r = 0; r < h; r++) data.set(png.data.subarray(((y + r) * png.width + x) * 4, ((y + r) * png.width + x + w) * 4), r * w * 4);
  return { width: w, height: h, data };
}

export function contrast(png, rect, fgHex) {
  const [x0, y0, rw, rh] = rect, fg = parseHex(fgHex), lf = lum(...fg), cand = [];
  for (let y = Math.max(0, y0); y < Math.min(png.height, y0 + rh); y++) {
    for (let x = Math.max(0, x0); x < Math.min(png.width, x0 + rw); x++) {
      const i = (y * png.width + x) * 4, r = png.data[i], g = png.data[i + 1], b = png.data[i + 2];
      if (Math.hypot(r - fg[0], g - fg[1], b - fg[2]) >= 60) cand.push([r, g, b]); // letters themselves are not background
    }
  }
  if (!cand.length) return null;
  // The dominant background colors, found on a coarse grid.
  const bins = new Map();
  for (const [r, g, b] of cand) { const k = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4); const e = bins.get(k) || [0, 0, 0, 0]; e[0]++; e[1] += r; e[2] += g; e[3] += b; bins.set(k, e); }
  const modes = [...bins.values()].sort((a, b) => b[0] - a[0]).slice(0, 3).map((e) => [e[1] / e[0], e[2] / e[0], e[3] / e[0]]);
  // Anti-aliased letter edges are blends of the text color and a background color. They sit on the line between the two, so skip them.
  const onBlend = (p) => modes.some((m) => {
    const d = [m[0] - fg[0], m[1] - fg[1], m[2] - fg[2]], len2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
    if (Math.hypot(p[0] - m[0], p[1] - m[1], p[2] - m[2]) < 14) return false; // the background itself
    const t = Math.max(0, Math.min(1, ((p[0] - fg[0]) * d[0] + (p[1] - fg[1]) * d[1] + (p[2] - fg[2]) * d[2]) / len2));
    return Math.hypot(p[0] - (fg[0] + t * d[0]), p[1] - (fg[1] + t * d[1]), p[2] - (fg[2] + t * d[2])) < 28;
  });
  const ratios = cand.filter((p) => !onBlend(p)).map((p) => ratio(lf, lum(...p)));
  if (!ratios.length) return null;
  ratios.sort((a, b) => a - b);
  return { samples: ratios.length, worst: ratios[0], p5: ratios[Math.floor(ratios.length * 0.05)], median: ratios[Math.floor(ratios.length / 2)] };
}

export function bands(png, minHeight = 240, tol = 6) {
  const { width: w, height: h, data } = png, out = [];
  let start = -1, color = null;
  const flat = (y) => { const i = y * w * 4; for (let x = 1; x < w; x++) { const j = i + x * 4; if (Math.abs(data[j] - data[i]) > tol || Math.abs(data[j + 1] - data[i + 1]) > tol || Math.abs(data[j + 2] - data[i + 2]) > tol) return false; } return true; };
  const close = (end) => { if (start >= 0 && end - start >= minHeight) out.push({ from: start, to: end, height: end - start, color, tail: end >= h }); start = -1; };
  for (let y = 0; y < h; y++) {
    if (flat(y)) { const i = y * w * 4, c = toHex(data[i], data[i + 1], data[i + 2]); if (start >= 0 && c !== color) close(y); if (start < 0) { start = y; color = c; } } else close(y);
  }
  close(h);
  return out;
}

export function palette(png, count = 8) {
  const { width: w, height: h, data } = png, bins = new Map(), total = w * h;
  for (let i = 0; i < total; i++) { const k = ((data[i * 4] >> 4) << 8) | ((data[i * 4 + 1] >> 4) << 4) | (data[i * 4 + 2] >> 4); bins.set(k, (bins.get(k) || 0) + 1); }
  const top = [...bins.entries()].sort((a, b) => b[1] - a[1]).slice(0, count).map(([k, n]) => ({ hex: toHex(((k >> 8) & 15) * 17, ((k >> 4) & 15) * 17, (k & 15) * 17), percent: Math.round((n / total) * 1000) / 10 }));
  let chromatic = 0;
  for (const [k, n] of bins) {
    const r = ((k >> 8) & 15) / 15, g = ((k >> 4) & 15) / 15, b = (k & 15) / 15, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    if (s > 0.3 && l > 0.12 && l < 0.92) chromatic += n;
  }
  return { top, chromaticPercent: Math.round((chromatic / total) * 1000) / 10 };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (isMain) {
  const argv = process.argv.slice(2), cropArg = argv.find((x) => x.startsWith('--crop='));
  const [cmd, file, a, b] = argv.filter((x) => !x.startsWith('--crop='));
  const usage = 'Usage: node probe.mjs contrast <png> <x,y,w,h> <textColor> | bands <png> [minHeight] | palette <png> [count]';
  if (!cmd || !file || !fs.existsSync(file)) { console.error(usage); process.exit(2); }
  let png = decodePNG(fs.readFileSync(file));
  if (cropArg) { const [cx, cy, cw, ch] = cropArg.slice(7).split(',').map(Number); png = crop(png, cx, cy, cw, ch); }
  if (cmd === 'contrast') {
    if (!a || !b) { console.error(usage); process.exit(2); }
    const r = contrast(png, a.split(',').map(Number), b);
    if (!r) { console.log('No background pixels found in that region (it may be all text color).'); process.exit(1); }
    const f = (n) => n.toFixed(2) + ':1';
    console.log(`samples ${r.samples}  worst ${f(r.worst)}  5th percentile ${f(r.p5)}  median ${f(r.median)}  ->  ${r.p5 >= 4.5 ? 'PASS for body text' : r.p5 >= 3 ? 'PASS for large text only' : 'FAIL'}`);
    process.exit(r.p5 >= 3 ? 0 : 1);
  } else if (cmd === 'bands') {
    const r = bands(png, +(a || 240));
    console.log(r.length ? r.map((x) => `y ${x.from} to ${x.to} (${x.height}px) flat ${x.color}${x.tail ? ' at the end of the capture' : ''}`).join('\n') : 'No flat bands of that height.');
  } else if (cmd === 'palette') {
    const r = palette(png, +(a || 8));
    console.log(r.top.map((x) => `${x.hex}  ${x.percent}%`).join('\n') + `\nchromatic area: ${r.chromaticPercent}% of the picture`);
  } else { console.error(usage); process.exit(2); }
}
