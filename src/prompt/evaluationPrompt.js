export function evaluationPrompt(question, responses) {
  const formattedResponses = responses
    .map(
      (response) => `
Provider: ${response.provider}
Model: ${response.model}
Response:${response.response}
`,
    )
    .join("\n");

  return `
You are an expert AI evaluator.

The user asked:

"${question}"

Below are responses from multiple AI models.

${formattedResponses}

Your task:

- Compare every response carefully.
- Identify strengths of each response.
- Select only the best information.
- Remove repetition.
- Ignore incorrect or low-quality statements.
- Do not merge bad information just because multiple models said it.
- Produce ONE concise answer.
- Maximum 250 words.
- Use bullets only when useful.
- Do not explain your reasoning.
- Do not use Markdown.

Do NOT mention the models.

Return ONLY the final answer.
`;
}
