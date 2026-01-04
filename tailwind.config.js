/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fadeIn': 'fadeIn 0.8s ease-out forwards',
        'celebrate': 'celebrate 0.6s ease-in-out',
        'shimmer': 'shimmer 2s infinite',
      },
    },
  },
  plugins: [],
}