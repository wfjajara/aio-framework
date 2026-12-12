# REVIEW-2026-12-12 - Inventario, auditoria multi-lente e revisao (aio-framework)

> Relatorio formal da rodada de 2026-12-12 (CEO: todos os repos passam pelo
> processo completo; pendencias autorizadas). Evidencia ponto-no-tempo: nao
> reescrever. Pendencias vivas e decisoes: `../operations/backlog.md`.
> Este repo e a FONTE L1 do AIOX - blast radius de estate inteiro em
> qualquer mudanca estrutural.

## 1. Inventario

| Item | Evidencia |
|---|---|
| Produto | `@aiox-squads/core@5.4.1` (MIT): metodo + runtime declarativo executado pelo LLM do host. `files[]` publica `bin/`, `scripts/`, `packages/`, `.aiox-core/` INTEIRO (1.223 arq.) e subconjunto `.claude/` - source = artefato vendorizavel |
| Layout | 3.054 rastreados: `.aiox-core` 1.223, `docs` 663, `tests` 467, `.claude` 181, `packages` 115 (installer 3.3.9, aiox-install 1.1.0, pro-cli 0.2.2, gemini-extension sem package.json), projecoes IDE 200+ geradas |
| Testes | Jest 467 arquivos em `tests/` + `__tests__` em `.aiox-core/`; canonicos `test:ci` (local) / `test:coverage` (CI); suite completa NAO executada nesta onda (pesada, Node local v26 vs CI 20) |
| Git | `main` @ `eaa60837` limpo 0/0; origin `wfjajara/aio-framework` PRIVADO == local; upstream `SynkraAI/aiox-core` PUBLICO divergente; 11 heads remotas (main + 10 dependabot, nenhuma merged alem da main); 5 PRs abertos todos dependabot; submodule `pro` nao inicializado |
| CI | 20 workflows + `dependabot.yml` preexistentes; **billing morto**: run mais recente falha em 3s sem executar steps (anotacao de pagamento) |
| Segredos | Higiene boa: 0 `.env`/`node_modules`/logs rastreados; unico vazamento silencioso: `.claude/settings.local.json` rastreado apesar de ignorado (destraqueado nesta onda) |
| encoding | Bytes LIMPOS nos docs proprios (UTF-8 estrito, sem BOM/replacement); diferenca era CRLF de checkout local |

## 2. Auditoria (3 lentes independentes, read-only)

1. **Codigo/arquitetura/produto** - CRITICA: source = runtime vendorizado
   (blast radius total; siblings pinam 5.4.1) + gate de qualidade nao
   confiavel como "seguro p/ publicar" (coverage 19-22%/38% vs alvos 80/85%
   com TODO SEC-1 + ~15 paths de teste ignorados). ALTA: Node nao pinado;
   `.env.example` mente (18 template vs 85 `process.env.*`, ~30 `AIOX_*`
   internos, `CLICKUP_API_KEY` vs `CLICKUP_API_TOKEN`); drift de projecoes
   IDE; versoes skew de packages; `pro/` vazio quebra reprodutibilidade.
2. **Git/CI/deps** - CRITICA: zero CI executado (billing; 0/50 success) +
   sem branch protection possivel no plano (403) e commits nao assinados.
   ALTA: 126/126 actions em tags mutaveis (incl. publish com write);
   secret/code scanning desabilitados; `settings.local.json` rastreado;
   43 vulns raiz (3 high) com 5 PRs dependabot e 5 branches orfas.
3. **Estrutura/docs** - Sem CRITICA. ALTA: politica de seguranca em 3 vias
   contraditorias; identidade canonica ambigua (privado vs publico
   upstream); `.gitignore` vs arvores rastreadas (`docs/stories` 39,
   `.codex` 24, `docs/architecture` 6 - arquivo novo some do snapshot).
   MEDIA: sem `docs/operations/`; sem gate unico `verify` (fragmentado);
   13+5 links quebrados; Node floor conflitante; `.env.example` dual-source.

## 3. Sugestoes de arquitetura da equipe (resumo)

Detalhe em `jest.config`/backlog; decisao registrada aqui:

- **Opcao A - Monorepo como esta + higiene direcionada (ADOTADA):** manter
  `files[]`, `.aiox-core` e projecoes tracked; pinar Node (apos decisao do
  piso), corrigir `.env.example` (runtime vs template), podar config stale,
  etiquetar ignores com dono+expiry, coverage por modulo. Zero quebra em
  siblings; reversivel por commit.
- **Opcao B - Artefato vendor staged:** build gera arvore minima publicada.
  So com piloto provado byte-a-byte em 1 consumidor (muda o installer de N
  repos). Fase 2+ do plano, nao agora.
- **Opcao C - Consolidar duplicacoes** (parar de trackear projecoes,
  remover `compat/`, unificar versoes): medio prazo, quebra leituras diretas
  do clone; so se B provar o contrato.

Recomendacao: **A agora -> B como piloto isolado -> C so apos B verde.**
Guardrails: tratar `.aiox-core/` como API publica congelada; nenhum passo
muda runtime sem `validate:manifest` + smoke no consumidor piloto; irmaos
permanecem pinados em 5.4.1.

## 4. Revisao - correcoes aplicadas nesta rodada (autorizadas pelo CEO)

| Sev. | Achado | Correcao |
|---|---|---|
| ALTA | `settings.local.json` rastreado apesar do ignore | `git rm --cached` (so chave `permissions`, 644B; arquivo local preservado; conteudo recuperavel da tag) |
| ALTA | `.gitignore` fragil p/ credenciais | `.env.*` generico + `!.env.example`; `credentials.json`, `*service-account*.json`, `id_rsa*`, `.npmrc`, `.git-credentials` (probes OK) |
| MEDIA | 13+5 links quebrados + `install:aiox` fantasma | Retarget p/ arquivos existentes (`core-architecture.md`, `orchestration-hierarchy.md`, `config-migration-guide.md`, `docs/community.md`, `docs/roadmap.md`, squad-template) ou remocao (handoffs ADE, performance guide); `npx aiox-core@latest install`. Verificacao: 109 links, 0 quebrados |
| MEDIA | Sem `docs/operations/`; relatorios datados soltos | Criados backlog/env-baseline/verification derivados do censo; anotados datados 2026-12-10 + `mapa-mental-aiox.*` como evidencia (nao movidos); removida `platforms/` inexistente da arvore do `docs/README.md` |
| MEDIA | Sem `.editorconfig`; EOL sem regra p/ LICENSE/.env.example/*.py | Criado `.editorconfig`; regras LF adicionadas; renormalize sem diff de blob (indice ja LF) |
| BAIXA | CHANGELOG sem [Unreleased] | Secao adicionada descrevendo esta onda e as decisoes pendentes |
| Deps | Lock aninhado do health-dashboard sem entrada no dependabot | Entrada explicita adicionada; `npm audit fix` executado SEM diff de lock (ja estava nao-breaking; restam 1H+1M p/ PRs proprios) |

**Nao executado, deliberadamente (decisoes CEO no backlog):** identidade
canonica/security winner; estrategia do `.gitignore` vs arvores rastreadas;
piso de Node/.nvmrc; gate unico `verify`; single-source do `.env.example`;
billing/plano (destrava CI, protection, scanning); pin de actions por SHA +
`persist-credentials` (so com CI vivo p/ validar); audit fix da raiz em PR
proprio (lockfile L1 exige gate executado); triagem dos 5 PRs dependabot +
fechamento das 5 branches orfas; politica de commits assinados. Nenhuma
branch deletada ou mergeada; nenhum runtime `.aiox-core` alterado.

## 5. Evidencia

- Tag `preservation/aio-framework-2026-12-12` =
  `eaa60837d6430711d4d2aa8a7bc92aefd3e771ec` pushada antes da onda.
- Verificacao desta onda: links locais de README/CONTRIBUTING/
  docs/README/operations/CHANGELOG = **109 verificados, 0 quebrados**;
  YAML do `dependabot.yml` parseado OK; probes `git check-ignore` OK
  (`.env.production`, credenciais, `id_rsa`, `.npmrc`,
  `service-account.json`, `.git-credentials`, `settings.local.json`) e
  `.env.example` confirmado fora do ignore; blobs `LICENSE`/`.env.example`
  CRLF=0 no indice (renormalize sem diff).
- `npm audit fix` no health-dashboard: executado, sem mudanca de lockfile;
  restam 1 high + 1 moderate no manifesto local.
- **Suite completa NAO executada** (pesada; Node local v26 vs CI 20).
  Nenhum "teste verde" afirmado. CI remota custom: **morta por billing**
  (evidencia na lente git/CI) - reportada como morta, nao como verde.
- Rotina diaria formalizada no playbook (commit proprio) + registro Notion.

## 6. Pendencias (backlog vivo)

Ver `../operations/backlog.md`. Resumo: (1) decisao financeira/plano para
destravar CI/protection/scanning; (2) identidade canonica + SECURITY winner;
(3) estrategia `.gitignore` vs arvores rastreadas; (4) piso Node/.nvmrc;
(5) endurecimento de workflows validavel pos-CI; (6) triagem Dependabot
(5 PRs + 5 orfas + 43 vulns raiz); (7) higiene Fase 1 da Opcao A
(env runtime vs template, tsconfig/jest stale, coverage por modulo).
