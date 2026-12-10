import { Frank_Ruhl_Libre, Heebo, Karantina, Miriam_Libre } from "next/font/google";

/*
 * Site fonts, self-hosted at build time by next/font/google.
 * Each font is exposed as a CSS variable that styles/tokens.css reads:
 *   --font-karantina → --font-display  (Tailwind: font-display)
 *   --font-heebo     → --font-body     (Tailwind: font-body, the default)
 *   --font-frank     → --font-serif    (Tailwind: font-serif)
 *   --font-miriam    → --font-label    (Tailwind: font-label)
 * Only the above-the-fold fonts (Karantina, Heebo) are preloaded.
 */

export const karantina = Karantina({
  weight: ["400", "700"],
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-karantina",
});

export const heebo = Heebo({
  weight: ["400", "500", "700"],
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-heebo",
});

export const frank = Frank_Ruhl_Libre({
  weight: ["400", "500"],
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-frank",
  preload: false,
});

export const miriam = Miriam_Libre({
  weight: ["400", "700"],
  subsets: ["hebrew", "latin"],
  display: "swap",
  variable: "--font-miriam",
  preload: false,
});

/** Put on <html> so every font variable is defined for the whole document. */
export const fontVariables = [karantina, heebo, frank, miriam]
  .map((font) => font.variable)
  .join(" ");
