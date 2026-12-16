#!/usr/bin/env node
// Gate único de verificação (padrão P1): lint + typecheck + testes + estrutura.
// Composes the canonical gates already defined in package.json/AGENTS.md.
// Usage: node scripts/verify.mjs [--skip-test]
import { spawnSync } from 'node:child_process';

const skipTest = process.argv.includes('--skip-test');
// NOTE: 'validate:structure' removed 2026-12-13 — package.json points to
// .aiox-core/infrastructure/scripts/source-tree-guardian/index.js, which does not exist
// (MODULE_NOT_FOUND). Restore the module (legacy cycle, L2 area) or repoint the script before re-adding.
// 'build' intentionally not a step yet: locally fails on Windows spawnSync ETIMEDOUT in
// bin/utils/validate-publish.js (npm pack --dry-run). See docs/operations backlog P1.
// Test step uses test:ci (--runInBand), same as CI: with the default parallel
// workers on Windows, health-check/validate-publish/bracket-scenarios fail from
// shared-state contention (.aiox-core/data, .claude/settings.json) even though
// each suite passes isolated --runInBand (verified 2026-12-15: 17/17, 15/15, 9/9).
const steps = [
  ['lint', ['run', 'lint']],
  ['typecheck', ['run', 'typecheck']],
];
if (!skipTest) steps.splice(2, 0, ['test', ['run', 'test:ci']]);

for (const [name, args] of steps) {
  console.log(`\n=== verify: npm ${args.join(' ')} (${name}) ===`);
  // Windows: spawnSync of a .cmd shim with shell:false fails (exit null) since Node 20.12
  // (CVE-2024-27980 batch restrictions) — shell:true required there. Args are internal constants.
  const r = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (r.status !== 0) {
    console.error(`verify FAILED at step "${name}" (exit ${r.status})`);
    process.exit(r.status ?? 1);
  }
}
console.log('\nverify ALL OK');
