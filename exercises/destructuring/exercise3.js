// ! Exercise 3: Object Destructuring
// a. Given the provided `car` object, use destructuring to create two
//    variables: `make` and `model` that will hold the respective values.
//
// b. Console log the `make` and `model` variables.

const car = {
  make: 'Audi',
  model: 'Q5',
};

const { make, model } = car;

console.log(make);
console.log(model);
