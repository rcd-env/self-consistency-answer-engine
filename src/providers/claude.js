import OpenAI from "openai";
import { config } from "../configs/env.js";
import { SYSTEM_PROMPT } from "../prompt/systemPrompt.js";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: config.OPENROUTER_API_KEY,
});

export async function generateFromClaude(question) {
  try {
    const start = Date.now();

    const result = await openai.chat.completions.create({
      model: config.CLAUDE_MODEL_NAME,
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: question,
        },
      ],
    });

    return {
      provider: "Anthropic",
      model: config.CLAUDE_MODEL_NAME,
      latency: (Date.now() - start) / 1000,
      response: result.choices[0].message.content,
    };
  } catch (err) {
    console.log("Claude Error : ", err);
  }
}
