import localFont from "next/font/local";

export const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "400 700",
  variable: "--font-geist",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const instrumentSerif = localFont({
  src: "./fonts/instrument-serif-latin.woff2",
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
