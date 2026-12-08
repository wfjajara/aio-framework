# 13 — Registro de Evidências

**Base:** `C:\Users\WFJA\orca\aio-framework` · **Método:** leitura de arquivos, `git log/show/diff/status` (read-only), `gh api` público (tags/releases/issue), listagens por shell. **Nenhum script do AIOX foi executado.**
Estados: **C**=CONFIRMADO · **D**=DIVERGENTE · **A**=AUSENTE · **NV**=NÃO VERIFICADO. Lembrete permanente: DOCUMENTADO ≠ IMPLEMENTADO ≠ TESTADO ≠ VERIFICADO ≠ SINCRONIZADO.

| ID | Item | Estado | Evidência (caminho/ref) |
|---|---|---|---|
| E-01 | Caminho absoluto da cópia | C | `C:\Users\WFJA\orca\aio-framework` |
| E-02 | HEAD local + hash completo | C | `6af597de1f885319d8ff8bb33419dbb743b61095` (`git rev-parse HEAD`) |
| E-03 | Baseline 5.4.0 e 5.4.1 ancestrais | C | `70456b32` / `4ef6530f` (`git log --oneline`) |
| E-04 | Licença MIT + trademark BMad | C | `LICENSE:1-33` (hash `90AC437C…`) |
| E-05 | Versões dos pacotes internos ≠ release | C | `packages/installer/package.json` 3.3.9 etc. (ver `01`) |
| E-06 | Tags/releases oficiais v5.4.0/v5.4.1 | C | API GitHub `tags`, `releases/tags/v5.4.1` |
| E-07 | Premissa 5.4.0 ≠ árvore atual (5.4.1+local) | D | `package.json` HEAD = 5.4.1 |
| E-08 | Constitution: 8 artigos presentes | C | `.aiox-core/constitution.md` (I–VI, XI, XII) |
| E-09 | Boundary L1–L4 declarado | C | `core-config.yaml:377-396` |
| E-10 | `frameworkProtection: false` (contribuidor) | D | `core-config.yaml:378` |
| E-11 | Arquivos de config em camadas presentes | C | `framework-config.yaml`, `project-config.yaml`, `core-config.yaml` |
| E-12 | Baseline: configs 2.1.0/4.0.0/2.2.0 ≠ release | D | `git show 70456b32:…` / leitura histórica (ver `01`/`02`) |
| E-13 | Matriz de autoridade Art. II | C | `constitution.md:44-51` |
| E-14 | Teto via env/opção no código de dispatch | C | `.aiox-core/core/permissions/dispatch-governance.js:213-228` |
| E-15 | Chave `model_routing` ausente do código de config | D | busca em `.aiox-core/core/config` = 0 hits |
| E-16 | 12 agentes canônicos | C | `.aiox-core/development/agents/*.md` = 12 |
| E-17 | Mandatos/`whenToUse` por agente | C | YAMLs dos 12 (ver `03`) |
| E-18 | MEMORY.md em 10/12 pastas | D | subpastas `agents/*/` (faltam master, squad-creator) |
| E-19 | `.claude/agents` com 10 ≠ 12 das demais projeções | D | listagens `07` |
| E-20 | `sm` cita `@github-devops` (legado) | D | `sm.md` (`whenToUse`) |
| E-21 | SDC documentado (create→validate→develop→review) | C | `development/workflows/story-development-cycle.yaml` |
| E-22 | WAVE/épico documentados | C | `epic-orchestration.yaml`, `development-cycle.yaml` |
| E-23 | QA-LOOP e SPEC-PIPELINE documentados | C | `qa-loop.yaml`, `spec-pipeline.yaml` |
| E-24 | Tasks = 219 | C | listagem `development/tasks/` |
| E-25 | Workflows=14 · templates=35 · checklists=5 | C | listagens (`05`) |
| E-26 | KB presente | C | `.aiox-core/data/aiox-kb.md` |
| E-27 | Synapse presente (core+estado+hooks) | C | `core/synapse/`, `.synapse/`, `.claude/hooks/synapse-*.cjs` |
| E-28 | IDS: `entityCount: 846` | C | `.aiox-core/data/entity-registry.yaml` |
| E-29 | IDS: `lastUpdated` 2026-08-10 (defasado) | D | idem |
| E-30 | Graph dashboard presente | C | `.aiox-core/core/graph-dashboard/` |
| E-31 | Contagens core=301, infra=189, bin=14 | C | listagens (`06`) |
| E-32 | Versões de packages/ (installer/install/pro-cli) | C | `packages/*/package.json` |
| E-33 | Schemas/contracts presentes | C | `core/config/schemas/`, `infrastructure/contracts/` |
| E-34 | Doc IDE 4.2.11 ↔ contrato só 4.0.4 | D | `docs/ide-integration.md:9-21` × `contracts/compatibility/` |
| E-35 | Projeções por host (contagens) | C | tabela em `07` |
| E-36 | Binários dos hosts no PATH | C | `Get-Command` (paths em `07`) — presença, sem execução |
| E-37 | Matriz de hooks por host | C | `docs/ide-integration.md` + `README.md:48-61` (documental) |
| E-38 | CHANGELOG topo = 5.2.9 | D | `CHANGELOG.md` (início do arquivo) |
| E-39 | Provedores LLM (chaves-template) | C | `.env.example` (nomes, sem valores) |
| E-40 | `gateway-service.yml` local × ausente no vanilla | D | `.docker/mcp/gateway-service.yml` (commit local) × config citava arquivo inexistente |
| E-41 | GitHub workflows = 20 arquivos | C | `.github/workflows/` |
| E-42 | Config CodeRabbit (WSL + degradação graciosa) | C | `core-config.yaml` (`coderabbit_integration`) |
| E-43 | Flag `external_executors.enabled` sem consumo no delegate | D | busca em `core/external-executors/*.js` = 0 hits p/ `enabled` |
| E-44 | Conteúdo Pro | A | `pro/` 0 arq.; `git submodule status` = `-191de3d…` |
| E-45 | OpenCode no vanilla (docs/dev/infra) | A | `git grep -i opencode` = 0 hits nesses paths |
| E-46 | Integração Orca no core | A | `git grep -i orca` = só substring acidental |
| E-47 | `.gemini/rules.md` versionado | A | gitignored (`.gitignore:367`); presente só local |
| E-48 | Squads: `squads/` + mastery (8 agentes) | C | `squads/claude-code-mastery/` |
| E-49 | Squad-creator definido (comandos+tasks) | C | `squad-creator.md` + `tasks/squad-creator-*` |
| E-50 | Política de segurança oficial lida | C | `docs/security.md` via raw.githubusercontent (main) |
| E-51 | “Suportado: 2.1.x” na política | D | idem (tabela de versões) |
| E-52 | Issue #844: híbrido no `aiox update`; fechada NOT_PLANNED | C | `gh issue view 844` (estado/labels/corpo) |
| E-53 | Diff 5.4.0→5.4.1 = 5 arquivos, só versão | C | `git diff 70456b32..4ef6530f` |
| E-54 | Commit local `6af597de` ≠ vanilla | D | `git show --stat 6af597de` (11 arquivos) |
| E-55 | Funcionamento (CLI/gates/agentes/gateway) **nesta** auditoria | NV | proibido executar — ver nota histórica abaixo |
| E-56 | Conexões externas/credenciais | NV | proibido testar; logs históricos não são prova desta auditoria |

## Tally
**Total=56 · CONFIRMADO=36 · DIVERGENTE=14 · AUSENTE=4 · NÃO VERIFICADO=2**

## Nota histórica (fora do escopo probatório desta auditoria)
Em sessões anteriores autorizadas nesta instalação foram executados: `npm ci`, build, typecheck, lint, parity (após syncs) e suíte completa (**377 suítes, 9.038 testes PASS**, exit 0) sobre a árvore pré-commit-`6af597de`, além de health/initialize do MCP Gateway. Esses resultados são citados nos documentos como **histórico**, com estado **NÃO VERIFICADO** para fins desta auditoria documental — nunca como prova reexecutada.

## Limitações da auditoria
1. Sem execução: CLI, testes, syncs, gateway e hosts não foram exercitados.
2. Sem leitura integral de todos os arquivos (amostragem dirigida por pilar + contagens).
3. API GitHub é evidência externa datada (consultada em 2026-12-07); releases/tags podem mudar.
4. Hashes são pontuais (manifesto integral ≠ verificado — ver #844 em `10`).
5. A árvore contém divergências locais assumidas (`6af597de` + gitignored) — a auditoria as documenta, não as remove.
