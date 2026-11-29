import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verify } from '../scripts/verify.mjs';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const rules = (f) => new Set(verify(path.join(dir, f)).map((x) => x.rule));

test('vibecoded fixture trips the expected rules', () => {
  const found = rules('vibecoded-landing.html');
  for (const id of [
    'gradient-hue', 'gradient-text', 'glow', 'emoji', 'transition-all', 'loop-animation', 'hover-scale',
    'heavy-weight', 'uppercase-tracking', 'off-scale-spacing', 'tiny-text', 'focus-removed', 'img-alt',
    'div-button', 'missing-asset', 'html-lang', 'viewport', 'copy-hype', 'copy-claim', 'copy-placeholder', 'copy-exclaim',
  ]) assert.ok(found.has(id), `expected rule ${id}`);
});

test('clean fixture has no P0, P1 or P2 findings', () => {
  const res = verify(path.join(dir, 'clean-landing.html'));
  assert.deepEqual(res.map((r) => `${r.sev} ${r.rule} L${r.line}`), []);
});

test('contrast rule catches a low contrast token pair', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const f = path.join(os.tmpdir(), 'atelier-contrast.css');
  fs.writeFileSync(f, ':root { --bg: #ffffff; --text: #111111; --text-3: #bbbbbb; }');
  assert.ok(verify(f).some((r) => r.rule === 'contrast'));
});

test('off-screen offsets are not reported as off-scale spacing', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const f = path.join(os.tmpdir(), 'atelier-offscreen.css');
  fs.writeFileSync(f, '.skip { position: absolute; left: -9999px; padding: 8px; }');
  assert.ok(!verify(f).some((r) => r.rule === 'off-scale-spacing'));
});

test('thin font weights are reported', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const f = path.join(os.tmpdir(), 'atelier-thin.css');
  fs.writeFileSync(f, 'h1 { font-weight: 300; }');
  assert.ok(verify(f).some((r) => r.rule === 'thin-weight'));
});

test('missing assets are reported, scripts that call url() are not', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const f = path.join(os.tmpdir(), 'atelier-assets.html');
  fs.writeFileSync(f, '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"></head><body><img src="nope.png" alt="x"><script>const ok = isValidUrl(v) && url(v);</script></body></html>');
  const hits = verify(f).filter((r) => r.rule === 'missing-asset');
  assert.equal(hits.length, 1);
  assert.match(hits[0].msg, /nope\.png/);
});

test('a snapshot of a live page does not report its remote assets as missing', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const f = path.join(os.tmpdir(), 'atelier-snapshot.html');
  fs.writeFileSync(f, '<!doctype html><html lang="en"><head><base href="https://example.com"><meta name="viewport" content="width=device-width"></head><body><img src="logo.svg" alt="logo"></body></html>');
  assert.ok(!verify(f).some((r) => r.rule === 'missing-asset'));
});

test('v2 checks fire on the forms and media fixture', () => {
  const found = rules('forms-and-media.html');
  for (const id of ['input-autocomplete', 'input-label', 'missing-title', 'heading-order', 'link-text', 'generic-button', 'alt-quality', 'img-dimensions', 'first-image-lazy', 'font-display', 'autoplay-video', 'text-over-image'])
    assert.ok(found.has(id), `expected rule ${id}`);
});
