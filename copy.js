"use strict";

const status = document.createElement("span");
status.className = "sr-only";
status.setAttribute("role", "status");
document.body.append(status);

for (const snippet of document.querySelectorAll(".snippet")) {
  const code = snippet.querySelector("pre code");
  const heading = snippet.querySelector(".snippet-heading");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-button";
  button.title = "Copy shell command";
  button.setAttribute("aria-label", "Copy " + heading.textContent.trim());
  // Lucide's Copy icon.
  button.innerHTML =
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>' +
    '</svg><span>Copy</span>';
  heading.append(button);

  const label = button.querySelector("span");
  let reset;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      label.textContent = "Copied";
      status.textContent = "Command copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = "Selected";
      status.textContent = "Clipboard unavailable. Command selected.";
    }
    reset = setTimeout(() => {
      label.textContent = "Copy";
      status.textContent = "";
    }, 2300);
  });
}
