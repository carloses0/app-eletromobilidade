# Design System — Plataforma de Eletromobilidade

> Identidade visual e tokens compartilhados entre painel web (Next.js) e app mobile (Expo).  
> Implementação técnica: [`packages/design-tokens/`](../packages/design-tokens/).  
> Preview navegável: [`prototipo/design-system.html`](../prototipo/design-system.html).

---

## 1. Princípios visuais

| Princípio | Descrição |
|---|---|
| **Clareza operacional** | Gestores e motoristas precisam entender o status de estações e sessões em segundos. Informação crítica (disponível, carregando, falha) tem prioridade visual. |
| **Clean e moderno** | Layouts arejados, tipografia legível, bordas suaves. Evitar poluição visual — cada tela tem um objetivo claro. |
| **Consistência cross-platform** | Mesmos tokens de cor, tipografia e espaçamento no painel e no app. O usuário reconhece a marca em qualquer superfície. |
| **Semântica de status preservada** | A paleta de status validada nos wireframes da Fase 01 é mantida e refinada: verde = disponível, azul = carregando, cinza = offline, vermelho = falha. |
| **Acessível por padrão** | Contraste mínimo WCAG AA (4.5:1 para texto normal). Componentes baseados em Radix (shadcn/ui) com suporte a teclado e leitores de tela. |

### Tom do produto

Profissional, confiável e orientado a energia limpa. O verde elétrico (emerald) comunica sustentabilidade e ação positiva sem parecer genérico. Neutros frios (slate) transmitem seriedade B2B adequada a condomínios, hotéis e frotas.

---

## 2. Stack de estilização

| Superfície | Framework | Biblioteca de componentes |
|---|---|---|
| Painel web | Tailwind CSS | shadcn/ui (Radix + CSS variables) |
| App mobile | NativeWind (Tailwind para RN) | Componentes próprios espelhando shadcn/ui |
| Tokens compartilhados | `packages/design-tokens` | `tokens.json` + `tailwind.preset.js` + `variables.css` |

Decisão registrada em [ADR-006](./arquitetura.md#adr-006--tailwind-css--shadcnui--nativewind--tokens-compartilhados).

---

## 3. Paleta de cores

### 3.1 Paleta bruta

#### Emerald (marca / primária)

| Token | Hex | Uso |
|---|---|---|
| `emerald-50` | `#ecfdf5` | Fundos de destaque suave |
| `emerald-500` | `#10b981` | Primária em dark mode |
| `emerald-600` | `#059669` | **Primária em light mode**, CTAs, links ativos |
| `emerald-700` | `#047857` | Hover, texto em fundos claros |

#### Slate (neutros)

| Token | Hex | Uso |
|---|---|---|
| `slate-50` | `#f8fafc` | Background da aplicação (light) |
| `slate-100` | `#f1f5f9` | Superfícies secundárias, muted |
| `slate-200` | `#e2e8f0` | Bordas, divisores |
| `slate-500` | `#64748b` | Texto secundário |
| `slate-900` | `#0f172a` | Texto principal, sidebar (light) |
| `slate-950` | `#020617` | Sidebar em dark mode |

### 3.2 Cores semânticas (shadcn/ui)

Tokens consumidos via `hsl(var(--token))`. Definidos em [`variables.css`](../packages/design-tokens/css/variables.css).

| Token | Light | Uso |
|---|---|---|
| `--background` | `#f8fafc` | Fundo da página |
| `--foreground` | `#0f172a` | Texto principal |
| `--card` | `#ffffff` | Cards, modais, popovers |
| `--primary` | `#059669` | Botões primários, links, destaques |
| `--primary-foreground` | `#ffffff` | Texto sobre primária |
| `--secondary` | `#f1f5f9` | Botões secundários, chips |
| `--muted` / `--muted-foreground` | `#f1f5f9` / `#64748b` | Texto e fundos discretos |
| `--accent` | `#ecfdf5` | Hover em itens de menu, seleção |
| `--destructive` | `#dc2626` | Ações destrutivas, erros críticos |
| `--border` | `#e2e8f0` | Bordas de inputs, cards, tabelas |
| `--ring` | `#10b981` | Focus ring (acessibilidade) |

### 3.3 Status de estação e sessão

Semântica herdada dos wireframes — **obrigatória** em painel e app.

| Status | Cor | Fundo (badge) | Quando usar |
|---|---|---|---|
| **Disponível** | `#059669` (verde) | `#ecfdf5` | Conector livre, estação operacional |
| **Carregando** | `#2563eb` (azul) | `#eff6ff` | Sessão ativa, energia fluindo |
| **Offline** | `#64748b` (cinza) | `#f1f5f9` | Estação sem comunicação OCPP |
| **Falha** | `#dc2626` (vermelho) | `#fef2f2` | Erro de hardware, manutenção |
| **Atenção** | `#d97706` (âmbar) | `#fffbeb` | Alertas, limites de carga, avisos |

**Classes Tailwind:** `text-status-available`, `bg-status-available-background`, `border-status-available-border` (e equivalentes para `charging`, `offline`, `failure`, `warning`).

**Regra:** nunca usar cor de status para decoração. Verde, azul, vermelho e âmbar são reservados à semântica operacional.

---

## 4. Tipografia

### Família

- **Sans:** Inter (variable font) — carregada via `next/font` no web e `@expo-google-fonts/inter` no mobile
- **Mono:** JetBrains Mono — IDs de sessão, códigos OCPP, valores técnicos

### Escala

| Token | Tamanho | Line-height | Uso |
|---|---|---|---|
| `text-xs` | 12px | 16px | Labels de campo, badges, metadados |
| `text-sm` | 14px | 20px | Corpo secundário, tabelas, sidebar |
| `text-base` | 16px | 24px | Corpo principal |
| `text-lg` | 18px | 28px | Subtítulos de seção |
| `text-xl` | 20px | 28px | Títulos de card |
| `text-2xl` | 24px | 32px | Títulos de página (mobile) |
| `text-3xl` | 30px | 36px | KPIs, números grandes |
| `text-4xl` | 36px | 40px | Hero, onboarding |

### Pesos

| Token | Peso | Uso |
|---|---|---|
| `font-normal` | 400 | Corpo de texto |
| `font-medium` | 500 | Labels, itens de menu |
| `font-semibold` | 600 | Títulos, botões, badges |
| `font-bold` | 700 | KPIs, destaques numéricos |

---

## 5. Espaçamento

Escala baseada em múltiplos de 4px (padrão Tailwind).

| Token | Valor | Uso comum |
|---|---|---|
| `1` (4px) | Gap mínimo entre ícone e texto |
| `2` (8px) | Padding interno de badges |
| `3` (12px) | Padding de list items (mobile) |
| `4` (16px) | Padding de cards, gap de grid |
| `6` (24px) | Margem entre seções |
| `8` (32px) | Padding de página (mobile) |
| `10` (40px) | Espaçamento entre blocos grandes |

### Layout

| Token | Valor | Uso |
|---|---|---|
| `sidebar` | 240px | Largura da sidebar do painel |
| `content` (max-w) | 1200px | Largura máxima do conteúdo |
| `phone` | 375px | Largura de referência mobile |

---

## 6. Forma (radius e sombras)

### Border radius

| Token | Valor | Uso |
|---|---|---|
| `--radius` (lg) | 12px | Padrão global (cards, inputs, botões) |
| `radius-md` | 8px | Badges, chips pequenos |
| `radius-sm` | 4px | Elementos internos |
| `radius-full` | 9999px | Avatares, badges pill |

### Sombras

Sombras suaves com opacidade baixa (slate-900 a 5–8%). Preferir bordas de 1px (`border-border`) a sombras pesadas para separação de superfícies.

| Token | Uso |
|---|---|
| `shadow-xs` | Inputs em foco sutil |
| `shadow-sm` | Cards em repouso |
| `shadow-md` | Dropdowns, popovers |
| `shadow-lg` | Modais, drawers |

---

## 7. Iconografia

- **Biblioteca:** [Lucide Icons](https://lucide.dev/) — mesmo set no shadcn/ui (web) e `lucide-react-native` (mobile)
- **Tamanhos:** 16px (inline), 20px (botões/nav), 24px (destaque)
- **Cor:** herdar `currentColor` ou `text-muted-foreground` para ícones secundários

### Ícones por contexto

| Contexto | Ícone sugerido |
|---|---|
| Estações | `Zap`, `PlugZap` |
| Mapa | `MapPin` |
| QR Code | `QrCode` |
| Sessão ativa | `BatteryCharging` |
| Alertas | `AlertTriangle` |
| Relatórios | `BarChart3` |
| Faturamento | `Receipt` |
| Perfil | `User` |

---

## 8. Componentes base

Mapeamento dos wireframes da Fase 01 para componentes do design system.

### 8.1 Componentes compartilhados (web + mobile)

| Componente | Variantes | Wireframe de referência | shadcn/ui (web) |
|---|---|---|---|
| **Button** | `default`, `secondary`, `outline`, `ghost`, `destructive`, `link` | `.btn`, `.btn.secondary` | `Button` |
| **Badge** | status: `available`, `charging`, `offline`, `failure`, `warning` | `.badge.ok/.info/.warn/.error` | `Badge` (custom) |
| **Card** | default, com header/footer | `.card` | `Card` |
| **Input** | default, error, disabled | `.field input` | `Input` |
| **Label** | — | `.field label` | `Label` |
| **Select** | — | `.field select` | `Select` |
| **Table** | striped opcional | `table` | `Table` |
| **ListItem** | com badge de status | `.list-item` | custom |
| **Avatar** | sm, md, lg | — | `Avatar` |
| **Dialog / Sheet** | — | — | `Dialog`, `Sheet` |
| **Toast** | success, error, info | — | `Sonner` |
| **Tabs** | — | `.tabbar` (mobile) | `Tabs` |

### 8.2 Componentes exclusivos do painel (web)

| Componente | Descrição | Wireframe |
|---|---|---|
| **Sidebar** | Navegação fixa 240px, item ativo com borda esquerda primária | `.sidebar` |
| **PageHeader** | Breadcrumb + título + ações | `.main > header` |
| **DataTable** | Tabela com sort, filtros, paginação | `table` em `estacoes.html` |
| **KpiCard** | Número grande + label + variação | `.big-number` no dashboard |
| **ChartPlaceholder** | Wrapper para gráficos (Recharts) | `.ph` |

### 8.3 Componentes exclusivos do app (mobile)

| Componente | Descrição | Wireframe |
|---|---|---|
| **TabBar** | Navegação inferior: Mapa, Histórico, Notificações, Perfil | `.tabbar` |
| **AppHeader** | Título + botão voltar | `.app-header` |
| **StationCard** | Card de estação no mapa/lista com badge de status | `.list-item` |
| **SessionProgress** | Barra de progresso da recarga em tempo real | `sessao.html` |
| **QrScanner** | Overlay de câmera para QR Code | `qrcode.html` |

### 8.4 Variantes de Button

```
default     → bg-primary text-primary-foreground (CTA principal)
secondary   → bg-secondary text-secondary-foreground (ação secundária)
outline     → border border-input bg-background (cancelar, voltar)
ghost       → hover:bg-accent (ícones, ações discretas)
destructive → bg-destructive (excluir, encerrar sessão forçada)
link        → text-primary underline-offset-4 (links inline)
```

Tamanhos: `sm` (32px), `default` (40px), `lg` (44px — mínimo touch target mobile).

---

## 9. Dark mode

Tokens definidos em pares light/dark desde o início. Ativação:

- **Web:** classe `.dark` no `<html>` via `next-themes`
- **Mobile:** `useColorScheme()` + NativeWind `dark:` variants

### Diretrizes

- Background escuro usa `slate-900` (`#0f172a`), não preto puro
- Primária em dark mode sobe para `emerald-500` (`#10b981`) para manter contraste
- Status badges usam fundos escuros saturados (ex.: `--status-charging-bg: #1e3a5f`)
- Sidebar em dark mode: `slate-950` (`#020617`)

---

## 10. Acessibilidade

| Requisito | Implementação |
|---|---|
| Contraste texto | Mínimo 4.5:1 (AA) — validado para `--foreground` sobre `--background` e status badges |
| Focus visível | `ring-2 ring-ring ring-offset-2` em todos os elementos interativos |
| Touch targets | Mínimo 44×44px no mobile (botões `lg`, tab bar) |
| Teclado | Componentes Radix com trap de foco em modais, navegação por Tab |
| Leitores de tela | `aria-label` em ícones, `role="status"` em badges de estação |
| Movimento | Respeitar `prefers-reduced-motion` — desabilitar animações de sessão |

---

## 11. Evolução do wireframe

O protótipo da Fase 01 (`prototipo/wireframe.css`) usava tons de cinza com verde apenas para status. O design system evolui essa base:

| Wireframe (Fase 01) | Design System |
|---|---|
| `--bg: #f5f5f5` | `--background: #f8fafc` (slate-50) |
| `--dark: #262626` | `--sidebar: #0f172a` (slate-900) |
| `--ok: #16a34a` | `--primary: #059669` (emerald-600) |
| `--info: #2563eb` | `--status-charging: #2563eb` (mantido) |
| `--error: #dc2626` | `--destructive / --status-failure` (mantido) |
| Fonte de sistema | Inter (marca) |
| Sem dark mode | Light + dark desde o início |

Os wireframes em `prototipo/` **utilizam o design system** via `wireframe.css`, que importa os tokens de `packages/design-tokens/`. O preview dedicado está em `prototipo/design-system.html`.

---

## 12. Referências

- Tokens: [`packages/design-tokens/`](../packages/design-tokens/)
- Preview: [`prototipo/design-system.html`](../prototipo/design-system.html)
- Wireframes: [`prototipo/`](../prototipo/)
- Arquitetura: [`docs/arquitetura.md`](./arquitetura.md)
- shadcn/ui: https://ui.shadcn.com/
- NativeWind: https://www.nativewind.dev/
- Lucide: https://lucide.dev/
