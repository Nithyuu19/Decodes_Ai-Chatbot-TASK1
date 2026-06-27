// ============================================================
// routes/chat.js — Rule-based chatbot logic & POST /chat route
// ============================================================

const express = require("express");
const router = express.Router();

// ── Rule-based response engine ──────────────────────────────
/**
 * getBotReply(message)
 * Accepts the user's raw message string and returns the bot's reply.
 * Rules are evaluated in order; the first match wins.
 */
function getBotReply(message) {
  // Normalise: lowercase and strip leading/trailing whitespace
  const msg = message.toLowerCase().trim();

  // Rule 1 – Greetings
  if (/\b(hi|hello|hey)\b/.test(msg)) {
    return "Hello! How can I help you today? 😊";
  }

  // Rule 2 – Wellbeing
  if (msg.includes("how are you")) {
    return "I'm doing great, thanks for asking! How about you? 😄";
  }

  // Rule 3 – Identity
  if (msg.includes("what is your name") || msg.includes("what's your name") || msg.includes("who are you")) {
    return "I am a Rule-Based AI Chatbot 🤖 — built with Node.js & Express!";
  }

  // Rule 4 – Help / capabilities
  if (msg.includes("help") || msg.includes("what can you do")) {
    return (
      "Sure! Here's what I understand:\n" +
      "• Hi / Hello / Hey — greet me!\n" +
      "• How are you — check my mood 😄\n" +
      "• What is your name — find out who I am\n" +
      "• Bye / Exit / Quit — say goodbye\n" +
      "• Help — show this menu"
    );
  }

  // Rule 5 – Time / date (bonus rule)
  if (msg.includes("time") || msg.includes("date") || msg.includes("today")) {
    const now = new Date();
    return `Right now it's ${now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} (IST) 🕐`;
  }

  // Rule 6 – Jokes (bonus rule)
  if (msg.includes("joke") || msg.includes("funny")) {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
      "How many programmers does it take to change a light bulb? None — that's a hardware problem! 💡",
      "Why was the JavaScript developer sad? Because he didn't know how to null his feelings. 😢",
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  // Rule 7 – Farewell
  if (/\b(bye|exit|quit|goodbye|see you)\b/.test(msg)) {
    return "Goodbye! Have a wonderful day! 👋";
  }

  // Default – unknown input
  return "Sorry, I didn't understand that. Try typing 'help' to see what I can do! 🤔";
}

// ── POST /chat ───────────────────────────────────────────────
/**
 * Accepts: { "message": "<user text>" }
 * Returns: { "reply": "<bot response>", "timestamp": "<ISO string>" }
 */
router.post("/", (req, res) => {
  try {
    const { message } = req.body;

    // Validate input
    if (!message || typeof message !== "string" || message.trim() === "") {
      return res.status(400).json({ error: "Please provide a non-empty 'message' string." });
    }

    // Enforce a reasonable message length limit
    if (message.length > 500) {
      return res.status(400).json({ error: "Message is too long (max 500 characters)." });
    }

    const reply = getBotReply(message);

    // Return the response
    return res.json({
      reply,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Error in POST /chat:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

module.exports = router;
