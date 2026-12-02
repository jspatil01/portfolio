/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        copper: {
          50: '#fdf6f2',
          100: '#fae8de',
          200: '#f5ceba',
          300: '#edab8a',
          400: '#e28357',
          500: '#d46636',
          600: '#be5026',
          700: '#9e3e20',
          800: '#7f341f',
          900: '#672d1d',
        },
        paper: {
          bg: '#FAF7F2',
          surface: '#F3EDE3',
          card: '#FFFFFF',
          border: '#E6DDD0',
          ink: '#181512',
          muted: '#6B6258',
        },
        carbon: {
          bg: '#0B0A09',
          surface: '#13110F',
          card: '#1A1714',
          border: '#2B2621',
          ink: '#F4EFE6',
          muted: '#A39A8E',
        }
      }
    },
  },
  plugins: [],
}
