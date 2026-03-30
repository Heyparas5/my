import { keypadRows } from "./keypadConfig.js";

export function renderKeypad(container, onPress) {
  container.innerHTML = "";

  keypadRows.flat().forEach((key) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `key key--${key.tone ?? "default"}`;
    button.textContent = key.label;
    button.dataset.action = key.action;

    if (key.value !== undefined) {
      button.dataset.value = key.value;
    }

    button.addEventListener("click", () => onPress(key));
    container.appendChild(button);
  });
}

export function renderDisplay({ display, history }, displayEl, historyEl) {
  displayEl.textContent = display;
  historyEl.textContent = history;
}
