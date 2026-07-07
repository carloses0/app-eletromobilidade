# Índice de Specs — Plataforma de Eletromobilidade

> Mapeamento spec ↔ fase quinzenal do [planejamento v2](../planejamento_execucao_eletromobilidade_v2.md). Specs são escritas just-in-time, uma ou duas fases à frente do desenvolvimento (ver [constitution.md](./constitution.md)).

## Status possíveis

| Status | Significado |
|---|---|
| `pendente` | Fase futura; spec ainda não escrita |
| `em escrita` | Spec sendo redigida/revisada |
| `aprovada` | Spec aprovada; tasks podem começar |
| `em execução` | Tarefas da spec em andamento |
| `entregue` | Critérios de aceite validados na reunião quinzenal |

## Specs

| Spec | Fase (planejamento v2) | Quinzena | Status |
|---|---|---|---|
| [001-prototipo-visual](./001-prototipo-visual/spec.md) | Fase 01 · Protótipo Visual | 1 (dias 1–15) | em execução |
| 002-poc-ocpp-backend | Fase 02 · POC Técnica (OCPP + Backend) | 2 (dias 16–30) | pendente |
| 003-autenticacao-base | Fase 03 · Autenticação e Base do Sistema | 3 (dias 31–45) | pendente |
| 004-gestao-parte-1 | Fase 04 · MVP Software de Gestão (Parte 1) | 4 (dias 46–60) | pendente |
| 005-gestao-parte-2 | Fase 05 · MVP Software de Gestão (Parte 2) | 5 (dias 61–75) | pendente |
| 006-app-mobile-parte-1 | Fase 06 · MVP App Mobile (Parte 1) | 6 (dias 76–90) | pendente |
| 007-app-mobile-parte-2 | Fase 07 · MVP App Mobile (Parte 2) | 7 (dias 91–105) | pendente |
| 008-funcionalidades-avancadas | Fase 08 · Funcionalidades Avançadas | 8 (dias 106–120) | pendente |
| 009-integracoes-pagamentos | Fase 09 · Integrações e Pagamentos | 9 (dias 121–135) | pendente |
| 010-testes-integrados | Fase 10 · Testes Integrados e Ajustes | 10 (dias 136–150) | pendente |
| 011-deploy-monitoramento | Fase 11 · Deploy e Monitoramento | 11 (dias 151–165) | pendente |
| 012-go-live | Fase 12 · Go-Live e Estabilização | 12 (dias 166–180) | pendente |

## Templates

Os templates para novas specs estão em [`templates/`](./templates/):

- [`spec-template.md`](./templates/spec-template.md) — user stories, requisitos, critérios de aceite (EARS)
- [`design-template.md`](./templates/design-template.md) — contratos, entidades, fluxos, decisões técnicas
- [`tasks-template.md`](./templates/tasks-template.md) — quebra em tarefas verificáveis
