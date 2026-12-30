import { site } from './src/config/site.js';

/** Brand colours and fonts come from src/config/site.js. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { xs: '420px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        ...site.colors,
        // Supporting tints. Text pairings pass WCAG AA.
        muted: '#4B5254', // secondary text on limestone and paper
        ash: '#C3CBCC', // secondary text on graphite and lake
        rule: '#C4C8C2', // hairlines on light
        'brick-deep': '#8C2814', // brick hover
        alert: '#A3130B',
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'Optima', 'Georgia', 'serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        poster: ['clamp(2.6rem, 5.6vw, 5.5rem)', { lineHeight: '1.04', letterSpacing: '-0.015em' }],
        headline: ['clamp(2.1rem, 4vw, 3.75rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        title: ['clamp(1.6rem, 2.3vw, 2.15rem)', { lineHeight: '1.18' }],
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        lay: { '0%': { clipPath: 'inset(0 100% 0 0)' }, '60%': { clipPath: 'inset(0 0 0 0)', opacity: '1' }, '100%': { opacity: '0' } },
      },
      animation: {
        rise: 'rise 0.6s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.35s ease-out both',
        lay: 'lay 0.9s steps(14, end) both',
      },
    },
  },
  plugins: [],
};
