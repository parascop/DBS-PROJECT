/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff5ef",
          100: "#ffe6d5",
          300: "#ffb38a",
          500: "#ff8a4c",
          600: "#ff6b2c",
          700: "#d9480f"
        },
        surface: {
          DEFAULT: "#f6f1e8",
          100: "#fffdf8",
          200: "#efe6d7"
        },
        ink: {
          DEFAULT: "#171717",
          soft: "#44403c"
        },
        accent: {
          yellow: "#ffd54f",
          green: "#cfe98d",
          pink: "#ff90e8"
        }
      },
      fontFamily: {
        display: ["Space Grotesk", "Source Sans 3", "sans-serif"],
        sans: ["Source Sans 3", "Arial", "sans-serif"]
      },
      boxShadow: {
        card: "0 18px 40px rgba(23, 23, 23, 0.08)",
        panel: "0 24px 60px rgba(23, 23, 23, 0.10)",
        floating: "0 12px 30px rgba(23, 23, 23, 0.12)"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};
