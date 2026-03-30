import { evaluate } from "./core/calculatorEngine.js";
import { createStore } from "./state/store.js";
import { renderDisplay, renderKeypad } from "./ui/render.js";

const store = createStore();

const displayEl = document.getElementById("display");
const historyEl = document.getElementById("history");
const keypadEl = document.getElementById("keypad");

function appendValue(current, value) {
  if (current === "0" && value !== ".") {
    return value;
  }
  return `${current}${value}`;
}

function handleDigit(value) {
  store.setState((state) => {
    const nextExpression = state.isResult ? value : appendValue(state.expression || "0", value);
    return {
      expression: nextExpression,
      display: nextExpression,
      isResult: false,
    };
  });
}

function handleDot() {
  store.setState((state) => {
    const chunks = (state.expression || "0").split(/[+\-×÷]/);
    const currentChunk = chunks.at(-1);

    if (currentChunk.includes(".")) {
      return {};
    }

    const seed = state.expression === "" || state.isResult ? "0" : state.expression;
    const nextExpression = `${seed}.`;

    return {
      expression: nextExpression,
      display: nextExpression,
      isResult: false,
    };
  });
}

function handleOperator(value) {
  store.setState((state) => {
    const base = state.isResult ? state.display : state.expression;
    if (!base) {
      return {};
    }

    const sanitized = base.replace(/[+\-×÷]$/, "");
    const nextExpression = `${sanitized}${value}`;

    return {
      expression: nextExpression,
      display: nextExpression,
      isResult: false,
    };
  });
}

function handleBackspace() {
  store.setState((state) => {
    const nextExpression = state.expression.slice(0, -1);
    return {
      expression: nextExpression,
      display: nextExpression || "0",
      isResult: false,
    };
  });
}

function handlePercent() {
  store.setState((state) => {
    const target = state.isResult ? state.display : state.expression;
    if (!target) {
      return {};
    }

    try {
      const result = (Number(evaluate(target)) / 100).toString();
      return {
        expression: result,
        display: result,
        history: `${target}%`,
        isResult: true,
      };
    } catch {
      return {
        expression: "",
        display: "Error",
        history: target,
        isResult: true,
      };
    }
  });
}

function toggleSign() {
  store.setState((state) => {
    const target = state.isResult ? state.display : state.expression;
    if (!target || target === "0") {
      return {};
    }

    const result = (Number(evaluate(target)) * -1).toString();
    return {
      expression: result,
      display: result,
      history: `negate(${target})`,
      isResult: true,
    };
  });
}

function handleEquals() {
  store.setState((state) => {
    if (!state.expression) {
      return {};
    }

    try {
      const result = evaluate(state.expression);
      return {
        expression: result,
        display: result,
        history: `${state.expression} =`,
        isResult: true,
      };
    } catch {
      return {
        expression: "",
        display: "Error",
        history: state.expression,
        isResult: true,
      };
    }
  });
}

function handleClear() {
  store.reset();
}

const actionHandlers = {
  digit: ({ value }) => handleDigit(value),
  dot: handleDot,
  operator: ({ value }) => handleOperator(value),
  equals: handleEquals,
  clear: handleClear,
  backspace: handleBackspace,
  percent: handlePercent,
  toggleSign: toggleSign,
};

renderKeypad(keypadEl, (key) => {
  const handler = actionHandlers[key.action];
  if (handler) {
    handler(key);
  }
});

store.subscribe((state) => renderDisplay(state, displayEl, historyEl));
renderDisplay(store.getState(), displayEl, historyEl);

window.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/\d/.test(key)) {
    handleDigit(key);
  } else if (["+", "-", "*", "/"].includes(key)) {
    handleOperator(key === "*" ? "×" : key === "/" ? "÷" : key);
  } else if (key === ".") {
    handleDot();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Backspace") {
    handleBackspace();
  } else if (key === "Escape") {
    handleClear();
  } else if (key === "%") {
    handlePercent();
  }
});
