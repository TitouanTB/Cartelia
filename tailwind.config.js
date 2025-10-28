/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        violet: '#9317FD',
        orange: '#FDA735',
        rose: '#F9597C',
        coral: '#FC554F',
        dark: {
          100: '#0F1115',
          200: '#1a1d24',
          300: '#252830',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
