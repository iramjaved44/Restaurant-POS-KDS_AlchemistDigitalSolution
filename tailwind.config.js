/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#140f0b',
          card: '#1e1712',
          border: '#2f241d',
          orange: '#f96316',
          amber: '#f5b82e',
        }
      }
    },
  },
  plugins: [],
}
