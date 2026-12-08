# 08 — S: Squads

**Princípio:** Art. XI — `squads/` é a **fonte da verdade** executável; projeções em `.claude/`, `.codex/`, `.gemini/`, `.grok/` são **derivadas** (sync sempre `squads/ → host`, nunca o inverso p/ artefato de squad).

## Inventário (CONFIRMADO por listagem)

| Item | Evidência | Estado |
|---|---|---|
| Diretório `squads/` | existe na raiz (62 arquivos recursivos) | CONFIRMADO |
| Squad embutido | `squads/claude-code-mastery/` — `config.yaml`, `agents/`, `tasks/`, `templates/`, `checklists/`, `data/`, `scripts/`, `workflows/` | CONFIRMADO |
| Agentes do squad | **8** arquivos em `squads/claude-code-mastery/agents/` | CONFIRMADO |
| Exemplo mínimo | `squads/_example/` presente | CONFIRMADO |

## Squad `claude-code-mastery` (v1.0.0, criado 2026-03-01 — `config.yaml`)

| Tier | Agente | Papel declarado |
|---|---|---|
| 0 | `claude-mastery-chief` | Triagem, roteamento, coerência do squad (entry-agent) |
| 1 | `hooks-architect` · `mcp-integrator` · `swarm-orchestration`→`swarm-orchestrator` · `config-engineer` | Domínios centrais do Claude Code |
| 2 | `skill-craftsman` · `project-integrator` · `roadmap-sentinel` | Transversais: skills, integração, roadmap |

Domínio declarado: Claude Code em espectro completo (hooks, skills, subagents, MCP, plugins, agent teams, context engineering).

## Squad Creator (agente `squad-creator`/Craft — ver `03`)
Comandos `*design-squad`, `*create-squad`, `*validate-squad`, `*list-squads`, `*migrate-squad`, `*analyze-squad`, `*extend-squad`, `*download-squad`, `*publish-squad`, `*sync-squad-synkra`; 10 tasks `squad-creator-*` em `development/tasks/`; templates em `development/templates/squad*`. Princípios declarados: arquitetura **task-first**, validar contra JSON Schema antes de distribuir, 3 níveis de distribuição (Local / aiox-squads / Synkra API).
**Estado:** CONFIRMADO (presença/definições) — criação/validação executada = NÃO VERIFICADO nesta auditoria.

## Mecanismo de sync / projeções
- Alvos declarados em `framework-config.yaml` (`ide_sync_system.targets`): claude-code, codex, gemini, github-copilot, cursor, antigravity, kimi — **OpenCode não é alvo vanilla** (a pasta `.opencode/` atual é extensão local, ver `09`).
- Scripts: `npm run sync:ide[:<host>]`, `sync:skills:codex`, `sync:skills:grok` (leitura de `package.json:78-103`).
- Validação de drift: `fail_on_drift: true` declarado no sync (comportamento em runtime NÃO VERIFICADO aqui).
- Portabilidade: manifesto `squads/{squad}/config.yaml` + schema (presença CONFIRMADO); garantia “roda em qualquer host” = **DOCUMENTADO**, não provado aqui.

## Observação de fronteira (evidência histórica desta instalação)
Na sessão anterior, `sync:ide` + `sync:skills:grok` foram executados e o `validate:parity` passou — ou seja, o mecanismo de sync **já demonstrou** regenerar projeções nesta árvore. Isso é evidência **histórica** (pré-commit local); nesta auditoria o mecanismo consta como DOCUMENTADO + presença de geradores, sem reexecução.

## Fatos × hipóteses × recomendações
- **FATO:** inventário e regras acima.
- **HIPÓTESE:** nenhuma.
- **RECOMENDAÇÃO:** para o AIO Digital Office, criar squad próprio em `squads/` (nunca forkando os 12 agentes do core) e tratar qualquer projeção editada à mão como divergência a reverter via sync.
