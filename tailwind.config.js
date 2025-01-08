/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Make Work Sans the default sans-serif font
        aclonica: ["Aclonica", "sans-serif"],
      },
      colors: {
        Text: "#EC7160",
        para: "#898989",
      },
    },
  },
  plugins: [],
};
