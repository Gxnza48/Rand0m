/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        "surface": "#0e0e0e",
        "on-error": "#490013",
        "on-tertiary-container": "#570018",
        "on-error-container": "#ffb2b9",
        "tertiary-fixed-dim": "#fa7c8b",
        "surface-container-low": "#131313",
        "on-primary": "#47007c",
        "on-secondary": "#001e4a",
        "error-dim": "#d73357",
        "on-primary-container": "#360061",
        "inverse-surface": "#fcf8f8",
        "on-tertiary": "#680921",
        "secondary-fixed": "#bfd1ff",
        "surface-container-high": "#201f1f",
        "surface-bright": "#2c2c2c",
        "outline-variant": "#494847",
        "secondary-dim": "#699cff",
        "error-container": "#a70138",
        "surface-container": "#1a1919",
        "primary": "#cc97ff",
        "surface-container-lowest": "#000000",
        "on-surface": "#ffffff",
        "inverse-primary": "#842cd3",
        "surface-dim": "#0e0e0e",
        "secondary": "#699cff",
        "on-tertiary-fixed-variant": "#711227",
        "primary-dim": "#9c48ea",
        "error": "#ff6e84",
        "primary-fixed-dim": "#b971ff",
        "primary-fixed": "#c284ff",
        "secondary-container": "#005ac2",
        "tertiary": "#ff95a0",
        "on-secondary-fixed": "#003271",
        "on-background": "#ffffff",
        "tertiary-fixed": "#ff909c",
        "surface-variant": "#262626",
        "primary-container": "#c284ff",
        "outline": "#777575",
        "on-secondary-container": "#f7f7ff",
        "surface-container-highest": "#262626",
        "on-tertiary-fixed": "#39000d",
        "tertiary-container": "#fe7e8e",
        "tertiary-dim": "#f47786",
        "background": "#0e0e0e",
        "on-surface-variant": "#adaaaa",
        "on-primary-fixed-variant": "#430076",
        "secondary-fixed-dim": "#a9c4ff",
        "inverse-on-surface": "#565554",
        "on-primary-fixed": "#000000",
        "surface-tint": "#cc97ff",
        "on-secondary-fixed-variant": "#004da8",
        
        // Shadcn fallbacks mapping to new theme:
        border: "#262626", // surface-variant roughly
        input: "#494847", // outline-variant roughly
        ring: "#cc97ff", // primary
        foreground: "#ffffff", // on-surface
        destructive: {
          DEFAULT: "#ff6e84",
          foreground: "#490013",
        },
        muted: {
          DEFAULT: "#1a1919",
          foreground: "#adaaaa",
        },
        accent: {
          DEFAULT: "#1a1919", // surface-container
          foreground: "#cc97ff", // primary
        },
        popover: {
          DEFAULT: "#262626",
          foreground: "#ffffff",
        },
        card: {
          DEFAULT: "#131313", // surface-container-low
          foreground: "#ffffff",
        },
      },
      fontFamily: {
        "headline": ["Manrope", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Space Grotesk", "sans-serif"],
        "manrope": ["Manrope", "sans-serif"],
        "inter": ["Inter", "sans-serif"],
        "space-grotesk": ["Space Grotesk", "sans-serif"]
      },
      borderRadius: {
        lg: "2rem",
        md: "1rem",
        sm: "0.5rem",
        DEFAULT: "1rem",
        xl: "3rem",
        full: "9999px"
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
