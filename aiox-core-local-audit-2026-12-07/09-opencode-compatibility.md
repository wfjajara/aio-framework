# 09 — Avaliação Orca + OpenCode

**Escopo:** o que já existe, o que o AIOX exige do host, compatibilidade declarada e adaptações **potencialmente** necessárias. **Nenhuma adaptação foi implementada por esta auditoria** (todas as existências abaixo são de sessões anteriores autorizadas ou do vanilla).

## O que já existe no ambiente (presença CONFIRMADO)

| Recurso | Evidência | Origem |
|---|---|---|
| Binários `orca.exe`, `opencode.exe` no PATH | `Get-Command` (paths registrados em `07`) | ambiente |
| `AGENTS.md` na raiz (instruções p/ agentes Codex/OpenCode) | arquivo versionado | vanilla AIOX |
| Skills/projeções consumíveis pelo harness OpenCode | `.claude/skills/`, `.codex/skills/` presentes; o harness desta sessão as carregou | vanilla (projeções) |
| `.opencode/opencode.json` (`instructions`→AGENTS/Constitution; `skills`→`.claude`/`.codex`) | 1 arquivo, commitado | **local `6af597de`** (AUSENTE no vanilla) |
| `.mcp.json` (raiz, gitignored) + gateway Docker local | funcionais em sessão anterior (histórico) | local |
| Sessão atual roda sob Orca→OpenCode executando tarefas AIOX | fato operacional desta sessão | empírico |

## O que o AIOX exige do host (declarado no core)

1. **Um LLM com tools** (read/edit/shell/busca) — agentes/tasks são Markdown executado pelo modelo.
2. **Leitura de arquivos de instrução por projeto** (`AGENTS.md` e/ou rules equivalentes) — formatos variam por host (ver `07`).
3. **Opcional:** hooks de ciclo de vida (pré/pós-tool) p/ guardrails automáticos; MCP; subagentes/skills nativos; memória persistente do host.
4. **Node ≥18** p/ CLI/validadores (declarado nos manifests).

## Compatibilidade declarada × comprovada

| Recurso | Declarado no AIOX | Comprovado nesta auditoria | Estado |
|---|---|---|---|
| OpenCode como host | **não consta** na matriz (`docs/ide-integration.md`) nem nos alvos de sync | presença local via `.opencode/` + `AGENTS.md` | **AUSENTE (vanilla) / DIVERGENTE (local)** |
| Orca como hospedeiro | **não consta** (zero integração documentada) | é o harness que hospeda esta sessão | **AUSENTE (integração) / CONFIRMADO (hospedagem empírica)** |
| Hooks Claude-style no OpenCode | AIOX depende de hooks p/ automação máxima (matriz) | não há projeção de hooks OpenCode no repo | **AUSENTE** |
| MCP via config de arquivo | format `.mcp.json`/servers por host | config local existe; conexão testada só em sessão anterior | DOCUMENTADO+config / runtime NÃO VERIFICADO aqui |
| Skills por diretório | AIOX projeta skills p/ Claude/Codex/Grok | OpenCode lê `skills` por config (doc oficial consultada na sessão anterior) | CONFIRMADO (config local) |

## Recursos dependentes de hooks × de arquivo × de MCP

- **Dependentes de hooks (indisponíveis/equivalentes no OpenCode atual):** guardrails pré/pós-tool automáticos, auditoria de sessão automática, context-tracker por evento — compensação documentada no AIOX: validadores manuais (`validate:parity` etc.).
- **Disponíveis por arquivo de configuração:** `AGENTS.md`, `.opencode/opencode.json` (instructions/skills), rules de cada projeção, `local-config.yaml`.
- **Dependentes de MCP:** tools externas (context7/desktop-commander/playwright) — exigem gateway no ar + aprovação do cliente (Claude exige aprovação por projeto; comportamento observado em sessão anterior).

## Limitações Orca/OpenCode (para esta integração)
- Sem projeção OpenCode oficial do AIOX: cada update upstream pode divergir da `.opencode/` local (manutenção manual).
- Sem equivalência de hooks: enforcement vira convenção + validadores sob demanda.
- Aprovações/recursos de sessão dependem do comportamento do harness, não do AIOX.

## Adaptações potencialmente necessárias (RECOMENDAÇÕES — não executadas aqui)
1. Manter `.opencode/opencode.json` como **extensão local versionada** e revisá-la a cada update de core.
2. Adicionar alvo `opencode` ao `ide-sync` (trabalho de framework, L2 — exige processo próprio) **ou** documentar o sync manual.
3. Operacionalizar budget via env (`AIOX_MODEL_BUDGET_CEILING_USD`) em qualquer automação OpenCode→delegate (Art. XII).
4. Subir o MCP gateway como serviço do ambiente (compose já materializado localmente) e aprovar o server no cliente.

## Fatos × hipóteses × recomendações
- **FATO:** presenças/ausências acima.
- **HIPÓTESE:** nenhuma sobre comportamento futuro do harness.
- **RECOMENDAÇÃO:** tratar Orca/OpenCode como **hospedagem comprovada empiricamente**, não como compatibilidade oficial do AIOX — a matriz oficial continua sendo Claude/Gemini/Grok (completos) e demais (limitados).
