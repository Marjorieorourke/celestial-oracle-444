import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#05040b",
        foreground: "#ffffff",
      },
      boxShadow: {
        glow: "0 0 80px rgba(168, 85, 247, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
