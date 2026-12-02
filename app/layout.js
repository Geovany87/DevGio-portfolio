import { Archivo, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

// Archivo has a width axis: the name is set extra-condensed, headings at normal width.
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-text", display: "swap" });

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F3F5" },
    { media: "(prefers-color-scheme: dark)", color: "#10131F" },
  ],
};

export const metadata = {
  title: "Geovany Cardoza, full stack developer",
  description: "Full stack developer and IT specialist building fast, clear websites in Philadelphia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}