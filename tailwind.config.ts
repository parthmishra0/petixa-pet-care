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
        /* One calm palette: every service uses the same maroon on warm grey. Red stays for actions. */
        walk: { DEFAULT: '#4A0E14', soft: '#FAF3F2' },
        sit: { DEFAULT: '#4A0E14', soft: '#FAF3F2' },
        groom: { DEFAULT: '#4A0E14', soft: '#FAF3F2' },
        aasra: { DEFAULT: '#4A0E14', soft: '#FAF3F2' },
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
