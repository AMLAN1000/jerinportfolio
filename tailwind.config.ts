import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
        script: ["Great Vibes", "Georgia", "serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
      },
      boxShadow: {
        soft: "0 1px 2px hsl(var(--shadow) / 0.06), 0 12px 32px -12px hsl(var(--shadow) / 0.18)",
        glow: "0 10px 30px -10px hsl(var(--primary) / 0.55)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.06)" },
          "66%": { transform: "translate(-25px,20px) scale(0.96)" },
        },
        bob: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        toast: { from: { opacity: "0", transform: "translate(-50%, 12px)" }, to: { opacity: "1", transform: "translate(-50%, 0)" } },
      },
      animation: {
        float: "float 18s ease-in-out infinite",
        "float-slow": "float 26s ease-in-out infinite reverse",
        "spin-slow": "spin 28s linear infinite",
        bob: "bob 5s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        toast: "toast .3s ease-out",
      },
    },
  },
} satisfies Config;
