import data from "./brand.json";
import { isHexColor } from "./contrast";

// De enige plek waar brand.json wordt ingelezen. De rest van de app importeert dit.
export const brand = data;

export type BrandColor = (typeof brand.colors)[number];

// Maakt van "Karamel" de hexcode "#C47A2C". Een hexcode blijft zoals hij is.
export function resolveColor(input: string): string {
  const value = input.trim();
  const brandColor = brand.colors.find(
    (color) => color.name.toLowerCase() === value.toLowerCase(),
  );

  if (brandColor) return brandColor.hex;
  if (isHexColor(value)) return value;

  const names = brand.colors.map((color) => color.name).join(", ");
  throw new Error(
    `"${input}" is geen merkkleur of hexcode. Kies uit: ${names}. Of gebruik een hexcode zoals #2B1A12.`,
  );
}
