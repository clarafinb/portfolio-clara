/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A1628',
        bridge: '#0D2B4E',
        ocean: '#1A4A7A',
        deep: '#111F38',
        wave: '#2E7BB5',
        signal: '#3B9EE0',
        foam: '#A8D4EF',
        gold: '#D4A853',
        amber: '#E8B96A',
        'c-white': '#F5F9FC',
        mist: '#C8DCF0',
        hull: '#8BA5BE',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'clamp-h1': ['clamp(44px,6vw,72px)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'clamp-h2': ['clamp(30px,3.6vw,42px)', { lineHeight: '1.2' }],
        'clamp-sub': ['clamp(22px,2.4vw,30px)', { lineHeight: '1.4' }],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16,1,0.3,1)',
      },
    },
  },
  plugins: [],
}
