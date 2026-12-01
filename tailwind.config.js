/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        navy: '#10294C',
        royal: '#2459A6',
        skybrand: '#EAF2FF',
      },
    },
  },
  plugins: [],
}