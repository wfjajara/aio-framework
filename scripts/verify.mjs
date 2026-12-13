#!/usr/bin/env node
// Gate único de verificação (padrão P1): lint + typecheck + testes + estrutura.
// Composes the canonical gates already defined in package.json/AGENTS.md.
// Usage: node scripts/verify.mjs [--skip-test]
import { spawnSync } from 'node:child_process';

const skipTest = process.argv.includes('--skip-test');
const steps = [
  ['lint', ['run', 'lint']],
  ['typecheck', ['run', 'typecheck']],
  ['validate:structure', ['run', 'validate:structure']],
];
if (!skipTest) steps.splice(2, 0, ['test', ['test']]);

for (const [name, args] of steps) {
  console.log(`\n=== verify: npm ${args.join(' ')} (${name}) ===`);
  const r = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
    stdio: 'inherit',
    shell: false,
  });
  if (r.status !== 0) {
    console.error(`verify FAILED at step "${name}" (exit ${r.status})`);
    process.exit(r.status ?? 1);
  }
}
console.log('\nverify ALL OK');
