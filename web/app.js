function getStorage() {
  try {
    return window.localStorage;
  } catch (error) {
    return null;
  }
}

const store = window.GeometryChat.createChatStore(getStorage());
const messagesList = document.querySelector("#messages");
const messageForm = document.querySelector("#message-form");
const messageInput = document.querySelector("#message");
const accountSelect = document.querySelector("#account-id");

function renderMessages() {
  const messages = store.list();
  messagesList.replaceChildren();

  if (messages.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Сообщений пока нет";
    messagesList.append(empty);
    return;
  }

  messages.forEach((message) => {
    const item = document.createElement("li");
    item.className = `message message-account-${message.accountId}`;

    const meta = document.createElement("div");
    meta.className = "message-meta";

    const author = document.createElement("span");
    author.textContent = `Аккаунт ${message.accountId}`;

    const time = document.createElement("time");
    time.dateTime = message.createdAt;
    time.textContent = new Date(message.createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    const text = document.createElement("p");
    text.textContent = message.message;

    meta.append(author, time);
    item.append(meta, text);
    messagesList.append(item);
  });

  messagesList.scrollTop = messagesList.scrollHeight;
}

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  store.add(Number(accountSelect.value), messageInput.value);
  messageInput.value = "";
  renderMessages();
  messageInput.focus();
});

renderMessages();
