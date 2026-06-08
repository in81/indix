/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          900: '#0a0e17',
          800: '#101827',
          blue: '#00f0ff',
          red: '#ff0055',
          green: '#10b981'
        }
      }
    },
  },
  plugins: [],
}
