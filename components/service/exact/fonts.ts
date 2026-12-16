import localFont from "next/font/local";

/* Fonts of service designs 5 to 9. The rest of the website does not load them. */

const barlow = localFont({
  src: [
    { path: "../../../app/fonts/barlow-400.woff2", weight: "400" },
    { path: "../../../app/fonts/barlow-500.woff2", weight: "500" },
    { path: "../../../app/fonts/barlow-600.woff2", weight: "600" },
    { path: "../../../app/fonts/barlow-700.woff2", weight: "700" },
    { path: "../../../app/fonts/barlow-800.woff2", weight: "800" },
  ],
  variable: "--font-barlow",
});
const barlowSemi = localFont({
  src: [
    { path: "../../../app/fonts/barlow-semi-condensed-500.woff2", weight: "500" },
    { path: "../../../app/fonts/barlow-semi-condensed-700.woff2", weight: "700" },
    { path: "../../../app/fonts/barlow-semi-condensed-800.woff2", weight: "800" },
  ],
  variable: "--font-barlow-semi",
});
const openSans = localFont({ src: "../../../app/fonts/open-sans.woff2", weight: "300 800", variable: "--font-open-sans" });

export const fontVariables = `${barlow.variable} ${barlowSemi.variable} ${openSans.variable}`;
