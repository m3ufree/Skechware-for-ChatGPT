import assert from "node:assert/strict";
import test from "node:test";
import { createChat } from "./chat.js";

test("chat stores messages from accounts 1 and 2 in order", () => {
  const chat = createChat();

  const firstMessage = chat.sendMessage(1, "Привет!");
  const secondMessage = chat.sendMessage(2, "Как дела?");

  assert.equal(firstMessage.id, 1);
  assert.equal(firstMessage.accountId, 1);
  assert.equal(firstMessage.message, "Привет!");
  assert.equal(secondMessage.id, 2);
  assert.equal(secondMessage.accountId, 2);
  assert.deepEqual(chat.getMessages(), [firstMessage, secondMessage]);
  assert.equal(new Date(firstMessage.createdAt).toISOString(), firstMessage.createdAt);
});

test("chat returns copies of stored messages", () => {
  const chat = createChat();
  chat.sendMessage(1, "Original");

  const messages = chat.getMessages();
  messages[0].message = "Changed";

  assert.equal(chat.getMessages()[0].message, "Original");
});
