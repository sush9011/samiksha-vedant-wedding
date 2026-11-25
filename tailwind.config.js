/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          primary: "#7d2732",
          secondary: "#667049",
          background: "#fcf1e0",
          softLine: "rgba(125, 39, 50, 0.28)",
          gold: "#c5a059",
          goldLight: "#e6d5b8",
        },
      },
      fontFamily: {
        viaoda: ['"Viaoda Libre"', "serif"],
        baskerville: ['"Baskervville"', '"Baskerville"', "serif"],
        playfair: ['"Playfair Display"', "serif"],
        pattaya: ['"Pattaya"', "cursive"],
        serif: ['"Times New Roman"', "Times", "serif"],
        sans: ['"Roboto"', "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.85' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sealSpin: {
          '0%': { transform: 'scale(0.8) rotate(-10deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        }
      },
      animation: {
        float: 'float 3.5s ease-in-out infinite',
        pulseSlow: 'pulseSlow 2.5s ease-in-out infinite',
        fadeIn: 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        sealSpin: 'sealSpin 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};

