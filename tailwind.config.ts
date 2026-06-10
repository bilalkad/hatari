import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // --- shadcn primitive tokens (HSL via CSS vars) ---
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        // --- HATARI brand tokens (exact hex from the shield logo) ---
        ink: "#0B0B0C",
        char: "#1D1C17",
        steel: "#14181C",
        "hatari-blue": "#1092D4",
        "blue-deep": "#0A6BA0",
        gold: "#E8E929",
        "gold-soft": "#C9C734",
        laurel: "#1B6748",
        "laurel-lit": "#2E9462",
        mist: "#B6D6DE",
        paper: "#F4F6F7",
      },
      fontFamily: {
        display: ["var(--font-display)", "Oswald", "sans-serif"],
        body: ["var(--font-body)", "Sora", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "Sora", "system-ui", "sans-serif"],
      },
      fontSize: {
        // fluid scale from CLAUDE.md
        h1: ["clamp(2.6rem, 6vw, 5rem)", { lineHeight: "0.98", letterSpacing: "-0.01em" }],
        h2: ["clamp(2rem, 4vw, 3.2rem)", { lineHeight: "1.02", letterSpacing: "-0.005em" }],
        h3: ["1.5rem", { lineHeight: "1.15" }],
        body: ["1.0625rem", { lineHeight: "1.6" }],
        caption: ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.04em" }],
      },
      borderColor: {
        line: "rgba(182,214,222,0.14)", // --line hairline on dark
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        // The signature "patrol" sweep: a light travels the perimeter of a panel.
        patrol: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        // Conic perimeter rotation used by the shield-frame variant.
        "patrol-rotate": {
          to: { "--patrol-angle": "360deg" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        patrol: "patrol 6s linear infinite",
        "patrol-rotate": "patrol-rotate 6s linear infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
