import chalk from "chalk";
import { renderMarkdown } from "../utils/renderMarkdown.js";

function divider() {
  console.log(
    chalk.gray(
      "\n------------------------------------------------------------\n",
    ),
  );
}

export function printQuestion(question) {
  divider();

  console.log(chalk.blue.bold("QUESTION\n"));
  console.log(question);

  divider();
}

export function printResponses(responses) {
  responses.forEach((response) => {
    console.log(chalk.green.bold(response.provider));

    console.log(chalk.gray(`Model: ${response.model}`));
    console.log(chalk.gray(`Latency: ${response.latency} s\n`));

    console.log(renderMarkdown(response.response));

    divider();
  });
}

export function printEvaluationResult(answer) {
  console.log(chalk.magenta.bold("FINAL SYNTHESIZED ANSWER\n"));

  console.log(renderMarkdown(answer));

  divider();
}

export function printError(error) {
  console.log(chalk.red.bold("ERROR\n"));

  console.log(error.message || error);

  divider();
}
