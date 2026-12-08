# 06 — M: Máquina (Runtime e Infraestrutura)

**Contagens por listagem read-only.** Estado = presença/conteúdo; **execução de qualquer peça = NÃO VERIFICADO nesta auditoria** (proibida pela missão).

## `.aiox-core/core/` — runtime JS (301 arquivos CONFIRMADO)

Subsistemas presentes (listagem de diretórios): `code-intel` (provider opcional c/ fallback), `config` (+schemas), `doctor`, `elicitation`, `errors`, `events`, `execution`, `external-executors` (delegate), `graph-dashboard`, `health-check`, `ideation`, `ids`, `install`, `manifest`, `mcp`, `memory`, `migration`, `orchestration` (fast-path/terminal-spawner), `permissions` (dispatch-governance Art. XII), `pro`, `quality-gates`, `registry`, `resilience`, `sdc` (SDC/wave engine), `security`, `session`, `synapse`, `ui`, `utils` + `index.js`/`index.esm.js`.
Exports públicos declarados em `package.json:45-58` (`./resilience`, `./installer/*`…).

## `.aiox-core/infrastructure/` — ferramentas da framework (189 arquivos CONFIRMADO)

- `scripts/`: geradores (`ide-sync/`, `codex-skills-sync/`, `grok-skills-sync/`), validadores (`validate-parity`, `validate-agents`, `validate-paths`…), `llm-routing/` (install + templates `claude-free/max`, wrappers DeepSeek), guardian de source-tree.
- `contracts/compatibility/`: **só `aiox-4.0.4.yaml`** presente — enquanto `docs/ide-integration.md` cita contrato `aiox-4.2.11.yaml` (**DIVERGENTE**, ver `07`).
- `schemas/`, `templates/` (hooks grok etc.), `tools/cli/` (registry YAML de tools: helpers/executors/framework), `integrations/`, `tests/`.

## `bin/` — CLI (14 arquivos CONFIRMADO)

`aiox.js` (principal: init/install/update/validate/doctor/config/sdc/wave/workers/enterprise — texto de ajuda lido de `bin/aiox.js` em sessão anterior; **execução NÃO VERIFICADO aqui**), `aiox-init.js`, `aiox-minimal.js`, `aiox-graph.js`, `aiox-delegate.js`, `aiox-ids.js`, + `modules/` e `utils/`.
Scripts npm declarados (leitura de `package.json:59-118`): `sync:ide:*` (7 IDEs), `validate:*` (parity/claude/codex/gemini/copilot/antigravity/grok-skills…), `test`/`test:ci` (jest), `lint`, `typecheck`, `build` (= publish gate), `sdc`, `wave`.

## `packages/` — instaladores e extensões (versões próprias, CONFIRMADO)

| Pacote | Versão | Papel |
|---|---|---|
| `@aiox-squads/installer` | 3.3.9 | Wizard de instalação (greenfield/brownfield), upgrader, enterprise/pro scaffolding |
| `@aiox-squads/aiox-install` | 1.1.0 | Instalador NPX standalone |
| `@aiox-squads/aiox-pro-cli` | 0.2.2 | Ativação/licença Pro |
| `gemini-aiox-extension` | (sem versionamento próprio lido) | Extensão Gemini (commands/hooks) |
| `compat/aiox-core` | 5.4.1 | Wrapper do nome npm antigo → `@aiox-squads/core` |

## Dependências declaradas (leitura de manifests, sem instalar)

- **Runtime:** commander, chalk, inquirer, js-yaml, fs-extra, glob/fast-glob, handlebars, ajv(+formats), semver, tar, execa, validator, chokidar, node-machine-id etc. (`package.json:119-144`; espelho interno em `.aiox-core/package.json`).
- **Dev:** jest 30, eslint 9, typescript 5.9, mocha, prettier, husky, semantic-release.
- **Engines:** `node >=18`, `npm >=9` (`package.json:171-174`).
- **Estado no baseline 5.4.0:** `node_modules` **AUSENTE** (clone puro). **Estado no HEAD local:** presente (instalado em sessão anterior autorizada; não revalidado aqui).

## Validadores e schemas (presença CONFIRMADO)

Schemas em `.aiox-core/core/config/schemas/` (framework/project config etc.) e contracts em `infrastructure/contracts/`. Validadores existem como scripts declarados nos `scripts` npm — **resultados NÃO VERIFICADO nesta auditoria** (a missão proíbe executar scripts; evidência histórica de sessão anterior consta de `13`).

## Fatos × hipóteses × recomendações
- **FATO:** inventário e versões acima.
- **HIPÓTESE:** nenhuma.
- **RECOMENDAÇÃO:** (1) resolver a divergência do contrato IDE (doc 4.2.11 × arquivo 4.0.4) num trabalho de manutenção autorizado — não por edição silenciosa; (2) qualquer alegação “runtime funciona” exige rodada de gates fora desta auditoria (ver `12`).
