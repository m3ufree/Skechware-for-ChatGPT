
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { createChat } from "./chat.js";

const app = express();
app.use(express.json());
const chat = createChat();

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

mcp.tool(
  "send_chat_message",
  "Отправить сообщение в чат между аккаунтами 1 и 2",
  {
    accountId: z.union([z.literal(1), z.literal(2)]),
    message: z.string().min(1)
  },
  async ({ accountId, message }) => {
    const chatMessage = chat.sendMessage(accountId, message);

    return {
      content: [{
        type: "text",
        text: JSON.stringify(chatMessage)
      }]
    };
  }
);

mcp.tool(
  "get_chat_messages",
  "Получить сообщения чата между аккаунтами 1 и 2",
  {},
  async () => ({
    content: [{
      type: "text",
      text: JSON.stringify(chat.getMessages())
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
