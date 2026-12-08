# Story CORE-SU.E4: governance-pipeline skill (OSS-safe)

## Metadata

| Campo | Valor |
|-------|-------|
| Story ID | CORE-SU.E4 |
| Epic | CORE-SUPER-UPDATE (Wave E) |
| Status | Deferred (architect decision required to un-defer) — story drafted, blocked on source |
| Source | hub/enterprise governance-pipeline skill (read-only harvest) |
| Depends | ARCH-E (Accepted) · E1 Done · @architect un-defer decision |

## Preconditions (fail-closed — verified 2026-12-08)

- [ ] @architect un-defer decision recorded (ARCH-E §3 currently DEFERRED;
      §4 lists service deps as explicitly non-ported — un-defer must re-scope
      to skill-only first).
- [ ] Hub/enterprise source tree present and readable. On 2026-12-08: zero
      `governance-pipeline` refs (filename + content) on this host.
      **Do not fabricate skill content without the source (Constitution IV).**

## Story

**Como** mantenedor AIOX OSS,
**quero** uma skill `governance-pipeline` OSS-safe,
**para que** gates de governança sejam executáveis como skill sem serviços de produto.

## Acceptance Criteria

1. Skill lands as **skill only** (`squads/` SOT → IDE projections, Art. XI).
2. No Workspace Bus / policy digests / tribunal service deps (ARCH-E §4) — stripped or absent.
3. Content derived from source (FR-traced); denylist clean.
4. `npm run validate:parity` PASS; constitution Art. XII alignment re-checked (no MUST creep).

## Explicit non-goals

- Workspace Bus as Article XII (enterprise numbering)
- Model tribunal service harness, multi-BU hard-gates runtime

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-12-08 | draft | Story drafted on un-defer request; remains DEFERRED pending @architect decision + source availability. No content fabricated. | Dex (@dev) |
