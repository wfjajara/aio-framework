# Reports (evidence, point-in-time)

This folder holds dated reports and evidence snapshots for the `aio-framework` repo.

## Policy

- **Living operational truth** lives in `docs/operations/` (`backlog.md`, `verification.md`, `env-baseline.md`, `maintenance-routine.md`).
- Dated reports are **historical evidence**: do not rewrite; add a new dated report/adendo when needed.
- Sensitive audit/inventory reports that should not be exposed in the public tree are **not kept here**. When a report is removed for security, keep:
  - the removal commit hash and reason in `docs/operations/backlog.md`,
  - the living findings/decisions in `docs/operations/backlog.md`,
  - the execution record in `aio-setup-playbook/reports/daily/`.

## Known removed report (security)

- `REVIEW-2026-12-12-INVENTORY-AUDIT.md` (2026-12-12) — removed from public tree on 2026-12-13 (commit `233cabd2`, security). Findings/decisions preserved in `docs/operations/backlog.md` and in the playbook daily record.

## Naming

- `YYYY-MM-DD-<topic>.md` for point-in-time reports.
- Prefer factual content with commands, outputs, and explicit unknowns.
