'use strict';
import { spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const isWin = process.platform === 'win32';
const VERCEL = isWin ? 'vercel.cmd' : 'vercel';
const DOMAIN = 'altahhan.vercel.app';
// the project is linked to a team scope; without --scope the API answers "Not authorized"
const SCOPE = 'kaledtahhan-2701s-projects';

const log = (m) => console.log('[' + new Date().toLocaleTimeString('ar') + '] ' + m);

function run(cmd, args, opts = {}) {
  log(cmd + ' ' + args.join(' '));
  // a .cmd/.bat shim cannot be spawned on Windows without a shell (status would be null),
  // but a shell breaks unquoted paths that contain spaces -> only shell the shims, and quote them
  const useShell = isWin && /\.(cmd|bat)$/i.test(cmd);
  const r = spawnSync(useShell ? '"' + cmd + '"' : cmd, args, { cwd: root, encoding: 'utf8', shell: useShell, ...opts });
  const out = (r.stdout || '') + (r.stderr || '') + (r.error ? '\n[error] ' + r.error.message : '');
  if (out) process.stdout.write(out.slice(0, 2200) + (out.length > 2200 ? '\n...[┘à┘é╪ز╪╖╪╣]' : '') + '\n');
  if (r.status !== 0) {
    if (opts.optional) {
      log('╪ز╪ص╪░┘è╪▒ (╪ز╪ش╪د┘ç┘): ' + cmd + ' (exit ' + r.status + ')');
      return out;
    }
    log('┘╪┤┘: ' + cmd + ' (exit ' + r.status + ')' + (r.error ? ' ظ¤ ' + r.error.message : ''));
    process.exit(1);
  }
  return out;
}

const t0 = Date.now();
log('1/6 ╪▒┘╪╣ ╪ح╪╡╪»╪د╪▒ ╪د┘┘â╪د╪┤ (bump)ظخ');
run(process.execPath, ['scripts/bump-sw-version.mjs']);
run(process.execPath, ['scripts/build.mjs']);
const fs = await import('node:fs');
const cacheNow = String(fs.readFileSync(join(root, 'sw.js'), 'utf8').match(/const CACHE = '([^']+)'/)[1]);
log('╪د┘┘â╪د╪┤ ╪د┘╪ش╪»┘è╪» = ' + cacheNow);

log('2/6 ╪ح╪▓╪د┘╪ر ┘à╪«╪▒╪ش╪د╪ز ┘é╪»┘è┘à╪رظخ');
rmSync(join(root, '.vercel', 'output'), { recursive: true, force: true });

log('3/6 vercel build --prodظخ');
run(VERCEL, ['build', '--prod'], { timeout: 300000 });

log('4/6 vercel deploy --prebuilt --prodظخ');
const depOut = run(VERCEL, ['deploy', '--prebuilt', '--prod', '--scope', SCOPE], { timeout: 300000 });
const m = depOut.match(/"url"\s*:\s*"(https:\/\/[^"]+)"/) || depOut.match(/Production:\s*(https:\/\/[^\s]+)/);
const url = m && m[1] ? m[1] : null;
if (!url) { log('╪ز╪╣╪░╪▒ ╪د┘╪ز┘é╪د╪╖ ╪▒╪د╪ذ╪╖ ╪د┘┘╪┤╪▒'); process.exit(1); }
log('╪▒╪د╪ذ╪╖ ╪د┘┘╪┤╪▒: ' + url);

log('5/6 vercel promote -> ' + DOMAIN + 'ظخ');
// --prod already aliases the domain, so promote can return 409 ("already the current
// production deployment"); treat it as optional and rely on the header check below.
run(VERCEL, ['promote', url, '--scope', SCOPE], { timeout: 180000, optional: true });

log('6/6 ╪د┘╪ز╪ص┘é┘é ┘à┘ ╪د┘╪ح┘╪ز╪د╪ش ╪د┘╪ص┘èظخ');
const REQUIRED = ['x-frame-options', 'x-content-type-options', 'referrer-policy', 'content-security-policy'];
let failed = false;
for (const path of ['/', '/admin-dashboard.html']) {
  const res = await fetch('https://' + DOMAIN + path, { method: 'HEAD', redirect: 'follow' });
  const missing = REQUIRED.filter(function (h) { return !res.headers.get(h); });
  log(path + ' -> ' + res.status + (missing.length ? ' | ┘╪د┘é╪╡: ' + missing.join(', ') : ' | ┘â┘ ╪د┘╪▒╪ج┘ê╪│ ┘à┘ê╪ش┘ê╪»╪ر'));
  if (missing.length) failed = true;
}
if (failed) {
  log('┘╪┤┘ ╪د┘╪ز╪ص┘é┘é: ╪▒╪د╪ش╪╣ vercel.json ╪س┘à ╪ث╪╣╪» ╪د┘┘╪┤╪▒');
  process.exit(1);
}
log('╪ز┘à ╪د┘┘╪┤╪▒ ╪╣╪ذ╪▒ ' + DOMAIN + ' ظ¤ ╪د┘┘â╪د╪┤ ' + cacheNow + '╪î ╪د┘╪▓┘à┘ ' + ((Date.now() - t0) / 1000).toFixed(1) + '╪س');
