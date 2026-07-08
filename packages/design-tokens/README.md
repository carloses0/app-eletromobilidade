# @eletromobilidade/design-tokens

Pacote de design tokens compartilhado entre o **painel web** (Next.js) e o **app mobile** (Expo/NativeWind).

## Conteúdo

| Arquivo | Descrição |
|---|---|
| `tokens.json` | Fonte de verdade: paleta, semânticos light/dark, status, tipografia, espaçamento, radius, sombras |
| `css/variables.css` | CSS custom properties no formato shadcn/ui (`hsl(var(--token))`) |
| `tailwind.preset.js` | Preset Tailwind com cores, fontes, radius e utilitários de status |

## Consumo no painel (Next.js + shadcn/ui)

Quando o pacote `painel/` for criado na Fase 04:

```bash
# No monorepo, referenciar o pacote local
npm install ../packages/design-tokens
```

**`tailwind.config.ts`**

```ts
import type { Config } from 'tailwindcss';
import designTokens from '@eletromobilidade/design-tokens/tailwind.preset';

const config: Config = {
  darkMode: ['class'],
  presets: [designTokens],
  content: ['./src/**/*.{ts,tsx}'],
};

export default config;
```

**`src/app/globals.css`**

```css
@import '@eletromobilidade/design-tokens/css/variables.css';

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * { @apply border-border; }
  body { @apply bg-background text-foreground font-sans antialiased; }
}
```

**shadcn/ui:** ao inicializar (`npx shadcn@latest init`), usar as CSS variables do `variables.css`. Os componentes shadcn já consomem `--primary`, `--background`, etc.

**Fonte Inter:** adicionar via `next/font/google`:

```ts
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
```

## Consumo no app mobile (Expo + NativeWind)

Quando o pacote `mobile/` for criado na Fase 06:

```bash
npm install nativewind tailwindcss
npm install ../packages/design-tokens
```

**`tailwind.config.js`**

```js
const designTokens = require('@eletromobilidade/design-tokens/tailwind.preset');

module.exports = {
  presets: [designTokens, 'nativewind/preset'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
};
```

**`global.css`**

```css
@import '@eletromobilidade/design-tokens/css/variables.css';
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Tokens de status

Use as classes utilitárias ou CSS variables para badges de estação/sessão:

| Status | Classe Tailwind | CSS variable |
|---|---|---|
| Disponível | `text-status-available` / `bg-status-available-background` | `--status-available` |
| Carregando | `text-status-charging` / `bg-status-charging-background` | `--status-charging` |
| Offline | `text-status-offline` / `bg-status-offline-background` | `--status-offline` |
| Falha | `text-status-failure` / `bg-status-failure-background` | `--status-failure` |
| Atenção | `text-status-warning` / `bg-status-warning-background` | `--status-warning` |

## Dark mode

- **Web:** classe `.dark` no `<html>` (padrão shadcn/ui + `next-themes`)
- **Mobile:** `colorScheme` do NativeWind ou `useColorScheme()` do React Native

## Alterando tokens

1. Edite `tokens.json`
2. Atualize `css/variables.css` (valores HSL) — manter sincronizado com `semantic` e `status`
3. O `tailwind.preset.js` lê `tokens.json` automaticamente para cores de paleta e status
4. Atualize `docs/design-system.md` e `prototipo/design-system.html` se houver mudança visual

## Documentação completa

Ver [`docs/design-system.md`](../../docs/design-system.md).
