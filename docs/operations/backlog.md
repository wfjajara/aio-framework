# Backlog operacional - aio-framework (fonte L1 do AIOX)

Documento vivo de pendencias em `docs/operations/` (padrao derivado de
`aio-setup-playbook/aiox/repo-structure-standard.md`, adaptado a repo-fonte
maduro). Criado na revisao multi-lente de 2026-12-12 (CEO autorizou corrigir
pendencias seguras; decisoes de blast radius ficam EXPLICITAS abaixo e nao
foram executadas unilateralmente).

> Contexto que governa tudo: este repo e a FONTE do framework. O `files[]`
> do npm publica `.aiox-core/` inteiro + `.claude/` - ou seja, source =
> artefato vendorizavel para N repos irmãos (pinados em 5.4.1). Qualquer
> mudanca estrutural aqui propaga para o estate inteiro.

## Feito nesta rodada (2026-12-12, seguro e reversivel)

- [x] Tag `preservation/aio-framework-2026-12-12` = `eaa60837...` pushada
      antes da onda (baseline congelada).
- [x] Links locais quebrados corrigidos: README.md (13) e CONTRIBUTING.md (5)
      retargetados para arquivos existentes ou removidos; instrucao
      inexistente `npm run install:aiox` substituida pelo fluxo real
      `npx aiox-core@latest install`.
- [x] `docs/operations/` criado (este backlog, env-baseline, verification)
      derivado do censo real; relatorio formal de inventario/auditoria foi
      gerado em 2026-12-12 e **removido do public tree em 2026-12-13**
      (commit `233cabd2`, seguranca) — registro vivo permanece neste backlog
      + `docs/operations/maintenance-review-2026-12-13.md` + daily report no
      playbook; CHANGELOG ganhou `[Unreleased]`; `.editorconfig` criado.
- [x] `.gitattributes`: regras `LICENSE`/`.env.example`/`*.py` = LF
      (renormalize executado; blobs ja eram LF no indice - o CRLF era do
      checkout local via autocrlf, sem mudanca de blob).
- [x] `.gitignore`: `.env.*` generico (+`!.env.example`), `credentials.json`,
      `*service-account*.json`, `id_rsa*`, `.npmrc`, `.git-credentials`
      (probes `check-ignore` OK); `.claude/settings.local.json` destraqueado
      (so chave `permissions`, 644B; arquivo permanece local e o conteudo
      esta preservado na tag).
- [x] `dependabot.yml`: entrada explicita para o lockfile aninhado do
      health-dashboard (antes sem cobertura).
- [x] `docs/README.md`: removida a arvore `platforms/` inexistente da
      estrutura e anotados os relatorios datados de 2026-12-10 +
      `mapa-mental-aiox.*` como evidencia ponto-no-tempo (nao movidos).
- [x] Audit fix nao-breaking no health-dashboard vendorizado verificado
      (restam 2 alertas: 1 high + 1 moderate; majors via PRs dependabot).

## CRITICA - decisoes CEO (bloqueiam governanca, nao se resolvem por YAML)

- [ ] **Billing do GitHub Actions ativo neste repo**: ultimos 50 runs =
      0 success / 31 failure / 19 skipped; run mais recente falha em 3s com
      a anotacao "The job was not started because recent account payments
      have failed or your spending limit needs to be increased." CI/Test/
      CodeQL/SemanticRelease decorativos ate regularizar. Decidir: pagar/
      aumentar limite OU upgrade Pro OU tornar publico (exposicao explicita).
- [ ] **Sem branch protection no plano atual** (API 403: upgrade Pro ou
      publico): `main` aceita push direto; commits nao assinados
      (`%G? = N` no HEAD e nos ultimos 30). Ligado a decisao acima +
      politica de assinatura de commits do CEO.

## ALTA - decisoes CEO (blast radius no estate)

- [ ] **Identidade canonica + politica de seguranca em 3 vias**: origin
      `wfjajara/aio-framework` PRIVADO vs `package.json` repository/homepage/
      bugs + badges apontando `SynkraAI/aiox-core` publico; `SECURITY.md`
      (raiz, PT, "repo privado, single owner, nenhuma release") vs
      `docs/security.md` (EN, GHSA, suporta 5.4.x/5.3.x/2.1.x) vs realidade
      (30 tags v3.10.0..v5.4.1, package MIT, badge npm). Escolher fonte da
      verdade, canal de reporte e versoes suportadas; alinhar URLs/badges.
- [ ] **`.gitignore` vs arvore rastreada**: `docs/stories/` ignorado com 39
      rastreados; `.codex/` ignorado com 24; `docs/architecture/*` ignorado
      (2 whitelist) com 6 rastreados; `squads/*` whitelist-only. Arquivo
      novo nessas arvores some silenciosamente dos snapshots vendorizados.
      Decidir: designorar paths proprios do framework OU migrar rastreados
      para `docs/framework/epics/` (AGENTS.md) - muda `sync:ide` e a
      propagacao para todos os irmãos.
- [ ] **Actions 100% em tags mutaveis (0/126 com SHA)**, incluindo publish
      com `id-token/contents: write` e `pull_request_target` com write;
      `persist-credentials` implicito na maioria (`true` explicito em
      `pr-metrics-apply.yml` com `contents: write`). Endurecer (SHA pin +
      `persist-credentials: false` + timeouts) SO com CI vivo para validar.
- [ ] **Secret scanning desabilitado e code scanning nao habilitado**
      (plano) num repo que carrega `.mcp.json`/credenciais no `.gitignore`.
- [ ] **Deps raiz 43 vulnerabilidades (3 high, 40 moderate)** (contagem 2026-12-12; recontar apos triagem). PRs Dependabot #2/#10/#14/#21 foram mergeados (commits `1582134d`, `a7b914fb`, `6c41ee91`, `06e1df9b`). **Branches remotas stale (mergeadas/fechadas) removidas em 2026-12-13 com aprovacao do CEO**: glob-14.0.6, brace-expansion-2.1.8, multi-d00c398c38, multi-a59e2e4f2f, multi-edc94a0820, babel/core-7.29.17, baseline-browser-mapping-2.11.43, nanoid-3.3.20, source-map-js-1.3.0, fast-uri-3.1.9, security/private-audit-docs-2026-12-13 e fix/windows-cross-platform-rename-retry (confirmado ancestral de `main` antes da remocao). Estado atual do origin: apenas `main`. Triagem restante em PR proprio (audit fix nao-breaking da raiz nao aplicado nesta onda: lockfile de produto L1 exige gate executado).
- [ ] **Gate de qualidade nao equivale a "seguro p/ publicar"**: coverage
      rebaixada (global 19/22/22/22%, `.aiox-core/core` 38% vs alvos
      80/85%, TODO Story SEC-1 em `jest.config.js:98-117`) + ~15 paths de
      teste ignorados permanentemente (license, windows, pro, tools legados
      OSR-10, manifest...). `npm test` verde pode coexistir com regressao em
      area ignorada. Restaurar thresholds POR MODULO (arch Fase 1).

## MEDIA - higiene/debitos registrados (fases da Opcao A, nao executar sem ciclo proprio)

- [ ] **Node nao pinado**: engines `>=18` vs CI Node 20 vs CONTRIBUTING
      `>=20` vs README "20+ recomendado" vs local v26 observado; sem
      `.nvmrc`. Decisao do piso -> .nvmrc + matriz CI + avisos do installer.
- [ ] **`.env.example` x codigo real** (ver env-baseline.md): 18 chaves de
      template vs 85 `process.env.*` no codigo; ~30 `AIOX_*` internos sem
      doc; `CLICKUP_API_KEY` (example) vs `CLICKUP_API_TOKEN` (codigo);
      duas fontes manuais (`.env.example` e
      `packages/installer/src/config/templates/env-template.js`).
      Single-source = decisao (o template do installer shippa).
- [ ] **tsconfig stale**: `include` cita `src,common,tools,types`
      inexistentes; `checkJs:false`; globals `ts-jest` sem dep/testes TS.
- [ ] **`build` e misnomer**: `npm run build` so roda
      `validate-publish.js`; publicacao real depende de `prepublishOnly`
      (manifest).
- [ ] **Bin nao descobrivel**: `aiox-github/ids/init.js` fora do
      `package.json:bin`; shim duplicado em `compat/aiox-core/`.
- [ ] **10 workflows sem `timeout-minutes`** (incl. npm-publish, test,
      codeql); eslint ignora paths de `.aiox-core/` que SHIPPAM
      (`quality,scripts,development/scripts`, TODO Story 6.2).
- [ ] **Versoes dessincronizadas de packages**: root 5.4.1 vs installer
      3.3.9 vs aiox-install 1.1.0 vs aiox-pro-cli 0.2.2 vs
      gemini-extension sem `package.json` (apesar de `workspaces`).

## BAIXA - observacoes (sem correcao nesta onda)

- [ ] `mapa-mental-aiox.md` afirma contagens (219 tasks, 846 entidades IDS)
      sem gerador/verificacao - drift silencioso.
- [ ] `governance/`, `audits/`, `public/` + `vercel.json` orfaos sem
      consumidor no `files[]`; `.aiox/` (8) vs `.aiox-core/` papel obscuro.
  Testes tools v2.1 ignorados mas mantidos (OSR-10) inflam a contagem.
- [ ] Submodule `pro/` nao inicializado (`ignore=dirty` esconde drift
      local) - consistente com CONTRIBUTING/CI ("intencionalmente nao
      checkoutado"); clone fresco nao roda integracoes pro/license.
- [ ] Branch local `backup/local-d7f019d-2026-12-11` nao-ancestral de
      `origin/main` (1 commit proprio) - preservada; destino e do dono.
- [ ] Encoding em bytes LIMPO nos docs proprios (UTF-8 estrito, sem BOM,
      sem replacement chars) - verificado por `read_bytes`. NADA a corrigir
      por encoding; anomalia era so CRLF de checkout local.


## Adendo 2026-12-13 (organizacao repo-a-repo)

- **F2 evidencia CI**: snapshot de 2026-12-12 vencido — fork `wfjajara/aiox-core` com CI verde observada (runs `49065041720`, `49129179697`, `49130295211`); upstream via PR #875 (aguarda revisao/merge de mantenedor; agente sem permissao de merge na upstream). Cifras conferidas: 21 jobs no `ci.yml`, 3.027 arquivos versionados.
- **F6 aplicado**: removidos fantasmas `src/**`/`tools/**` (diretorios inexistentes) do filtro `code:` do `ci.yml` e `src/**/*.js` do `collectCoverageFrom` no `jest.config.js`.
- **F7/F8 criados**: `docs/operations/aiox-runtime.md` (este repo como fonte L1) e `tests/README.md` (mapa suite->runner).
- **Rotina**: `docs/operations/maintenance-routine.md` criado a partir do padrao canonico do playbook (`aio-setup-playbook/aiox/`).
- Decisoes CEO de 2026-12-12 (identidade, billing/plano upstream, piso Node, gate unico) permanecem abertas — nada decidido unilateralmente neste adendo.

## Nunca na rotina de manutencao

- Editar a mao artefatos gerados de ide-sync (`.claude/`, `.codex/`, `.grok/`
  etc.): a fonte e `.aiox-core/development/agents/` + `sync:ide`, validar
  com `sync:ide:check`/`validate:parity`.
- Mudar `.aiox-core/` sem `validate:manifest` + smoke em clone consumidor
  piloto - os irmaos pinam 5.4.1 e quebram sem erro local.
- Afirmar CI/teste verde sem run/execucao observada (billing morto hoje).
- Mover/apagar os snapshots datados de 2026-12-10 ou a tag de preservacao.
- Pushar `@latest` automatico nos irmaos a partir daqui sem release formal.

## Adendo 2026-12-13 (ciclo repo-maintainer - continuidade, multi-lente)

- **Inspecao:** repo limpo e sincronizado (main...origin/main, 0/0), working tree limpo; .env e .claude/settings.local.json ignorados e nao rastreados (confirmado por git check-ignore + git ls-files).
- **Pendente resolvido (doc/higiene):** referencia quebrada ao relatorio removido por seguranca (docs/reports/REVIEW-2026-12-12-INVENTORY-AUDIT.md, removido no commit 233cabd2) reconciliada neste backlog e na rotina do playbook; criado docs/reports/README.md (politica de reports) para restaurar a taxonomia P0 sem reexpor conteudo sensivel.
- **Revisao multi-lente AIOX:** registrada em docs/operations/maintenance-review-2026-12-13.md (arquitetura, seguranca, QA, devops, PO/PM) com acoes aplicadas vs. decisoes CEO pendentes.
- **Nao executado (exige decisao/ciclo proprio):** mudancas em .aiox-core/ runtime, pin de Actions por SHA, alteracao de workflows de publish/release, resolucao de billing/branch protection, bump de deps major, mudanca de identidade canonica/SECURITY winner. Ver backlog acima.

## Registro 2026-12-13 (onda estate - manutencao)

- [x] **Secret scanning + push protection + Dependabot security updates habilitados** no GitHub (security_and_analysis = enabled nos tres) e Dependabot alerts ativados - ver padrao em aio-setup-playbook/aiox/repo-structure-standard.md (secao seguranca de repositorio).
- [x] **PRs draft obsoletos de 2026-11-27 fechados como superseded** quando aplicavel (conteudo ja incorporado em main); nenhum merge forcado.
- [x] **Correcoes seguras desta onda** aplicadas e verificadas localmente (verify ALL OK onde existe).

## Adendo 2026-12-13 (prompt manutencao completa - ciclo autonomo)

- Registro completo: `docs/operations/maintenance-2026-12-13-prompt-cycle.md` (inventario, revisao 3 lentes em paralelo, plano consolidado P0/P1/P2, evidencias).
- Aplicado+validado local: timeouts 20/20 workflows; eslint `.mjs` globals ESM; prune tsconfig; `.nvmrc`=20 commitado; fix Windows spawn em `scripts/verify.mjs` (`verify --skip-test` ALL OK).
- **Gate quebrado pre-existente:** `validate:structure` -> MODULE_NOT_FOUND (`source-tree-guardian/index.js` inexistente, L2) - removido do verify ate ciclo proprio.
- **`npm test` inconclusivo:** timeout 1200s em Node 26 local (`.nvmrc`=20) - nao afirmar verde; reproduzir em Node 20.
- **`npm run build` FAIL ambiente:** `npm pack --dry-run` spawnSync ETIMEDOUT no Windows (`validate-publish.js`); sub-checks de dep/manifest PASS.
- P1 novo: `quarterly-gap-audit.yml` aponta p/ `outputs/` gitignored e scripts inexistentes no repo - workflow morto ate reconstruir scripts versionados.
- `.gitignore` comentarios trailing = padroes mortos (verificados via check-ignore): NAO ativar sem decisao CEO de estrategia (esconderia `scripts/`/`tests/` novos).
- P0s de produto ja rastreados em issues (#820, #827, #831, #814, #817, #865, #866, PR #864) - ciclos proprios via stories; triagem zero (19 issues needs-triage, 29 PRs stale) e pendencia po/sm.

## Adendo 2026-12-13 (auditoria de exposicao publica - decisoes CEO)

- Decisao CEO: repos PUBLICOS permanecem publicos (Actions); segredos/interno vao para o cofre privado `wfjajara/aio-private-vault`. Visibilidade NAO alterada. Detalhe: `docs/operations/public-exposure-audit-2026-12-13.md`.
- [x] **P0 credencial em formato real na arvore publica** (par email+senha de validacao Pro em 3 guias, desde `490ff12e`/#637): arvore redigida (placeholders), scan pos-fix zerado. **Pendente CEO:** rotacionar/revogar a credencial + expurgo de historico nos dois remotos publicos (regra do vault: sem decisao especifica, nao executar).
- [x] `docs/github-audit-2026-12-10.{md,json}` (INTERNAL): copiado+verificado (SHA-256) para o vault `source-repositories/aio-framework/docs/`; publico virou stub de proveniencia / json removido.
- Segredos rastreados: nenhum (`.env` nunca no historico; hits de regex = placeholders/fixtures). Origin: secret scanning + push protection + Dependabot security updates habilitados (API).
- Mesmo saneamento pendente repo-a-repo nos demais repos do estate (relatorios REVIEW-2026-12-12 em 8 repos, conforme triagem do vault).
