// Get the screen (input box where numbers/results are shown)
const display = document.getElementById("display");

// Get all the calculator buttons using their ID
const buttons = {
  0: document.getElementById("button0"),
  1: document.getElementById("button1"),
  2: document.getElementById("button2"),
  3: document.getElementById("button3"),
  4: document.getElementById("button4"),
  5: document.getElementById("button5"),
  6: document.getElementById("button6"),
  7: document.getElementById("button7"),
  8: document.getElementById("button8"),
  9: document.getElementById("button9"),
  "+": document.getElementById("buttonAdd"),
  "-": document.getElementById("buttonMinus"),
  "*": document.getElementById("buttonMultiply"),
  "/": document.getElementById("buttonDivide"),
  "%": document.getElementById("buttonPercent"),
  "=": document.getElementById("buttonEqual"),
  AC: document.getElementById("buttonClear"),
  CE: document.getElementById("buttonDelete"),
  ".": document.getElementById("buttonDot"),
};

// These variables store the values used in the calculation
let currentInput = ""; // The number currently being typed
let operator = ""; // The math symbol (+, -, *, /, %)
let previousInput = ""; // The number typed before the operator

// Function to show text on the calculator screen
function updateDisplay(value) {
  display.value = value || "0"; // If there's no value, show 0
}

// Function to handle number buttons (0–9)
function handleNumber(num) {
  // Only allow up to 12 digits
  if (currentInput.length < 12) {
    currentInput += num; // Add digit to the current number
    updateDisplay(currentInput); // Show it on the screen
  }
}

// Function to handle operator buttons (+, -, etc.)
function handleOperator(op) {
  // If nothing is entered yet, stop here
  if (currentInput === "" && previousInput === "") return;

  // If both numbers are entered, calculate first
  if (previousInput && currentInput) {
    calculate();
  }

  operator = op; // Save the selected operator
  previousInput = currentInput; // Move current number to previous
  currentInput = ""; // Clear current number for next input
}

// Function to do the actual calculation
function calculate() {
  let result;
  const prev = parseFloat(previousInput); // Convert previous to number
  const curr = parseFloat(currentInput); // Convert current to number

  // Choose the correct operation
  switch (operator) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "*":
      result = prev * curr;
      break;
    case "/":
      result = curr === 0 ? "Err" : prev / curr;
      break; // Don't divide by 0
    case "%":
      result = prev % curr;
      break;
    default:
      return; // If no valid operator, do nothing
  }

  updateDisplay(result); // Show the result
  currentInput = result.toString(); // Save result as new input
  previousInput = ""; // Clear old input
  operator = ""; // Clear operator
}

// This part connects all buttons to their actions
Object.entries(buttons).forEach(([key, btn]) => {
  if (!btn) return; // Skip if button not found

  btn.addEventListener("click", () => {
    // If the key is a number (like 1, 2, 3...)
    if (!isNaN(key)) {
      handleNumber(key);
    }

    // If equals sign (=) is clicked
    else if (key === "=") {
      calculate();
    }

    // If "AC" (All Clear) is clicked
    else if (key === "AC") {
      currentInput = "";
      previousInput = "";
      operator = "";
      updateDisplay(""); // Clear screen
    }

    // If "DEL" (Delete last digit) is clicked
    else if (key === "CE") {
      currentInput = currentInput.slice(0, -1); // Remove last character
      updateDisplay(currentInput);
    }

    // If decimal point (.) is clicked
    else if (key === ".") {
      // Only allow one dot in the number
      if (!currentInput.includes(".")) {
        currentInput += ".";
        updateDisplay(currentInput);
      }
    }

    // If an operator (+, -, *, /, %) is clicked
    else {
      handleOperator(key);
    }
  });
});
