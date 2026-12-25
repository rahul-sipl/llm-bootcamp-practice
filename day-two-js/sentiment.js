import { pipeline } from "@huggingface/transformers";

// 1. Get a ready-made "feeling checker"
const checkFeeling = await pipeline("sentiment-analysis");

// 2. Customer reviews to check
const reviews = [
  "Not bad at all!",
  "Great, my order is late AGAIN.",
  "Delivery boy was very polite.",
  "खाना बहुत अच्छा था",
];

// 3. Check each review and print the result
for (const review of reviews) {
  const [result] = await checkFeeling(review);
  const emoji = result.label === "POSITIVE" ? "😊" : "😞";
  console.log(`${emoji} ${result.label} (${(result.score * 100).toFixed(1)}% sure) → ${review}`);
}