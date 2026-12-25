# Day 2 – JavaScript LLM Practice

Simple notes on why each file exists, how to run it, and what I learned.

---

## Setup (one time)
```bash
cd ~/llm-bootcamp-practice/day-two-js
npm install
```
Put your Gemini API key inside a local `.env` file (never push `.env` to GitHub!):
```env
GEMINI_API_KEY=your-key-here
```

---

## Files in this folder

| File | Why I created it | How to run |
|---|---|---|
| `sentiment.js` | Check if customer reviews are happy (POSITIVE) or unhappy (NEGATIVE) | `node sentiment.js` |
| `zeroshot.js` | Sort customer emails into **my own** categories (`billing`, `delivery`, `technical`) | `node zeroshot.js` |
| `check-key.js` | Quick 1-second test to check if my Gemini API key works (`200 ✅`) | `node --env-file=.env check-key.js` |
| `chat.js` | Talk to Gemini API from JS with `system` rules and `user` questions | `node --env-file=.env chat.js` |
| `memory.js` | Prove that an LLM has **no memory** unless my code sends `history` | `node --env-file=.env memory.js` |

---

## Key lessons (quick revision)

### 1. Sentiment (`sentiment.js`)
- AI understands **meaning**, not just words (`"Not bad at all!"` → POSITIVE).
- **AI can be confidently wrong:** sarcasm (`"Great, late AGAIN"`) scored 99% POSITIVE even though the customer was angry.
- **Right model for the right language:** an English model guessed wrong on Hindi text.

### 2. Zero-shot (`zeroshot.js`)
- **Zero-shot** = I name the boxes, AI drops each message into the right box (no training needed).
- **Low score = safety net:** high score → auto-sort; low score (<70%) → let a human check.
- **Always re-test everything** after changing labels — fixing 3 examples broke 1.

### 3. Chat & Memory (`chat.js`, `memory.js`)
- Every LLM chat uses 3 roles:
  - **`system`** = Boss's rule book (controls what AI can and cannot answer).
  - **`user`** = Customer's question.
  - **`assistant`** = AI's past replies.
- **LLMs have zero memory.** My code creates memory by sending the old messages (`history` array) again on every request.
- **Long chats cost more** because you resend (and pay tokens for) all old messages every time.

### 4. API & Security habits
- **4xx error** (400, 401, 403) = fix something on **my side** (key, permission, URL).
- **5xx error** (503) = **server is busy** → wait and retry.
- Always keep keys in `.env` and add `.env` + `node_modules/` to `.gitignore`.
