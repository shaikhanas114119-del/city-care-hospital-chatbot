const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");
const chatMessages = document.getElementById("chat-messages");
const sendButton = document.getElementById("send-button");

function addMessage(text, type) {
  const messageDiv = document.createElement("div");

  messageDiv.classList.add("message");

  if (type === "user") {
    messageDiv.classList.add("user-message");
  } else {
    messageDiv.classList.add("bot-message");
  }

  messageDiv.textContent = text;

  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = messageInput.value.trim();

  if (!message) {
    return;
  }

  addMessage(message, "user");
  const loadingMessage = document.createElement("div");
  loadingMessage.classList.add("message", "bot-message");
  loadingMessage.textContent = "Typing...";
  chatMessages.appendChild(loadingMessage);

chatMessages.scrollTop = chatMessages.scrollHeight;

  messageInput.value = "";
  messageInput.focus();

  sendButton.disabled = true;
  sendButton.textContent = "Sending...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    loadingMessage.remove();
    addMessage(data.reply, "bot");
  } catch (error) {
    loadingMessage.remove();
    
    addMessage(
      "Sorry, I could not process that request right now. Please try again.",
      "bot"
    );

    console.error(error);
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = "Send";
  }
});