import ora from "ora";

let spinner;

export function startSpinner(text = "Thinking...") {
  spinner = ora(text).start();
}

export function succeedSpinner(text) {
  if (spinner) spinner.succeed(text);
}

export function failSpinner(text) {
  if (spinner) spinner.fail(text);
}

export function stopSpinner() {
  if (spinner) spinner.stop();
}
