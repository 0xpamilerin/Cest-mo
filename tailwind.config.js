/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./*.js"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A96E',
          light:   '#E8D5A3',
          dark:    '#8B6914',
          muted:   'rgba(201,169,110,0.25)',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans:    ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in':    'fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in':   'scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'shimmer':    'shimmer 1.8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
