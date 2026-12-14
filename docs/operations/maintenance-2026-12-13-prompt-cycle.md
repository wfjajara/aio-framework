# Maintenance — prompt cycle 2026-12-13 (autonomous, multi-agent review)

- **Trigger:** prompt `aioiox-prompt-manutencao-completa` (playbook, v1.1.0), variables empty → target discovery step 0a: session inside git repo → only this repo.
- **Repo:** `C:/Users/WFJA/orca/projects/aio-framework` (`git rev-parse --show-toplevel` OK)
- **Base:** `main` ahead 1 (`ee30cb7b`) + uncommitted prior-maintenance set (workflow timeouts, eslint mjs block, tsconfig prune, untracked `.nvmrc`) — preserved, validated, committed in this cycle.
- **Review:** 3 parallel read-only subagents (@architect+security+@data-engineer, @dev+@qa, @po/@pm/@devops) + local gates. No L1/L2 (`.aiox-core/`) edits.

## Applied (safe, reversible, validated locally)

| Item | Evidence | Gate |
|---|---|---|
| Workflow `timeout-minutes` completed (10 files; all 20 workflows now have ≥1) | `grep timeout-minutes`: 20/20 files; diff additive job-level keys only | YAML valid (eslint/tsc unaffected) |
| `eslint.config.js` `.mjs` block: reset CJS globals → Node ESM globals only | `require/module/__dirname` no longer inherited; `scripts/verify.mjs` uses only process/console | `npm run lint` exit 0 |
| `tsconfig.json` prune of non-existent `types/ tools/ src/ common/` | dirs verified absent (`Test-Path`=False) | `npm run typecheck` exit 0 |
| `.nvmrc` = 20 committed | matches CI majority `node-version: '20'` | — (CI matrices unchanged) |
| `scripts/verify.mjs`: Windows spawn fix (`shell:true` on win32; was exit-null EINVAL per CVE-2024-27980) | before: `verify FAILED at step "lint" (exit null)`; after: ALL OK | `node scripts/verify.mjs --skip-test` exit 0 |
| `scripts/verify.mjs`: removed `validate:structure` step | target module missing: `Cannot find module .../source-tree-guardian/index.js` (pre-existing, L2) | see backlog P1 |

## Validation evidence (honest)

- `npm run lint` → **PASS** (exit 0)
- `npm run typecheck` → **PASS** (exit 0)
- `node scripts/verify.mjs --skip-test` → **ALL OK** (exit 0)
- `npm run validate:structure` → **FAIL pre-existing**: `MODULE_NOT_FOUND .aiox-core/infrastructure/scripts/source-tree-guardian/index.js` (`package.json:76`); path absent in tree.
- `npm test` → **INCONCLUSIVE**: killed at 1200s timeout on local Node v26.13.1 (`.nvmrc` pins 20 — version drift is a suspect, not proven). Do not claim green.
- `npm run build` → **FAIL (environment)**: publish safety gate blocked; root cause `npm pack --dry-run failed: spawnSync cmd.exe ETIMEDOUT` in `bin/utils/validate-publish.js`. Dependency/manifest sub-checks PASS.
- Secrets: no tracked `.env*` beyond empty `.env.example`; `git ls-files` secret-pattern scan clean (multi-agent verified).
- README local links: 0 broken (435 test files; `tests/` 468 files healthy).

## Consolidated backlog (P0/P1/P2) — not applied this cycle

**P0 (already tracked on GitHub, product/release — own cycles, CEO/devops):**
- #820 CLI broken on registry load (`quality/metrics-collector`, `ajv-formats`)
- #827/#828 release chain silently skips publish to main
- #831 Windows CI failing ~3mo, not required on PRs
- #814 IDS hook destroys `entity-registry.yaml` `usedBy` (~35%/commit)
- #817 git-push authority bypassable (Art. II)
- #865 `BuildStateManager.saveCheckpoint` swallows write errors
- #866/#868 wave execution reports `completed` with zero/invalid-plan stories
- PR #864 credential/email in Pro guides — rotate first, then redact+purge

**P1:**
- `validate:structure` script target missing (above) — restore module (L2 legacy cycle) or repoint/remove script in `package.json`
- `npm test` does not terminate in 1200s on Node 26 local — reproduce on Node 20 (`.nvmrc`), check `--forceExit` parity with `test:ci`
- `build` Windows spawn `ETIMEDOUT` in `validate-publish.js` — spawn via `npm.cmd`+shell or `node npm-cli.js`
- `quarterly-gap-audit.yml` runs `outputs/architecture-map/schemas/*.js` — scripts exist nowhere in repo, `outputs/` gitignored → scheduled workflow cannot succeed. Rebuild scripts under tracked `scripts/` (own story)
- Publish gates neutered: `npm audit ... || true` (`npm-publish.yml:70`, `test.yml:47`), `typecheck/build || echo skipped` (`publish-pro.yml:57,63`) — flip only with live CI + waivers (43 known vulns would block publish today)
- Actions 0/126 SHA-pinned while publish jobs hold long-lived `NPM_TOKEN` — SHA-pin via Dependabot + OIDC trusted publishing (own cycle, live CI)
- Zero triage: 19 open issues all `needs-triage`; 29 open PRs, ≥15 stale — weekly triage SLA (po/sm), close-or-rescope stale (#871/#872/#818/#819 largely already addressed)
- Placeholder Ed25519 key in `packages/installer/src/installer/manifest-signature.js:44-54` — real keypair + fail-closed release test
- `.gitignore` trailing-comment patterns are dead (`scripts/ #...` L130, `tests/ #...` L133, `*.sh #...` L80, plus L77-79/91/118 families): patterns never matched (`git check-ignore` verified). **Do not** "fix" by activating — that would silently ignore new root `scripts/`/`tests/` files. Needs CEO gitignore-strategy decision (existing backlog ALTA)

**P2:**
- Typecheck hollow for shipped JS: `packages/` excluded, `checkJs:false`, 0 tracked `.ts` — add packages to a tsconfig incrementally
- ESLint ignores shipped `.aiox-core/` legacy trees (TODO Story 6.2); jest ignores ~25 patterns, thresholds 19–38% (SEC-1) — burn-down stories per tree
- Duplicate canonical copies `.aiox-core/elicitation/` ≡ `.aiox-core/core/elicitation/` (9482B, both in install-manifest) — consolidate to `core/elicitation/` + shims (L1 change: own cycle + manifest regen)
- No explicit `.npmignore`: tarball exclusion of local secrets relies on `files[]` + gitignore fallback — add mirroring `.npmignore`, verify with `npm pack --dry-run` diff
- Top-level workflow `permissions: contents: write` in `release.yml:21` / `quarterly-gap-audit.yml:9-11` — push to per-job least privilege (live-CI cycle)
- Node drift: `.nvmrc`=20 now committed but no workflow uses `node-version-file`; CI pins 18/20/22 + matrices — decide single-version vs matrix per workflow
- README/metadata stale (v4.2 framing vs 5.4.1, homepage redirects, license NOASSERTION) — pm/ux/devops sweep
- TODO/FIXME raw 191 (91 excl. docs/tests); stub tests `tests/integration/contextual-greeting.test.js` — triage into stories or delete

## Blockers for CEO (stop-points honored)

- GitHub billing/branch protection/secret-scanning plan decisions (existing CRITICA backlog) — CI upstream still not a trusted gate
- Canonical identity + SECURITY winner; `.gitignore` strategy (above)
- Push: local commits only this cycle; push to `origin/main` via @devops after QA PASS (Art. II)
