import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: 'rgb(var(--brand) / <alpha-value>)', dark: 'rgb(var(--brand-dark) / <alpha-value>)', soft: 'rgb(var(--brand-soft) / <alpha-value>)' },
        accent: 'rgb(var(--accent) / <alpha-value>)',
        page: 'rgb(var(--bg) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        line: { DEFAULT: '#E7E5E3', strong: '#8C8F94' },
        sunken: '#F5F4F2',
        muted: '#5B5E64',
        graphite: '#1E2024',
        walk: { DEFAULT: '#1F5A54', soft: '#DDF0EE' },
        sit: { DEFAULT: '#0060A6', soft: '#E3EFFB' },
        groom: { DEFAULT: '#6E3483', soft: '#F2E8F6' },
        aasra: { DEFAULT: '#197037', soft: '#E3F6E7' },
        surface: 'rgb(var(--cream) / <alpha-value>)',
        cream: 'rgb(var(--cream) / <alpha-value>)',
        blush: 'rgb(var(--blush) / <alpha-value>)',
        sage: { DEFAULT: 'rgb(var(--sage) / <alpha-value>)', soft: 'rgb(var(--sage-soft) / <alpha-value>)' },
      },
      fontFamily: {
        sans: ['var(--font-body)'],
        display: ['var(--font-head)'],
      },
    },
  },
  plugins: [typography],
};
export default config;
