import { describe, expect, it } from "vitest";
import { findBannedWords } from "./banned-words";

describe("findBannedWords", () => {
  it("vindt niets in een goede tekst", () => {
    expect(findBannedWords("Vers gebrande koffie, rustig gezet.")).toEqual([]);
  });

  it("telt een woord en let niet op hoofdletters of leestekens", () => {
    expect(findBannedWords("Goedkoop! Ja, echt goedkoop.")).toEqual([
      { word: "goedkoop", alternative: "betaalbaar", count: 2 },
    ]);
  });

  it("vindt een combinatie van woorden", () => {
    expect(findBannedWords("Ook to  go.")).toMatchObject([{ word: "to go" }]);
  });

  it("vindt ook de schrijfwijze met een streepje", () => {
    expect(findBannedWords("Koffie to-go.")).toMatchObject([{ word: "to-go" }]);
  });

  it("zoekt alleen hele woorden", () => {
    expect(findBannedWords("De goedkoopste koffie, photo gogo.")).toEqual([]);
  });
});
