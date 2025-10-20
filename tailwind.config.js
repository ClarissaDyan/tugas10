/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          25:  "#fff7fb",
          50:  "#fff0f6",
          100: "#ffe4ef",
          200: "#ffb8d2",
          300: "#ff8db6",
          400: "#ff6aa3",
          500: "#f84d95",
          600: "#e13683",   
          700: "#be2a6b",
          800: "#931f53",
          900: "#5b1332",
        },
      },
    },
  },
  plugins: [],
};
