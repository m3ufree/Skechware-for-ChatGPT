export function createChat() {
  const messages = [];
  let nextId = 1;

  return {
    sendMessage(accountId, message) {
      const chatMessage = {
        id: nextId++,
        accountId,
        message,
        createdAt: new Date().toISOString()
      };

      messages.push(chatMessage);
      return { ...chatMessage };
    },

    getMessages() {
      return messages.map((chatMessage) => ({ ...chatMessage }));
    }
  };
}
