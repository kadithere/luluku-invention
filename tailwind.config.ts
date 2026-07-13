import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1B5E3A",
        secondary: "#4CAF7D",
        "green-bg": "#E8F5EE",
        accent: "#F5F5F5",
        "accent-text": "#3D2A00",
      },
    },
  },
} satisfies Config;
