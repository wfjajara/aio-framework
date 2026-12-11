# GitHub Audit — 2026-12-10 (auditoria completa)

- Gerado (UTC): `2026-12-10T18:58:45.909634+00:00` via `gh api` autenticado (somente leitura; nenhum valor de secret/variável foi lido — apenas nomes).
- Conta: **wfjajara** · Repos auditados: **8** (owner+collaborator+org_member, todas as visibilidades)
- Orgs: `200`/memberships retornados na coleta; rate limit core ao fim: {'limit': 5000, 'used': 471, 'remaining': 4529, 'reset': 1796931776}
- Base: inventário anterior em `github-inventory-2026-12-10.md` · Bruto desta auditoria: `github-audit-2026-12-10.json`

## Sumário executivo

- Achados: **HIGH 0 · MEDIUM 24 · LOW 27 · INFO 32** (detalhe na tabela consolidada; AUD-001 reclassificado após revisão manual dos workflows).
- **Postura geral: RISCO MÉDIO mitigado.** Todos os repos são privados e operados por um único owner-admin (o que reduz exposição externa), mas há lacunas estruturais em **todos** eles: (1) branch protection/rulesets indisponíveis no plano (403 Upgrade) e **nenhuma branch protected**; (2) **suite de segurança desabilitada/não verificável** (Dependabot alerts, secret scanning, code scanning e dependency graph/SBOM retornam 403/404) — ou seja, não é possível afirmar que não há vulnerabilidades nem segredos expostos; (3) 22 PRs draft abertos, vários antigos/empilhados, com checks falhando em parte deles; (4) 56 branches sem proteção, muitas stale e algumas idênticas à default; (5) workflows de Actions em geral sem pinning por SHA e parte sem bloco `permissions` explícito; (6) health de comunidade baixa na maioria (arquivos de governança ausentes) e **zero releases/tags**.
- **Limitações da coleta (importante):** `GET /hooks` exige escopo `admin:repo_hook` (token atual não tem) → webhooks marcados como não auditáveis, não como inexistentes. Alertas 403/404 acima são tratados como “desabilitado/não verificável”, nunca como “seguro”. Amostra de runs = 100 mais recentes por repo. Idades calculadas na data da coleta.

## Postura por repositório

| Repo | Vis. | Findings H/M/L/I | Proteção | Security suite | PRs abertos (checks falhando) | Branches (stale>60d / =default) | Workflows (arquivos c/ achado estático HIGH/MED) | Runs amostra falha | Health | Top riscos |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [wfjajara/aio-framework](https://github.com/wfjajara/aio-framework) | privado | 0/4/1/3 | 403 plano | dep:403 sec:404 code:403 | 0 (0) | 1 (0 / 0) | 19 (3) | 13/30 | 85% | [MEDIUM] pr-automation executa código do head com token write (revisado manualmente); [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (pr |
| [wfjajara/aio-digital-office](https://github.com/wfjajara/aio-digital-office) | privado | 0/2/4/3 | 403 plano | dep:403 sec:404 code:403 | 2 (0) | 9 (0 / 0) | 1 (0) | 6/11 | 14% | [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (privado/free); [MEDIUM] Suite de segurança do GitHub desabilitada/não v |
| [wfjajara/aio.io](https://github.com/wfjajara/aio.io) | privado | 0/3/2/4 | 403 plano | dep:403 sec:404 code:403 | 0 (0) | 1 (0 / 0) | 0 (0) | — | 0% | [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (privado/free); [MEDIUM] Community health baixa: 0% — arquivos ausentes: |
| [wfjajara/gpt-openbot-bridge](https://github.com/wfjajara/gpt-openbot-bridge) | privado | 0/4/3/5 | 403 plano | dep:403 sec:404 code:403 | 1 (1) | 3 (0 / 0) | 1 (0) | 23/23 | 28% | [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (privado/free); [MEDIUM] Taxa de falha recente alta nos runs amostrados  |
| [wfjajara/aiomoney](https://github.com/wfjajara/aiomoney) | privado | 0/2/4/4 | 403 plano | dep:403 sec:404 code:403 | 1 (0) | 2 (0 / 0) | 0 (0) | — | 14% | [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (privado/free); [MEDIUM] Suite de segurança do GitHub desabilitada/não v |
| [wfjajara/aio-visual-atlas](https://github.com/wfjajara/aio-visual-atlas) | privado | 0/2/4/4 | 403 plano | dep:403 sec:404 code:403 | 1 (0) | 5 (0 / 0) | 0 (0) | — | 14% | [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (privado/free); [MEDIUM] Suite de segurança do GitHub desabilitada/não v |
| [wfjajara/aio-hub](https://github.com/wfjajara/aio-hub) | privado | 0/3/4/4 | 403 plano | dep:403 sec:404 code:403 | 8 (0) | 16 (0 / 0) | 0 (0) | 34/100 | 14% | [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (privado/free); [MEDIUM] Taxa de falha recente alta nos runs amostrados  |
| [wfjajara/aio-prop-control-plane-dev](https://github.com/wfjajara/aio-prop-control-plane-dev) | privado | 0/4/5/5 | 403 plano | dep:403 sec:404 code:403 | 9 (2) | 19 (15 / 1) | 4 (0) | 9/100 | 14% | [MEDIUM] Proteção de branch e rulesets indisponíveis no plano atual (privado/free); [MEDIUM] 2/9 PR(s) aberto(s) com check(s) falhando/cance |

## Tabela consolidada de achados

| ID | Sev. | Repo | Categoria | Achado | Evidência | Recomendação | Agente sugerido |
|---|---|---|---|---|---|---|---|
| AUD-001 | **MEDIUM** | wfjajara/aio-framework | Actions supply-chain | pr-automation executa código do head com token write; pull_request_target de labeler/welcome revisados e seguros | Revisão manual: pr-labeling.yml:5 e welcome.yml:12 usam pull_request_target sem checkout/execução de código do PR (labeler/first-interaction, só nº do PR) — OK. pr-automation.yml:15-18 tem contents:write; job record-metrics (162-167) faz checkout de github.head_ref, roda npm ci + require() do código do head (175-205) e git push com o token (207-223). Repo privado/solo reduz o risco atual, mas é o padrão pwn-request se houver forks/colaboradores. | Separar o job de push (workflow_run disparado por workflow não-privilegiado, só artefato de métricas); não executar código do head no job com contents:write; persist-credentials:false nos jobs read-only. | @devops |
| AUD-002 | **MEDIUM** | wfjajara/aio-digital-office | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/main/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Nenh | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-003 | **MEDIUM** | wfjajara/aio-digital-office | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-004 | **MEDIUM** | wfjajara/aio-framework | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/main/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Nenh | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-005 | **MEDIUM** | wfjajara/aio-framework | CI health | Taxa de falha recente alta nos runs amostrados (13/30 = 43%) | Conclusões (amostra de até 100 runs mais recentes, total histórico=30): {'success': 13, 'failure': 13, 'cancelled': 4}; workflows que mais falham: [('CodeQL', 9), ('Sync Pro Submodule Fallback', 2), ('CI', 2)]. | Investigar workflows que mais falham; cancelar schedules ruidosos ou corrigir causa raiz. @qa apoia na análise de testes, @devops na config de CI. | @qa |
| AUD-006 | **MEDIUM** | wfjajara/aio-framework | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-007 | **MEDIUM** | wfjajara/aio-hub | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/main/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Nenh | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-008 | **MEDIUM** | wfjajara/aio-hub | CI health | Taxa de falha recente alta nos runs amostrados (34/100 = 34%) | Conclusões (amostra de até 100 runs mais recentes, total histórico=766): {'success': 66, 'failure': 34}; workflows que mais falham: [('Dropbox Sync Engine Tests', 29), ('PostgreSQL 18 Integration', 4), ('SEC-REV-001 Post | Investigar workflows que mais falham; cancelar schedules ruidosos ou corrigir causa raiz. @qa apoia na análise de testes, @devops na config de CI. | @qa |
| AUD-009 | **MEDIUM** | wfjajara/aio-hub | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-010 | **MEDIUM** | wfjajara/aio-prop-control-plane-dev | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/main/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Nenh | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-011 | **MEDIUM** | wfjajara/aio-prop-control-plane-dev | PR hygiene | 2/9 PR(s) aberto(s) com check(s) falhando/cancelados no head | PRs: [(10, ['prc-wave1-browser-e2e']), (3, ['wave-f2-trust-boundary', 'wave-d-non-regression / governance-wave-d'])]. | Não mergear com checks vermelhos; corrigir CI ou fechar PRs obsoletos. @qa revisa causa dos testes. | @qa |
| AUD-012 | **MEDIUM** | wfjajara/aio-prop-control-plane-dev | PR hygiene | 7/9 PR(s) draft aberto(s) há mais de 30 dias (mais antigo: 93d) | PRs antigos: [(9, 93), (8, 93), (7, 93), (6, 93), (5, 93), (4, 93), (3, 93)]. Todos os PRs abertos deste inventário são draft. | Decidir por PR: mergear, fechar como obsoleto ou transformar em issue. Cadeias empilhadas devem ser rebaseadas/squashadas na ordem. | @devops |
| AUD-013 | **MEDIUM** | wfjajara/aio-prop-control-plane-dev | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-014 | **MEDIUM** | wfjajara/aio-visual-atlas | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/main/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Nenh | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-015 | **MEDIUM** | wfjajara/aio-visual-atlas | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-016 | **MEDIUM** | wfjajara/aio.io | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/master/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Ne | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-017 | **MEDIUM** | wfjajara/aio.io | Community/governance | Community health baixa: 0% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_tem | health_percentage=0; arquivos presentes segundo a API: []. | Adicionar ao menos LICENSE, README, SECURITY.md (ou security policy), CONTRIBUTING e CODEOWNERS; issue/PR templates. | @devops |
| AUD-018 | **MEDIUM** | wfjajara/aio.io | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-019 | **MEDIUM** | wfjajara/aiomoney | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/main/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Nenh | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-020 | **MEDIUM** | wfjajara/aiomoney | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-021 | **MEDIUM** | wfjajara/gpt-openbot-bridge | Branch protection | Proteção de branch e rulesets indisponíveis no plano atual (privado/free) | branches/main/protection → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.); rulesets → HTTP 403 (Upgrade to GitHub Pro or make this repository public to enable this feature.). Nenh | Decisão de plano: GitHub Pro (ou repo público) para habilitar protection/rulesets; até lá, compensar com revisão manual obrigatória e nunca mergear sem CI verde. Registrar exceção consciente. | @devops |
| AUD-022 | **MEDIUM** | wfjajara/gpt-openbot-bridge | CI health | Taxa de falha recente alta nos runs amostrados (23/23 = 100%) | Conclusões (amostra de até 100 runs mais recentes, total histórico=23): {'failure': 23}; workflows que mais falham: [('Notify OpenBot about agent spec changes', 19), ('Test OpenBot bridge', 4)]. | Investigar workflows que mais falham; cancelar schedules ruidosos ou corrigir causa raiz. @qa apoia na análise de testes, @devops na config de CI. | @qa |
| AUD-023 | **MEDIUM** | wfjajara/gpt-openbot-bridge | PR hygiene | 1/1 PR(s) aberto(s) com check(s) falhando/cancelados no head | PRs: [(1, ['unit-tests', 'unit-tests'])]. | Não mergear com checks vermelhos; corrigir CI ou fechar PRs obsoletos. @qa revisa causa dos testes. | @qa |
| AUD-024 | **MEDIUM** | wfjajara/gpt-openbot-bridge | Security suite | Suite de segurança do GitHub desabilitada/não verificável neste repo | dependabot-alerts HTTP 403 (Dependabot alerts are disabled for this repository.); secret-scanning HTTP 404 (Secret scanning is disabled on this repository.); code-scanning HTTP 403 (Code scanning is not enabled for this  | Habilitar dependency graph + Dependabot alerts/security updates e secret scanning (e code scanning via CodeQL) nas configurações do repo; reauditar após habilitar. Nota: recursos podem depender de plano/GHAS para privado | @devops |
| AUD-025 | **LOW** | wfjajara/aio-digital-office | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-026 | **LOW** | wfjajara/aio-digital-office | Community/governance | Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_te | health_percentage=14; arquivos presentes segundo a API: []. | Adicionar ao menos LICENSE, README, SECURITY.md (ou security policy), CONTRIBUTING e CODEOWNERS; issue/PR templates. | @devops |
| AUD-027 | **LOW** | wfjajara/aio-digital-office | Licensing | Sem licença detectável via API do GitHub | GET /license → HTTP 404. | Definir licença (ou deixar explícito 'todos direitos reservados' no README) para evitar ambiguidade de uso por terceiros/automação. | @devops |
| AUD-028 | **LOW** | wfjajara/aio-digital-office | PR hygiene | PRs abertos sem nenhum check-run no head | PRs: [7, 1]. | Garantir que workflows disparem em pull_request e que o resultado seja exigido antes do merge. | @qa |
| AUD-029 | **LOW** | wfjajara/aio-framework | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-030 | **LOW** | wfjajara/aio-hub | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-031 | **LOW** | wfjajara/aio-hub | Community/governance | Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_te | health_percentage=14; arquivos presentes segundo a API: []. | Adicionar ao menos LICENSE, README, SECURITY.md (ou security policy), CONTRIBUTING e CODEOWNERS; issue/PR templates. | @devops |
| AUD-032 | **LOW** | wfjajara/aio-hub | Licensing | Sem licença detectável via API do GitHub | GET /license → HTTP 404. | Definir licença (ou deixar explícito 'todos direitos reservados' no README) para evitar ambiguidade de uso por terceiros/automação. | @devops |
| AUD-033 | **LOW** | wfjajara/aio-hub | PR hygiene | 7/8 PR(s) draft aberto(s) há mais de 30 dias (mais antigo: 40d) | PRs antigos: [(7, 35), (6, 35), (5, 35), (4, 40), (3, 40), (2, 40), (1, 40)]. Todos os PRs abertos deste inventário são draft. | Decidir por PR: mergear, fechar como obsoleto ou transformar em issue. Cadeias empilhadas devem ser rebaseadas/squashadas na ordem. | @devops |
| AUD-034 | **LOW** | wfjajara/aio-prop-control-plane-dev | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-035 | **LOW** | wfjajara/aio-prop-control-plane-dev | Branch hygiene | 15 branch(es) não-default sem commit há >60 dias | Ex.: [('development', 93), ('dis19-exact-head-validation-12c5b534', 93), ('dis-19-external-decision-api-closure-wave', 93), ('dis-19-preview-retry-05ae0d16', 93), ('pc-wave2-frontend-cutover-v1', 94), ('prc-wave1-session | Arquivar/deletar branches já mergeadas ou obsoletas (via @devops); manter apenas linhas de desenvolvimento ativas documentadas. | @devops |
| AUD-036 | **LOW** | wfjajara/aio-prop-control-plane-dev | Branch hygiene | 1 branch(es) com mesmo SHA da branch padrão (sem commit único) | Branches: ['prc-wave2-per-v1']. | Candidatas a limpeza imediata (nenhum trabalho único em relação à default), após confirmar que PRs associados estão fechados/mergeados. | @devops |
| AUD-037 | **LOW** | wfjajara/aio-prop-control-plane-dev | Community/governance | Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_te | health_percentage=14; arquivos presentes segundo a API: []. | Adicionar ao menos LICENSE, README, SECURITY.md (ou security policy), CONTRIBUTING e CODEOWNERS; issue/PR templates. | @devops |
| AUD-038 | **LOW** | wfjajara/aio-prop-control-plane-dev | Licensing | Sem licença detectável via API do GitHub | GET /license → HTTP 404. | Definir licença (ou deixar explícito 'todos direitos reservados' no README) para evitar ambiguidade de uso por terceiros/automação. | @devops |
| AUD-039 | **LOW** | wfjajara/aio-visual-atlas | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-040 | **LOW** | wfjajara/aio-visual-atlas | Community/governance | Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_te | health_percentage=14; arquivos presentes segundo a API: []. | Adicionar ao menos LICENSE, README, SECURITY.md (ou security policy), CONTRIBUTING e CODEOWNERS; issue/PR templates. | @devops |
| AUD-041 | **LOW** | wfjajara/aio-visual-atlas | Licensing | Sem licença detectável via API do GitHub | GET /license → HTTP 404. | Definir licença (ou deixar explícito 'todos direitos reservados' no README) para evitar ambiguidade de uso por terceiros/automação. | @devops |
| AUD-042 | **LOW** | wfjajara/aio-visual-atlas | PR hygiene | PRs abertos sem nenhum check-run no head | PRs: [1]. | Garantir que workflows disparem em pull_request e que o resultado seja exigido antes do merge. | @qa |
| AUD-043 | **LOW** | wfjajara/aio.io | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-044 | **LOW** | wfjajara/aio.io | Licensing | Sem licença detectável via API do GitHub | GET /license → HTTP 404. | Definir licença (ou deixar explícito 'todos direitos reservados' no README) para evitar ambiguidade de uso por terceiros/automação. | @devops |
| AUD-045 | **LOW** | wfjajara/aiomoney | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-046 | **LOW** | wfjajara/aiomoney | Community/governance | Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_te | health_percentage=14; arquivos presentes segundo a API: []. | Adicionar ao menos LICENSE, README, SECURITY.md (ou security policy), CONTRIBUTING e CODEOWNERS; issue/PR templates. | @devops |
| AUD-047 | **LOW** | wfjajara/aiomoney | Licensing | Sem licença detectável via API do GitHub | GET /license → HTTP 404. | Definir licença (ou deixar explícito 'todos direitos reservados' no README) para evitar ambiguidade de uso por terceiros/automação. | @devops |
| AUD-048 | **LOW** | wfjajara/aiomoney | PR hygiene | PRs abertos sem nenhum check-run no head | PRs: [1]. | Garantir que workflows disparem em pull_request e que o resultado seja exigido antes do merge. | @qa |
| AUD-049 | **LOW** | wfjajara/gpt-openbot-bridge | Actions policy | Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório) | allowed_actions=all (qualquer action do marketplace pode ser usada); sha_pinning_required=false. | Adotar allowlist de actions confiáveis e exigir pinning por SHA em workflows críticos; ao menos pinar actions de terceiros por SHA no repo. | @devops |
| AUD-050 | **LOW** | wfjajara/gpt-openbot-bridge | Community/governance | Community health baixa: 28% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_te | health_percentage=28; arquivos presentes segundo a API: []. | Adicionar ao menos LICENSE, README, SECURITY.md (ou security policy), CONTRIBUTING e CODEOWNERS; issue/PR templates. | @devops |
| AUD-051 | **LOW** | wfjajara/gpt-openbot-bridge | Licensing | Sem licença detectável via API do GitHub | GET /license → HTTP 404. | Definir licença (ou deixar explícito 'todos direitos reservados' no README) para evitar ambiguidade de uso por terceiros/automação. | @devops |
| AUD-052 | **INFO** | wfjajara/aio-digital-office | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-053 | **INFO** | wfjajara/aio-digital-office | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-054 | **INFO** | wfjajara/aio-digital-office | Actions secrets | 6 secret(s) de Actions cadastrado(s) (valores não lidos) | Nomes com cara de sensível/produção: ['DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'NOTION_TOKEN']. Lista completa de nomes no apêndice. | Garantir que secrets de produção vivam em Environments com protection rules, não como secrets genéricos do repo; rotacionar periodicamente. | @devops |
| AUD-055 | **INFO** | wfjajara/aio-framework | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-056 | **INFO** | wfjajara/aio-framework | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-057 | **INFO** | wfjajara/aio-framework | Versionamento | Nenhuma release/tag publicada, com push recente | Último push 2026-12-08T20:12:54Z; releases/tags = 0 neste repo (inventário). | Adotar versionamento (semver + tags) e publicar releases a partir de branches estáveis, se o artefato for distribuído. | @devops |
| AUD-058 | **INFO** | wfjajara/aio-hub | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-059 | **INFO** | wfjajara/aio-hub | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-060 | **INFO** | wfjajara/aio-hub | Actions secrets | 6 secret(s) de Actions cadastrado(s) (valores não lidos) | Nomes com cara de sensível/produção: ['DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'NOTION_TOKEN']. Lista completa de nomes no apêndice. | Garantir que secrets de produção vivam em Environments com protection rules, não como secrets genéricos do repo; rotacionar periodicamente. | @devops |
| AUD-061 | **INFO** | wfjajara/aio-hub | Versionamento | Nenhuma release/tag publicada, com push recente | Último push 2026-11-27T03:13:19Z; releases/tags = 0 neste repo (inventário). | Adotar versionamento (semver + tags) e publicar releases a partir de branches estáveis, se o artefato for distribuído. | @devops |
| AUD-062 | **INFO** | wfjajara/aio-prop-control-plane-dev | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-063 | **INFO** | wfjajara/aio-prop-control-plane-dev | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-064 | **INFO** | wfjajara/aio-prop-control-plane-dev | Actions secrets | 6 secret(s) de Actions cadastrado(s) (valores não lidos) | Nomes com cara de sensível/produção: ['DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'NOTION_TOKEN']. Lista completa de nomes no apêndice. | Garantir que secrets de produção vivam em Environments com protection rules, não como secrets genéricos do repo; rotacionar periodicamente. | @devops |
| AUD-065 | **INFO** | wfjajara/aio-prop-control-plane-dev | Environments | Environments configurados: ['Preview', 'Production'] | API de lista não expõe protection rules por ambiente nesta coleta. | Confirmar required reviewers/branch policies nos environments de produção. | @devops |
| AUD-066 | **INFO** | wfjajara/aio-prop-control-plane-dev | Versionamento | Nenhuma release/tag publicada, com push recente | Último push 2026-11-27T03:17:41Z; releases/tags = 0 neste repo (inventário). | Adotar versionamento (semver + tags) e publicar releases a partir de branches estáveis, se o artefato for distribuído. | @devops |
| AUD-067 | **INFO** | wfjajara/aio-visual-atlas | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-068 | **INFO** | wfjajara/aio-visual-atlas | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-069 | **INFO** | wfjajara/aio-visual-atlas | Actions secrets | 6 secret(s) de Actions cadastrado(s) (valores não lidos) | Nomes com cara de sensível/produção: ['DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'NOTION_TOKEN']. Lista completa de nomes no apêndice. | Garantir que secrets de produção vivam em Environments com protection rules, não como secrets genéricos do repo; rotacionar periodicamente. | @devops |
| AUD-070 | **INFO** | wfjajara/aio-visual-atlas | Versionamento | Nenhuma release/tag publicada, com push recente | Último push 2026-11-27T03:13:26Z; releases/tags = 0 neste repo (inventário). | Adotar versionamento (semver + tags) e publicar releases a partir de branches estáveis, se o artefato for distribuído. | @devops |
| AUD-071 | **INFO** | wfjajara/aio.io | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-072 | **INFO** | wfjajara/aio.io | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-073 | **INFO** | wfjajara/aio.io | Actions secrets | 6 secret(s) de Actions cadastrado(s) (valores não lidos) | Nomes com cara de sensível/produção: ['DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'NOTION_TOKEN']. Lista completa de nomes no apêndice. | Garantir que secrets de produção vivam em Environments com protection rules, não como secrets genéricos do repo; rotacionar periodicamente. | @devops |
| AUD-074 | **INFO** | wfjajara/aio.io | Versionamento | Nenhuma release/tag publicada, com push recente | Último push 2026-12-05T11:34:41Z; releases/tags = 0 neste repo (inventário). | Adotar versionamento (semver + tags) e publicar releases a partir de branches estáveis, se o artefato for distribuído. | @devops |
| AUD-075 | **INFO** | wfjajara/aiomoney | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-076 | **INFO** | wfjajara/aiomoney | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-077 | **INFO** | wfjajara/aiomoney | Actions secrets | 6 secret(s) de Actions cadastrado(s) (valores não lidos) | Nomes com cara de sensível/produção: ['DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'NOTION_TOKEN']. Lista completa de nomes no apêndice. | Garantir que secrets de produção vivam em Environments com protection rules, não como secrets genéricos do repo; rotacionar periodicamente. | @devops |
| AUD-078 | **INFO** | wfjajara/aiomoney | Versionamento | Nenhuma release/tag publicada, com push recente | Último push 2026-11-27T03:13:21Z; releases/tags = 0 neste repo (inventário). | Adotar versionamento (semver + tags) e publicar releases a partir de branches estáveis, se o artefato for distribuído. | @devops |
| AUD-079 | **INFO** | wfjajara/gpt-openbot-bridge | Access/governance | Acesso concentrado em um único colaborador (owner-admin) | Colaboradores: ['wfjajara']; teams=0; forks=[200, 0]. | Risco de continuidade (bus factor 1): considerar adicionar um segundo admin de confiança ou ao menos documentar runbook de recuperação de acesso. | @devops |
| AUD-080 | **INFO** | wfjajara/gpt-openbot-bridge | Access/governance | Forking permitido nas configurações do repo | allow_forking=true (em repo privado, forks são internos). | Manter apenas se houver fluxo com forks; reavaliar para repos sensíveis. | @devops |
| AUD-081 | **INFO** | wfjajara/gpt-openbot-bridge | Actions secrets | 8 secret(s) de Actions cadastrado(s) (valores não lidos) | Nomes com cara de sensível/produção: ['DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'NOTION_TOKEN', 'OPENBOT_WEBHOOK_SECRET']. Lista completa de nomes no apêndice. | Garantir que secrets de produção vivam em Environments com protection rules, não como secrets genéricos do repo; rotacionar periodicamente. | @devops |
| AUD-082 | **INFO** | wfjajara/gpt-openbot-bridge | Versionamento | Nenhuma release/tag publicada, com push recente | Último push 2026-12-07T17:33:58Z; releases/tags = 0 neste repo (inventário). | Adotar versionamento (semver + tags) e publicar releases a partir de branches estáveis, se o artefato for distribuído. | @devops |
| AUD-083 | **INFO** | wfjajara/gpt-openbot-bridge | Webhooks | 1 webhook(s) configurados para revisão manual | Eventos/último status registrados no JSON (URLs e status no relatório). | Confirmar que cada webhook é necessário e que o destino valida assinatura HMAC. | @devops |

## Auditoria de PRs abertos

| Repo | PR | Título | Draft | Idade | Head → Base | Tamanho (+/−, arquivos, commits) | Mergeable | Checks no head |
|---|---|---|---|---|---|---|---|---|
| wfjajara/aio-digital-office | [#7](https://github.com/wfjajara/aio-digital-office/pull/7) | [DRAFT] Harden Dropbox sync error reporting | True | 3d | `fix/dropbox-sync-safety-2026-12-07 → main` | +228/−20, 2 arq., 9 commits | clean | sem checks |
| wfjajara/aio-digital-office | [#1](https://github.com/wfjajara/aio-digital-office/pull/1) | docs: clarify AIO Digital Office governance and module boundaries | True | 13d | `docs/readme-governance-boundaries-2026-11-27 → main` | +39/−16, 1 arq., 1 commits | dirty | sem checks |
| wfjajara/gpt-openbot-bridge | [#1](https://github.com/wfjajara/gpt-openbot-bridge/pull/1) | [DRAFT] Harden event-driven OpenBot webhook delivery | True | 3d | `feat/event-driven-openbot-communication-2026-12-07 → main` | +225/−41, 4 arq., 5 commits | unstable | ❌ 2 falhando de 2 (unit-tests, unit-tests) |
| wfjajara/aiomoney | [#1](https://github.com/wfjajara/aiomoney/pull/1) | docs: establish AIO Money repository identity and evidence boundaries | True | 13d | `docs/readme-project-identity-2026-11-27 → main` | +50/−1, 1 arq., 1 commits | clean | sem checks |
| wfjajara/aio-visual-atlas | [#1](https://github.com/wfjajara/aio-visual-atlas/pull/1) | docs: clarify Visual Atlas transversal capability and prototype status | True | 13d | `docs/readme-transversal-capability-2026-11-27 → main` | +58/−18, 1 arq., 1 commits | clean | sem checks |
| wfjajara/aio-hub | [#8](https://github.com/wfjajara/aio-hub/pull/8) | docs: separate AIO Hub institutional authority from operational dispatch | True | 13d | `docs/readme-institutional-authority-2026-11-27 → main` | +35/−29, 1 arq., 1 commits | clean | ✅/neutros: {'success': 1} |
| wfjajara/aio-hub | [#7](https://github.com/wfjajara/aio-hub/pull/7) | Draft: Dropbox sync engine v0.1 — read-only-first | True | 35d | `feat/dropbox-sync-engine-readonly-v0.1 → main` | +2133/−0, 31 arq., 72 commits | dirty | ✅/neutros: {'success': 2} |
| wfjajara/aio-hub | [#6](https://github.com/wfjajara/aio-hub/pull/6) | SEC-REV-001 — fail-closed SQL admission hardening | True | 35d | `fix/sec-rev-001-fail-closed-admission-v2 → fix/sec-rev-001-immediate-revocation` | +161/−1, 2 arq., 7 commits | clean | ✅/neutros: {'success': 3} |
| wfjajara/aio-hub | [#5](https://github.com/wfjajara/aio-hub/pull/5) | SEC-REV-001 — restore adapter integrity and validate authorization generation | True | 35d | `fix/sec-rev-001-immediate-revocation → feat/aio-hub-durable-vertical-slice-001` | +355/−8, 7 arq., 10 commits | clean | ✅/neutros: {'success': 4} |
| wfjajara/aio-hub | [#4](https://github.com/wfjajara/aio-hub/pull/4) | AIO Hub — Durable Vertical Slice 001 and Office/Hub/Portal contracts | True | 40d | `feat/aio-hub-durable-vertical-slice-001 → main` | +11834/−18, 126 arq., 269 commits | clean | ✅/neutros: {'success': 4} |
| wfjajara/aio-hub | [#3](https://github.com/wfjajara/aio-hub/pull/3) | docs(audit): normative resolution specification for AUD9-03 through AUD9-08 | True | 40d | `docs/aud9-03-08-resolution-specification-001 → feat/p0-blocker-resolution-isolated-001` | +418/−0, 1 arq., 1 commits | clean | sem checks |
| wfjajara/aio-hub | [#2](https://github.com/wfjajara/aio-hub/pull/2) | feat(p0): isolated reference model for AUD9-01 and AUD9-02 | True | 40d | `feat/p0-blocker-resolution-isolated-001 → main` | +2048/−0, 24 arq., 44 commits | clean | sem checks |
| wfjajara/aio-hub | [#1](https://github.com/wfjajara/aio-hub/pull/1) | docs(audit): P0 technical execution inventory checkpoint 001 | True | 40d | `audit/p0-technical-execution-checkpoint-001 → main` | +180/−0, 1 arq., 2 commits | clean | sem checks |
| wfjajara/aio-prop-control-plane-dev | [#11](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/11) | ci: pin PRC Playwright runner to Ubuntu 24.04 | True | 13d | `fix/prc-e2e-runner-ubuntu-24-04-2026-11-27 → main` | +1/−1, 1 arq., 1 commits | clean | ✅/neutros: {'success': 2} |
| wfjajara/aio-prop-control-plane-dev | [#10](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/10) | docs: clarify AIO Prop control-plane scope and security boundaries | True | 13d | `docs/readme-control-plane-boundaries-2026-11-27 → main` | +48/−16, 1 arq., 1 commits | unstable | ❌ 1 falhando de 2 (prc-wave1-browser-e2e) |
| wfjajara/aio-prop-control-plane-dev | [#9](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/9) | Tiny Workers MVP v1 — fail-closed microexecution fabric | True | 93d | `tiny-workers-mvp-v1 → main` | +4284/−0, 30 arq., 52 commits | clean | ✅/neutros: {'success': 4} |
| wfjajara/aio-prop-control-plane-dev | [#8](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/8) | DIS-19: External Decision API Closure Wave | True | 93d | `dis-19-external-decision-api-closure-wave → main` | +1939/−1, 12 arq., 10 commits | clean | ✅/neutros: {'success': 3, 'skipped': 1} |
| wfjajara/aio-prop-control-plane-dev | [#7](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/7) | PQB-v2 Answer Surface Closure v1 | True | 93d | `pqb-v2-answer-surface-closure-v1 → development` | +541/−6, 6 arq., 14 commits | clean | ✅/neutros: {'success': 1} |
| wfjajara/aio-prop-control-plane-dev | [#6](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/6) | Add Vercel Web Analytics integration | True | 93d | `vercel/vercel-web-analytics-integrati-7nd18q → main` | +989/−1, 3 arq., 1 commits | clean | ✅/neutros: {'success': 1} |
| wfjajara/aio-prop-control-plane-dev | [#5](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/5) | TSI W2 Serving Runtime Closure v1 (Preview only) | True | 93d | `tsi-w2-serving-runtime-closure-v1 → development` | +239/−0, 2 arq., 6 commits | clean | ✅/neutros: {'success': 1} |
| wfjajara/aio-prop-control-plane-dev | [#4](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/4) | Prop Web Canonical Reconciliation & Backend Sync Wave v1 | True | 93d | `prop-web-canonical-reconciliation-v1 → main` | +211/−0, 2 arq., 7 commits | clean | ✅/neutros: {'success': 2} |
| wfjajara/aio-prop-control-plane-dev | [#3](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/3) | PRC Wave1 Closure Patch + D10 Evidence Matrix — NO MERGE | True | 93d | `prc-wave1-slo-auth-ux-v1 → main` | +4495/−143, 48 arq., 99 commits | unstable | ❌ 2 falhando de 10 (wave-f2-trust-boundary, wave-d-non-regression / governance-wave-d) |

## Auditoria de branches

### wfjajara/aio-framework — 1 branches (default `main`)

- `main` (default) — protected=False, último commit 2026-12-08 (1d), sha `9943b11940`

### wfjajara/aio-digital-office — 9 branches (default `main`)

- `docs/readme-governance-boundaries-2026-11-27` — protected=False, último commit 2026-11-27 (13d), sha `1a7bd2ac08`
- `feat/global-architecture-and-module-boundaries-v1` — protected=False, último commit 2026-12-06 (4d), sha `ba5fd1fc63`
- `docs/aiox-architecture-governance` — protected=False, último commit 2026-12-07 (3d), sha `dc01ee69ff`
- `fix/dropbox-sync-safety-2026-12-07` — protected=False, último commit 2026-12-07 (3d), sha `67732389f6`
- `main` (default) — protected=False, último commit 2026-12-07 (3d), sha `6296f891f4`
- `docs/aiox-core-audit-2026-12-07` — protected=False, último commit 2026-12-07 (2d), sha `9edfedd7c2`
- `feat/install-aiox-core-v5.4.1` — protected=False, último commit 2026-12-07 (2d), sha `f6d38e9bc2`
- `pilot/aiox-installation-smoke-test` — protected=False, último commit 2026-12-07 (2d), sha `3de8d419a5`
- `docs/cross-repository-reconciliation-2026-12-06` — protected=False, último commit 2026-12-10 (0d), sha `64dfa58c96`

### wfjajara/aio.io — 1 branches (default `master`)

- `master` (default) — protected=False, último commit 2026-12-05 (5d), sha `30b83fc475`

### wfjajara/gpt-openbot-bridge — 3 branches (default `main`)

- `main` (default) — protected=False, último commit 2026-12-01 (9d), sha `23643382f4`
- `feat/event-driven-openbot-communication-2026-12-07` — protected=False, último commit 2026-12-07 (3d), sha `1371ba7cd0`
- `fix/event-driven-webhook-hardening-2026-12-07` — protected=False, último commit 2026-12-07 (3d), sha `dd0e3fc5a7`

### wfjajara/aiomoney — 2 branches (default `main`)

- `main` (default) — protected=False, último commit 2026-08-26 (106d), sha `25c9389e7d`
- `docs/readme-project-identity-2026-11-27` — protected=False, último commit 2026-11-27 (13d), sha `673f3d85ef`

### wfjajara/aio-visual-atlas — 5 branches (default `main`)

- `n3-prototype-work` — protected=False, último commit 2026-11-26 (14d), sha `9942d35b33`
- `spike/n2-static-prototype-2026-11-25` — protected=False, último commit 2026-11-26 (14d), sha `50a182ba29`
- `docs/readme-transversal-capability-2026-11-27` — protected=False, último commit 2026-11-27 (13d), sha `f3721ff703`
- `main` (default) — protected=False, último commit 2026-11-26 (13d), sha `a6946050b7`
- `spike/n3-knowledge-map-2026-11-26` — protected=False, último commit 2026-11-26 (13d), sha `2c87740042`

### wfjajara/aio-hub — 16 branches (default `main`)

- `audit/p0-technical-execution-checkpoint-001` — protected=False, último commit 2026-10-30 (40d), sha `e9b836a46a`
- `docs/aud9-03-08-resolution-specification-001` — protected=False, último commit 2026-10-31 (40d), sha `60978e27eb`
- `feat/p0-blocker-resolution-isolated-001` — protected=False, último commit 2026-10-30 (40d), sha `71d3ca7dfc`
- `governance/ceo-engineering-authority-001` — protected=False, último commit 2026-10-31 (40d), sha `c83ead91c2`
- `sma/continuous-sync-design-v1.0` — protected=False, último commit 2026-11-02 (38d), sha `908b807964`
- `sma/global-sync-v1.0` — protected=False, último commit 2026-11-02 (38d), sha `42529adf4f`
- `aio-validation/orchestrator-exact-80049c1` — protected=False, último commit 2026-11-04 (36d), sha `84ee50ed36`
- `feat/aio-hub-durable-vertical-slice-001` — protected=False, último commit 2026-11-04 (36d), sha `f79bdb464e`
- `feat/unified-portal-modular-workspace-v1` — protected=False, último commit 2026-11-04 (36d), sha `84cd144f66`
- `docs/sec-rev-001-external-review-package` — protected=False, último commit 2026-11-04 (35d), sha `b51e7bb041`
- `feat/dropbox-sync-engine-readonly-v0.1` — protected=False, último commit 2026-11-05 (35d), sha `38704b4403`
- `fix/sec-rev-001-fail-closed-admission-v2` — protected=False, último commit 2026-11-04 (35d), sha `cb8ee043d9`
- `fix/sec-rev-001-immediate-revocation` — protected=False, último commit 2026-11-04 (35d), sha `212336b79f`
- `main` (default) — protected=False, último commit 2026-11-04 (35d), sha `2b4da4e656`
- `preserve/pr-7-audit-38704b4` — protected=False, último commit 2026-11-05 (35d), sha `38704b4403`
- `docs/readme-institutional-authority-2026-11-27` — protected=False, último commit 2026-11-27 (13d), sha `fc406213ea`

### wfjajara/aio-prop-control-plane-dev — 19 branches (default `main`)

- `pc-wave2-frontend-cutover-v1` — protected=False, último commit 2026-09-07 (94d), sha `0883f87db5`
- `prod-safe-4gate-validation-20260907` — protected=False, último commit 2026-09-07 (94d), sha `dfbc822a74`
- `rebaseline-6cbdb6c31-cutover` — protected=False, último commit 2026-09-07 (94d), sha `9bfca98ff6`
- `development` — protected=False, último commit 2026-09-07 (93d), sha `f85bdba42e`
- `dis19-exact-head-validation-12c5b534` — protected=False, último commit 2026-09-08 (93d), sha `12c5b534a5`
- `dis-19-external-decision-api-closure-wave` — protected=False, último commit 2026-09-08 (93d), sha `12c5b534a5`
- `dis-19-preview-retry-05ae0d16` — protected=False, último commit 2026-09-08 (93d), sha `05ae0d16d7`
- `main` (default) — protected=False, último commit 2026-09-07 (93d), sha `cc53fd576b`
- `prc-wave1-session-proxy-verify` — protected=False, último commit 2026-09-07 (93d), sha `392d845afc`
- `prc-wave1-slo-auth-ux-v1` — protected=False, último commit 2026-09-08 (93d), sha `d4507919e0`
- `prc-wave2-1-performance-handlers-v1` — protected=False, último commit 2026-09-08 (93d), sha `471feff31a`
- `prc-wave2-per-v1` — protected=False, último commit 2026-09-07 (93d), sha `cc53fd576b` **= SHA da default**
- `tsi-w2-serving-runtime-closure-v1` — protected=False, último commit 2026-09-08 (93d), sha `bd82f6afcc`
- `vercel/vercel-web-analytics-integrati-7nd18q` — protected=False, último commit 2026-09-08 (93d), sha `050164e176`
- `prop-web-canonical-reconciliation-v1` — protected=False, último commit 2026-09-09 (92d), sha `19ba2b429c`
- `tiny-workers-mvp-v1` — protected=False, último commit 2026-09-09 (92d), sha `2acea4ec13`
- `pqb-v2-answer-surface-closure-v1` — protected=False, último commit 2026-10-29 (42d), sha `a0624730eb`
- `docs/readme-control-plane-boundaries-2026-11-27` — protected=False, último commit 2026-11-27 (13d), sha `3b8ab3224c`
- `fix/prc-e2e-runner-ubuntu-24-04-2026-11-27` — protected=False, último commit 2026-11-27 (13d), sha `6805444069`

## Actions — análise estática dos workflows e política

### wfjajara/aio-framework

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- `.github/workflows/bob-integration.yml` (3375 bytes, permissions_block=True) — 0 achado(s) estático(s); triggers: ['pull_request']
- `.github/workflows/ci.yml` (26601 bytes, permissions_block=True) — 0 achado(s) estático(s); secrets referenciados: ['CODECOV_TOKEN']; triggers: ['pull_request', 'push', 'workflow_dispatch']
- `.github/workflows/codeql.yml` (824 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['security-events']; triggers: ['pull_request', 'push', 'schedule']
- `.github/workflows/cross-platform-bob.yml` (3339 bytes, permissions_block=True) — 0 achado(s) estático(s); triggers: ['pull_request']
- `.github/workflows/installer-smoke-matrix.yml` (11289 bytes, permissions_block=True) — 0 achado(s) estático(s); triggers: ['pull_request', 'push', 'schedule', 'workflow_dispatch']
- `.github/workflows/issue-labeler.yml` (536 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['issues']; triggers: ['issues']
- `.github/workflows/macos-testing.yml` (8673 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['pull-requests']; triggers: ['pull_request', 'push', 'workflow_dispatch']
- `.github/workflows/npm-publish.yml` (27910 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['contents']; secrets referenciados: ['NPM_TOKEN', 'NPM_TOKEN_AIOX_SQUADS']; triggers: ['push', 'release', 'workflow_dispatch']
- `.github/workflows/pr-automation.yml` (7600 bytes, permissions_block=True) — 3 achado(s) estático(s); write scopes: ['checks', 'contents', 'pull-requests']; secrets referenciados: ['GITHUB_TOKEN']; triggers: ['pull_request']
  - [MEDIUM] linha 165: `pr_head_in_run_or_checkout_ctx` — ref: ${{ github.head_ref }}
- `.github/workflows/pr-labeling.yml` (1446 bytes, permissions_block=True) — 1 achado(s) estático(s); write scopes: ['pull-requests']; secrets referenciados: ['GITHUB_TOKEN']; triggers: ['pull_request_target']
  - [MEDIUM] linha 5: `pull_request_target` — pull_request_target:
- `.github/workflows/pro-integration.yml` (5475 bytes, permissions_block=True) — 0 achado(s) estático(s); secrets referenciados: ['GITHUB_TOKEN', 'PRO_SUBMODULE_TOKEN']; triggers: ['pull_request', 'push', 'schedule', 'workflow_dispatch']
- `.github/workflows/publish-pro.yml` (6095 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['contents']; secrets referenciados: ['NPM_TOKEN_AIOX_SQUADS', 'PRO_SUBMODULE_TOKEN']; triggers: ['push', 'workflow_dispatch']
- `.github/workflows/quarterly-gap-audit.yml` (2588 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['issues']; triggers: ['issues', 'schedule', 'workflow_dispatch']
- `.github/workflows/release.yml` (8176 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['actions', 'contents']; secrets referenciados: ['GITHUB_TOKEN']; triggers: ['push', 'workflow_dispatch']
- `.github/workflows/semantic-release.yml` (7846 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['contents', 'id-token', 'issues', 'pull-requests']; secrets referenciados: ['GITHUB_TOKEN', 'NPM_TOKEN_AIOX_SQUADS']; triggers: ['issues', 'release', 'workflow_dispatch']
- `.github/workflows/stale.yml` (1622 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['issues', 'pull-requests']; triggers: ['issues', 'schedule', 'workflow_dispatch']
- `.github/workflows/sync-pro-submodule.yml` (5391 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['contents', 'pull-requests']; secrets referenciados: ['PRO_PR_TOKEN', 'PRO_SUBMODULE_TOKEN']; triggers: ['schedule', 'workflow_dispatch']
- `.github/workflows/test.yml` (7620 bytes, permissions_block=True) — 0 achado(s) estático(s); triggers: ['push', 'workflow_dispatch']
- `.github/workflows/welcome.yml` (2620 bytes, permissions_block=True) — 1 achado(s) estático(s); write scopes: ['issues', 'pull-requests']; secrets referenciados: ['GITHUB_TOKEN']; triggers: ['issues', 'pull_request_target']
  - [MEDIUM] linha 12: `pull_request_target` — pull_request_target:
- Runs (amostra até 100 recentes; total histórico=30): conclusões={'success': 13, 'failure': 13, 'cancelled': 4}; workflows que mais falharam: [('CodeQL', 9), ('Sync Pro Submodule Fallback', 2), ('CI', 2)]

### wfjajara/aio-digital-office

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- `.github/workflows/document-sync.yml` (1841 bytes, permissions_block=True) — 0 achado(s) estático(s); write scopes: ['contents']; secrets referenciados: ['BOX_JWT_CONFIG', 'BOX_ROOT_FOLDER_ID', 'DROPBOX_APP_KEY', 'DROPBOX_APP_SECRET', 'DROPBOX_REFRESH_TOKEN', 'DROPBOX_ROOT_FOLDER', 'GOOGLE_DRIVE_ROOT_FOLDER_ID', 'GOOGLE_SERVICE_ACCOUNT_JSON', 'NOTION_ROOT_PAGE_ID', 'NOTION_TOKEN']; triggers: ['schedule', 'workflow_dispatch']
- Runs (amostra até 100 recentes; total histórico=11): conclusões={'cancelled': 3, 'failure': 6, 'success': 2}; workflows que mais falharam: [('Synchronize documentation sources', 6)]

### wfjajara/aio.io

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- Runs (amostra até 100 recentes; total histórico=0): conclusões={}; workflows que mais falharam: []

### wfjajara/gpt-openbot-bridge

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- `.github/workflows/openbot-spec.yml` (5020 bytes, permissions_block=True) — 0 achado(s) estático(s); secrets referenciados: ['OPENBOT_WEBHOOK_SECRET', 'OPENBOT_WEBHOOK_URL']; triggers: ['push']
- `.github/workflows/test-openbot-bridge.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- Runs (amostra até 100 recentes; total histórico=23): conclusões={'failure': 23}; workflows que mais falharam: [('Notify OpenBot about agent spec changes', 19), ('Test OpenBot bridge', 4)]

### wfjajara/aiomoney

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- Runs (amostra até 100 recentes; total histórico=0): conclusões={}; workflows que mais falharam: []

### wfjajara/aio-visual-atlas

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- Runs (amostra até 100 recentes; total histórico=0): conclusões={}; workflows que mais falharam: []

### wfjajara/aio-hub

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- `.github/workflows/aio-orchestrator-exact-commit-validation.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/dropbox-sync-tests.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/orchestrator-acceptance.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/p0-contract-tests.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/postgres18-integration.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/runtime-tests.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/sec-rev-001-generation.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/sma-package-integrity.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/sma-runtime-validation-v1.5.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/sma-runtime-validation.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- Runs (amostra até 100 recentes; total histórico=766): conclusões={'success': 66, 'failure': 34}; workflows que mais falharam: [('Dropbox Sync Engine Tests', 29), ('PostgreSQL 18 Integration', 4), ('SEC-REV-001 PostgreSQL generation integration', 1)]

### wfjajara/aio-prop-control-plane-dev

- Política da API: actions={'enabled': True, 'allowed_actions': 'all', 'sha_pinning_required': False} · workflow permissions={'default_workflow_permissions': 'read', 'can_approve_pull_request_reviews': False}
- `.github/workflows/dis19-exact-head-validation-run.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/dis19-external-api-build.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/governance-wave-b.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/governance-wave-c.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/governance-wave-d.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/governance-wave-e.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/governance-wave-f-closure.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/governance-wave-f.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/governance-wave-f2-trust-boundary.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/jeel-rollout-gate.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/prc-wave1-browser-e2e.yml` (3484 bytes, permissions_block=True) — 0 achado(s) estático(s); triggers: ['pull_request', 'push', 'workflow_dispatch']
- `.github/workflows/prc-wave1-session-proxy-auth-diagnostic.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/prc-wave1-session-proxy-tenant-write-e2e.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/prc-wave2-1-preview-e2e.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/prod-safe-4gate-validation.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/tiny-workers-mvp.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- `.github/workflows/wave2-auth-diagnose.yml` (1029 bytes, permissions_block=True) — 0 achado(s) estático(s); triggers: ['push', 'workflow_dispatch']
- `.github/workflows/wave2-auth-e2e.yml` (2109 bytes, permissions_block=False) — 0 achado(s) estático(s); triggers: ['push', 'workflow_dispatch']
- `.github/workflows/wave2-browser-e2e.yml` (1392 bytes, permissions_block=True) — 0 achado(s) estático(s); triggers: ['push', 'workflow_dispatch']
- `.github/workflows/zcp-production-gate.yml` — erro ao ler conteúdo: HTTP 404 Not Found
- Runs (amostra até 100 recentes; total histórico=555): conclusões={'success': 91, 'failure': 9}; workflows que mais falharam: [('Tiny Workers MVP', 6), ('PRC Wave1 Browser E2E', 1), ('Governance Wave F Closure', 1), ('Governance Wave F.2 Trust Boundary Diagnosis', 1)]

## Inventário de acesso e integrações (por repo)

### wfjajara/aio-framework

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 0, "names": []}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → []
- License (endpoint): HTTP 200 → {"name": "LICENSE", "spdx_id": "NOASSERTION", "path": "LICENSE"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 0], closed PRs(total)=[200, 0], closed issues=[200, 0], open issues(search)=[200, 0]

### wfjajara/aio-digital-office

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 6, "names": ["DROPBOX_APP_KEY", "DROPBOX_APP_SECRET", "DROPBOX_REFRESH_TOKEN", "DROPBOX_ROOT_FOLDER", "NOTION_ROOT_PAGE_ID", "NOTION_TOKEN"]}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 0, "names": []}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → []
- License (endpoint): HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 5], closed PRs(total)=[200, 5], closed issues=[200, 0], open issues(search)=[200, 0]

### wfjajara/aio.io

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 6, "names": ["DROPBOX_APP_KEY", "DROPBOX_APP_SECRET", "DROPBOX_REFRESH_TOKEN", "DROPBOX_ROOT_FOLDER", "NOTION_ROOT_PAGE_ID", "NOTION_TOKEN"]}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 0, "names": []}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → []
- License (endpoint): HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 0], closed PRs(total)=[200, 0], closed issues=[200, 0], open issues(search)=[200, 0]

### wfjajara/gpt-openbot-bridge

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 8, "names": ["DROPBOX_APP_KEY", "DROPBOX_APP_SECRET", "DROPBOX_REFRESH_TOKEN", "DROPBOX_ROOT_FOLDER", "NOTION_ROOT_PAGE_ID", "NOTION_TOKEN", "OPENBOT_WEBHOOK_SECRET", "OPENBOT_WEBHOOK_URL"]}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 0, "names": []}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → [{"id": 718995134, "name": "web", "active": true, "events": ["push"], "url": "https://signal.openbot.run/v1/webhooks/***REDACTED***", "insecure_ssl": "0", "last_status": "unused", "created_at": "2026-11-30T23:51:35Z", "updated_at": "2026-11-30T23:51:35Z"}]
- License (endpoint): HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 0], closed PRs(total)=[200, 0], closed issues=[200, 0], open issues(search)=[200, 0]

### wfjajara/aiomoney

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 6, "names": ["DROPBOX_APP_KEY", "DROPBOX_APP_SECRET", "DROPBOX_REFRESH_TOKEN", "DROPBOX_ROOT_FOLDER", "NOTION_ROOT_PAGE_ID", "NOTION_TOKEN"]}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 0, "names": []}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → []
- License (endpoint): HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 0], closed PRs(total)=[200, 0], closed issues=[200, 0], open issues(search)=[200, 0]

### wfjajara/aio-visual-atlas

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 6, "names": ["DROPBOX_APP_KEY", "DROPBOX_APP_SECRET", "DROPBOX_REFRESH_TOKEN", "DROPBOX_ROOT_FOLDER", "NOTION_ROOT_PAGE_ID", "NOTION_TOKEN"]}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 0, "names": []}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → []
- License (endpoint): HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 0], closed PRs(total)=[200, 0], closed issues=[200, 0], open issues(search)=[200, 0]

### wfjajara/aio-hub

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 6, "names": ["DROPBOX_APP_KEY", "DROPBOX_APP_SECRET", "DROPBOX_REFRESH_TOKEN", "DROPBOX_ROOT_FOLDER", "NOTION_ROOT_PAGE_ID", "NOTION_TOKEN"]}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 0, "names": []}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → []
- License (endpoint): HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 0], closed PRs(total)=[200, 0], closed issues=[200, 0], open issues(search)=[200, 0]

### wfjajara/aio-prop-control-plane-dev

- Colaboradores: [{'login': 'wfjajara', 'type': 'User', 'permissions': {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}}]
- Settings: allow_forking=True, merge_commit=None, squash=None, rebase=None, delete_branch_on_merge=None, signoff_required=False, visibility=privado?True, forks(API)=[200, 0]
- Actions secrets (nomes): HTTP 200 → {"total_count": 6, "names": ["DROPBOX_APP_KEY", "DROPBOX_APP_SECRET", "DROPBOX_REFRESH_TOKEN", "DROPBOX_ROOT_FOLDER", "NOTION_ROOT_PAGE_ID", "NOTION_TOKEN"]}
- Actions variables (nomes): HTTP 200 → {"total_count": 0, "names": []}
- Environments: HTTP 200 → {"total_count": 2, "names": ["Preview", "Production"]}
- Deploy keys: HTTP 200 → []
- Hooks/webhooks: HTTP 200 → []
- License (endpoint): HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Vuln alerts probe (corrigido): HTTP 404 → {"_message": "Not Found"}
- Automated security fixes probe: HTTP 200 → {"enabled": false, "paused": false}
- Dependency graph SBOM probe: HTTP 404 → {"_error": "gh: Not Found (HTTP 404)", "_message": "Not Found"}
- Contagens (search): merged PRs=[200, 2], closed PRs(total)=[200, 2], closed issues=[200, 0], open issues(search)=[200, 0]

## Arquivos de governança/comunidade

| Repo | Health | Na raiz (seleção) | .github/ |
|---|---|---|---|
| wfjajara/aio-framework | 85% | API community presentes: []; raiz*: ['.github', 'CONTRIBUTING.md', 'LICENSE', 'README.md'] (root HTTP 200) | ['CODEOWNERS', 'DISCUSSION_TEMPLATE', 'FUNDING.yaml', 'ISSUE_DRAFT_P0_missing_module.md', 'ISSUE_TEMPLATE', 'PULL_REQUEST_TEMPLATE', 'PULL_REQUEST_TEMPLATE.md', 'RFC_TEMPLATE.md', 'agents', 'dependabot.yml', 'issue-labeler.yml', 'labeler.yml', 'workflows'] (HTTP 200) |
| wfjajara/aio-digital-office | 14% | API community presentes: []; raiz*: ['.github', 'README.md'] (root HTTP 200) | ['workflows'] (HTTP 200) |
| wfjajara/aio.io | 0% | API community presentes: []; raiz*: [] (root HTTP 200) | {'_error': 'gh: Not Found (HTTP 404)', '_message': 'Not Found'} (HTTP 404) |
| wfjajara/gpt-openbot-bridge | 28% | API community presentes: []; raiz*: ['.github', 'README.md'] (root HTTP 200) | ['workflows'] (HTTP 200) |
| wfjajara/aiomoney | 14% | API community presentes: []; raiz*: ['README.md'] (root HTTP 200) | {'_error': 'gh: Not Found (HTTP 404)', '_message': 'Not Found'} (HTTP 404) |
| wfjajara/aio-visual-atlas | 14% | API community presentes: []; raiz*: ['README.md'] (root HTTP 200) | {'_error': 'gh: Not Found (HTTP 404)', '_message': 'Not Found'} (HTTP 404) |
| wfjajara/aio-hub | 14% | API community presentes: []; raiz*: ['README.md'] (root HTTP 200) | {'_error': 'gh: Not Found (HTTP 404)', '_message': 'Not Found'} (HTTP 404) |
| wfjajara/aio-prop-control-plane-dev | 14% | API community presentes: []; raiz*: ['.github', 'README.md'] (root HTTP 200) | ['workflows'] (HTTP 200) |

*Raiz via `GET /contents` na branch default; quando a API community já reporta o arquivo, ele consta em “presentes” mesmo se a listagem da raiz falhar por encoding de ref.*

## Plano de ação priorizado

### P0 — imediato (@devops, com @qa nos itens de teste)
- Nenhum achado HIGH após revisão manual dos workflows (AUD-001 reclassificado para MEDIUM — ver P1). Os itens MEDIUM estruturais abaixo (proteção de branch indisponível no plano + suite de segurança desabilitada em todos os repos) são o P0 de governança na prática.

### P1 — curto prazo
- `AUD-001` [wfjajara/aio-framework] pr-automation executa código do head com token write; pull_request_target de labeler/welcome revisados e seguros
- `AUD-002` [wfjajara/aio-digital-office] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-003` [wfjajara/aio-digital-office] Suite de segurança do GitHub desabilitada/não verificável neste repo
- `AUD-004` [wfjajara/aio-framework] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-005` [wfjajara/aio-framework] Taxa de falha recente alta nos runs amostrados (13/30 = 43%)
- `AUD-006` [wfjajara/aio-framework] Suite de segurança do GitHub desabilitada/não verificável neste repo
- `AUD-007` [wfjajara/aio-hub] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-008` [wfjajara/aio-hub] Taxa de falha recente alta nos runs amostrados (34/100 = 34%)
- `AUD-009` [wfjajara/aio-hub] Suite de segurança do GitHub desabilitada/não verificável neste repo
- `AUD-010` [wfjajara/aio-prop-control-plane-dev] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-011` [wfjajara/aio-prop-control-plane-dev] 2/9 PR(s) aberto(s) com check(s) falhando/cancelados no head
- `AUD-012` [wfjajara/aio-prop-control-plane-dev] 7/9 PR(s) draft aberto(s) há mais de 30 dias (mais antigo: 93d)
- `AUD-013` [wfjajara/aio-prop-control-plane-dev] Suite de segurança do GitHub desabilitada/não verificável neste repo
- `AUD-014` [wfjajara/aio-visual-atlas] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-015` [wfjajara/aio-visual-atlas] Suite de segurança do GitHub desabilitada/não verificável neste repo
- `AUD-016` [wfjajara/aio.io] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-017` [wfjajara/aio.io] Community health baixa: 0% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_template', 'security_policy', 'codeowners']
- `AUD-018` [wfjajara/aio.io] Suite de segurança do GitHub desabilitada/não verificável neste repo
- `AUD-019` [wfjajara/aiomoney] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-020` [wfjajara/aiomoney] Suite de segurança do GitHub desabilitada/não verificável neste repo
- `AUD-021` [wfjajara/gpt-openbot-bridge] Proteção de branch e rulesets indisponíveis no plano atual (privado/free)
- `AUD-022` [wfjajara/gpt-openbot-bridge] Taxa de falha recente alta nos runs amostrados (23/23 = 100%)
- `AUD-023` [wfjajara/gpt-openbot-bridge] 1/1 PR(s) aberto(s) com check(s) falhando/cancelados no head
- `AUD-024` [wfjajara/gpt-openbot-bridge] Suite de segurança do GitHub desabilitada/não verificável neste repo

### P2 — backlog de governança/higiene
- `AUD-025` [wfjajara/aio-digital-office] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-026` [wfjajara/aio-digital-office] Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_template', 'security_policy', 'codeowners']
- `AUD-027` [wfjajara/aio-digital-office] Sem licença detectável via API do GitHub
- `AUD-028` [wfjajara/aio-digital-office] PRs abertos sem nenhum check-run no head
- `AUD-029` [wfjajara/aio-framework] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-030` [wfjajara/aio-hub] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-031` [wfjajara/aio-hub] Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_template', 'security_policy', 'codeowners']
- `AUD-032` [wfjajara/aio-hub] Sem licença detectável via API do GitHub
- `AUD-033` [wfjajara/aio-hub] 7/8 PR(s) draft aberto(s) há mais de 30 dias (mais antigo: 40d)
- `AUD-034` [wfjajara/aio-prop-control-plane-dev] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-035` [wfjajara/aio-prop-control-plane-dev] 15 branch(es) não-default sem commit há >60 dias
- `AUD-036` [wfjajara/aio-prop-control-plane-dev] 1 branch(es) com mesmo SHA da branch padrão (sem commit único)
- `AUD-037` [wfjajara/aio-prop-control-plane-dev] Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_template', 'security_policy', 'codeowners']
- `AUD-038` [wfjajara/aio-prop-control-plane-dev] Sem licença detectável via API do GitHub
- `AUD-039` [wfjajara/aio-visual-atlas] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-040` [wfjajara/aio-visual-atlas] Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_template', 'security_policy', 'codeowners']
- `AUD-041` [wfjajara/aio-visual-atlas] Sem licença detectável via API do GitHub
- `AUD-042` [wfjajara/aio-visual-atlas] PRs abertos sem nenhum check-run no head
- `AUD-043` [wfjajara/aio.io] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-044` [wfjajara/aio.io] Sem licença detectável via API do GitHub
- `AUD-045` [wfjajara/aiomoney] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-046` [wfjajara/aiomoney] Community health baixa: 14% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_template', 'security_policy', 'codeowners']
- `AUD-047` [wfjajara/aiomoney] Sem licença detectável via API do GitHub
- `AUD-048` [wfjajara/aiomoney] PRs abertos sem nenhum check-run no head
- `AUD-049` [wfjajara/gpt-openbot-bridge] Política de Actions permissiva (marketplace aberto, sem SHA pinning obrigatório)
- `AUD-050` [wfjajara/gpt-openbot-bridge] Community health baixa: 28% — arquivos ausentes: ['license', 'readme', 'code_of_conduct', 'contributing', 'issue_template', 'pull_request_template', 'security_policy', 'codeowners']
- `AUD-051` [wfjajara/gpt-openbot-bridge] Sem licença detectável via API do GitHub
- `AUD-052` [wfjajara/aio-digital-office] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-053` [wfjajara/aio-digital-office] Forking permitido nas configurações do repo
- `AUD-054` [wfjajara/aio-digital-office] 6 secret(s) de Actions cadastrado(s) (valores não lidos)
- `AUD-055` [wfjajara/aio-framework] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-056` [wfjajara/aio-framework] Forking permitido nas configurações do repo
- `AUD-057` [wfjajara/aio-framework] Nenhuma release/tag publicada, com push recente
- `AUD-058` [wfjajara/aio-hub] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-059` [wfjajara/aio-hub] Forking permitido nas configurações do repo
- `AUD-060` [wfjajara/aio-hub] 6 secret(s) de Actions cadastrado(s) (valores não lidos)
- `AUD-061` [wfjajara/aio-hub] Nenhuma release/tag publicada, com push recente
- `AUD-062` [wfjajara/aio-prop-control-plane-dev] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-063` [wfjajara/aio-prop-control-plane-dev] Forking permitido nas configurações do repo
- `AUD-064` [wfjajara/aio-prop-control-plane-dev] 6 secret(s) de Actions cadastrado(s) (valores não lidos)
- `AUD-065` [wfjajara/aio-prop-control-plane-dev] Environments configurados: ['Preview', 'Production']
- `AUD-066` [wfjajara/aio-prop-control-plane-dev] Nenhuma release/tag publicada, com push recente
- `AUD-067` [wfjajara/aio-visual-atlas] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-068` [wfjajara/aio-visual-atlas] Forking permitido nas configurações do repo
- `AUD-069` [wfjajara/aio-visual-atlas] 6 secret(s) de Actions cadastrado(s) (valores não lidos)
- `AUD-070` [wfjajara/aio-visual-atlas] Nenhuma release/tag publicada, com push recente
- `AUD-071` [wfjajara/aio.io] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-072` [wfjajara/aio.io] Forking permitido nas configurações do repo
- `AUD-073` [wfjajara/aio.io] 6 secret(s) de Actions cadastrado(s) (valores não lidos)
- `AUD-074` [wfjajara/aio.io] Nenhuma release/tag publicada, com push recente
- `AUD-075` [wfjajara/aiomoney] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-076` [wfjajara/aiomoney] Forking permitido nas configurações do repo
- `AUD-077` [wfjajara/aiomoney] 6 secret(s) de Actions cadastrado(s) (valores não lidos)
- `AUD-078` [wfjajara/aiomoney] Nenhuma release/tag publicada, com push recente
- `AUD-079` [wfjajara/gpt-openbot-bridge] Acesso concentrado em um único colaborador (owner-admin)
- `AUD-080` [wfjajara/gpt-openbot-bridge] Forking permitido nas configurações do repo
- `AUD-081` [wfjajara/gpt-openbot-bridge] 8 secret(s) de Actions cadastrado(s) (valores não lidos)
- `AUD-082` [wfjajara/gpt-openbot-bridge] Nenhuma release/tag publicada, com push recente
- `AUD-083` [wfjajara/gpt-openbot-bridge] 1 webhook(s) configurados para revisão manual

## Metodologia e limitações

- Fontes: GitHub REST via `gh api` autenticado como owner — metadados, protection/rulesets, probes de vulnerability-alerts/automated-fixes, dependabot/secret-scanning/code-scanning alerts, SBOM, actions permissions/secrets(nomes)/variables(nomes)/environments, hooks, deploy keys, license, community profile, contents (raiz/.github/workflows), stats contributors/commit_activity, search (merged/closed), pulls abertos + check-runs do head, branches + data do commit de cada branch, runs recentes (100), collaborators/forks.
- **Nunca** foram lidos valores de secrets/variables do Actions (API de variables retorna valores — descartados propositalmente; apenas nomes persistidos) nem segredo de webhook (campos secret-like redigidos).
- Endpoints 403/404 foram registrados com a mensagem da API; toda ausência de alertas decorrente de feature desabilitada consta como achado MEDIUM de “não verificável”, não como OK.
- Análise estática de workflows é heurística por regex (refs, triggers, write-all, curl|sh, checkout de head de PR, interpolação em run) — linhas sinalizadas exigem revisão humana antes de classificar como explorável.
- Idades/staleness calculados em relação à data/hora da coleta (UTC). Amostra de runs limitada a 100/repo. Checks de PR refletem o head no momento da coleta.

- Arquivos: este relatório (`github-audit-2026-12-10.md`) + bruto (`github-audit-2026-12-10.json`). Nenhuma alteração foi feita no GitHub (somente leitura).
