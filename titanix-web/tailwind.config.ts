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
        // Titanix brand — logo yellow + white on near-black
        titanix: {
          // Monochrome since the 2026-12 redesign. `yellow` is kept as a token name
          // for older markup but now resolves to ink; the real brand yellow lives
          // only in the logo mark (`logo`).
          void: '#0B0B0A',   // canvas
          deep: '#141412',    // tiles
          border: 'rgba(255, 255, 255, 0.09)', // hairlines
          yellow: '#F2F1EC',
          gold: '#D8D6CF',
          glow: '#FFFFFF',
          logo: '#EFE200',
          text: '#F2F1EC',
          muted: '#9C9B97', // ink at .62 on the canvas
          faint: '#76756F', // ink at ~.45
          light: '#ECEBE4', // the one light tile
        },
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        display: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
  // hover: styles only apply on devices that can hover, so taps don't leave rows stuck yellow.
  future: { hoverOnlyWhenSupported: true },
};

export default config;
