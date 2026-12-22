import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { findBannedWords } from "../brand/banned-words";
import { brand, resolveColor } from "../brand/brand";
import { checkContrast } from "../brand/contrast";

const color = z.string().trim().min(1, "Geef een kleur op.").max(50);

// Een AI leest tekst, dus we sturen het antwoord als JSON-tekst terug.
function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

export function createBrandServer(): McpServer {
  const server = new McpServer({ name: "mini-brand-check", version: "0.1.0" });

  server.registerTool(
    "brand_get",
    {
      title: "Merk ophalen",
      description:
        `Geeft het merk ${brand.name} terug: de naam, alle merkkleuren (naam, hex en rol), de lettertypes en de verboden woorden. ` +
        "Gebruik deze tool eerst als je wilt weten welke kleuren of lettertypes bij het merk horen.",
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    () => jsonResult(brand),
  );

  server.registerTool(
    "contrast_check",
    {
      title: "Contrast controleren",
      description:
        "Berekent de WCAG-contrastratio tussen een tekstkleur en een achtergrondkleur. " +
        "Geeft terug of de combinatie AA en AAA haalt, voor normale tekst (normal) en grote tekst (large). " +
        "Grote tekst is minstens 24 px, of minstens 18,66 px als de tekst vet is. " +
        "Controleer één combinatie per keer.",
      inputSchema: {
        foreground: color.describe(
          'De tekstkleur: de naam van een merkkleur, zoals "Espresso", of een hexcode, zoals "#2B1A12".',
        ),
        background: color.describe(
          'De achtergrondkleur: de naam van een merkkleur, zoals "Wit", of een hexcode, zoals "#FFFFFF".',
        ),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    // Een fout uit resolveColor stuurt de SDK als foutmelding naar de AI.
    (input) => {
      const foreground = resolveColor(input.foreground);
      const background = resolveColor(input.background);
      return jsonResult({ foreground, background, ...checkContrast(foreground, background) });
    },
  );

  server.registerTool(
    "brand_check_text",
    {
      title: "Tekst controleren",
      description:
        `Zoekt in een tekst naar woorden die ${brand.name} niet wil gebruiken. ` +
        "Geeft per gevonden woord terug hoe vaak het voorkomt en welk woord beter past. " +
        "Gebruik deze tool voordat je een tekst voor het merk oplevert.",
      inputSchema: {
        text: z
          .string()
          .trim()
          .min(1, "Geef een tekst op.")
          .max(10_000, "De tekst mag maximaal 10.000 tekens lang zijn.")
          .describe("De tekst die je wilt controleren, maximaal 10.000 tekens."),
      },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    ({ text }) => {
      const found = findBannedWords(text);
      return jsonResult({ approved: found.length === 0, found });
    },
  );

  return server;
}
