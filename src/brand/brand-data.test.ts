import { describe, expect, it } from "vitest";
import { brand } from "./brand";

// Controleert de gegevens zelf, zodat een typefout in brand.json meteen opvalt.
describe("brand.json", () => {
  it("heeft een naam, 5 tot 8 kleuren en 2 lettertypes", () => {
    expect(brand.name).not.toBe("");
    expect(brand.colors.length).toBeGreaterThanOrEqual(5);
    expect(brand.colors.length).toBeLessThanOrEqual(8);
    expect(brand.fonts).toHaveLength(2);
  });

  it.each(brand.colors)("heeft een volledige hexcode en een rol voor $name", (color) => {
    expect(color.hex).toMatch(/^#[0-9A-F]{6}$/);
    expect(color.role).not.toBe("");
  });

  it("gebruikt elke kleurnaam en elke hexcode maar een keer", () => {
    const names = brand.colors.map((color) => color.name.toLowerCase());
    const hexes = brand.colors.map((color) => color.hex);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(hexes).size).toBe(hexes.length);
  });
});
