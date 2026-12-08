# Story CORE-SU.D5: three-brain skill port (OSS-safe)

## Metadata

| Campo | Valor |
|-------|-------|
| Story ID | CORE-SU.D5 |
| Epic | CORE-SUPER-UPDATE (Wave D) |
| Status | Deferred (architect decision required to un-defer) — story drafted, blocked on source |
| Source | hub `three-brain` skill (read-only harvest) |
| Depends | ARCH-D (Accepted) · @architect un-defer decision |

## Preconditions (fail-closed — verified 2026-12-08)

- [ ] @architect un-defer decision recorded (ARCH-D §2 currently DEFERRED).
- [ ] Hub source tree present and readable (`../sinkra-hub` per epic harvest
      sources). On 2026-12-08: zero `three-brain` refs (filename + content)
      in `aio-hub`, `workspaces`, `projects`, and this OSS repo.
      **Do not fabricate skill content without the source (Constitution IV).**

## Story

**Como** operador AIOX OSS,
**quero** uma skill `three-brain` OSS-safe (instruções apenas, sem produto hub),
**para que** o raciocínio multi-perspectiva esteja disponível sem cockpit panes.

## Acceptance Criteria

1. Skill lands as **skill only** (`squads/` SOT → IDE projections, Art. XI) — no core engine.
2. Content derived from hub source; product branding/multi-BU/workspace stripped (denylist clean).
3. Every statement traces to source (FR) — no invented behavior.
4. `npm run validate:parity` PASS with the new projection; sync regenerated, never hand-edited.

## Explicit non-goals

- Hub cockpit panes/companion, multi-BU IDE policies (ARCH-D §3)
- context-optimizer engine/module form (D4 is skill-only candidate)

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-12-08 | draft | Story drafted on un-defer request; remains DEFERRED pending @architect decision + source availability. No content fabricated. | Dex (@dev) |
