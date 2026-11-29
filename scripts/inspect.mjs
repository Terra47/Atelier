#!/usr/bin/env node
// Atelier inspect: static metrics about the structure and the visual system of a UI.
// Usage: node inspect.mjs <file|dir> [--json]
// It counts things (inputs, actions, type sizes, colors, spacing values, states) and raises signals
// that the audit's second layer reads. It never judges design on its own. No dependencies.

import fs from 'node:fs';
import path from 'node:path';

const EXT = new Set(['.html', '.htm', '.css', '.scss', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage']);
const TW_SIZE = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, '2xl': 24, '3xl': 30, '4xl': 36, '5xl': 48, '6xl': 60, '7xl': 72, '8xl': 96, '9xl': 128 };
const TW_WEIGHT = { thin: 100, extralight: 200, light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };

const blank = (m) => m.replace(/[^\n]/g, ' ');
const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank);
const all = (re, t) => [...t.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'))];
const pxOf = (v) => (/rem|em/.test(v) ? parseFloat(v) * 16 : parseFloat(v));

function hex(c) {
  c = c.toLowerCase();
  let m = c.match(/^#([0-9a-f]{3})$/);
  if (m) return '#' + [...m[1]].map((x) => x + x).join('');
  m = c.match(/^#([0-9a-f]{6})/);
  if (m) return '#' + m[1];
  m = c.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (m) return '#' + [m[1], m[2], m[3]].map((x) => Math.round(+x).toString(16).padStart(2, '0')).join('');
  return null;
}
function hueOf(h) {
  const r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return null;
  const s = d / (1 - Math.abs(2 * l - 1));
  if (s < 0.25 || l < 0.1 || l > 0.93) return null;
  let hh = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return Math.round(((hh * 60 + 360) % 360) / 30) % 12;
}

function analyze(raw) {
  const t = strip(raw);
  const noCode = t.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, blank);
  const m = { tags: {}, controls: 0, actions: 0, sizes: [], weights: [], families: [], colors: [], spacing: [], radii: [], shadows: 0, upper: 0, words: 0, h1: [], labels: [], paragraphs: [], excl: 0, states: {}, mq: [] };
  for (const tag of ['a', 'button', 'img', 'svg', 'form', 'table', 'video', 'section', 'nav', 'header', 'footer', 'select', 'textarea', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']) m.tags[tag] = all(new RegExp(`<${tag}[\\s>]`, 'i'), noCode).length;
  m.controls = all(/<input\b(?![^>]*type\s*=\s*["'](?:hidden|submit|button|image)["'])/i, noCode).length + m.tags.select + m.tags.textarea;
  m.actions = m.tags.button + all(/<a\b[^>]*class(?:Name)?\s*=\s*["'][^"']*\b(?:btn|button|cta)\b/i, noCode).length;
  m.imgNoAlt = all(/<img\b(?![^>]*\balt\s*=)[^>]*>/i, noCode).length;
  m.lang = /<html\b[^>]*\blang\s*=/i.test(t) || !/<html\b/i.test(t);
  m.viewport = /name=["']viewport["']/i.test(t) || !/<html\b/i.test(t);

  for (const x of all(/font-size\s*:\s*(\d*\.?\d+)(px|rem|em)/, t)) m.sizes.push(Math.round(pxOf(x[1] + x[2]) * 10) / 10);
  for (const x of all(/\btext-(xs|sm|base|lg|xl|[2-9]xl)\b/, t)) m.sizes.push(TW_SIZE[x[1]]);
  for (const x of all(/\btext-\[(\d+)px\]/, t)) m.sizes.push(+x[1]);
  for (const x of all(/font-weight\s*:\s*(\d{3})/, t)) m.weights.push(+x[1]);
  for (const x of all(/\bfont-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)\b/, t)) m.weights.push(TW_WEIGHT[x[1]]);
  for (const x of all(/font-family\s*:\s*([^;}{]+)/, t)) { const f = x[1].split(',')[0].replace(/["']/g, '').trim(); if (f && !f.startsWith('var(')) m.families.push(f); }
  for (const x of all(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\([^)]*\)/, t.replace(/<svg[\s\S]*?<\/svg>/gi, blank))) { const h = hex(x[0]); if (h) m.colors.push(h); }
  for (const x of all(/(?:padding|margin|gap|row-gap|column-gap)(?:-[a-z]+)?\s*:\s*([^;}{]+)/, t)) for (const v of x[1].matchAll(/(-?\d*\.?\d+)(px|rem)\b/g)) m.spacing.push(Math.abs(Math.round(pxOf(v[0]) * 10) / 10));
  for (const x of all(/border-radius\s*:\s*([^;}{]+)/, t)) m.radii.push(x[1].trim());
  m.shadows = all(/box-shadow\s*:/, t).length + all(/\bshadow-(?:sm|md|lg|xl|2xl)\b/, t).length;
  m.upper = all(/text-transform\s*:\s*uppercase|\buppercase\b/, t).length;
  m.states = {
    hover: all(/:hover|\bhover:/, t).length, focusVisible: all(/focus-visible/, t).length, disabled: all(/:disabled|\bdisabled:|\bdisabled\b/, t).length,
    dark: /prefers-color-scheme\s*:\s*dark|data-theme|\bdark:/.test(t), reducedMotion: /prefers-reduced-motion|motion-reduce:/.test(t),
  };
  m.mq = [...new Set(all(/@media[^{]*?(\d+)px/, t).map((x) => +x[1]))].sort((a, b) => a - b);

  const nodes = all(/>([^<>{}]+)</, noCode).map((x) => x[1].replace(/\s+/g, ' ').trim()).filter(Boolean);
  for (const n of nodes) m.words += n.split(' ').length;
  for (const x of all(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i, noCode)) m.h1.push(x[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  for (const x of all(/<button\b[^>]*>([\s\S]*?)<\/button>/i, noCode)) { const s = x[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); if (s) m.labels.push(s); }
  for (const x of all(/<p\b[^>]*>([\s\S]*?)<\/p>/i, noCode)) m.paragraphs.push(x[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').length);
  m.excl = nodes.filter((n) => /\w!(\s|$)/.test(n)).length;
  return m;
}

function merge(a, b) {
  if (!a) return b;
  for (const k of ['sizes', 'weights', 'families', 'colors', 'spacing', 'radii', 'h1', 'labels', 'paragraphs', 'mq']) a[k] = a[k].concat(b[k]);
  for (const k of Object.keys(a.tags)) a.tags[k] += b.tags[k];
  for (const k of ['controls', 'actions', 'shadows', 'upper', 'words', 'excl', 'imgNoAlt']) a[k] += b[k];
  for (const k of ['hover', 'focusVisible', 'disabled']) a.states[k] += b.states[k];
  a.states.dark ||= b.states.dark; a.states.reducedMotion ||= b.states.reducedMotion;
  a.lang &&= b.lang; a.viewport &&= b.viewport;
  return a;
}
function collect(p, acc = []) {
  const st = fs.statSync(p);
  if (st.isFile()) { if (EXT.has(path.extname(p).toLowerCase())) acc.push(p); return acc; }
  for (const e of fs.readdirSync(p)) if (!SKIP.has(e)) collect(path.join(p, e), acc);
  return acc;
}
const uniq = (a) => [...new Set(a)];
const sortNum = (a) => uniq(a).sort((x, y) => x - y);

export function inspect(target) {
  let m = null;
  for (const f of collect(target)) m = merge(m, analyze(fs.readFileSync(f, 'utf8')));
  if (!m) return null;
  const sizes = sortNum(m.sizes), weights = sortNum(m.weights), colors = uniq(m.colors);
  const hues = uniq(colors.map(hueOf).filter((h) => h !== null));
  const spacing = sortNum(m.spacing).filter((v) => v > 0), off = spacing.filter((v) => v >= 3 && v % 4 !== 0);
  const radii = uniq(m.radii), words = (s) => s.split(' ').filter(Boolean).length;
  const metrics = {
    structure: { controls: m.controls, actions: m.actions, links: m.tags.a, images: m.tags.img, headings: { h1: m.tags.h1, h2: m.tags.h2, h3: m.tags.h3 }, sections: m.tags.section, forms: m.tags.form, tables: m.tags.table },
    type: { sizes, weights, families: uniq(m.families), uppercaseUses: m.upper },
    color: { distinct: colors.length, chromaticHues: hues.length },
    space: { distinct: spacing.length, offScale: off, offScalePercent: spacing.length ? Math.round((off.length / spacing.length) * 100) : 0 },
    shape: { radii: radii.length, shadows: m.shadows },
    copy: { words: m.words, h1: m.h1, h1Words: m.h1.map(words), buttonLabels: m.labels.slice(0, 12), avgButtonWords: m.labels.length ? Math.round((m.labels.reduce((s, l) => s + words(l), 0) / m.labels.length) * 10) / 10 : 0, longestParagraph: Math.max(0, ...m.paragraphs), exclamations: m.excl },
    states: m.states, breakpoints: m.mq, a11y: { imagesWithoutAlt: m.imgNoAlt, lang: m.lang, viewport: m.viewport },
  };
  const s = [];
  if (m.controls > 5) s.push(`${m.controls} form controls: a reduction candidate, ask which can be deferred or removed`);
  if (m.actions > 3) s.push(`${m.actions} actions: many competing actions`);
  if (m.tags.h1 !== 1 && m.tags.h1 + m.tags.h2 + m.tags.h3 > 0) s.push(`${m.tags.h1} h1 elements, expected one`);
  if (m.h1.length && (words(m.h1[0]) > 12 || words(m.h1[0]) < 2)) s.push(`h1 has ${words(m.h1[0])} words`);
  if (sizes.length > 7) s.push(`${sizes.length} font sizes: the type scale is loose`);
  if (sizes.length && sizes[0] < 12) s.push(`smallest text is ${sizes[0]}px`);
  if (weights.length > 3) s.push(`${weights.length} font weights`);
  if (metrics.type.families.length > 2) s.push(`${metrics.type.families.length} font families`);
  if (colors.length > 14) s.push(`${colors.length} distinct colors`);
  if (hues.length > 3) s.push(`${hues.length} chromatic hues: more than one accent`);
  if (metrics.space.offScalePercent > 20) s.push(`${metrics.space.offScalePercent}% of spacing values are off the 4px scale`);
  if (radii.length > 4) s.push(`${radii.length} border radii`);
  if (m.shadows > 3) s.push(`${m.shadows} shadows`);
  if (!m.states.hover) s.push('no hover states');
  if (!m.states.focusVisible) s.push('no focus-visible styles');
  if (!m.states.reducedMotion && m.states.hover) s.push('no prefers-reduced-motion rule');
  if (m.excl) s.push(`${m.excl} text nodes with exclamation marks`);
  return { metrics, signals: s };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (isMain) {
  const args = process.argv.slice(2);
  const target = args.find((a) => !a.startsWith('--'));
  if (!target || !fs.existsSync(target)) { console.error('Usage: node inspect.mjs <file|dir> [--json]'); process.exit(2); }
  const r = inspect(target);
  if (!r) { console.error('No supported files found.'); process.exit(2); }
  if (args.includes('--json')) console.log(JSON.stringify(r, null, 2));
  else {
    const x = r.metrics;
    console.log(`structure  controls ${x.structure.controls}, actions ${x.structure.actions}, links ${x.structure.links}, images ${x.structure.images}, h1/h2/h3 ${x.structure.headings.h1}/${x.structure.headings.h2}/${x.structure.headings.h3}, sections ${x.structure.sections}`);
    console.log(`type       sizes [${x.type.sizes.join(', ')}], weights [${x.type.weights.join(', ')}], families [${x.type.families.join(', ')}], uppercase ${x.type.uppercaseUses}`);
    console.log(`color      ${x.color.distinct} distinct, ${x.color.chromaticHues} chromatic hues`);
    console.log(`space      ${x.space.distinct} distinct values, ${x.space.offScalePercent}% off the 4px scale${x.space.offScale.length ? ` (${x.space.offScale.slice(0, 8).join(', ')})` : ''}`);
    console.log(`shape      ${x.shape.radii} radii, ${x.shape.shadows} shadows`);
    console.log(`copy       ${x.copy.words} words, h1 "${(x.copy.h1[0] || '').slice(0, 70)}" (${x.copy.h1Words[0] ?? 0} words), buttons [${x.copy.buttonLabels.slice(0, 6).join(' | ')}]`);
    console.log(`states     hover ${x.states.hover}, focus-visible ${x.states.focusVisible}, disabled ${x.states.disabled}, dark ${x.states.dark}, reduced-motion ${x.states.reducedMotion}; breakpoints [${x.breakpoints.join(', ')}]`);
    console.log(`a11y       images without alt ${x.a11y.imagesWithoutAlt}, lang ${x.a11y.lang}, viewport ${x.a11y.viewport}`);
    console.log(r.signals.length ? '\nsignals:\n- ' + r.signals.join('\n- ') : '\nsignals: none');
  }
}
