# GitHub Inventory — 2026-12-10

- Gerado (UTC): `2026-12-10T18:13:09.075371+00:00` via `gh api` (GitHub CLI 2.106.1)
- Conta: **wfjajara** (aio.io) — tipo `User`, URL: https://github.com/wfjajara
- Orgs (`/user/orgs`): **0**; Memberships: **0**
- Rate limit core (fim): {'limit': 5000, 'used': 148, 'remaining': 4852, 'reset': 1796928137}
- Repositórios acessíveis (owner+collaborator+org_member, todas visibilidades): **8**

## Totais

- Privados: 8 | Públicos: 0 | Forks: 0 | Arquivados: 0
- Linguagens (primária): {'JavaScript': 3, 'Python': 1, 'null': 3, 'Batchfile': 1}
- PRs abertos (total): **22** | Issues abertas s/ PRs (total): **0**
- Branches (total): **56** | Releases listadas: **0** | Tags: **0** | Workflows Actions: **52**

## Tabela — todos os repositórios

| Repo | Vis. | Linguagem | Branch padrão | Criado | Último push | ★/⑂ | PRs abertos | Issues abertas | Branches | Workflows | Último run | Colaboradores | Release mais recente |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [wfjajara/aio-framework](https://github.com/wfjajara/aio-framework) | privado | JavaScript | `main` | 2026-12-07 | 2026-12-08 | 0/0 | 0 | 0 | 1 | 19 | success (main) | 1 | — |
| [wfjajara/aio-digital-office](https://github.com/wfjajara/aio-digital-office) | privado | Python | `main` | 2026-11-04 | 2026-12-10 | 0/0 | 2 | 0 | 9 | 1 | cancelled (main) | 1 | — |
| [wfjajara/aio.io](https://github.com/wfjajara/aio.io) | privado | — | `master` | 2026-12-05 | 2026-12-05 | 0/0 | 0 | 0 | 1 | 0 | — | 1 | — |
| [wfjajara/gpt-openbot-bridge](https://github.com/wfjajara/gpt-openbot-bridge) | privado | — | `main` | 2026-11-30 | 2026-12-07 | 0/0 | 1 | 0 | 3 | 2 | failure (feat/event-driven-openbot-communication-2026-12-07) | 1 | — |
| [wfjajara/aiomoney](https://github.com/wfjajara/aiomoney) | privado | — | `main` | 2026-08-26 | 2026-11-27 | 0/0 | 1 | 0 | 2 | 0 | — | 1 | — |
| [wfjajara/aio-visual-atlas](https://github.com/wfjajara/aio-visual-atlas) | privado | Batchfile | `main` | 2026-11-25 | 2026-11-27 | 0/0 | 1 | 0 | 5 | 0 | — | 1 | — |
| [wfjajara/aio-hub](https://github.com/wfjajara/aio-hub) | privado | JavaScript | `main` | 2026-10-30 | 2026-11-27 | 0/0 | 8 | 0 | 16 | 10 | success (feat/dropbox-sync-engine-readonly-v0.1) | 1 | — |
| [wfjajara/aio-prop-control-plane-dev](https://github.com/wfjajara/aio-prop-control-plane-dev) | privado | JavaScript | `main` | 2026-09-06 | 2026-11-27 | 0/0 | 9 | 0 | 19 | 20 | success (fix/prc-e2e-runner-ubuntu-24-04-2026-11-27) | 1 | — |

## Observações (derivadas dos dados, sem invenção)

- `wfjajara/aio.io`: linguagem primária `null` na API (repo pode ser docs/configs ou sem linguagens detectáveis).
- `wfjajara/aio.io`: branch padrão é `master` (diferente do `main` dos demais).
- `wfjajara/gpt-openbot-bridge`: linguagem primária `null` na API (repo pode ser docs/configs ou sem linguagens detectáveis).
- `wfjajara/aiomoney`: linguagem primária `null` na API (repo pode ser docs/configs ou sem linguagens detectáveis).
- Nenhuma organização/membership retornada para esta conta nas consultas `/user/orgs` e `/user/memberships/orgs` — inventário acima já usa `affiliation=owner,collaborator,organization_member`, então cobre orgs caso existam, mas hoje são só repos próprios.
- `teams` em repos pessoais tende a retornar erro/404 da API — registrado como `_error` no JSON quando ocorre; não é falha do inventário.

## Detalhe por repositório

### [wfjajara/aio-framework](https://github.com/wfjajara/aio-framework)

- Descrição: —
- Homepage: — | Tópicos: [] | Licença: NOASSERTION
- Tamanho: 33921 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 0
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-12-07T20:22:03Z | Atualizado: 2026-12-07T20:35:00Z | Último push: 2026-12-08T20:12:54Z
- Linguagens (bytes): {'JavaScript': 12494706, 'Shell': 135554, 'Python': 134208, 'Handlebars': 64108, 'PLpgSQL': 43221, 'CSS': 30915, 'PowerShell': 17913, 'HTML': 17432, 'Batchfile': 12915, 'Go Template': 3807, 'TypeScript': 2588, 'Mermaid': 2393}
- Community profile: health_percentage=85

#### PRs abertos (0)
- Nenhum PR aberto.

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (1)
- `main` — protected=False, commit `9943b11940`

#### Actions — workflows: 19 | runs recentes (total_count=30)
- Bob Integration Tests — `.github/workflows/bob-integration.yml`, state=active
- CI — `.github/workflows/ci.yml`, state=active
- CodeQL — `.github/workflows/codeql.yml`, state=active
- Cross-Platform Bob Tests — `.github/workflows/cross-platform-bob.yml`, state=active
- Installer Smoke Matrix — `.github/workflows/installer-smoke-matrix.yml`, state=active
- Issue Labeler — `.github/workflows/issue-labeler.yml`, state=active
- macOS Testing & Validation — `.github/workflows/macos-testing.yml`, state=active
- Publish to NPM — `.github/workflows/npm-publish.yml`, state=active
- PR Automation — `.github/workflows/pr-automation.yml`, state=active
- PR Labeling — `.github/workflows/pr-labeling.yml`, state=active
- Pro Integration — `.github/workflows/pro-integration.yml`, state=active
- Publish AIOX Pro — `.github/workflows/publish-pro.yml`, state=active
- Quarterly Architecture Gap Audit — `.github/workflows/quarterly-gap-audit.yml`, state=active
- Release — `.github/workflows/release.yml`, state=active
- Semantic Release — `.github/workflows/semantic-release.yml`, state=active
- Manage Stale Issues — `.github/workflows/stale.yml`, state=active
- Sync Pro Submodule Fallback — `.github/workflows/sync-pro-submodule.yml`, state=active
- Test — `.github/workflows/test.yml`, state=active
- Welcome New Contributors — `.github/workflows/welcome.yml`, state=active
- Run: Manage Stale Issues — completed/success, branch `main`, evento schedule, 2026-12-10T15:50:44Z — https://github.com/wfjajara/aio-framework/actions/runs/48585124925
- Run: Sync Pro Submodule Fallback — completed/failure, branch `main`, evento schedule, 2026-12-09T23:56:23Z — https://github.com/wfjajara/aio-framework/actions/runs/48435148310
- Run: Manage Stale Issues — completed/success, branch `main`, evento schedule, 2026-12-09T13:24:50Z — https://github.com/wfjajara/aio-framework/actions/runs/48312002243
- Run: Sync Pro Submodule Fallback — completed/failure, branch `main`, evento schedule, 2026-12-08T21:13:14Z — https://github.com/wfjajara/aio-framework/actions/runs/48162680050
- Run: CI — completed/success, branch `main`, evento push, 2026-12-08T20:12:56Z — https://github.com/wfjajara/aio-framework/actions/runs/48151143318

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

### [wfjajara/aio-digital-office](https://github.com/wfjajara/aio-digital-office)

- Descrição: —
- Homepage: — | Tópicos: [] | Licença: —
- Tamanho: 11446 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 2
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-11-04T04:13:33Z | Atualizado: 2026-12-06T16:43:10Z | Último push: 2026-12-10T11:36:38Z
- Linguagens (bytes): {'Python': 33439}
- Community profile: health_percentage=14

#### PRs abertos (2)
- #7 [[DRAFT] Harden Dropbox sync error reporting](https://github.com/wfjajara/aio-digital-office/pull/7) — draft=True, `fix/dropbox-sync-safety-2026-12-07 → main`, por @wfjajara, criado 2026-12-07T13:16:58Z, labels: []
- #1 [docs: clarify AIO Digital Office governance and module boundaries](https://github.com/wfjajara/aio-digital-office/pull/1) — draft=True, `docs/readme-governance-boundaries-2026-11-27 → main`, por @wfjajara, criado 2026-11-27T03:13:41Z, labels: []

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (9)
- `docs/aiox-architecture-governance` — protected=False, commit `dc01ee69ff`
- `docs/aiox-core-audit-2026-12-07` — protected=False, commit `9edfedd7c2`
- `docs/cross-repository-reconciliation-2026-12-06` — protected=False, commit `64dfa58c96`
- `docs/readme-governance-boundaries-2026-11-27` — protected=False, commit `1a7bd2ac08`
- `feat/global-architecture-and-module-boundaries-v1` — protected=False, commit `ba5fd1fc63`
- `feat/install-aiox-core-v5.4.1` — protected=False, commit `f6d38e9bc2`
- `fix/dropbox-sync-safety-2026-12-07` — protected=False, commit `67732389f6`
- `main` — protected=False, commit `6296f891f4`
- `pilot/aiox-installation-smoke-test` — protected=False, commit `3de8d419a5`

#### Actions — workflows: 1 | runs recentes (total_count=11)
- Synchronize documentation sources — `.github/workflows/document-sync.yml`, state=active
- Run: Synchronize documentation sources — completed/cancelled, branch `main`, evento schedule, 2026-12-09T20:23:23Z — https://github.com/wfjajara/aio-digital-office/actions/runs/48397084558
- Run: Synchronize documentation sources — completed/cancelled, branch `main`, evento schedule, 2026-12-08T17:57:40Z — https://github.com/wfjajara/aio-digital-office/actions/runs/48124478595
- Run: Synchronize documentation sources — completed/cancelled, branch `main`, evento schedule, 2026-12-07T18:54:38Z — https://github.com/wfjajara/aio-digital-office/actions/runs/47896163217
- Run: Synchronize documentation sources — completed/failure, branch `main`, evento workflow_dispatch, 2026-12-06T20:14:29Z — https://github.com/wfjajara/aio-digital-office/actions/runs/47696379715
- Run: Synchronize documentation sources — completed/failure, branch `main`, evento workflow_dispatch, 2026-12-06T19:48:41Z — https://github.com/wfjajara/aio-digital-office/actions/runs/47693707873

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

### [wfjajara/aio.io](https://github.com/wfjajara/aio.io)

- Descrição: —
- Homepage: — | Tópicos: [] | Licença: —
- Tamanho: 0 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 0
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-12-05T11:34:31Z | Atualizado: 2026-12-05T11:34:32Z | Último push: 2026-12-05T11:34:41Z
- Linguagens (bytes): {}
- Community profile: health_percentage=0

#### PRs abertos (0)
- Nenhum PR aberto.

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (1)
- `master` — protected=False, commit `30b83fc475`

#### Actions — workflows: 0 | runs recentes (total_count=0)
- Sem workflows retornados.
- Sem runs recentes.

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

### [wfjajara/gpt-openbot-bridge](https://github.com/wfjajara/gpt-openbot-bridge)

- Descrição: OpenBot agent specs and webhook automation
- Homepage: — | Tópicos: [] | Licença: —
- Tamanho: 67 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 1
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-11-30T17:49:43Z | Atualizado: 2026-11-30T17:49:44Z | Último push: 2026-12-07T17:33:58Z
- Linguagens (bytes): {}
- Community profile: health_percentage=28

#### PRs abertos (1)
- #1 [[DRAFT] Harden event-driven OpenBot webhook delivery](https://github.com/wfjajara/gpt-openbot-bridge/pull/1) — draft=True, `feat/event-driven-openbot-communication-2026-12-07 → main`, por @wfjajara, criado 2026-12-07T17:05:01Z, labels: []

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (3)
- `feat/event-driven-openbot-communication-2026-12-07` — protected=False, commit `1371ba7cd0`
- `fix/event-driven-webhook-hardening-2026-12-07` — protected=False, commit `dd0e3fc5a7`
- `main` — protected=False, commit `23643382f4`

#### Actions — workflows: 2 | runs recentes (total_count=23)
- Notify OpenBot about agent spec changes — `.github/workflows/openbot-spec.yml`, state=active
- Test OpenBot bridge — `.github/workflows/test-openbot-bridge.yml`, state=active
- Run: Test OpenBot bridge — completed/failure, branch `feat/event-driven-openbot-communication-2026-12-07`, evento pull_request, 2026-12-07T17:17:54Z — https://github.com/wfjajara/gpt-openbot-bridge/actions/runs/47877027006
- Run: Test OpenBot bridge — completed/failure, branch `feat/event-driven-openbot-communication-2026-12-07`, evento push, 2026-12-07T17:17:50Z — https://github.com/wfjajara/gpt-openbot-bridge/actions/runs/47877016281
- Run: Test OpenBot bridge — completed/failure, branch `feat/event-driven-openbot-communication-2026-12-07`, evento pull_request, 2026-12-07T17:17:38Z — https://github.com/wfjajara/gpt-openbot-bridge/actions/runs/47876977270
- Run: Test OpenBot bridge — completed/failure, branch `feat/event-driven-openbot-communication-2026-12-07`, evento push, 2026-12-07T17:17:35Z — https://github.com/wfjajara/gpt-openbot-bridge/actions/runs/47876965472
- Run: Notify OpenBot about agent spec changes — completed/failure, branch `main`, evento push, 2026-12-01T03:08:05Z — https://github.com/wfjajara/gpt-openbot-bridge/actions/runs/46566263508

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

### [wfjajara/aiomoney](https://github.com/wfjajara/aiomoney)

- Descrição: —
- Homepage: — | Tópicos: [] | Licença: —
- Tamanho: 2 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 1
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-08-26T02:13:27Z | Atualizado: 2026-11-26T21:55:18Z | Último push: 2026-11-27T03:13:21Z
- Linguagens (bytes): {}
- Community profile: health_percentage=14

#### PRs abertos (1)
- #1 [docs: establish AIO Money repository identity and evidence boundaries](https://github.com/wfjajara/aiomoney/pull/1) — draft=True, `docs/readme-project-identity-2026-11-27 → main`, por @wfjajara, criado 2026-11-27T03:13:46Z, labels: []

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (2)
- `docs/readme-project-identity-2026-11-27` — protected=False, commit `673f3d85ef`
- `main` — protected=False, commit `25c9389e7d`

#### Actions — workflows: 0 | runs recentes (total_count=0)
- Sem workflows retornados.
- Sem runs recentes.

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

### [wfjajara/aio-visual-atlas](https://github.com/wfjajara/aio-visual-atlas)

- Descrição: —
- Homepage: — | Tópicos: [] | Licença: —
- Tamanho: 287 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 1
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-11-25T21:26:56Z | Atualizado: 2026-11-26T20:33:23Z | Último push: 2026-11-27T03:13:26Z
- Linguagens (bytes): {'Batchfile': 3971}
- Community profile: health_percentage=14

#### PRs abertos (1)
- #1 [docs: clarify Visual Atlas transversal capability and prototype status](https://github.com/wfjajara/aio-visual-atlas/pull/1) — draft=True, `docs/readme-transversal-capability-2026-11-27 → main`, por @wfjajara, criado 2026-11-27T03:13:52Z, labels: []

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (5)
- `docs/readme-transversal-capability-2026-11-27` — protected=False, commit `f3721ff703`
- `main` — protected=False, commit `a6946050b7`
- `n3-prototype-work` — protected=False, commit `9942d35b33`
- `spike/n2-static-prototype-2026-11-25` — protected=False, commit `50a182ba29`
- `spike/n3-knowledge-map-2026-11-26` — protected=False, commit `2c87740042`

#### Actions — workflows: 0 | runs recentes (total_count=0)
- Sem workflows retornados.
- Sem runs recentes.

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

### [wfjajara/aio-hub](https://github.com/wfjajara/aio-hub)

- Descrição: —
- Homepage: https://aio-hub-rouge.vercel.app | Tópicos: [] | Licença: —
- Tamanho: 811 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 8
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-10-30T18:49:38Z | Atualizado: 2026-11-04T23:14:16Z | Último push: 2026-11-27T03:13:19Z
- Linguagens (bytes): {'JavaScript': 1474}
- Community profile: health_percentage=14

#### PRs abertos (8)
- #8 [docs: separate AIO Hub institutional authority from operational dispatch](https://github.com/wfjajara/aio-hub/pull/8) — draft=True, `docs/readme-institutional-authority-2026-11-27 → main`, por @wfjajara, criado 2026-11-27T03:13:44Z, labels: []
- #7 [Draft: Dropbox sync engine v0.1 — read-only-first](https://github.com/wfjajara/aio-hub/pull/7) — draft=True, `feat/dropbox-sync-engine-readonly-v0.1 → main`, por @wfjajara, criado 2026-11-04T22:51:42Z, labels: []
- #6 [SEC-REV-001 — fail-closed SQL admission hardening](https://github.com/wfjajara/aio-hub/pull/6) — draft=True, `fix/sec-rev-001-fail-closed-admission-v2 → fix/sec-rev-001-immediate-revocation`, por @wfjajara, criado 2026-11-04T19:48:41Z, labels: []
- #5 [SEC-REV-001 — restore adapter integrity and validate authorization generation](https://github.com/wfjajara/aio-hub/pull/5) — draft=True, `fix/sec-rev-001-immediate-revocation → feat/aio-hub-durable-vertical-slice-001`, por @wfjajara, criado 2026-11-04T19:19:53Z, labels: []
- #4 [AIO Hub — Durable Vertical Slice 001 and Office/Hub/Portal contracts](https://github.com/wfjajara/aio-hub/pull/4) — draft=True, `feat/aio-hub-durable-vertical-slice-001 → main`, por @wfjajara, criado 2026-10-31T06:40:49Z, labels: []
- #3 [docs(audit): normative resolution specification for AUD9-03 through AUD9-08](https://github.com/wfjajara/aio-hub/pull/3) — draft=True, `docs/aud9-03-08-resolution-specification-001 → feat/p0-blocker-resolution-isolated-001`, por @wfjajara, criado 2026-10-31T02:05:02Z, labels: []
- #2 [feat(p0): isolated reference model for AUD9-01 and AUD9-02](https://github.com/wfjajara/aio-hub/pull/2) — draft=True, `feat/p0-blocker-resolution-isolated-001 → main`, por @wfjajara, criado 2026-10-30T22:16:39Z, labels: []
- #1 [docs(audit): P0 technical execution inventory checkpoint 001](https://github.com/wfjajara/aio-hub/pull/1) — draft=True, `audit/p0-technical-execution-checkpoint-001 → main`, por @wfjajara, criado 2026-10-30T20:36:15Z, labels: []

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (16)
- `aio-validation/orchestrator-exact-80049c1` — protected=False, commit `84ee50ed36`
- `audit/p0-technical-execution-checkpoint-001` — protected=False, commit `e9b836a46a`
- `docs/aud9-03-08-resolution-specification-001` — protected=False, commit `60978e27eb`
- `docs/readme-institutional-authority-2026-11-27` — protected=False, commit `fc406213ea`
- `docs/sec-rev-001-external-review-package` — protected=False, commit `b51e7bb041`
- `feat/aio-hub-durable-vertical-slice-001` — protected=False, commit `f79bdb464e`
- `feat/dropbox-sync-engine-readonly-v0.1` — protected=False, commit `38704b4403`
- `feat/p0-blocker-resolution-isolated-001` — protected=False, commit `71d3ca7dfc`
- `feat/unified-portal-modular-workspace-v1` — protected=False, commit `84cd144f66`
- `fix/sec-rev-001-fail-closed-admission-v2` — protected=False, commit `cb8ee043d9`
- `fix/sec-rev-001-immediate-revocation` — protected=False, commit `212336b79f`
- `governance/ceo-engineering-authority-001` — protected=False, commit `c83ead91c2`
- `main` — protected=False, commit `2b4da4e656`
- `preserve/pr-7-audit-38704b4` — protected=False, commit `38704b4403`
- `sma/continuous-sync-design-v1.0` — protected=False, commit `908b807964`
- `sma/global-sync-v1.0` — protected=False, commit `42529adf4f`

#### Actions — workflows: 10 | runs recentes (total_count=766)
- AIO Exact-Commit Orchestrator Validation — `.github/workflows/aio-orchestrator-exact-commit-validation.yml`, state=active
- Dropbox Sync Engine Tests — `.github/workflows/dropbox-sync-tests.yml`, state=active
- Central Orchestrator Acceptance Tests — `.github/workflows/orchestrator-acceptance.yml`, state=active
- P0 Contract Tests — `.github/workflows/p0-contract-tests.yml`, state=active
- PostgreSQL 18 Integration — `.github/workflows/postgres18-integration.yml`, state=active
- Runtime Tests — `.github/workflows/runtime-tests.yml`, state=active
- SEC-REV-001 PostgreSQL generation integration — `.github/workflows/sec-rev-001-generation.yml`, state=active
- SMA Package Integrity — `.github/workflows/sma-package-integrity.yml`, state=active
- SMA Runtime Validation v1.5 — `.github/workflows/sma-runtime-validation-v1.5.yml`, state=active
- SMA Runtime Module Validation — `.github/workflows/sma-runtime-validation.yml`, state=active
- Run: Dropbox Sync Engine Tests — completed/success, branch `feat/dropbox-sync-engine-readonly-v0.1`, evento push, 2026-11-05T00:00:57Z — https://github.com/wfjajara/aio-hub/actions/runs/41938130416
- Run: Dropbox Sync Engine Tests — completed/success, branch `feat/dropbox-sync-engine-readonly-v0.1`, evento push, 2026-11-04T23:45:05Z — https://github.com/wfjajara/aio-hub/actions/runs/41936162361
- Run: Dropbox Sync Engine Tests — completed/success, branch `feat/dropbox-sync-engine-readonly-v0.1`, evento push, 2026-11-04T23:44:41Z — https://github.com/wfjajara/aio-hub/actions/runs/41936111318
- Run: Dropbox Sync Engine Tests — completed/failure, branch `feat/dropbox-sync-engine-readonly-v0.1`, evento push, 2026-11-04T23:44:39Z — https://github.com/wfjajara/aio-hub/actions/runs/41936107161
- Run: Dropbox Sync Engine Tests — completed/failure, branch `feat/dropbox-sync-engine-readonly-v0.1`, evento push, 2026-11-04T23:42:37Z — https://github.com/wfjajara/aio-hub/actions/runs/41935849081

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

### [wfjajara/aio-prop-control-plane-dev](https://github.com/wfjajara/aio-prop-control-plane-dev)

- Descrição: —
- Homepage: https://aio-prop-control-plane-dev.vercel.app | Tópicos: [] | Licença: —
- Tamanho: 409 KB | ★ 0 | ⑂ forks 0 | watchers 0 | `open_issues_count` (API, inclui PRs): 9
- Flags: issues=True wiki=False projects=True discussions=False pages=False archived=False disabled=False
- Permissões do usuário autenticado neste repo (campo `permissions`): {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Criado: 2026-09-06T19:43:27Z | Atualizado: 2026-09-07T20:43:25Z | Último push: 2026-11-27T03:17:41Z
- Linguagens (bytes): {'JavaScript': 71704}
- Community profile: health_percentage=14

#### PRs abertos (9)
- #11 [ci: pin PRC Playwright runner to Ubuntu 24.04](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/11) — draft=True, `fix/prc-e2e-runner-ubuntu-24-04-2026-11-27 → main`, por @wfjajara, criado 2026-11-27T03:17:47Z, labels: []
- #10 [docs: clarify AIO Prop control-plane scope and security boundaries](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/10) — draft=True, `docs/readme-control-plane-boundaries-2026-11-27 → main`, por @wfjajara, criado 2026-11-27T03:13:49Z, labels: []
- #9 [Tiny Workers MVP v1 — fail-closed microexecution fabric](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/9) — draft=True, `tiny-workers-mvp-v1 → main`, por @wfjajara, criado 2026-09-08T15:55:44Z, labels: []
- #8 [DIS-19: External Decision API Closure Wave](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/8) — draft=True, `dis-19-external-decision-api-closure-wave → main`, por @wfjajara, criado 2026-09-08T02:58:52Z, labels: []
- #7 [PQB-v2 Answer Surface Closure v1](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/7) — draft=True, `pqb-v2-answer-surface-closure-v1 → development`, por @wfjajara, criado 2026-09-08T02:19:36Z, labels: []
- #6 [Add Vercel Web Analytics integration](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/6) — draft=True, `vercel/vercel-web-analytics-integrati-7nd18q → main`, por @vercel[bot], criado 2026-09-08T02:12:12Z, labels: []
- #5 [TSI W2 Serving Runtime Closure v1 (Preview only)](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/5) — draft=True, `tsi-w2-serving-runtime-closure-v1 → development`, por @wfjajara, criado 2026-09-08T01:19:51Z, labels: []
- #4 [Prop Web Canonical Reconciliation & Backend Sync Wave v1](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/4) — draft=True, `prop-web-canonical-reconciliation-v1 → main`, por @wfjajara, criado 2026-09-08T00:23:36Z, labels: []
- #3 [PRC Wave1 Closure Patch + D10 Evidence Matrix — NO MERGE](https://github.com/wfjajara/aio-prop-control-plane-dev/pull/3) — draft=True, `prc-wave1-slo-auth-ux-v1 → main`, por @wfjajara, criado 2026-09-07T20:50:10Z, labels: []

#### Issues abertas (excl. PRs) (0)
- Nenhuma issue aberta (excl. PRs).

#### Releases (0) / Tags (0)
- Sem releases.

#### Branches (19)
- `development` — protected=False, commit `f85bdba42e`
- `dis19-exact-head-validation-12c5b534` — protected=False, commit `12c5b534a5`
- `dis-19-external-decision-api-closure-wave` — protected=False, commit `12c5b534a5`
- `dis-19-preview-retry-05ae0d16` — protected=False, commit `05ae0d16d7`
- `docs/readme-control-plane-boundaries-2026-11-27` — protected=False, commit `3b8ab3224c`
- `fix/prc-e2e-runner-ubuntu-24-04-2026-11-27` — protected=False, commit `6805444069`
- `main` — protected=False, commit `cc53fd576b`
- `pc-wave2-frontend-cutover-v1` — protected=False, commit `0883f87db5`
- `pqb-v2-answer-surface-closure-v1` — protected=False, commit `a0624730eb`
- `prc-wave1-session-proxy-verify` — protected=False, commit `392d845afc`
- `prc-wave1-slo-auth-ux-v1` — protected=False, commit `d4507919e0`
- `prc-wave2-1-performance-handlers-v1` — protected=False, commit `471feff31a`
- `prc-wave2-per-v1` — protected=False, commit `cc53fd576b`
- `prod-safe-4gate-validation-20260907` — protected=False, commit `dfbc822a74`
- `prop-web-canonical-reconciliation-v1` — protected=False, commit `19ba2b429c`
- `rebaseline-6cbdb6c31-cutover` — protected=False, commit `9bfca98ff6`
- `tiny-workers-mvp-v1` — protected=False, commit `2acea4ec13`
- `tsi-w2-serving-runtime-closure-v1` — protected=False, commit `bd82f6afcc`
- `vercel/vercel-web-analytics-integrati-7nd18q` — protected=False, commit `050164e176`

#### Actions — workflows: 20 | runs recentes (total_count=555)
- DIS-19 Exact Head External Validation — `.github/workflows/dis19-exact-head-validation-run.yml`, state=active
- DIS-19 External Decision API Build Gate — `.github/workflows/dis19-external-api-build.yml`, state=active
- Governance Wave B Controls — `.github/workflows/governance-wave-b.yml`, state=active
- Governance Wave C Controls — `.github/workflows/governance-wave-c.yml`, state=active
- Governance Wave D Controls — `.github/workflows/governance-wave-d.yml`, state=active
- Governance Wave E Controls — `.github/workflows/governance-wave-e.yml`, state=active
- Governance Wave F Closure — `.github/workflows/governance-wave-f-closure.yml`, state=active
- Governance Wave F Controls — `.github/workflows/governance-wave-f.yml`, state=active
- Governance Wave F.2 Trust Boundary Diagnosis — `.github/workflows/governance-wave-f2-trust-boundary.yml`, state=active
- JEEL Rollout Gate — `.github/workflows/jeel-rollout-gate.yml`, state=active
- PRC Wave1 Browser E2E — `.github/workflows/prc-wave1-browser-e2e.yml`, state=active
- PRC Wave1 Session Proxy Auth Diagnostic — `.github/workflows/prc-wave1-session-proxy-auth-diagnostic.yml`, state=active
- PRC Wave1 Session Proxy Tenant Write E2E — `.github/workflows/prc-wave1-session-proxy-tenant-write-e2e.yml`, state=active
- PRC Wave2.1 Preview E2E — `.github/workflows/prc-wave2-1-preview-e2e.yml`, state=active
- Production Safe 4-Gate Validation — `.github/workflows/prod-safe-4gate-validation.yml`, state=active
- Tiny Workers MVP — `.github/workflows/tiny-workers-mvp.yml`, state=active
- Wave2 Auth Diagnose — `.github/workflows/wave2-auth-diagnose.yml`, state=active
- Wave2 Auth E2E — `.github/workflows/wave2-auth-e2e.yml`, state=active
- Wave2 Browser E2E — `.github/workflows/wave2-browser-e2e.yml`, state=active
- ZCP Production Gate — `.github/workflows/zcp-production-gate.yml`, state=active
- Run: PRC Wave1 Browser E2E — completed/success, branch `fix/prc-e2e-runner-ubuntu-24-04-2026-11-27`, evento pull_request, 2026-11-27T03:17:50Z — https://github.com/wfjajara/aio-prop-control-plane-dev/actions/runs/45933338176
- Run: PRC Wave1 Browser E2E — completed/failure, branch `docs/readme-control-plane-boundaries-2026-11-27`, evento pull_request, 2026-11-27T03:13:52Z — https://github.com/wfjajara/aio-prop-control-plane-dev/actions/runs/45932936288
- Run: PRC Wave1 Browser E2E — completed/success, branch `prop-web-canonical-reconciliation-v1`, evento pull_request, 2026-09-09T17:05:17Z — https://github.com/wfjajara/aio-prop-control-plane-dev/actions/runs/34380754383
- Run: Tiny Workers MVP — completed/success, branch `tiny-workers-mvp-v1`, evento pull_request, 2026-09-09T02:37:45Z — https://github.com/wfjajara/aio-prop-control-plane-dev/actions/runs/34303971052
- Run: PRC Wave1 Browser E2E — completed/success, branch `tiny-workers-mvp-v1`, evento pull_request, 2026-09-09T02:37:45Z — https://github.com/wfjajara/aio-prop-control-plane-dev/actions/runs/34303970997

#### Colaboradores (1)
- @wfjajara (User) — permissões {'admin': True, 'maintain': True, 'push': True, 'triage': True, 'pull': True}
- Teams com acesso: 0
- Convites pendentes: 0

---
Arquivo bruto completo (evidência): `github-inventory-2026-12-10.json` (mesma pasta). Gerado localmente via `gh api` autenticado; nenhum dado foi alterado no GitHub (somente leitura).
