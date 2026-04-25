/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4a6fa5',
        secondary: '#166678',
        accent: '#f27d52',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
