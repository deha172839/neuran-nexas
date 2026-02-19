/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7C3AED",
        accent: "#6366F1"
      },
      boxShadow: {
        glow: "0 0 30px rgba(124,58,237,0.4)"
      }
    }
  },
  plugins: []
};
