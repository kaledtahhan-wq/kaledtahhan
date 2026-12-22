'use strict';
/*
 * Static build for مركز الطحان.
 *
 * What it does (output -> dist/, which Vercel serves as outputDirectory):
 *   1. Copies the shipped static surface (pages, assets, sw, manifest, ...) into dist/.
 *   2. Externalises every inline <script> block into /assets/gen/<page>.gen.js and
 *      loads it with `defer`, so no `script-src 'unsafe-inline'` is ever required.
 *   3. Rewrites every inline event handler (onclick/oninput/onerror/...) into a
 *      data-act attribute and emits one shared delegated dispatcher
 *      (/assets/gen/csp-handlers.js), so inline handlers stop being needed too.
 *   4. Minifies every .js/.css asset with esbuild.
 *   5. Fails loudly if any inline script or handler survives the transform.
 *
 * The api/ and lib/ trees are intentionally NOT copied: they stay at the project
 * root so Vercel keeps deploying them as serverless functions.
 */
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const GEN = 'assets/gen';

const SKIP_TOP = new Set([
  'node_modules', '.git', '.github', '.vercel', 'dist', 'archive',
  'tests', 'scripts', 'api', 'lib', 'brosted-alkosour-website', 'design-system', 'tahan-bot',
  'my-video', '.agents', 'audit',
]);
const SKIP_FILES = [
  /(^|[\\/])package(-lock)?\.json$/,
  /(^|[\\/])\.env/i,
  /(^|[\\/])\.gitignore$/,
  /(^|[\\/])\.vercelignore$/,
  /(^|[\\/])preview-server\.js$/,
  /(^|[\\/])tmp-marker\.patch$/,
  /(^|[\\/])t2\.json$/,
  /(^|[\\/])index-recovered\.html$/,
  /(^|[\\/])vercel\.json$/,
  /(^|[\\/])\$null$/,
  /\.md$/i,
  /preview.*\.html$/i,
  /\.(exe|msi|dll|so|dylib)$/i,
  /\.bak$/i,
  /\.backup\./i,
  /index\.backup/i,
  /_probe\./i,
  /_head\./i,
  /atlas-data-pack\.zip$/i,
  /(^|[\\/])(quiz-model|quiz-neuro|courses-model|tarsheehi|namathej_|nav-beeorder)/i,
  /(^|[\\/])beeorder-manifest\.webmanifest$/i,
  /(^|[\\/])assets[\\/]store[\\/]/i,
  /media-generation/i,
  /\.zip$/i,
];
const HTML_FILES = readdirSync(ROOT).filter((f) => f.endsWith('.html') && !/preview/i.test(f));

const registry = new Map(); // hash -> body source
const events = new Set();

function shouldSkip(srcPath) {
  const rel = relative(ROOT, srcPath);
  if (!rel) return false;
  const top = rel.split(/[\\/]/)[0];
  if (SKIP_TOP.has(top)) return true;
  return SKIP_FILES.some((re) => re.test(rel));
}

function copyTree(src, dest) {
  for (const name of readdirSync(src)) {
    const s = join(src, name);
    const d = join(dest, name);
    if (shouldSkip(s)) continue;
    if (statSync(s).isDirectory()) {
      if (false) {
      } else {
        mkdirSync(d, { recursive: true });
        copyTree(s, d);
      }
    } else {
      cpSync(s, d);
    }
  }
}

function hashBody(body) {
  return createHash('sha256').update(body).digest('hex').slice(0, 12);
}

// onclick="..." / oninput="..." / onerror="..." -> data-act="<hash>"
const HANDLER_RE = /\s(on[a-z]+)\s*=\s*"([^"]*)"/g;
function transformHandlers(text) {
  return text.replace(HANDLER_RE, (m, attr, body) => {
    events.add(attr.slice(2).toLowerCase());
    const h = hashBody(body);
    if (!registry.has(h)) registry.set(h, body);
    return ` data-act="${h}"`;
  });
}

const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
function isExecutableInline(attrs) {
  if (/\bsrc\s*=/i.test(attrs)) return false;
  const m = /\btype\s*=\s*["']([^"']+)["']/i.exec(attrs);
  if (!m) return true;
  const type = m[1].toLowerCase();
  return /(java|ecma)script/.test(type) || type === 'module';
}

function externaliseScripts(html, pageName) {
  const base = pageName.replace(/\.html$/i, '');
  const bodies = [];
  for (const m of html.matchAll(SCRIPT_RE)) {
    if (!isExecutableInline(m[1])) continue;
    if (/\btype\s*=\s*["']module["']/i.test(m[1])) {
      throw new Error(`inline ES module in ${pageName}: cannot merge safely`);
    }
    bodies.push(m[2]);
  }
  if (!bodies.length) return html;
  const code = bodies.join('\n;\n');
  // اسم الملف يتضمن بصمة المحتوى: أي تغيير في السكربت يعطي رابطاً جديداً، فلا يبقى
  // الزائر عالقاً بنسخة قديمة بفضل التخزين المؤقت immutable المطبّق على /assets/.
  const name = base + '.gen.' + hashBody(code) + '.js';
  mkdirSync(join(DIST, GEN), { recursive: true });
  writeFileSync(join(DIST, GEN, name), code, 'utf8');
  let i = 0;
  return html.replace(SCRIPT_RE, (full, attrs) => {
    if (!isExecutableInline(attrs)) return full;
    return i++ === 0 ? `<script defer src="${GEN}/${name}"></script>` : '';
  });
}

function injectHandlersScript(html, name) {
  if (html.includes(`${GEN}/${name}`)) return html;
  const tag = `<script defer src="${GEN}/${name}"></script>`;
  if (/<head[^>]*>/i.test(html)) return html.replace(/<head([^>]*)>/i, `<head$1>\n${tag}`);
  return tag + '\n' + html;
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

async function minify(file) {
  const ext = extname(file).toLowerCase();
  if (ext !== '.js' && ext !== '.css') return { before: 0, after: 0 };
  const before = readFileSync(file, 'utf8');
  const res = await transform(before, {
    loader: ext === '.css' ? 'css' : 'js',
    minify: true,
    charset: 'utf8',
    legalComments: 'none',
  });
  writeFileSync(file, res.code, 'utf8');
  return { before: before.length, after: res.code.length };
}

async function main() {
  const t0 = Date.now();
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });
  copyTree(ROOT, DIST);

  // 1) HTML: handlers first (so extracted JS carries data-act), then split scripts.
  for (const page of HTML_FILES) {
    const file = join(DIST, page);
    if (!existsSync(file)) continue;
    let html = transformHandlers(readFileSync(file, 'utf8'));
    html = externaliseScripts(html, page);
    writeFileSync(file, html, 'utf8');
  }

  // 2) JS assets (e.g. ai-widget.js builds HTML at runtime) -> data-act too.
  for (const file of walk(DIST)) {
    if (extname(file).toLowerCase() !== '.js') continue;
    if (file.includes(`${join('assets', 'gen')}`)) continue; // already handled
    const text = readFileSync(file, 'utf8');
    const next = transformHandlers(text);
    if (next !== text) writeFileSync(file, next, 'utf8');
  }

  // 3) Shared delegated dispatcher (اسمه يتضمن بصمة المحتوى أيضاً).
  const entries = [...registry.entries()]
    .map(([h, body]) => `"${h}":function(event){${body}}`)
    .join(',');
  const evList = [...events].map((e) => JSON.stringify(e)).join(',');
  const dispatcher =
    '!function(){var M={' + entries + '};' +
    'function go(e){var el=e.target;while(el&&el.nodeType===1){' +
    'if(el.hasAttribute&&el.hasAttribute("data-act")){var f=M[el.getAttribute("data-act")];' +
    'if(f){var r=f.call(el,e);if(r===false&&e.cancelable)e.preventDefault();}}el=el.parentElement;}}' +
    '[' + evList + '].forEach(function(t){document.addEventListener(t,go,true);});}();';
  const chName = 'csp-handlers.' + hashBody(dispatcher) + '.js';
  writeFileSync(join(DIST, GEN, chName), dispatcher, 'utf8');

  // 3b) إدراج الموزّع في كل الصفحات (بعد توليده حتى يُشار إليه باسمه المُبصَّم).
  for (const page of HTML_FILES) {
    const file = join(DIST, page);
    if (!existsSync(file)) continue;
    writeFileSync(file, injectHandlersScript(readFileSync(file, 'utf8'), chName), 'utf8');
  }

  // 4) Guard: nothing inline may survive.
  const leftovers = [];
  for (const file of walk(DIST)) {
    const ext = extname(file).toLowerCase();
    if (ext === '.html') {
      const text = readFileSync(file, 'utf8');
      if (/\son[a-z]+\s*=\s*"/.test(text)) leftovers.push(relative(DIST, file) + ' (inline handler)');
      const inline = [...text.matchAll(SCRIPT_RE)].filter((m) => isExecutableInline(m[1]));
      if (inline.length) leftovers.push(relative(DIST, file) + ` (${inline.length} inline script)`);
    }
  }
  if (leftovers.length) {
    throw new Error('CSP leftovers:\n - ' + leftovers.join('\n - '));
  }

  // 5) Minify assets.
  let before = 0;
  let after = 0;
  for (const file of walk(DIST)) {
    const r = await minify(file);
    before += r.before;
    after += r.after;
  }

  console.log(`build ok in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  console.log(`  pages:    ${HTML_FILES.length}`);
  console.log(`  handlers: ${registry.size} unique (${[...events].join(', ')})`);
  console.log(`  assets:   ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB minified`);
  console.log(`  output:   dist/`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
