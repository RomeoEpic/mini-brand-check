import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createBrandServer } from "@/mcp/server";

// Elk verzoek krijgt een eigen server. We hoeven niets te onthouden tussen
// verzoeken, dus er zijn geen sessies nodig.
export async function POST(request: Request): Promise<Response> {
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  await createBrandServer().connect(transport);
  return transport.handleRequest(request);
}
