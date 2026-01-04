/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medred: "#D90429",     // Medical Red (Primary)
        meddark: "#9B021D",    // Deep Medical Red
        medbg: "#FFF5F5",      // Soft medical background tint
        medtext: "#1E1E1E",    // Dark text
        medblue: "#2B2D42",    // Dark blue-gray (for headings)
      },

      fontFamily: {
        inter: ["Inter", "sans-serif"],   // Clean modern font
      },

      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.08)",
        glow: "0 0 25px rgba(217, 4, 41, 0.4)", // red glow
      },

      transitionDuration: {
        400: "400ms",
        600: "600ms",
      }
    },
  },
  corePlugins: {
    preflight: true,
  },
};
