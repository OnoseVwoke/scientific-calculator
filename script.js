/* =========================================================
   SCIENTIFIC CALCULATOR
   Calculator Engine + Voice + Undo + Themes + Vibration
========================================================= */

let expression = "";
let historyStack = [];
let justCalculated = false;

let vibrationEnabled =
  localStorage.getItem("vibration") !== "false";

let angleMode =
  localStorage.getItem("angleMode") || "DEG";


/* =========================================================
   ELEMENTS
========================================================= */

const resultDisplay =
  document.getElementById("result");

const expressionDisplay =
  document.getElementById("expression");

const voiceButton =
  document.getElementById("voiceButton");

const voiceStatus =
  document.getElementById("voiceStatus");

const voiceText =
  document.getElementById("voiceText");

const settingsButton =
  document.getElementById("settingsButton");

const settingsPanel =
  document.getElementById("settingsPanel");

const closeSettings =
  document.getElementById("closeSettings");

const vibrationToggle =
  document.getElementById("vibrationToggle");

const angleToggle =
  document.getElementById("angleToggle");

const modeLabel =
  document.getElementById("modeLabel");


/* =========================================================
   DISPLAY
========================================================= */

function updateDisplay() {

  expressionDisplay.textContent =
    expression
      .replace(/\*/g, "×")
      .replace(/\//g, "÷");

  resultDisplay.textContent =
    expression || "0";

  modeLabel.textContent = angleMode;
}


/* =========================================================
   VIBRATION
========================================================= */

function vibrate() {

  if (
    vibrationEnabled &&
    "vibrate" in navigator
  ) {
    navigator.vibrate(12);
  }
}


/* =========================================================
   SAVE STATE
========================================================= */

function saveState() {

  historyStack.push(expression);

  if (historyStack.length > 50) {
    historyStack.shift();
  }
}


/* =========================================================
   INPUT
========================================================= */

function appendValue(value) {

  saveState();

  if (justCalculated) {

    if (
      /[0-9.]/.test(value)
    ) {
      expression = "";
    }

    justCalculated = false;
  }

  expression += value;

  updateDisplay();
  vibrate();
}


/* =========================================================
   DELETE
========================================================= */

function deleteLast() {

  if (!expression) return;

  saveState();

  expression =
    expression.slice(0, -1);

  justCalculated = false;

  updateDisplay();

  vibrate();
}


/* =========================================================
   UNDO
========================================================= */

function undo() {

  if (!historyStack.length) return;

  expression =
    historyStack.pop() || "";

  justCalculated = false;

  updateDisplay();

  vibrate();
}


/* =========================================================
   CLEAR
========================================================= */

function clearCalculator() {

  saveState();

  expression = "";

  justCalculated = false;

  updateDisplay();

  vibrate();
}


/* =========================================================
   PARENTHESES
========================================================= */

function addParenthesis(value) {

  saveState();

  if (justCalculated) {
    expression = "";
    justCalculated = false;
  }

  expression += value;

  updateDisplay();

  vibrate();
}


/* =========================================================
   CONSTANTS
========================================================= */

function addConstant(value) {

  saveState();

  if (justCalculated) {
    expression = "";
    justCalculated = false;
  }

  if (value === "pi") {
    expression += "π";
  }

  if (value === "e") {
    expression += "e";
  }

  updateDisplay();

  vibrate();
}


/* =========================================================
   FUNCTIONS
========================================================= */

function addFunction(name) {

  saveState();

  if (justCalculated) {
    expression = "";
    justCalculated = false;
  }

  if (name === "sqrt") {
    expression += "sqrt(";
  }

  else if (name === "sin") {
    expression += "sin(";
  }

  else if (name === "cos") {
    expression += "cos(";
  }

  else if (name === "tan") {
    expression += "tan(";
  }

  else if (name === "log") {
    expression += "log(";
  }

  else if (name === "ln") {
    expression += "ln(";
  }

  else if (name === "exp") {
    expression += "exp(";
  }

  updateDisplay();

  vibrate();
}


/* =========================================================
   PERCENT
========================================================= */

function percentage() {

  if (!expression) return;

  saveState();

  expression += "%";

  updateDisplay();

  vibrate();
}


/* =========================================================
   SIGN
========================================================= */

function toggleSign() {

  if (!expression) return;

  saveState();

  expression =
    `(-1)*(${expression})`;

  updateDisplay();

  vibrate();
}


/* =========================================================
   FACTORIAL
========================================================= */

function factorialButton() {

  if (!expression) return;

  saveState();

  expression += "!";

  updateDisplay();

  vibrate();
}


/* =========================================================
   CALCULATOR ENGINE
========================================================= */

function factorial(n) {

  if (
    !Number.isFinite(n) ||
    n < 0 ||
    !Number.isInteger(n) ||
    n > 170
  ) {
    throw new Error("Invalid factorial");
  }

  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}


/* =========================================================
   TOKENIZER
========================================================= */

function tokenize(input) {

  input = input
    .replace(/π/g, "pi")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");

  const tokens = [];

  let i = 0;

  while (i < input.length) {

    const char = input[i];

    if (/[0-9.]/.test(char)) {

      let number = "";

      while (
        i < input.length &&
        /[0-9.eE+-]/.test(input[i])
      ) {

        if (
          (input[i] === "+" ||
           input[i] === "-") &&
          number &&
          !/[eE]$/.test(number)
        ) {
          break;
        }

        number += input[i];

        i++;
      }

      const parsed =
        Number(number);

      if (!Number.isFinite(parsed)) {
        throw new Error("Invalid number");
      }

      tokens.push({
        type: "number",
        value: parsed
      });

      continue;
    }


    if (/[a-zA-Z]/.test(char)) {

      let name = "";

      while (
        i < input.length &&
        /[a-zA-Z]/.test(input[i])
      ) {
        name += input[i];
        i++;
      }

      tokens.push({
        type: "name",
        value: name
      });

      continue;
    }


    if (
      "+-*/%^()!".includes(char)
    ) {

      tokens.push({
        type: "operator",
        value: char
      });

      i++;

      continue;
    }

    throw new Error("Invalid character");
  }

  return tokens;
}


/* =========================================================
   PARSER
========================================================= */

function calculateExpression(input) {

  const tokens =
    tokenize(input);

  let position = 0;


  function peek() {
    return tokens[position];
  }


  function consume() {
    return tokens[position++];
  }


  function parseExpression() {

    let value =
      parseTerm();

    while (
      peek() &&
      (peek().value === "+" ||
       peek().value === "-")
    ) {

      const operator =
        consume().value;

      const right =
        parseTerm();

      if (operator === "+") {
        value += right;
      } else {
        value -= right;
      }
    }

    return value;
  }


  function parseTerm() {

    let value =
      parsePower();

    while (
      peek() &&
      (peek().value === "*" ||
       peek().value === "/" ||
       peek().value === "%")
    ) {

      const operator =
        consume().value;

      const right =
        parsePower();

      if (operator === "*") {
        value *= right;
      }

      else if (operator === "/") {

        if (right === 0) {
          throw new Error("Cannot divide by zero");
        }

        value /= right;
      }

      else {
        value %= right;
      }
    }

    return value;
  }


  function parsePower() {

    let value =
      parseUnary();

    if (
      peek() &&
      peek().value === "^"
    ) {

      consume();

      const right =
        parsePower();

      value =
        Math.pow(value, right);
    }

    return value;
  }


  function parseUnary() {

    if (
      peek() &&
      peek().value === "+"
    ) {
      consume();
      return parseUnary();
    }

    if (
      peek() &&
      peek().value === "-"
    ) {
      consume();
      return -parseUnary();
    }

    return parsePostfix();
  }


  function parsePostfix() {

    let value =
      parsePrimary();

    while (
      peek() &&
      peek().value === "!"
    ) {

      consume();

      value =
        factorial(value);
    }

    return value;
  }


  function parsePrimary() {

    const token =
      peek();

    if (!token) {
      throw new Error("Incomplete expression");
    }


    if (token.type === "number") {

      consume();

      return token.value;
    }


    if (token.type === "name") {

      const name =
        consume().value.toLowerCase();


      if (name === "pi") {
        return Math.PI;
      }

      if (name === "e") {
        return Math.E;
      }


      if (
        !peek() ||
        peek().value !== "("
      ) {
        throw new Error("Invalid function");
      }

      consume();

      const value =
        parseExpression();


      if (
        !peek() ||
        peek().value !== ")"
      ) {
        throw new Error("Missing parenthesis");
      }

      consume();


      return applyFunction(
        name,
        value
      );
    }


    if (token.value === "(") {

      consume();

      const value =
        parseExpression();


      if (
        !peek() ||
        peek().value !== ")"
      ) {
        throw new Error("Missing parenthesis");
      }

      consume();

      return value;
    }


    throw new Error("Invalid expression");
  }


  const answer =
    parseExpression();


  if (position < tokens.length) {
    throw new Error("Invalid expression");
  }


  if (!Number.isFinite(answer)) {
    throw new Error("Invalid result");
  }


  return answer;
}


/* =========================================================
   FUNCTIONS
========================================================= */

function applyFunction(name, value) {

  const radians =
    angleMode === "DEG"
      ? value * Math.PI / 180
      : value;


  switch (name) {

    case "sin":
      return Math.sin(radians);

    case "cos":
      return Math.cos(radians);

    case "tan":
      return Math.tan(radians);

    case "sqrt":

      if (value < 0) {
        throw new Error("Invalid square root");
      }

      return Math.sqrt(value);

    case "log":

      if (value <= 0) {
        throw new Error("Invalid logarithm");
      }

      return Math.log10(value);

    case "ln":

      if (value <= 0) {
        throw new Error("Invalid logarithm");
      }

      return Math.log(value);

    case "exp":
      return Math.exp(value);

    default:
      throw new Error("Unknown function");
  }
}


/* =========================================================
   COMPUTE
========================================================= */

function compute() {

  if (!expression) return;

  saveState();

  try {

    let answer =
      calculateExpression(expression);

    answer =
      Number(
        answer.toPrecision(12)
      );

    expression =
      String(answer);

    justCalculated = true;

    updateDisplay();

    vibrate();

  }

  catch (error) {

    resultDisplay.textContent =
      "Error";

    expressionDisplay.textContent =
      error.message;
  }
}


/* =========================================================
   BUTTON EVENTS
========================================================= */

document
  .querySelectorAll(".keypad button")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const action =
          button.dataset.action;

        const value =
          button.dataset.value;


        if (action === "clear") {
          clearCalculator();
          return;
        }

        if (action === "undo") {
          undo();
          return;
        }

        if (action === "delete") {
          deleteLast();
          return;
        }

        if (action === "equals") {
          compute();
          return;
        }


        if (value) {
          appendValue(value);
        }

      }
    );
  });


document
  .querySelectorAll(".scientific-grid button")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const action =
          button.dataset.action;

        const value =
          button.dataset.value;


        if (action === "function") {
          addFunction(value);
        }

        if (action === "constant") {
          addConstant(value);
        }

      }
    );
  });


document
  .querySelectorAll(".function-grid button")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const action =
          button.dataset.action;


        if (action === "parenthesis") {
          addParenthesis(
            button.dataset.value
          );
        }

        if (action === "percent") {
          percentage();
        }

        if (action === "factorial") {
          factorialButton();
        }

        if (action === "sign") {
          toggleSign();
        }

      }
    );
  });


/* =========================================================
   KEYBOARD
========================================================= */

window.addEventListener(
  "keydown",
  event => {

    const key = event.key;


    if (
      /^[0-9.]$/.test(key)
    ) {
      appendValue(key);
      return;
    }


    if (
      ["+", "-", "*", "/",
       "(", ")", "%", "^"].includes(key)
    ) {
      appendValue(key);
      return;
    }


    if (key === "Enter" || key === "=") {
      event.preventDefault();
      compute();
      return;
    }


    if (key === "Backspace") {
      deleteLast();
      return;
    }


    if (key === "Escape") {
      clearCalculator();
    }
  }
);


/* =========================================================
   SETTINGS
========================================================= */

settingsButton.addEventListener(
  "click",
  () => {
    settingsPanel.classList.remove("hidden");
  }
);


closeSettings.addEventListener(
  "click",
  () => {
    settingsPanel.classList.add("hidden");
  }
);


settingsPanel.addEventListener(
  "click",
  event => {

    if (
      event.target === settingsPanel
    ) {
      settingsPanel.classList.add("hidden");
    }
  }
);


/* =========================================================
   VIBRATION SETTING
========================================================= */

vibrationToggle.checked =
  vibrationEnabled;


vibrationToggle.addEventListener(
  "change",
  () => {

    vibrationEnabled =
      vibrationToggle.checked;

    localStorage.setItem(
      "vibration",
      vibrationEnabled
    );
  }
);


/* =========================================================
   ANGLE MODE
========================================================= */

function updateAngleMode() {

  angleToggle.textContent =
    angleMode;

  modeLabel.textContent =
    angleMode;

  localStorage.setItem(
    "angleMode",
    angleMode
  );
}


angleToggle.addEventListener(
  "click",
  () => {

    angleMode =
      angleMode === "DEG"
        ? "RAD"
        : "DEG";

    updateAngleMode();

    vibrate();
  }
);

updateAngleMode();


/* =========================================================
   THEMES
========================================================= */

const savedTheme =
  localStorage.getItem("theme") ||
  "midnight";

document.body.dataset.theme =
  savedTheme;


document
  .querySelectorAll(".theme-option")
  .forEach(button => {

    if (
      button.dataset.theme ===
      savedTheme
    ) {
      button.classList.add("active");
    }


    button.addEventListener(
      "click",
      () => {

        const theme =
          button.dataset.theme;

        document.body.dataset.theme =
          theme;

        localStorage.setItem(
          "theme",
          theme
        );


        document
          .querySelectorAll(
            ".theme-option"
          )
          .forEach(item => {
            item.classList.remove("active");
          });


        button.classList.add("active");

        vibrate();
      }
    );
  });


/* =========================================================
   NUMBER COLORS
========================================================= */

const savedNumberColor =
  localStorage.getItem(
    "numberColor"
  ) || "white";

document.body.dataset.numberColor =
  savedNumberColor;


document
  .querySelectorAll(
    "[data-number-color]"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const color =
          button.dataset.numberColor;

        document.body.dataset.numberColor =
          color;

        localStorage.setItem(
          "numberColor",
          color
        );

        vibrate();
      }
    );
  });


/* =========================================================
   VOICE RECOGNITION
========================================================= */

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;

let isListening = false;


if (SpeechRecognition) {

  recognition =
    new SpeechRecognition();

  recognition.lang = "en-US";

  recognition.continuous = false;

  recognition.interimResults = false;

  recognition.maxAlternatives = 3;


  recognition.onstart = () => {

    isListening = true;

    voiceStatus.classList.remove(
      "hidden"
    );

    voiceText.textContent =
      "Listening...";

    voiceButton.textContent =
      "🔴";
  };


  recognition.onresult = event => {

    const transcript =
      event.results[0][0].transcript;

    voiceText.textContent =
      transcript;

    processVoiceCommand(
      transcript
    );
  };


  recognition.onerror = event => {

    console.log(
      "Voice error:",
      event.error
    );

    voiceText.textContent =
      "I couldn't understand that.";

    setTimeout(
      hideVoiceStatus,
      1800
    );
  };


  recognition.onend = () => {

    isListening = false;

    voiceButton.textContent =
      "🎤";

    setTimeout(
      hideVoiceStatus,
      1800
    );
  };

}


/* =========================================================
   VOICE BUTTON
========================================================= */

voiceButton.addEventListener(
  "click",
  () => {

    if (!recognition) {

      alert(
        "Voice commands are not supported by this browser."
      );

      return;
    }


    vibrate();


    if (isListening) {

      recognition.stop();

      return;
    }


    try {
      recognition.start();
    }

    catch (error) {
      console.log(error);
    }

  }
);


function hideVoiceStatus() {

  voiceStatus.classList.add(
    "hidden"
  );
}


/* =========================================================
   NATURAL LANGUAGE VOICE PROCESSOR
========================================================= */

function processVoiceCommand(text) {

  let command =
    text
      .toLowerCase()
      .trim();


  /*
    Remove conversational phrases
  */

  command =
    command.replace(
      /^(what is|what's|calculate|compute|please calculate|please compute|can you calculate|tell me|find)\s+/,
      ""
    );


  /*
    Convert common words
  */

  command =
    command
      .replace(/\bmultiplied by\b/g, "*")
      .replace(/\btimes\b/g, "*")
      .replace(/\bx\b/g, "*")
      .replace(/\bdivided by\b/g, "/")
      .replace(/\bdivide by\b/g, "/")
      .replace(/\bover\b/g, "/")
      .replace(/\bplus\b/g, "+")
      .replace(/\badd\b/g, "+")
      .replace(/\bminus\b/g, "-")
      .replace(/\bsubtract\b/g, "-")
      .replace(/\btake away\b/g, "-")
      .replace(/\bmodulo\b/g, "%")
      .replace(/\bmod\b/g, "%")
      .replace(/\bpercent\b/g, "%");


  /*
    Parentheses
  */

  command =
    command
      .replace(
        /\b(open|left)\s+(parenthesis|bracket)\b/g,
        "("
      )
      .replace(
        /\b(close|right)\s+(parenthesis|bracket)\b/g,
        ")"
      );


  /*
    Scientific functions
  */

  command =
    command
      .replace(
        /\bsquare root of\b/g,
        "sqrt"
      )
      .replace(
        /\bsquare root\b/g,
        "sqrt"
      )
      .replace(
        /\bsine of\b/g,
        "sin"
      )
      .replace(
        /\bcosine of\b/g,
        "cos"
      )
      .replace(
        /\btangent of\b/g,
        "tan"
      )
      .replace(
        /\blogarithm of\b/g,
        "log"
      )
      .replace(
        /\bnatural log of\b/g,
        "ln"
      )
      .replace(
        /\bsquare of\b/g,
        "^2"
      );


  /*
    Constants
  */

  command =
    command
      .replace(/\bpi\b/g, "π")
      .replace(/\bpie\b/g, "π");


  /*
    Spoken digits
  */

  command =
    replaceSpokenNumbers(command);


  /*
    Clean words
  */

  command =
    command
      .replace(/\bdegrees?\b/g, "")
      .replace(/\bplease\b/g, "")
      .replace(/\banswer\b/g, "")
      .replace(/\bis\b/g, "")
      .replace(/\bof\b/g, "")
      .replace(/\s+/g, "");


  /*
    Fix function calls
  */

  command =
    command
      .replace(
        /sqrt([0-9.]+)/g,
        "sqrt($1)"
      )
      .replace(
        /sin([0-9.]+)/g,
        "sin($1)"
      )
      .replace(
        /cos([0-9.]+)/g,
        "cos($1)"
      )
      .replace(
        /tan([0-9.]+)/g,
        "tan($1)"
      )
      .replace(
        /log([0-9.]+)/g,
        "log($1)"
      )
      .replace(
        /ln([0-9.]+)/g,
        "ln($1)"
      );


  /*
    Special natural-language percentage
  */

  const percentageMatch =
    text.match(
      /(\d+(?:\.\d+)?)\s*percent\s*of\s*(\d+(?:\.\d+)?)/i
    );


  if (percentageMatch) {

    command =
      `(${percentageMatch[1]}/100)*${percentageMatch[2]}`;
  }


  /*
    If command contains numbers/operators
  */

  if (
    /[0-9πe()+\-*/%.^]/.test(command)
  ) {

    saveState();

    expression =
      command;

    justCalculated = false;

    updateDisplay();

    setTimeout(
      compute,
      80
    );

    return;
  }


  voiceText.textContent =
    "Try saying: 25 plus 17";
}


/* =========================================================
   SPOKEN NUMBER CONVERSION
========================================================= */

function replaceSpokenNumbers(text) {

  const numbers = {

    zero: "0",
    one: "1",
    two: "2",
    three: "3",
    four: "4",
    five: "5",
    six: "6",
    seven: "7",
    eight: "8",
    nine: "9",
    ten: "10",
    eleven: "11",
    twelve: "12",
    thirteen: "13",
    fourteen: "14",
    fifteen: "15",
    sixteen: "16",
    seventeen: "17",
    eighteen: "18",
    nineteen: "19",
    twenty: "20",
    thirty: "30",
    forty: "40",
    fifty: "50",
    sixty: "60",
    seventy: "70",
    eighty: "80",
    ninety: "90",
    hundred: "100",
    thousand: "1000"
  };


  Object.keys(numbers)
    .sort(
      (a, b) =>
        b.length - a.length
    )
    .forEach(word => {

      const regex =
        new RegExp(
          `\\b${word}\\b`,
          "g"
        );

      text =
        text.replace(
          regex,
          numbers[word]
        );
    });


  return text;
}


/* =========================================================
   INITIAL DISPLAY
========================================================= */

updateDisplay();