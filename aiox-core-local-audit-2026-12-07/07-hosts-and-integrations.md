# 07 — H: Hosts · I: Integrações

**Método:** presença de projeções por listagem + presença de binários por `Get-Command` (sem executar os hosts). Funcionamento em runtime = **NÃO VERIFICADO** nesta auditoria.

## H — Hosts (projeções no repo, contagem CONFIRMADO)

| Host | Projeção local | Classe (doc `docs/ide-integration.md` + README) | Binário no PATH | Estado |
|---|---|---|---|---|
| Claude Code | `.claude/commands/AIOX/agents` 12 · skills · 15 hooks · 11 rules | **Oficial — completa** (referência, hooks full) | `claude.exe` presente | CONFIRMADO (presença); runtime NÃO VERIFICADO |
| Gemini CLI | `.gemini/rules/AIOX/agents` 12 · `commands/` 13 | **Oficial — Works** (hooks nativos, alta paridade) | `gemini` presente (instalado em sessão anterior) | CONFIRMADO (presença) |
| Grok Build | `.grok/skills/` 31 · `agents/` 25 (c/ aliases) · personas/roles TOML | **Oficial — Works** (desde #822 na 5.4.0) | não verificado | CONFIRMADO (presença) |
| Codex CLI | `.codex/agents` 12 · `.codex/skills` 12 · `AGENTS.md` | **Oficial — Limited** (parcial; `/skills`) | `codex.ps1` presente | CONFIRMADO (presença) |
| Cursor | `.cursor/rules/agents` 12 | **Oficial — Limited** (sem lifecycle hooks) | `cursor.cmd` presente | CONFIRMADO (presença) |
| GitHub Copilot | `.github/agents` 12 | **Oficial — Limited** (sem hooks; repo instructions + MCP) | n/a (integração IDE) | CONFIRMADO (presença) |
| AntiGravity | `.antigravity/rules/agents` 12 | **Oficial — Limited** (workflow-based) | não verificado | CONFIRMADO (presença) |
| Kimi Code | `.kimi/skills` 12 | **Experimental** (target existe; fora da matriz principal) | não verificado | CONFIRMADO (presença) / classe NÃO VERIFICADO |
| **OpenCode** | **`.opencode/` 1 arquivo** (`opencode.json`) — **local, commit `6af597de`** | **AUSENTE no vanilla** (zero menções a `opencode` em docs/dev/infra rastreados) | `opencode.exe` presente | **DIVERGENTE** (adição local ≠ upstream) |
| **Orca** | nenhuma (harness hospedeiro, fora do repo) | **AUSENTE** como integração do AIOX (hits textuais são substring acidental) | `orca.exe` presente | CONFIRMADO (ausência no core) |

### Divergência documental dos hosts
- `docs/ide-integration.md` declara **Version 4.2.11** e contrato `.aiox-core/infrastructure/contracts/compatibility/aiox-4.2.11.yaml`.
- O arquivo de contrato existente é apenas **`aiox-4.0.4.yaml`** → **DIVERGENTE** (doc cita artefato inexistente; a matriz pode estar certa no conteúdo, mas o vínculo versão↔contrato está quebrado).
- `.gemini/rules.md` (alerta do parity em sessão anterior): arquivo **local gitignored** (`.gitignore:367`) — presente nesta máquina, **AUSENTE** num clone limpo. Estado: DIVERGENTE por desenho do ignore.

## I — Integrações

| Integração | Evidência | Estado |
|---|---|---|
| Provedores LLM | chaves-template em `.env.example` (nomes apenas): DeepSeek, OpenRouter, Anthropic, OpenAI + registry de modelos p/ context-tracker em `core-config.yaml` (claude-opus/sonnet/haiku) | CONFIRMADO (declaração) — credenciais/conexão NÃO VERIFICADO (proibido testar) |
| MCP Gateway | `.claude/mcp.json` local (gitignored) + `.mcp.json` raiz (gitignored `:267`) → `http://localhost:8080/mcp`; serviço em `.docker/mcp/gateway-service.yml` **local commitado** (criado em sessão anterior; no vanilla o arquivo citado pela config **não existia**) | DIVERGENTE vs vanilla; runtime NÃO VERIFICADO nesta auditoria (histórico: health 200 + initialize OK em sessão anterior) |
| Context7 / Desktop Commander / Playwright | preset `minimal` sem API key em `core-config.yaml:71-107` | CONFIRMADO (config declarada) |
| Exa | preset `full`, exige `EXA_API_KEY` | CONFIRMADO (config declarada) |
| GitHub CLI / Actions | binário `gh` presente; **20 arquivos** em `.github/workflows/` (ci, codeql, npm-publish, pr-automation, release, pro-*…) | CONFIRMADO (presença) |
| CodeRabbit | bloco `coderabbit_integration` (WSL, graceful degradation se ausente) em `core-config.yaml` + skill `coderabbit-review` | CONFIRMADO (config) — binário/relay NÃO VERIFICADO |
| Delegate / Codex | `bin/aiox-delegate.js` + `core/external-executors/` presentes; `framework-config` declara `external_executors.enabled:false` (L1) e a busca **não encontrou consumo desse flag** no delegate-cli | DIVERGENTE (flag declarativa sem gate no delegate) / runtime NÃO VERIFICADO |
| Componentes Pro | código do `aiox-pro-cli` + tasks `devops-pro-*` presentes; **conteúdo Pro AUSENTE** (submódulo `-191de3d`, `pro/` 0 arquivos) | AUSENTE (conteúdo) / CONFIRMADO (código-cliente) |
| LLM routing wrappers | `infrastructure/scripts/llm-routing/` + guia com `--dangerously-skip-permissions` (alerta no próprio doc) | CONFIRMADO (presença) — risco em `10` |

## Fatos × hipóteses × recomendações
- **FATO:** tabelas acima (presença/contagens/configs).
- **HIPÓTESE:** nenhuma sobre runtime.
- **RECOMENDAÇÃO:** (1) corrigir o vínculo doc↔contrato IDE em manutenção autorizada; (2) tratar `.opencode/`, gateway e configs locais como **extensão local documentada** — nunca como fato do upstream; (3) qualquer afirmação de integração “funcionando” exige teste positivo fora desta auditoria.
