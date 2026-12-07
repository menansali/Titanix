import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        // Phones in landscape: too short for the stacked pinned layouts.
        short: { raw: '(max-height: 520px) and (orientation: landscape)' },
        // Breakpoints of the 2026-12 redesign.
        s6: '601px',
        s9: '900px',
      },
      colors: {
        // Gallery redesign (2026-12): a light canvas, colour only from the work.
        // Values are CSS variables (see globals.css) so `.band-dark` can flip a
        // block to ink without new classes. Token names are kept from the old
        // dark design: `void` is the canvas, `text`/`yellow` the ink.
        titanix: {
          void: 'rgb(var(--c-bg) / <alpha-value>)',
          deep: 'rgb(var(--c-tile) / <alpha-value>)',
          border: 'rgb(var(--c-ink) / var(--hair))',
          yellow: 'rgb(var(--c-ink) / <alpha-value>)',
          gold: 'rgb(var(--c-ink) / <alpha-value>)',
          glow: 'rgb(var(--c-ink) / <alpha-value>)',
          logo: '#EFE200',
          text: 'rgb(var(--c-ink) / <alpha-value>)',
          muted: 'rgb(var(--c-muted) / <alpha-value>)',
          faint: 'rgb(var(--c-faint) / <alpha-value>)',
          light: 'rgb(var(--c-ink) / <alpha-value>)', // the one inverted tile,
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-tight)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
  // hover: styles only apply on devices that can hover, so taps don't leave rows stuck yellow.
  future: { hoverOnlyWhenSupported: true },
};

export default config;
