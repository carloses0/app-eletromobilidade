# Spec 001 — Protótipo Visual

> **Fase:** Fase 01 · Protótipo Visual (Quinzena 1, dias 1–15)
> **Status:** em execução
> **Documentos:** [design.md](./design.md) · [tasks.md](./tasks.md)

## 1. Contexto e objetivo

Antes de qualquer código de produto, o cliente precisa validar visualmente o que será construído: as telas do painel de gestão (visão da empresa) e do app mobile (visão do motorista), e como se navega entre elas. Esta fase entrega wireframes navegáveis de todas as telas dos dois módulos, organizados em uma apresentação que permite ao cliente percorrer os fluxos completos de cada perfil e dar feedback antes do início do desenvolvimento.

O protótipo é low-fidelity proposital (wireframe): foca em estrutura, conteúdo e fluxo — não em identidade visual final, que será refinada nas fases de MVP.

## 2. User stories

- **US-1:** Como gestor de um estabelecimento, quero visualizar todas as telas do painel de gestão para validar se a estrutura atende à operação do meu negócio.
- **US-2:** Como motorista de veículo elétrico, quero visualizar as telas do app mobile para validar se o fluxo de encontrar uma estação e recarregar é claro.
- **US-3:** Como cliente do projeto, quero navegar pelo protótipo clicando entre as telas para entender o fluxo completo de cada perfil sem precisar de explicação técnica.
- **US-4:** Como desenvolvedor, quero que cada tela do wireframe corresponda a uma funcionalidade do checklist do planejamento, para garantir cobertura total do escopo.

## 3. Requisitos funcionais

- **RF-1:** O protótipo deve conter wireframes de todas as telas do painel de gestão: login, dashboard, estações (lista, detalhe e cadastro), clientes, usuários, tarifas, balanceamento de carga, relatórios, faturamento e alertas.
- **RF-2:** O protótipo deve conter wireframes de todas as telas do app mobile: onboarding/login, cadastro, mapa de estações, detalhe da estação, leitura de QR Code, sessão de recarga em tempo real, histórico, extrato, notificações e perfil.
- **RF-3:** A navegação entre telas deve ser clicável, refletindo o fluxo real previsto para cada perfil (gestor e motorista).
- **RF-4:** Deve existir uma página inicial de apresentação que contextualize o protótipo e dê acesso aos dois módulos.
- **RF-5:** O protótipo deve abrir em navegador, sem instalação de ferramentas ou dependências.
- **RF-6:** As telas do app mobile devem ser apresentadas em moldura de smartphone; as do painel, em layout desktop.

## 4. Critérios de aceite (EARS)

- **CA-1:** Quando o cliente abrir `prototipo/index.html` em um navegador, o sistema deve exibir a página de apresentação com acesso aos módulos "Painel de Gestão" e "App Mobile".
- **CA-2:** Quando o cliente navegar pelo módulo do painel de gestão, o sistema deve permitir alcançar todas as telas do RF-1 por cliques, partindo da tela de login.
- **CA-3:** Quando o cliente navegar pelo módulo do app mobile, o sistema deve permitir alcançar todas as telas do RF-2 por cliques, partindo do onboarding.
- **CA-4:** Quando o cliente estiver em qualquer tela do protótipo, o sistema deve indicar em qual tela ele está e oferecer caminho de volta (menu ou navegação).
- **CA-5:** Enquanto o protótipo estiver aberto, o sistema deve funcionar de forma totalmente estática (sem backend, sem rede), permitindo apresentação offline.
- **CA-6:** Quando a fase for apresentada na reunião quinzenal, cada funcionalidade do checklist do planejamento v2 relacionada a telas deve ter pelo menos um wireframe correspondente.

## 5. Fora de escopo

- Identidade visual final (cores de marca, tipografia definitiva, logo).
- Qualquer lógica de backend, autenticação real ou dados reais.
- Responsividade completa do painel web (o wireframe é desktop-first).
- Microinterações e animações.
- Telas da Fase 2 do produto (roaming, LATAM, hardware próprio).

## 6. Dependências e premissas

- Feedback do cliente na reunião de fim da quinzena 1 alimenta a rodada de ajustes (entregável 4 da fase).
- Nomes de tarifas, campos de cadastro e regras exibidas nas telas são propostas ilustrativas — as regras de negócio definitivas serão validadas nas fases correspondentes, conforme premissas do planejamento v2.
