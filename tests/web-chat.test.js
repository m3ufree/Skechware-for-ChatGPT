import assert from "node:assert/strict";
import test from "node:test";
import "../web/chat.js";

function createStorage() {
  const values = new Map();

  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    }
  };
}

test("web chat stores messages from accounts 1 and 2", () => {
  const storage = createStorage();
  const store = globalThis.GeometryChat.createChatStore(storage);
  const firstMessage = store.add(1, "  Привет!  ");
  const secondMessage = store.add("2", "Как дела?");

  assert.equal(firstMessage.accountId, 1);
  assert.equal(firstMessage.message, "Привет!");
  assert.equal(secondMessage.accountId, 2);
  assert.deepEqual(store.list(), [firstMessage, secondMessage]);
  assert.equal(new Date(firstMessage.createdAt).toISOString(), firstMessage.createdAt);
});

test("web chat persists messages and rejects invalid input", () => {
  const storage = createStorage();
  const store = globalThis.GeometryChat.createChatStore(storage);
  store.add(2, "Сохранено");

  const restoredStore = globalThis.GeometryChat.createChatStore(storage);
  assert.equal(restoredStore.list().length, 1);
  assert.throws(() => restoredStore.add(3, "Нельзя"));
  assert.throws(() => restoredStore.add(1, "   "));
});
