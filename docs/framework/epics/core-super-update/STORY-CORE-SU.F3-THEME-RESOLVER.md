# Story CORE-SU.F3: theme-resolver (installer scope TBD)

## Metadata

| Campo | Valor |
|-------|-------|
| Story ID | CORE-SU.F3 |
| Epic | CORE-SUPER-UPDATE (Wave F) |
| Status | Deferred (scope undefined + architect decision required) |
| Source | TBD by @architect scoping (no source identified in epic) |
| Depends | @architect scope definition |

## Preconditions (fail-closed — verified 2026-12-08)

- [ ] Scope defined by @architect (epic lists F3 as DEFERRED with empty notes;
      installer must remain CLI-first/UX-tertiary per Constitution I).
- [ ] Source identified and readable if a port is intended. On 2026-12-08:
      zero `theme-resolver` refs (filename + content) on this host.
      **Do not invent a resolver without a scoped requirement (Constitution IV).**

## Story

**Como** usuário do instalador AIOX,
**quero** resolução de tema determinística e CLI-first,
**para que** a experiência de instalação seja consistente sem UI obrigatória.

## Acceptance Criteria

1. (To be finalized at un-defer with @architect scope — placeholder until then.)
2. CLI-first: full behavior via `aiox` CLI before any UI surface (Art. I).
3. Denylist clean; parity PASS for any IDE projections touched.

## Explicit non-goals

- Product theme packs (ARCH-D §3 non-ported)
- UI-first theming that gates installation

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-12-08 | draft | Story drafted on un-defer request; remains DEFERRED pending @architect scope + source. No behavior invented. | Dex (@dev) |
