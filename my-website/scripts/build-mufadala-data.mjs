'use strict';
/*
  ┘è╪ص┘ê┘ّ┘ ╪د┘┘é╪د┘╪ذ ╪د┘┘à┘à┘┘ê╪ة (CSV) ╪ح┘┘ë ┘à┘┘ ╪ذ┘è╪د┘╪د╪ز ╪س╪د╪ذ╪ز ┘┘╪ص╪د╪│╪ذ╪ر.
  ╪د┘╪د╪│╪ز╪«╪»╪د┘à:  node scripts/build-mufadala-data.mjs "┘é╪د┘╪ذ-┘à┘╪د╪╢┘╪ر-2026.csv"
  ╪ذ┘ê╪د╪ذ╪ر ╪د┘╪ش┘ê╪»╪ر: ┘è╪ز╪ص┘é┘é ┘à┘ ╪د╪│┘à ╪د┘╪د╪«╪ز╪╡╪د╪╡ ┘à┘é╪د╪ذ┘ guides-data.js ┘ê┘è╪▒┘╪╢ ╪د┘╪ث╪│┘à╪د╪ة ╪║┘è╪▒ ╪د┘┘à┘ê╪ش┘ê╪»╪ر╪î
  ╪ص╪ز┘ë ┘╪د ╪ز┘╪┤╪▒ ┘â╪ز╪د╪ذ╪ر ╪ح┘à┘╪د╪خ┘è╪ر ╪«╪د╪╖╪خ╪ر ┘┘è ┘à┘ê┘é╪╣ ┘è╪▒╪د┘ç ╪ت┘╪د┘ ╪د┘╪╖┘╪د╪ذ.
*/
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BRANCHES = ['╪╣┘┘à┘è', '╪ث╪»╪ذ┘è', '╪╡┘╪د╪╣┘è', '╪ز╪ش╪د╪▒┘è', '╪┤╪▒╪╣┘è', '┘┘┘ê┘'];
const TYPES = ['╪ش╪د┘à╪╣╪ر', '┘à╪╣┘ç╪»', '╪ذ╪▒┘╪د┘à╪ش ╪«╪د╪╡'];

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows.map(r => r.map(c => c.trim()));
}

const norm = (s) => String(s || '')
  .replace(/[\u064B-\u0652\u0640]/g, '')          // ╪ز╪┤┘â┘è┘ ┘ê╪ز╪╖┘ê┘è┘
  .replace(/[╪ث╪ح╪ت┘▒]/g, '╪د').replace(/┘ë/g, '┘è').replace(/╪ر/g, '┘ç')
  .replace(/[^\u0600-\u06FF0-9]/g, '')
  .toLowerCase();

const csvPath = process.argv[2] || 'mufadala-2026-template.csv';
if (!existsSync(join(root, csvPath))) {
  console.error('┘┘à ╪ث╪ش╪» ╪د┘┘à┘┘: ' + csvPath);
  process.exit(1);
}

const rows = parseCsv(readFileSync(join(root, csvPath), 'utf8').replace(/^\uFEFF/, ''));
const head = rows[0];
const COL = Object.fromEntries(head.map((h, i) => [h.trim(), i]));
for (const need of ['university', 'branch', 'min_rate']) {
  if (!(need in COL)) { console.error('╪╣┘à┘ê╪» ┘╪د┘é╪╡ ┘┘è ╪د┘┘é╪د┘╪ذ: ' + need); process.exit(1); }
}

// ╪د┘╪ز╪ص┘é┘é ┘à┘ ╪ث╪│┘à╪د╪ة ╪د┘╪د╪«╪ز╪╡╪د╪╡╪د╪ز ┘à┘é╪د╪ذ┘ ╪د┘╪»┘┘è┘ ╪د┘╪ص╪د┘┘è
let known = new Set();
if (existsSync(join(root, 'guides-data.js'))) {
  const box = {};
  vm.createContext(box);
  vm.runInContext(readFileSync(join(root, 'guides-data.js'), 'utf8') + '\n;this.__D = GUIDE_DATA;', box);
  const d = box.__D || {};
  [...(d.specs || []), ...(d.inst || [])].forEach(s => known.add(norm(s.n)));
}

const out = [];
const problems = [];
let usedExample = 0;
const labelRow = new Set(rows[1] ? rows[1].filter(Boolean) : []);

rows.slice(1).forEach((r, i) => {
  const get = (k) => (COL[k] === undefined ? '' : (r[COL[k]] || '').trim());
  const uni = get('university'), branch = get('branch'), spec = get('specialty');
  const rateRaw = get('min_rate');
  const notes = get('notes');
  if (!uni && !rateRaw) return;                          // ╪│╪╖╪▒ ┘╪د╪▒╪║
  if (labelRow.size && r.filter(Boolean).every(c => labelRow.has(c))) return;  // ╪╡┘ ╪د┘╪ز╪│┘à┘è╪د╪ز ╪د┘╪╣╪▒╪ذ┘è╪ر
  if (/^┘à╪س╪د┘/.test(notes)) { usedExample++; return; }   // ╪╡┘┘ê┘ ╪د┘╪ث┘à╪س┘╪ر

  const line = i + 2;
  if (!uni) problems.push('╪│╪╖╪▒ ' + line + ': ╪د┘╪ش╪د┘à╪╣╪ر ┘╪د╪▒╪║╪ر');
  if (BRANCHES.indexOf(branch) === -1) problems.push('╪│╪╖╪▒ ' + line + ': ┘╪▒╪╣ ╪║┘è╪▒ ┘à╪╣╪▒┘ê┘ "' + branch + '" (╪د┘┘à╪│┘à┘ê╪ص: ' + BRANCHES.join('/') + ')');
  const rate = Number(rateRaw.replace(',', '.'));
  if (!isFinite(rate) || rate < 0 || rate > 100) problems.push('╪│╪╖╪▒ ' + line + ': ╪ص╪» ╪ث╪»┘┘ë ╪║┘è╪▒ ╪╡╪د┘╪ص "' + rateRaw + '" (0-100)');
  const type = get('type') || '╪ش╪د┘à╪╣╪ر';
  if (TYPES.indexOf(type) === -1) problems.push('╪│╪╖╪▒ ' + line + ': ┘┘ê╪╣ ╪║┘è╪▒ ┘à╪╣╪▒┘ê┘ "' + type + '"');
  if (spec && known.size && !known.has(norm(spec))) {
    problems.push(`╪│╪╖╪▒ ${line}: ╪د┘╪د╪«╪ز╪╡╪د╪╡ "${spec}" ╪║┘è╪▒ ┘à┘ê╪ش┘ê╪» ┘┘è ╪د┘╪»┘┘è┘ (${known.size} ╪د╪│┘à ┘à╪╣╪▒┘ê┘) ظ¤ ╪ز╪ص┘é┘é ┘à┘ ╪د┘╪ح┘à┘╪د╪ة`);
  }

  out.push({
    u: uni, c: get('college') || '', b: branch, s: spec,
    t: type, r: isFinite(rate) ? rate : 0,
    q: get('quota') ? Number(get('quota').replace(/[^\d]/g, '')) || null : null,
    src: get('source') || '', note: notes.replace(/^┘à╪س╪د┘.*$/, '')
  });
});

if (usedExample) console.log('╪ز╪ش╪د┘ç┘╪ز ' + usedExample + ' ╪╡┘ ╪ث┘à╪س┘╪ر (╪د╪ص╪░┘┘ç╪د ┘à┘ ╪د┘┘à┘┘ ┘┘╪ز┘è╪ش╪ر ╪ث┘╪╕┘)');
console.log('╪╡┘┘ê┘ ╪╡╪د┘╪ص╪ر: ' + out.length + '   |   ┘à╪┤╪د┘â┘: ' + problems.length);
if (problems.length) {
  console.log('\n--- ╪ث┘ê┘é┘ ╪د┘╪ذ┘╪د╪ة: ╪ث╪╡┘╪ص ┘ç╪░┘ç ╪ث┘ê┘╪د┘ï ---');
  problems.slice(0, 40).forEach(p => console.log('  ظ£ù ' + p));
  if (problems.length > 40) console.log('  ظخ ┘ê' + (problems.length - 40) + ' ╪ث╪«╪▒┘ë');
  process.exit(1);
}

const byUni = {};
out.forEach(r => { (byUni[r.u] = byUni[r.u] || []).push(r); });
const unis = Object.keys(byUni);
const branches = [...new Set(out.map(r => r.b))];
console.log('╪ش╪د┘à╪╣╪د╪ز: ' + unis.length + ' | ┘╪▒┘ê╪╣: ' + branches.join('╪î '));
console.log('╪╣┘è┘╪ر: ' + JSON.stringify(out[0]));

const body = [
  '/* ┘à┘┘ê┘┘┘ّ╪» ╪ت┘┘è┘ï╪د ┘à┘ ' + csvPath + ' ظ¤ ┘╪د ╪ز╪╣╪»┘ّ┘┘ç ┘è╪»┘ê┘è┘ï╪د. ╪ث╪╣┘╪» ╪د┘╪ذ┘╪د╪ة: node scripts/build-mufadala-data.mjs */',
  'const MUFA_2026 = ' + JSON.stringify({ year: 2026, generated: new Date().toISOString().slice(0, 10), branches, universities: byUni }, null, 0) + ';',
  'if (typeof window !== "undefined") window.MUFA_2026 = MUFA_2026;',
  ''
].join('\n');
writeFileSync(join(root, 'mufadala-2026.js'), body, 'utf8');
console.log('\n┘â┘╪ز╪ذ mufadala-2026.js (' + Buffer.byteLength(body, 'utf8') + ' bytes) ظ¤ ' + out.length + ' ┘à╪╣╪»┘');
