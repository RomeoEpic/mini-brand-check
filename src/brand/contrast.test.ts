import { describe, expect, it } from "vitest";
import { checkContrast } from "./contrast";

describe("checkContrast", () => {
  it("geeft 21 voor zwart op wit", () => {
    expect(checkContrast("#000000", "#FFFFFF").ratio).toBe(21);
  });

  it("geeft 1 voor twee dezelfde kleuren", () => {
    expect(checkContrast("#C47A2C", "#C47A2C").ratio).toBe(1);
  });

  it("geeft dezelfde ratio als je de kleuren omdraait", () => {
    expect(checkContrast("#6F4326", "#FAF5EC")).toEqual(
      checkContrast("#FAF5EC", "#6F4326"),
    );
  });

  it("keurt een middenkleur alleen goed voor grote tekst", () => {
    const result = checkContrast("#C47A2C", "#FFFFFF");
    expect(result.AA).toEqual({ normal: false, large: true });
    expect(result.AAA).toEqual({ normal: false, large: false });
  });

  it("legt de AA-grens tussen #767676 en #777777 op wit", () => {
    expect(checkContrast("#767676", "#FFFFFF").AA.normal).toBe(true);
    expect(checkContrast("#777777", "#FFFFFF").AA.normal).toBe(false);
  });

  it("legt de grens voor grote tekst tussen #949494 en #959595 op wit", () => {
    expect(checkContrast("#949494", "#FFFFFF").AA.large).toBe(true);
    expect(checkContrast("#959595", "#FFFFFF").AA.large).toBe(false);
  });

  it("legt de AAA-grens tussen #595959 en #5A5A5A op wit", () => {
    expect(checkContrast("#595959", "#FFFFFF").AAA.normal).toBe(true);
    expect(checkContrast("#5A5A5A", "#FFFFFF").AAA.normal).toBe(false);
  });

  it("legt de AAA-grens voor grote tekst tussen #767676 en #777777 op wit", () => {
    expect(checkContrast("#767676", "#FFFFFF").AAA.large).toBe(true);
    expect(checkContrast("#777777", "#FFFFFF").AAA.large).toBe(false);
  });

  it("accepteert korte hexcodes en kleine letters", () => {
    expect(checkContrast("#000", "#fff").ratio).toBe(21);
  });

  it.each(["", "blauw", "#12", "#GGGGGG", "#12345"])(
    "geeft een duidelijke fout bij ongeldige invoer: '%s'",
    (invalid) => {
      expect(() => checkContrast(invalid, "#FFFFFF")).toThrow("geen geldige hexkleur");
    },
  );
});
