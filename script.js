let currentOperand = "0";
let previousOperand = "";
let operation = undefined;
let shouldResetScreen = false;


const currentDisplay =
  document.getElementById("current");

const previousDisplay =
  document.getElementById("previous");


const settingsButton =
  document.getElementById("settingsButton");

const closeSettings =
  document.getElementById("closeSettings");

const settingsPanel =
  document.getElementById("settingsPanel");

const themeSelect =
  document.getElementById("themeSelect");

const numberColorSelect =
  document.getElementById("numberColorSelect");

const vibrationToggle =
  document.getElementById("vibrationToggle");


/* ==================================================
   THEMES
================================================== */

const themes = {

  blue: {

    background: "#0f172a",
    calculator: "#1e293b",
    display: "#020617",

    number: "#334155",
    numberHover: "#475569",

    scientific: "#3b82f6",
    function: "#475569",

    operator: "#0ea5e9",

    danger: "#ef4444",

    equals: "#0ea5e9",

    text: "#ffffff",
    secondary: "#94a3b8"

  },


  purple: {

    background: "#160d24",
    calculator: "#24143a",
    display: "#0d0615",

    number: "#3b2355",
    numberHover: "#4d2c6e",

    scientific: "#8b5cf6",
    function: "#633c87",

    operator: "#a855f7",

    danger: "#d946ef",

    equals: "#9333ea",

    text: "#ffffff",
    secondary: "#c4b5fd"

  },


  green: {

    background: "#071a14",
    calculator: "#0f2b21",
    display: "#03100c",

    number: "#1d4637",
    numberHover: "#285c49",

    scientific: "#10b981",
    function: "#26745c",

    operator: "#059669",

    danger: "#ef4444",

    equals: "#10b981",

    text: "#ffffff",
    secondary: "#a7f3d0"

  },


  red: {

    background: "#1c080b",
    calculator: "#321116",
    display: "#120406",

    number: "#542027",
    numberHover: "#6d2932",

    scientific: "#ef4444",
    function: "#9f303a",

    operator: "#dc2626",

    danger: "#b91c1c",

    equals: "#ef4444",

    text: "#ffffff",
    secondary: "#fecaca"

  },


  pink: {

    background: "#210b17",
    calculator: "#351326",
    display: "#13050c",

    number: "#65304b",
    numberHover: "#7d3a5d",

    scientific: "#ec4899",
    function: "#a83b70",

    operator: "#db2777",

    danger: "#be185d",

    equals: "#ec4899",

    text: "#ffffff",
    secondary: "#fbcfe8"

  },


  blush: {

    background: "#261217",
    calculator: "#3b1d25",
    display: "#16080d",

    number: "#70404c",
    numberHover: "#87505d",

    scientific: "#f472b6",
    function: "#b85a7a",

    operator: "#ec4899",

    danger: "#d94675",

    equals: "#f472b6",

    text: "#ffffff",
    secondary: "#fce7f3"

  },


  lavender: {

    background: "#151124",
    calculator: "#272044",
    display: "#0c0818",

    number: "#4b4070",
    numberHover: "#5c4e86",

    scientific: "#a78bfa",
    function: "#7565a5",

    operator: "#8b5cf6",

    danger: "#c084fc",

    equals: "#a78bfa",

    text: "#ffffff",
    secondary: "#ddd6fe"

  },


  orchid: {

    background: "#210f22",
    calculator: "#36183a",
    display: "#120713",

    number: "#67366b",
    numberHover: "#7d417f",

    scientific: "#d946ef",
    function: "#a43dad",

    operator: "#c026d3",

    danger: "#e11d48",

    equals: "#d946ef",

    text: "#ffffff",
    secondary: "#f5d0fe"

  },


  peach: {

    background: "#26150f",
    calculator: "#3d2419",
    display: "#170b06",

    number: "#70432d",
    numberHover: "#865237",

    scientific: "#fb923c",
    function: "#bd6735",

    operator: "#f97316",

    danger: "#ea580c",

    equals: "#fb923c",

    text: "#ffffff",
    secondary: "#fed7aa"

  },


  mint: {

    background: "#081c18",
    calculator: "#12342d",
    display: "#04100d",

    number: "#285c50",
    numberHover: "#347263",

    scientific: "#34d399",
    function: "#3d8271",

    operator: "#10b981",

    danger: "#f43f5e",

    equals: "#34d399",

    text: "#ffffff",
    secondary: "#a7f3d0"

  },


  coral: {

    background: "#240e0c",
    calculator: "#3b1915",
    display: "#140706",

    number: "#6b3730",
    numberHover: "#80433a",

    scientific: "#fb7185",
    function: "#b84f55",

    operator: "#f43f5e",

    danger: "#e11d48",

    equals: "#fb7185",

    text: "#ffffff",
    secondary: "#fecdd3"

  },


  champagne: {

    background: "#211b12",
    calculator: "#372d1d",
    display: "#120e08",

    number: "#66543a",
    numberHover: "#7c6746",

    scientific: "#d6a85f",
    function: "#9b7b45",

    operator: "#c89545",

    danger: "#c46b45",

    equals: "#d6a85f",

    text: "#ffffff",
    secondary: "#f5deb3"

  }

};


/* ==================================================
   APPLY THEME
================================================== */

function applyTheme(themeName) {

  const theme =
    themes[themeName] || themes.blue;

  const root =
    document.documentElement;

  root.style.setProperty(
    "--background",
    theme.background
  );

  root.style.setProperty(
    "--calculator",
    theme.calculator
  );

  root.style.setProperty(
    "--display",
    theme.display
  );

  root.style.setProperty(
    "--number",
    theme.number
  );

  root.style.setProperty(
    "--number-hover",
    theme.numberHover
  );

  root.style.setProperty(
    "--scientific",
    theme.scientific
  );

  root.style.setProperty(
    "--function",
    theme.function
  );

  root.style.setProperty(
    "--operator",
    theme.operator
  );

  root.style.setProperty(
    "--danger",
    theme.danger
  );

  root.style.setProperty(
    "--equals",
    theme.equals
  );

  root.style.setProperty(
    "--text",
    theme.text
  );

  root.style.setProperty(
    "--secondary",
    theme.secondary
  );

  root.style.setProperty(
    "--panel",
    theme.calculator
  );

  root.style.setProperty(
    "--accent",
    theme.scientific
  );

  localStorage.setItem(
    "calculatorTheme",
    themeName
  );
}


/* ==================================================
   NUMBER COLOR
================================================== */

function applyNumberColor(mode) {

  document.body.classList.remove(
    "number-dark",
    "number-light",
    "number-soft"
  );

  if (mode === "dark") {

    document.body.classList.add(
      "number-dark"
    );
  }

  if (mode === "light") {

    document.body.classList.add(
      "number-light"
    );
  }

  if (mode === "soft") {

    document.body.classList.add(
      "number-soft"
    );
  }

  localStorage.setItem(
    "calculatorNumberColor",
    mode
  );
}


/* ==================================================
   VIBRATION
================================================== */

function vibrate() {

  const enabled =
    localStorage.getItem(
      "calculatorVibration"
    ) !== "false";

  if (
    enabled &&
    "vibrate" in navigator
  ) {

    navigator.vibrate(18);
  }
}


/* ==================================================
   DISPLAY
================================================== */

function updateDisplay() {

  currentDisplay.textContent =
    currentOperand;

  if (operation !== undefined) {

    previousDisplay.textContent =
      `${previousOperand} ${operation}`;

  } else {

    previousDisplay.textContent = "";
  }
}


/* ==================================================
   NUMBER INPUT
================================================== */

function appendNumber(number) {

  vibrate();

  if (shouldResetScreen) {

    currentOperand =
      number === "." ? "0." : number;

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


/* ==================================================
   CONSTANTS
================================================== */

function appendConst(constant) {

  vibrate();

  if (constant === "π") {

    currentOperand =
      Math.PI.toString();
  }

  if (constant === "e") {

    currentOperand =
      Math.E.toString();
  }

  shouldResetScreen = true;

  updateDisplay();
}


/* ==================================================
   PARENTHESES
================================================== */

function appendParenthesis(parenthesis) {

  vibrate();

  if (shouldResetScreen) {

    currentOperand =
      parenthesis;

    shouldResetScreen = false;

    updateDisplay();

    return;
  }

  if (currentOperand === "0") {

    currentOperand =
      parenthesis;

  } else {

    currentOperand += parenthesis;
  }

  updateDisplay();
}


/* ==================================================
   SCIENTIFIC OPERATIONS
================================================== */

function scientificOp(type) {

  vibrate();

  const value =
    parseFloat(currentOperand);

  if (isNaN(value)) {

    showError("Invalid input");

    return;
  }

  let result;

  switch (type) {

    case "sin":

      result =
        Math.sin(
          value * Math.PI / 180
        );

      break;


    case "cos":

      result =
        Math.cos(
          value * Math.PI / 180
        );

      break;


    case "tan":

      result =
        Math.tan(
          value * Math.PI / 180
        );

      break;


    case "sqrt":

      if (value < 0) {

        showError("Invalid input");

        return;
      }

      result =
        Math.sqrt(value);

      break;


    case "pow2":

      result =
        Math.pow(value, 2);

      break;


    case "log":

      if (value <= 0) {

        showError("Invalid input");

        return;
      }

      result =
        Math.log10(value);

      break;


    case "ln":

      if (value <= 0) {

        showError("Invalid input");

        return;
      }

      result =
        Math.log(value);

      break;


    case "exp":

      result =
        Math.exp(value);

      break;


    case "percent":

      result =
        value / 100;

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

      result =
        factorial(value);

      break;


    default:

      return;
  }

  currentOperand =
    formatNumber(result);

  shouldResetScreen = true;

  updateDisplay();
}


/* ==================================================
   FACTORIAL
================================================== */

function factorial(number) {

  if (
    number === 0 ||
    number === 1
  ) {

    return 1;
  }

  let result = 1;

  for (
    let i = 2;
    i <= number;
    i++
  ) {

    result *= i;
  }

  return result;
}


/* ==================================================
   OPERATORS
================================================== */

function chooseOperator(op) {

  vibrate();

  if (
    currentOperand === ""
  ) {

    return;
  }

  if (
    previousOperand !== ""
  ) {

    compute();
  }

  operation = op;

  previousOperand =
    currentOperand;

  currentOperand = "";

  shouldResetScreen = false;

  updateDisplay();
}


/* ==================================================
   CALCULATE
================================================== */

function compute() {

  vibrate();

  const prev =
    parseFloat(previousOperand);

  const current =
    parseFloat(currentOperand);

  if (
    isNaN(prev) ||
    isNaN(current) ||
    operation === undefined
  ) {

    return;
  }

  let result;

  switch (operation) {

    case "+":

      result =
        prev + current;

      break;


    case "-":

      result =
        prev - current;

      break;


    case "×":

      result =
        prev * current;

      break;


    case "÷":

      if (current === 0) {

        showError(
          "Cannot divide by zero"
        );

        return;
      }

      result =
        prev / current;

      break;


    default:

      return;
  }

  currentOperand =
    formatNumber(result);

  previousOperand = "";

  operation = undefined;

  shouldResetScreen = true;

  updateDisplay();
}


/* ==================================================
   SIGN
================================================== */

function toggleSign() {

  vibrate();

  if (
    currentOperand === "0"
  ) {

    return;
  }

  if (
    currentOperand.startsWith("-")
  ) {

    currentOperand =
      currentOperand.substring(1);

  } else {

    currentOperand =
      "-" + currentOperand;
  }

  updateDisplay();
}


/* ==================================================
   CLEAR
================================================== */

function clearAll() {

  vibrate();

  currentOperand = "0";

  previousOperand = "";

  operation = undefined;

  shouldResetScreen = false;

  updateDisplay();
}


/* ==================================================
   DELETE
================================================== */

function deleteNumber() {

  vibrate();

  if (shouldResetScreen) {

    return;
  }

  if (
    currentOperand === "0"
  ) {

    return;
  }

  currentOperand =
    currentOperand.slice(0, -1);

  if (
    currentOperand === ""
  ) {

    currentOperand = "0";
  }

  updateDisplay();
}


/* ==================================================
   ERROR
================================================== */

function showError(message) {

  currentOperand = message;

  previousOperand = "";

  operation = undefined;

  shouldResetScreen = true;

  updateDisplay();
}


/* ==================================================
   FORMAT
================================================== */

function formatNumber(number) {

  if (
    !Number.isFinite(number)
  ) {

    return "Error";
  }

  return Number(
    number.toPrecision(12)
  ).toString();
}


/* ==================================================
   SETTINGS
================================================== */

settingsButton.addEventListener(
  "click",
  () => {

    vibrate();

    settingsPanel.classList.remove(
      "hidden"
    );
  }
);


closeSettings.addEventListener(
  "click",
  () => {

    vibrate();

    settingsPanel.classList.add(
      "hidden"
    );
  }
);


settingsPanel.addEventListener(
  "click",
  event => {

    if (
      event.target === settingsPanel
    ) {

      settingsPanel.classList.add(
        "hidden"
      );
    }
  }
);


/* ==================================================
   THEME SELECTOR
================================================== */

themeSelect.addEventListener(
  "change",
  () => {

    vibrate();

    applyTheme(
      themeSelect.value
    );
  }
);


/* ==================================================
   NUMBER COLOR SELECTOR
================================================== */

numberColorSelect.addEventListener(
  "change",
  () => {

    vibrate();

    applyNumberColor(
      numberColorSelect.value
    );
  }
);


/* ==================================================
   VIBRATION
================================================== */

vibrationToggle.addEventListener(
  "change",
  () => {

    localStorage.setItem(
      "calculatorVibration",
      vibrationToggle.checked
    );

    if (
      vibrationToggle.checked &&
      "vibrate" in navigator
    ) {

      navigator.vibrate(40);
    }
  }
);


/* ==================================================
   LOAD SETTINGS
================================================== */

function loadSettings() {

  const savedTheme =
    localStorage.getItem(
      "calculatorTheme"
    ) || "blue";


  const savedNumberColor =
    localStorage.getItem(
      "calculatorNumberColor"
    ) || "theme";


  const savedVibration =
    localStorage.getItem(
      "calculatorVibration"
    );


  themeSelect.value =
    savedTheme;


  numberColorSelect.value =
    savedNumberColor;


  vibrationToggle.checked =
    savedVibration !== "false";


  applyTheme(savedTheme);

  applyNumberColor(
    savedNumberColor
  );
}


/* ==================================================
   KEYBOARD
================================================== */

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

    else if (
      key === "."
    ) {

      appendNumber(".");

    }

    else if (
      key === "+"
    ) {

      chooseOperator("+");

    }

    else if (
      key === "-"
    ) {

      chooseOperator("-");

    }

    else if (
      key === "*"
    ) {

      chooseOperator("×");

    }

    else if (
      key === "/"
    ) {

      chooseOperator("÷");

    }

    else if (
      key === "("
    ) {

      appendParenthesis("(");

    }

    else if (
      key === ")"
    ) {

      appendParenthesis(")");

    }

    else if (
      key === "Enter" ||
      key === "="
    ) {

      compute();

    }

    else if (
      key === "Backspace"
    ) {

      deleteNumber();

    }

    else if (
      key === "Escape"
    ) {

      clearAll();
    }

  }
);


/* ==================================================
   SERVICE WORKER
================================================== */

if (
  "serviceWorker" in navigator
) {

  window.addEventListener(
    "load",
    () => {

      navigator.serviceWorker
        .register(
          "./service-worker.js",
          {
            scope: "./"
          }
        )

        .then(
          registration => {

            console.log(
              "PWA Service Worker:",
              registration.scope
            );

          }
        )

        .catch(
          error => {

            console.error(
              "Service Worker failed:",
              error
            );

          }
        );

    }
  );
}


/* ==================================================
   START
================================================== */

loadSettings();

updateDisplay();