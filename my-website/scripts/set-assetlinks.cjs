'use strict';
/*
 * ┘è┘â╪ز╪ذ /.well-known/assetlinks.json ┘╪ز┘╪╣┘è┘ ╪د┘┘ TWA (Trusted Web Activity)
 * ╪د┘╪░┘è ┘è╪│╪ز╪«╪»┘à┘ç ╪ز╪╖╪ذ┘è┘é ╪ث┘╪»╪▒┘ê┘è╪»╪î ╪د┘╪╖┘╪د┘é╪د┘ï ┘à┘ ╪ذ╪╡┘à╪ر ╪ز┘ê┘é┘è╪╣ ╪د┘╪ز╪╖╪ذ┘è┘é.
 *
 * ╪د┘╪د╪│╪ز╪«╪»╪د┘à:
 *   node scripts/set-assetlinks.cjs <packageName> <sha256HexFingerprint>
 *
 * ┘à╪س╪د┘:
 *   node scripts/set-assetlinks.cjs app.altahhan.center 12:AB:CD:...:9F
 *
 * ┘à┘ ╪ث┘è┘ ╪ز╪ث╪ز┘è ╪د┘╪ذ╪╡┘à╪ر╪ا
 *   - PWABuilder: ╪ز╪╕┘ç╪▒ ┘┘è ╪╡┘╪ص╪ر "Package for stores" ╪ذ╪╣╪» ╪د╪«╪ز┘è╪د╪▒ Android╪î
 *     ╪ز╪ص╪ز ╪د╪│┘à Digital Asset Links / Signing certificate.
 *   - Bubblewrap: ╪ذ╪╣╪» ╪ح┘╪┤╪د╪ة ╪د┘┘à╪┤╪▒┘ê╪╣ ╪┤╪║┘ّ┘
 *     keytool -list -v -keystore <keystore> -alias <alias>
 *     ┘ê╪د┘é╪▒╪ث ┘é┘è┘à╪ر SHA256.
 *   - ╪ذ╪╣╪» ╪د┘╪▒┘╪╣ ╪ح┘┘ë Google Play:
 *     Google Play Console > Setup > App integrity > App signing key > SHA-256.
 *
 * ┘à┘╪د╪ص╪╕╪ر: ╪ذ╪╣╪» ╪ز╪┤╪║┘è┘ ┘ç╪░╪د ╪د┘╪│┘â╪▒╪ذ╪ز ┘è╪ش╪ذ ┘╪┤╪▒ ╪د┘┘à┘ê┘é╪╣ ┘é╪ذ┘ ╪د╪«╪ز╪ذ╪د╪▒ ╪د┘╪ز╪╖╪ذ┘è┘é.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, '.well-known');
const OUT_FILE = path.join(OUT_DIR, 'assetlinks.json');

const pkg = process.argv[2];
const fingerprintRaw = process.argv[3];

if (!pkg || !fingerprintRaw) {
  console.error('╪د┘╪د╪│╪ز╪«╪»╪د┘à: node scripts/set-assetlinks.cjs <packageName> <sha256HexFingerprint>');
  process.exit(1);
}

const fingerprint = fingerprintRaw.trim().toUpperCase();
if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(fingerprint)) {
  console.error('╪ذ╪╡┘à╪ر SHA-256 ╪║┘è╪▒ ╪╡╪د┘╪ص╪ر. ┘è╪ش╪ذ ╪ث┘ ╪ز┘â┘ê┘ 64 ╪«╪د┘╪ر hex ┘à┘╪╡┘ê┘╪ر ╪ذ┘┘é╪╖╪ز┘è┘╪î ┘à╪س┘:');
  console.error('  12:AB:CD:EF:...:9F');
  process.exit(1);
}

const payload = [
  {
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: pkg,
      sha256_cert_fingerprints: [fingerprint]
    }
  }
];

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
console.log('╪ز┘à ╪ح┘╪┤╪د╪ة: ' + path.relative(ROOT, OUT_FILE));
console.log('package: ' + pkg);
console.log('sha256 : ' + fingerprint);
console.log('╪د┘╪«╪╖┘ê╪ر ╪د┘╪ز╪د┘┘è╪ر: ╪د┘╪┤╪▒ ╪د┘┘à┘ê┘é╪╣ ╪س┘à ╪د┘╪ز╪ص https://altahhan.vercel.app/.well-known/assetlinks.json');
