/**
 * Tailwind CSS preset — Eletromobilidade Design System
 *
 * Compatível com Tailwind v3 (NativeWind v4) e v4 (via @config).
 * Consumo: presets: [require('@eletromobilidade/design-tokens/tailwind.preset')]
 */
const tokens = require('./tokens.json');

/** Converte hex (#rrggbb) para string HSL sem unidade: "H S% L%" */
function hexToHsl(hex) {
  const normalized = hex.replace('#', '');
  const r = parseInt(normalized.slice(0, 2), 16) / 255;
  const g = parseInt(normalized.slice(2, 4), 16) / 255;
  const b = parseInt(normalized.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case r:
        h = ((g - b) / delta + (g < b ? 6 : 0)) * 60;
        break;
      case g:
        h = ((b - r) / delta + 2) * 60;
        break;
      default:
        h = ((r - g) / delta + 4) * 60;
    }
  }

  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function semanticColors(mode) {
  const semantic = tokens.semantic[mode];
  return Object.fromEntries(
    Object.entries(semantic).map(([key, hex]) => {
      const kebab = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return [kebab, hexToHsl(hex)];
    }),
  );
}

const statusColors = Object.fromEntries(
  Object.entries(tokens.status).map(([key, value]) => [
    key,
    {
      DEFAULT: value.foreground,
      foreground: value.foreground,
      background: value.background,
      border: value.border,
    },
  ]),
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar))',
          foreground: 'hsl(var(--sidebar-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
        },
        emerald: tokens.palette.emerald,
        slate: tokens.palette.slate,
        status: statusColors,
      },
      fontFamily: {
        sans: tokens.typography.fontFamily.sans,
        mono: tokens.typography.fontFamily.mono,
      },
      fontSize: Object.fromEntries(
        Object.entries(tokens.typography.fontSize).map(([key, value]) => [
          key,
          [value.size, { lineHeight: value.lineHeight }],
        ]),
      ),
      fontWeight: tokens.typography.fontWeight,
      letterSpacing: tokens.typography.letterSpacing,
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        ...tokens.radius,
      },
      boxShadow: tokens.shadow,
      spacing: tokens.spacing,
      screens: tokens.breakpoints,
      maxWidth: {
        content: tokens.layout.contentMaxWidth,
      },
      width: {
        sidebar: tokens.layout.sidebarWidth,
        phone: tokens.layout.phoneWidth,
      },
      minHeight: {
        phone: tokens.layout.phoneMinHeight,
      },
    },
  },
  plugins: [
    function ({ addBase }) {
      addBase({
        ':root': {
          '--radius': tokens.radius.lg,
          ...Object.fromEntries(
            Object.entries(semanticColors('light')).map(([key, hsl]) => [`--${key}`, hsl]),
          ),
        },
        '.dark': {
          ...Object.fromEntries(
            Object.entries(semanticColors('dark')).map(([key, hsl]) => [`--${key}`, hsl]),
          ),
        },
      });
    },
  ],
};
