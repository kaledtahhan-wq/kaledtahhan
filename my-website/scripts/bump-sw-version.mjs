'use strict';
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const swPath = join(root, 'sw.js');
const sw = readFileSync(swPath, 'utf8');

const CACHE_RE = /^const CACHE = '(altahhan-[\w-]+)';$/m;
const current = sw.match(CACHE_RE);
if (!current) {
  console.error('[bump] ERROR: sw.js CACHE line not found');
  process.exit(1);
}

const stamp = Date.now().toString(36);
const next = current[1].replace(/-[\w]+$/, '') + '-' + stamp;

writeFileSync(swPath, sw.replace(CACHE_RE, "const CACHE = '" + next + "';"), 'utf8');
console.log('[bump] SW cache -> ' + next);
