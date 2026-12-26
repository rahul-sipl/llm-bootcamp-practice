const API_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const MODEL = "gemini-flash-lite-latest";

// 1. Define the EXACT JSON shape we want back (like a TypeScript interface)
const expenseSchema = {
  name: "expense",
  schema: {
    type: "object",
    properties: {
      item:     { type: "string" },
      amount:   { type: "number" },
      category: { type: "string", enum: ["food", "travel", "shopping", "other"] },
    },
    required: ["item", "amount", "category"],
  },
};

// 2. Ask the AI to turn one messy message into clean JSON
async function parseExpense(text) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0, // low temperature = consistent, reliable data (Day 1!)
      messages: [
        { role: "system", content: "Extract the expense details from the user's message." },
        { role: "user", content: text },
      ],
      response_format: { type: "json_schema", json_schema: expenseSchema },
    }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));

  // Turn the JSON string into a real JavaScript object
  return JSON.parse(data.choices[0].message.content);
}

// 3. Test with 3 messy daily messages
const messages = [
  "Paid 250 rs at Domino's for pizza",
  "Auto rickshaw to office 80 rupees",
  "Bought a new USB cable for 399",
];

let total = 0;
for (const msg of messages) {
  const expense = await parseExpense(msg);
  console.log(expense);
  total += expense.amount;
}

console.log("💰 Total spent: ₹" + total);