# Arquitetura — Plataforma de Eletromobilidade

> Visão da solução e decisões de arquitetura (ADRs). Documento vivo: evolui conforme as fases avançam. Princípios inegociáveis em [`specs/constitution.md`](../specs/constitution.md).

## 1. Visão geral

```mermaid
flowchart TB
    subgraph Clientes
        App["App Mobile (Expo / React Native)<br/>Motorista"]
        Painel["Painel Web (Next.js)<br/>Gestor / Admin"]
    end

    subgraph Backend["Backend — Monolito modular (NestJS)"]
        API["API REST + WebSocket"]
        Auth["auth (JWT + refresh, papéis)"]
        Stations["stations"]
        Sessions["sessions"]
        OCPP["ocpp (OCPP 1.6J via WebSocket)"]
        Billing["billing (PaymentProvider)"]
        Balance["load-balancing (Smart Charging)"]
    end

    DB[("PostgreSQL<br/>multi-tenant (tenant_id)")]
    Estacoes["Estações de recarga<br/>(dev: simulador OCPP)"]
    Pagamento["Gateway de pagamento<br/>(Asaas — PIX/cartão)"]
    Push["Push notifications"]

    App -->|REST + WS| API
    Painel -->|REST + WS| API
    OCPP <-->|OCPP 1.6J / WS| Estacoes
    Backend --> DB
    Billing -->|interface| Pagamento
    Backend -->|interface| Push
```

## 2. Stack

| Camada | Tecnologia | Observação |
|---|---|---|
| Backend | NestJS (TypeScript strict) | Monolito modular; módulos com fronteiras claras |
| Banco | PostgreSQL + Prisma | Banco único, multi-tenant por `tenant_id`; migrations versionadas |
| Painel web | Next.js (TypeScript strict) | Visão gestor/admin |
| App mobile | Expo / React Native (TypeScript strict) | iOS e Android |
| Estilização | Tailwind CSS + tokens compartilhados | shadcn/ui (web) · NativeWind (mobile) — ver ADR-006 |
| Comunicação com estações | OCPP 1.6J sobre WebSocket | Dev/testes com simulador |
| Tempo real (UI) | WebSocket | Dashboard e sessão de recarga; sem polling |
| Infra dev | Docker Compose | Backend + banco + simulador |
| Pagamentos | Asaas atrás de `PaymentProvider` | Fornecedor trocável sem tocar no domínio |

## 3. Decisões de arquitetura (ADRs)

### ADR-001 — Monolito modular NestJS

**Contexto:** 1 dev + IA, 12h/semana, entregas quinzenais.
**Decisão:** um único serviço NestJS com módulos de responsabilidade única (`auth`, `tenants`, `stations`, `ocpp`, `sessions`, `tariffs`, `load-balancing`, `billing`, `reports`, `notifications`), preparados para extração futura.
**Consequência:** operação simples (um deploy, um banco), refactoring barato; escala vertical até que um requisito concreto exija separação.

### ADR-002 — Multi-tenant por `tenant_id` em banco único

**Contexto:** a plataforma atende múltiplos estabelecimentos (condomínios, hotéis, frotas...).
**Decisão:** todas as tabelas de negócio carregam `tenant_id`; scoping obrigatório via middleware/guard em toda query.
**Consequência:** custo operacional mínimo; vazamento entre tenants é bug crítico e as regras de scoping são cobertas por testes automatizados.

### ADR-003 — OCPP 1.6J com simulador em dev

**Contexto:** comunicação com hardware heterogêneo de estações; hardware físico pode não estar disponível.
**Decisão:** o backend implementa OCPP 1.6J (JSON sobre WebSocket) como Central System; desenvolvimento e testes de integração rodam contra simulador no Docker Compose.
**Consequência:** o código nunca depende de hardware físico; validação real com estação é desejável, não bloqueante.

### ADR-004 — Tempo real via WebSocket, não polling

**Contexto:** dashboard do gestor e sessão do motorista precisam refletir eventos OCPP imediatamente.
**Decisão:** eventos OCPP relevantes são propagados aos clientes via WebSocket (gateway NestJS).
**Consequência:** UX de tempo real como requisito de produto; polling é considerado regressão.

### ADR-005 — Integrações atrás de interfaces próprias

**Contexto:** gateway de pagamento e push notifications são fornecedores externos sujeitos a troca.
**Decisão:** o domínio depende de interfaces (`PaymentProvider`, `PushProvider`); implementações concretas (Asaas etc.) vivem em adapters.
**Consequência:** troca de fornecedor sem tocar no domínio; testes usam fakes das interfaces.

### ADR-006 — Tailwind CSS + shadcn/ui + NativeWind + tokens compartilhados

**Contexto:** o produto tem duas superfícies de UI (painel Next.js e app Expo) que precisam de identidade visual consistente. A Fase 01 validou fluxos e semântica de status nos wireframes; a identidade visual final precisa ser definida antes do MVP (Fases 04 e 06). É necessário escolher um framework de estilização moderno, com boa DX para 1 dev, suporte a dark mode e componentes acessíveis.

**Alternativas consideradas:**

| Opção | Prós | Contras |
|---|---|---|
| **Tailwind + shadcn/ui + NativeWind** (escolhida) | Ecossistema maduro; shadcn/ui copiável e acessível (Radix); NativeWind compartilha classes Tailwind no mobile; tokens via preset | Dois conjuntos de componentes (web ≠ RN); NativeWind exige Tailwind v3 |
| Tamagui | Componentes 100% compartilhados web/mobile | Curva de aprendizado alta; ecossistema menor; overhead para 1 dev |
| CSS Modules (web) + StyleSheet (mobile) | Simples, sem dependência | Sem tokens compartilhados nativos; duplicação de estilos; sem design system unificado |

**Decisão:**

1. Pacote `packages/design-tokens` como fonte única de verdade (`tokens.json`, `css/variables.css`, `tailwind.preset.js`).
2. **Painel (Next.js):** Tailwind CSS + shadcn/ui, consumindo tokens via preset e CSS variables.
3. **App (Expo):** NativeWind v4, consumindo o mesmo preset Tailwind.
4. **Tipografia:** Inter; **ícones:** Lucide (mesmo set em web e mobile).
5. **Dark mode:** tokens light/dark desde o início; ativação via classe `.dark` (web) e `colorScheme` (mobile).

**Consequência:** web e mobile compartilham paleta, tipografia, espaçamento e semântica de status. Componentes são implementados separadamente (shadcn/ui no web, espelhando variantes no mobile), mas seguem o mesmo inventário documentado em `docs/design-system.md`. O preset é compatível com Tailwind v3 (NativeWind) e facilita migração do painel para v4 no futuro.

## 4. Estrutura de repositório (alvo)

Monorepo a partir da Fase 02:

```
app_eletromobilidade/
├── prototipo/          # Fase 01 — wireframes estáticos + design system preview
├── packages/
│   └── design-tokens/  # Tokens compartilhados (Tailwind preset + CSS variables)
├── backend/            # NestJS + Prisma
├── painel/             # Next.js
├── mobile/             # Expo
├── docker-compose.yml  # banco + backend + simulador OCPP
├── docs/
└── specs/
```

## 5. Histórico

| Data | Mudança |
|---|---|
| 2026-07-07 | Versão inicial: visão geral, stack e ADRs 001–005 (Fase 01) |
| 2026-07-07 | ADR-006: stack de estilização (Tailwind + shadcn/ui + NativeWind); pacote `packages/design-tokens`; `docs/design-system.md` |
