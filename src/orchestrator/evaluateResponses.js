import { config } from "../configs/env.js";
import OpenAI from "openai";
import { evaluationPrompt } from "../prompt/evaluationPrompt.js";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: config.OPENROUTER_API_KEY,
});

export async function evaluateResponse(question, responses) {
  const prompt = evaluationPrompt(question, responses);
  const result = await openai.chat.completions.create({
    model: config.CLAUDE_EVALUATE_MODEL_NAME,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });
  return result.choices[0].message.content;
}
