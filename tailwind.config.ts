import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // 라이트: 잎 / 다크: 밤의 숲
        leaf: { 50: "#eef4ea", 100: "#dce8d5", 300: "#a3c195", 600: "#3f7040", 900: "#1c3322" },
        night: { 950: "#0f1a14", 900: "#18271e", 700: "#2f4637" },
      },
      fontFamily: {
        sans: ["Pretendard Variable", "Pretendard", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
