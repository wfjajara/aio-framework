# AIOX runtime — aio-framework (fonte L1)

- **Papel deste repo**: e a **fonte** do framework (`@aiox-squads/core` 5.4.1;
  o `files[]` do npm publica `.aiox-core/` inteiro). Diferente dos repos
  consumidores, que vendorizam um snapshot, aqui `.aiox-core/` e codigo-fonte
  do produto — alteracoes propagam para todos os consumidores via release/sync.
- **Layout** (conferido em 2026-12-13; 3.027 arquivos versionados):
  - `.aiox-core/` — `cli/`, `core/`, `development/`, `infrastructure/`,
    `schemas/`, `manifests/`, `hooks/`, `governance/`, `quality/`, `scripts/`,
    `utils/`, `presets/`, `product/`, `monitor/`, `elicitation/`,
    `workflow-intelligence/`, `docs/`, dados (`data/`), `constitution.md`,
    `core-config.yaml`, `framework-config.yaml`, `install-manifest.yaml`,
    entrypoints `index.js` / `index.esm.js`.
  - `bin/` — CLI publicada: `aiox.js` (principal), `aiox-init.js`,
    `aiox-graph.js`, `aiox-delegate.js`, `aiox-github.js`, `aiox-ids.js`,
    `aiox-minimal.js` (+ `modules/`, `utils/`).
  - `packages/` — `installer/` (instalador/file-hasher), `aiox-install/`
    (jest proprio), `aiox-pro-cli/`, `gemini-aiox-extension/`.
  - `tests/` — mapa suite->runner em `tests/README.md`.
- **Blast radius**: mudanca em `.aiox-core/` daqui vira snapshot nos
  consumidores. Antes de release: gates de `docs/operations/verification.md`
  (incl. `validate:manifest` + smoke em clone consumidor piloto via
  `test:e2e:installed-skills`).
- **Consumo**: projetos instalam/atualizam o runtime **somente** pela CLI
  oficial (`bin/aiox.js init/update`, cwd no repo consumidor) — nunca copiar
  `.aiox-core/` a mao nos consumidores.
- **Fronteira**: decisoes de identidade canonica (fork privada vs upstream
  publica), billing/plano e piso de Node permanecem no backlog do repo —
  nao decididas por esta pagina.
