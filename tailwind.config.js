/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Calm, trustworthy palette: soft green / beige / white / dark ink
        sage: {
          50: '#f3f7f3',
          100: '#e3ede4',
          200: '#c7dbc9',
          300: '#9dc1a2',
          400: '#6fa177',
          500: '#4d8357',
          600: '#3a6843',
          700: '#305337',
          800: '#29432f',
          900: '#233829',
        },
        sand: {
          50: '#fbf9f4',
          100: '#f6f1e7',
          200: '#ece3d0',
          300: '#dccfb1',
        },
        ink: {
          DEFAULT: '#1c2620',
          soft: '#46544c',
          faint: '#6b7872',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(28,38,32,0.04), 0 12px 32px -12px rgba(28,38,32,0.12)',
        card: '0 1px 3px rgba(28,38,32,0.05), 0 24px 48px -24px rgba(28,38,32,0.18)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'scale-in': 'scale-in 0.3s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
}
