/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cookie-yellow': '#ffd670',
        'cookie-orange': '#ff9770',
        'cookie-blue': '#70d6ff', 
        'cookie-pink': '#ff70a6',
        'cookie-green': '#e9ff70',
        'cookie-dark': '#242424',
      }
    },
  },
  plugins: [],
}