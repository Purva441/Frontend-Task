/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandPrimary: "#4F46E5",
        brandSecondary: "#1E1B4B",
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        panel: "0 10px 30px rgba(30, 27, 75, 0.08)",
      },
    },
  },
  plugins: [],
};
