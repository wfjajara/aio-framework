# 03 — E: Equipe (12 agentes)

**Fonte:** `.aiox-core/development/agents/*.md` (12 arquivos, baseline e HEAD inalterados entre 5.4.0→5.4.1 — o diff da release não toca agentes).
**Padrão de cada arquivo (CONFIRMADO):** persona YAML embutida (id/nome/título/`whenToUse`/comandos) + tasks carregadas sob demanda; o agente é um workflow para o LLM do host, não um processo autônomo.

| # | ID | Persona / Título | Mandato (resumo de `whenToUse`) | Comandos `*` declarados | Tasks `.md` referenciadas* |
|---|---|---|---|---|---|
| 1 | `aiox-master` | Orion — Master Orchestrator & Framework Developer | Orquestrar tudo, governar o framework, delegar por padrão | 40 | 42 |
| 2 | `analyst` | Atlas — Business Analyst | Mercado/concorrência/usuários, brainstorm, discovery | 14 | 8 |
| 3 | `architect` | Aria — Architect | Arquitetura fullstack, stack, APIs, segurança | 21 | 13 |
| 4 | `data-engineer` | Dara — Database Architect & Ops Engineer | Schema, Supabase/RLS, migrations, otimização | (mapeados na customização) | 24 |
| 5 | `dev` | Dex — Full Stack Developer | Implementar stories, worktrees, ondas | 35 | 18 |
| 6 | `devops` | Gage — GitHub Repository Manager & DevOps Specialist | Repo/CI/release; **único push/PR** | 43 | 33 |
| 7 | `pm` | Morgan — Product Manager | PRD, épicos, estratégia | 16 | 14 |
| 8 | `po` | Pax — Product Owner | Backlog, validar story draft, fechar/sync | 18 | 13 |
| 9 | `qa` | Quinn — Test Architect & Quality Advisor | Review com gate PASS/CONCERNS/FAIL/WAIVED, NFRs | 25 | 21 |
| 10 | `sm` | River — Scrum Master | Criar stories hiperdetalhadas (nunca implementa) | 7 | 4 |
| 11 | `squad-creator` | Craft — Squad Creator | Criar/validar/publicar squads task-first | 14 | 10 |
| 12 | `ux-design-expert` | Uma — UX/UI Designer & Design System Architect | Pesquisa→wireframe→tokens→componentes→QA | (mapeados por fase) | 35 |

\* Contagens extraídas dos blocos YAML (método: script de leitura sobre os 12 arquivos, sessão anterior; arquivos idênticos no diff 5.4.0→5.4.1).

## Permissões e responsabilidades (recorte auditável)
- **Exclusivas (Art. II):** push/PR/release=`devops` · story=`sm`/`po` · arquitetura=`architect` · veredito=`qa`.
- **Proibições típicas declaradas nos `whenToUse`:** `analyst`→não PRD/arquitetura; `architect`→não schema BD (é do `data-engineer`); `sm`→não implementa código nem git remoto; `dev`→não escreve sem story, não faz push.
- **Memória:** `MEMORY.md` existe em **10 de 12** pastas de agente (ausentes: `aiox-master`, `squad-creator`) — **DIVERGENTE** (parcial).

## Duplicidades, ausências e inconsistências encontradas

| # | Achado | Estado | Evidência |
|---|---|---|---|
| E-a | Nomenclatura legada no `sm`: remete a `@github-devops` (hoje o agente é `devops`) | DIVERGENTE | `sm.md` (campo `whenToUse`) |
| E-b | Projeção `.claude/agents/` tem **10** arquivos (sem `aiox-master`/`squad-creator`); as demais projeções têm 12 | DIVERGENTE | listagem `.claude/agents/` vs `.codex/agents/` |
| E-c | 2 agentes sem `MEMORY.md` | DIVERGENTE | subpastas de `development/agents/` (10 com MEMORY) |
| E-d | Nenhum agente canônico ausente: 12/12 IDs presentes com persona completa | CONFIRMADO | 12 arquivos `.md` |
| E-e | `.grok/agents/` tem 25 arquivos (12 + aliases tipo `master`, `ux`) | CONFIRMADO | listagem — aliases são projeção, não agentes novos |
| E-f | Funcionamento dos agentes (greeting/`*help`/tasks) | NÃO VERIFICADO | exigiria execução — proibida nesta missão; evidência histórica de sessão anterior não substitui |

## Fatos × hipóteses × recomendações
- **FATO:** inventário, mandatos e inconsistências acima, lidos dos YAMLs.
- **HIPÓTESE:** a projeção Claude com 10 deve-se ao canal de comandos (`/agent`) cobrir master/squad-creator por outra via — **não comprovado** nos arquivos examinados.
- **RECOMENDAÇÃO:** tratar divergências E-a/E-b/E-c como backlog de sincronização (rodar sync oficial / corrigir referência legada) antes de declarar paridade total de agentes; nunca editar projeções à mão (Art. XI).
