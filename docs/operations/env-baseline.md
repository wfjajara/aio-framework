# Environment baseline - aio-framework

Fonte unica de ambiente DERIVADA (censo 2026-12-12). O `.env.example` raiz
aponta para ca conceitualmente; nenhuma chave foi adicionada/removida nesta
onda (apenas EOL renormalizado).

## Realidade medida

- `.env.example` raiz: **18 chaves** (template de provider).
- Codigo proprio (`bin/`, `packages/`, `scripts/`, `.aiox-core/**/*.js`):
  **85 nomes unicos `process.env.*`** - a maioria interna AIOX nao
  documentada no example.
- So ~4 chaves do example aparecem no codigo core (`OPENAI_API_KEY`,
  `GITHUB_TOKEN`, `NODE_ENV` e afins). O resto do example e superficie de
  integracao/template, nao contrato de runtime.

Reproduzir o censo:

```bash
git grep -h -o 'process\.env\.[A-Z_][A-Z0-9_]*' -- bin packages scripts .aiox-core | sort -u | wc -l
git grep -w -l '<CHAVE>' -- ':!.env.example'
```

## As 18 chaves do template

| Grupo | Chaves |
|---|---|
| Provider/LLM (template) | `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `EXA_API_KEY`, `CONTEXT7_API_KEY` |
| Backend/templates | `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CLICKUP_API_KEY`, `N8N_API_KEY`, `N8N_WEBHOOK_URL`, `RAILWAY_TOKEN`, `VERCEL_TOKEN`, `SENTRY_DSN` |
| Runtime/tooling | `GITHUB_TOKEN`, `NODE_ENV`, `AIOX_VERSION` |

Achados do censo:

- **Zero uso fora do template**: `CONTEXT7_API_KEY`, `SENTRY_DSN`,
  `N8N_WEBHOOK_URL` so aparecem em `.env.example` e em
  `packages/installer/src/config/templates/env-template.js`.
- **Mismatch confirmado**: o example declara `CLICKUP_API_KEY`; o codigo le
  `CLICKUP_API_TOKEN`.
- **Dupla fonte manual**: `.env.example` e o template do installer sao
  sincronizados a mao - drift garantido. Gerar um a partir do outro e
  decisao do CEO (o template shippa no pacote publicado).

## Runtime real (85 vars, grupos)

| Grupo | Exemplos |
|---|---|
| AIOX internos | `AIOX_DEBUG`, `AIOX_PROJECT_ROOT`, `AIOX_CORE_PACKAGE_ROOT`, `AIOX_HUB_ROOT`, `AIOX_CURRENT_AGENT`, `AIOX_NON_INTERACTIVE`, `AIOX_INLINE_MODE`, `AIOX_INSTALL_DRY_RUN/FORCE/QUIET`, `AIOX_PRO_KEY/EMAIL/PASSWORD/ARTIFACT_VERSION`, `AIOX_LICENSE_API_URL`, `AIOX_ENTERPRISE_*`, `AIOX_MODEL_BUDGET_CEILING_USD`, `AIOX_PIPELINE_TIMEOUT`, `AIOX_E2E_*`, `IDS_FORCE` |
| IDE/CI ambiente | `CLAUDE_PROJECT_DIR`, `GEMINI_*`, `CODEX_HOME`, `CODEX_*_SKILLS_DIR`, `GROK_WORKSPACE_ROOT`, `CI`, `GITHUB_ACTIONS` |
| Integracoes (codigo) | `OPENAI_API_KEY`, `GITHUB_TOKEN`, `CLICKUP_API_TOKEN` (≠ example) |

## Runtime por superficie

| Superficie | Runtime |
|---|---|
| Este repo (dev/CI) | Node 20 fixado no CI (`actions/setup-node`); engines declaram `>=18`/`npm>=9`; local observado v26 - piso pendente de decisao (sem `.nvmrc`) |
| Pacote publicado | `@aiox-squads/core@5.4.1` via npm; consumer instala com `npx aiox-core@latest install` (sem `@latest` automatico nos irmaos pinados) |
| Submodule `pro/` | Nao inicializado localmente (esperado); integracoes pro/license nao rodam em clone fresco |

## Arquivos locais

- `.env` - local, gitignored (`.env.*` generico + `!.env.example` desde
  2026-12-12). Nunca versionado: `git ls-files` = 0 `.env` rastreados.
- `.env.example` - template anotado; valores sao placeholders do vendor,
  nunca credenciais reais.
