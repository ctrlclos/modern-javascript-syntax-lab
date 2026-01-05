// ! Exercise 9: Ternary Operators and Boolean Logic Gates
// a. Convert the following `if...else` statement into a ternary:
//
//    if (pizza === 'tasty') {
//      console.log('yum');
//    } else {
//      console.log('yuck');
//    }

const pizza = 'tasty';

const rating = pizza === 'tasty' ? 'yum' : 'yuck';
console.log(rating);

// === BOOLEAN GATES REVIEW ===

// && (AND operator) - returns first falsy value or last value if all truthy
let result = false && 'foo';
console.log(result); // Prints: false

result = 'hello' && '';
console.log(result); // Prints: ''

result = 'foo' && 'bar';
console.log(result); // Prints: 'bar'

// || (OR operator) - returns first truthy value or last value if all falsy
result = '' || 'foo';
console.log(result); // Prints: 'foo'

result = 2 || 0;
console.log(result); // Prints: 2

result = '' || 0;
console.log(result); // Prints: 0

// Mixed examples
let myVar;
console.log(myVar); // undefined
const result1 = 'bar' && 'foo'; // 'foo'
const result2 = false || 243; // 243
const result3 = 42 && false; // false
const result4 = myVar || 3000; // 3000

console.log('result1:', result1);
console.log('result2:', result2);
console.log('result3:', result3);
console.log('result4:', result4);
