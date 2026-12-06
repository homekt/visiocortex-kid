import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_LICENSES = new Set([
  'MIT',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'ISC',
  '0BSD',
  'CC0-1.0',
  'Unlicense',
]);

const rootDir = process.cwd();
const pkgPath = path.join(rootDir, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

const deps = {
  ...pkg.dependencies,
  ...pkg.devDependencies,
};

const nodeModulesDir = path.join(rootDir, 'node_modules');
const violations = [];
let checked = 0;

if (!fs.existsSync(nodeModulesDir)) {
  console.log('node_modules not found yet; checking top-level package.json license only.');
  if (!ALLOWED_LICENSES.has(pkg.license)) {
    console.error(`Disallowed root license: ${pkg.license}`);
    process.exit(1);
  }
  console.log(`Root license OK: ${pkg.license}`);
  process.exit(0);
}

for (const depName of Object.keys(deps)) {
  const depPkgPath = path.join(nodeModulesDir, depName, 'package.json');
  if (!fs.existsSync(depPkgPath)) continue;
  const depPkg = JSON.parse(fs.readFileSync(depPkgPath, 'utf8'));
  const lic = typeof depPkg.license === 'string' ? depPkg.license : depPkg.license?.type || 'UNKNOWN';
  checked += 1;
  const isAllowed =
    ALLOWED_LICENSES.has(lic) ||
    lic.split(/\s+OR\s+/i).some((part) => ALLOWED_LICENSES.has(part.replace(/[()]/g, '').trim()));
  if (!isAllowed) {
    violations.push(`${depName}: ${lic}`);
  }
}

if (violations.length > 0) {
  console.error('Disallowed dependency licenses found:\n' + violations.join('\n'));
  process.exit(1);
}

console.log(`License governance passed: ${checked} direct dependencies verified against allowlist.`);
