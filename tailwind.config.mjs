/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Montserrat", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        bg: {
          base: "#0B0B0F",
          surface: "#141419",
          muted: "#1B1B22",
        },
        text: {
          primary: "#F5F5F7",
          secondary: "#CFCFD6",
          tertiary: "#8A8A95",
        },
        accent: {
          main: "#820AD1",
          light: "#9F3EF0",
          dark: "#5B0C9E",
          glow: "rgba(130,10,209,0.35)",
        },
        border: {
          DEFAULT: "#23232A",
          divider: "#1C1C22",
        },
        success: "#22C55E",
        error: "#EF4444",
        warning: "#F59E0B",
      },
    },
  },
  plugins: [],
};
