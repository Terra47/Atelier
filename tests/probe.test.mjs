import { test } from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { decodePNG, contrast, bands, palette, crop } from '../scripts/probe.mjs';

// Build a tiny RGB PNG: rows is an array of [r,g,b] arrays per pixel row (all pixels in a row share a color) or a function.
function makePNG(w, h, pixel) {
  const raw = Buffer.alloc(h * (w * 3 + 1));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [r, g, b] = pixel(x, y); const o = y * (w * 3 + 1) + 1 + x * 3; raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; }
  const chunk = (type, body) => { const len = Buffer.alloc(4); len.writeUInt32BE(body.length); return Buffer.concat([len, Buffer.from(type), body, Buffer.alloc(4)]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

test('decodes a PNG and measures contrast against black text', () => {
  const png = decodePNG(makePNG(8, 8, () => [255, 255, 255]));
  assert.equal(png.width, 8);
  const c = contrast(png, [0, 0, 8, 8], '#000000');
  assert.ok(c.worst > 20.9 && c.worst < 21.1);
  const low = contrast(decodePNG(makePNG(8, 8, () => [120, 120, 120])), [0, 0, 8, 8], '#777777');
  assert.equal(low, null); // all pixels look like the text color
});

test('finds a flat band and ignores content rows', () => {
  const png = decodePNG(makePNG(10, 40, (x, y) => (y < 10 ? [x * 20, 0, 0] : [240, 240, 240])));
  const b = bands(png, 20);
  assert.equal(b.length, 1);
  assert.equal(b[0].from, 10);
  assert.ok(b[0].tail);
});

test('palette reports the dominant color and the chromatic share', () => {
  const png = decodePNG(makePNG(10, 10, (x) => (x < 3 ? [220, 80, 30] : [240, 240, 240])));
  const p = palette(png, 3);
  assert.equal(p.top[0].percent, 70);
  assert.ok(p.chromaticPercent >= 29 && p.chromaticPercent <= 31);
  assert.equal(crop(png, 2, 0, 4, 4).width, 4);
});

test('anti-aliased letter edges do not count as background', () => {
  // teal background with white letters and 50 percent blended edge pixels
  const png = decodePNG(makePNG(40, 10, (x, y) => (y === 5 && x % 4 === 0 ? [255, 255, 255] : y === 5 && x % 4 === 1 ? [135, 186, 182] : [15, 118, 110])));
  const c = contrast(png, [0, 0, 40, 10], '#ffffff');
  assert.ok(c.p5 >= 4.5, `p5 was ${c.p5}`);
});
