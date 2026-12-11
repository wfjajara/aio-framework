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
```

Saída: `github-inventory-<AAAA-MM-DD>.md` (tabela + totais + observações) e
`github-inventory-<AAAA-MM-DD>.json` (documento completo da coleta), mais um
resumo no stdout com contagem, caminhos e rate limit restante.

## Exit codes

| Código | Significado |
|---:|---|
| 0 | Coleta completa |
| 2 | Uso inválido, `gh` ausente ou não autenticado |
| 3 | Falha de coleta (ex.: endpoint de repos indisponível) |

## Segurança

- Somente leitura: nenhum comando mutante é executado no GitHub.
- Nenhum valor de secret/variável é lido (nesta fatia, nem os nomes são coletados);
  webhooks/segredos são escopo da fatia de auditoria (GHCLI-001b) com redações obrigatórias.
- Os artefatos contêm metadados dos repositórios (contas de issues, linguagens,
  permissões) — trate o JSON como documento interno.

## Roadmap

- **GHCLI-001b:** `aiox github audit` (regras/achados classificados, `--deep`,
  `--fail-on`) — ver spec.
