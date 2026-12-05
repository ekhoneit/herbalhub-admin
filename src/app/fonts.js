// Fonts are stored in ./fonts so the build never downloads from Google Fonts
// (a failed download there breaks the whole build). next/font needs literal values here.
import localFont from "next/font/local";

export const inter = localFont({
  src: "./fonts/inter-latin-300-800.woff2",
  weight: "300 800",
  variable: "--font-inter",
  display: "swap",
});

export const manrope = localFont({
  src: "./fonts/manrope-latin-400-800.woff2",
  weight: "400 800",
  variable: "--font-manrope",
  display: "swap",
});

// Hind Siliguri: Bangla and Latin letters are separate files, joined in one CSS variable below
const hindBengali = localFont({
  src: [
    { path: "./fonts/hind-siliguri-bengali-300.woff2", weight: "300" },
    { path: "./fonts/hind-siliguri-bengali-400.woff2", weight: "400" },
    { path: "./fonts/hind-siliguri-bengali-500.woff2", weight: "500" },
    { path: "./fonts/hind-siliguri-bengali-600.woff2", weight: "600" },
    { path: "./fonts/hind-siliguri-bengali-700.woff2", weight: "700" },
  ],
  declarations: [{ prop: "unicode-range", value: "U+0951-0952, U+0964-0965, U+0980-09FE, U+1CD0, U+1CD2, U+1CD5-1CD6, U+1CD8, U+1CE1, U+1CEA, U+1CED, U+1CF2, U+1CF5-1CF7, U+200C-200D, U+20B9, U+25CC, U+A8F1, U+11DF0-11DF1" }],
  adjustFontFallback: false,
  preload: false,
  display: "swap",
});

const hindLatin = localFont({
  src: [
    { path: "./fonts/hind-siliguri-latin-300.woff2", weight: "300" },
    { path: "./fonts/hind-siliguri-latin-400.woff2", weight: "400" },
    { path: "./fonts/hind-siliguri-latin-500.woff2", weight: "500" },
    { path: "./fonts/hind-siliguri-latin-600.woff2", weight: "600" },
    { path: "./fonts/hind-siliguri-latin-700.woff2", weight: "700" },
  ],
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  adjustFontFallback: false,
  preload: false,
  display: "swap",
});

export const hindSiliguriStyle = {
  "--font-hind-siliguri": `${hindBengali.style.fontFamily}, ${hindLatin.style.fontFamily}`,
};
