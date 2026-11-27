/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        bone: '#E8E2D9',
        mars: {
          orange: '#FF5A1F',
          gold: '#F5B66B',
          teal: '#1B3A4B',
          surface: '#8C381E',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Anton', 'Bebas Neue', 'sans-serif'],
        body: ['var(--font-body)', 'Inter', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        widest: '0.25em',
        ultra: '0.35em',
      },
      boxShadow: {
        glow: '0 0 35px -5px rgba(255, 90, 31, 0.4)',
        'glow-sm': '0 0 15px -3px rgba(255, 90, 31, 0.3)',
      },
    },
  },
  plugins: [],
};
