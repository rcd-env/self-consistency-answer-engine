import { marked } from "marked";
import { markedTerminal } from "marked-terminal";

marked.use(
  markedTerminal({
    reflowText: true,
    width: process.stdout.columns || 80,
    showSectionPrefix: false,
  }),
);

export function renderMarkdown(markdown = "") {
  return marked.parse(String(markdown));
}
