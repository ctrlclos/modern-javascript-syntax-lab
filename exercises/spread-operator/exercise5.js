// ! Exercise 5: Spread Operator with Objects
// a. Duplicate the provided `anotherCar` object and spread its values into a
//    new variable named `myCar`.
//
// b. Change the `make` and `model` properties of the `myCar` object to new
//    values.
//
// c. Console log both objects and observe the results.

const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};

const myCar = { ...anotherCar };
myCar.make = 'Imaginary';
myCar.model = 'Car';

console.log(myCar);
console.log(anotherCar); // Original remains unchanged
