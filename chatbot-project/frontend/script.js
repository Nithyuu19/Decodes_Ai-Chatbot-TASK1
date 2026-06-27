// ============================================================
// script.js — Rule-Based AI Chatbot Frontend Logic
// ============================================================

// ── Configuration ────────────────────────────────────────────
const API_URL = "http://localhost:3000/chat"; // Backend endpoint

// ── DOM References ───────────────────────────────────────────
const chatBody      = document.getElementById("chatBody");
const messageInput  = document.getElementById("messageInput");
const sendBtn       = document.getElementById("sendBtn");
const clearBtn      = document.getElementById("clearBtn");
const typingIndicator = document.getElementById("typingIndicator");

// ── State ────────────────────────────────────────────────────
let isBotTyping = false; // Prevent duplicate requests

// ── Helpers ─────────────────────────────────────────────────

/**
 * formatTime(date)
 * Returns a short time string like "14:35" or "2:35 PM"
 */
function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * scrollToBottom()
 * Smoothly scrolls the chat area to the latest message.
 */
function scrollToBottom() {
  chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
}

/**
 * removeWelcome()
 * Removes the welcome placeholder if present.
 */
function removeWelcome() {
  const welcome = chatBody.querySelector(".welcome-msg");
  if (welcome) welcome.remove();
}

/**
 * appendMessage(text, role, isError)
 * Creates and inserts a message bubble into the chat.
 * @param {string}  text    – The message content.
 * @param {"user"|"bot"} role – Who sent it.
 * @param {boolean} isError – Render with error styling.
 */
function appendMessage(text, role, isError = false) {
  removeWelcome();

  // Row container
  const row = document.createElement("div");
  row.classList.add("message-row", role);

  // Sender label
  const label = document.createElement("span");
  label.classList.add("sender-label");
  label.textContent = role === "user" ? "You" : "RuleBot";

  // Bubble
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  if (isError) bubble.classList.add("error");
  bubble.textContent = text; // textContent is XSS-safe

  // Timestamp
  const ts = document.createElement("span");
  ts.classList.add("timestamp");
  ts.textContent = formatTime(new Date());

  // Assemble
  if (role === "user") {
    row.appendChild(label);
    row.appendChild(bubble);
    row.appendChild(ts);
  } else {
    row.appendChild(label);
    row.appendChild(bubble);
    row.appendChild(ts);
  }

  chatBody.appendChild(row);
  scrollToBottom();
}

/**
 * setTyping(show)
 * Shows or hides the animated typing indicator.
 */
function setTyping(show) {
  isBotTyping = show;
  typingIndicator.classList.toggle("hidden", !show);
  sendBtn.disabled = show;
  if (show) scrollToBottom();
}

// ── Core: send message ───────────────────────────────────────

/**
 * sendMessage()
 * Reads the input, displays the user message, calls the API,
 * and displays the bot's response.
 */
async function sendMessage() {
  const text = messageInput.value.trim();

  // Guard: do nothing if empty or bot is still replying
  if (!text || isBotTyping) return;

  // 1. Show user message
  appendMessage(text, "user");

  // 2. Clear input
  messageInput.value = "";
  messageInput.focus();

  // 3. Show typing indicator
  setTyping(true);

  try {
    // 4. Call backend via Fetch API
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    // Handle HTTP-level errors
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `Server error: ${response.status}`);
    }

    const data = await response.json();

    // Small artificial delay so the typing indicator feels natural
    await delay(600);

    // 5. Show bot reply
    appendMessage(data.reply, "bot");

  } catch (err) {
    console.error("Chat error:", err);
    await delay(400);

    // Show error message in chat
    appendMessage(
      err.message.includes("Failed to fetch")
        ? "⚠️ Could not reach the server. Make sure the backend is running on port 3000."
        : `⚠️ ${err.message}`,
      "bot",
      true
    );
  } finally {
    // 6. Hide typing indicator
    setTyping(false);
  }
}

/**
 * delay(ms) — simple promise-based sleep
 */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ── Clear conversation ───────────────────────────────────────
function clearConversation() {
  // Remove all message rows
  chatBody.querySelectorAll(".message-row").forEach((el) => el.remove());
  // Re-show welcome screen
  showWelcome();
}

// ── Welcome screen ───────────────────────────────────────────
function showWelcome() {
  const welcome = document.createElement("div");
  welcome.classList.add("welcome-msg");
  welcome.innerHTML = `
    <span class="welcome-icon">🤖</span>
    <h2>Hey, I'm RuleBot!</h2>
    <p>A rule-based chatbot powered by Node.js &amp; Express.<br>
       Ask me anything from my list below.</p>
    <span class="hint">Try typing "help" to get started</span>
  `;
  chatBody.appendChild(welcome);
}

// ── Event listeners ──────────────────────────────────────────

// Send on button click
sendBtn.addEventListener("click", sendMessage);

// Send on Enter key (Shift+Enter does nothing special here)
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Clear conversation
clearBtn.addEventListener("click", () => {
  if (chatBody.querySelectorAll(".message-row").length === 0) return;
  if (confirm("Clear the entire conversation?")) {
    clearConversation();
  }
});

// ── Init ─────────────────────────────────────────────────────
showWelcome();
messageInput.focus();
