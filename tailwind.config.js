/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0A',
        'obsidian-border': '#1E1E1E',
        gold: '#B89B5E',
        ivory: '#F0EBE0',
        'ivory-dim': '#9A8E80',
        sage: '#5C8050',
        ember: '#C0441C',
      },
      fontFamily: {
        heading: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
