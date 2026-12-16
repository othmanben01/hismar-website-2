import localFont from "next/font/local";

// Polices de la charte, hébergées dans le projet (licence SIL OFL 1.1).
// 3 fichiers seulement pour charger les pages plus vite.
export const garamond = localFont({
  src: [{ path: "./fonts/eb-garamond-latin-500-normal.woff2", weight: "500" }],
  variable: "--font-serif",
  display: "swap",
});
export const lato = localFont({
  src: [
    { path: "./fonts/lato-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/lato-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-sans",
  display: "swap",
});
