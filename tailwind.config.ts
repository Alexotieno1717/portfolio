import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-purple": "#C778DD",
        "primary-gray": "#ABB2BF",
        "primary-dark-blue": "#282C33",
      },
      fontFamily: {
        dossier: ["var(--font-dossier)", "ui-sans-serif", "system-ui", "sans-serif"],
        "dossier-mono": [
          "var(--font-dossier-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
