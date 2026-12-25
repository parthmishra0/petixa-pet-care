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
        line: { DEFAULT: '#D5DBE8', strong: '#7A80A0' },
        sunken: '#EBEFF6',
        muted: '#4C5174',
        /* Tailwind's greys, tinted to sit with the indigo. */
        gray: { 50: '#F5F7FB', 100: '#EBEFF6', 200: '#D5DBE8', 300: '#BCC4D8', 400: '#7A80A0', 500: '#5D6388', 600: '#4C5174', 700: '#383D63', 800: '#282C54', 900: '#1B1F45' },
        /* One palette: indigo on white and cool grey, with red for actions. Every service shares it. */
        walk: { DEFAULT: '#1B1F45', soft: '#EBEFF6' },
        sit: { DEFAULT: '#1B1F45', soft: '#EBEFF6' },
        groom: { DEFAULT: '#1B1F45', soft: '#EBEFF6' },
        aasra: { DEFAULT: '#1B1F45', soft: '#EBEFF6' },
        surface: 'rgb(var(--cream) / <alpha-value>)',
        cream: 'rgb(var(--cream) / <alpha-value>)',
        blush: 'rgb(var(--blush) / <alpha-value>)',
        sage: { DEFAULT: 'rgb(var(--sage) / <alpha-value>)', soft: 'rgb(var(--sage-soft) / <alpha-value>)' },
      },
      /* Printed-label corners: nearly square. Circles stay circles. */
      borderRadius: { sm: '2px', DEFAULT: '3px', md: '4px', lg: '4px', xl: '4px', '2xl': '5px', '3xl': '6px' },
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
