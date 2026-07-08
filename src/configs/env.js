import dotenv from "dotenv";
dotenv.config();

export const config = {
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  GEMINI_MODEL_NAME: process.env.GEMINI_MODEL_NAME,
  OPENAI_MODEL_NAME: process.env.OPENAI_MODEL_NAME,
  CLAUDE_MODEL_NAME: process.env.CLAUDE_MODEL_NAME,
  CLAUDE_EVALUATE_MODEL_NAME: process.env.CLAUDE_EVALUATE_MODEL_NAME,
};
