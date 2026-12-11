# Política de Segurança

## Reportando uma vulnerabilidade

Este repositório é privado e mantido por um único owner. Para reportar uma
vulnerabilidade, **não abra uma issue pública**. Contate o mantenedor pelo
perfil no GitHub (<https://github.com/wfjajara>) com:

- descrição do problema e impacto estimado;
- passos para reproduzir (comandos, arquivos, versões);
- se houver, logs ou provas de conceito (sem segredos reais — use valores fictícios).

Relatos serão avaliados pelo mantenedor em ordem de severidade. Não há SLA ou
programa de recompensas (bug bounty) associados a este repositório.

## Versões suportadas

| Versão | Suporte |
|---|---|
| branch `main` (HEAD) | ✅ correções de segurança |
| tags/releases antigas | ❌ (nenhuma release publicada até o momento) |

## Escopo de interesse

- exposição de segredos em código, workflows ou artefatos;
- abuso de tokens de Actions (`GITHUB_TOKEN`, secrets) em workflows;
- bypass de autenticação/autorização no installer e na CLI;
- execução remota de código via entradas não confiáveis (ex.: títulos de PR/issue).

## Fora de escopo

- comportamento esperado documentado (ex.: workflows que executam código de
  branches do próprio repositório);
- vulnerabilities em dependências de terceiros sem caminho demonstrável neste projeto
  (nessas, um aviso com a dependência/nome do advisory é suficiente).
