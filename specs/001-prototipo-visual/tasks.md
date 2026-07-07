# Tasks 001 — Protótipo Visual

> **Spec:** [spec.md](./spec.md) · **Design:** [design.md](./design.md)
> Tarefas pequenas, ordenadas e individualmente verificáveis. Marcar `[x]` só quando a Definição de Pronto (constitution §4) for atendida.

## Tarefas

- [x] **T-1:** Criar `prototipo/wireframe.css` com a linguagem visual (paleta, sidebar, moldura mobile, cards, tabelas, badges de status) — _verificação: componentes renderizam corretamente em uma página de teste_ — _depende de: —_
- [x] **T-2:** Criar `prototipo/index.html` (apresentação + acesso aos dois módulos) — _verificação: CA-1_ — _depende de: T-1_
- [x] **T-3:** Painel — telas de entrada: `login.html`, `dashboard.html` — _verificação: login leva ao dashboard; dashboard mostra visão geral das estações_ — _depende de: T-1_
- [x] **T-4:** Painel — estações: `estacoes.html`, `estacao-detalhe.html`, `estacao-nova.html` — _verificação: lista → detalhe e lista → cadastro navegáveis_ — _depende de: T-3_
- [x] **T-5:** Painel — gestão: `clientes.html`, `usuarios.html`, `tarifas.html` — _verificação: acessíveis pela sidebar; refletem multi-tenant_ — _depende de: T-3_
- [x] **T-6:** Painel — operação: `balanceamento.html`, `relatorios.html`, `faturamento.html`, `alertas.html` — _verificação: acessíveis pela sidebar_ — _depende de: T-3_
- [x] **T-7:** App — entrada: `onboarding.html`, `login.html`, `cadastro.html` — _verificação: onboarding → login/cadastro → mapa_ — _depende de: T-1_
- [x] **T-8:** App — fluxo de recarga: `mapa.html`, `estacao.html`, `qrcode.html`, `sessao.html` — _verificação: fluxo completo mapa → sessão navegável (CA-3)_ — _depende de: T-7_
- [x] **T-9:** App — pós-uso: `historico.html`, `extrato.html`, `notificacoes.html`, `perfil.html` — _verificação: acessíveis pela tab bar_ — _depende de: T-8_
- [x] **T-10:** Revisão de cobertura: conferir cada tela contra o checklist do planejamento v2 e os RF-1/RF-2 — _verificação: CA-6_ — _depende de: T-2…T-9_
- [x] **T-11:** Verificação de navegação completa nos dois módulos (todos os links funcionam, tela ativa indicada) — _verificação: CA-2, CA-3, CA-4 — 212 links internos validados automaticamente, 0 quebrados_ — _depende de: T-10_
- [ ] **T-12:** Ajustes com base no feedback da reunião quinzenal — _verificação: itens de feedback registrados e aplicados_ — _depende de: T-11 (reunião)_
