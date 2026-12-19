/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '376px',   
      'sm': '578px',  
      'md': '769px',
      'lg': '1025px',
      'xl': '1281px',
    },
    extend: {
      colors: {
        'dp-neon-green': '#20DF26FF',
        'dp-teal': '#161A1D',
        'dp-blue': '#3B82F6',
        'dp-purple': '#A855F7',
        'dp-salmon': '#F43F5E',
        'dp-yellow': '#F59E0B',
        'dp-indigo': '#6366F1',
        'dp-orange': '#F97316',
        'dp-cyan': '#06B6D4'
      }
    }
  },
  plugins: [],
}