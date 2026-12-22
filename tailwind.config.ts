import type { Config } from "tailwindcss";

/**
 * Design tokens from the approved PDF. This file is loaded from
 * src/app/globals.css with `@config`.
 *
 * `colors` replaces Tailwind's default palette on purpose, so only
 * brand colours can be used in the project.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    // Desktop starts above 1024px and tablet above 640px, as in the brief.
    // xs is every phone except the very smallest.
    screens: {
      xs: "360px",
      sm: "641px",
      md: "769px",
      lg: "1025px",
      xl: "1280px",
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      crimson: {
        DEFAULT: "#A8141A", // primary, header, buttons
        deep: "#8E0F14", // headings, dark sections
        dim: "#7D0D12", // boxes on dark sections
        darkest: "#5E0A0F", // footer, top bar
        night: "#2B0508", // deepest shade: dialog backdrop
      },
      vermilion: "#C8191F", // card top borders, stat numbers
      saffron: "#EF8A32", // pataka flag motif
      "glow-orange": "#E8541C", // hero radial glow
      gold: "#F6B21A", // accents, tagline band, header/footer border
      parchment: {
        DEFAULT: "#FDE2C2", // page background
        light: "#FFF1DE", // light sections
        card: "#FFF6E8", // cards
      },
      tan: {
        DEFAULT: "#F4C98F", // image placeholders
        deep: "#E5B57D", // audio progress bar
      },
      ink: "#3B0D0D", // body text
      link: "#A83A08", // links on light backgrounds
    },
    extend: {
      fontFamily: {
        // Rozha One draws Devanagari digits as Western ones, so a digits-only
        // Mukta Bold subset comes first and handles ० to ९ in headings.
        heading: [
          "var(--font-deva-digits)",
          "var(--font-rozha)",
          "var(--font-mukta)",
          "serif",
        ],
        body: ["var(--font-mukta)", "system-ui", "sans-serif"],
        // Stat numbers and sammelan tile numbers.
        numeral: ["var(--font-numeral)", "var(--font-mukta)", "sans-serif"],
      },
      backgroundImage: {
        // Set --glow-at to move the bright spot away from small text.
        "glow-banner":
          "radial-gradient(ellipse at var(--glow-at, 80% 40%), #E8541C 0%, #C8191F 45%, #A8141A 75%, #8E0F14 100%)",
      },
    },
  },
};

export default config;
