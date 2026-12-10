# Arquitetura do Espólio GitHub (8 repos) — diagnóstico e decisões propostas

> **Status:** ADR-001 Accepted (2026-12-10); ADR-002…005 Proposed (aguardando decisão do usuário)
> **Data:** 2026-12-10 · **Autora:** Aria (architect)
> **Evidência:** `docs/github-inventory-2026-12-10.md` · `docs/github-audit-2026-12-10.md` (83 achados) · `docs/github-remediation-2026-12-10.md`
> **Diagrama:** `docs/architecture/github-estate-context.mmd` (fonte) · embutido na seção 4

## 1. Contexto e evidência

O espólio atual é uma conta pessoal (`wfjajara`) com **8 repositórios privados**, um único colaborador-admin em todos, nenhuma organização/membership, nenhum fork, nenhuma release/tag publicada em qualquer um deles.

| Repo | Papel inferido | Tamanho | PRs abertos | Branches | Workflows | Health |
|---|---|---:|---:|---:|---:|---:|
| `aio-framework` | Core/plataforma AIOX | 32 MB | 0–1* | 1 | 19 | 85% |
| `aio-hub` | Control plane | 811 KB | 8 (0 merges na história) | 16 | 10 | 14% |
| `aio-prop-control-plane-dev` | Produto (prop) | 409 KB | 9 (7 com 93d) | 19 (15 stale >60d) | 20 | 14% |
| `aio-digital-office` | Produto (office) | 11 MB | 2 | 9 | 1 | 14% |
| `aio-visual-atlas` | Protótipo | 287 KB | 1 | 5 | 0 | 14% |
| `gpt-openbot-bridge` | Integração OpenBot | 67 KB | 1 | 3 | 2 | 28% |
| `aio.io` | (vazio) | 0 KB | 0 | 1 (`master`) | 0 | 0% |
| `aiomoney` | (quase vazio) | 2 KB | 1 | 2 | 0 | 14% |

\* PR #6 (remediação desta auditoria) foi aberto durante a sessão que gerou a evidência.

Números estruturais da auditoria: **83 achados** (0 HIGH após revisão manual · 24 MEDIUM · 27 LOW · 32 INFO); **52 workflows** de Actions; **56 branches** (nenhuma `protected`); secrets de Actions com os **mesmos 6 nomes replicados em 7 repos** (inclusive nos sem nenhum workflow); dependency graph só gerou SBOM depois que o ligamos — e então apareceram **174 advisories** (4 critical, 104 high, 56 medium, 10 low). O incidente de billing do Actions (jobs “not started”: pagamento falho/limite) é um achado operacional posterior à auditoria, mas é consequência direta do desenho atual.

## 2. Diagnóstico arquitetural — quatro tensões

1. **Portfólio sem topologia.** Repos nascem por acúmulo (um por ideia/protótipo), sem papéis declarados, sem fronteiras claras: sync Dropbox implementado duas vezes (`aio-hub`, `aio-digital-office`), contratos entre framework↔hub implícitos e não versionados, PRs draft empilhados por 93 dias. O sistema cresce lateralmente, não por composição.
2. **Governança por indisponibilidade.** Sem org/teams e sem plano para branch protection em privado (403 em 8/8), a governança real é uma pessoa e sua memória. CODEOWNERS existia num repo só (e apontava para maintainers upstream sem acesso neste remote). Sem licença em 7/8, sem SECURITY/CONTRIBUTING na maioria.
3. **Segurança habilitada tarde.** Suite de segurança desligada em 8/8 na auditoria; secrets replicados como cópia manual em 7 repos; workflows com padrões perigosos (AUD-001: código de PR executado com token de escrita) só foram encontrados porque alguém olhou. Segurança hoje é evento, não propriedade do sistema.
4. **CI como custo não arquitetado.** 52 workflows com matrizes pesadas e schedules, sem teto de gasto, sem budget alert, com checks de semanas de drift (manifest/registry) descobertos só no CI — até o billing bloquear a conta no meio das sessões de remediação. Automação sem política também gera ruído: Dependabot abriu PRs pin-a-pin (#1–#5 e #8–#14 na subpasta `health-dashboard`).

## 3. Princípios (alinhados à Constitution do AIOX)

- **CLI First (Art. I):** inventário/auditoria viram comando do produto (`aiox github …`), não scripts descartáveis de sessão.
- **No Invention (Art. IV):** toda afirmação deste documento deriva do inventário/auditoria/remediação citados; decisões novas são marcadas como *Proposed*.
- **Menor privilégio em segredos:** segredo mora num lugar só, com escopo mínimo e rotação; nome de secret não é arquitetura.
- **Trunk é o lugar de integração:** branch curta, PR pequeno e com prazo; empilhamento longo é dívida visível, não fluxo.
- **Custo é requisito arquitetural:** todo workflow novo nasce com dono, gatilho mínimo e teto de minutos.
- **Documentação viva:** este documento e o diagrama são atualizados quando um ADR muda de status — snapshot sem dono apodrece (foi o que aconteceu com o snapshot local datado removido nos commits ahead da `main`).

## 4. Arquitetura atual (contexto) e alvo

```mermaid
flowchart TD
  OWNER["Owner unico admin<br/>wfjajara"]

  subgraph TODAY["Hoje — 8 repos privados, 1 admin, sem org"]
    FW["aio-framework<br/>core / plataforma AIOX"]
    HUB["aio-hub<br/>control plane"]
    OFFICE["aio-digital-office<br/>produto / office"]
    PROP["aio-prop-control-plane-dev<br/>produto / prop control plane"]
    ATLAS["aio-visual-atlas<br/>prototipo"]
    BRIDGE["gpt-openbot-bridge<br/>integracao OpenBot"]
    IO["aio.io<br/>vazio — candidato a arquivar"]
    MONEY["aiomoney<br/>2 KB — candidato a arquivar"]
  end

  subgraph EXT["Externos e plataforma"]
    GH["GitHub<br/>Actions + billing"]
    DROP["Dropbox<br/>sync"]
    NOTION["Notion<br/>docs sync"]
    OPENBOT["OpenBot<br/>signal.openbot.run"]
    VERCEL["Vercel<br/>deploy hub + prop"]
    DEPBOT["Dependabot<br/>PRs pin-a-pin"]
  end

  OWNER --> TODAY
  FW -.->|"contratos implicitos<br/>sem versionamento"| HUB
  FW -.->|"modulos consumidos<br/>sem contrato publicado"| PROP
  HUB -.->|"sync Dropbox implementado<br/>duas vezes (hub + office)"| OFFICE
  BRIDGE -.->|"webhook push<br/>23/23 runs em falha"| OPENBOT
  HUB --> VERCEL
  PROP --> VERCEL
  OFFICE -.->|"secrets replicados<br/>DROPBOX_* / NOTION_*"| DROP
  HUB -.->|"secrets replicados<br/>DROPBOX_* / NOTION_*"| DROP
  OFFICE -.-> NOTION
  TODAY -.->|"52 workflows<br/>sem teto de custo"| GH
  DEPBOT -.->|"PRs #1-#5 + #8-#14<br/>sem agrupamento"| FW

  classDef dormant stroke-dasharray:5 5,fill:#f9f9f9,color:#888
  class IO,MONEY dormant
```

**Alvo (resumo):** uma organization com teams por domínio; repos vivos com papel declarado (core, control-plane, 2 produtos, 1 protótipo, 1 integração); `aio.io`/`aiomoney` arquivados ou absorvidos; capabilities compartilhadas (sync, padrões de webhook) como pacotes versionados; secrets centralizados (org secrets ou vault) com owners/prazos de rotação; CI com budget e reusable workflows; release semver com SBOM anexo em todo repo ativo.

## 5. Decisões propostas (ADR)

### ADR-001 — Sede do espólio: Organization vs. conta pessoal · *Accepted (2026-12-10)*

- **Contexto:** 1 admin em 8/8 repos; protection/rulesets bloqueados pelo plano em privado; CODEOWNERS sem efeito prático sem segundo revisor.
- **Proposta:** migrar para uma GitHub Organization (nova ou existente ligada ao domínio), com teams `core`, `devops` (e, quando houver, por produto), mínimo de 2 owners, CODEOWNERS por path/time em cada repo.
- **Decisão (2026-12-10, ratificada pelo usuário via @architect):** adotar a **Organization dedicada** como sede do espólio (não conta pessoal + Pro). Pré-requisitos antes da migração: (a) billing do Actions regularizado; (b) nomear o **segundo owner** (hoje bus-factor = 1 — nenhum nome foi inventado aqui); (c) checklist de transferência (remotes, webhooks, Vercel, secrets) executado pelo @devops em janela única. O plano pago necessário para protections em repos privados continua sendo decisão financeira separada — a org, por si só, não a elimina.
- **Alternativas:** (a) manter pessoal + GitHub Pro para habilitar protection em privado; (b) tornar o core público (perde-se privacidade dos demais). 
- **Consequências:** org viabiliza policies, org secrets e herança de governança; exige decidir plano/custo de qualquer forma; transferência de repos muda URLs/remotes (incl. o `upstream` SynkraAI deste fork) — planejar janela e comunicação.
- **Dono da decisão:** usuário · **Execução:** @devops

### ADR-002 — Ciclo de vida de PR/branch: trunk-based com prazo · *Proposed*

- **Contexto:** 22 PRs draft (cadeias empilhadas em `aio-hub`/`prop`, bases ≠ `main`), 56 branches, 0 merges em `aio-hub`.
- **Proposta:** branch curta (<48h de vida útil), draft expira (auto-close com aviso via bot `stale` já existente no framework, estendido aos demais repos), proibido empilhar PR sobre PR não-mergeado por mais de um nível, um único método de merge (squash), deleção automática de branch pós-merge verificada/habilitada, CODEOWNERS como revisão obrigatória compensatória até protection existir.
- **Consequências:** PR #6-style (grande, longo) vira exceção justificada; trabalho exploratório vai para branches `spike/*` com prazo ou para o `aio-visual-atlas`, não para PRs eternos na `main`.
- **Dono:** @architect (política) · **Execução:** @devops (settings/bots)

### ADR-003 — Gestão de segredos · *Proposed*

- **Contexto:** mesmos 6 secrets em 7 repos (inclusive sem workflows); segredo de webhook presente em URL de integração; token atual com escopos amplos (`repo`, `workflow`).
- **Proposta:** fonte única por segredo — org secrets (se ADR-001 avançar) ou vault externo; inventário de segredos com **dono, escopo e data de rotação** por item; remoção dos ociosos somente após confirmar backup em cofre; deploys Vercel via OIDC onde aplicável; tokens de automação fine-grained por repositório (ex.: `PRO_*` do sync-pro) com expiração.
- **Consequências:** menos superfícies a rotacionar em incidente; exige migração coordenada (valores nunca são lidos/mostrados em logs — trabalho de @devops com você presente).
- **Dono:** @architect (desenho) · **Execução:** @devops · **Validação:** @qa

### ADR-004 — Portfólio: arquivar/absorver vs. manter · *Proposed*

- **Contexto:** `aio.io` (0 KB, branch `master`, health 0%), `aiomoney` (2 KB), `aio-visual-atlas` (protótipo com spikes) coexistem com produtos reais sem declaração de papel.
- **Proposta:** `aio.io` e `aiomoney` → **arquivar** no GitHub (somente-leitura, histórico preservado) salvo se você declarar um papel futuro concreto para eles; `aio-visual-atlas` permanece como sandbox explícito de protótipos (README declarando isso); cada repo vivo ganha no README: papel, donos (CODEOWNERS), integrações e política de release.
- **Consequências:** reduz superfície (secrets/workflows/health) sem apagar história; arquivos de 0–2 KB costumam ser ideias, não sistemas.
- **Dono:** usuário · **Execução:** @devops

### ADR-005 — Orçamento e desenho de CI · *Proposed*

- **Contexto:** incidente real de billing (jobs “not started”) interrompeu remediações; 52 workflows; checks de drift (manifest/registry) só no CI; CodeQL executando sem recurso habilitado.
- **Proposta:** (1) spending limit do Actions com alerta de budget e teto mensal escrito neste documento quando definido; (2) padrão único de workflow (paths-filter + `concurrency.cancel-in-progress` + cache npm) replicado via reusable workflows; (3) schedules só com justificativa e dono; (4) checks baratos e determinísticos (manifest, registry-determinism, denylist) no **hook local de commit** — CI valida o resultado, não descobre drift; (5) CodeQL só liga com code scanning habilitado (gate por variável, como no PR #6); (6) Dependabot com agrupamento por ecossistema/pasta e teto de PRs abertos.
- **Consequências:** minutos viram recurso projetado; menos ruído vermelho; exige remover/duplicar workflows hoje copiados entre repos.
- **Dono:** @architect (desenho) · **Execução:** @devops

## 6. Roteiro

| Horizonte | Ação | Dono | Critério de pronto |
|---|---|---|---|
| P0 | Regularizar billing (pagamento + spending limit) | usuário | Anotação “payments failed” some; jobs iniciam |
| P0 | Mergear PR #6 (rebasado, aguardando CI) | @devops | Checks verdes no head rebasado |
| P0 | Decidir ADR-001 (org vs. Pro) e ADR-004 (arquivamentos) | usuário/@architect | ADRs com status Accepted |
| P1 | Migrar sede (se org aprovada) + CODEOWNERS/teams | @devops | Remotes atualizados; 2 owners ativos |
| P1 | Centralizar secrets (ADR-003) e remover ociosos | @devops/@qa | Inventário de segredos com dono/rotação; zero cópias ociosas |
| P1 | Comando `aiox github audit` (ver spec separada) | @sm/@dev | Testes verdes; relatório reproduzível |
| P1 | Política trunk-based + stale/draft expiry nos repos | @devops | Bots/config ativos; 0 PR draft >30d |
| P2 | Extrair lib de sync + padrão de webhook (bridge) | @dev/@qa | Hub/office consomem a mesma lib; bridge com health |
| P2 | Releases semver + SBOM anexo nos repos vivos | @devops | 1ª tag/release por repo ativo |
| P2 | Dependabot agrupado + auto-merge patch/minor | @devops | ≤3 PRs de deps abertos por repo |

## 7. Riscos e trade-offs

- **Plano/custo:** ADR-001 e o gate do CodeQL/secret-scanning em privado esbarram em GHAS/Pro — decidir custo é pré-requisito, não detalhe. Este documento não inventa preços; tratar como decisão financeira sua com o @devops.
- **Migração de sede** muda URLs de clone e referências cruzadas (docs, webhooks, Vercel) — janela única com checklist, ou adiar e aceitar conta pessoal com Pro.
- **Arquivar por engano** um repo com plano futuro real: mitigado por deixar o histórico intacto (arquivar ≠ deletar) e exigir apenas declaração de papel.
- **Processo vs. velocidade:** trunk-based e teto de CI reduzem paralelismo exploratório; o sandbox declarado (`aio-visual-atlas`, branches `spike/*` com prazo) é a válvula intencional.

## 8. Referências

- Inventário: `docs/github-inventory-2026-12-10.md`
- Auditoria (83 achados): `docs/github-audit-2026-12-10.md`
- Ledger de remediação: `docs/github-remediation-2026-12-10.md`
- Spec do comando de auditoria: `docs/architecture/github-audit-cli-spec.md`
- Diagrama (fonte): `docs/architecture/github-estate-context.mmd`
