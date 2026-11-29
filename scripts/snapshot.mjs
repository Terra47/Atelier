#!/usr/bin/env node
// Atelier snapshot: save a live page and screenshots of it with headless Edge or Chrome.
// Usage: node snapshot.mjs <https url> [outDir] [--wait=8000]
// Writes <outDir>/page.html (the rendered DOM with a base tag, so assets still load),
// <outDir>/live-desktop.png (1440 wide) and <outDir>/live-mobile.png (390 wide, in an iframe).
// Limits: pages behind a login, canvas or script-drawn art and content that loads on scroll are not captured fully.
// Read the page only with the owner's consent and respect the site's terms. No dependencies.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CANDIDATES = [
  process.env.BROWSER_BIN,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const args = process.argv.slice(2);
const pos = args.filter((a) => !a.startsWith('--'));
const url = pos[0];
if (!url || !/^https?:\/\//.test(url)) { console.error('Usage: node snapshot.mjs <https url> [outDir] [--wait=8000]'); process.exit(2); }
const out = path.resolve(pos[1] || 'snapshot');
const wait = +(args.find((a) => a.startsWith('--wait='))?.slice(7) || 8000);
const bin = CANDIDATES.find((b) => fs.existsSync(b));
if (!bin) { console.error('No Edge or Chrome found. Set BROWSER_BIN.'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'atelier-profile-'));
const base = [`--user-data-dir=${profile}`, '--no-first-run', '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'];
// A virtual time budget can hang on live pages, so rely on a real timeout instead.
const limit = { timeout: Math.max(60000, wait * 4) };
let dom = execFileSync(bin, [...base, '--window-size=1440,900', '--dump-dom', url], { encoding: 'utf8', maxBuffer: 80 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'], ...limit });
// Security software sometimes injects its own scripts and styles into the page. Drop them.
dom = dom.replace(/<(?:script|link)\b[^>]*(?:kaspersky|avast|norton|mcafee)[^>]*>(?:\s*<\/script>)?/gi, '');
// Inline the linked stylesheets so the saved page carries its own CSS and the audit can read it.
let inlined = 0;
for (const m of [...dom.matchAll(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi)]) {
  const href = (m[0].match(/href=["']?([^"'\s>]+)/i) || [])[1];
  if (!href) continue;
  try {
    const abs = new URL(href, url).href;
    const res = await fetch(abs, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) continue;
    let css = await res.text();
    if (css.length > 2000000) continue;
    css = css.replace(/url\(\s*(['"]?)(?!data:|https?:|\/\/|#)([^'")]+)\1\s*\)/g, (_, q, u) => 'url(' + q + new URL(u, abs).href + q + ')');
    dom = dom.replace(m[0], () => '<style data-from="' + abs + '">\n' + css + '\n</style>');
    inlined++;
  } catch { /* the stylesheet stays linked */ }
}
if (!/<base\b/i.test(dom)) dom = dom.replace(/<head([^>]*)>/i, `<head$1><base href="${url}">`);
fs.writeFileSync(path.join(out, 'page.html'), dom);

const shot = (name, w, h, target) => execFileSync(bin, [...base, `--window-size=${w},${h}`, `--screenshot=${path.join(out, name)}`, `--timeout=${wait}`, target], { stdio: 'ignore', ...limit });
shot('live-desktop.png', 1440, 2400, url);
const wrapper = path.join(os.tmpdir(), `atelier-snap-${process.pid}.html`);
fs.writeFileSync(wrapper, `<!doctype html><body style="margin:0;background:#9a9a9a"><iframe src="${pathToFileURL(path.join(out, 'page.html')).href}" style="width:390px;height:2800px;border:0;background:#fff;display:block"></iframe>`);
shot('live-mobile.png', 500, 2800, pathToFileURL(wrapper).href);
fs.rmSync(wrapper, { force: true });
fs.rmSync(profile, { recursive: true, force: true });

console.log(`${path.join(out, 'page.html')}  (${dom.length} bytes, ${inlined} stylesheets inlined)`);
console.log(path.join(out, 'live-desktop.png'));
console.log(path.join(out, 'live-mobile.png') + '  (390px view of the saved page, because many sites forbid framing)');
console.log('Compare the saved page with the live screenshot before you trust it. Script-drawn art does not survive.');
