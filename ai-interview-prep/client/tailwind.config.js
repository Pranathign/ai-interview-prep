/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eeeefc',
          100: '#dcdcf9',
          400: '#7d7df0',
          500: '#5b5bd6',
          600: '#4a4ac2',
          700: '#3c3ca3',
        },
        ink: '#10182b',
        paper: '#f6f7fb',
        night: '#0e1017',
        panel: '#161a24',
        edge: '#242a38',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
