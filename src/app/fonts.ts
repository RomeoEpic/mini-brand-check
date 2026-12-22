import { Fraunces, Inter } from "next/font/google";

export const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-heading" });
export const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

// Next.js moet lettertypes vooraf kennen, dus alleen een naam uit brand.json is niet genoeg.
// Een nieuw lettertype in brand.json voeg je ook hier toe.
export const fontFamilies: Record<string, string> = {
  Fraunces: "var(--font-heading)",
  Inter: "var(--font-body)",
};
