/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
        primary: "#0FC2C0",
        secondary: "#0DA6C2",
        accent: "#38E1D4",
        dark: "#1F2937",
        grayText: "#6B7280",
        light: "#F9FAFB",
      },
    },
    },
  plugins: [],
};
export default config;