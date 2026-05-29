/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink:   '#07060F',
        deep:  '#0C0A1A',
        gold:  '#C49A1E',
        cream: '#EDE8FF',
      },
      fontFamily: {
        cinzel:    ['"Cinzel"', 'serif'],
        mont:      ['"Montserrat"', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
      },
      animation: {
        'gradient-shift': 'gradient-shift 4s linear infinite',
        'glow-pulse':     'glow-pulse 2.5s ease-in-out infinite',
        'float':          'float 3.5s ease-in-out infinite',
        'border-beam':    'border-beam-spin 12s linear infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,160,23,.3)' },
          '50%':      { boxShadow: '0 0 50px rgba(212,160,23,.65)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },
      backdropBlur: { '22px': '22px' },
    },
  },
  plugins: [],
}
