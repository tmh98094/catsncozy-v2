/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        display: ['Fredoka', 'sans-serif'],
        sans: ['Jost', 'sans-serif'],
      },
      colors: {
        'cat-blue': '#B1CEEB',
        'cat-sky': '#7FBBDD',
        'cat-yellow': '#F6D110',
        'cat-amber': '#FFC22F',
        'cat-cream': '#FFF9C7',
        'cat-pale-blue': '#E6F2F4',
        'cat-orange': '#FFAD60',
        'cat-tangerine': '#F58B05',
        'cat-red': '#FF8585',
        'cat-green': '#A0E8AF',
        'cat-purple': '#D4B3FF',
        'cat-black': '#1a1a1a',
      },
      zIndex: {
        dropdown: '20',
        sticky: '30',
        header: '40',
        backdrop: '50',
        modal: '60',
      },
    },
  },
  plugins: [],
};
