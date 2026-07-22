import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F2EB",
        beige: "#E7D6C3",
        taupe: "#B89B84",
        caramel: "#B77B46",
        mocha: "#5A3A22",
        gold: "#C9A24B",
      },
      fontFamily: {
        script: ["var(--font-great-vibes)"],
        heading: ["var(--font-cormorant)"],
        body: ["var(--font-poppins)"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(6deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      boxShadow: {
        soft: "0 20px 60px -15px rgba(90, 58, 34, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
