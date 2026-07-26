import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── Noir & Oxblood palette (spec §1) ──────────────────────────────
      // BINDING CONTRAST RULE (§1.1): oxblood.DEFAULT (#6B1E2B) is a
      // FILL / BORDER color ONLY — buttons, active underlines, thick
      // dividers, solid tag-chip backgrounds. It measures ~1.7:1 on noir
      // and is effectively invisible as text. The moment oxblood must
      // render as TEXT on noir/surface (SALE label, price highlight, small
      // caption), use oxblood.bright (#D65068) — the only oxblood safe as
      // small text on dark (4.5:1, AA). Body text = bone, captions = taupe.
      colors: {
        noir: {
          DEFAULT: "#0E0D10", // base background — warm near-black
          surface: "#1B191D", // card/section surface, one step up
        },
        oxblood: {
          DEFAULT: "#6B1E2B", // FILL / BORDER ONLY — never small text on dark
          bright: "#D65068", // the ONLY oxblood safe as small text on noir
        },
        bone: {
          DEFAULT: "#EDE7DD", // primary text on dark surfaces
        },
        taupe: {
          DEFAULT: "#8C857C", // secondary text, captions
        },
        pewter: {
          DEFAULT: "#A9A29A", // thin dividers, metallic borders — sparing
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"], // Bodoni Moda — H1/H2, product names
        body: ["var(--font-body)", "sans-serif"], // Inter — body/UI
      },
    },
  },
  plugins: [],
};
export default config;
