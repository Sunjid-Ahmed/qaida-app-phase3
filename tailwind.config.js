/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        parchment: "#EAFFF5",
        parchmentDark: "#06231C",
        teal: {
          DEFAULT: "#00A878",
          dark: "#007A5C",
          light: "#DFF7EE",
        },
        gold: {
          DEFAULT: "#00A878",
          soft: "#BFF0DD",
        },
        ink: "#12312A",
      },
      fontFamily: {
        bn: ['"Hind Siliguri"', "sans-serif"],
        ar: ['"Scheherazade New"', "serif"],
      },
    },
  },
  plugins: [],
};
