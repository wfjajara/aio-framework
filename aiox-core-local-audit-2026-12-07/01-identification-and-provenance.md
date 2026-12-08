# 01 — Identificação e Proveniência

**Base:** `C:\Users\WFJA\orca\aio-framework` · **Modo:** somente leitura (arquivos + git + API pública)

## Identidade do pacote

| Campo | Valor | Estado | Evidência |
|---|---|---|---|
| Nome oficial | Synkra AIOX — AI-Orchestrated System for Full Stack Development | CONFIRMADO | `package.json:2-4` |
| Pacote npm (release) | `@aiox-squads/core` | CONFIRMADO | `package.json:2` |
| Pacote interno | `@aiox-squads/core-internal` (não publicado isoladamente) | CONFIRMADO | `.aiox-core/package.json:2-4` |
| Wrapper legado | `aiox-core` (compat) | CONFIRMADO | `compat/aiox-core/package.json:2` |
| Origem upstream | `https://github.com/SynkraAI/aiox-core.git` | CONFIRMADO | `package.json:163-166`; remote `upstream` |
| Remote local de trabalho | `origin = https://github.com/wfjajara/aio-framework.git` | CONFIRMADO | `git remote -v` |
| Licença | MIT (+ copyright BMad/SynkraAI; marcas BMad **não** licenciadas) | CONFIRMADO | `LICENSE:1-33` |
| Derivação | Derivado do BMad Method, sem afiliação/endosso | CONFIRMADO | `LICENSE:6-9` |

## Versões — NÃO confundir release com pacotes internos

| Artefato | Baseline 5.4.0 (`70456b32`) | Estado local atual (HEAD) | Estado |
|---|---|---|---|
| Release `@aiox-squads/core` | 5.4.0 | **5.4.1** | DIVERGENTE (atualizado nesta sessão) |
| `@aiox-squads/core-internal` | 5.4.0 | **5.4.1** | DIVERGENTE (idem) |
| Wrapper `aiox-core` (compat) | 5.4.0 | **5.4.1** | DIVERGENTE (idem) |
| `@aiox-squads/installer` | 3.3.9 | 3.3.9 | CONFIRMADO (versão própria, independente) |
| `@aiox-squads/aiox-install` | 1.1.0 | 1.1.0 | CONFIRMADO (idem) |
| `@aiox-squads/aiox-pro-cli` | 0.2.2 | 0.2.2 | CONFIRMADO (idem) |
| `core-config.yaml` project.version | 2.1.0 | **5.4.1** (commit local) | DIVERGENTE |
| `framework-config.yaml` framework_version | 4.0.0 | **5.4.1** (commit local) | DIVERGENTE |
| `docs/ide-integration.md` | 4.2.11 | 4.2.11 (inalterado) | DIVERGENTE (ver `07`) |
| Contract file referenciado | `aiox-4.2.11.yaml` (citado) | só existe `aiox-4.0.4.yaml` | DIVERGENTE |
| `CHANGELOG.md` topo | 5.2.9 | 5.2.9 (inalterado) | DIVERGENTE (defasado) |

## Git / proveniência

| Item | Valor | Estado |
|---|---|---|
| Branch atual | `main` | CONFIRMADO |
| HEAD atual | `6af597de1f885319d8ff8bb33419dbb743b61095` | CONFIRMADO |
| Ancestral v5.4.0 | `70456b3203ba03d8e0724f22c78d6311f7ad5b85` (#829) | CONFIRMADO |
| Ancestral v5.4.1 | `4ef6530f` (#830) — também tag upstream `v5.4.1` | CONFIRMADO |
| Tags locais no HEAD | nenhuma (tags `v5.4.0`/`v5.4.1` existem no upstream) | CONFIRMADO |
| Remotes | `origin` (espelho local) + `upstream` (canônico, adicionado nesta sessão p/ FF) | CONFIRMADO |
| Working tree | limpo exceto 2 arquivos untracked do mapa mental (`mapa-mental-aiox.*`, fora do AIOX) | CONFIRMADO |
| Hash SHA256 `package.json` (raiz, HEAD) | `1B739B1F3516A1BA8343F5FAEF16B4A316A325F9E47E00F48B5566E4CC12B2A0` | CONFIRMADO |
| Hash SHA256 `.aiox-core/package.json` (HEAD) | `F7DE5907215C34B2A28AD1CE7C9CF6696E6EACEC15681902B9408CC062A27E1F` | CONFIRMADO |
| Hash SHA256 `LICENSE` | `90AC437C7BA457A027621D96D47E26D0E8D60F392BBA3588483DB365465854EC` | CONFIRMADO |
| Hash SHA256 `.aiox-core/install-manifest.yaml` (HEAD) | `466FF5C18BC1FBC23D2A237DD9F62B407EC0B78209CD0BF3E28BA504A429E683` | CONFIRMADO |

## Estrutura de diretórios (contagens CONFIRMADO por listagem)

```
aio-framework/
├── .aiox-core/      core/ (301 arq.) · development/ · infrastructure/ (189)
│                    constitution.md · core-config.yaml · framework-config.yaml
│                    project-config.yaml · install-manifest.yaml · data/ (IDS)
├── bin/ (14)        aiox.js · aiox-init · aiox-minimal · aiox-graph · aiox-delegate · aiox-ids
├── packages/        installer · aiox-install · aiox-pro-cli · gemini-aiox-extension
├── compat/aiox-core wrapper npm legado
├── squads/          claude-code-mastery (8 agentes) · _example
├── docs/ (1.337 .md no repo) · tests/ (465 arq.) · .github/workflows/ (20 arq.)
├── projeções IDE: .claude .codex .gemini .grok .cursor .antigravity .github .kimi
├── .opencode/       LOCAL (commit 6af597de) — AUSENTE no vanilla
└── pro/             submódulo privado — AUSENTE (0 arquivos, não inicializado)
```

## Integridade e completude documental

- **CONFIRMADO:** clone git íntegro nos dois estados (5.4.0 ancestral e HEAD) — `git status` limpo, histórico linear `70456b32 → 4ef6530f → 6af597de`.
- **DIVERGENTE:** metadados internos no baseline divergiam da release (configs 2.1.0/4.0.0, CHANGELOG 5.2.9, contrato IDE) — corrigido parcialmente no commit local `6af597de` (configs), **não** no CHANGELOG/contrato.
- **AUSENTE:** conteúdo Pro (`pro/`, 0 arquivos; `git submodule status` = `-191de3d…`).
- **NÃO VERIFICADO:** integridade criptográfica completa arquivo a arquivo contra o `install-manifest.yaml` (exigiria execução do validador — proibida nesta missão). Hashes acima são pontuais.

## Fatos × hipóteses × recomendações
- **FATO:** versões/hashes/estrutura acima, lidos dos arquivos e do git.
- **HIPÓTESE:** nenhuma necessária à identificação.
- **RECOMENDAÇÃO:** tratar `70456b32` como baseline imutável da auditoria e `6af597de` como divergência local documentada (nunca sobrescrever o histórico).
