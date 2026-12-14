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
        line: { DEFAULT: 'rgb(17 24 39 / 0.08)', strong: '#9CA3AF', field: '#8B929E' },
        sunken: '#F3F4F6',
        muted: '#4B5563',
        // One palette: crimson, charcoal and white. Emerald only for success, verified and available.
        walk: { DEFAULT: '#111827', soft: '#F3F4F6' },
        sit: { DEFAULT: '#D91E2A', soft: '#FFF5F5' },
        groom: { DEFAULT: '#111827', soft: '#F3F4F6' },
        aasra: { DEFAULT: '#047857', soft: '#ECFDF5' },
        success: { DEFAULT: '#10B981', ink: '#047857', soft: '#ECFDF5' },
        charcoal: '#111827',
        surface: 'rgb(var(--cream) / <alpha-value>)',
        cream: 'rgb(var(--cream) / <alpha-value>)',
        blush: 'rgb(var(--blush) / <alpha-value>)',
        sage: { DEFAULT: 'rgb(var(--sage) / <alpha-value>)', soft: 'rgb(var(--sage-soft) / <alpha-value>)' },
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(17, 24, 39, 0.06)',
        lift: '0 12px 32px -8px rgba(17, 24, 39, 0.14)',
        float: '0 10px 30px -6px rgba(217, 30, 42, 0.45)',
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
