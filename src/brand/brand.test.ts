import { describe, expect, it } from "vitest";
import { brand, resolveColor } from "./brand";

describe("resolveColor", () => {
  it("vindt elke merkkleur op naam", () => {
    for (const color of brand.colors) {
      expect(resolveColor(color.name)).toBe(color.hex);
    }
  });

  it("let niet op hoofdletters en spaties eromheen", () => {
    expect(resolveColor("  gebrande boon ")).toBe("#6F4326");
  });

  it("laat een hexcode zoals hij is", () => {
    expect(resolveColor("#123456")).toBe("#123456");
  });

  it("noemt bij een onbekende kleur welke kleuren wel mogen", () => {
    expect(() => resolveColor("paars")).toThrow(/"paars" is geen merkkleur.*Espresso.*Wit/);
  });
});
