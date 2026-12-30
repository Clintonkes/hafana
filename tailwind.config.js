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
        // Tints derived from the five brand colours. Text pairings pass WCAG AA.
        'ox-2': '#521A2D', // raised surfaces on oxblood
        rose: '#E8BFC1', // secondary text on oxblood
        muted: '#6A3F4C', // secondary text on petal and chalk
        blush: '#EFC8C3', // hairlines and quiet panels on petal
        'grass-deep': '#93C41F', // grass hover
        sprout: '#E3F1BE', // pale grass panels
        alert: '#A81414',
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, '"Arial Narrow"', 'Impact', 'sans-serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        poster: ['clamp(3.05rem, 9.2vw, 9.5rem)', { lineHeight: '0.86' }],
        headline: ['clamp(2.9rem, 6.2vw, 6.25rem)', { lineHeight: '0.89' }],
        title: ['clamp(2.2rem, 3.7vw, 3.6rem)', { lineHeight: '0.95' }],
      },
      spacing: { rail: '15rem' },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        depart: {
          '0%': { transform: 'translateX(-100%)' },
          '55%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        rise: 'rise 0.6s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        depart: 'depart 0.95s cubic-bezier(0.6,0,0.2,1) both',
      },
    },
  },
  plugins: [],
};
