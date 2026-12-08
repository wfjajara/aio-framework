# Mapa Mental — Arquitetura AIOX Core v5.4.1

> AIOX = método + runtime declarativo executado pelo LLM do host (não é um engine autônomo).

## Versão interativa (Mermaid Mindmap)

```mermaid
mindmap
  root((AIOX CORE v5.4.1 MIT))
    GOVERNANCA
      Constitution v1.1.0
        CLI First
        Agent Authority devops exclusivo
        Story-Driven
        No Invention
        Quality First
        Absolute Imports
        Squad-First Portability
        Model Governance budget XII
      Boundary L1 a L4
      Config framework project local
    EQUIPE 12 agentes
      Planejamento
        analyst Atlas
        pm Morgan
        architect Aria
      Execucao
        sm River
        po Pax
        dev Dex
        qa Quinn
      Suporte
        data-engineer Dara
        ux Uma
      Comando
        master Orion orquestra
        devops Gage push PR release
        squad-creator Craft
    PROCESSO
      analyst brief
      pm PRD epico
      architect design
      sm cria story
      po valida story
      dev implementa
      qa gate PASS FAIL
      devops publica
      SDC uma story
      WAVE N stories paralelo
      QA-LOOP revisao
      SPEC-PIPELINE requisitos
    ARTEFATOS
      219 tasks executaveis
      14 workflows YAML
      templates prd story arquitetura
      checklists validacao
      KB base conhecimento
      Memoria por agente
      Synapse contexto
      IDS 846 entidades
      Graph dashboard dependencias
    MAQUINA
      core runtime JS
        sdc wave orchestration
        synapse memory mcp
        permissions dispatch
        resilience doctor health
      infrastructure
        ide-sync geradores
        validadores parity agents
        schemas contracts
      bin CLI
        aiox init update doctor
        sdc wave delegate graph ids
      packages
        installer wizard
        aiox-install NPX
        pro-cli licenca
        gemini extension
    HOSTS projecoes
      completos com hooks
        Claude Code
        Gemini CLI
        Grok Build
      limitados
        Codex CLI
        Cursor
        GitHub Copilot
        AntiGravity
      caminho atual
        Orca OpenCode opencode.json
    INTEGRACOES
      LLMs multiplos provedores
      MCP Gateway porta 8080
        context7
        desktop-commander
        playwright
        exa opcional
      GitHub gh Actions release
      CodeRabbit WSL opcional
      Delegate externo Codex
      Pro licenca fora de escopo
    SQUADS
      squads fonte da verdade
      claude-code-mastery 8 agentes
      squad-creator cria e valida
      sync ide projeta por host
```

## Versão texto (árvore)

```text
AIOX CORE
├── 1. GOVERNANÇA ── Constitution (I CLI First · II Agent Authority ·
│   III Story-Driven · IV No Invention · V Quality First ·
│   VI Absolute Imports · XI Squad-First · XII Model Governance)
│   + Boundary L1–L4 + config framework→project→local
├── 2. EQUIPE ── 12 agentes
│   ├── Planejamento: analyst/Atlas · pm/Morgan · architect/Aria
│   ├── Execução: sm/River → po/Pax → dev/Dex → qa/Quinn
│   ├── Suporte: data-engineer/Dara · ux/Uma
│   └── Comando: master/Orion · devops/Gage · squad-creator/Craft
├── 3. PROCESSO ── brief→PRD→design→story→valida→implementa→gate→push
│   └── SDC (1 story) · WAVE (N paralelas) · QA-LOOP · SPEC-PIPELINE
├── 4. ARTEFATOS ── 219 tasks · 14 workflows · templates · checklists
│   └── KB · memória · Synapse · IDS (846 entidades) · graph
├── 5. MÁQUINA ── core/ (runtime JS) · infrastructure/ (sync/validadores)
│   └── bin/ (CLI) · packages/ (installer, NPX, pro-cli, gemini)
├── 6. HOSTS ── Claude/Gemini/Grok (hooks) · Codex/Cursor/Copilot/
│   AntiGravity (limitados) · Orca→OpenCode (nosso caminho)
├── 7. INTEGRAÇÕES ── LLMs · MCP :8080 · GitHub · CodeRabbit · delegate
└── 8. SQUADS ── squads/ (SOT) · claude-code-mastery · sync por host
```

## Mnemônico G-E-P-A-M-H-I-S

| Letra | Ramo | Pergunta |
|---|---|---|
| **G** | Governança | Quais são as regras? |
| **E** | Equipe | Quem faz? |
| **P** | Processo | Em que ordem? |
| **A** | Artefatos | Com o quê? |
| **M** | Máquina | Onde roda o código? |
| **H** | Hosts | Em qual IDE/CLI? |
| **I** | Integrações | O que conecta lá fora? |
| **S** | Squads | Como expande? |

> 🧭 Governança manda → 👥 Equipe pensa e executa → 🔄 Processo ordena → 🧱 Artefatos alimentam → ⚙️ Máquina roda → 🎮 Hosts hospedam → 🔌 Integrações conectam → 🧬 Squads expandem.
