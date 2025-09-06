import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["ui-sans-serif","system-ui","Inter","Arial","sans-serif"] },
      boxShadow: { card: "0 10px 25px rgba(0,0,0,0.08)" },
    },
  },
  plugins: [],
};
export default config;
