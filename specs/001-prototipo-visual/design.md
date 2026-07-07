# Design 001 — Protótipo Visual

> **Spec:** [spec.md](./spec.md)

## 1. Visão geral da solução

O protótipo é um site estático em HTML + CSS puro (sem build, sem framework), versionado no repositório em `prototipo/`. Cada tela é um arquivo `.html`; a navegação é feita com links entre arquivos. Um único arquivo `wireframe.css` define a linguagem visual de wireframe (tons de cinza, tipografia de sistema, blocos e placeholders) e os componentes compartilhados (sidebar do painel, moldura de celular, cards, tabelas, badges de status).

Justificativa: HTML estático atende os critérios CA-1 e CA-5 (abre em navegador, funciona offline), é fácil de ajustar após feedback e vira referência direta de estrutura de telas para as fases de MVP (Next.js e Expo).

## 2. Estrutura de arquivos

```
prototipo/
├── index.html                  # Apresentação + acesso aos módulos
├── wireframe.css               # Estilo compartilhado dos wireframes
├── painel/                     # Painel de gestão (desktop)
│   ├── login.html
│   ├── dashboard.html
│   ├── estacoes.html           # Lista de estações
│   ├── estacao-detalhe.html    # Detalhe + status dos conectores
│   ├── estacao-nova.html       # Cadastro/configuração de estação
│   ├── clientes.html           # Gestão de clientes (multi-tenant)
│   ├── usuarios.html           # Usuários autorizados por cliente
│   ├── tarifas.html            # Tarifas por kWh / tempo
│   ├── balanceamento.html      # Balanceamento de carga digital
│   ├── relatorios.html         # Consumo por cliente/estação
│   ├── faturamento.html        # Faturas e cobranças
│   └── alertas.html            # Falhas e manutenção
└── app/                        # App mobile (moldura de smartphone)
    ├── onboarding.html
    ├── login.html
    ├── cadastro.html
    ├── mapa.html               # Mapa de estações + status
    ├── estacao.html            # Detalhe: plug, potência, tarifa
    ├── qrcode.html             # Leitura de QR Code
    ├── sessao.html             # Sessão de recarga em tempo real
    ├── historico.html          # Histórico de recargas
    ├── extrato.html            # Extrato de valores
    ├── notificacoes.html
    └── perfil.html
```

## 3. Fluxos de navegação

### Painel de gestão (gestor)

```mermaid
flowchart LR
    Login --> Dashboard
    Dashboard --> Estacoes[Estações]
    Estacoes --> Detalhe[Detalhe da estação]
    Estacoes --> Nova[Nova estação]
    Dashboard --> Clientes --> Usuarios[Usuários]
    Dashboard --> Tarifas
    Dashboard --> Balanceamento
    Dashboard --> Relatorios[Relatórios]
    Dashboard --> Faturamento
    Dashboard --> Alertas
```

Todas as telas internas compartilham uma sidebar fixa com os itens: Dashboard, Estações, Clientes, Usuários, Tarifas, Balanceamento, Relatórios, Faturamento, Alertas. A sidebar marca a tela ativa (CA-4).

### App mobile (motorista)

```mermaid
flowchart LR
    Onboarding --> Login --> Mapa
    Onboarding --> Cadastro --> Mapa
    Mapa --> Estacao[Detalhe da estação] --> QR[QR Code] --> Sessao[Sessão em tempo real]
    Sessao --> Historico[Histórico]
    Mapa --> Perfil
    Perfil --> Extrato & Notificacoes[Notificações]
    Historico --> Extrato
```

Telas pós-login compartilham uma tab bar inferior: Mapa, Histórico, Notificações, Perfil (CA-4).

## 4. Linguagem visual do wireframe

- Paleta em tons de cinza (`#f5f5f5` fundo, `#d4d4d4` bordas, `#404040` texto) com **um** tom de destaque (`#16a34a`, verde) usado apenas para estados "disponível/carregando" — antecipa a semântica de status sem definir identidade visual.
- Placeholders explícitos: mapas, gráficos e fotos representados por blocos hachurados com rótulo (ex.: "[ MAPA ]").
- Status das estações padronizado nos dois módulos: `Disponível` (verde), `Carregando` (azul), `Offline` (cinza), `Falha` (vermelho).
- Moldura de smartphone (375×720) para o app; layout desktop com sidebar de 220px para o painel.

## 5. Decisões técnicas locais

| Decisão | Alternativas consideradas | Justificativa |
|---|---|---|
| HTML/CSS estático puro | Figma; app React de protótipo | Sem dependência de conta/ferramenta externa, abre offline (CA-5), versionável em git, ajuste rápido pós-feedback |
| Uma página por tela + links | SPA com roteamento JS | Simplicidade máxima; URL espelha a tela, facilita referenciar telas na reunião |
| CSS único compartilhado | CSS por página | Consistência entre telas e ajuste global barato |
| Dados fictícios plausíveis (condomínio como caso-guia) | Lorem ipsum | Torna a validação com o cliente mais concreta; condomínio é o primeiro segmento prioritário |
