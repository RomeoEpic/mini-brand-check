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

  it("laat je uit alle merkkleuren kiezen", () => {
    expect(textSelect().options).toHaveLength(brand.colors.length);
    expect(backgroundSelect().options).toHaveLength(brand.colors.length);
  });

  it("keurt Salie op Wit goed voor alle tekst", () => {
    choose("Salie", "Wit");
    expect(screen.getByText("5,22:1")).toBeDefined();
    expect(screen.getByText("Normale tekst: voldoet aan AA")).toBeDefined();
    expect(screen.getByText("Grote tekst: voldoet aan AA")).toBeDefined();
  });

  it("keurt Karamel op Wit alleen goed voor grote tekst", () => {
    choose("Karamel", "Wit");
    expect(screen.getByText("Normale tekst: voldoet niet aan AA")).toBeDefined();
    expect(screen.getByText("Grote tekst: voldoet aan AA")).toBeDefined();
  });

  it("wisselt de tekstkleur en de achtergrondkleur", () => {
    choose("Karamel", "Wit");
    fireEvent.click(screen.getByRole("button", { name: "Wissel kleuren" }));
    expect(textSelect().value).toBe(resolveColor("Wit"));
    expect(backgroundSelect().value).toBe(resolveColor("Karamel"));
  });
});
