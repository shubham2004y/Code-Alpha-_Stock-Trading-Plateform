/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#030712',
          secondary: '#0b0f19',
          card: 'rgba(17, 24, 39, 0.7)',
          'card-hover': 'rgba(26, 36, 57, 0.8)',
        },
        accent: {
          primary: '#6366f1',
          secondary: '#4f46e5',
          glow: 'rgba(99, 102, 241, 0.15)',
        },
        success: {
          DEFAULT: '#10b981',
          bg: 'rgba(16, 185, 129, 0.1)',
          border: 'rgba(16, 185, 129, 0.2)',
        },
        danger: {
          DEFAULT: '#f43f5e',
          bg: 'rgba(244, 63, 94, 0.1)',
          border: 'rgba(244, 63, 94, 0.2)',
        },
        muted: '#94a3b8',
        border: 'rgba(255, 255, 255, 0.08)',
        'border-hover': 'rgba(99, 102, 241, 0.4)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Outfit', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at 50% 0%, #111428 0%, #030712 100%)',
      }
    },
  },
  plugins: [],
}
