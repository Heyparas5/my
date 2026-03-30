export const keypadRows = [
  [
    { label: "C", action: "clear", tone: "utility" },
    { label: "⌫", action: "backspace", tone: "utility" },
    { label: "%", action: "percent", tone: "utility" },
    { label: "÷", action: "operator", value: "÷", tone: "operator" },
  ],
  [
    { label: "7", action: "digit", value: "7" },
    { label: "8", action: "digit", value: "8" },
    { label: "9", action: "digit", value: "9" },
    { label: "×", action: "operator", value: "×", tone: "operator" },
  ],
  [
    { label: "4", action: "digit", value: "4" },
    { label: "5", action: "digit", value: "5" },
    { label: "6", action: "digit", value: "6" },
    { label: "-", action: "operator", value: "-", tone: "operator" },
  ],
  [
    { label: "1", action: "digit", value: "1" },
    { label: "2", action: "digit", value: "2" },
    { label: "3", action: "digit", value: "3" },
    { label: "+", action: "operator", value: "+", tone: "operator" },
  ],
  [
    { label: "±", action: "toggleSign", tone: "utility" },
    { label: "0", action: "digit", value: "0" },
    { label: ".", action: "dot", value: "." },
    { label: "=", action: "equals", tone: "accent" },
  ],
];
