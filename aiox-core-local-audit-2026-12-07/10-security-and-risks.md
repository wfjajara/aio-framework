# 10 — Segurança e Riscos

**Fontes:** `docs/security.md` oficial (main, consultado via GitHub), issue **#844**, código/configs locais. Nenhum teste de conexão/credencial foi feito (proibido pela missão).

## Política oficial de segurança (upstream, CONFIRMADO documental)

| Aspecto | Oficial (`docs/security.md`) | Avaliação |
|---|---|---|
| Reporte | GitHub Security Advisories (preferido) / issue privada `[SECURITY]`; **não** abrir issue pública | CONFIRMADO |
| Prazos | ack 48h · triagem 5 dias úteis · resolução crítica ~30 dias | CONFIRMADO (declarado) |
| Versões suportadas | tabela lista apenas **2.1.x** (atualizado 2025-12-11) | **DIVERGENTE** — defasada frente à release 5.4.1; sem política declarada p/ 5.x |
| Boas práticas | nunca commitar `.env`; MCP só de fontes confiáveis/sandbox/mínimo privilégio; revisar código gerado; `npm audit` | CONFIRMADO (recomendações textuais) |
| Risco intrínseco declarado | “AIOX executa código/comandos gerados por IA” + dados podem ir a provedores de IA | CONFIRMADO (assumido pelo próprio framework) |

## Issue #844 — risco brownfield (“instalação híbrida”) — CONFIRMADO

- **Título:** `aiox update` reporta sucesso e grava a nova versão, mas preserva como “customização” todo arquivo alterado quando não há manifest baseline — instalação fica híbrida.
- **Estado upstream:** **CLOSED · NOT_PLANNED** (2026-10-12), labels `needs-triage`/`stale`/`area: core|installer|health-check`.
- **Caso:** `@aiox-fullstack/core@4.31.1 → @aiox-squads/core@5.4.1` (renomeação do pacote ⇒ sem baseline): +98 arquivos novos, **136 alterados não aplicados**, metadados reescritos p/ 5.4.1, `aiox validate` FAILED (integridade 90%, 122 corrupted). Causa-raiz apontada no `brownfield-upgrader.js`/`updater/index.js`. Sugestões da issue **não implementadas** (análise sobre o pacote 5.4.1 publicado).
- **Aplicabilidade local (análise desta auditoria):** o update desta instalação foi via **git fast-forward de clone limpo** (`70456b32→4ef6530f`), não via `aiox update` — logo o modo de falha #844 **não se aplica** ao caminho usado. **Risco residual:** rodar `aiox update` futuro sobre esta árvore (com commit local `6af597de`) sem baseline confiável pode reproduzir o híbrido. Recomendação: atualizações pelo git + `install-manifest` reconciliado (o hook de commit regenerou o manifest p/ 1.172 arquivos — evidência de sessão anterior).
- **Observação secundária da issue:** hashes LF×CRLF em 12 arquivos `.cmd`/`.ps1` geram falsos positivos em comparação byte-a-byte — **CONFIRMADO como relato upstream**; impacto local: validador normaliza endings (declarado na issue), comparação externa ingênua falha.

## Riscos locais observados (arquivos/configs)

| Risco | Evidência | Estado |
|---|---|---|
| Wrappers com `--dangerously-skip-permissions` | `docs/guides/llm-routing.md` (alerta no próprio doc: só ambientes confiáveis) | CONFIRMADO (documentado) |
| MCP gateway `allow-unauthenticated` | compose local usa a flag; bind do host restrito a `127.0.0.1:8080` (mitigação) — log do gateway avisa exposição se rebindado | CONFIRMADO (config local) |
| Segredos por env | `.env.example` só tem placeholders (bom); chaves reais = só em `.env`/env (não auditado, proibido) | CONFIRMADO (template limpo) |
| Pro privado | submódulo não inicializado; cliente `pro-cli` presente pode contatar servidor de licença se invocado | AUSENTE (conteúdo) |
| Enforcement de autoridade | hooks existem; **bloqueio efetivo NÃO VERIFICADO** (testar exigiria escrita — proibida) | NÃO VERIFICADO |
| Superfície de drift | 3.022 arquivos, 7+ projeções geradas, docs multilíngues | CONFIRMADO (inventário) |
| `frameworkProtection: false` | modo contribuidor desliga deny rules L1/L2 (`core-config.yaml`) | DIVERGENTE do default de projeto |

## Fatos × hipóteses × recomendações
- **FATO:** política, issue e riscos de config acima.
- **HIPÓTESE:** nenhuma sobre explorabilidade (testes ofensivos fora de escopo).
- **RECOMENDAÇÃO (priorizada):** (1) nunca usar `aiox update` para trocar major/baseline — preferir git FF + manifest reconciliado, ou validar integridade logo após; (2) manter gateway MCP apenas em loopback e aprovar servers explicitamente; (3) evitar wrappers `claude-free/max` fora de repos confiáveis; (4) corrigir a tabela de versões suportadas na política (upstream) ou declarar localmente que 5.4.x é a linha suportada pelo AIO.
