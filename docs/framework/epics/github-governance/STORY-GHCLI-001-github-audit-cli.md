# Story GHCLI-001: `aiox github inventory|audit` CLI

## Metadata

| Campo | Valor |
|-------|-------|
| Story ID | GHCLI-001 |
| Epic | GITHUB-GOVERNANCE |
| Wave | 1 |
| Status | Draft |
| Priority | P1 |
| Architecture | [github-estate-architecture.md](../../../architecture/github-estate-architecture.md) · [github-audit-cli-spec.md](../../../architecture/github-audit-cli-spec.md) |

## Problem

O inventário/auditoria do GitHub de 2026-12-10 foram executados com scripts ad-hoc em diretório temporário: não versionados, sem testes e não repetíveis. Sem uma capacidade CLI no produto, cada nova auditoria recomeça do zero — e a Constitution (Art. I, CLI First) exige que inteligência recorrente viva no CLI.

## Acceptance Criteria

1. Given um usuário com `gh` autenticado, when `aiox github inventory` runs, then it lists all accessible repos with the inventory fields (visibility, language, default branch, dates, counts) in deterministic order.
2. Given `aiox github audit` runs, when classification completes, then it emits findings with id/severity/category/recommendation/suggested_agent covering the rule set in the spec (protection probes, security suite, PR/branch staleness, failing checks, community/license, Actions policy + static workflow patterns).
3. Given any audit run, when artifacts are written, then no secret/variable values or unredacted webhook-token URLs appear in md/json outputs (verified by tests with fixtures containing such values).
4. Given `gh` missing or unauthenticated, when either command runs, then it exits with code 2 and an actionable message, without emitting a misleading partial report.
5. Given `--fail-on <severity>`, when findings at or above the threshold exist, then exit code is 1; otherwise 0 (probe failures that are tolerated are recorded in the report, exit 3 only for non-probe collection failures).
6. Given the mocked-`gh` test suite, when `npm test` runs the new tests, then classification, redaction, static analysis and exit-code behavior are covered without network access.

## Implementation Notes

- Follow the existing thin-wrapper pattern: `bin/aiox-github.js` → core module under `.aiox-core/core/github-audit/` (`cli.js`, `collector.js`, `rules.js`, `report.js`, `redact.js`), mirroring `bin/aiox-graph.js` → `.aiox-core/core/graph-dashboard/`. Register `github` dispatch + help line in `bin/aiox.js`.
- Stdlib-only in the new core module (repo bin is standalone for `npx` compatibility): spawn `gh` as a subprocess with an injectable runner for tests; no new npm dependencies, no bundled GitHub SDK in the MVP.
- Read-only only: collector issues GET-equivalent `gh api` calls exclusively in this story (no mutations). Dependabot alerts use cursor pagination (the `page` parameter is rejected by that endpoint).
- Security invariants from the spec are acceptance-tested, not aspirational: secrets/variables **names only** (values discarded at collection time), webhook configs redacted (secret-like keys and token-like URL path segments), probes recorded with HTTP status (403/404 = “not verifiable”, never “secure”).
- Output ordering deterministic (repos by `updated_at desc`; findings by severity → repo → category) so reports diff cleanly in future PRs.
- Formalizing the `GITHUB-GOVERNANCE` epic document itself is a follow-up for @sm/@pm; this story does not block on it.

## Definition of Done

- [ ] `bin/aiox-github.js` + `.aiox-core/core/github-audit/*` implemented per spec (inventory + audit, `--deep`, `--format`, `--out`, `--fail-on`)
- [ ] `aiox github …` registered in `bin/aiox.js` dispatch and help text
- [ ] Unit/CLI tests with mocked `gh` runner and fixtures (rules, redaction, static patterns, exit codes) green in `npm test`
- [ ] Manual read-only smoke run against a real account produces md+json comparable to the 2026-12-10 baseline counts
- [ ] Usage documented in `docs/guides/` with examples; spec/architecture docs linked from this story
- [ ] Story validated by @po (Draft → Ready) before development starts; complexity assessed by @sm

## File List

- `bin/aiox-github.js`
- `bin/aiox.js` (dispatch + help)
- `.aiox-core/core/github-audit/cli.js`
- `.aiox-core/core/github-audit/collector.js`
- `.aiox-core/core/github-audit/rules.js`
- `.aiox-core/core/github-audit/report.js`
- `.aiox-core/core/github-audit/redact.js`
- `tests/unit/github-audit/*.test.js` (exact layout follows repo test conventions at implementation time)
- `docs/guides/github-audit.md`
- `docs/architecture/github-audit-cli-spec.md` (spec, já existente)

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-12-10 | draft | Story criada a partir da spec da arquiteta, a pedido do usuário (item 3), para entrar no backlog. Validação de prontidão (@po) e estimativa de complexidade (@sm) pendentes — não executadas aqui. | Aria (@architect) |
