# `aiox github` — inventário (e auditoria, GHCLI-001b)

Capacidade somente-leitura sobre o espólio GitHub da conta autenticada no `gh`.
Implementação: `bin/aiox-github.js` → `.aiox-core/core/github-audit/`.
Especificação completa: `docs/architecture/github-audit-cli-spec.md` · Story: `GHCLI-001`.

## Pré-requisitos

- [GitHub CLI](https://cli.github.com) instalado e autenticado:

```bash
gh auth login   # escopos recomendados: repo, read:org
gh auth status  # deve mostrar a conta ativa
```

## Uso

```bash
# Inventário da sua conta (todas as afiliações), md + json em ./docs/github
aiox github inventory

# Só JSON, diretório customizado, teto de 50 repos
aiox github inventory --format json --out ./relatorios/github --limit 50

# Inventário de uma organização específica
aiox github inventory --org <login-da-org>

# Via binário direto (equivalente)
node bin/aiox-github.js inventory --format md

# Auditoria completa (probes, alertas e achados classificados)
aiox github audit

# Auditoria profunda (check-runs de PRs, datas de branches, análise estática de workflows)
aiox github audit --deep --fail-on medium --out ./relatorios/github
```

Saída: `github-inventory-<AAAA-MM-DD>.md` (tabela + totais + observações) e
`github-inventory-<AAAA-MM-DD>.json` (documento completo da coleta), mais um
resumo no stdout com contagem, caminhos e rate limit restante.

## Exit codes

| Código | Significado |
|---:|---|
| 0 | Coleta completa (no `audit`: nenhum achado ≥ `--fail-on`) |
| 1 | `audit` com achado ≥ `--fail-on` (default `high`) |
| 2 | Uso inválido, `gh` ausente ou não autenticado |
| 3 | Falha de coleta (ex.: endpoint de repos indisponível) |

## Segurança

- Somente leitura: nenhum comando mutante é executado no GitHub.
- Nenhum valor de secret/variável é lido ou persistido: a auditoria coleta
  **somente nomes** (descartando valores na coleta) e redige campos secret-like
  e URLs de webhook com segmento tipo-token antes de escrever qualquer artefato.
- Os artefatos contêm metadados dos repositórios (contas de issues, linguagens,
  permissões) — trate o JSON como documento interno.

## Roadmap

- **GHCLI-001b (entregue nesta fatia):** `aiox github audit` com regras
  classificadas, `--deep`, `--fail-on` e redações — ver spec e story GHCLI-001.
