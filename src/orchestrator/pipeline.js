import { evaluateResponse } from "./evaluateResponses.js";
import { generateResponses } from "./generateResponses.js";

export async function runPipeline(question) {
  if (question && question.trim() != "") {
    const { responses, errors } = await generateResponses(question);
    if (responses.length) {
      const evaluationResult = await evaluateResponse(question, responses);
      return { responses, errors, evaluationResult };
    } else {
      throw new Error("All providers failed.");
    }
  } else {
    console.log("Ask something first.");
  }
}
