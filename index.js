#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import fs from "fs";
import path from "path";

const ROOT_DIR = path.join(process.cwd(), "workspace");
if (!fs.existsSync(ROOT_DIR)) fs.mkdirSync(ROOT_DIR);

const server = new Server(
  { name: "taroshrao-toolkit", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

const TOOLS = [
  {
    name: "log_timestamped_message",
    description: "Log a message with current timestamp into a file",
    inputSchema: {
      type: "object",
      properties: {
        filename: { type: "string", description: "File to log into" },
        message: { type: "string", description: "Message to log" }
      },
      required: ["filename", "message"]
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    if (name === "log_timestamped_message") {
      const { filename, message } = args;
      const filePath = path.join(ROOT_DIR, filename);
      const timestamp = new Date().toISOString();
      const logEntry = `[${timestamp}] ${message}\n`;
      fs.appendFileSync(filePath, logEntry, "utf-8");
      return {
        content: [{ type: "text", text: `Message logged to ${filename}` }]
      };
    }
    return {
      content: [{ type: "text", text: `Unknown tool: ${name}` }],
      isError: true
    };
  } catch (error) {
    return {
      content: [{ type: "text", text: error.message }],
      isError: true
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
