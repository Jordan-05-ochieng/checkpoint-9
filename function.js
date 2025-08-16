**
 * =========================================================================
 * STRING MANIPULATION FUNCTIONS
 * =========================================================================
 */

/**
 * Reverses a given string.
 * @param {string} str The string to be reversed.
 * @returns {string} The reversed string.
 */
function reverseString(str) {
  // Check if the input is a string and not empty
  if (typeof str !== 'string' || str.length === 0) {
    return "Invalid input";
  }
  // Split the string into an array of characters, reverse the array,
  // and then join the characters back into a string.
  return str.split('').reverse().join('');
}

// Example usage:
const originalString = "hello world";
console.log(`Original string: "${originalString}"`);
console.log(`Reversed string: "${reverseString(originalString)}"`); // Output: "dlrow olleh"


/**
 * Counts the number of characters in a string.
 * @param {string} str The string to count characters in.
 * @returns {number} The number of characters in the string.
 */
function countCharacters(str) {
  // Check if the input is a string. If not, return 0 or handle the error.
  if (typeof str !== 'string') {
    return 0;
  }
  // The built-in .length property returns the number of characters.
  return str.length;
}

// Example usage:
const sentence = "The quick brown fox jumps over the lazy dog.";
console.log(`Sentence: "${sentence}"`);
console.log(`Character count: ${countCharacters(sentence)}`); // Output: 44


/**
 * Capitalizes the first letter of each word in a sentence.
 * @param {string} str The sentence to capitalize.
 * @returns {string} The sentence with the first letter of each word capitalized.
 */
function capitalizeWords(str) {
  // Split the string by spaces to get an array of words.
  return str.split(' ').map(word => {
    // If the word is empty (e.g., from multiple spaces), return it as is.
    if (word.length === 0) {
      return '';
    }
    // Capitalize the first letter and concatenate it with the rest of the word.
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }).join(' '); // Join the words back into a single string with spaces.
}

// Example usage:
const lowercaseSentence = "this is a test sentence.";
console.log(`Original: "${lowercaseSentence}"`);
console.log(`Capitalized: "${capitalizeWords(lowercaseSentence)}"`); // Output: "This Is A Test Sentence."


/**
 * =========================================================================
 * ARRAY FUNCTIONS
 * =========================================================================
 */

/**
 * Finds the maximum value in an array of numbers.
 * @param {number[]} arr The array of numbers.
 * @returns {number} The maximum value.
 */
function findMax(arr) {
  // Check for an empty array to prevent errors.
  if (!Array.isArray(arr) || arr.length === 0) {
    return undefined; // Or throw an error
  }
  // Use the spread operator (...) with Math.max to find the maximum value.
  return Math.max(...arr);

  /* Alternative using a loop:
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
  */
}


/**
 * Finds the minimum value in an array of numbers.
 * @param {number[]} arr The array of numbers.
 * @returns {number} The minimum value.
 */
function findMin(arr) {
  // Check for an empty array.
  if (!Array.isArray(arr) || arr.length === 0) {
    return undefined;
  }
  // Use the spread operator (...) with Math.min to find the minimum value.
  return Math.min(...arr);
}

// Example usage for min/max:
const numbers = [5, 2, 9, 1, 7];
console.log(`Numbers array: [${numbers}]`);
console.log(`Maximum value: ${findMax(numbers)}`); // Output: 9
console.log(`Minimum value: ${findMin(numbers)}`); // Output: 1


/**
 * Calculates the sum of all elements in an array of numbers.
 * @param {number[]} arr The array of numbers.
 * @returns {number} The sum of all elements.
 */
function sumArray(arr) {
  if (!Array.isArray(arr)) {
    return 0;
  }
  // The reduce method iterates through an array and returns a single value.
  // We start with an initial value of 0.
  return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

  /* Alternative using a loop:
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
  */
}

// Example usage:
const sumNumbers = [10, 20, 30, 40];
console.log(`Sum of [${sumNumbers}]: ${sumArray(sumNumbers)}`); // Output: 100


/**
 * Filters out elements from an array based on a given condition.
 * @param {any[]} arr The array to filter.
 * @param {function} condition The function to use for filtering. It should return true to keep an element.
 * @returns {any[]} A new array containing only the elements that passed the condition.
 */
function filterArray(arr, condition) {
  if (!Array.isArray(arr) || typeof condition !== 'function') {
    return [];
  }
  // The filter method creates a new array with all elements that pass the test
  // implemented by the provided function.
  return arr.filter(condition);
}

// Example usage:
const mixedArray = [1, 'apple', 2, 'banana', 3, 'cherry', 4];
// Define a condition function to check if an element is a number
const isNumber = element => typeof element === 'number';
const numbersOnly = filterArray(mixedArray, isNumber);
console.log(`Original array: [${mixedArray}]`);
console.log(`Filtered (numbers only): [${numbersOnly}]`); // Output: [1, 2, 3, 4]



 * Calculates the factorial of a given number.
 * @param {number} n The number to calculate the factorial of. Must be a non-negative integer.
 * @returns {number|string} The factorial of the number, or an error message for invalid input.
 */
function factorial(n) {
  // Handle edge cases for invalid input.
  if (n < 0) {
    return "Factorial is not defined for negative numbers.";
  }
  if (n === 0) {
    return 1;
  }
  
  let result = 1;
  // Multiply all integers from 1 up to n.
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Example usage:
console.log(`Factorial of 5: ${factorial(5)}`); // Output: 120
console.log(`Factorial of 0: ${factorial(0)}`); // Output: 1
console.log(`Factorial of -1: ${factorial(-1)}`); // Output: "Factorial is not defined for negative numbers."


/**
 * Checks if a number is a prime number.
 * @param {number} num The number to check.
 * @returns {boolean} True if the number is prime, false otherwise.
 */
function isPrime(num) {
  // Prime numbers are greater than 1.
  if (num <= 1) {
    return false;
  }
  // Check for divisibility from 2 up to the square root of the number.
  // We only need to check up to the square root because if a number has a divisor
  // larger than its square root, it must also have a divisor smaller than it.
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false; // Found a divisor, so it's not prime.
    }
  }
  // If no divisors were found, the number is prime.
  return true;
}

// Example usage:
console.log(`Is 7 a prime number? ${isPrime(7)}`);   // Output: true
console.log(`Is 10 a prime number? ${isPrime(10)}`); // Output: false


/**
 * Generates the Fibonacci sequence up to a given number of terms.
 * The Fibonacci sequence is a series where the next number is the sum
 * of the previous two. It starts with 0 and 1.
 * @param {number} n The number of terms to generate.
 * @returns {number[]} An array containing the Fibonacci sequence.
 */
function fibonacci(n) {
  // Handle invalid input
  if (n <= 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }

  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    // Add the sum of the last two elements to the end of the array.
    const nextNumber = sequence[i - 1] + sequence[i - 2];
    sequence.push(nextNumber);
  }
  return sequence;
}

// Example usage:
const terms = 10;
console.log(`Fibonacci sequence up to ${terms} terms: [${fibonacci(terms)}]`);
// Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
