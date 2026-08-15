import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--primary-foreground))",
        },
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem",
      },
      keyframes: {
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,210,255,0.15)" },
          "50%": { boxShadow: "0 0 40px rgba(0,210,255,0.30)" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100vh)" },
          "100%": { transform: "translateY(100vh)" },
        },
        glitch: {
          "0%": { clipPath: "inset(20% 0 60% 0)", transform: "translate(0,0)" },
          "20%": { clipPath: "inset(60% 0 5% 0)", transform: "translate(-2px,1px)" },
          "40%": { clipPath: "inset(10% 0 70% 0)", transform: "translate(2px,-1px)" },
          "60%": { clipPath: "inset(75% 0 5% 0)", transform: "translate(-1px,2px)" },
          "80%": { clipPath: "inset(5% 0 80% 0)", transform: "translate(1px,-2px)" },
          "100%": { clipPath: "inset(40% 0 40% 0)", transform: "translate(0,0)" },
        },
        "float-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gradient-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "counter-bounce": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "cursor-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        "fade-rise": "fade-rise 0.9s ease-out both",
        "fade-rise-delay": "fade-rise 0.9s ease-out 0.2s both",
        "fade-rise-delay-2": "fade-rise 0.9s ease-out 0.4s both",
        "fade-rise-delay-3": "fade-rise 0.9s ease-out 0.6s both",
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        "scan-line": "scan-line 8s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
