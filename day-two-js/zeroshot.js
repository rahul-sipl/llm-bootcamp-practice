import { pipeline } from "@huggingface/transformers";

// 1. Get a ready-made "sorter"
const sorter = await pipeline("zero-shot-classification");

// 2. The groups YOU choose
const groups = ["payment or refund problem", "delivery or parcel problem", "app or website problem"];
// 3. Customer emails
const emails = [
  "I was charged twice for my order.",
  "My parcel has not arrived yet.",
  "The app crashes when I open it.",
  "Where is my refund?",
];

// 4. Sort each email
for (const email of emails) {
  const result = await sorter(email, groups);
  console.log(`📁 ${result.labels[0]} (${(result.scores[0] * 100).toFixed(0)}%) → ${email}`);
}