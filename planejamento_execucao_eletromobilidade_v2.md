# Documento de Planejamento — Plataforma de Eletromobilidade

**Gestão Multi-Segmento de Estações de Recarga**

---

## 1. O Que é o Projeto

A Plataforma de Eletromobilidade é um software B2B de gestão de estações de recarga para veículos elétricos, desenvolvido para ser vendido a diferentes tipos de estabelecimentos que desejam oferecer ou gerenciar recarga elétrica em suas instalações.

O produto é composto por dois módulos principais:

| Módulo | Público |
|---|---|
| **App Mobile** | Visão do Motorista |
| **Painel Web** | Software de Gestão — Visão da Empresa |

---

## 2. Desafios

Com o crescimento acelerado da frota de veículos elétricos no Brasil, estabelecimentos de diferentes segmentos enfrentam os mesmos problemas:

- Não há controle sobre quem usa as estações de recarga e por quanto tempo.
- Não existe forma eficiente de cobrar pelo consumo de energia por usuário ou unidade.
- A gestão manual de estações é inviável à medida que o número de pontos de recarga cresce.
- Usuários não sabem quais estações estão disponíveis antes de se deslocar até elas.
- Não há histórico de consumo, relatórios ou dados para tomada de decisão.

### Desafio crítico: Balanceamento de Carga Digital

Quando múltiplos veículos carregam ao mesmo tempo, a demanda elétrica combinada pode superar o limite do condomínio ou empresa, causando sobrecarga na rede ou multas por pico de consumo. A plataforma distribui inteligentemente a energia disponível entre as estações ativas em tempo real — se um veículo desconecta, a energia liberada é redistribuída automaticamente para os demais. Isso protege a instalação elétrica e garante que todos os veículos carreguem sem interrupções.

A plataforma resolve todos esses desafios com uma solução digital integrada — do hardware (estações físicas via protocolo OCPP) ao software.

---

## 3. Público-Alvo

A plataforma é horizontal — atende qualquer segmento que possua ou deseje instalar estações de recarga elétrica. Os segmentos prioritários são:

| Segmento | Caso de Uso Principal |
|---|---|
| Condomínios Residenciais | Recarga para moradores com rateio por unidade |
| Hotéis | Amenidade para hóspedes, diferencial competitivo |
| Estacionamentos | Recarga durante a permanência do veículo |
| Frotas Corporativas | Controle de recarga por veículo e motorista |
| Supermercados | Atração e retenção de clientes |
| Empresas / Escritórios | Benefício para funcionários que usam elétrico |

---

## 4. Funcionalidades do Sistema

### Software de Gestão (Painel Web)

- Dashboard em tempo real das estações
- Cadastro e configuração de estações
- Gestão de clientes e usuários
- Configuração de tarifas (kWh / tempo)
- Balanceamento de carga digital
- Relatórios de consumo por unidade
- Faturamento e geração de cobranças
- Alertas de falhas e manutenção

### App Mobile (Motorista)

- Mapa de estações disponíveis
- Detalhes da estação (plug, potência, tarifa)
- Início de recarga via QR Code
- Sessão em tempo real
- Histórico de recargas e consumo
- Notificações push
- Extrato de valores
- Perfil do usuário

---

## 5. Plano de Entregas Quinzenais | Mandatórios e Nice to have

Cada quinzena representa um ciclo de 2 semanas. Ao final de cada quinzena é realizada uma reunião de alinhamento e resultado entregue.

### Fase 01 · Protótipo Visual — Quinzena 1 (Dias 1–15)

**Entregáveis:**

- Wireframes de todas as telas — painel de gestão e app mobile
- Fluxo completo de navegação dos dois perfis (gestor e motorista)
- Apresentação visual para validação com o cliente
- Ajustes com base no feedback recebido

### Fase 02 · POC Técnica (OCPP + Backend) — Quinzena 2 (Dias 16–30)

**Entregáveis:**

- Ambiente Docker configurado (backend, banco, serviços)
- Integração com simulador OCPP — protocolo de comunicação com estações
- Fluxo funcional: autenticação → iniciar sessão de recarga → encerrar
- Registro de sessão no banco de dados PostgreSQL

### Fase 03 · Autenticação e Base do Sistema — Quinzena 3 (Dias 31–45)

**Entregáveis:**

- Sistema de autenticação JWT — login e logout seguros
- Cadastro e login de usuários no app mobile
- Cadastro e login de administradores no painel web
- Controle de perfis e permissões (admin, gestor, morador/motorista)
- Recuperação de senha e fluxo de onboarding do usuário

### Fase 04 · MVP — Software de Gestão (Parte 1) — Quinzena 4 (Dias 46–60)

**Entregáveis:**

- Cadastro e gerenciamento de estações de recarga
- Gestão de clientes (condomínios, hotéis, empresas etc.) — multi-tenant
- Gestão de usuários autorizados por cliente
- Dashboard inicial com visão geral das estações

### Fase 05 · MVP — Software de Gestão (Parte 2) — Quinzena 5 (Dias 61–75)

**Entregáveis:**

- Dashboard em tempo real — status de todas as estações
- Configuração de tarifas por kWh ou por tempo de uso
- Relatórios de consumo por cliente e por estação
- Balanceamento de carga digital entre estações ativas

### Fase 06 · MVP — App Mobile (Parte 1) — Quinzena 6 (Dias 76–90)

**Entregáveis:**

- Estrutura do app para iOS e Android
- Tela de mapa com estações próximas e status em tempo real
- Início de recarga via QR Code na estação
- Acompanhamento da sessão de recarga em tempo real

### Fase 07 · MVP — App Mobile (Parte 2) — Quinzena 7 (Dias 91–105)

**Entregáveis:**

- Histórico de recargas, consumo e valores
- Notificações push ao término da recarga
- Perfil do usuário e configurações pessoais
- Integração completa com o backend e testes no dispositivo

### Fase 08 · Funcionalidades Avançadas — Quinzena 8 (Dias 106–120)

**Entregáveis:**

- Algoritmo de balanceamento de carga inteligente (Smart Charging)
- Relatórios avançados e exportação de dados (PDF/CSV)
- Notificações de manutenção e alertas de falha

### Fase 09 · Integrações e Pagamentos — Quinzena 9 (Dias 121–135)

**Entregáveis:**

- Integração com gateway de pagamento (PIX, cartão)
- Geração automática de faturas por unidade/mês
- Refinamentos de UX baseados em feedback dos primeiros testes

### Fase 10 · Testes Integrados e Ajustes — Quinzena 10 (Dias 136–150)

**Entregáveis:**

- Testes end-to-end entre app, painel web e estações
- Testes de carga e performance do backend
- Correção de bugs e ajustes de usabilidade
- Validação do fluxo completo com usuário real (beta)

### Fase 11 · Deploy e Monitoramento — Quinzena 11 (Dias 151–165)

**Entregáveis:**

- Deploy em produção (nuvem)
- Configuração de monitoramento e alertas de infraestrutura
- Configuração de pipelines CI/CD para deploy contínuo
- Validação do ambiente de produção com carga real

### Fase 12 · Go-Live e Estabilização — Quinzena 12 (Dias 166–180)

**Entregáveis:**

- Onboarding do primeiro cliente
- Suporte e estabilização pós-lançamento
- Resolução de issues pós-lançamento
- Planejamento das próximas evoluções do produto

---

## 6. Premissas e Dependências

Para que o projeto flua bem e os prazos sejam cumpridos, precisamos de alguns alinhamentos:

- Disponibilidade de vocês para um alinhamento semanal de 30 a 45 minutos — é o momento de revisar o que foi feito, tirar dúvidas e ajustar prioridades.
- Não é obrigatório ter uma estação física de recarga para começar — os testes iniciais serão feitos com um simulador OCPP. Ter o hardware disponível em algum momento do projeto seria ideal para validação real.
- Decisões de regra de negócio precisam ser definidas antes da fase correspondente: tarifas de cobrança, forma de medição e regras de balanceamento de carga.
- Qualquer mudança de escopo depois que uma fase já começou será avaliada e pode impactar o prazo da entrega.

---

## 7. Checklist de Funcionalidades

Lista completa de funcionalidades previstas para a plataforma:

- [ ] Autenticação e controle de perfis (admin, gestor, motorista)
- [ ] Login e cadastro no app mobile
- [ ] Login e cadastro no painel web de gestão
- [ ] Recuperação de senha
- [ ] Cadastro e configuração de estações de recarga
- [ ] Gestão de clientes — arquitetura multi-tenant
- [ ] Gestão de usuários autorizados por cliente
- [ ] Dashboard com status das estações em tempo real
- [ ] Configuração de tarifas por kWh ou por tempo
- [ ] Balanceamento de carga digital (Smart Charging)
- [ ] Relatórios de consumo por cliente e por estação
- [ ] Alertas de falhas e notificações de manutenção
- [ ] Integração OCPP com estações físicas
- [ ] Início e encerramento de sessão de recarga
- [ ] Mapa de estações disponíveis (app mobile)
- [ ] Início de recarga via QR Code
- [ ] Acompanhamento da sessão em tempo real (app)
- [ ] Histórico de recargas, consumo e valores (app)
- [ ] Notificações push ao término da recarga
- [ ] Perfil do usuário e configurações pessoais
- [ ] Exportação de relatórios em PDF / CSV
- [ ] Integração com gateway de pagamento (PIX, cartão)
- [ ] Geração automática de faturas mensais
- [ ] Login social (Google / Apple)
- [ ] Deploy em ambiente de produção (nuvem)

---

## 8. Tempo de Execução e Custo

1 Desenvolvedor + IA entregando **12 horas por semana** a **R$ 120/hora**. Cada quinzena representa **24 horas trabalhadas** e **R$ 2.880 de investimento**.

| Prazo Previsto | Total de Horas | Valor por Quinzena |
|---|---|---|
| 5 a 6 meses<br>_Conforme escopo validado_ | 244h – 288h<br>_12h × 16 a 24 semanas_ | R$ 2.880<br>_24h × R$ 120/hora_ |

---

## 9. Próximos Passos — Fase 2: Expansão Nacional e LATAM

### Players que vamos enfrentar

Conhecer os competidores é o primeiro passo para superá-los.

| Player | Origem | Foco | Segmento |
|---|---|---|---|
| Tupi | BR | Rede pública de recarga, app B2C | B2C nacional |
| WEG / WEMOB | BR | Fabricante com plataforma própria | B2B/industrial |
| ChargePoint | EUA/LATAM | Maior rede de recarga do mundo | Enterprise/LATAM |
| Siemens eMobility | Global | Infraestrutura enterprise e frota | Enterprise global |

### Iniciativas da Fase 2

As quatro frentes que vão transformar o produto local em plataforma de referência nacional e LATAM:

**Expansão Nacional**
Escalar a plataforma para operar em múltiplos estados, com times de vendas regionais e parcerias com instaladores certificados de estações OCPP.

**Roaming entre Redes**
Integrar com outras redes de recarga do Brasil via protocolo OCPP e Open Charge Point Interface (OCPI), permitindo que o usuário use qualquer estação com um único app.

**Expansão LATAM**
Entrar nos mercados do México, Chile e Colômbia — os três maiores mercados de EV da América Latina — com a plataforma adaptada para regulamentações locais.

**Hardware Próprio (Parceria OEM)**
Desenvolver ou co-criar hardware de estação com parceiro fabricante, criando um produto completo (hardware + software) e aumentando a margem.
