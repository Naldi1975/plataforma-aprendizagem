/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        azul: '#1e3a5f',
        'azul-claro': '#e8eef6',
        'azul-escuro': '#163052',
      }
    },
  },
  plugins: [],
}
