import { expect, it, vi } from "vitest";
import { brand } from "@/brand/brand";
import { fontFamilies } from "./fonts";

// Next.js laadt lettertypes tijdens het bouwen. In een test doen we alsof.
vi.mock("next/font/google", () => ({
  Fraunces: () => ({ variable: "" }),
  Inter: () => ({ variable: "" }),
}));

it.each(brand.fonts)("kan het lettertype $name uit brand.json tonen", (font) => {
  expect(fontFamilies).toHaveProperty(font.name);
});
