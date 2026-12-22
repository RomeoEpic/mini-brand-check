import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { beforeEach, describe, expect, it } from "vitest";
import { brand } from "../brand/brand";
import { createBrandServer } from "./server";

describe("MCP-server", () => {
  let client: Client;

  beforeEach(async () => {
    const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
    client = new Client({ name: "test", version: "1.0.0" });
    await createBrandServer().connect(serverSide);
    await client.connect(clientSide);
  });

  async function call(name: string, args: Record<string, unknown> = {}) {
    const result = await client.callTool({ name, arguments: args });
    const [content] = result.content as { text: string }[];
    return { isError: result.isError === true, text: content.text };
  }

  it("geeft met brand_get precies het merk uit brand.json", async () => {
    const { text } = await call("brand_get");
    expect(JSON.parse(text)).toEqual(brand);
  });

  it("controleert een merkkleur op naam tegen een hexcode", async () => {
    const { text } = await call("contrast_check", {
      foreground: "Karamel",
      background: "#FFFFFF",
    });
    expect(JSON.parse(text)).toEqual({
      foreground: "#C47A2C",
      background: "#FFFFFF",
      ratio: 3.4,
      AA: { normal: false, large: true },
      AAA: { normal: false, large: false },
    });
  });

  it("geeft een fout met hulp bij een onbekende kleur", async () => {
    const { isError, text } = await call("contrast_check", {
      foreground: "paars",
      background: "Wit",
    });
    expect(isError).toBe(true);
    expect(text).toContain("Kies uit: Espresso");
  });

  it("vindt verboden woorden in een tekst", async () => {
    const { text } = await call("brand_check_text", { text: "Een goedkoop bakkie." });
    expect(JSON.parse(text)).toEqual({
      approved: false,
      found: [{ word: "goedkoop", alternative: "betaalbaar", count: 1 }],
    });
  });

  it("geeft een fout als een kleur ontbreekt", async () => {
    const { isError, text } = await call("contrast_check", { foreground: "Wit" });
    expect(isError).toBe(true);
    expect(text).toContain("Geef de naam van een merkkleur of een hexcode op. at background");
  });
});
