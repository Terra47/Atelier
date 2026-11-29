#!/usr/bin/env node
// Atelier shoot: full-page-ish screenshots of an HTML file with headless Edge or Chrome.
// Usage: node shoot.mjs <index.html> [outPrefix] [--heights=4200,6800]
// Writes <outPrefix>-desktop.png (1440 wide) and <outPrefix>-mobile.png (390 wide). No dependencies.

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
const file = args.find((a) => !a.startsWith('--'));
if (!file) { console.error('Usage: node shoot.mjs <index.html> [outPrefix] [--heights=4200,6800]'); process.exit(2); }
const prefix = args.filter((a) => !a.startsWith('--'))[1] || path.join(path.dirname(file), 'shot');
const heights = (args.find((a) => a.startsWith('--heights='))?.slice(10) || '4200,6800').split(',').map(Number);
const bin = CANDIDATES.find((b) => fs.existsSync(b));
if (!bin) { console.error('No Edge or Chrome found. Set BROWSER_BIN.'); process.exit(2); }
// A file path or an http(s) URL. Built apps that use module scripts need a local server, not file://.
const url = /^https?:\/\//.test(file) ? file : pathToFileURL(path.resolve(file)).href;

// Headless Edge and Chrome refuse windows narrower than about 500px, so the 390px view is the page
// inside a 390px iframe, which gives the page a true 390px viewport for its media queries.
const wrapper = path.join(os.tmpdir(), `atelier-shoot-${process.pid}.html`);
const mobileH = heights[1] ?? heights[0];
fs.writeFileSync(wrapper, `<!doctype html><body style="margin:0;background:#9a9a9a"><iframe src="${url}" style="width:390px;height:${mobileH}px;border:0;background:#fff;display:block"></iframe>`);

[['desktop', 1440, heights[0], url], ['mobile', 500, mobileH, pathToFileURL(wrapper).href]].forEach(([name, w, h, target]) => {
  const out = path.resolve(`${prefix}-${name}.png`);
  execFileSync(bin, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--virtual-time-budget=3000', `--window-size=${w},${h}`, `--screenshot=${out}`, target], { stdio: 'ignore' });
  console.log(out);
});
fs.rmSync(wrapper, { force: true });
