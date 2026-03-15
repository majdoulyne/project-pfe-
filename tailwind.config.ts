import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      
      colors: {
        primary: "#2563eb",
        primaryHover: "#1d4ed8",

        sidebar: "#0f172a",
        sidebarText: "#e2e8f0",

        background: "#f8fafc",
        card: "#ffffff",

        borderColor: "#e5e7eb",

        success: "#22c55e",
        danger: "#ef4444",
      },
    },
  },
  plugins: [daisyui],
};

export default config;