import { createAgent, tool } from "langchain";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import * as z from "zod";

// Pretend this is your shop's live database
const ordersDB = {
  "101": "Delivered yesterday ✅",
  "102": "Out for delivery today 🚚",
  "103": "Packed and waiting for pickup 📦",
};

// 1. Create a Tool = normal JS function + name + description + Zod input schema
const checkOrder = tool(
  ({ orderId }) => {
    console.log(`🔧 [TOOL CALLED] Looking up order #${orderId} in database...`);
    return ordersDB[orderId] || "Order not found ❌";
  },
  {
    name: "check_order_status",
    description: "Look up the live delivery status of a customer order using its order ID.",
    schema: z.object({
      orderId: z.string().describe("The order ID number, like 101 or 102"),
    }),
  }
);

// 2. Connect to Gemini
const model = new ChatGoogleGenerativeAI({
  model: "gemini-flash-lite-latest",
  temperature: 0,
  apiKey: process.env.GEMINI_API_KEY,
});

// 3. Build the Agent = Model + Tools + Rules
const agent = createAgent({
  model,
  tools: [checkOrder],
  systemPrompt: "You are a helpful shop assistant. Use your tool when asked about an order.",
});

// 4. Test 1: Needs the tool!
console.log("\n--- Question 1 (needs tool) ---");
const res1 = await agent.invoke({
  messages: [{ role: "user", content: "Hi, where is my order 102?" }],
});
console.log("🤖 AI:", res1.messages.at(-1).content);

// 5. Test 2: Does NOT need the tool!
console.log("\n--- Question 2 (no tool needed) ---");
const res2 = await agent.invoke({
  messages: [{ role: "user", content: "What is the capital of India?" }],
});
console.log("🤖 AI:", res2.messages.at(-1).content);