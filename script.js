let currentOperand = "0";
let previousOperand = "";
let operation = undefined;

let shouldResetScreen = false;
let angleMode = "DEG";

let history = JSON.parse(
  localStorage.getItem("calculatorHistory") || "[]"
);


// =========================================
// ELEMENTS
// =========================================

const currentDisplay =
  document.getElementById("current");

const previousDisplay =
  document.getElementById("previous");

const angleModeButton =
  document.getElementById("angleMode");

const historyPanel =
  document.getElementById("historyPanel");

const historyList =
  document.getElementById("historyList");


// =========================================
// DISPLAY
// =========================================

function updateDisplay() {

  currentDisplay.innerText =
    currentOperand || "0";

  if (operation !== undefined) {

    previousDisplay.innerText =
      `${previousOperand} ${operation}`;

  } else {

    previousDisplay.innerText =
      previousOperand || "";

  }

}


// =========================================
// NUMBER FORMATTING
// =========================================

function formatNumber(value) {

  if (!Number.isFinite(value)) {
    return "Error";
  }

  const rounded =
    Number.parseFloat(
      Number(value).toPrecision(12)
    );

  return rounded.toString();
}


// =========================================
// APPEND NUMBER
// =========================================

function appendNumber(number) {

  if (shouldResetScreen) {

    currentOperand =
      number === "."
        ? "0."
        : number;

    shouldResetScreen = false;

    updateDisplay();

    return;
  }


  if (
    number === "." &&
    currentOperand.includes(".")
  ) {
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


// =========================================
// CONSTANTS
// =========================================

function appendConstant(constant) {

  const value =
    constant === "π"
      ? Math.PI
      : Math.E;

  if (
    currentOperand !== "0" &&
    !shouldResetScreen
  ) {

    currentOperand += value.toString();

  } else {

    currentOperand =
      value.toString();

  }

  shouldResetScreen = true;

  updateDisplay();
}


// =========================================
// OPERATORS
// =========================================

function chooseOperator(op) {

  if (
    currentOperand === "" ||
    currentOperand === "Error"
  ) {
    return;
  }


  if (previousOperand !== "") {
    compute();
  }


  operation = op;

  previousOperand =
    currentOperand;

  currentOperand = "";

  shouldResetScreen = false;

  updateDisplay();
}


// =========================================
// CALCULATE
// =========================================

function compute() {

  const prev =
    parseFloat(previousOperand);

  const current =
    parseFloat(currentOperand);


  if (
    Number.isNaN(prev) ||
    Number.isNaN(current) ||
    operation === undefined
  ) {
    return;
  }


  let result;


  switch (operation) {

    case "+":
      result = prev + current;
      break;


    case "−":
      result = prev - current;
      break;


    case "×":
      result = prev * current;
      break;


    case "÷":

      if (current === 0) {
        showError("Cannot divide by zero");
        return;
      }

      result = prev / current;

      break;


    default:
      return;
  }


  const expression =
    `${previousOperand} ${operation} ${currentOperand}`;


  currentOperand =
    formatNumber(result);

  addHistory(
    expression,
    currentOperand
  );


  previousOperand = "";

  operation = undefined;

  shouldResetScreen = true;

  updateDisplay();
}


// =========================================
// SCIENTIFIC FUNCTIONS
// =========================================

function scientificOp(type) {

  let value =
    parseFloat(currentOperand);


  if (
    Number.isNaN(value) ||
    currentOperand === "Error"
  ) {
    return;
  }


  let result;


  switch (type) {

    case "sin":

      result = Math.sin(
        toRadians(value)
      );

      break;


    case "cos":

      result = Math.cos(
        toRadians(value)
      );

      break;


    case "tan":

      result = Math.tan(
        toRadians(value)
      );

      break;


    case "sqrt":

      if (value < 0) {
        showError("Invalid input");
        return;
      }

      result = Math.sqrt(value);

      break;


    case "pow2":

      result = Math.pow(value, 2);

      break;


    case "log":

      if (value <= 0) {
        showError("Invalid input");
        return;
      }

      result = Math.log10(value);

      break;


    case "ln":

      if (value <= 0) {
        showError("Invalid input");
        return;
      }

      result = Math.log(value);

      break;


    case "exp":

      result = Math.exp(value);

      break;


    default:
      return;
  }


  const expression =
    `${type}(${currentOperand})`;


  currentOperand =
    formatNumber(result);


  addHistory(
    expression,
    currentOperand
  );


  shouldResetScreen = true;

  updateDisplay();
}


// =========================================
// ANGLE CONVERSION
// =========================================

function toRadians(value) {

  if (angleMode === "RAD") {
    return value;
  }

  return value * Math.PI / 180;
}


// =========================================
// DEG / RAD
// =========================================

function toggleAngleMode() {

  angleMode =
    angleMode === "DEG"
      ? "RAD"
      : "DEG";


  angleModeButton.innerText =
    angleMode;

}


// =========================================
// SIGN
// =========================================

function toggleSign() {

  if (
    currentOperand === "0" ||
    currentOperand === "Error"
  ) {
    return;
  }


  currentOperand =
    currentOperand.startsWith("-")
      ? currentOperand.slice(1)
      : "-" + currentOperand;


  updateDisplay();
}


// =========================================
// PERCENTAGE
// =========================================

function percentage() {

  const value =
    parseFloat(currentOperand);


  if (Number.isNaN(value)) {
    return;
  }


  currentOperand =
    formatNumber(value / 100);

  shouldResetScreen = true;

  updateDisplay();
}


// =========================================
// PARENTHESES
// =========================================

function appendParenthesis(value) {

  if (shouldResetScreen) {

    currentOperand = value;

    shouldResetScreen = false;

  } else {

    if (currentOperand === "0") {
      currentOperand = value;
    } else {
      currentOperand += value;
    }

  }

  updateDisplay();
}


// =========================================
// ERROR
// =========================================

function showError(message) {

  currentOperand = "Error";

  previousOperand = message;

  operation = undefined;

  shouldResetScreen = true;

  updateDisplay();
}


// =========================================
// CLEAR
// =========================================

function clearAll() {

  currentOperand = "0";

  previousOperand = "";

  operation = undefined;

  shouldResetScreen = false;

  updateDisplay();
}


// =========================================
// DELETE
// =========================================

function deleteNumber() {

  if (
    shouldResetScreen ||
    currentOperand === "Error"
  ) {
    return;
  }


  if (currentOperand.length <= 1) {

    currentOperand = "0";

  } else {

    currentOperand =
      currentOperand.slice(0, -1);

  }


  updateDisplay();
}


// =========================================
// HISTORY
// =========================================

function addHistory(
  expression,
  result
) {

  history.unshift({
    expression,
    result,
    time: Date.now()
  });


  history =
    history.slice(0, 30);


  localStorage.setItem(
    "calculatorHistory",
    JSON.stringify(history)
  );


  renderHistory();
}


// =========================================
// RENDER HISTORY
// =========================================

function renderHistory() {

  if (!historyList) {
    return;
  }


  if (history.length === 0) {

    historyList.innerHTML =
      "<p>No calculations yet.</p>";

    return;
  }


  historyList.innerHTML =
    history.map(item => `

      <button
        class="history-item"
        type="button"
        onclick="useHistoryResult('${escapeHtml(item.result)}')"
      >

        <span>
          ${escapeHtml(item.expression)}
        </span>

        <strong>
          ${escapeHtml(item.result)}
        </strong>

      </button>

    `).join("");
}


// =========================================
// HISTORY RESULT
// =========================================

function useHistoryResult(value) {

  currentOperand = value;

  shouldResetScreen = true;

  updateDisplay();

  toggleHistory();
}


// =========================================
// CLEAR HISTORY
// =========================================

function clearHistory() {

  history = [];

  localStorage.removeItem(
    "calculatorHistory"
  );

  renderHistory();
}


// =========================================
// TOGGLE HISTORY
// =========================================

function toggleHistory() {

  historyPanel.hidden =
    !historyPanel.hidden;


  if (!historyPanel.hidden) {
    renderHistory();
  }
}


// =========================================
// ESCAPE HTML
// =========================================

function escapeHtml(value) {

  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


// =========================================
// KEYBOARD SUPPORT
// =========================================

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

      chooseOperator("−");

    }


    else if (
      key === "*" ||
      key.toLowerCase() === "x"
    ) {

      chooseOperator("×");

    }


    else if (key === "/") {

      event.preventDefault();

      chooseOperator("÷");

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


    else if (key === "%") {

      percentage();

    }

  }
);


// =========================================
// INITIALIZE
// =========================================

renderHistory();

updateDisplay();