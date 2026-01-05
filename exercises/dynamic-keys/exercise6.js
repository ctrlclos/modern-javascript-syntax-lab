// ! Exercise 6: Dynamic Object Keys (Computed Property Names)
// a. Define a variable named `propertyName` and assign a string (like
//    'username', 'age', or 'email') to it.
//
// b. Create an object named `userProfile`.
//
// c. Use `propertyName` as a dynamic key in `userProfile`. Assign it a
//    relevant value.
//
// d. Console log the `userProfile` object to see the result.

const propertyName = 'userName';
const userProfile = {
  [propertyName]: 'carlos',
};

console.log(userProfile);
