const PRECEDENCE = {
  "+": 1,
  "-": 1,
  "×": 2,
  "÷": 2,
};

const isOperator = (token) => Object.hasOwn(PRECEDENCE, token);

function tokenize(expression) {
  return expression
    .replace(/\s+/g, "")
    .replace(/[*/]/g, (symbol) => (symbol === "*" ? "×" : "÷"))
    .match(/(\d*\.\d+|\d+|[+\-×÷()])/g);
}

function toRpn(tokens) {
  const output = [];
  const operators = [];

  tokens.forEach((token) => {
    if (!Number.isNaN(Number(token))) {
      output.push(token);
      return;
    }

    if (isOperator(token)) {
      while (
        operators.length > 0 &&
        isOperator(operators.at(-1)) &&
        PRECEDENCE[operators.at(-1)] >= PRECEDENCE[token]
      ) {
        output.push(operators.pop());
      }
      operators.push(token);
      return;
    }

    if (token === "(") {
      operators.push(token);
      return;
    }

    if (token === ")") {
      while (operators.length > 0 && operators.at(-1) !== "(") {
        output.push(operators.pop());
      }
      operators.pop();
    }
  });

  while (operators.length > 0) {
    output.push(operators.pop());
  }

  return output;
}

function evaluateRpn(tokens) {
  const stack = [];

  tokens.forEach((token) => {
    if (!Number.isNaN(Number(token))) {
      stack.push(Number(token));
      return;
    }

    const right = stack.pop();
    const left = stack.pop();

    switch (token) {
      case "+":
        stack.push(left + right);
        break;
      case "-":
        stack.push(left - right);
        break;
      case "×":
        stack.push(left * right);
        break;
      case "÷":
        if (right === 0) {
          throw new Error("Cannot divide by zero");
        }
        stack.push(left / right);
        break;
      default:
        throw new Error("Unsupported operator");
    }
  });

  return stack[0];
}

export function evaluate(expression) {
  if (!expression || expression.trim() === "") {
    return 0;
  }

  const tokens = tokenize(expression);
  if (!tokens) {
    throw new Error("Invalid expression");
  }

  const result = evaluateRpn(toRpn(tokens));

  if (!Number.isFinite(result)) {
    throw new Error("Result is not finite");
  }

  return Number(result.toFixed(10)).toString();
}
