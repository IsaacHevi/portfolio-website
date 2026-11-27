import localFont from "next/font/local";

export const heroItalic = localFont({
  src: "./fonts/instrument-serif-italic-latin.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-hero-italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
