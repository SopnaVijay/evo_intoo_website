/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        eclipse: {
          50: '#f5f5ff',
          100: '#e5e4fb',
          200: '#c9c6ee',
          300: '#aca6df',
          400: '#8686ac',
          500: '#68698b',
          600: '#4b4c6b',
          700: '#343257',
          800: '#1d1b3b',
          900: '#0f0e47',
        },
      },
    },
  },
  plugins: [],
}


