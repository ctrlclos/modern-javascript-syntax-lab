// ! Exercise 11: Optional Chaining Operator
// a. Use optional chaining in a console.log so that a console log of
//    `adventurer.cat.age` returns `undefined` instead of an error.

const adventurer = {
  name: 'Alice',
};

// Without optional chaining, this would throw an error:
// console.log(adventurer.cat.name);
// TypeError: Cannot read properties of undefined (reading 'name')

// With optional chaining, it safely returns undefined:
let dog = adventurer.dog?.name;
console.log(dog); // undefined

// Using optional chaining with the requested property:
console.log(adventurer.cat?.age); // undefined
