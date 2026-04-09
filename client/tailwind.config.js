/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#22d3ee',
        slate: {
          950: '#0b1223',
        },
      },
      boxShadow: {
        card: '0 8px 40px rgba(15,23,42,0.35)',
      },
    },
  },
  plugins: [],
};
