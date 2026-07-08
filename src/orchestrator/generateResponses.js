import {
  generateFromClaude,
  generateFromGPT,
  generateFromGemini,
} from "../providers/provider.js";

export async function generateResponses(question) {
  const results = await Promise.allSettled([
    generateFromClaude(question),
    generateFromGPT(question),
    generateFromGemini(question),
  ]);

  const responses = [];
  const errors = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      responses.push(result.value);
    } else {
      errors.push(result.reason.message);
    }
  }

  return {
    responses,
    errors,
  };
}
