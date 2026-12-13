# Verification - aio-framework

Gate unico `npm run verify` criado em 2026-12-13 (`scripts/verify.mjs`):
embrulha os gates existentes na ordem lint -> typecheck -> test ->
validate:structure, com fail-fast. `--skip-test` roda so os gates rapidos.
Este documento lista o conjunto real, o que ele NAO cobre e a evidencia
honesta do estado atual.

## Gates canonicos (package.json)

```bash
npm run lint          # eslint . (cache em .eslintcache)
npm run typecheck     # tsc --noEmit (checkJs:false - raso p/ JS, ver backlog)
npm run test:ci       # jest --runInBand --forceExit (canonico local)
npm run test:coverage # jest --coverage (canonico CI)
npm test              # jest (defaults do jest.config.js)
npm run build         # NAO compila: node bin/utils/validate-publish.js
npm run validate:manifest / validate:publish / validate:structure
npm run validate:agents / validate:parity / validate:paths
npm run sync:ide:check        # drift das projecoes IDE geradas
npm run prepublishOnly        # validate-publish + generate:manifest + validate:manifest
```

`AGENTS.md` resume os gates obrigatorios como `lint && typecheck && test`.
O CI (`.github/workflows/ci.yml`, 18 jobs) roda os mesmos gates + jobs
extras nao reproduziveis localmente sem o submodule `pro/` (security-audit,
package-name validation, port-denylist, story-checkbox,
manifest-validation, Pro machine-id via `--runTestsByPath` burlando ignore).

## O que NAO e coberto (honestidade)

- **CI remota NAO esta verde - esta morta por billing.** Ultimos 50 runs:
  0 success / 31 failure / 19 skipped; o run mais recente (`48981289353`,
  push em `main`, 2026-12-12T13:43:37Z) falha em 3s com jobs `steps=[]` e a
  anotacao "The job was not started because recent account payments have
  failed or your spending limit needs to be increased." Merges de
  2026-12-11 (#23/#22/#15) ocorreram SEM gate de CI executado. Nunca afirmar
  "CI verde" a partir deste repo ate um run com steps ser observado.
- **`npm test` verde local != suite completa verde.** `testPathIgnorePatterns`
  do Jest exclui permanentemente ~15 paths (`pro/`,
  `tests/integration/windows/`, e2e Playwright do quality-dashboard,
  squad-template ESM, 11 testes legados v2.1 tools OSR-10,
  manifest-generator/validator, `tests/license/`, `install-transaction`
  flaky).
- **Thresholds de coverage rebaixados temporariamente** (`jest.config.js`):
  global 19/22/22/22% e `.aiox-core/core` 38% (alvos comentados 80/85%,
  baseline real ~31% em 2025-12-27, TODO de restauracao "Story SEC-1").
  Verde com threshold rebaixado nao e prova de qualidade.
- **Typecheck raso**: `checkJs:false`, `include` cita `src/common/tools/types`
  inexistentes, globals `ts-jest` sem testes TS.
- **Submodule `pro/` nao inicializado**: clones frescos nao rodam
  pro-integration/license como-is.

## Baseline registrada

- 2026-12-12 (raio-x): HEAD `eaa60837` limpo 0/0; 3.054 arquivos rastreados;
  encoding UTF-8 estrito limpo nos docs proprios (0 BOM/replacement chars);
  higiene boa (0 `.env`/`node_modules`/logs rastreados).
- Node: CI fixa 20; engines `>=18`; local v26 observado. Suite completa NAO
  executada nesta onda (pesada + Node divergente do CI) - resultado nao
  afirmado. Gates rapidos desta onda: link-check dos arquivos editados,
  probes `git check-ignore`, parse YAML do `dependabot.yml`, renormalize
  (sem diff de blob), audit do health-dashboard (2 alertas restantes).

- 2026-12-13 (organizacao repo-a-repo): CI da fork `wfjajara/aiox-core` VERDE observada — workflow CI (21 jobs) run `49065041720` (Mesh completo, 379 suites/9.061 testes) e Cross-Platform runs `49129179697`/`49130295211` (12/12). Supersede o snapshot de 2026-12-12 ("CI morta por billing") **para a fork**; na upstream `SynkraAI/aiox-core` a correcao segue como PR #875 (MERGEABLE na abertura deste adendo; merge depende de mantenedor, nao executado pelo agente). Repo: 3.027 arquivos versionados.

## Gate de publicacao (resumo)

1. `lint + typecheck + test:ci` verdes localmente (registrar saida).
2. `validate:manifest + validate:structure + sync:ide:check` verdes.
3. Smoke em clone consumidor piloto: `test:e2e:installed-skills` (+
   `pro-enterprise-upgrade` quando aplicavel).
4. Tag `vX.Y.Z` + release formal - irmaos pinados nunca recebem `@latest`
   automatico a partir daqui.
