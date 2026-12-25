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
        parchment: "#F8F1DE",
        parchmentDark: "#03211C",
        teal: {
          DEFAULT: "#0A5C4F",
          dark: "#06332C",
          light: "#D8E8DC",
        },
        gold: {
          DEFAULT: "#B8862B",
          soft: "#ECD9AB",
        },
        ink: "#16241E",
      },
      fontFamily: {
        bn: ['"Hind Siliguri"', "sans-serif"],
        ar: ['"Scheherazade New"', "serif"],
      },
    },
  },
  plugins: [],
};
