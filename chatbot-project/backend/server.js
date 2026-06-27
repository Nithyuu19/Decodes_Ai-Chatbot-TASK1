const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

function getBotResponse(message) {
    const msg = message.toLowerCase().trim();

    if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
        return "Hello! How can I help you today?";
    }

    if (msg.includes("how are you")) {
        return "I'm doing great! Thanks for asking 😊";
    }

    if (msg.includes("your name")) {
        return "I am Rule-Based AI Chatbot 🤖";
    }

    if (msg.includes("help")) {
        return "Try: hi, how are you, what is your name, bye";
    }

    if (msg.includes("ai")) {
        return "AI means Artificial Intelligence 🤖";
    }

    if (msg.includes("bye") || msg.includes("exit") || msg.includes("quit")) {
        return "Goodbye! Have a wonderful day 👋";
    }

    return "Sorry, I didn't understand that. Try 'help'.";
}

app.post("/chat", (req, res) => {
    const userMessage = req.body.message;
    const reply = getBotResponse(userMessage);
    res.json({ reply });
});

app.listen(3000, () => {
    console.log("🤖 Chatbot server running at http://localhost:3000");
});