import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        surface: "#131313",
        "surface-low": "#1b1c1c",
        border: "#222222",
        rust: "#FF3E00",
        cyan: "#00F0FF",
        bone: "#e5e2e1",
        ash: "#c4c7c7",
      },
      fontFamily: {
        display: ["Monument Extended", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "0px",
        xl: "0px",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
