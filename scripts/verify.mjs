#!/usr/bin/env node
// Atelier verify: static checks for the signs of generated UI.
// Usage: node verify.mjs <file|dir> [--json] [--strict] [--max=5]
// Exit code 1 when any P0 or P1 is found (P2 too with --strict). No dependencies.

import fs from 'node:fs';
import path from 'node:path';

const EXT = new Set(['.html', '.htm', '.css', '.scss', '.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.astro']);
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage']);

// ---------- colors ----------
function parseColor(s) {
  s = s.trim().toLowerCase();
  let m = s.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    if (h.length !== 6 && h.length !== 8) return null;
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (m) return { r: +m[1], g: +m[2], b: +m[3] };
  m = s.match(/^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/);
  if (m) {
    const h = +m[1] / 360, sat = +m[2] / 100, l = +m[3] / 100;
    const f = (n) => {
      const k = (n + h * 12) % 12;
      return l - sat * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    return { r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 };
  }
  return null;
}
function hsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s, l };
}
function luminance({ r, g, b }) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(a, b) {
  const la = luminance(a), lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g;
const chromatic = (c) => { const x = hsl(c); return x.s > 0.3 && x.l > 0.12 && x.l < 0.92; };
const TW_HUES = {
  red: 0, orange: 25, amber: 40, yellow: 55, lime: 85, green: 130, emerald: 155, teal: 175,
  cyan: 190, sky: 200, blue: 220, indigo: 240, violet: 260, purple: 275, fuchsia: 295, pink: 330, rose: 345,
};

// ---------- helpers ----------
const blank = (m) => m.replace(/[^\n]/g, ' ');
function stripComments(t) {
  return t.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank);
}
function makeLineOf(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1);
  return (idx) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };
}
function* matches(re, text) {
  const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  let m;
  while ((m = r.exec(text))) { yield m; if (m[0] === '') r.lastIndex++; }
}
function cssRules(text) {
  const out = [];
  for (const m of matches(/([^{}]+)\{([^{}]*)\}/, text)) out.push({ sel: m[1].trim(), body: m[2], index: m.index + m[1].length });
  return out;
}
function decls(body) {
  const out = [];
  for (const d of body.split(';')) {
    const i = d.indexOf(':');
    if (i > 0) out.push([d.slice(0, i).trim().toLowerCase(), d.slice(i + 1).trim()]);
  }
  return out;
}
const pxToN = (v) => (v.endsWith('rem') || v.endsWith('em') ? parseFloat(v) * 16 : parseFloat(v));

// ---------- rules ----------
// Each check receives { text, clean, textNodes, ext, file } and yields { index, msg }.
const RULES = [];
const rule = (id, sev, fn) => RULES.push({ id, sev, fn });

rule('gradient-hue', 'P1', function* ({ clean }) {
  for (const m of matches(/(?:linear|radial|conic)-gradient\(([^;{}]*)\)/i, clean)) {
    const cols = (m[1].match(COLOR_RE) || []).map(parseColor).filter(Boolean).filter(chromatic).map((c) => hsl(c).h);
    if (cols.length >= 2) {
      const spread = Math.max(...cols) - Math.min(...cols);
      if (Math.min(spread, 360 - spread) > 40) yield { index: m.index, msg: 'Gradient between different hues' };
    }
  }
  for (const m of matches(/class(?:Name)?\s*=\s*["'`{][^"'`]*bg-gradient-to-\w+[^"'`]*/, clean)) {
    const fam = new Set([...m[0].matchAll(/\b(?:from|via|to)-(\w+)-\d{2,3}/g)].map((x) => x[1]).filter((f) => f in TW_HUES));
    const hs = [...fam].map((f) => TW_HUES[f]);
    if (hs.length >= 2 && Math.max(...hs) - Math.min(...hs) > 40) yield { index: m.index, msg: 'Tailwind gradient between different hues' };
  }
});
rule('gradient-text', 'P1', function* ({ clean }) {
  for (const m of matches(/background-clip\s*:\s*text|\bbg-clip-text\b/, clean)) yield { index: m.index, msg: 'Gradient or clipped text' };
});
rule('glow', 'P1', function* ({ clean }) {
  for (const m of matches(/(?:box-shadow|text-shadow)\s*:\s*([^;}]+)/i, clean)) {
    for (const part of m[1].split(/,(?![^(]*\))/)) {
      const c = (part.match(COLOR_RE) || []).map(parseColor).find(Boolean);
      const nums = [...part.replace(COLOR_RE, '').replace(/\binset\b/, '').matchAll(/(-?\d*\.?\d+)(?:px)?/g)].map((x) => +x[1]);
      if (c && chromatic(c) && (nums[2] || 0) >= 10) { yield { index: m.index, msg: 'Colored glow or colored shadow' }; break; }
    }
  }
  for (const m of matches(/shadow-\[[^\]]*(?:rgba?|hsla?)\([^\]]*\)[^\]]*\]/, clean)) {
    const c = parseColor((m[0].match(COLOR_RE) || [''])[0]);
    if (c && chromatic(c)) yield { index: m.index, msg: 'Colored glow (Tailwind arbitrary shadow)' };
  }
  for (const m of matches(/drop-shadow\([^)]*(?:rgba?|#)[^)]*\)/i, clean)) {
    const c = parseColor((m[0].match(COLOR_RE) || [''])[0]);
    if (c && chromatic(c)) yield { index: m.index, msg: 'Colored drop-shadow' };
  }
});
rule('emoji', 'P1', function* ({ clean }) {
  const noCode = clean.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, blank);
  const ok = new Set([0xa9, 0xae, 0x2122, 0x2714, 0x2716]);
  for (const m of matches(/\p{Extended_Pictographic}/u, noCode)) {
    if (ok.has(m[0].codePointAt(0)) || (m[0].codePointAt(0) >= 0x2190 && m[0].codePointAt(0) <= 0x21ff)) continue;
    yield { index: m.index, msg: `Emoji in the interface (${m[0]})` };
  }
});
rule('transition-all', 'P1', function* ({ clean }) {
  for (const m of matches(/transition\s*:\s*all\b|\btransition-all\b/, clean)) yield { index: m.index, msg: 'transition: all, name the properties' };
});
rule('layout-animation', 'P1', function* ({ clean }) {
  for (const m of matches(/transition(?:-property)?\s*:[^;}]*\b(?:width|height|top|left|right|bottom|margin|padding)\b/, clean)) yield { index: m.index, msg: 'Animating a layout property' };
});
rule('loop-animation', 'P1', function* ({ clean }) {
  for (const m of matches(/\banimate-(?:pulse|ping|bounce)\b|animation[^;}]*\binfinite\b/, clean)) yield { index: m.index, msg: 'Looping animation, remove unless the element is live' };
});
rule('hover-scale', 'P1', function* ({ clean }) {
  for (const m of matches(/\bhover:scale-\d+/, clean)) yield { index: m.index, msg: 'Hover scale on an element' };
  for (const r of cssRules(clean)) {
    if (/:hover/.test(r.sel) && /transform\s*:[^;]*scale\(\s*1\.\d/.test(r.body)) yield { index: r.index, msg: 'Hover scale up' };
  }
});
rule('heavy-weight', 'P1', function* ({ clean }) {
  for (const m of matches(/font-weight\s*:\s*(?:800|900)\b|\bfont-(?:extrabold|black)\b/, clean)) yield { index: m.index, msg: 'Font weight 800 or 900' };
});
rule('thin-weight', 'P1', function* ({ clean }) {
  for (const m of matches(/font-weight\s*:\s*(?:100|200|300)\b|\bfont-(?:thin|extralight|light)\b/, clean)) yield { index: m.index, msg: 'Font weight 300 or lighter' };
});
rule('uppercase-tracking', 'P1', function* ({ clean }) {
  for (const r of cssRules(clean)) {
    const d = Object.fromEntries(decls(r.body));
    const ls = d['letter-spacing'];
    if (d['text-transform'] === 'uppercase' && ls) {
      const n = parseFloat(ls);
      const wide = /em$/.test(ls) ? n >= 0.06 : /px$/.test(ls) ? n >= 1 : false;
      if (wide) yield { index: r.index, msg: 'Uppercase label with wide tracking' };
    }
  }
  for (const m of matches(/class(?:Name)?\s*=\s*["'`{][^"'`]*\buppercase\b[^"'`]*\btracking-(?:wide|wider|widest)\b[^"'`]*|class(?:Name)?\s*=\s*["'`{][^"'`]*\btracking-(?:wide|wider|widest)\b[^"'`]*\buppercase\b[^"'`]*/, clean)) {
    yield { index: m.index, msg: 'Uppercase label with wide tracking' };
  }
});
rule('off-scale-spacing', 'P1', function* ({ clean }) {
  const props = /^(?:padding|margin|gap|row-gap|column-gap|padding-\w+|margin-\w+|inset|top|left|right|bottom)$/;
  for (const r of cssRules(clean)) {
    for (const [p, v] of decls(r.body)) {
      if (!props.test(p) || v.includes('var(') || v.includes('calc(')) continue;
      for (const m of v.matchAll(/(-?\d*\.?\d+)(px|rem)\b/g)) {
        const n = Math.abs(pxToN(m[0]));
        if (n >= 500) continue; // off-screen tricks such as left: -9999px
        if (n >= 3 &&Math.abs(n / 4 - Math.round(n / 4)) > 0.001) { yield { index: r.index, msg: `Off-scale value ${m[0]} in ${p}` }; break; }
      }
    }
  }
  for (const m of matches(/\b(?:[pm][trblxy]?|gap(?:-[xy])?)-\[(\d+)px\]/, clean)) {
    if (+m[1] % 4 && +m[1] > 2) yield { index: m.index, msg: `Off-scale Tailwind value ${m[0]}` };
  }
});
rule('tiny-text', 'P0', function* ({ clean }) {
  for (const m of matches(/font-size\s*:\s*(\d*\.?\d+)px/, clean)) if (+m[1] < 12) yield { index: m.index, msg: `Text smaller than 12px (${m[1]}px)` };
  for (const m of matches(/\btext-\[(\d+)px\]/, clean)) if (+m[1] < 12) yield { index: m.index, msg: `Text smaller than 12px (${m[1]}px)` };
});
rule('focus-removed', 'P0', function* ({ clean }) {
  const hasFocus = /focus-visible|focus:ring|focus-within|:focus\s*\{[^}]*(?:box-shadow|outline\s*:\s*[^n0])/.test(clean);
  if (hasFocus) return;
  for (const m of matches(/outline\s*:\s*(?:none|0)\b|\boutline-none\b/, clean)) yield { index: m.index, msg: 'Focus outline removed with no replacement' };
});
rule('img-alt', 'P0', function* ({ clean }) {
  for (const m of matches(/<img\b(?![^>]*\balt\s*=)[^>]*>/i, clean)) yield { index: m.index, msg: 'Image without alt' };
});
rule('div-button', 'P1', function* ({ clean }) {
  for (const m of matches(/<(?:div|span)\b(?![^>]*\brole\s*=)[^>]*\bonClick\b|<(?:div|span)\b(?![^>]*\brole\s*=)[^>]*\bonclick\s*=/i, clean)) yield { index: m.index, msg: 'Clickable div or span, use button or a' };
});
rule('missing-asset', 'P0', function* ({ clean, file, ext }) {
  if (!['.html', '.htm', '.css'].includes(ext)) return;
  if (/<base\b[^>]*href\s*=\s*["']https?:/i.test(clean)) return; // a snapshot of a live page: its assets live on the site
  const dir = path.dirname(file);
  const skip = /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#|\{|\$|~|<%|\{\{)/i;
  const check = (raw, index) => {
    const p = raw.trim().replace(/^['"]|['"]$/g, '').split(/[?#]/)[0];
    if (!p || skip.test(p) || /\{\{|<%|\$\{/.test(p)) return null;
    return fs.existsSync(path.resolve(dir, p)) ? null : { index, msg: `Missing asset: ${p}` };
  };
  const found = [];
  if (ext !== '.css') {
    for (const m of matches(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i, clean)) found.push(check(m[1], m.index));
    for (const m of matches(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i, clean)) found.push(check(m[1], m.index));
    for (const m of matches(/<link\b[^>]*\brel\s*=\s*["'](?:stylesheet|icon)["'][^>]*\bhref\s*=\s*["']([^"']+)["']/i, clean)) found.push(check(m[1], m.index));
  }
  const noScript = clean.replace(/<script[\s\S]*?<\/script>/gi, blank);
  for (const m of matches(/(?<![\w$.])url\(\s*([^)]+?)\s*\)/i, noScript)) found.push(check(m[1], m.index));
  for (const f of found) if (f) yield f;
});
// ---- v2: forms, media and document checks ----
rule('input-autocomplete', 'P1', function* ({ clean }) {
  for (const m of matches(/<input\b[^>]*\btype\s*=\s*["'](email|password|tel)["'][^>]*>/i, clean)) {
    if (!/autocomplete\s*=/i.test(m[0])) yield { index: m.index, msg: `${m[1]} input without autocomplete` };
  }
});
rule('input-label', 'P1', function* ({ clean }) {
  const fors = new Set([...matches(/<label\b[^>]*\b(?:for|htmlFor)\s*=\s*["']([^"']+)["']/i, clean)].map((x) => x[1]));
  const wrapped = [...matches(/<label\b[\s\S]*?<\/label>/i, clean)].map((x) => [x.index, x.index + x[0].length]);
  for (const m of matches(/<(?:input|select|textarea)\b[^>]*>/i, clean)) {
    const tag = m[0];
    if (/type\s*=\s*["'](?:hidden|submit|button|image|reset)["']/i.test(tag) || /aria-label(?:ledby)?\s*=/i.test(tag)) continue;
    const id = (tag.match(/\bid\s*=\s*["']([^"']+)["']/i) || [])[1];
    if ((id && fors.has(id)) || wrapped.some(([a, b]) => m.index >= a && m.index < b)) continue;
    yield { index: m.index, msg: 'Form control without a label' };
  }
});
rule('missing-title', 'P1', function* ({ clean }) {
  if (/<html\b/i.test(clean) && !/<title\b[^>]*>\s*\S/i.test(clean)) yield { index: 0, msg: 'Missing or empty <title>' };
});
rule('heading-order', 'P2', function* ({ clean, ext }) {
  if (!['.html', '.htm'].includes(ext)) return;
  let prev = 0;
  for (const m of matches(/<h([1-6])\b/i, clean)) {
    const n = +m[1];
    if (prev && n > prev + 1) { yield { index: m.index, msg: `Heading level jumps from h${prev} to h${n}` }; }
    prev = n;
  }
});
rule('link-text', 'P2', function* ({ clean }) {
  for (const m of matches(/<a\b[^>]*>([^<]{1,30})<\/a>/i, clean)) {
    if (/^\s*(click here|here|read more|more|link)\s*[.!]?\s*$/i.test(m[1])) yield { index: m.index, msg: `Generic link text "${m[1].trim()}"` };
  }
});
rule('generic-button', 'P2', function* ({ clean }) {
  for (const m of matches(/<button\b[^>]*>([^<]{1,20})<\/button>/i, clean)) {
    if (/^\s*(submit|ok|click|go)\s*$/i.test(m[1])) yield { index: m.index, msg: `Generic button label "${m[1].trim()}"` };
  }
});
rule('alt-quality', 'P2', function* ({ clean }) {
  for (const m of matches(/<img\b[^>]*\balt\s*=\s*["']([^"']+)["']/i, clean)) {
    if (/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(m[1])) yield { index: m.index, msg: `alt is a file name: ${m[1]}` };
    else if (/^(image|photo|picture|img)\b|\b(image|photo|picture) of\b/i.test(m[1])) yield { index: m.index, msg: `alt starts with "image of": say what is shown` };
  }
});
rule('img-dimensions', 'P2', function* ({ clean }) {
  if (/aspect-ratio\s*:/.test(clean)) return;
  for (const m of matches(/<img\b[^>]*>/i, clean)) {
    if (!/\bwidth\s*=/i.test(m[0]) || !/\bheight\s*=/i.test(m[0])) yield { index: m.index, msg: 'Image without width and height (layout shift)' };
  }
});
rule('first-image-lazy', 'P2', function* ({ clean }) {
  const m = clean.match(/<img\b[^>]*>/i);
  if (m && /loading\s*=\s*["']lazy["']/i.test(m[0])) yield { index: m.index, msg: 'The first image is lazy loaded' };
});
rule('font-display', 'P2', function* ({ clean }) {
  for (const m of matches(/fonts\.googleapis\.com\/css[^"'\s>]*/i, clean)) {
    if (!/display=swap/.test(m[0])) yield { index: m.index, msg: 'Google Fonts link without display=swap' };
  }
});
rule('autoplay-video', 'P1', function* ({ clean }) {
  for (const m of matches(/<video\b[^>]*\bautoplay\b[^>]*>/i, clean)) {
    if (!/\bmuted\b/i.test(m[0])) yield { index: m.index, msg: 'Autoplay video that is not muted' };
  }
});
rule('text-over-image', 'P2', function* ({ clean }) {
  for (const r of cssRules(clean)) {
    const d = Object.fromEntries(decls(r.body));
    const bg = (d['background-image'] || d.background || '');
    if (/url\(/i.test(bg) && !/gradient/i.test(bg) && d.color) yield { index: r.index, msg: 'Text over a background image: measure the contrast with probe.mjs' };
  }
});

rule('html-lang', 'P0', function* ({ clean }) {
  const m = clean.match(/<html\b[^>]*>/i);
  if (m && !/\blang\s*=/.test(m[0])) yield { index: m.index, msg: '<html> without lang' };
});
rule('viewport', 'P0', function* ({ clean }) {
  if (!/<html\b/i.test(clean)) return;
  if (!/<meta[^>]*name=["']viewport["']/i.test(clean)) yield { index: 0, msg: 'Missing viewport meta tag' };
  for (const m of matches(/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:\.0)?\b/, clean)) yield { index: m.index, msg: 'Zoom disabled in viewport meta' };
});
const COPY_RULES = [
  ['copy-hype', 'P1', /\b(?:supercharge[ds]?|seamless(?:ly)?|unlock(?:s|ed)?|revolutioni[sz]e[ds]?|game[- ]changing|magic(?:al)?|cutting[- ]edge|next[- ]gen(?:eration)?|turbocharge[ds]?|potencialize|turbine|revolucion\w+|mágic[oa]|m[aá]gic[oa]s?)\b/i, 'Hype word'],
  ['copy-greeting', 'P1', /welcome back|bem-vind[oa] de volta|bienvenid[oa] de nuevo/i, 'Greeting headline'],
  ['copy-claim', 'P1', /(?:trusted|loved) by [\d,.]+\+?|\b10x (?:faster|better|more)\b|\b[\d,.]+\+ (?:teams|companies|users)\b/i, 'Unverifiable claim'],
  ['copy-placeholder', 'P1', /lorem ipsum|\[X\]|\b123,456\b|\b(?:john|jane) doe\b/i, 'Placeholder content'],
];
for (const [id, sev, re, msg] of COPY_RULES) {
  rule(id, sev, function* ({ textNodes }) {
    for (const n of textNodes) { const m = n.text.match(re); if (m) yield { index: n.index + m.index, msg: `${msg}: "${m[0]}"` }; }
  });
}
rule('copy-exclaim', 'P2', function* ({ textNodes }) {
  for (const n of textNodes) { const i = n.text.search(/\w!(?:\s|$)/); if (i >= 0) yield { index: n.index + i, msg: 'Exclamation mark in interface text' }; }
});
rule('hardcoded-colors', 'P1', function* ({ clean }) {
  const css = clean.replace(/--[\w-]+\s*:[^;}]*;?/g, blank).replace(/:root\s*\{[^}]*\}|\[data-theme[^\]]*\]\s*\{[^}]*\}/g, blank);
  const lits = [...matches(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/, css.replace(/<svg[\s\S]*?<\/svg>/gi, blank))];
  const tokens = [...matches(/--[\w-]+\s*:\s*(?:#|rgb|hsl)/, clean)].length;
  if (tokens >= 6 && lits.length > 4) yield { index: lits[0].index, msg: `${lits.length} hard-coded colors outside the token file` };
  else if (tokens < 6 && lits.length > 12) yield { index: lits[0].index, msg: `${lits.length} hard-coded colors and no token file` };
});
rule('reduced-motion', 'P2', function* ({ clean, ext }) {
  if (!['.css', '.html', '.htm', '.scss', '.vue', '.svelte', '.astro'].includes(ext)) return;
  const m = clean.match(/\btransition\s*:|\banimation\s*:|@keyframes/);
  if (m && !/prefers-reduced-motion|motion-reduce:|motion-safe:/.test(clean)) yield { index: m.index, msg: 'Motion without a prefers-reduced-motion rule' };
});
rule('contrast', 'P1', function* ({ clean }) {
  const pairs = [['--text', '--bg', 4.5], ['--text-2', '--bg', 4.5], ['--text-3', '--bg', 4.5], ['--text-2', '--surface', 4.5], ['--accent-ink', '--accent', 4.5]];
  for (const r of cssRules(clean)) {
    const vars = {};
    for (const [p, v] of decls(r.body)) if (p.startsWith('--')) { const c = parseColor(v); if (c) vars[p] = c; }
    for (const [fg, bg, min] of pairs) {
      if (vars[fg] && vars[bg]) {
        const c = contrast(vars[fg], vars[bg]);
        if (c < min) yield { index: r.index, msg: `Contrast ${c.toFixed(2)}:1 for ${fg} on ${bg}, needs ${min}:1` };
      }
    }
  }
});

// ---------- run ----------
function textNodesOf(clean) {
  const noCode = clean.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, blank);
  return [...matches(/>([^<>{}]+)</, noCode)].filter((m) => m[1].trim()).map((m) => ({ text: m[1], index: m.index + 1 }));
}
function checkFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  const clean = stripComments(text);
  const ctx = { text, clean, textNodes: textNodesOf(clean), ext: path.extname(file).toLowerCase(), file };
  const lineOf = makeLineOf(text);
  const out = [];
  const seen = new Set();
  for (const r of RULES) {
    for (const f of r.fn(ctx)) {
      const line = lineOf(f.index), key = `${r.id}:${line}:${f.msg}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ rule: r.id, sev: r.sev, file, line, msg: f.msg });
    }
  }
  return out;
}
function collect(p, acc = []) {
  const st = fs.statSync(p);
  if (st.isFile()) { if (EXT.has(path.extname(p).toLowerCase())) acc.push(p); return acc; }
  for (const e of fs.readdirSync(p)) if (!SKIP.has(e)) collect(path.join(p, e), acc);
  return acc;
}

export function verify(target) { return collect(target).flatMap(checkFile); }

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (isMain) {
  const args = process.argv.slice(2);
  const target = args.find((a) => !a.startsWith('--'));
  const json = args.includes('--json'), strict = args.includes('--strict');
  const max = +(args.find((a) => a.startsWith('--max='))?.slice(6) || 5);
  if (!target || !fs.existsSync(target)) { console.error('Usage: node verify.mjs <file|dir> [--json] [--strict] [--max=5]'); process.exit(2); }
  const found = verify(target).sort((a, b) => a.sev.localeCompare(b.sev) || a.file.localeCompare(b.file) || a.line - b.line);
  const count = (s) => found.filter((f) => f.sev === s).length;
  const blocking = count('P0') + count('P1') + (strict ? count('P2') : 0);
  if (json) {
    console.log(JSON.stringify({ p0: count('P0'), p1: count('P1'), p2: count('P2'), pass: blocking === 0, findings: found }, null, 2));
  } else {
    const per = {};
    for (const f of found) {
      per[f.rule] = (per[f.rule] || 0) + 1;
      if (per[f.rule] <= max) console.log(`${f.sev}  ${f.rule.padEnd(18)} ${path.relative(process.cwd(), f.file)}:${f.line}  ${f.msg}`);
    }
    for (const [r, n] of Object.entries(per)) if (n > max) console.log(`      ${r}: ${n - max} more`);
    console.log(`\nP0 ${count('P0')}  P1 ${count('P1')}  P2 ${count('P2')}  ->  ${blocking === 0 ? 'PASS' : 'FAIL'}`);
  }
  process.exit(blocking === 0 ? 0 : 1);
}
