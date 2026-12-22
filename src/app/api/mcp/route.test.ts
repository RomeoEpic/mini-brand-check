import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

function listTools(authorization?: string) {
  return POST(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        ...(authorization && { Authorization: authorization }),
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    }),
  );
}

describe("beveiliging van /api/mcp", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("laat een verzoek met het juiste token door", async () => {
    vi.stubEnv("MCP_TOKEN", "test-token");
    const response = await listTools("Bearer test-token");
    expect(response.status).toBe(200);
    expect((await response.json()).result.tools).toHaveLength(3);
  });

  it.each([undefined, "Bearer fout", "test-token"])("weigert de header %s", async (header) => {
    vi.stubEnv("MCP_TOKEN", "test-token");
    expect((await listTools(header)).status).toBe(401);
  });

  it("blijft dicht als er geen token is ingesteld", async () => {
    vi.stubEnv("MCP_TOKEN", "");
    expect((await listTools("Bearer ")).status).toBe(500);
  });
});
