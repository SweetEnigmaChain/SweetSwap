/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          mono: {
            black: "#000000",
            950: "#000000",
            900: "#111111",
            850: "#1a1a1a",
            800: "#1a1a1a",
            700: "#333333",
            600: "#666666",
            500: "#999999",
            200: "#e5e5e5",
            white: "#ffffff"
          }
        },
        fontFamily: {
          sans: [
            "Inter",
            "Space Grotesk",
            "Geist",
            "ui-sans-serif",
            "system-ui",
            "sans-serif"
          ]
        },
        borderRadius: {
          ui: "10px"
        }
      }
    },
    plugins: []
  };