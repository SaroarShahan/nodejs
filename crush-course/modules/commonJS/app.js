const {add, subtract, multiply, divide} = require('./math');

console.log("Addition: ", add(5, 3));          // Output: 8
console.log("Subtraction: ", subtract(5, 3));
console.log("Multiplication: ", multiply(5, 3));
try {
  console.log("Division: ", divide(5, 0));        // Throws an error
} catch (error) {
  console.error(error.message);
}
console.log("Division: ", divide(5, 2.5));