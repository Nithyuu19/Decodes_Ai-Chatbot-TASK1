# 🤖 Rule-Based AI Chatbot

A full-stack rule-based chatbot built with **Vanilla JS** (frontend) and **Node.js + Express** (backend).

---

## 📁 Project Structure

```
chatbot-project/
│
├── backend/
│   ├── server.js          ← Express app entry point
│   ├── routes/
│   │   └── chat.js        ← POST /chat route + rule engine
│   └── package.json
│
├── frontend/
│   ├── index.html         ← Chat UI
│   ├── style.css          ← Dark neon theme
│   └── script.js          ← Fetch API + DOM logic
│
└── README.md
```

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Start the Backend Server

```bash
npm start
```

You should see:
```
🤖 Chatbot server running at http://localhost:3000
   POST http://localhost:3000/chat  →  send a message
```

### 3. Open the Frontend

Open `frontend/index.html` directly in your browser — no build step needed.

> **Tip:** Use the VS Code **Live Server** extension for a better dev experience.

---

## 🔌 API Reference

### `POST /chat`

**Request**
```json
{ "message": "hello" }
```

**Response**
```json
{
  "reply": "Hello! How can I help you today? 😊",
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

**Error Response**
```json
{ "error": "Please provide a non-empty 'message' string." }
```

---

## 💬 Supported Rules

| User says…                          | Bot replies…                                                    |
|-------------------------------------|-----------------------------------------------------------------|
| hi / hello / hey                    | Hello! How can I help you today? 😊                             |
| how are you                         | I'm doing great, thanks for asking! How about you? 😄          |
| what is your name / who are you     | I am a Rule-Based AI Chatbot 🤖                                 |
| help / what can you do              | Menu of supported commands                                      |
| time / date / today                 | Current date & time (IST)                                       |
| joke / funny                        | A random programmer joke 😄                                     |
| bye / exit / quit / goodbye         | Goodbye! Have a wonderful day! 👋                               |
| *(anything else)*                   | Sorry, I didn't understand that. Try typing 'help'! 🤔          |

---

## 🛠 Dev Mode (auto-restart)

```bash
cd backend
npm run dev   # uses nodemon
```

---

## 📦 npm Commands

| Command       | Description                        |
|---------------|------------------------------------|
| `npm install` | Install all backend dependencies   |
| `npm start`   | Start server (`node server.js`)    |
| `npm run dev` | Start with nodemon (auto-reload)   |

---

## ✨ Tech Stack

| Layer    | Technology             |
|----------|------------------------|
| Frontend | HTML5, CSS3, Vanilla JS|
| Backend  | Node.js, Express.js    |
| CORS     | `cors` npm package     |

---

## 🖥️ Screenshots

The UI features a dark terminal aesthetic with:
- Neon purple accent colours
- Animated gradient background blobs
- Typing indicator with bouncing dots
- Fully responsive (mobile-first)
