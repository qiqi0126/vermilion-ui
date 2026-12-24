#!/usr/bin/env node
/* Vermilion UI · zero-dependency repository validator
   Usage: node scripts/validate.mjs
   Exits 1 on any error, 0 when the structure is clean. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const self = path.basename(fileURLToPath(import.meta.url));
const errors = [];
const warnings = [];

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'coverage']);
const TEXT_EXT = new Set(['.md', '.html', '.css', '.js', '.mjs', '.cjs', '.json', '.yml', '.yaml', '.txt']);

function fail(file, message) { errors.push(`${rel(file)}: ${message}`); }
function warn(file, message) { warnings.push(`${rel(file)}: ${message}`); }
function rel(file) { return path.relative(root, file).replaceAll('\\', '/') || '.'; }

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name), out);
    } else {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

function parseJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (error) { fail(file, `JSON parse error: ${error.message}`); return undefined; }
}

function checkJs(file) {
  const code = fs.readFileSync(file, 'utf8');
  try { new vm.Script(code, { filename: file }); }
  catch (error) { fail(file, `JS syntax error: ${error.message}`); }
  if (/console\.(log|debug)\(/.test(code)) warn(file, 'console.log/debug left in source');
  if (/\bsetTimeout\s*\(/.test(code) && !/\bclearTimeout\s*\(/.test(code) && file.includes('/kit/')) {
    warn(file, 'setTimeout without clearTimeout; verify cleanup');
  }
}

function checkCss(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const css = raw.replace(/\/\*[\s\S]*?\*\//g, '');
  let depth = 0;
  for (let i = 0; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') depth -= 1;
    if (depth < 0) { fail(file, `extra } at line ${lineOf(css, i)}`); return; }
  }
  if (depth !== 0) fail(file, `unbalanced braces (depth=${depth})`);

  const blockRe = /([^{}]+)\{([^{}]*)\}/g;
  let block;
  while ((block = blockRe.exec(css)) !== null) {
    const selector = block[1].trim().replace(/\s+/g, ' ');
    const body = block[2];
    if (!selector || selector.startsWith('@')) continue;

    const isButtonRoot = /(^|[\s,])\.v-button(?:\.[\w-]+)?$/.test(selector) && !/__|::/.test(selector);
    if (isButtonRoot && /(?<![-a-z])height\s*:/.test(body)) {
      fail(file, `fixed height on ${selector}; use min-height`);
    }
    if (/white-space\s*:\s*nowrap/.test(body) && !/text-overflow\s*:/.test(body) && !/overflow\s*:\s*hidden/.test(body)) {
      warn(file, `nowrap without ellipsis/overflow in ${selector}`);
    }
  }

  if (file.endsWith('components.css')) {
    if (!/\.v-button__label\s*\{[^}]*min-width\s*:\s*0/.test(raw)) fail(file, 'v-button__label must declare min-width: 0');
    if (!/\.v-button__label\s*\{[^}]*overflow\s*:\s*hidden/.test(raw)) fail(file, 'v-button__label must declare overflow: hidden');
    if (!/\.v-button--wrap\s+\.v-button__label\s*\{[^}]*white-space\s*:\s*normal/.test(raw)) fail(file, 'wrap mode must allow white-space: normal');
  }
  const urls = [...css.matchAll(/url\((['"]?)(https?:\/\/[^)'"]+)\1\)/g)];
  if (urls.length) warn(file, `remote CSS resource: ${urls[0][2]}`);
}

function checkHtml(file) {
  let html = fs.readFileSync(file, 'utf8');
  html = html.replace(/<!--[\s\S]*?-->/g, '');

  for (const match of html.matchAll(/\b(?:href|src)\s*=\s*"([^"]+)"/g)) {
    const ref = match[1].trim();
    if (!ref || ref.startsWith('#') || /^(https?:|data:|mailto:|javascript:)/i.test(ref)) continue;
    const target = path.resolve(path.dirname(file), ref.split('#')[0].split('?')[0]);
    if (!fs.existsSync(target)) fail(file, `missing HTML asset: ${ref}`);
  }
  for (const match of html.matchAll(/location\.href\s*=\s*'([^']+)'/g)) {
    if (!fs.existsSync(path.resolve(path.dirname(file), match[1]))) fail(file, `missing redirect target: ${match[1]}`);
  }

  const stripped = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script></script>')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '<style></style>');
  const tagRe = /<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g;
  const stack = [];
  let match;
  while ((match = tagRe.exec(stripped)) !== null) {
    const [, closing, name, attrs, selfClosing] = match;
    const lower = name.toLowerCase();
    if (closing) {
      const top = stack.pop();
      if (!top || top.name !== lower) {
        fail(file, `tag mismatch </${name}> at line ${lineOf(stripped, match.index)}`);
        continue;
      }
      continue;
    }
    if (selfClosing || VOID.has(lower)) continue;
    stack.push({ name: lower, line: lineOf(stripped, match.index) });
    if (lower === 'img' && !/\balt\s*=/.test(attrs)) warn(file, `img missing alt at line ${lineOf(stripped, match.index)}`);
  }
  if (stack.length) {
    const top = stack[stack.length - 1];
    fail(file, `unclosed <${top.name}> at line ${top.line}`);
  }
}

function checkMarkdown(file) {
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    let dest = match[1].trim();
    if (dest.startsWith('<') && dest.endsWith('>')) dest = dest.slice(1, -1);
    dest = dest.split(/\s+"/)[0];
    if (!dest || dest.startsWith('#') || /^(https?:|mailto:|data:)/i.test(dest)) continue;
    const clean = dest.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(file), decodeURIComponent(clean));
    if (!fs.existsSync(target)) fail(file, `broken link: ${dest}`);
  }
}

function checkPlaceholders(file) {
  if (file.endsWith(path.sep + 'scripts' + path.sep + self)) return;
  const text = fs.readFileSync(file, 'utf8');
  const patterns = [
    [/\bTODO\b/, 'TODO marker'],
    [/\bTBD\b/, 'TBD marker'],
    [/\bFIXME\b/, 'FIXME marker'],
    [/Lorem ipsum/i, 'Lorem ipsum filler'],
    [/\{\{[^}]+\}\}/, 'unresolved template marker']
  ];
  for (const [re, label] of patterns) {
    if (re.test(text)) fail(file, `unfinished placeholder: ${label}`);
  }
}

function main() {
  const required = [
    'README.md', 'README.zh-CN.md', 'README.en.md', 'SKILL.md', 'LICENSE', 'index.html', '.nojekyll',
    'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'CHANGELOG.md',
    'assets/kit/css/tokens.css', 'assets/kit/css/base.css', 'assets/kit/css/motion.css',
    'assets/kit/css/components.css', 'assets/kit/js/ui.js',
    'assets/demo/index.html', 'assets/demo/index.en.html', 'assets/demo/components.html',
    'assets/demo/showcase.png', 'docs/zh/01-art-direction.md', 'docs/en/01-art-direction.md',
    'scripts/validate.mjs', '.github/workflows/validate.yml'
  ];
  for (const item of required) {
    if (!fs.existsSync(path.join(root, item))) fail(root, `required file missing: ${item}`);
  }

  const zhDocs = fs.readdirSync(path.join(root, 'docs/zh')).filter((f) => f.endsWith('.md')).sort();
  const enDocs = fs.readdirSync(path.join(root, 'docs/en')).filter((f) => f.endsWith('.md')).sort();
  if (zhDocs.join('|') !== enDocs.join('|')) {
    fail(root, `bilingual docs mismatch: zh=[${zhDocs.join(', ')}] en=[${enDocs.join(', ')}]`);
  }
  for (const name of zhDocs) {
    const zh = fs.readFileSync(path.join(root, 'docs/zh', name), 'utf8').trim();
    const en = fs.readFileSync(path.join(root, 'docs/en', name), 'utf8').trim();
    if (zh.length < 500) fail(root, `Chinese doc too short: docs/zh/${name}`);
    if (en.length < 500) fail(root, `English doc too short: docs/en/${name}`);
  }

  const files = walk(root);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (ext === '.json') parseJson(file);
    if (ext === '.js' || ext === '.cjs') checkJs(file);
    if (ext === '.css') checkCss(file);
    if (ext === '.html') checkHtml(file);
    if (ext === '.md') checkMarkdown(file);
    if (TEXT_EXT.has(ext)) checkPlaceholders(file);
  }

  const htmlDemos = ['assets/demo/index.html', 'assets/demo/index.en.html'];
  for (const demo of htmlDemos) {
    const html = fs.readFileSync(path.join(root, demo), 'utf8');
    if (!/<html\b[^>]*\blang="(zh-CN|en)"/.test(html)) fail(path.join(root, demo), 'missing html lang');
    if (demo.endsWith('.en.html') && /[\u4e00-\u9fff]/.test(html)) fail(path.join(root, demo), 'English demo contains CJK copy');
  }

  for (const item of errors) console.log(`ERROR  ${item}`);
  for (const item of warnings) console.log(`WARN   ${item}`);
  console.log('');
  console.log(`Scanned ${files.length} files: ${errors.length} errors / ${warnings.length} warnings`);
  if (errors.length) process.exit(1);
  console.log('PASS · structure clean. Visual acceptance is still required.');
}

main();
