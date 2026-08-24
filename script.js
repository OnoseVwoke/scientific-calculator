let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');


// ===============================
// DISPLAY
// ===============================

function updateDisplay() {
  currentDisplay.innerText = currentOperand;

  if (operation !== undefined) {
    previousDisplay.innerText = `${previousOperand} ${operation}`;
  } else {
    previousDisplay.innerText = '';
  }
}


// ===============================
// NUMBER INPUT
// ===============================

function appendNumber(number) {
  // Prevent multiple decimal points
  if (number === '.' && currentOperand.includes('.')) {
    return;
  }

  // Start a new number after an operation
  if (shouldResetScreen) {
    currentOperand = number === '.' ? '0.' : number;
    shouldResetScreen = false;
    updateDisplay();
    return;
  }

  // Prevent leading zero
  if (currentOperand === '0' && number !== '.') {
    currentOperand = number;
  } else {
    currentOperand += number;
  }

  updateDisplay();
}


// ===============================
// CONSTANTS
// ===============================

function appendConst(constant) {
  if (constant === 'π') {
    currentOperand = Math.PI.toString();
  }

  if (constant === 'e') {
    currentOperand = Math.E.toString();
  }

  shouldResetScreen = true;
  updateDisplay();
}


// ===============================
// SCIENTIFIC FUNCTIONS
// ===============================

function scientificOp(type) {
  let value = parseFloat(currentOperand);

  if (isNaN(value)) {
    return;
  }

  switch (type) {

    case 'sin':
      // Degrees
      value = Math.sin(value * (Math.PI / 180));
      break;

    case 'cos':
      // Degrees
      value = Math.cos(value * (Math.PI / 180));
      break;

    case 'tan':
      // Degrees
      value = Math.tan(value * (Math.PI / 180));
      break;

    case 'sqrt':
      if (value < 0) {
        alert('Invalid input: square root of a negative number.');
        return;
      }

      value = Math.sqrt(value);
      break;

    case 'pow2':
      value = Math.pow(value, 2);
      break;

    case 'log':
      if (value <= 0) {
        alert('Invalid input: log requires a number greater than 0.');
        return;
      }

      value = Math.log10(value);
      break;

    case 'ln':
      if (value <= 0) {
        alert('Invalid input: ln requires a number greater than 0.');
        return;
      }

      value = Math.log(value);
      break;

    case 'exp':
      value = Math.exp(value);
      break;

    default:
      return;
  }

  // Avoid displaying unnecessary floating-point artifacts
  currentOperand = formatResult(value);

  shouldResetScreen = true;

  updateDisplay();
}


// ===============================
// OPERATORS
// ===============================

function chooseOperator(op) {
  if (currentOperand === '') {
    return;
  }

  // If an operation already exists,
  // calculate it first.
  if (previousOperand !== '' && operation !== undefined) {
    compute();
  }

  previousOperand = currentOperand;
  operation = op;
  currentOperand = '';
  shouldResetScreen = false;

  updateDisplay();
}


// ===============================
// CALCULATE RESULT
// ===============================

function compute() {
  if (operation === undefined) {
    return;
  }

  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);

  if (isNaN(prev) || isNaN(current)) {
    return;
  }

  let computation;

  switch (operation) {

    case '+':
      computation = prev + current;
      break;

    case '-':
      computation = prev - current;
      break;

    case '×':
      computation = prev * current;
      break;

    case '÷':
      if (current === 0) {
        alert('Cannot divide by zero.');
        return;
      }

      computation = prev / current;
      break;

    default:
      return;
  }

  currentOperand = formatResult(computation);

  previousOperand = '';
  operation = undefined;
  shouldResetScreen = true;

  updateDisplay();
}


// ===============================
// FORMAT RESULTS
// ===============================

function formatResult(value) {
  if (!Number.isFinite(value)) {
    return 'Error';
  }

  // Prevent long floating-point results
  if (Math.abs(value) >= 1e12 || (Math.abs(value) > 0 && Math.abs(value) < 1e-9)) {
    return value.toExponential(10);
  }

  return parseFloat(value.toPrecision(12)).toString();
}


// ===============================
// CLEAR
// ===============================

function clearAll() {
  currentOperand = '0';
  previousOperand = '';
  operation = undefined;
  shouldResetScreen = false;

  updateDisplay();
}


// ===============================
// DELETE
// ===============================

function deleteNumber() {
  if (shouldResetScreen) {
    return;
  }

  if (currentOperand === '0') {
    return;
  }

  currentOperand = currentOperand.slice(0, -1);

  if (currentOperand === '' || currentOperand === '-') {
    currentOperand = '0';
  }

  updateDisplay();
}


// ===============================
// KEYBOARD SUPPORT
// ===============================

window.addEventListener('keydown', event => {

  const key = event.key;

  // Numbers and decimal
  if ((key >= '0' && key <= '9') || key === '.') {
    event.preventDefault();
    appendNumber(key);
    return;
  }

  // Operators
  if (key === '+') {
    event.preventDefault();
    chooseOperator('+');
    return;
  }

  if (key === '-') {
    event.preventDefault();
    chooseOperator('-');
    return;
  }

  if (key === '*') {
    event.preventDefault();
    chooseOperator('×');
    return;
  }

  if (key === '/') {
    event.preventDefault();
    chooseOperator('÷');
    return;
  }

  // Calculate
  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    compute();
    return;
  }

  // Delete
  if (key === 'Backspace') {
    event.preventDefault();
    deleteNumber();
    return;
  }

  // Clear
  if (key === 'Escape' || key === 'Delete') {
    event.preventDefault();
    clearAll();
  }
});


// ===============================
// INITIALIZE DISPLAY
// ===============================

updateDisplay();