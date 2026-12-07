import type { Config } from "tailwindcss";

const cloth = {
  50: "#E8F8EF", 100: "#C8EFD9", 200: "#94DFB6", 300: "#5CC98F", 400: "#2FB070",
  500: "#12965A", 600: "#0A7F50", 700: "#0B6642", 800: "#0C5136", 900: "#0B422D", 950: "#04251A",
};
const giltScale = {
  50: "#FFF9E6", 100: "#FEEFBF", 200: "#FDDF80", 300: "#FBCB3F", 400: "#F9B208",
  500: "#DD9A04", 600: "#B57A03", 700: "#8C5D06", 800: "#6E490B", 900: "#5A3C0D", 950: "#341F03",
};

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["'Literata Variable'", "Georgia", "serif"],
      },
      colors: {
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
        // Projede yaygın kullanılan paletler kimliğe göre yeniden tanımlandı:
        // gray  -> yeşile çalan nötr (mürekkep/kağıt)
        // amber -> cilt yeşili
        // orange -> yaldız hardalı
        gray: {
          50: "#F6F7F3", 100: "#EDEFE9", 200: "#DDE1D8", 300: "#C4CAC0", 400: "#979F94",
          500: "#556054", 600: "#3B453B", 700: "#2A322B", 800: "#262D28", 900: "#18201B", 950: "#0F1512",
        },
        amber: cloth,
        orange: giltScale,
        // Kimlik dışı renkler iki ana tona bağlandı (yeşil / yaldız).
        // Anlam taşıyan red, green, yellow olduğu gibi bırakıldı.
        blue: cloth, sky: cloth, cyan: cloth, teal: cloth, emerald: cloth, indigo: cloth,
        purple: giltScale, violet: giltScale, fuchsia: giltScale, pink: giltScale, rose: giltScale,
        gilt: "hsl(var(--gilt))",

      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 2s infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
