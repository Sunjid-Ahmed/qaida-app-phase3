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
        parchment: "#FAF6EE",
        parchmentDark: "#121715",
        teal: {
          DEFAULT: "#0B4F4A",
          dark: "#073833",
          light: "#DCEAE8",
        },
        gold: {
          DEFAULT: "#C9922B",
          soft: "#E9D3A3",
        },
        ink: "#1F2421",
      },
      fontFamily: {
        bn: ['"Hind Siliguri"', "sans-serif"],
        ar: ['"Scheherazade New"', "serif"],
      },
    },
  },
  plugins: [],
};
