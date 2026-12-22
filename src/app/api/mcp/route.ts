import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { hasValidToken } from "@/mcp/auth";
import { createBrandServer } from "@/mcp/server";

export async function POST(request: Request): Promise<Response> {
  const token = process.env.MCP_TOKEN;

  // Zonder ingesteld token blijft de server dicht, zodat hij nooit per ongeluk open staat.
  if (!token) {
    return Response.json(
      { error: "MCP_TOKEN is niet ingesteld. Kopieer .env.example naar .env.local en vul een token in." },
      { status: 500 },
    );
  }

  if (!hasValidToken(request.headers.get("authorization"), token)) {
    return Response.json(
      { error: "Ongeldig of ontbrekend token. Stuur de header Authorization: Bearer <token> mee." },
      { status: 401, headers: { "WWW-Authenticate": "Bearer" } },
    );
  }

  // Elk verzoek krijgt een eigen server. We hoeven niets te onthouden tussen
  // verzoeken, dus er zijn geen sessies nodig.
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  await createBrandServer().connect(transport);
  return transport.handleRequest(request);
}
