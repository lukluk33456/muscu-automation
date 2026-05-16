/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#FFD700',
        'dark-gray': '#1a1a1a',
        'card-bg': '#111111',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'product-rock': {
          '0%, 100%': { transform: 'rotateY(-18deg) rotateX(6deg)' },
          '50%': { transform: 'rotateY(18deg) rotateX(-6deg)' },
        },
        'gold-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.25s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'product-rock': 'product-rock 4s ease-in-out infinite',
        'gold-pulse': 'gold-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
