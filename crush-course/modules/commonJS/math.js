/**
 * Adds two numbers.
 */
const add = (a, b) => a + b;

/**
 * Subtracts the second number from the first.
 */
const subtract = (a, b) => a - b;

/**
 * Multiplies two numbers.
 */
const multiply = (a, b) => a * b;

/**
 * Divides the first number by the second.
 */
const divide = (a, b) => {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  
  return a / b;
};

module.exports = {
  add,
  subtract,
  multiply,
  divide,
};