'use strict';
/*
  يولّد نسخة JSON من موسوعة الاختصاصات (atlas-data.js) ليقرأها المساعد الذكي
  من داخل حزمة Vercel (lib/ai/data/atlas.json)، مع بقاء الملف الأصلي مصدراً وحيداً للحقيقة.

  الاستخدام:  node scripts/build-atlas-data.mjs
  يُشغَّل يدويًا عند تعديل atlas-data.js، ونتيجته تُرفع مع المشروع.
*/
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcFile = join(root, 'atlas-data.js');
const outDir = join(root, 'lib', 'ai', 'data');
const outFile = join(outDir, 'atlas.json');

if (!existsSync(srcFile)) {
  console.error('لم أجد الملف: atlas-data.js');
  process.exit(1);
}

const src = readFileSync(srcFile, 'utf8').replace(/^\uFEFF/, '');
const box = {};
vm.createContext(box);
vm.runInContext(src + '\n;this.__T = treeData;', box);
const tree = box.__T;

if (!tree || !Array.isArray(tree.children) || !tree.children.length) {
  console.error('atlas-data.js لا يحتوي شجرة تخصصات صالحة');
  process.exit(1);
}

const colleges = tree.children.length;
let majors = 0;
let sections = 0;
tree.children.forEach((c) => {
  majors += (c.children || []).length;
  (c.children || []).forEach((m) => { sections += (m.children || []).length; });
});

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JSON.stringify(tree), 'utf8');

console.log('atlas.json ← ' + colleges + ' كلية | ' + majors + ' تخصصًا | ' + sections + ' قسمًا');
console.log('  ' + outFile + ' (' + Buffer.byteLength(JSON.stringify(tree), 'utf8') + ' bytes)');
