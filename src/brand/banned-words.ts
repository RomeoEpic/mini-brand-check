import { brand } from "./brand";

export type BannedWordMatch = { word: string; alternative: string; count: number };

// Zoekt hele woorden en let niet op hoofdletters. Zo vindt "goedkoop" wel "Goedkoop!",
// maar niet "goedkoopste". Andere vormen van een woord zet je apart in brand.json.
export function findBannedWords(text: string): BannedWordMatch[] {
  return brand.bannedWords
    .map(({ word, alternative }) => ({
      word,
      alternative,
      count: text.match(wholeWord(word))?.length ?? 0,
    }))
    .filter((match) => match.count > 0);
}

function wholeWord(word: string): RegExp {
  const pattern = word
    .replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&")
    .replace(/\s+/g, "\\s+");

  // Voor en na het woord mag geen letter of cijfer staan.
  return new RegExp(`(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`, "giu");
}
