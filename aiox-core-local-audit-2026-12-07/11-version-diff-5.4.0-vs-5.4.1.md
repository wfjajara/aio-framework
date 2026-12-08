# 11 — Diff de Versão 5.4.0 → 5.4.1

**Método:** `git diff` entre commits + API pública de releases/tags. Nenhuma atualização foi executada por esta auditoria (o FF já existia na árvore).

## Commits e tags

| Ref | Commit | Data (release) | Fonte |
|---|---|---|---|
| v5.4.0 (baseline desta auditoria) | `70456b3203ba03d8e0724f22c78d6311f7ad5b85` (#829) | 2026-08-15 | git + release API |
| v5.4.1 (oficial) | `4ef6530f` (#830) “sync full version lockstep set to 5.4.1” | 2026-08-15 | git + release API |

## Diff exato (CONFIRMADO por `git diff 70456b32..4ef6530f`)

```
 .aiox-core/install-manifest.yaml | 6 +++---
 .aiox-core/package.json          | 2 +-
 compat/aiox-core/package.json    | 4 ++--
 package-lock.json                | 4 ++--
 package.json                     | 2 +-
 5 files changed, 9 insertions(+), 9 deletions(-)
```

Conteúdo das mudanças (leitura do diff):
- `package.json` (raiz): `"version": "5.4.0" → "5.4.1"` — **só o campo version**.
- `.aiox-core/package.json`: idem (core-internal).
- `compat/aiox-core/package.json`: `version` **e** dependência `@aiox-squads/core: 5.4.0 → 5.4.1`.
- `package-lock.json`: campos `version` do lockfile (raiz + compat referenciado).
- `.aiox-core/install-manifest.yaml`: metadados de versão/hash do manifesto.

**Conclusão do diff: funcionalmente zero.** Nenhum agente, task, workflow, script ou dependência mudou entre 5.4.0 e 5.4.1. Estrutura de diretórios idêntica.

## Releases oficiais (contexto, API GitHub)

- **v5.4.0** (2026-08-15): features = Grok Build completo (#822) e EPIC-PRO-17 seat hygiene (#799); fixes = guard de terminal no `pm.sh` (#805), erros npm no installer Pro (#823). *(Contexto: essas features já estavam no baseline 70456b32 auditado.)*
- **v5.4.1**: release gerada no mesmo dia; o corpo cita fixes de #829/#826/#825 — porém o **diff git real** entre as tags é apenas o commit de lockstep #830 acima. **DIVERGENTE:** corpo da release ≠ diff efetivo (artefato da automação de release); esta auditoria privilegia o diff git.
- Tags upstream presentes: `v5.4.1`, `v5.4.0`, `v5.3.0`… (API). Tags **não** foram baixadas p/ o clone local (só `upstream/main` via fetch em sessão anterior).

## Divergência local além da 5.4.1 — commit `6af597de`

| Arquivo | Mudança local |
|---|---|
| `.aiox-core/core-config.yaml`, `project-config.yaml` | `version 2.1.0→5.4.1`, `installed_at→2026-12-07` |
| `.aiox-core/framework-config.yaml` | `framework_version 4.0.0→5.4.1` |
| `.env.example` | `AIOX_VERSION 2.2.0→5.4.1` |
| `.aiox-core/install-manifest.yaml` | regenerado pelo hook de commit (1.172 arquivos) |
| `.docker/mcp/gateway-service.yml` | **novo** (ausente no vanilla 5.4.1) |
| `.opencode/opencode.json` | **novo** (ausente no vanilla) |
| `tests/core/terminal-spawner.test.js` | Git Bash no Windows (5 testes pm.sh) |
| `tests/integration/core-super-update-cli.test.js` | Git Bash no Windows (bloco pm.sh) |
| `tests/packages/aiox-install/integration.test.js` | `spawnSync` sem shell Unix |
| `.aiox-core/infrastructure/tests/worktree-manager.test.js` | `jest.setTimeout(60000)` |

Evidência: `git show --stat 6af597de` (11 arquivos, +66/−19). **Estado:** DIVERGENTE em relação a *ambas* as releases oficiais — é a camada de adaptação local do AIO, e deve ser tratada como tal (não como “5.4.1 puro”).

## Compatibilidade 5.4.0 ↔ 5.4.1
Como o diff é só metadado de versão, **não há quebra de compatibilidade** entre as duas (mesmos arquivos de código). O risco de hibridismo da issue #844 é do **mecanismo** `aiox update`, não desta transição específica via git (ver `10`).

## Fatos × hipóteses × recomendações
- **FATO:** diff e commits acima.
- **HIPÓTESE:** nenhuma.
- **RECOMENDAÇÃO:** pinar o baseline da auditoria em `70456b32` e a divergência local em `6af597de`; antes de qualquer novo update via instalador, reconciliar manifest (issue #844) — nunca confiar só no campo `version`.
