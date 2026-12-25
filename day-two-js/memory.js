const API_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const MODEL = "gemini-flash-lite-latest";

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

const rules = { role: "system", content: "You are a friendly coffee shop helper. Keep answers short." };

// ❌ Without history: two separate requests
console.log("1:", await chat([rules, { role: "user", content: "Hi, my name is Rahul." }]));
console.log("2:", await chat([rules, { role: "user", content: "What is my name?" }]));

// ✅ With history: we send the old messages too
const history = [
  rules,
  { role: "user", content: "Hi, my name is Rahul. I am frontend developer in Indore" },
  { role: "assistant", content: "Hi Rahul! Welcome to our coffee shop." },
  { role: "user", content: "What is my name?" },
];
console.log("3:", await chat(history));