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
        parchment: "#F2ECDC",
        parchmentDark: "#14201D",
        teal: {
          DEFAULT: "#0F766E",
          dark: "#0B5F57",
          light: "#E6F2EF",
        },
        gold: {
          DEFAULT: "#B98A2F",
          soft: "#E9DCB8",
        },
        ink: "#20302A",
      },
      fontFamily: {
        bn: ['"Hind Siliguri"', "sans-serif"],
        ar: ['"Scheherazade New"', "serif"],
      },
    },
  },
  plugins: [],
};
