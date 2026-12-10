/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        asfalto: "#0D0B14",
        muro: "#1A1626",
        tiza: "#F5F3FF",
        neon: {
          rosa: "#FF2BD6",
          cian: "#00F0FF",
          lima: "#B6FF00",
          amarillo: "#FFE600",
          violeta: "#9D4DFF",
        },
      },
      fontFamily: {
        grafiti: ['"Rubik Spray Paint"', "cursive"],
        cuerpo: ['"Space Grotesk"', "sans-serif"],
      },
      boxShadow: {
        "neon-rosa": "0 0 12px #FF2BD6",
        "neon-cian": "0 0 12px #00F0FF",
        "neon-lima": "0 0 12px #B6FF00",
      },
    },
  },
  plugins: [],
};