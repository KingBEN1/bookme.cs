import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: { 500: "#6366f1", 600: "#5458ee" } },
      boxShadow: { "soft-3d": "0 20px 40px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.05)" },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] }
    }
  }, plugins: [] };
export default config;
