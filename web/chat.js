(function (root) {
  const messagesKey = "geometry-chat-messages";

  function loadMessages(storage) {
    try {
      const messages = JSON.parse(storage.getItem(messagesKey) || "[]");
      return Array.isArray(messages) ? messages : [];
    } catch (error) {
      return [];
    }
  }

  function createChatStore(storage) {
    let messages = loadMessages(storage);

    function persist() {
      try {
        storage.setItem(messagesKey, JSON.stringify(messages));
        return true;
      } catch (error) {
        return false;
      }
    }

    return {
      list() {
        return messages.map((message) => ({ ...message }));
      },

      add(accountId, message) {
        const numericAccountId = Number(accountId);
        const text = String(message).trim();

        if ((numericAccountId !== 1 && numericAccountId !== 2) || text.length === 0) {
          throw new Error("Invalid chat message");
        }

        const chatMessage = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          accountId: numericAccountId,
          message: text,
          createdAt: new Date().toISOString()
        };

        messages.push(chatMessage);
        persist();
        return { ...chatMessage };
      }
    };
  }

  root.GeometryChat = { createChatStore };
})(globalThis);
