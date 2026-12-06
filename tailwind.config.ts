import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#060b1c", navy: "#0b1530", deep: "#101d40",
        ivory: "#f3ecdc", gold: "#c9a96a", mist: "#7f98c4",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Hanken Grotesk Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
