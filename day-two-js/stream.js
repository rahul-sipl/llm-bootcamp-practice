import OpenAI from "openai";

// 1. Connect to Gemini using the OpenAI-style client
const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// 2. Ask the AI with stream: true
const stream = await client.chat.completions.create({
  model: "gemini-flash-lite-latest",
  stream: true, // 👈 turns on word-by-word streaming
  messages: [
    { role: "user", content: "Give me a simple step recipe for South Indian Masala Dosa." },
  ],
});

// 3. Print each small piece as soon as it arrives
for await (const chunk of stream) {
  const text = chunk.choices[0]?.delta?.content || "";
  process.stdout.write(text);
}
console.log(); // move to a new line at the end