# tests/ — mapa suite -> runner

> Derivado em 2026-12-13 de `jest.config.js` (raiz) + scripts do
> `package.json`. Contagens = arquivos `*.test.js` por pasta na mesma data.
> Fonte normativa dos ignores: o proprio `jest.config.js` (secao
> `testPathIgnorePatterns`) — este mapa apenas resume.

## Runner padrao (Jest)

- Padrao (`testMatch`): `**/tests/**/*.test.js`, `**/tests/**/*.spec.js` e
  `**/.aiox-core/**/__tests__/**/*.test.js`.
- Comandos: `npm test` (jest) · `npm run test:ci` (`jest --runInBand
  --forceExit`, usado no CI) · `npm run test:coverage`.
- Ambiente: `testEnvironment: node`.

## Excecoes e runners dedicados

| Suite / alvo | Runner | Como roda |
|---|---|---|
| `tests/health-check/` (4 arquivos) | **mocha** (script dedicado, timeout 30s) | `npm run test:health-check` |
| `pro/` (submodule) | fora do jest local (ignore `<rootDir>/pro/`) | workflow `pro-integration.yml` no CI. Nao confundir com `tests/pro/` (3 arquivos, suite local comum) |
| Playwright e2e | fora do jest (ESM/Playwright) | workflows proprios; o ignore `tools/quality-dashboard/tests/e2e/` e defensivo (pasta inexistente hoje) |
| Smoke e2e pos-install | node (scripts, nao jest) | `npm run test:e2e:installed-skills`; `npm run test:e2e:pro-enterprise-upgrade` |
| `packages/aiox-install/` | jest proprio | `packages/aiox-install/jest.config.js` |
| `tests/integration/windows/` | jest, so no CI Windows | ignorado no jest local |
| `tests/installer/v21-path-validation.test.js` | **node:test** nativo | fora do jest (ignore nomeado) |

## Ignores nomeados no jest (divida registrada, nao remover sem ciclo proprio)

- Migracao v2.1 (OSR-10): `tests/tools/backward-compatibility`, helpers de
  clickup/google-workspace/n8n/supabase, `validation-performance`,
  `tools-system`, `tools-migration`, `installer/v21-structure`, story/epic
  hooks legados — referencias a modulos removidos.
- `tests/unit/manifest/manifest-generator|validator` — alinhamento de dados
  do manifesto (OSR-10).
- `tests/integration/install-transaction` + `tests/performance/*` — flaky
  por hardware (OSR-10).
- `tests/license/` — exige rede/crypto indisponivel no CI (pre-existente).
- Templates de squad (`.aiox-core/development/templates/squad-template/tests/`)
  — ESM; rodar separado com `--experimental-vm-modules`.

## Pastas (contagem de `*.test.js`, 2026-12-13)

`unit` 101 · `core` 88 · `synapse` 40 · `integration` 33 · `installer` 18 ·
`graph-dashboard` 14 · `license` 14 · `code-intel` 12 · `tools` 12 ·
`config` 7 · `ide-sync` 6 · `infrastructure` 6 · `cli` 5 · `wizard` 5 ·
`health-check` 4 · `packages` 6 · `pro` 3 · `pro-cli` 3 · `hooks` 2 ·
`ids` 2 · `memory` 2 · `performance` 2 · `template-engine` 2 · `templates` 2 ·
demais com 1 (`agents`, `claude`, `clickup`, `e2e`, `governance`, `regression`,
`security`, `updater`) · sem `*.test.js` proprios: `fixtures/`, `benchmarks/`,
`macos/` (suporte/plataforma — nao sao runner a parte por este mapa).
