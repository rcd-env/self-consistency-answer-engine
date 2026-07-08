import { getQuestion } from "./cli/input.js";

import {
  printQuestion,
  printResponses,
  printError,
  printEvaluationResult,
} from "./cli/output.js";

import { startSpinner, succeedSpinner, failSpinner } from "./cli/spinner.js";

import { runPipeline } from "./orchestrator/pipeline.js";

async function main() {
  try {
    console.clear();

    const question = await getQuestion();

    printQuestion(question);

    startSpinner("Generating responses...");

    const result = await runPipeline(question);

    succeedSpinner("Completed");

    printResponses(result.responses);

    if (result.errors.length) {
      console.log("Some providers failed.");
      result.errors.forEach((err) => {
        console.log("•", err.message);
      });

      console.log();
    }

    printEvaluationResult(result.evaluationResult);
  } catch (err) {
    failSpinner("Pipeline Failed.");
    printError(err);
  }
}

main();
