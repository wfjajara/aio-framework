# Rotina de manutencao — aio-framework

> Criada em 2026-12-13, derivada de
> `aio-setup-playbook/aiox/aio-framework-maintenance-routine.md` — a **fonte
> canonica** do padrao para este repo-fonte L1. Este arquivo e o espelho
> operacional local; em divergencia, o playbook vence. Mandato geral:
> `aio-setup-playbook/aiox/repo-maintenance-agent.md`; padrao estrutural:
> `repo-structure-standard.md` (mesmo diretorio do playbook).

## Rotina diaria (bot repo-maintainer, um repo por vez)

1. **Inspecao**: `git status -sb` + `git fetch --dry-run`; conferir default
   remoto (`main`). `gh` **sempre** com `-R wfjajara/aio-framework` (bare
   resolve a upstream publica errada). Listar PRs/branches dependabot e runs
   recentes — registrar o status **observado**, nunca o esperado. Segredos:
   `.env` ignorado, nunca imprimir valores.
2. **Verificacao leve (diaria)**: links locais dos docs tocados (existencia
   em disco), `git check-ignore` de paths sinteticos de credencial, parse
   YAML de `.github/` alterado, `npm audit` counts-only (raiz +
   health-dashboard). Suite completa (`test:ci`/`lint`/`typecheck`) somente
   em ciclos de story/dev com o Node do CI, registrando a saida — verde
   local nao substitui suite completa (jest ignora paths por divida).
3. **Auditoria de padrao**: `docs/operations/backlog.md` continua sendo a
   fonte das decisoes CEO; pendencia nova entra classificada;
   `docs/reports/` e evidencia datada (nao reescrever); snapshots datados
   permanecem intocados.
4. **Correcao segura**: docs/links/indices, `.gitignore` aditivo,
   `dependabot.yml`, audit fix nao-breaking lockfile-only (commit proprio,
   separado). Exigem ciclo proprio + decisao: runtime `.aiox-core/`,
   workflows (SHA pin/`persist-credentials` so com CI vivo), `.gitignore`
   de arvores rastreadas, piso Node/`.nvmrc`, single-source de env,
   identidade canonica.
5. **Nunca na rotina**: editar projecoes IDE geradas a mao (fonte =
   `.aiox-core/development/agents/` + `sync:ide`); mudar runtime sem
   `validate:manifest` + smoke em clone consumidor piloto; afirmar CI verde
   sem run observada; deletar branches/PRs dependabot sem triagem;
   inicializar o submodule `pro/` como efeito colateral; tocar tags de
   preservacao ou snapshots datados.
6. **Registro e sync**: atualizar `docs/operations/backlog.md` do repo,
   relatorio diario em `reports/daily/` do playbook, commit/push do validado
   e conferencia `0/0` (`git rev-list --left-right --count HEAD...origin/main`).

## Estado em 2026-12-13 (contexto, nao decisao)

- Fork `wfjajara/aiox-core`: CI verde observada (runs em
  `docs/operations/verification.md`). Upstream `SynkraAI/aiox-core`: correcao
  via PR #875, aguardando revisao/merge de mantenedor.
- Decisoes CEO em aberto (backlog): identidade canonica, billing/plano,
  piso Node, gate unico vs fragmentado, single-source de `.env.example`.
