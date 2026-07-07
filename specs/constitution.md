# Constitution — Plataforma de Eletromobilidade

> Este documento define os princípios inegociáveis do projeto e o workflow de desenvolvimento orientado a especificações (spec-driven). Toda decisão de processo, arquitetura ou código deve ser coerente com o que está aqui. Alterações a este documento exigem justificativa registrada no histórico do git.

**Documentos relacionados:**

- `planejamento_execucao_eletromobilidade_v2.md` — plano de entregas quinzenais acordado com o cliente (Fases 1–12).
- `docs/arquitetura.md` — visão da solução, diagramas e decisões de arquitetura (ADRs).
- `specs/README.md` — índice das specs e mapeamento spec ↔ fase quinzenal.

---

## 1. Princípios do projeto

1. **Spec antes de código.** Nenhuma funcionalidade começa a ser implementada sem uma `spec.md` aprovada. A spec é a fonte de verdade do *o quê*; o código é consequência.
2. **Entrega quinzenal é compromisso.** Cada fase do planejamento v2 termina com uma reunião de alinhamento. Os critérios de aceite da spec correspondente definem, sem ambiguidade, o que significa "fase concluída".
3. **Simplicidade operável por 1 dev.** Monolito modular no backend (NestJS), banco único multi-tenant (`tenant_id`), Docker Compose em dev. Complexidade só entra quando um requisito concreto a exigir — nunca por antecipação.
4. **Multi-tenant desde a fundação.** Todo dado de negócio pertence a um tenant. Scoping por middleware/guard é obrigatório em toda query; vazamento entre tenants é bug crítico.
5. **OCPP é o coração técnico.** A comunicação com estações segue OCPP 1.6J. Dev e testes usam simulador; o código não pode depender de hardware físico para funcionar.
6. **Tempo real é requisito de produto.** Dashboard do gestor e sessão de recarga do motorista refletem eventos OCPP via WebSocket — não polling.
7. **Integrações atrás de interfaces.** Serviços externos (pagamento/Asaas, push notifications) ficam atrás de interfaces próprias (`PaymentProvider` etc.), permitindo trocar o fornecedor sem tocar no domínio.
8. **Segurança por padrão.** JWT com refresh, papéis (admin, gestor, motorista) verificados no backend, segredos fora do repositório, entrada de usuário sempre validada.

## 2. Workflow spec-driven

O ciclo por funcionalidade/fase é sempre: **spec → design → tasks → código**.

```mermaid
flowchart LR
    Spec["spec.md<br/>(o quê + critérios de aceite)"] --> Design["design.md<br/>(como: contratos, entidades, fluxos)"]
    Design --> Tasks["tasks.md<br/>(tarefas pequenas e verificáveis)"]
    Tasks --> Codigo["Código + testes"]
    Codigo --> Reuniao["Reunião quinzenal<br/>(validação contra critérios de aceite)"]
    Reuniao -. feedback .-> Spec
```

### Regras do workflow

1. **Antes de cada fase quinzenal**, escreve-se ou revisa-se a `spec.md` da fase (requisitos como user stories + critérios de aceite no formato EARS) e o `design.md` (desenho técnico: contratos de API, entidades, fluxos).
2. **Spec aprovada vira `tasks.md`** — a quebra em tarefas pequenas, ordenadas e individualmente verificáveis. Só então começa o código.
3. **Os critérios de aceite da spec alimentam diretamente** o "fase concluída quando..." apresentado na reunião quinzenal com o cliente.
4. **Specs são escritas just-in-time**, uma ou duas fases à frente do desenvolvimento. Fases futuras ficam listadas no `specs/README.md` com status `pendente` — não se escreve spec detalhada para algo que ainda pode mudar.
5. **Mudança de escopo passa pela spec.** Se um requisito muda no meio de uma fase, atualiza-se primeiro a `spec.md` (com registro do impacto em prazo, conforme premissas do planejamento v2) e só depois o código.

### Estrutura de uma spec

Cada spec vive em `specs/NNN-nome-da-spec/` e usa os templates de `specs/templates/`:

| Arquivo | Conteúdo | Quando é escrito |
|---|---|---|
| `spec.md` | User stories, requisitos funcionais, critérios de aceite (EARS), fora de escopo | Antes da fase começar |
| `design.md` | Contratos de API, entidades/modelo de dados, fluxos, decisões técnicas locais | Quando a fase se aproxima |
| `tasks.md` | Quebra em tarefas pequenas, verificáveis, com dependências explícitas | Após aprovação da spec |

Critérios de aceite seguem o formato **EARS** (Easy Approach to Requirements Syntax): *"Quando \<gatilho\>, o sistema deve \<resposta\>"* / *"Enquanto \<estado\>, o sistema deve \<comportamento\>"*. Cada critério deve ser testável de forma binária — passa ou não passa.

## 3. Padrões de qualidade

### Código

- **TypeScript `strict` em todos os pacotes** (backend NestJS, painel Next.js, app Expo); `any` proibido.
- Módulos NestJS com responsabilidade única e fronteiras claras (`auth`, `stations`, `ocpp`, `sessions`, `billing`...), preparados para extração futura.
- Prisma como única camada de acesso ao PostgreSQL; migrations versionadas no repositório.
- Nomes descritivos, sem código morto, sem variáveis/imports não usados.
- Erros tratados explicitamente — exceções nunca são engolidas; respostas de erro da API seguem formato padronizado.

### Testes

- Toda regra de negócio central (autorização, scoping de tenant, ciclo de vida de sessão de recarga, balanceamento) coberta por testes automatizados.
- Fluxos OCPP validados contra o simulador em teste de integração antes de cada entrega quinzenal.
- Bug corrigido ganha teste de regressão.

### Convenções

- Idioma: documentação e mensagens voltadas ao cliente em **português**; código (identificadores) em inglês.
- Commits pequenos e descritivos referenciando a spec/tarefa (ex.: `feat(ocpp): boot notification handler [001]`).
- Branch por fase/spec; `main` sempre em estado entregável.
- Configuração via variáveis de ambiente; nenhum segredo commitado.

## 4. Definição de pronto (Definition of Done)

Uma tarefa só é considerada pronta quando:

1. Atende ao(s) critério(s) de aceite da spec vinculada.
2. Passa em lint, type-check e testes automatizados, sem warnings novos.
3. Respeita o scoping multi-tenant e as regras de permissão por papel.
4. Foi verificada de ponta a ponta no ambiente Docker local (incluindo simulador OCPP, quando aplicável).
5. Documentação afetada (spec, design, `docs/arquitetura.md`) foi atualizada se o comportamento divergiu do planejado.

Uma **fase quinzenal** só é considerada pronta quando todos os entregáveis da fase (planejamento v2) estão cobertos por critérios de aceite verificados e demonstráveis na reunião de alinhamento.
