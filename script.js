let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');

function updateDisplay() {
  currentDisplay.innerText = currentOperand;
  if (operation != null) {
    previousDisplay.innerText = `${previousOperand} ${operation}`;
  } else {
    previousDisplay.innerText = '';
  }
}

function appendNumber(number) {
  if (number === '.' && currentOperand.includes('.')) return;

  if (shouldResetScreen) {
    currentOperand = number === '.' ? '0.' : number;
    shouldResetScreen = false;
    updateDisplay();
    return;
  }

  if (currentOperand === '0' && number !== '.') {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
  updateDisplay();
}

function appendConst(constant) {
  if (constant === 'π') currentOperand = Math.PI.toString();
  if (constant === 'e') currentOperand = Math.E.toString();
  shouldResetScreen = true;
  updateDisplay();
}

function scientificOp(type) {
  let value = parseFloat(currentOperand);
  if (isNaN(value)) return;

  switch (type) {
    case 'sin':
      value = Math.sin(value * (Math.PI / 180));
      break;
    case 'cos':
      value = Math.cos(value * (Math.PI / 180));
      break;
    case 'tan':
      value = Math.tan(value * (Math.PI / 180));
      break;
    case 'sqrt':
      if (value < 0) return alert("Invalid Input");
      value = Math.sqrt(value);
      break;
    case 'pow2':
      value = Math.pow(value, 2);
      break;
    case 'log':
      value = Math.log10(value);
      break;
    case 'ln':
      value = Math.log(value);
      break;
    case 'exp':
      value = Math.exp(value);
      break;
  }

  currentOperand = value.toString();
  shouldResetScreen = true;
  updateDisplay();
}

function chooseOperator(op) {
  if (currentOperand === '') return;
  if (previousOperand !== '') {
    compute();
  }

  shouldResetScreen = false;
  operation = op;
  previousOperand = currentOperand;
  currentOperand = '';
  updateDisplay();
}

function compute() {
  let computation;
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);

  if (isNaN(prev) || isNaN(current)) return;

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
      if (current === 0) return alert("Cannot divide by zero");
      computation = prev / current;
      break;
    default:
      return;
  }

  currentOperand = computation.toString();
  operation = undefined;
  previousOperand = '';
  shouldResetScreen = true;
  updateDisplay();
}

function clearAll() {
  currentOperand = '0';
  previousOperand = '';
  operation = undefined;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteNumber() {
  if (shouldResetScreen) return;
  if (currentOperand === '0') return;
  currentOperand = currentOperand.slice(0, -1);
  if (currentOperand === '') currentOperand = '0';
  updateDisplay();
}

// Keyboard listener
window.addEventListener('keydown', e => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.') appendNumber(e.key);
  if (e.key === '+') chooseOperator('+');
  if (e.key === '-') chooseOperator('-');
  if (e.key === '*') chooseOperator('×');
  if (e.key === '/') chooseOperator('÷');
  if (e.key === 'Enter' || e.key === '=') compute();
  if (e.key === 'Backspace') deleteNumber();
  if (e.key === 'Escape') clearAll();
});

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/scientific-calculator/sw.js', { scope: '/scientific-calculator/' })
      .then(reg => console.log('SW Registered successfully:', reg))
      .catch(err => console.log('SW Registration failed:', err));
  });
}