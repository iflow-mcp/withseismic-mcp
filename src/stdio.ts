#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./create-server.js";

async function main() {
  console.log("Starting MCP server with stdio transport");
  
  const server = createServer();
  const transport = new StdioServerTransport();
  
  await server.connect(transport);
  console.log("MCP server connected via stdio");
}

main().catch((error) => {
  console.error("Failed to start MCP server:", error);
  process.exit(1);
});
