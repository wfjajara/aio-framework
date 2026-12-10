# Spec — `aiox github inventory|audit` (capacidade CLI de inventário/auditoria do GitHub)

> **Status:** Story **GHCLI-001** criada como Draft (`docs/framework/epics/github-governance/STORY-GHCLI-001-github-audit-cli.md`), aguardando validação do @po · **Autora:** Aria (architect)
> **Contexto:** `docs/architecture/github-estate-architecture.md` (ADR-005 item P1) · Evidência que motiva: scripts ad-hoc de sessão em `%TEMP%` (não versionados, não repetíveis, não testados) que produziram `docs/github-inventory-2026-12-10.*` e `docs/github-audit-2026-12-10.*`.

## 1. Problema

Inventário/auditoria do GitHub foram executados com scripts temporários fora do repo: o conhecimento (endpoints, regras de classificação, redações) se perde entre sessões, não há testes, e o custo de API/CI para repetir é invisível. Pela Constitution (Art. I — CLI First), auditoria recorrente do espólio deve ser **capacidade do produto**, não procedimento manual de agente.

## 2. Objetivos / não-objetivos

**Objetivos (MVP)**
- Coletar inventário completo (repos acessíveis ao usuário autenticado no `gh`) e auditar padrões estruturais com achados classificados (severidade, categoria, recomendação, agente sugerido) — **somente leitura**.
- Emitir relatório Markdown + JSON com o mesmo nível de evidência das sessões de 2026-12-10.
- Ser determinístico e testável (runner do `gh` injetável; fixtures).

**Não-objetivos (MVP)**
- Nenhuma mutação no GitHub (sem fechar PR, apagar branch/secret, criar release, alterar settings).
- Nenhuma credencial própria: usar a autenticação do `gh` já configurada na máquina.
- Sem dashboard/UI (Art. I: CLI primeiro; observabilidade vem depois, se um dia).

## 3. Comandos e flags

```bash
aiox github inventory [--org <login>] [--user me] [--format md|json|both] [--out <dir>] [--limit <n>]
aiox github audit     [--org <login>] [--user me] [--deep] [--format md|json|both] [--out <dir>]
                      [--fail-on <info|low|medium|high>] [--max-age-days <n>]
```

| Flag | Default | Significado |
|---|---|---|
| `--org <login>` | — | Limitar a uma organização (mutuamente exclusivo com `--user`) |
| `--user me` | afiliacões do usuário | `owner,collaborator,organization_member`, todas as visibilidades |
| `--format` | `both` | Artefatos gerados (`.md` e `.json`) |
| `--out <dir>` | `./docs/github` | Diretório de saída (criado se não existir) |
| `--deep` | off | Inclui check-runs de PRs abertos, data do último commit por branch, análise estática de workflows e amostra de 100 runs/repos com workflow |
| `--fail-on` | `high` | Exit code 1 se houver achado ≥ limiar (CI-friendly) |
| `--max-age-days` | — | Corte de staleness para branches/PRs (default das regras: 30/60/90d) |

## 4. Arquitetura proposta (aderente ao repo)

Seguindo o precedente de `bin/aiox-graph.js` (wrapper fino → núcleo em `.aiox-core/core/`):

```
bin/aiox-github.js                    # wrapper (espelha aiox-graph.js)
.aiox-core/core/github-audit/
  cli.js         # parse de args, dispatch, exit codes, impressão de resumo
  collector.js   # chamadas gh (injetável), paginação, probes com status HTTP
  rules.js       # classificação: achados a partir dos dados coletados (puro/testável)
  report.js      # renderização md/json (determinística, ordenada)
  redact.js      # redações de segurança (urls com token, campos secret-like)
bin/aiox.js                           # registrar comando `github` + linha no help
tests/.../github-audit/*.test.js      # unitários com gh mockado + fixtures
```

Restrições do repo a respeitar:
- `bin/aiox.js` é “standalone (no external dependencies for npx compatibility)” → o núcleo novo usa **somente stdlib do Node + subprocess `gh`** (sem novas dependências; JSON via `JSON.parse`, Markdown via template strings). Nada de SDK novo no MVP.
- Se `gh` não existir ou não estiver autenticado: exit 2 com instrução acionável (`gh auth login`), nunca stack trace cru.
- Imports absolutos com `@/` quando aplicável ao código novo em `packages/`; o núcleo espelha o estilo de `.aiox-core/core/graph-dashboard/`.

## 5. Fontes de dados (endpoints já validados na auditoria)

Leitura, via `gh api` (paginado onde cabível; Dependabot usa **cursor**, não `page`):

- Identidade/escopo: `user`, `user/orgs`, `user/memberships/orgs`, `rate_limit` (início/fim no relatório)
- Repos: `user/repos?affiliation=owner,collaborator,organization_member&visibility=all&per_page=100` (paginação por `page` até esgotar; teto de páginas configurável)
- Por repo: `languages`, `pulls?state=open`, `issues?state=open` (excluir itens com `pull_request`), `releases`, `tags`, `branches` (+ commit date em `--deep`), `actions/workflows`, `actions/runs?per_page=100` (amostra `--deep`), `collaborators?affiliation=all`, `teams`, `invitations` (contagem), `license`, `community/profile`, `contents/` e `contents/.github` (nomes), stats `contributors`/`commit_activity` (tolerar 202/vazio)
- Probes de governança/segurança (**status HTTP registrado, nunca assumido**): `branches/{default}/protection`, `rulesets`, `vulnerability-alerts`, `automated-security-fixes`, `dependabot/alerts?state=open` (cursor), `secret-scanning/alerts?state=open`, `code-scanning/alerts?state=open` (amostra), `dependency-graph/sbom` (contagem de pacotes)
- Actions: `actions/permissions`, `actions/permissions/workflow`, `actions/secrets` (**somente nomes**), `actions/variables` (**somente nomes — descartar valores**), `environments` (+ detalhe por ambiente em `--deep`)
- Integrações: `hooks` (config com campos secret-like **redigidos**; URLs com segmento tipo-token **redigidas**), `keys` (deploy keys: título/read-only/data, nunca material)
- `--deep` apenas: detalhe de cada PR aberto (`pulls/{n}`) + `commits/{head_sha}/check-runs`; conteúdo dos workflows via `contents` com `Accept: application/vnd.github.raw` para análise estática

## 6. Modelo de achados (classificação)

Mesma taxonomia do ledger de remediação (`id` sequencial por severidade, `severity`, `category`, `repo`, `title`, `evidence`, `recommendation`, `suggested_agent`). Regras do MVP (sementes, extraídas da auditoria real):

| Regra | Sev. | Condição |
|---|---|---|
| Branch protection indisponível | medium | protection/rulesets → 403 com mensagem de plano; ou 404 sem proteção |
| Security suite não verificável | medium | dependabot/secret-scanning/code-scanning/vulnerability-probes ≠ 200/204 |
| Alertas abertos | high/critical-aware | Dependabot critical/high > 0; secret-scanning > 0; code-scanning error/critical > 0 |
| Actions policy permissiva | low | `allowed_actions=all` e/ou `sha_pinning_required=false`; default permissions `write` = medium |
| Workflow: `pull_request_target` + ref de PR executável | medium/high | PRT presente e (checkout de head/`github.head_ref` em job com escrita) — heurística conservadora com linha/arquivo |
| Workflow: `permissions: write-all` / `curl\|sh` | high | padrões literais nos arquivos |
| Workflow: refs mutáveis (`@main/@master`/sem `@`) | medium · tags apenas = low | por ocorrência agregada por repo |
| PRs sem checks / checks falhando | medium | head sem check-runs ou com failure/timeout/cancelled |
| PR draft envelhecido | low >30d · medium >90d | idade do PR aberto |
| Branch stale / duplicada da default | low | último commit >60d (não-default); sha == default |
| Community health baixa | low (<50%) · medium (0%) | `health_percentage` + arquivos ausentes |
| Sem licença detectável | low | `license` ≠ 200 |
| Sem release com push recente | info | releases=0 e push ≤90d |
| Secrets de Actions presentes | info | contagem + nomes com cara de sensível (nunca valores) |
| Bus-factor / forking | info | 1 colaborador; `allow_forking=true` |

**Não inventar (Art. IV):** resposta 403/404 de probe vira achado de “não verificável”, jamais “seguro”. Toda evidência cita endpoint/status/contagens observadas.

## 7. Saídas

- `github-inventory-<AAAA-MM-DD>.md|.json` — tabela de repos + metadados + contagens (modo `inventory`) ou relatório completo (modo `audit`)
- JSON com schema estável: `{ generated_at_utc, user, orgs, rate_limit, repos[], findings[] }` (campos por repo espelham os brutos slimados já usados em 2026-12-10: meta, languages, open_pulls, open_issues, releases, tags, branches, workflows+static, runs_sample, collaborators, probes…)
- Resumo no stdout: totais por severidade + caminhos dos artefatos (poucas linhas; detalhe só nos arquivos)
- Ordenação determinística (repos por `updated_at desc`, achados por severidade→repo→categoria) para diffs limpos em PRs de relatório

## 8. Segurança (requisitos, não sugestões)

1. **Nunca** ler/persistir valores de secrets/variables do Actions, segredo de webhook, chave privada ou header de autenticação.
2. Redigir: campos `secret|password|token|authorization` (qualquer nível), URLs de webhook com segmento de alta entropia no path (`…/webhooks/<uuid>` → `…/webhooks/***REDACTED***`) — este caso real já vazou para docs locais uma vez e foi redigido antes de push; o comando deve tornar o erro impossível.
3. Somente leitura: nenhum método mutante (sem `PUT/POST/PATCH/DELETE`) no MVP — auditável por revisão (`collector.js` só chama GET/`gh api`/`gh run list`-equivalentes de leitura via API).
4. Respeitar rate limit: exibir restante no fim; parar com mensagem clara ao atingir limiar configurável (default: parar coleta profunda em `--deep`); backoff para 403 secundário quando aplicável.
5. Saída em diretório sob o repo do usuário: avisar no resumo que JSON pode conter nomes de secrets/integrações (classificação interna) — nunca ecoar valores (não existem no modelo).

## 9. Exit codes

| Código | Significado |
|---:|---|
| 0 | Coleta completa; nenhum achado ≥ `--fail-on` |
| 1 | Coleta completa; achado ≥ `--fail-on` presente |
| 2 | Uso/auth: `gh` ausente, não autenticado, args inválidos |
| 3 | Coleta parcial (alguns endpoints falharam além dos probes tolerados) — relatório sai com seção de erros |

## 10. Testes (critério de pronto do @qa)

- **Unitários** (`rules.js`, `redact.js`, análise estática): fixtures de payloads cobrindo cada regra da tabela §6, incluindo: probe 403-plano vs 404; PRT sem checkout (sem falso HIGH — caso real `pr-labeling.yml`); fallback `Entity at <path>`; cursor de paginação do Dependabot; redaction de URL com UUID; variáveis com valores (garantir descarte).
- **CLI com `gh` mockado** (runner injetado): exit codes 0/1/2/3, arquivos gerados, ordenação determinística (mesma fixture → bytes iguais, exceto timestamps do cabeçalho).
- **Regressão de ouro:** rodar contra conta real em modo somente-leitura (manual, fora do CI por custo de minutos) e comparar contagens com a auditoria de 2026-12-10 como baseline conhecida (8 repos, taxonomia de achados equivalente nas mesmas regras).

## 11. Critérios de aceite (story-ready)

1. `aiox github inventory` lista todos os repos acessíveis com os campos da tabela §1 do inventário de 2026-12-10.
2. `aiox github audit` gera md+json com achados classificados reproduzindo as categorias §6, sem nenhum valor de segredo nos artefatos (verificável por busca dos fixtures).
3. Sem `gh` autenticado, o comando falha com exit 2 e instrução, sem gerar relatório parcial enganoso.
4. `--fail-on critical` retorna 1 quando há critical (fixture) e 0 quando só há high/medium.
5. Testes unitários/de CLI do novo módulo passam; `bin/aiox.js` help/dispatch incluem `github`.
6. Documentação de uso em `docs/guides/` (5–10 linhas + exemplos) e referência cruzada no ADR-005 deste espólio.

## 12. Fora de escopo / evoluções

- Execução de remediações (fechar PR, deletar branch/secret, habilitar proteções) — comandos mutantes exigem ADR e gate próprios, preferencialmente `@devops`-only.
- Agendamento (workflow mensal gerando PR de relatório) — v2, depende do budget de CI (ADR-005).
- Dashboard/UI — proibido como requisito (Art. I); se existir um dia, só observa a saída do CLI.
