# Roadmap — CORE-SUPER-UPDATE

Canonical: [EPIC-CORE-SUPER-UPDATE.md](./EPIC-CORE-SUPER-UPDATE.md)
ARCH: [0](./ARCHITECTURE-WAVE-0.md) · [A](./ARCHITECTURE-WAVE-A.md) · [B](./ARCHITECTURE-WAVE-B.md) · [C](./ARCHITECTURE-WAVE-C.md) · [D](./ARCHITECTURE-WAVE-D.md) · [E](./ARCHITECTURE-WAVE-E.md)

## Waves

| Wave | Status |
|------|--------|
| **0** 3-way diff harness | ✅ `npm run diff:framework-3way` + doctor advisory |
| A Runtime hygiene | ✅ (+ **MB** memory-bridge heuristics port) |
| B SDC skills + execute | ✅ (prefer **ent** lean full-sdc as enrichment base, not hub strip) |
| C Orchestration | ✅ (wave-executor = 2-way OSS↔hub; master-orch 3-way carefully) |
| D IDE/SYNAPSE | ARCH ✅ · **D1 Done** · **D2 Done** (CORE-SU.MB) · D3–D4 optional backlog · D5 DEFERRED |
| E Constitution | ARCH ✅ · **E1 Done** (XI+XII; no Workspace Bus MUST) · **E3 Done** (cross-links, 2026-12-08) · E4 DEFERRED |
| F Installer | F1 ✅ · **F2 Done** (git-hooks activation heuristic, 2026-12-08) · F3 DEFERRED |
| Ops | **PM1** pm.sh real CLI ✅ |

Corrections: [ANALYSIS-3WAY-CORRECTIONS.md](./ANALYSIS-3WAY-CORRECTIONS.md)

## F1 (done)

Windows `ECOMPROMISED` (#773): docs + `aiox install` hint + doctor `windows-npx-install`.

## Governance fix (pre-merge)

| Item | Status |
|------|--------|
| Dual-path stories policy | ✅ `docs/framework/story-locations.md` |
| AGENTS.md / CLAUDE / Grok prompts | ✅ both paths |
| `.codex/` not versioned until hardened | ✅ gitignored |

## Completion boundary

**Shipped (required):** Waves 0 / A / B / C + D1 + D2(MB) + E1 + F1 + PM1 + dual-path governance.

**Out of this release (not open work):**
| Item | Disposition |
|------|-------------|
| D3 parity smoke extensions | Optional backlog — precondition re-checked 2026-12-08: `npm run validate:parity` ✅ PASS (12 checks), no drift gap → condition not met, no extension warranted |
| D4 context-optimizer skill | 📝 Story ready ([STORY-CORE-SU.D4](./STORY-CORE-SU.D4-CONTEXT-OPTIMIZER.md)) — blocked: hub/enterprise source trees absent on this host (verified 2026-12-08); no content fabricated (Art. IV) |
| D5 three-brain | 📝 Story drafted ([STORY-CORE-SU.D5](./STORY-CORE-SU.D5-THREE-BRAIN.md)) — still DEFERRED: needs @architect un-defer + hub source (absent 2026-12-08) |
| E3 constitution cross-links | ✅ Done 2026-12-08 (constitution ↔ epic/ARCH-E provenance) |
| E4 governance-pipeline skill | 📝 Story drafted ([STORY-CORE-SU.E4](./STORY-CORE-SU.E4-GOVERNANCE-PIPELINE.md)) — still DEFERRED: needs @architect un-defer (skill-only re-scope per ARCH-E §4) + source (absent 2026-12-08) |
| F2 doctor heuristic | ✅ Done 2026-12-08 — `git-hooks` check now verifies core.hooksPath activation (advisory WARN) |
| F3 theme-resolver | 📝 Story drafted ([STORY-CORE-SU.F3](./STORY-CORE-SU.F3-THEME-RESOLVER.md)) — still DEFERRED: scope undefined, needs @architect definition + source (absent 2026-12-08) |
| Pro submodule (`pro/`) | Private repo `SynkraAI/aiox-pro` inaccessible from this host (unauthenticated) — out of OSS scope |
| Version `.codex/` | Blocked until path hardening |

## Next (process, not implementation)

1. `*pre-push` + CodeRabbit on this branch
2. Open/merge PR (+ #800 chain if needed)
3. Close GitHub #773 / #797 / #798 with PR links


## Tracking

| Date | Event |
|------|-------|
| 2026-07-09 | A+B+C complete via wave-execute |
| 2026-07-09 | ARCH-D/E drafts; F1 Windows #773 Done |
| 2026-07-09 | 3-way analysis corrections + Wave 0 diff harness |
| 2026-07-09 | Required scope frozen COMPLETE; backlog deferred; pre-push/CR next |
| 2026-12-08 | v5.4.1 cycle: full-suite green (377/9038, 0 failed) + IDS phantom/dirt fixes published; E3 cross-links done; D3 precondition re-checked (parity PASS, no gap); D5/E4/F3 remain DEFERRED by design; Pro out of OSS scope |
