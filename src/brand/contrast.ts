// Minimale contrastratio's volgens WCAG 2.
export const WCAG_MINIMUM = {
  AA: { normal: 4.5, large: 3 },
  AAA: { normal: 7, large: 4.5 },
} as const;

// De pagina en de MCP-server gebruiken allebei deze uitleg.
export const LARGE_TEXT_EXPLANATION =
  "Grote tekst is minstens 24 px, of minstens 18,66 px als de tekst vet is.";

export type ContrastResult = {
  ratio: number;
  AA: { normal: boolean; large: boolean };
  AAA: { normal: boolean; large: boolean };
};

const HEX_COLOR = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

export function isHexColor(value: string): boolean {
  return HEX_COLOR.test(value.trim());
}

// "#2B1A12" wordt [43, 26, 18]. De korte vorm "#FFF" mag ook.
function hexToRgb(hex: string): number[] {
  const match = HEX_COLOR.exec(hex.trim());
  if (!match) {
    throw new Error(`"${hex}" is geen geldige hexkleur. Gebruik bijvoorbeeld #2B1A12.`);
  }

  const digits =
    match[1].length === 3
      ? [...match[1]].map((digit) => digit + digit).join("")
      : match[1];

  return [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16));
}

// Hoe licht een kleur is voor het oog: 0 is zwart, 1 is wit.
// Groen telt het zwaarst mee, omdat we dat het felst zien.
function luminance(hex: string): number {
  const [red, green, blue] = hexToRgb(hex).map((value) => {
    const channel = value / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function checkContrast(foreground: string, background: string): ContrastResult {
  const a = luminance(foreground);
  const b = luminance(background);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

  const meets = (minimum: { normal: number; large: number }) => ({
    normal: ratio >= minimum.normal,
    large: ratio >= minimum.large,
  });

  return {
    // Naar beneden afgerond: 4,499 mag geen 4,5 lijken, want dat haalt AA niet.
    // De kleine marge vangt rekenfouten achter de komma op.
    ratio: Math.floor(ratio * 100 + 1e-6) / 100,
    AA: meets(WCAG_MINIMUM.AA),
    AAA: meets(WCAG_MINIMUM.AAA),
  };
}
