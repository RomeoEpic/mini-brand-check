import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Zorgt dat "@/..." in de tests hetzelfde betekent als in Next.js.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
