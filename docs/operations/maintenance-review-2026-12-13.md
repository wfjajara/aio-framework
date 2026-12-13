# Maintenance Review (multi-lente AIOX) - aio-framework

- **Data:** 2026-12-13
- **Repo:** `wfjajara/aio-framework` (fonte L1 do AIOX)
- **Branch/Sync:** `main...origin/main` (0/0) — working tree limpo na inspecao
- **HEAD inspecionado:** `233cabd2` (security: remove internal audit report from public tree)
- **Executor:** repo-maintainer (ciclo de continuidade, autorizado pelo CEO)
- **Escopo:** auditoria + correcoes seguras (docs/higiene/rastreabilidade). Sem mudanca de runtime L1-L2, sem mudanca de produto.

## Evidencia (inspecao)

- `git status -sb` => limpo; `git rev-list --left-right --count HEAD...origin/main` => `0 0`.
- `.env` e `.claude/settings.local.json`: ignorados e **nao rastreados** (`git check-ignore` OK, `git ls-files --error-unmatch` sem match).
- Estrutura P0/P1 presente: `docs/operations/` (backlog, env-baseline, verification, maintenance-routine, aiox-runtime), `docs/README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `LICENSE`, `.editorconfig`, `.github/workflows/` (21 workflows), `tests/README.md`.
- Gap encontrado: `docs/reports/` ausente e referencia quebrada para `docs/reports/REVIEW-2026-12-12-INVENTORY-AUDIT.md` (arquivo removido por seguranca no commit `233cabd2`, mas ainda referenciado no backlog/playbook).

## Revisao por lentes (AIOX team)

### @architect (Aria) — arquitetura / estrutura

**Observacoes**
- Repo e fonte L1: mudancas propagam para repos que vendorizam o runtime 5.4.1 (`files[]` publica `.aiox-core/` inteiro). Isso exige cautela maxima em qualquer refactor.
- Taxonomia de docs esta boa no nucleo (`docs/operations`, `docs/architecture`, `docs/security`, `docs/framework`, `docs/guides`) mas ha volume grande de docs legados/ponto-no-tempo na raiz de `docs/` (audits 2026-12-10, etc.) — ja anotados como evidence no `docs/README.md`.
- `docs/reports/` faltava (P0 do padrao). `tests/README.md` existe (bom). `docs/architecture/tests-map.md` nao existe, mas nao ha referencia ativa quebrada; mapa vive em `tests/README.md`.

**Sugestoes (aplicaveis com seguranca)**
- [APLICADO] Recriar `docs/reports/README.md` com politica (sem reexpor report sensivel).
- [APLICADO] Reconciliar referencia quebrada do report removido no backlog/playbook.
- [PENDENTE/CEO] Decisao de identidade canonica (origin privado `wfjajara/aio-framework` vs package/badges `SynkraAI/aiox-core`) — impacta URLs, SECURITY, contribuicao.
- [PENDENTE/CEO] Estrategia `.gitignore` vs arvores rastreadas (`docs/stories`, `.codex`, `docs/architecture/*`, `squads/*`) — muda propagacao para irmaos.

### Security — seguranca / segredo / supply chain

**Observacoes (evidencia)**
- `.env` ignorado e nao rastreado; `.env.example` presente. `.claude/settings.local.json` nao rastreado.
- Politica de seguranca em 3 vias (backlog): `SECURITY.md` raiz vs `docs/security.md` vs realidade de versoes/tags — inconsistencia de comunicacao.
- Workflows GitHub Actions: 126 refs a actions em tags mutaveis (0 SHA pinado) — risco de supply chain (ja registrado no backlog). `pr-metrics-apply.yml` usa `pull_request_target` com write + `persist-credentials: true` (backlog).
- Dependabot configurado (raiz + github-actions + health-dashboard). Sem CODEOWNERS "real" de enforce no plano atual (branch protection ausente por billing/plano).
- Secret scanning/code scanning dependem de plano/billing (CEO decision).

**Sugestoes**
- [APLICADO] Nenhum segredo exposto; confirmado por `git ls-files`/`check-ignore`. Nao imprimir valores.
- [PENDENTE/CEO] Definir SECURITY winner + versoes suportadas + canal de reporte (GHSA vs privado).
- [PENDENTE/CEO] Regularizar billing/plano para habilitar CI, branch protection, secret scanning, code scanning.
- [PENDENTE/CICLO PROPRIO] SHA-pin de actions + `persist-credentials: false` onde aplicavel + timeouts — somente com CI viva para validar (risco de quebrar pipelines).
- [PENDENTE] Triagem Dependabot (5 PRs abertos + 5 branches orfas) com gate executado; audit fix lockfile-only em commit proprio.

### @qa (Quinn) — qualidade / testes

**Observacoes**
- Gate declarado em `AGENTS.md`: `npm run lint && npm run typecheck && npm test`.
- CI existe (`ci.yml`, 21 jobs) mas remota esta morta por billing na origem; fork teve runs verdes observados (backlog adendo 2026-12-13) — nao afirmar verde na origem sem run observada.
- `docs/operations/verification.md` documenta honestamente limites: Jest ignora ~15 paths, coverage thresholds rebaixados, typecheck raso (`checkJs:false`), submodule `pro/` nao inicializado.
- `tests/README.md` presente (mapa de suites) — bom para onboarding.

**Sugestoes**
- [APLICADO] Registrar evidencia real (nao "verde" presumido).
- [PENDENTE/CEO] Definir gate unico `verify` (embrulhar lint+typecheck+test:ci+validates) vs manter conjunto fragmentado formalizado.
- [PENDENTE/CICLO] Restaurar thresholds de coverage por modulo (nao global inflado) + revisar paths ignorados com dono/expiry.
- [PENDENTE] Rodar lint/typecheck/test:ci localmente em ambiente Node 20 antes de release/merge critico (nao executado neste ciclo para evitar conclusao falsa em Node divergente).

### @devops (Gage) — CI/CD / git / release

**Observacoes**
- Git limpo/sincronizado (0/0). Remotes: `origin` (wfjajara/aio-framework, privado) e `upstream` (SynkraAI/aiox-core, publico).
- CI billing bloqueado (0 success / 31 failure / 19 skipped nos ultimos 50 runs; jobs sem steps). Branch protection ausente.
- 21 workflows; alguns sem timeout-minutes (backlog). Actions sem SHA pin.
- Release/publish workflows existem (`npm-publish.yml`, `semantic-release.yml`, `release.yml`) — alto impacto; nao tocar sem ciclo proprio + CI viva.

**Sugestoes**
- [APLICADO] Nenhuma alteracao de workflow neste ciclo (risco > beneficio sem CI viva).
- [PENDENTE/CEO] Resolver billing/plano; habilitar branch protection; exigir checks.
- [PENDENTE] Adicionar timeouts nos workflows faltantes; SHA-pin com allowlist; `persist-credentials: false` default.
- [PENDENTE] Confirmar policy de assinatura de commits.

### @pm/@po (Morgan/Pax) — backlog / rastreabilidade

**Observacoes**
- Backlog vivo existe e e honesto (`docs/operations/backlog.md`) com CRITICA/ALTA/MEDIA/BAIXA e secoes de decisoes CEO.
- Routine de manutencao existe no repo e no playbook. Daily report do playbook existe (2026-12-13).
- Gap: referencia ao report removido quebrava rastreabilidade.

**Sugestoes**
- [APLICADO] Atualizar backlog + criar review deste ciclo.
- [APLICADO] Sincronizar rotina no playbook com nota do report removido.
- [PENDENTE] Consolidar decisao CEO sobre itens CRITICA/ALTA (billing, identidade, gitignore strategy, deps triage).

## Acoes aplicadas neste ciclo (seguras/reversiveis)

1. Corrigida referencia quebrada ao report removido por seguranca no `docs/operations/backlog.md`.
2. Criado `docs/reports/README.md` (politica P0 de reports, sem reexpor conteudo sensivel).
3. Criado este review `docs/operations/maintenance-review-2026-12-13.md`.
4. Atualizada rotina no playbook `aio-setup-playbook/aiox/aio-framework-maintenance-routine.md` (nota de remocao do report + referencia ao review).
5. Atualizado `reports/daily/2026-12-13.md` no playbook com este ciclo de continuidade.

## Pendencias que exigem CEO / ciclo proprio (nao executadas)

| Item | Classe | Motivo do bloqueio |
|---|---|---|
| Billing GitHub Actions / branch protection / secret+code scanning | CRITICA | Decisao de plano/custo/visibilidade (CEO) |
| Identidade canonica + SECURITY winner + versoes suportadas | ALTA | Decisao de produto/governanca (CEO) |
| Estrategia `.gitignore` vs arvores rastreadas | ALTA | Blast radius no estate (CEO + ciclo) |
| SHA-pin actions + persist-credentials + timeouts | ALTA | Mudanca em workflows; validar com CI viva |
| Triagem 5 PRs Dependabot + 5 branches orfas | ALTA | Lockfile de produto L1; exige gate executado |
| Coverage thresholds / testes ignorados / gate unico `verify` | ALTA/MEDIA | Ciclo de engenharia com testes |
| Node `.nvmrc` + piso unico | MEDIA | Decisao de compatibilidade |
| Single-source `.env.example` | MEDIA | Decisao de design (installer template) |

## Sequencia padrao (repeatavel para todos os repos)

1. **Inspecao**: `git status -sb`, `git fetch --dry-run`, ahead/behind, ultimo commit, estrutura, segredos rastreados, docs/links.
2. **Auditoria P0/P1/P2**: comparar com `aio-setup-playbook/aiox/repo-structure-standard.md` (adaptar por natureza do repo, sem impor forma identica).
3. **Classificacao**: CRITICA / ALTA / MEDIA / BAIXA com evidencia (arquivo, comando, saida).
4. **Correcao segura**: somente docs/higiene/indices/refs/guards reversiveis; nunca runtime/produto sem aprovacao; nunca segredo.
5. **Validacao**: rodar verify/test/lint/typecheck quando existir e registrar saida; se nao rodar, declarar honestamente.
6. **Registro**: atualizar `docs/operations/backlog.md` do repo + daily report no playbook + rotina do repo no playbook.
7. **Sync**: commit local com mensagem convencional; push somente via @devops (autoridade exclusiva). Notion/Dropbox: registrar quando houver integracao/credencial ativa.

## Definition of Done (este ciclo)

- [x] Inventario/inspecao registrada com evidencia.
- [x] Pendencias classificadas e backlog atualizado.
- [x] Correcoes seguras aplicadas (docs/refs/reports policy) sem tocar runtime.
- [x] Nenhum segredo exposto; `.env` nao rastreado.
- [x] Playbook atualizado (rotina + daily report).
- [ ] Push para origin/main (BLOQUEADO: autoridade exclusiva @devops por Constituicao Art. II; commit local preparado).
- [x] Registro Notion criado: https://app.notion.com/p/435fd84ad77781e8a0eec5a2656d2e44 (pai: "Registro ? For?a-tarefa Manuten??o/Organiza??o de Reposit?rios AIO (2026-12-12)").
- [ ] Registro Dropbox (sem integracao/tooling disponivel nesta sessao).

## Bloqueios honestos

- **Push GitHub:** nao executei `git push` por respeito a Constituicao (Art. II — @devops exclusivo). Mudancas estao locais, prontas para @devops.
- **Notion:** registro criado com sucesso (pagina filha no registro de for?a-tarefa).
- **Dropbox:** sem ferramenta/integracao configurada no ambiente; pendente.
