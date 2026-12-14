# Public-exposure audit — aio-framework (repo PÚBLICO) — 2026-12-13

Objetivo (decisão CEO 2026-12-13): este repo **permanece público** (benefício
do GitHub Actions). Segredos/dados internos pertencem ao cofre privado
`wfjajara/aio-private-vault`. Esta auditoria classifica a árvore pública:
o que pode ficar, o que saiu, e o que continua pendente. **Nenhum valor de
segredo consta neste documento** — só localizações e classificações.

## Método (evidência executada)

- Visibilidade via API: `wfjajara/aio-framework` = PUBLIC, Actions habilitado;
  `security_and_analysis` do origin: secret_scanning **enabled**, push
  protection **enabled**, Dependabot security updates **enabled**.
  (Upstream `SynkraAI/aiox-core`: também PUBLIC; API não retornou security
  suite via token atual — sem afirmação.)
- `git ls-files` por padrões de segredo (`.env`, `*.pem`, `credentials`,
  `id_rsa`, `.npmrc`, `settings.local`): **limpo** — só `.env.example`
  (valores vazios). `.env` **nunca** rastreado no histórico
  (`git log --all --name-only` sobre `.env*`/`*.pem` só retorna o example).
- `git check-ignore`: `.env` (`.gitignore:26`), `.npmrc` (:73),
  `.mcp.json` (:274), `*.pem` (:45) ignorados.
- Regex de tokens reais (`ghp_`, `sk-ant-`, `AKIA`, PRIVATE KEY) na árvore e
  no histórico (`git log -G`): hits são placeholders (`sk-xxxx`,
  `ghp_xxxx` em `docs/guides/security-hardening.md:109-114`) e fixtures de
  teste (`sk-1234...` em `config-validator.test.js:83`).
- Scan semântico dirigido: `password|senha` atribuídos, e-mails pessoais,
  IPs internos, hosts internos.

## Achados e destinos

### P0 — credencial ativa em formato real (AÇÃO TOMADA na árvore; rotação pendente)

- Um par e-mail-pessoal + senha de validação de cliente Pro aparecia em 3
  arquivos públicos, introduzido em `490ff12e` (#637):
  `docs/aiox-agent-flows/devops-system.md:635-640`,
  `docs/guides/pro/access-grant-ops-playbook.md:254-255,306`,
  `docs/guides/pro/squad-creator-handoff-pro-access-ops.md:35-36`.
  Os textos indicam validação em produção/instaladores — **tratar como
  credencial real**.
- **Árvore pública saneada em 2026-12-13:** e-mail → `cliente@exemplo.com`,
  senhas → `SENHA_DO_CLIENTE`/`NOVA_SENHA_DO_CLIENTE` (scan pós-fix: zero
  ocorrências dos valores antigos na árvore).
- **NÃO resolvido (decisão CEO, regra do vault):** (1) rotacionar/revogar a
  credencial se for real — redação não revoga; (2) expurgo do histórico Git
  (valores permanecem em commits antigos, ex. `490ff12e`) — exige decisão e
  coordenação com o mirror público upstream. Relacionado: PR #864
  (upstream) sobre o mesmo tema em guias Pro.

### P1 — relatório interno do estate na árvore pública (MOVIDO ao vault)

- `docs/github-audit-2026-12-10.md` + `.json`: auditoria interna de todos os
  repos (postura, findings, branches) — classificação INTERNAL.
- Cópia verificada por SHA-256 em
  `aio-private-vault/source-repositories/aio-framework/docs/` antes da
  remoção; `.md` público virou stub de proveniência; `.json` removido.
  Mesmo precedente do `233cabd2` (REVIEW-2026-12-12 já está no vault).
- Teste `tests/unit/github-audit/audit.test.js` gera seus próprios arquivos
  em outDir temporário — não depende das cópias em `docs/` (verificado).

### P2 — observado, classificado como PUBLIC aceitável (sem ação)

- `password:`/`changeme`/`test123` em templates, tasks e fixtures
  (`.aiox-core/data/tech-presets/`, `setup-database.md`, testes) — exemplos
  didáticos óbvios, sem valor real.
- IPs internos: majoritariamente o código/testes do SSRF guard
  (`.aiox-core/core/permissions/`) e falsos positivos de versão
  (`environment-report.yaml`: `10.8.2` etc. = versões, não hosts).
- `.aiox/environment-report.yaml`: fingerprint de máquina de dev (kernel/
  versões) — baixa sensibilidade; público aceitável, remover se preferir.
- `audits/` (relatório de organização cross-project de 2026-05 + findings
  promovidos): conteúdo interno de processo, sem segredos localizados;
  candidato a revisão de classificação em ciclo próprio (não movido agora
  para não quebrar o pipeline de evolução referenciado no README da pasta).

### Fora de escopo deste ciclo (registrado)

- Demais repos do estate: a triagem do vault
  (`06_RECOVERY_AND_AUDIT/INITIAL-REPOSITORY-TRIAGE-2026-12-13.md`) já
  mapeou relatórios `REVIEW-2026-12-12` em 8 outros repos — mesmo padrão
  de saneamento deve ser aplicado repo a repo, cada um com cópia
  verificada no vault antes da remoção.
- `docs/sources/` (2.368 arquivos em outro repo, conforme triagem do
  vault): inventário por caminho/hash continua pendente lá.
- Análise integral de histórico Git além dos padrões executados aqui:
  secret scanning do GitHub (habilitado no origin) é a rede contínua;
  nenhum `gitleaks`/equivalente rodou neste ciclo.
