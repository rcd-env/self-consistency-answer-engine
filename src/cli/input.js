import inquirer from "inquirer";

export async function getQuestion() {
  const { prompt } = await inquirer.prompt([
    {
      type: "input",
      name: "prompt",
      message: "Enter your question:",
      validate(value) {
        if (!value.trim()) {
          return "Please enter a valid question.";
        }

        return true;
      },
    },
  ]);

  return prompt.trim();
}
