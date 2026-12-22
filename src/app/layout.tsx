import type { Metadata } from "next";
import { brand } from "@/brand/brand";
import { fraunces, inter } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `${brand.name} | Merkpagina`,
  description: `De kleuren en lettertypes van ${brand.name}, met een contrastcheck.`,
};

// "Gebrande Boon" wordt de CSS-variabele --gebrande-boon.
// Zo haalt ook de vormgeving van de pagina haar kleuren uit brand.json.
// Geef je een kleur een andere naam, pas dan ook de naam in de CSS-bestanden aan.
const colorVariables = Object.fromEntries(
  brand.colors.map((color) => [
    `--${color.name.toLowerCase().replaceAll(" ", "-")}`,
    color.hex,
  ]),
);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${fraunces.variable} ${inter.variable}`}
      style={colorVariables}
    >
      <body>{children}</body>
    </html>
  );
}
