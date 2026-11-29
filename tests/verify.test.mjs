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
    'div-button', 'html-lang', 'viewport', 'copy-hype', 'copy-claim', 'copy-placeholder', 'copy-exclaim',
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
