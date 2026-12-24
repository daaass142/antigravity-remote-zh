import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function readUtf8(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

function stripNodeExports(source) {
  return source.replace(/\n*\/\/ @node-exports-start[\s\S]*?\/\/ @node-exports-end\s*/g, '\n').trim();
}

function indentBlock(source, spaces = 2) {
  const pad = ' '.repeat(spaces);
  return source
    .split('\n')
    .map((line) => (line.length > 0 ? pad + line : line))
    .join('\n');
}

function build() {
  const meta = readUtf8('src/meta.js').trim();
  if (!meta.startsWith('// ==UserScript==') || !meta.includes('// ==/UserScript==')) {
    throw new Error('src/meta.js must contain a valid ==UserScript== header block.');
  }
  const pkg = JSON.parse(readUtf8('package.json'));
  const scriptVersion = String(pkg.version || '').trim();
  const metaVersionMatch = meta.match(/\/\/ @version\s+(\S+)/);
  if (!scriptVersion || !metaVersionMatch || metaVersionMatch[1] !== scriptVersion) {
    throw new Error(`Version mismatch: package.json=${scriptVersion}, src/meta.js=${metaVersionMatch ? metaVersionMatch[1] : 'missing'}`);
  }

  const exact = JSON.parse(readUtf8('src/i18n/exact.json'));
  const extra = JSON.parse(readUtf8('src/i18n/extra.json'));
  const patterns = JSON.parse(readUtf8('src/i18n/patterns.json'));

  if (!exact || typeof exact !== 'object' || Array.isArray(exact)) {
    throw new Error('src/i18n/exact.json must be a JSON object.');
  }
  if (!extra || typeof extra !== 'object' || Array.isArray(extra)) {
    throw new Error('src/i18n/extra.json must be a JSON object.');
  }
  if (!Array.isArray(patterns)) {
    throw new Error('src/i18n/patterns.json must be a JSON array.');
  }

  const mergedExact = Object.assign({}, exact, extra);

  for (let i = 0; i < patterns.length; i++) {
    const entry = patterns[i];
    if (!entry || typeof entry.regex !== 'string' || typeof entry.replacement !== 'string') {
      throw new Error(`Invalid pattern entry at index ${i} in src/i18n/patterns.json`);
    }
    new RegExp(entry.regex);
  }

  const autoTranslate = stripNodeExports(readUtf8('src/features/auto-translate.js'));
  const i18nEngine = stripNodeExports(readUtf8('src/core/i18n-engine.js'));
  const domBus = stripNodeExports(readUtf8('src/core/dom-bus.js'));
  const uiEnhancements = stripNodeExports(readUtf8('src/features/ui-enhancements.js'));
  const branchIndicator = stripNodeExports(readUtf8('src/features/branch-indicator.js'));
  const quotaIndicator = stripNodeExports(readUtf8('src/features/quota-indicator.js'));
  const pageTitle = stripNodeExports(readUtf8('src/features/page-title.js'));
  const main = stripNodeExports(readUtf8('src/main.js'));

  const i18nDataJson = JSON.stringify({ exact: mergedExact, patterns }, null, 2);

  const bundle = [
    meta,
    '',
    '(function () {',
    "  'use strict';",
    '',
    indentBlock('var AGY_SCRIPT_VERSION = ' + JSON.stringify(scriptVersion) + ';'),
    '',
    indentBlock('var I18N_DATA = ' + i18nDataJson + ';'),
    '',
    indentBlock(autoTranslate),
    '',
    indentBlock(i18nEngine),
    '',
    indentBlock(domBus),
    '',
    indentBlock(uiEnhancements),
    '',
    indentBlock(branchIndicator),
    '',
    indentBlock(quotaIndicator),
    '',
    indentBlock(pageTitle),
    '',
    indentBlock(main),
    '',
    '  bootstrapAntigravityZh(I18N_DATA);',
    '})();',
    ''
  ].join('\n');

  const distDir = path.join(ROOT_DIR, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const outPath = path.join(distDir, 'antigravity-remote-zh.user.js');
  fs.writeFileSync(outPath, bundle, 'utf8');

  const exactCount = Object.keys(mergedExact).length;
  const patternCount = patterns.length;
  const sizeKb = (Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(1);
  console.log(
    `Built dist/antigravity-remote-zh.user.js (${sizeKb} KB, ${exactCount} exact entries, ${patternCount} patterns)`
  );
}

build();
