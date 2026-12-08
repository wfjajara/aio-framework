# 05 — A: Artefatos

**Contagens obtidas por listagem read-only nesta auditoria** (bate com as referências da missão onde aplicável).

| Artefato | Referência | Encontrado | Estado | Evidência |
|---|---|---|---|---|
| Tasks | 219 | **219 arquivos** (recursivo) | CONFIRMADO | `.aiox-core/development/tasks/` |
| Workflows YAML | 14 | **14 `.yaml`** (+ README) | CONFIRMADO | `.aiox-core/development/workflows/` |
| Templates | — | **35 arquivos** (recursivo) | CONFIRMADO | `.aiox-core/development/templates/` |
| Checklists (dev) | — | **5 arquivos** | CONFIRMADO | `.aiox-core/development/checklists/` |
| Agentes (fonte) | 12 | **12 `.md`** | CONFIRMADO | `development/agents/` (ver `03`) |
| KB | — | arquivo presente | CONFIRMADO (existência) | `.aiox-core/data/aiox-kb.md` |
| MEMORY.md por agente | 12 esperado | **10 de 12** | DIVERGENTE | subpastas `agents/*/` |
| Synapse | — | `core/synapse/` + `.synapse/` + hooks `synapse-*.cjs` | CONFIRMADO (presença) | runtime NÃO VERIFICADO aqui |
| IDS registry | 846 entidades | `entityCount: 846` | CONFIRMADO (metadado) | `.aiox-core/data/entity-registry.yaml` |
| IDS frescor | — | `lastUpdated: 2026-08-10` | DIVERGENTE (defasado vs HEAD) | idem — timestamps de 2026-08, HEAD é de 2026-12 |
| Graph dashboard | — | módulo presente | CONFIRMADO (presença) | `.aiox-core/core/graph-dashboard/` + Formats ascii/json/dot/mermaid/html (documentado) |
| Docs do repo | — | 1.337 `.md` / 3.022 arquivos totais | CONFIRMADO (listagem) | raiz do repo |
| Testes (artefato) | — | 465 arquivos em `tests/` | CONFIRMADO (presença) | execução NÃO VERIFICADO nesta auditoria |

## Notas por artefato

- **Tasks (219):** incluem blocos `db-*` (data-engineer), `qa-*`, `devops-*`/`github-*`, `squad-creator-*`, UX (`extract-tokens`, `consolidate-patterns`…), `health-check.yaml` (único YAML entre tasks — heterogeneidade que os consumidores devem tolerar).
- **Templates (35):** templates de squad (`squad`, `squad-template`, `service-template/`), `agent-handoff-tmpl.yaml`, templates `ptc-*` (gate/qa/research) e de documento. Presença CONFIRMADO; cobertura de uso NÃO VERIFICADO.
- **Checklists:** 5 em `development/checklists/` (agent-quality-gate, brownfield-compatibility, issue-triage, memory-audit, self-critique) — **plus** checklists de produto referenciados em `.aiox-core/product/checklists/` (fora da contagem dev).
- **KB:** `.aiox-core/data/aiox-kb.md` presente; pela regra dos agentes, só é lido sob `*kb` explícito (documentado em `03`). Conteúdo integral NÃO VERIFICADO (leitura parcial não feita nesta auditoria).
- **Synapse:** três superfícies presentes — engine em `core/synapse/`, estado em `.synapse/` (cache/sessions) e hooks em `.claude/hooks/synapse-engine.cjs` (+templates grok). Timeout de pipeline declarado: 100 ms (`core-config.yaml`, sessão stale 168h) — valores lidos de config, comportamento NÃO VERIFICADO.
- **IDS:** `entity-registry.yaml` declara 846 entidades, resolução 100%, algoritmo sha256 — **metadados CONFIRMADO**, frescor **DIVERGENTE** (ago/2026 num HEAD de dez/2026; o sync local de sessão anterior só tocou timestamps e foi revertido por ser ruído).
- **Graph dashboard:** módulo + CLI `aiox-graph` presentes; formatos documentados. Geração de saída NÃO VERIFICADO (execução proibida).

## Fatos × hipóteses × recomendações
- **FATO:** contagens e presenças acima.
- **HIPÓTESE:** nenhuma.
- **RECOMENDAÇÃO:** (1) regenerar o IDS (`lastUpdated` defasado) num processo de manutenção autorizado; (2) completar `MEMORY.md` dos 2 agentes faltantes ou documentar a exceção; (3) tratar qualquer contagem futura diferente como sinal de drift a investigar, não como erro automático.
