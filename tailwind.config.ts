import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // 흰 화면 + 크림색 카드, 주요 버튼에만 청록색을 씁니다.
        ink: "#17181a",
        cream: "#f6f1eb",
        mist: "#e7e8e3",
        kingfisher: { 300: "#6cc5cd", 600: "#0a7a84", 700: "#075f67" },
        night: { 950: "#121315", 900: "#1d1f21", 700: "#303336" },
      },
      fontFamily: {
        sans: ["Pretendard Variable", "Pretendard", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
