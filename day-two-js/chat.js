// Where to send the messages (Gemini's OpenAI-style address)
const API_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
//const MODEL = "gemini-flash-latest";

const MODEL = "gemini-flash-lite-latest";

// Helper: send messages, get the AI's reply text back
async function chat(messages) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
    },
    body: JSON.stringify({ model: MODEL, messages }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));
  return data.choices[0].message.content;
}

// The conversation
const messages = [
  { role: "system", content: "You are a helper for 'Rahul's Coffee' in Pune. We open 8 AM to 10 PM. Cappuccino costs ₹150. Only answer questions about our shop. Keep answers to 1-2 sentences." },
  { role: "user", content: "Who won the cricket World Cup?" },
];

console.log(await chat(messages));