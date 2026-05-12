import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        rose: '#c16b62',
        'rose-dark': '#a05048',
        'footer-dark': '#380a06',
        blush: '#fff0ee',
        'near-white': '#fffcfb',
        disclaimer: '#ffe9e7',
        'near-black': '#1a1a1a',
        'warm-gray': '#6b5a54',
      },
      fontFamily: {
        ogg: ['var(--font-ogg)', 'Georgia', 'serif'],
        hermitage: ['var(--font-hermitage)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
        power3: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
    },
  },
  plugins: [],
}

export default config
