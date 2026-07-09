import { GoogleGenAI } from "@google/genai";
import { config } from "../configs/env.js";
import { SYSTEM_PROMPT } from "../prompt/systemPrompt.js";

const ai = new GoogleGenAI({
  apiKey: config.GEMINI_API_KEY,
});

export async function generateFromGemini(question) {
  try {
    const start = Date.now();

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: question,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
    });

    return {
      provider: "GEMINI",
      model: config.GEMINI_MODEL_NAME,
      response: result.text,
      latency: (Date.now() - start) / 1000,
    };
  } catch (err) {
    throw new Error(`Gemini Error: ${error.message}`);
  }
}
