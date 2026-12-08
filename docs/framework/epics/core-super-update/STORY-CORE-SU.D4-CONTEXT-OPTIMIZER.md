# Story CORE-SU.D4: context-optimizer skill port (OSS-safe)

## Metadata

| Campo | Valor |
|-------|-------|
| Story ID | CORE-SU.D4 |
| Epic | CORE-SUPER-UPDATE (Wave D) |
| Status | Ready (blocked on source availability — see Preconditions) |
| Source | hub/enterprise `context-optimizer` skill (read-only harvest) |
| Depends | ARCH-D (Accepted) · D1 contract · port denylist CI |

## Preconditions (fail-closed — verified 2026-12-08)

- [ ] Hub/enterprise source tree present and readable (`../sinkra-hub` or
      `../AIOX-enterprise` per epic harvest sources). On 2026-12-08 neither
      tree exists on this host (`C:\Users\WFJA\orca\` has `aio-hub`,
      `workspaces`, `projects` — none contains `context-optimizer`).
      **Do not fabricate skill content without the source (Constitution IV).**
- [ ] Source skill identified by path + frontmatter captured verbatim.

## Story

**Como** operador AIOX OSS,
**quero** uma skill `context-optimizer` OSS-safe (tarefa/instruções apenas, sem engine),
**para que** agentes possam otimizar contexto de sessão sem importar produto hub.

## Acceptance Criteria

1. Skill lands as **skill only** (`.claude/skills/context-optimizer/SKILL.md`
   projection from `squads/` source of truth, Art. XI — never as core runtime module).
2. Content is derived from the hub/enterprise source with product branding,
   `workspace/` paths, `sinkra_*`/`mux-adapter`/secrets stripped (port denylist clean).
3. Every statement traces to the source skill (FR) — no invented behavior.
4. `npm run validate:parity` PASS including the new skill projection;
   IDE sync re-generated (`npm run sync:ide`), no hand-edited projections.
5. Tests/smoke: skill loads (frontmatter valid) in Claude/Codex/Grok projections.

## Explicit non-goals

- New core engine module under `.aiox-core/core/` (ARCH-D §3)
- Product cockpit panes, theme packs, multi-BU IDE policies
- Three-brain skill (D5 — DEFERRED by design)

## QA gate

Parity + denylist + skill-load smoke green; no CRITICAL CodeRabbit findings.

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-12-08 | draft | Story created from Wave D backlog; blocked on source availability (verified absent on this host). No content fabricated. | Dex (@dev) |
