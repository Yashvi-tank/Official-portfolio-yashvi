/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0a0a0a",
        accent: {
          cyan: "#22d3ee",
          lime: "#a3e635",
        }
      },
      fontFamily: {
        sans: ['Satoshi', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

