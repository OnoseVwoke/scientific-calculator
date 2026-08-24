let currentOperand = "0";
let previousOperand = "";
let operation = undefined;
let shouldResetScreen = false;

const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

const settingsButton = document.getElementById("settingsButton");
const closeSettings = document.getElementById("closeSettings");
const settingsPanel = document.getElementById("settingsPanel");

const themeSelect = document.getElementById("themeSelect");
const vibrationToggle = document.getElementById("vibrationToggle");


/* =========================
   DISPLAY
========================= */

function updateDisplay() {
  currentDisplay.textContent = currentOperand;

  if (operation !== undefined) {
    previousDisplay.textContent =
      `${previousOperand} ${operation}`;
  } else {
    previousDisplay.textContent = "";
  }
}


/* =========================
   VIBRATION
========================= */

function vibrate() {
  const enabled =
    localStorage.getItem("calculatorVibration") !== "false";

  if (enabled && "vibrate" in navigator) {
    navigator.vibrate(20);
  }
}


/* =========================
   NUMBERS
========================= */

function appendNumber(number) {

  vibrate();

  if (shouldResetScreen) {
    currentOperand =
      number === "." ? "0." : number;

    shouldResetScreen = false;

    updateDisplay();

    return;
  }

  if (number === "." && currentOperand.includes(".")) {
    return;
  }

  if (
    currentOperand === "0" &&
    number !== "."
  ) {
    currentOperand = number;
  } else {
    currentOperand += number;
  }

  updateDisplay();
}


/* =========================
   CONSTANTS
========================= */

function appendConst(constant) {

  vibrate();

  if (constant === "π") {
    currentOperand = Math.PI.toString();
  }

  if (constant === "e") {
    currentOperand = Math.E.toString();
  }

  shouldResetScreen = true;

  updateDisplay();
}


/* =========================
   PARENTHESES
========================= */

function appendParenthesis(parenthesis) {

  vibrate();

  if (shouldResetScreen) {
    currentOperand = parenthesis;
    shouldResetScreen = false;
    updateDisplay();
    return;
  }

  if (currentOperand === "0") {
    currentOperand = parenthesis;
  } else {
    currentOperand += parenthesis;
  }

  updateDisplay();
}


/* =========================
   SCIENTIFIC OPERATIONS
========================= */

function scientificOp(type) {

  vibrate();

  let value = parseFloat(currentOperand);

  if (isNaN(value)) {
    showError("Invalid input");
    return;
  }

  switch (type) {

    case "sin":
      value = Math.sin(
        value * (Math.PI / 180)
      );
      break;

    case "cos":
      value = Math.cos(
        value * (Math.PI / 180)
      );
      break;

    case "tan":
      value = Math.tan(
        value * (Math.PI / 180)
      );
      break;

    case "sqrt":

      if (value < 0) {
        showError("Invalid input");
        return;
      }

      value = Math.sqrt(value);
      break;

    case "pow2":
      value = Math.pow(value, 2);
      break;

    case "log":

      if (value <= 0) {
        showError("Invalid input");
        return;
      }

      value = Math.log10(value);
      break;

    case "ln":

      if (value <= 0) {
        showError("Invalid input");
        return;
      }

      value = Math.log(value);
      break;

    case "exp":
      value = Math.exp(value);
      break;

    case "percent":
      value = value / 100;
      break;

    case "factorial":

      if (
        value < 0 ||
        !Number.isInteger(value) ||
        value > 170
      ) {
        showError("Invalid factorial");
        return;
      }

      value = factorial(value);
      break;
  }

  currentOperand = formatNumber(value);

  shouldResetScreen = true;

  updateDisplay();
}


/* =========================
   FACTORIAL
========================= */

function factorial(number) {

  if (number === 0 || number === 1) {
    return 1;
  }

  let result = 1;

  for (let i = 2; i <= number; i++) {
    result *= i;
  }

  return result;
}


/* =========================
   OPERATORS
========================= */

function chooseOperator(op) {

  vibrate();

  if (currentOperand === "") {
    return;
  }

  if (previousOperand !== "") {
    compute();
  }

  operation = op;

  previousOperand = currentOperand;

  currentOperand = "";

  shouldResetScreen = false;

  updateDisplay();
}


/* =========================
   CALCULATE
========================= */

function compute() {

  vibrate();

  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);

  if (
    isNaN(prev) ||
    isNaN(current) ||
    operation === undefined
  ) {
    return;
  }

  let computation;

  switch (operation) {

    case "+":
      computation = prev + current;
      break;

    case "-":
      computation = prev - current;
      break;

    case "×":
      computation = prev * current;
      break;

    case "÷":

      if (current === 0) {
        showError("Cannot divide by zero");
        return;
      }

      computation = prev / current;
      break;

    default:
      return;
  }

  currentOperand = formatNumber(computation);

  previousOperand = "";

  operation = undefined;

  shouldResetScreen = true;

  updateDisplay();
}


/* =========================
   SIGN
========================= */

function toggleSign() {

  vibrate();

  if (currentOperand === "0") {
    return;
  }

  if (currentOperand.startsWith("-")) {
    currentOperand =
      currentOperand.substring(1);
  } else {
    currentOperand =
      "-" + currentOperand;
  }

  updateDisplay();
}


/* =========================
   CLEAR
========================= */

function clearAll() {

  vibrate();

  currentOperand = "0";
  previousOperand = "";
  operation = undefined;
  shouldResetScreen = false;

  updateDisplay();
}


/* =========================
   DELETE
========================= */

function deleteNumber() {

  vibrate();

  if (shouldResetScreen) {
    return;
  }

  if (currentOperand === "0") {
    return;
  }

  currentOperand =
    currentOperand.slice(0, -1);

  if (currentOperand === "") {
    currentOperand = "0";
  }

  updateDisplay();
}


/* =========================
   ERROR
========================= */

function showError(message) {

  currentOperand = message;

  previousOperand = "";

  operation = undefined;

  shouldResetScreen = true;

  updateDisplay();
}


/* =========================
   NUMBER FORMAT
========================= */

function formatNumber(number) {

  if (!Number.isFinite(number)) {
    return "Error";
  }

  return Number(
    number.toPrecision(12)
  ).toString();
}


/* =========================
   SETTINGS
========================= */

settingsButton.addEventListener(
  "click",
  () => {

    vibrate();

    settingsPanel.classList.remove("hidden");
  }
);


closeSettings.addEventListener(
  "click",
  () => {

    vibrate();

    settingsPanel.classList.add("hidden");
  }
);


settingsPanel.addEventListener(
  "click",
  event => {

    if (event.target === settingsPanel) {
      settingsPanel.classList.add("hidden");
    }
  }
);


/* =========================
   THEMES
========================= */

const themes = {

  blue: {
    accent: "#3b82f6",
    operator: "#0ea5e9"
  },

  purple: {
    accent: "#8b5cf6",
    operator: "#7c3aed"
  },

  green: {
    accent: "#10b981",
    operator: "#059669"
  },

  red: {
    accent: "#ef4444",
    operator: "#dc2626"
  },

  orange: {
    accent: "#f97316",
    operator: "#ea580c"
  }

};


function applyTheme(theme) {

  const selected =
    themes[theme] || themes.blue;

  document.documentElement.style.setProperty(
    "--accent",
    selected.accent
  );

  document.documentElement.style.setProperty(
    "--operator",
    selected.operator
  );

  localStorage.setItem(
    "calculatorTheme",
    theme
  );
}


themeSelect.addEventListener(
  "change",
  () => {

    vibrate();

    applyTheme(themeSelect.value);
  }
);


/* =========================
   VIBRATION SETTING
========================= */

vibrationToggle.addEventListener(
  "change",
  () => {

    localStorage.setItem(
      "calculatorVibration",
      vibrationToggle.checked
    );

    if (vibrationToggle.checked) {
      navigator.vibrate?.(40);
    }
  }
);


/* =========================
   LOAD SETTINGS
========================= */

function loadSettings() {

  const savedTheme =
    localStorage.getItem("calculatorTheme") ||
    "blue";

  const savedVibration =
    localStorage.getItem("calculatorVibration");

  themeSelect.value = savedTheme;

  vibrationToggle.checked =
    savedVibration !== "false";

  applyTheme(savedTheme);
}


/* =========================
   KEYBOARD
========================= */

window.addEventListener(
  "keydown",
  event => {

    const key = event.key;

    if (
      key >= "0" &&
      key <= "9"
    ) {
      appendNumber(key);
    }

    else if (key === ".") {
      appendNumber(".");
    }

    else if (key === "+") {
      chooseOperator("+");
    }

    else if (key === "-") {
      chooseOperator("-");
    }

    else if (key === "*") {
      chooseOperator("×");
    }

    else if (key === "/") {
      chooseOperator("÷");
    }

    else if (key === "(") {
      appendParenthesis("(");
    }

    else if (key === ")") {
      appendParenthesis(")");
    }

    else if (
      key === "Enter" ||
      key === "="
    ) {
      compute();
    }

    else if (key === "Backspace") {
      deleteNumber();
    }

    else if (key === "Escape") {
      clearAll();
    }

  }
);


/* =========================
   SERVICE WORKER
========================= */

if ("serviceWorker" in navigator) {

  window.addEventListener(
    "load",
    () => {

      navigator.serviceWorker
        .register("./service-worker.js", {
          scope: "./"
        })

        .then(registration => {

          console.log(
            "PWA Service Worker registered:",
            registration.scope
          );

        })

        .catch(error => {

          console.error(
            "Service Worker registration failed:",
            error
          );

        });

    }
  );
}


/* =========================
   START
========================= */

loadSettings();
updateDisplay();