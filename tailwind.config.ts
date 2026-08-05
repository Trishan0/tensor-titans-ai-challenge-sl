import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          900: '#064e3b',
        },
        accent: {
          saffron: '#f59e0b',
          navy: '#0f172a',
        },
        navy: "#0F2A47",
        brass: "#C08A2E",
        paper: "#F7F5F0",
        "custom-slate": "#4A5A6A",
        success: "#2E7D5B",
        alert: "#B5423A",
        "slsi-blue": "#1E3A8A",
        "compliance-green": "#059669",
        "warning-amber": "#D97706",
        "error-red": "#DC2626",
      },
    },
  },
  plugins: [],
};
export default config;
