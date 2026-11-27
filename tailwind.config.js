/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f9',
          100: '#dce5f1',
          200: '#bdcfe4',
          300: '#91b1d2',
          400: '#5e8ebe',
          500: '#3c71a8',
          600: '#2c588b',
          700: '#234670',
          800: '#1e3c5f',
          900: '#0f2744',
          950: '#09182b',
        },
        accent: {
          light: '#e0f2fe',
          DEFAULT: '#0284c7',
          sky: '#38bdf8',
          hover: '#0369a1',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
