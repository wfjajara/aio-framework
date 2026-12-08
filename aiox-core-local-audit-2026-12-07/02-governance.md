# 02 — G: Governança

**Fonte primária:** `.aiox-core/constitution.md` (v1.1.0, ratificada 2025-01-30, emendada 2026-07-09)
**Estado predominante:** DOCUMENTADO (regras escritas) — enforcement em runtime = NÃO VERIFICADO nesta auditoria.

## Artigos da Constitution (8 artigos presentes; numeração salta VII–X por desenho)

| Art. | Princípio | Severidade | Gate citado | Estado |
|---|---|---|---|---|
| I | CLI First | NON-NEGOTIABLE | `dev-develop-story.md` (WARN) | CONFIRMADO (documentado) |
| II | Agent Authority | NON-NEGOTIABLE | definição dos agentes | CONFIRMADO (documentado) |
| III | Story-Driven Development | MUST | `dev-develop-story.md` (BLOCK sem story) | CONFIRMADO (documentado) |
| IV | No Invention | MUST | `spec-write-spec.md` (BLOCK) | CONFIRMADO (documentado) |
| V | Quality First | MUST | `pre-push.md` (BLOCK) | CONFIRMADO (documentado) |
| VI | Absolute Imports (`@/`) | SHOULD | ESLint | CONFIRMADO (documentado) |
| XI | Squad-First Portability | NON-NEGOTIABLE | validadores sync (WARN) | CONFIRMADO (documentado) |
| XII | Model Governance | MUST | gates de dispatch (BLOCK) | CONFIRMADO (documentado) — ver lacuna abaixo |

> Nota de contagem: são **8 artigos** (I–VI, XI, XII). Não existem VII–X no arquivo — NÃO são “ausentes por acidente”; a numeração reflete emendas (XI–XII na Wave E).

## Boundary L1–L4 (separação framework × projeto)

| Camada | Paths (de `core-config.yaml:377-396` + `.claude/settings.json`) | Mutabilidade | Estado |
|---|---|---|---|
| L1 | `.aiox-core/core/**`, `constitution.md`, `bin/aiox.js`, `bin/aiox-init.js` | NUNCA editar | CONFIRMADO (declarado) |
| L2 | `development/tasks|templates|checklists|workflows/**`, `infrastructure/**` | NUNCA editar (extend-only) | CONFIRMADO (declarado) |
| L3 | `.aiox-core/data/**`, `agents/*/MEMORY.md`, schemas de config | Exceções mutáveis | CONFIRMADO (declarado) |
| L4 | `docs/stories/`, `packages/`, `squads/`, `tests/` | SEMPRE editável | CONFIRMADO (declarado) |

- Toggle: `boundary.frameworkProtection` — **atualmente `false`** em `core-config.yaml:378` (“TEMPORARY: TOK-3 contributor mode”). Logo, no estado local, as deny rules **não protegem** L1/L2 — **DIVERGENTE** em relação ao default documentado (`true` em projetos).
- Enforcement efetivo (deny rules/hooks bloqueando escrita): **NÃO VERIFICADO** (exigiria tentativa de escrita — proibida).

## Configuração framework / project / local

| Arquivo | Nível | Baseline 5.4.0 | HEAD local | Estado |
|---|---|---|---|---|
| `.aiox-core/framework-config.yaml` | L1 framework | `framework_version: 4.0.0` | `5.4.1` | DIVERGENTE→corrigido local |
| `.aiox-core/project-config.yaml` | L2 projeto (commitado) | `version: 2.1.0`, `installed_at: 2025-01-14` | `5.4.1` / `2026-12-07` | DIVERGENTE→corrigido local |
| `.aiox-core/core-config.yaml` | legado/monolítico | `version: 2.1.0` | `5.4.1` | DIVERGENTE→corrigido local |
| `.aiox-core/local-config.yaml` | L4 local (gitignored) | **AUSENTE** | criado (template + governança) | CONFIRMADO (local) |
| `.env.example` | template (sem segredos) | `AIOX_VERSION=2.2.0` | `5.4.1` | DIVERGENTE→corrigido local |

## Autoridade dos agentes (Art. II)

Exclusividades documentadas: `git push`/PR/release → **@devops** · criação de story → **@sm/@po** · decisões de arquitetura → **@architect** · vereditos de qualidade → **@qa**.
Origem: tabela em `constitution.md:44-51` + reforço por hooks (`.claude/hooks/enforce-git-push-authority.*`, presença CONFIRMADO; funcionamento NÃO VERIFICADO).

## Governança de modelos e orçamento (Art. XII) — lacuna relevante

| Regra | Declarado | Implementado (evidência em código) | Estado |
|---|---|---|---|
| XII-A teto antes de auto-dispatch | obrigatório | `dispatch-governance.js` lê `AIOX_MODEL_BUDGET_CEILING_USD` (env) ou opção `budgetCeilingUsd` | CONFIRMADO (via env/opção) |
| Chave `model_routing.budget_ceiling_usd` | citada como *exemplo* (“e.g.”) | **nenhuma ocorrência** em `.aiox-core/core/config` (busca vazia) | DIVERGENTE (documentado ≠ implementado via config) |
| XII-B routing owned by @devops / review @architect | obrigatório | só texto constitucional | DOCUMENTADO, enforcement NÃO VERIFICADO |
| XII-C story-binding | obrigatório | `dispatch-governance.js` retorna `story` no evidence (código presente) | CONFIRMADO (presença) |
| XII-D scan anti-injection | obrigatório | módulo `permissions/` presente; testes de dispatch existem (histórico) | CONFIRMADO (presença) / runtime NÃO VERIFICADO aqui |
| Estado local atual | — | `local-config.yaml` declara `budget_ceiling_usd: 10.00` + `external_executors.enabled: true` (chaves aceitas pelo `config validate` em sessão anterior) | CONFIRMADO (local, gitignored) |

## Fatos × hipóteses × recomendações
- **FATO:** texto constitucional, boundary e configs acima, lidos dos arquivos.
- **HIPÓTESE:** a ausência de VII–X é intencional (histórico de emendas) — consistente com o cabeçalho do documento.
- **RECOMENDAÇÃO:** (1) decidir `frameworkProtection: true` para uso como framework (não contribuidor); (2) operacionalizar XII-A via env (`AIOX_MODEL_BUDGET_CEILING_USD`) em qualquer dispatch automatizado — não confiar só na chave declarativa; (3) tratar enforcement de hooks como NÃO VERIFICADO até teste positivo separado.
