import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: 'rgb(var(--brand) / <alpha-value>)', dark: 'rgb(var(--brand-dark) / <alpha-value>)', soft: 'rgb(var(--brand-soft) / <alpha-value>)' },
        logo: '#EA3829',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        page: 'rgb(var(--bg) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        line: { DEFAULT: '#EDE1E0', strong: '#927C7F' },
        sunken: '#FAF3F2',
        muted: '#66494D',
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
        deva: ['var(--font-deva)', 'var(--font-body)'],
      },
    },
  },
  plugins: [typography],
};
export default config;
