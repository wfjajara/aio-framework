# 12 — Achados, Riscos e Recomendações

**Sem execução de nenhuma recomendação abaixo** (missão read-only). Prioridade: **P0** antes de uso em produção · **P1** antes de escalar · **P2** melhoria contínua.

## Achados (F) — com severidade para o AIO

| ID | Achado | Sev. | Estado |
|---|---|---|---|
| F-01 | Premissa “cópia 5.4.0” já não descreve a árvore: HEAD=`6af597de` (5.4.1+local). Baseline preservado em `70456b32`. | Alta (governança) | DIVERGENTE |
| F-02 | Risco de instalação híbrida via `aiox update` sem baseline (issue #844, NOT_PLANNED upstream): metadados sobem, arquivos ficam. | Alta | CONFIRMADO (upstream) |
| F-03 | Drift documental: CHANGELOG no topo 5.2.9, `ide-integration.md` 4.2.11 ↔ contrato existente 4.0.4, `security.md` suporta só “2.1.x”. | Média | DIVERGENTE |
| F-04 | `frameworkProtection:false` — deny rules L1/L2 desligadas no estado local. | Média | DIVERGENTE |
| F-05 | Art. XII-A implementado via **env** (`AIOX_MODEL_BUDGET_CEILING_USD`), não via chave de config citada (“e.g.”) — automação que só ler config declarada nasce sem teto. | Média | DIVERGENTE |
| F-06 | OpenCode/Orca não são hosts oficiais do AIOX (ausentes no core/matriz); a integração atual é **extensão local** (`.opencode/`, AGENTS.md, harness Orca). | Média | AUSENTE (vanilla) |
| F-07 | Projeções incompletas/inconsistentes: `.claude/agents` 10/12, `MEMORY.md` 10/12, referência legada `@github-devops` no `sm`. | Baixa | DIVERGENTE |
| F-08 | IDS defasado (`lastUpdated` 2026-08-10 em HEAD de dez/2026; contagem 846 íntegra). | Baixa | DIVERGENTE |
| F-09 | MCP: no vanilla, o `gateway-service.yml` citado na config **não existia**; localmente foi criado+commitado e o gateway já respondeu em sessão anterior — mas **runtime não reverificado** nesta auditoria. | Média | DIVERGENTE/NÃO VERIFICADO |
| F-10 | Flag `external_executors.enabled` (L1) sem consumo encontrado no delegate-cli — estados declarados podem não ter efeito onde se espera. | Baixa | DIVERGENTE |
| F-11 | Wrappers de routing com `--dangerously-skip-permissions` (documentado pelo próprio guia). | Média | CONFIRMADO |
| F-12 | Conteúdo Pro ausente (submódulo não inicializado); cliente Pro presente. | Baixa (se Pro fora de escopo) | AUSENTE |

## O que preservar (não regredir)
1. Histórico git imutável: `70456b32` (5.4.0) → `4ef6530f` (5.4.1) → `6af597de` (local).
2. `install-manifest.yaml` reconciliado (1.172 arquivos no commit local) como baseline anti-híbrido (#844).
3. Fonte da verdade em `development/agents|tasks|workflows` + `squads/`; projeções sempre derivadas via sync.
4. Configs locais gitignored (`.mcp.json`, `local-config.yaml`, `.gemini/rules.md`, `.claude/mcp.json`) fora do git.
5. Evidência de gates da sessão anterior **como histórico**, nunca como substituto de revalidação.

## Recomendações priorizadas (R — nenhuma executada)

### P0 — antes de tratar como “instalação de produção”
- **R-01 (update seguro):** proibir `aiox update` como via de upgrade major/baseline; usar git FF + reconciliação de manifest + validação de integridade (anti-#844). Registrar a decisão.
- **R-02 (orçamento real):** ao automatizar dispatch/delegate, exportar `AIOX_MODEL_BUDGET_CEILING_USD` (story-bound, Art. XII) — não confiar na chave declarativa de `local-config`.
- **R-03 (proteção L1/L2):** ligar `boundary.frameworkProtection: true` fora do modo contribuidor e re-gerar settings pelo instalador.
- **R-04 (revalidação executável):** rodar gates completos (lint/typecheck/test/build/parity) **após** qualquer nova mudança e arquivar os logs como evidência versionável (hoje a evidência de sessão está fora do repo).

### P1 — antes de escalar/multi-host
- **R-05 (contrato IDE):** corrigir o vínculo `ide-integration.md` (4.2.11) ↔ contrato (4.0.4) junto ao upstream ou em fork formal.
- **R-06 (OpenCode oficial local):** manter `.opencode/` como extensão versionada com revisão a cada update de core; avaliar alvo `opencode` no ide-sync como projeto próprio (L2).
- **R-07 (MCP como serviço):** tratar `gateway-service.yml` local como subsistema do AIO (loopback-only, aprovação por cliente); subir/parar via compose, nunca expor além de loopback sem token.
- **R-08 (squad AIO):** criar o squad do AIO Digital Office em `squads/` via `squad-creator` (não forkar agentes do core).

### P2 — higiene contínua
- **R-09:** atualizar CHANGELOG local (ou declarar que segue o do upstream) e regenerar IDS (`lastUpdated`).
- **R-10:** completar `MEMORY.md` (2 agentes), corrigir referência `@github-devops`→`@devops`, alinhar `.claude/agents` (12).
- **R-11:** aposentar/encapsular wrappers `claude-free/max` fora de ambientes confiáveis.

## Arquitetura recomendada — AIO Digital Office (resposta Q10)

```
CEO do AIO Digital Office  (metas · orçamento · aprovações — autoridade final)
        │
        ▼
CONTROL PLANE (ex.: Paperclip — piloto, fora desta auditoria)
   metas→tasks · budgets/hard-stop · heartbeats · histórico auditável
        │  abre trabalho vinculado a story_id
        ▼
ORCA (workspace) ── worktrees isoladas · terminais · dispatch de harnesses
        │
        ▼
OPENCODE (execução) ── tools · sessões · skills · modelo por provedor
        │  carrega (@dev/@qa/… via AGENTS.md + .claude/.codex skills + .opencode/)
        ▼
AIOX CORE (método) ── Constitution · 12 agentes · SDC/WAVE · gates
   squads/ (domínios AIO) → projeções por host (sync)
        │
        ▼
EXTERNOS ── LLMs · MCP Gateway :8080 (loopback) · GitHub (só @devops publica)
```

**Separação de responsabilidades (anti-duplicação):** meta/orçamento de companhia ≠ story/código (AIOX) ≠ sessão/terminal (OpenCode/Orca). Nenhuma camada redefine a autoridade da outra (Art. II no plano de engenharia; aprovações do CEO no plano organizacional).

## Pendências para decisão do CEO
1. Adotar R-01 (via oficial de update) e R-03 (protection ligada)?
2. Valor do teto de orçamento de dispatch (hoje declarado ≠ operacional até exportar env)?
3. OpenCode permanece “extensão local” ou vira alvo formal de sync (R-06)?
4. Push/publicação do commit `6af597de` (via `@devops`) — quando?
5. Pro entra no escopo futuro ou fica fora por decisão registrada?
