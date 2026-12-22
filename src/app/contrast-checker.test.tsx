// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { brand, resolveColor } from "@/brand/brand";
import { ContrastChecker } from "./contrast-checker";

describe("ContrastChecker", () => {
  beforeEach(() => {
    render(<ContrastChecker colors={brand.colors} />);
  });
  afterEach(cleanup);

  const textSelect = () => screen.getByLabelText<HTMLSelectElement>("Tekstkleur");
  const backgroundSelect = () => screen.getByLabelText<HTMLSelectElement>("Achtergrondkleur");

  function choose(text: string, background: string) {
    fireEvent.change(textSelect(), { target: { value: resolveColor(text) } });
    fireEvent.change(backgroundSelect(), { target: { value: resolveColor(background) } });
  }

  // Leest de uitslag onder een kopje, bijvoorbeeld onder "Normale tekst".
  const verdict = (label: string) =>
    screen.getByRole("heading", { name: label }).parentElement?.textContent;

  it("laat je uit alle merkkleuren kiezen", () => {
    expect(textSelect().options).toHaveLength(brand.colors.length);
    expect(backgroundSelect().options).toHaveLength(brand.colors.length);
  });

  it("laat zien dat Salie op Wit AA haalt, maar AAA alleen voor grote tekst", () => {
    choose("Salie", "Wit");
    expect(screen.getByText("5,22:1")).toBeDefined();
    expect(verdict("Normale tekst")).toBe(
      "Normale tekst✓ AA Voldoet (minimaal 4,5:1)✕ AAA Voldoet niet (minimaal 7:1)",
    );
    expect(verdict("Grote tekst")).toBe(
      "Grote tekst✓ AA Voldoet (minimaal 3:1)✓ AAA Voldoet (minimaal 4,5:1)",
    );
  });

  it("keurt Karamel op Wit alleen goed voor grote tekst", () => {
    choose("Karamel", "Wit");
    expect(verdict("Normale tekst")).toContain("✕ AA Voldoet niet");
    expect(verdict("Grote tekst")).toContain("✓ AA Voldoet");
    expect(verdict("Grote tekst")).toContain("✕ AAA Voldoet niet");
  });

  it("wisselt de tekstkleur en de achtergrondkleur", () => {
    choose("Karamel", "Wit");
    fireEvent.click(screen.getByRole("button", { name: "Wissel kleuren" }));
    expect(textSelect().value).toBe(resolveColor("Wit"));
    expect(backgroundSelect().value).toBe(resolveColor("Karamel"));
  });
});
