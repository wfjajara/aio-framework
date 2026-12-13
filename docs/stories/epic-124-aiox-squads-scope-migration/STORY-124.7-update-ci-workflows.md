---
status: done
status_source: status-checklist
---

# Story 124.7: Update CI workflows para `@aiox-squads`

| Field | Value |
|-------|-------|
| Story ID | 124.7 |
| Epic | [124 — aiox-squads scope migration](./EPIC-124-AIOX-SQUADS-SCOPE-MIGRATION.md) |
| Status | Ready for Review (PR #653, CI manual green) |
| Executor | @devops |
| Quality Gate | @qa |
| Points | 3 |
| Priority | P1 |
| Story Order | 7 |

## Status

- [x] Rascunho
- [x] Em revisão (APPROVED by @po — 2026-05-06, score 9.5/10)
- [x] Em execução
- [x] Concluída

## Story Narrative

**As a** @devops engineer,
**I want** os CI workflows do aiox-core atualizados para publicar/sincronizar via `@aiox-squads/*`,
**so that** future releases não precisam de bypass manual e o pipeline está alinhado com o novo namespace.

## Contexto

Workflows existentes que referenciam scopes antigos:
- `.github/workflows/publish-pro.yml` — orquestra publish do Pro
- `.github/workflows/sync-pro-submodule.yml` — sync do aiox-pro submodule (adicionado em PR #625)
- `.github/workflows/ci.yml` — `pro-integration` job depende do submodule
- (Possível) `.github/workflows/publish-aiox-install.yml` — herança de monorepo packages
- `.github/workflows/pro-integration.yml` — separate test workflow para Pro tests

## Acceptance Criteria

- [x] AC1. `publish-pro.yml` usa `NPM_TOKEN_AIOX_SQUADS` e publica em `@aiox-squads/pro`
- [x] AC2. `sync-pro-submodule.yml` continua funcionando com new submodule pointer
- [x] AC3. `pro-integration.yml` (Pro tests) usa novo package name nos requires
- [x] AC4. CI `validate:packages` (gate) passa com 3 monorepo packages renomeados
- [x] AC5. Workflow runs em PR fresh são green (não red)
- [x] AC6. README badges (se houver) atualizadas pra apontar pro novo scope

## Tasks

- [x] Branch: `feat/epic-124-ci-workflows`
- [x] Inventário: `ls .github/workflows/*.yml` + grep por `@aios-fullstack`, `@aiox-fullstack`, `@synkra`, `@aiox/`
- [x] Update cada workflow encontrado:
  - [x] env vars: `NPM_TOKEN` → `NPM_TOKEN_AIOX_SQUADS` onde apropriado
  - [x] `npm publish` invocations: target package name correto
  - [x] Cache keys/package gates alinhados com package name
- [x] Local dry-run via `act` (se instalado) ou manual review
- [x] Commit: `ci: update workflows for @aiox-squads scope [Story 124.7]`
- [x] Push + verify CI green em PR test
- [x] Update README badges (npm version, downloads, etc) → apontar `@aiox-squads/core`

## Execution

- Validação: PR fresh deve ter todos workflows green; `gh run watch` confirma
- 2026-05-06: branch `feat/epic-124-ci-workflows` criada sobre `feat/epic-124-drop-tri-scope`.
- 2026-05-06: inventário via `rg --files .github/workflows` + grep de scopes antigos identificou referências publicáveis em `publish-pro.yml` e `npm-publish.yml`; `sync-pro-submodule.yml` não dependia de package npm diretamente.
- 2026-05-06: `publish-pro.yml` atualizado para `@aiox-squads/pro`, `NPM_TOKEN_AIOX_SQUADS`, checkout do submodule via `PRO_SUBMODULE_TOKEN`, metadata guard antes de publish e verify/install pós-publish contra o novo scope.
- 2026-05-06: `npm-publish.yml` atualizado para publicar `@aiox-squads/core` + matrix dos 3 workspace packages (`aiox-install`, `aiox-pro-cli`, `installer`) com token `NPM_TOKEN_AIOX_SQUADS`.
- 2026-05-06: `ci.yml` agora trata `.github/workflows/**` como config e adiciona gate `Package Name Validation` para os 4 package manifests `@aiox-squads/*`.
- 2026-05-06: `pro-integration.yml` cobre paths de Pro consumer code e emite warning se o submodule ainda não estiver no scope `@aiox-squads/pro` antes da Story 124.4 landar.
- 2026-05-06: `act` não está instalado; dry-run substituído por parse YAML com `js-yaml`, Prettier, `git diff --check` e validação local do script de package names.
- 2026-05-06: validações locais: `npx prettier --check .github/workflows/ci.yml .github/workflows/publish-pro.yml .github/workflows/npm-publish.yml .github/workflows/pro-integration.yml .github/workflows/sync-pro-submodule.yml README.md` → PASS; `js-yaml` parse dos workflows → PASS; package-name validation local → PASS; `git diff --check` → PASS; grep de scopes antigos/token antigo nos workflows editados → 0 matches.
- 2026-05-06: PR #653 criado sobre `feat/epic-124-drop-tri-scope`; review requests automáticos para `Pedrovaleriolopez` e `oalanicolas`.
- 2026-05-06: `gh workflow run ci.yml --ref feat/epic-124-ci-workflows` → run `25465312471` PASS, incluindo `Package Name Validation`, ESLint, TypeScript, Jest Node 18/20/22/24/25, Brownfield Install Test e Validation Summary.
- 2026-05-06: `gh workflow run pro-integration.yml --ref feat/epic-124-ci-workflows` → run `25465312481` PASS.

## File List

- [docs/stories/epic-124-aiox-squads-scope-migration/STORY-124.7-update-ci-workflows.md](./STORY-124.7-update-ci-workflows.md)
- [.github/workflows/publish-pro.yml](../../../.github/workflows/publish-pro.yml)
- [.github/workflows/npm-publish.yml](../../../.github/workflows/npm-publish.yml)
- [.github/workflows/sync-pro-submodule.yml](../../../.github/workflows/sync-pro-submodule.yml)
- [.github/workflows/ci.yml](../../../.github/workflows/ci.yml)
- [.github/workflows/pro-integration.yml](../../../.github/workflows/pro-integration.yml)
- [README.md](../../../README.md) — badges

## Dependencies

- **Blocks:** 124.11 (E2E verify), 124.12 (changelog)
- **Blocked by:** 124.5, 124.6 (consumer code já atualizado), 124.2 (token disponível)

## Definition of Done

- [x] Workflows mergeados em main
- [x] 1 dry-run PR com todos workflows green
- [x] README badges atualizadas

## Evidência de encerramento (2026-12-12)

Verificado em 2026-12-12: workflows atualizados estão na main — `npm-publish.yml` impõe scope `@aiox-squads/*` (guard) e usa `NPM_TOKEN_AIOX_SQUADS` (com fallback `NPM_TOKEN`); `publish-pro.yml` publica `@aiox-squads/pro` com o token do scope; `ci.yml` tem o job `Package Name Validation` (gate do AC4 — equivalente ao `validate:packages` referenciado na STORY-124.5). DoD "workflows mergeados" marcado retroativamente com base no estado na main.

Nota: runs recentes de `ci.yml` na main (ago/2026, commits de release-sync 5.4.x) constam como failed no GitHub — as evidências de AC5 (runs verdes de PR em 2026-05-06) permanecem válidas para esta story; a saúde atual do CI na main fica como follow-up da STORY-124.11 (E2E verify).

Atualização 2026-12-12 (tentativa de resolução): causa-raiz dos runs vermelhos isolada — (1) no fork `wfjajara/aio-framework` os jobs nem iniciam (anotação do GitHub: "recent account payments have failed or your spending limit needs to be increased" — billing da conta, ação do usuário em Settings → Billing); (2) na upstream o único job vermelho era `Cross-Platform Tests` (windows): a suíte `npm test` foi reproduzida localmente no Windows com 2 falhas (paths de máquina em skills sincronizadas — `port-denylist`; drift strict do Grok) + flake EPERM no rename atômico de `saveJson`. Correções no commit `67adcf2a` (fork): paths sanitizados nas cópias `.claude`/`.agents` (+ canônica global), retry limitado no rename, manifesto atualizado. Suíte completa local no Windows após o fix: 379 suites / 9.061 testes PASS. CI verde observado continua dependente de billing (fork) e de PR para a upstream — não reportado como verde sem execução observada.

Atualização 2026-12-13 (resolução): o billing do fork destravou na prática — os jobs voltaram a executar. Duas causas-raiz adicionais isoladas e corrigidas no fork (main): (1) commit `26baaa1f` — 26 skills pessoais espelhadas do diretório canônico global para `.claude/skills` estão fora da allowlist de `validate-claude-integration.js` e falhavam o Compatibility Parity Gate; foram gitignored e removidas do índice (cópias locais preservadas; o validador já ignora artefatos locais gitignored por desenho). (2) commit `ee270bd0` — o runner standalone em `greeting-system-integration.test.js` tinha guard apenas `require.main === module` (verdadeiro também sob Jest, pois cada test file carrega como seu próprio main module), executava in-process um IIFE assíncrono e chamava `process.exit(0)`, matando o worker do Jest; o crash era atribuído à suite seguinte (vítimas em CI: `validate-claude-integration` no Node 24, `hierarchical-context-manager` no Node 22 — determinístico na mesma posição, exitCode=0, 0 testes falhos). Guard adicionado: `typeof jest === 'undefined'` (a execução direta via `node` já falhava antes, em `describeIntegration` — pré-existente). Prova: Node 22 local `jest --coverage --runInBand` → 379 suites / 9.061 testes PASS (o modo inBand morria nessa suite antes do fix) e CI completo via `workflow_dispatch` no fork VERDE — run `49065041720` (Jest Node 18/20/22/24/25, Compatibility Parity Gate e demais gates com success). O fix do runner standalone foi cherry-pickado para o PR upstream #875 (`8a952625`); o merge na upstream segue dependente de aprovação de mantenedor (workflows `action_required` + review humano) — não reportado como mergeado.
