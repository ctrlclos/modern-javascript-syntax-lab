// Modern JavaScript Syntax Exercises
// Importing and running all the exercises

async function runExercises() {
  // Exercise 1: Array Map Method
  console.log('\n=== Exercise 1: Array Map Method ===');
  await import('./exercises/array-methods/exercise1.js');

  // Exercise 2: Array Destructuring
  console.log('\n=== Exercise 2: Array Destructuring ===');
  await import('./exercises/destructuring/exercise2.js');

  // Exercise 3: Object Destructuring
  console.log('\n=== Exercise 3: Object Destructuring ===');
  await import('./exercises/destructuring/exercise3.js');

  // Exercise 4: Spread Operator with Arrays
  console.log('\n=== Exercise 4: Spread Operator with Arrays ===');
  await import('./exercises/spread-operator/exercise4.js');

  // Exercise 5: Spread Operator with Objects
  console.log('\n=== Exercise 5: Spread Operator with Objects ===');
  await import('./exercises/spread-operator/exercise5.js');

  // Exercise 6: Dynamic Object Keys
  console.log('\n=== Exercise 6: Dynamic Object Keys ===');
  await import('./exercises/dynamic-keys/exercise6.js');

  // Exercise 7: Import and Export
  console.log('\n=== Exercise 7: Import and Export ===');
  await import('./import-exports/importingFile.js');

  // Exercise 8: Default Function Parameters
  console.log('\n=== Exercise 8: Default Function Parameters ===');
  await import('./exercises/default-parameters/exercise8.js');

  // Exercise 9: Ternary Operators and Boolean Gates
  console.log('\n=== Exercise 9: Ternary Operators and Boolean Gates ===');
  await import('./exercises/ternary-and-boolean-gates/exercise9.js');

  // Exercise 10: Logical OR Operator
  console.log('\n=== Exercise 10: Logical OR Operator ===');
  await import('./exercises/logical-operators/exercise10.js');

  // Exercise 11: Optional Chaining
  console.log('\n=== Exercise 11: Optional Chaining ===');
  await import('./exercises/optional-chaining/exercise11.js');
}
// import() statements are asynchronous,
// each import needs to wait to complete before moving to the next one
runExercises();
