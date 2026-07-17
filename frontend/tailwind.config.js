/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        ivory: { 50: '#F7F5F0', 100: '#EDEAE3', 200: '#E2DED6' },
        emerald: {
          primary: '#7DBDA0',
          dark: '#5C9D7F',
          light: '#A5D6BC',
          pale: '#EDF6F0',
          footer: '#3D7A62',
        },
        gold: { DEFAULT: '#D4AF37', light: '#F5E6B8', pale: '#FDF8EC' },
        charcoal: '#2D2D2D',
        slate: { body: '#6B7280', light: '#9CA3AF' },
        border: '#D5D0C8',
      },
    },
  },
  plugins: [],
}
