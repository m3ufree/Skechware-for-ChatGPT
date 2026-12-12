
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const app = express();
app.use(express.json());

const mcp = new McpServer({
  name: "sketchware-mcp",
  version: "1.0.0"
});

mcp.tool(
  "get_app_info",
  "Получить информацию о Sketchware",
  {},
  async () => ({
    content: [{
      type: "text",
      text: "Sketchware MCP v1.0 is online!"
    }]
  })
);

mcp.tool(
  "send_message",
  "Отправить сообщение в Sketchware",
  { message: z.string() },
  async ({ message }) => ({
    content: [{
      type: "text",
      text: "Сообщение принято: " + message
    }]
  })
);

app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  await mcp.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get("/", (req, res) => {
  res.send("Sketchware MCP is running!");
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("Sketchware MCP started!");
});
