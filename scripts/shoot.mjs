#!/usr/bin/env node
// Atelier shoot: full-page-ish screenshots of an HTML file with headless Edge or Chrome.
// Usage: node shoot.mjs <index.html> [outPrefix] [--heights=4200,6800]
// Writes <outPrefix>-desktop.png (1440 wide) and <outPrefix>-mobile.png (390 wide). No dependencies.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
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
const url = pathToFileURL(path.resolve(file)).href;

[['desktop', 1440, heights[0]], ['mobile', 390, heights[1] ?? heights[0]]].forEach(([name, w, h]) => {
  const out = path.resolve(`${prefix}-${name}.png`);
  execFileSync(bin, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--virtual-time-budget=3000', `--window-size=${w},${h}`, `--screenshot=${out}`, url], { stdio: 'ignore' });
  console.log(out);
});
