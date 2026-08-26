/* =========================================================
   SCIENTIFIC CALCULATOR ENGINE
========================================================= */

let expression = "";

let historyStack = [];

let justCalculated = false;


/* =========================================================
   DOM
========================================================= */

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

const voiceResultToggle =
  document.getElementById("voiceResultToggle");

const voiceButton =
  document.getElementById("voiceButton");

const voiceStatus =
  document.getElementById("voiceStatus");


/* =========================================================
   THEMES
========================================================= */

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


/* =========================================================
   THEME
========================================================= */

function applyTheme(name) {

  const theme =
    themes[name] || themes.blue;

  const root =
    document.documentElement;

  Object.entries(theme).forEach(
    ([key, value]) => {

      const variable =
        "--" +
        key.replace(
          /[A-Z]/g,
          match => "-" + match.toLowerCase()
        );

      root.style.setProperty(
        variable,
        value
      );
    }
  );

  root.style.setProperty(
    "--accent",
    theme.scientific
  );

  localStorage.setItem(
    "calculatorTheme",
    name
  );
}


/* =========================================================
   NUMBER COLORS
========================================================= */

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


/* =========================================================
   VIBRATION
========================================================= */

function vibrate() {

  const enabled =
    localStorage.getItem(
      "calculatorVibration"
    ) !== "false";

  if (
    enabled &&
    navigator.vibrate
  ) {

    navigator.vibrate(15);
  }
}


/* =========================================================
   HISTORY / UNDO
========================================================= */

function saveState() {

  historyStack.push(expression);

  if (historyStack.length > 50) {

    historyStack.shift();
  }
}


function undo() {

  vibrate();

  if (historyStack.length === 0) {

    return;
  }

  expression =
    historyStack.pop();

  justCalculated = false;

  updateDisplay();
}


/* =========================================================
   DISPLAY
========================================================= */

function updateDisplay() {

  if (expression === "") {

    currentDisplay.textContent = "0";

  } else {

    currentDisplay.textContent =
      expression;
  }

  previousDisplay.textContent = "";
}


/* =========================================================
   NUMBER
========================================================= */

function appendNumber(number) {

  vibrate();

  saveState();

  if (justCalculated) {

    expression = "";

    justCalculated = false;
  }

  if (
    number === "." &&
    getCurrentNumber().includes(".")
  ) {

    historyStack.pop();

    return;
  }

  expression += number;

  updateDisplay();
}


/* =========================================================
   CURRENT NUMBER
========================================================= */

function getCurrentNumber() {

  const match =
    expression.match(
      /(?:^|[+\-×÷%(])(-?\d*\.?\d*)$/
    );

  return match
    ? match[1]
    : "";
}


/* =========================================================
   OPERATORS
========================================================= */

function appendOperator(operator) {

  vibrate();

  if (!expression) {

    if (operator === "-") {

      saveState();

      expression = "-";

      updateDisplay();
    }

    return;
  }

  saveState();

  const last =
    expression.slice(-1);

  if (
    "+-×÷%".includes(last)
  ) {

    expression =
      expression.slice(0, -1);
  }

  expression += operator;

  justCalculated = false;

  updateDisplay();
}


/* =========================================================
   PARENTHESES
========================================================= */

function appendParenthesis(parenthesis) {

  vibrate();

  saveState();

  if (justCalculated) {

    expression = "";

    justCalculated = false;
  }

  if (
    parenthesis === "("
  ) {

    const last =
      expression.slice(-1);

    if (
      /[\dπe)]/.test(last)
    ) {

      expression += "×";
    }

    expression += "(";

  } else {

    const open =
      (
        expression.match(/\(/g) || []
      ).length;

    const close =
      (
        expression.match(/\)/g) || []
      ).length;

    if (
      open <= close
    ) {

      historyStack.pop();

      return;
    }

    expression += ")";
  }

  updateDisplay();
}


/* =========================================================
   CONSTANTS
========================================================= */

function appendConstant(constant) {

  vibrate();

  saveState();

  if (justCalculated) {

    expression = "";

    justCalculated = false;
  }

  const last =
    expression.slice(-1);

  if (
    /[\dπe)]/.test(last)
  ) {

    expression += "×";
  }

  expression += constant;

  updateDisplay();
}


/* =========================================================
   FUNCTIONS
========================================================= */

function appendFunction(name) {

  vibrate();

  saveState();

  if (justCalculated) {

    expression = "";

    justCalculated = false;
  }

  const last =
    expression.slice(-1);

  if (
    /[\dπe)]/.test(last)
  ) {

    expression += "×";
  }

  expression += name + "(";

  updateDisplay();
}


/* =========================================================
   POWER
========================================================= */

function appendPower() {

  vibrate();

  saveState();

  if (!expression) {

    historyStack.pop();

    return;
  }

  expression += "^2";

  updateDisplay();
}


/* =========================================================
   FACTORIAL
========================================================= */

function appendFactorial() {

  vibrate();

  saveState();

  if (!expression) {

    historyStack.pop();

    return;
  }

  expression += "!";

  updateDisplay();
}


/* =========================================================
   SIGN
========================================================= */

function toggleSign() {

  vibrate();

  saveState();

  if (!expression) {

    historyStack.pop();

    return;
  }

  expression =
    "-(" + expression + ")";

  updateDisplay();
}


/* =========================================================
   DELETE
========================================================= */

function deleteNumber() {

  vibrate();

  if (!expression) {

    return;
  }

  saveState();

  expression =
    expression.slice(0, -1);

  updateDisplay();
}


/* =========================================================
   CLEAR
========================================================= */

function clearAll() {

  vibrate();

  saveState();

  expression = "";

  justCalculated = false;

  updateDisplay();
}


/* =========================================================
   COMPUTE
========================================================= */

function compute() {

  vibrate();

  if (!expression) {

    return;
  }

  try {

    const result =
      evaluateExpression(expression);

    previousDisplay.textContent =
      expression + " =";

    expression =
      formatResult(result);

    justCalculated = true;

    currentDisplay.textContent =
      expression;

    speakResult(expression);

  } catch (error) {

    previousDisplay.textContent =
      expression;

    currentDisplay.textContent =
      "Error";

    justCalculated = true;
  }
}


/* =========================================================
   EXPRESSION ENGINE
========================================================= */

function evaluateExpression(input) {

  let expr =
    input
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/π/g, "PI")
      .replace(/\be\b/g, "E");


  expr =
    expr.replace(
      /(\d|\)|PI|E)(?=(PI|E|\())/g,
      "$1*"
    );


  expr =
    expr.replace(
      /(PI|E|\))(?=\d)/g,
      "$1*"
    );


  expr =
    convertPercentages(expr);


  expr =
    convertFactorials(expr);


  const tokens =
    tokenize(expr);


  const rpn =
    toRPN(tokens);


  return evaluateRPN(rpn);
}


/* =========================================================
   PERCENT
========================================================= */

function convertPercentages(expr) {

  return expr.replace(
    /(\d+(?:\.\d+)?)%/g,
    "($1/100)"
  );
}


/* =========================================================
   FACTORIAL
========================================================= */

function convertFactorials(expr) {

  let result = expr;

  const pattern =
    /(\d+(?:\.\d+)?|\([^()]*\))!/;

  while (pattern.test(result)) {

    result =
      result.replace(
        pattern,
        "fact($1)"
      );
  }

  return result;
}


/* =========================================================
   TOKENIZER
========================================================= */

function tokenize(expr) {

  const tokens = [];

  let i = 0;

  while (i < expr.length) {

    const char =
      expr[i];


    if (
      /\s/.test(char)
    ) {

      i++;

      continue;
    }


    if (
      /[0-9.]/.test(char)
    ) {

      let number = "";

      while (
        i < expr.length &&
        /[0-9.]/.test(expr[i])
      ) {

        number += expr[i];

        i++;
      }

      tokens.push(number);

      continue;
    }


    if (
      /[A-Za-z]/.test(char)
    ) {

      let name = "";

      while (
        i < expr.length &&
        /[A-Za-z]/.test(expr[i])
      ) {

        name += expr[i];

        i++;
      }

      tokens.push(name);

      continue;
    }


    if (
      "+-*/^(),".includes(char)
    ) {

      tokens.push(char);

      i++;

      continue;
    }


    throw new Error(
      "Invalid character"
    );
  }

  return tokens;
}


/* =========================================================
   RPN
========================================================= */

function toRPN(tokens) {

  const output = [];

  const operators = [];

  const precedence = {

    "+": 2,
    "-": 2,

    "*": 3,
    "/": 3,

    "^": 4

  };


  const functions = new Set([

    "sin",
    "cos",
    "tan",

    "sqrt",
    "log",
    "ln",

    "exp",

    "fact"

  ]);


  for (
    let i = 0;
    i < tokens.length;
    i++
  ) {

    const token =
      tokens[i];


    if (
      !isNaN(token)
    ) {

      output.push(token);

      continue;
    }


    if (
      token === "PI"
    ) {

      output.push(Math.PI);

      continue;
    }


    if (
      token === "E"
    ) {

      output.push(Math.E);

      continue;
    }


    if (
      functions.has(token)
    ) {

      operators.push(token);

      continue;
    }


    if (
      token === ","
    ) {

      while (
        operators.length &&
        operators[operators.length - 1] !== "("
      ) {

        output.push(
          operators.pop()
        );
      }

      continue;
    }


    if (
      token in precedence
    ) {

      while (
        operators.length
      ) {

        const top =
          operators[
            operators.length - 1
          ];

        if (
          top in precedence &&
          (
            precedence[top] >
              precedence[token] ||

            (
              precedence[top] ===
              precedence[token] &&
              token !== "^"
            )
          )
        ) {

          output.push(
            operators.pop()
          );

        } else {

          break;
        }
      }

      operators.push(token);

      continue;
    }


    if (
      token === "("
    ) {

      operators.push(token);

      continue;
    }


    if (
      token === ")"
    ) {

      while (
        operators.length &&
        operators[operators.length - 1] !== "("
      ) {

        output.push(
          operators.pop()
        );
      }

      if (
        !operators.length
      ) {

        throw new Error(
          "Mismatched parentheses"
        );
      }

      operators.pop();

      if (
        operators.length &&
        functions.has(
          operators[
            operators.length - 1
          ]
        )
      ) {

        output.push(
          operators.pop()
        );
      }

      continue;
    }
  }


  while (
    operators.length
  ) {

    const operator =
      operators.pop();

    if (
      operator === "(" ||
      operator === ")"
    ) {

      throw new Error(
        "Mismatched parentheses"
      );
    }

    output.push(operator);
  }


  return output;
}


/* =========================================================
   RPN EVALUATOR
========================================================= */

function evaluateRPN(tokens) {

  const stack = [];


  for (
    const token of tokens
  ) {

    if (
      typeof token === "number"
    ) {

      stack.push(token);

      continue;
    }


    if (
      !isNaN(token)
    ) {

      stack.push(
        Number(token)
      );

      continue;
    }


    if (
      [
        "sin",
        "cos",
        "tan",
        "sqrt",
        "log",
        "ln",
        "exp",
        "fact"
      ].includes(token)
    ) {

      const value =
        stack.pop();

      if (
        value === undefined
      ) {

        throw new Error(
          "Invalid function"
        );
      }

      let result;


      switch (token) {

        case "sin":

          result =
            Math.sin(
              value *
              Math.PI /
              180
            );

          break;


        case "cos":

          result =
            Math.cos(
              value *
              Math.PI /
              180
            );

          break;


        case "tan":

          result =
            Math.tan(
              value *
              Math.PI /
              180
            );

          break;


        case "sqrt":

          if (value < 0) {

            throw new Error(
              "Invalid square root"
            );
          }

          result =
            Math.sqrt(value);

          break;


        case "log":

          if (value <= 0) {

            throw new Error(
              "Invalid logarithm"
            );
          }

          result =
            Math.log10(value);

          break;


        case "ln":

          if (value <= 0) {

            throw new Error(
              "Invalid logarithm"
            );
          }

          result =
            Math.log(value);

          break;


        case "exp":

          result =
            Math.exp(value);

          break;


        case "fact":

          result =
            factorial(value);

          break;
      }


      stack.push(result);

      continue;
    }


    const b =
      stack.pop();

    const a =
      stack.pop();


    if (
      a === undefined ||
      b === undefined
    ) {

      throw new Error(
        "Invalid expression"
      );
    }


    switch (token) {

      case "+":

        stack.push(a + b);

        break;


      case "-":

        stack.push(a - b);

        break;


      case "*":

        stack.push(a * b);

        break;


      case "/":

        if (b === 0) {

          throw new Error(
            "Division by zero"
          );
        }

        stack.push(a / b);

        break;


      case "^":

        stack.push(
          Math.pow(a, b)
        );

        break;


      default:

        throw new Error(
          "Unknown operator"
        );
    }
  }


  if (
    stack.length !== 1
  ) {

    throw new Error(
      "Invalid expression"
    );
  }


  const result =
    stack[0];


  if (
    !Number.isFinite(result)
  ) {

    throw new Error(
      "Invalid result"
    );
  }


  return result;
}


/* =========================================================
   FACTORIAL
========================================================= */

function factorial(n) {

  if (
    n < 0 ||
    !Number.isInteger(n) ||
    n > 170
  ) {

    throw new Error(
      "Invalid factorial"
    );
  }


  let result = 1;


  for (
    let i = 2;
    i <= n;
    i++
  ) {

    result *= i;
  }


  return result;
}


/* =========================================================
   FORMAT
========================================================= */

function formatResult(value) {

  if (
    Math.abs(value) < 1e-12
  ) {

    value = 0;
  }


  return Number(
    value.toPrecision(12)
  ).toString();
}


/* =========================================================
   SETTINGS
========================================================= */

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


/* =========================================================
   THEME SETTINGS
========================================================= */

themeSelect.addEventListener(
  "change",
  () => {

    vibrate();

    applyTheme(
      themeSelect.value
    );
  }
);


numberColorSelect.addEventListener(
  "change",
  () => {

    vibrate();

    applyNumberColor(
      numberColorSelect.value
    );
  }
);


/* =========================================================
   VIBRATION SETTING
========================================================= */

vibrationToggle.addEventListener(
  "change",
  () => {

    localStorage.setItem(
      "calculatorVibration",
      vibrationToggle.checked
    );

    if (
      vibrationToggle.checked &&
      navigator.vibrate
    ) {

      navigator.vibrate(40);
    }
  }
);


/* =========================================================
   VOICE RESULT SETTING
========================================================= */

voiceResultToggle.addEventListener(
  "change",
  () => {

    localStorage.setItem(
      "calculatorVoiceResult",
      voiceResultToggle.checked
    );
  }
);


/* =========================================================
   VOICE CALCULATOR
========================================================= */

let recognition = null;


function setupVoiceRecognition() {

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


  if (!SpeechRecognition) {

    return null;
  }


  const recognizer =
    new SpeechRecognition();


  recognizer.lang = "en-US";

  recognizer.continuous = false;

  recognizer.interimResults = false;

  recognizer.maxAlternatives = 1;


  recognizer.onstart = () => {

    voiceStatus.textContent =
      "🎙️ Listening...";

    voiceStatus.classList.remove(
      "hidden"
    );
  };


  recognizer.onresult = event => {

    const spoken =
      event.results[0][0].transcript;


    voiceStatus.textContent =
      "Heard: " + spoken;


    processVoiceCommand(spoken);
  };


  recognizer.onerror = event => {

    voiceStatus.textContent =
      "Voice error: " +
      event.error;


    setTimeout(
      () => {

        voiceStatus.classList.add(
          "hidden"
        );

      },
      1800
    );
  };


  recognizer.onend = () => {

    setTimeout(
      () => {

        voiceStatus.classList.add(
          "hidden"
        );

      },
      1500
    );
  };


  return recognizer;
}


recognition =
  setupVoiceRecognition();


voiceButton.addEventListener(
  "click",
  () => {

    vibrate();

    if (!recognition) {

      voiceStatus.textContent =
        "Voice input is not supported in this browser.";

      voiceStatus.classList.remove(
        "hidden"
      );

      return;
    }


    try {

      recognition.start();

    } catch (error) {

      console.log(
        "Voice already running."
      );
    }
  }
);


/* =========================================================
   VOICE COMMAND PROCESSOR
========================================================= */

function processVoiceCommand(command) {

  let text =
    command
      .toLowerCase()
      .trim();


  text =
    text.replace(
      /^calculate\s+/,
      ""
    );


  text =
    text.replace(
      /^what is\s+/,
      ""
    );


  text =
    text.replace(
      /^what's\s+/,
      ""
    );


  text =
    text.replace(
      /^compute\s+/,
      ""
    );


  text =
    text.replace(
      /please\s+/g,
      ""
    );


  text =
    convertNumberWords(text);


  text =
    text.replace(
      /open parenthesis/g,
      "("
    );


  text =
    text.replace(
      /open bracket/g,
      "("
    );


  text =
    text.replace(
      /close parenthesis/g,
      ")"
    );


  text =
    text.replace(
      /close bracket/g,
      ")"
    );


  text =
    text.replace(
      /divided by/g,
      " ÷ "
    );


  text =
    text.replace(
      /divide by/g,
      " ÷ "
    );


  text =
    text.replace(
      /multiplied by/g,
      " × "
    );


  text =
    text.replace(
      /times/g,
      " × "
    );


  text =
    text.replace(
      /plus/g,
      " + "
    );


  text =
    text.replace(
      /minus/g,
      " - "
    );


  text =
    text.replace(
      /subtract/g,
      " - "
    );


  text =
    text.replace(
      /add/g,
      " + "
    );


  text =
    text.replace(
      /power of/g,
      " ^ "
    );


  text =
    text.replace(
      /squared/g,
      "^2"
    );


  text =
    text.replace(
      /square root of/g,
      "sqrt("
    );


  text =
    text.replace(
      /square root/g,
      "sqrt("
    );


  text =
    text.replace(
      /sine of/g,
      "sin("
    );


  text =
    text.replace(
      /sin of/g,
      "sin("
    );


  text =
    text.replace(
      /cosine of/g,
      "cos("
    );


  text =
    text.replace(
      /cos of/g,
      "cos("
    );


  text =
    text.replace(
      /tangent of/g,
      "tan("
    );


  text =
    text.replace(
      /tan of/g,
      "tan("
    );


  text =
    text.replace(
      /natural log of/g,
      "ln("
    );


  text =
    text.replace(
      /log of/g,
      "log("
    );


  text =
    text.replace(
      /percent/g,
      "%"
    );


  text =
    text.replace(
      /pi/g,
      "π"
    );


  /* Automatically close scientific functions */

  text =
    closeVoiceFunctions(text);


  /* Clean remaining words */

  text =
    text.replace(
      /[^0-9πe+\-×÷*/^().%a-z]/g,
      ""
    );


  if (!text) {

    return;
  }


  saveState();

  expression = text;

  justCalculated = false;

  updateDisplay();


  setTimeout(
    () => compute(),
    300
  );
}


/* =========================================================
   CLOSE VOICE FUNCTIONS
========================================================= */

function closeVoiceFunctions(text) {

  const functions = [
    "sqrt(",
    "sin(",
    "cos(",
    "tan(",
    "log(",
    "ln("
  ];


  for (
    const fn of functions
  ) {

    if (
      text.includes(fn) &&
      !text.endsWith(")")
    ) {

      text += ")";
    }
  }


  return text;
}


/* =========================================================
   BASIC NUMBER WORD CONVERTER
========================================================= */

function convertNumberWords(text) {

  const numbers = {

    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,

    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,

    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90

  };


  Object.keys(numbers).forEach(
    word => {

      const regex =
        new RegExp(
          "\\b" +
          word +
          "\\b",
          "g"
        );

      text =
        text.replace(
          regex,
          String(numbers[word])
        );
    }
  );


  return text;
}


/* =========================================================
   SPEAK RESULT
========================================================= */

function speakResult(result) {

  const enabled =
    localStorage.getItem(
      "calculatorVoiceResult"
    ) === "true";


  if (
    !enabled ||
    !("speechSynthesis" in window)
  ) {

    return;
  }


  const speech =
    new SpeechSynthesisUtterance(
      "The answer is " +
      result
    );


  speech.rate = 0.9;

  speech.pitch = 1;


  window.speechSynthesis.cancel();

  window.speechSynthesis.speak(
    speech
  );
}


/* =========================================================
   KEYBOARD
========================================================= */

window.addEventListener(
  "keydown",
  event => {

    const key =
      event.key;


    if (
      key >= "0" &&
      key <= "9"
    ) {

      appendNumber(key);

      return;
    }


    if (
      key === "."
    ) {

      appendNumber(".");

      return;
    }


    if (
      ["+", "-", "*", "/"].includes(key)
    ) {

      const operator =
        key === "*"
          ? "×"
          : key === "/"
            ? "÷"
            : key;

      appendOperator(operator);

      return;
    }


    if (
      key === "(" ||
      key === ")"
    ) {

      appendParenthesis(key);

      return;
    }


    if (
      key === "^"
    ) {

      appendOperator("^");

      return;
    }


    if (
      key === "Enter" ||
      key === "="
    ) {

      compute();

      return;
    }


    if (
      key === "Backspace"
    ) {

      deleteNumber();

      return;
    }


    if (
      key === "Escape"
    ) {

      clearAll();
    }

  }
);


/* =========================================================
   LOAD SETTINGS
========================================================= */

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


  const savedVoice =
    localStorage.getItem(
      "calculatorVoiceResult"
    );


  themeSelect.value =
    savedTheme;


  numberColorSelect.value =
    savedNumberColor;


  vibrationToggle.checked =
    savedVibration !== "false";


  voiceResultToggle.checked =
    savedVoice === "true";


  applyTheme(savedTheme);

  applyNumberColor(
    savedNumberColor
  );
}


/* =========================================================
   START
========================================================= */

loadSettings();

updateDisplay();