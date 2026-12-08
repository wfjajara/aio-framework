# 04 — P: Processo

**Fonte:** `.aiox-core/development/workflows/*.yaml` (14 arquivos) + skills de workflow em `.aiox-core/development/skills/` (8) e projeções em `.claude/skills/`.
**Estado:** DOCUMENTADO (YAMLs presentes e legíveis). Execução ponta-a-ponta = **NÃO VERIFICADO** nesta auditoria (exigiria rodar SDC/wave — proibido).

## Inventário de workflows (14 YAMLs CONFIRMADO)

| Workflow (`id`) | Tipo | Núcleo |
|---|---|---|
| `story-development-cycle` | genérico | sm cria → po valida (10 checks) → dev implementa → qa gate |
| `development-cycle` | genérico | PO→Executor→Quality Gate→DevOps→Push (checkpoints + self-healing) |
| `epic-orchestration` | template | Épico executado por ondas; cada story roda o ciclo completo |
| `qa-loop` | orquestrador | review→fix→re-review até máx. iterações (def. 5), escala p/ humano |
| `spec-pipeline` | pipeline | Gather→Assess→Research→Write→Critique (5 fases adaptativas) |
| `greenfield-fullstack` | greenfield | Conceito→bootstrap→planejamento→desenvolvimento |
| `greenfield-service` | greenfield | Idem p/ serviço/API |
| `greenfield-ui` | greenfield | Idem p/ UI |
| `brownfield-fullstack` | brownfield | Análise do existente → enhancement seguro |
| `brownfield-service` | brownfield | Idem p/ backend |
| `brownfield-ui` | brownfield | Idem p/ frontend |
| `brownfield-discovery` | discovery v2.0 | Dívida técnica completa + relatório executivo (origens Lovable/v0/legado) |
| `design-system-build-quality` | pipeline | Pós-migração: build→docs→a11y→ROI |
| `auto-worktree` | automação | Worktree isolada ao iniciar story (paralelismo limpo) |

## Fluxo principal e dependências

```
analyst(brief) → pm(PRD/épico) → architect(design)
  → sm(story Draft) → po(validate 10 checks → Ready)
  → dev(implementa → InReview) → qa(gate → Done | volta p/ dev)
  → devops(push/PR/release — Art. II)
```

- **Entradas obrigatórias:** PRD shardado ou docs do projeto + contexto do épico (declarado no SDC). Sem isso, o ciclo não inicia (bloqueio por desenho).
- **Modos de execução do SDC:** `yolo` (0–1 prompt), `interactive` (5–10, default), `preflight` (10–15).
- **Gates encadeados:** validação PO (10 checks) · gate QA (code review/testes/ACs/segurança) · pré-push do `@devops` (lint/test/typecheck/build/CodeRabbit, Art. V) · governança de dispatch (budget/story/scan, Art. XII) quando há delegação automatizada.
- **WAVE:** plano de DAG + ownership de arquivos via CLI (`aiox wave plan`) e fan-in; cada story mantém seu próprio SDC completo. Dependência: stories independentes entre si.
- **Skills de processo (8, em `development/skills/`):** `full-sdc`, `wave-execute`, `develop-story`, `validate-story-draft`, `review-story`, `apply-qa-fixes`, `close-story`, `aiox-commit`.

## Skills/projeções de processo por host (presença CONFIRMADO)
`.claude/skills/` contém as de processo + utilitárias (`coderabbit-review`, `synapse`, `tech-search`, `architect-first`, `checklist-runner`, `mcp-builder`…); `.grok/skills/` espelha com aliases `/aiox-*` e curtos. São **projeções derivadas** (Art. XI) — a fonte executável do processo é o par `tasks/` + `workflows/`.

## Riscos/limitações documentais
- Workflows `elicit: true` exigem interação humana — automação total só no modo `yolo`.
- O próprio SDC desaconselha hotfix/spike (processo pesado para bypass) — caminho alternativo não está nestes YAMLs.
- `brownfield-discovery` é o caminho previsto para legados — relevante à leitura da issue #844 (ver `10`).

## Fatos × hipóteses × recomendações
- **FATO:** inventário e encadeamento acima, lidos dos YAMLs.
- **HIPÓTESE:** nenhuma sobre funcionamento.
- **RECOMENDAÇÃO:** antes de adotar WAVE em produção, validar uma onda pequena ponta-a-ponta em ambienteinstrumentado (fora desta auditoria) e registrar tempos/gates; não presumir “funciona” pela presença do YAML.
