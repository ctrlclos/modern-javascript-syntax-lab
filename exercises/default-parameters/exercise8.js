// ! Exercise 8: Default Function Parameters
// a. Create a function with two parameters, `noun` and `adjective`.
//
// b. Give `noun` a default value of "cat" and `adjective` a default value of
//    "orange".
//
// c. The function should log a sentence 'The cat is orange.' by default, but
//    should substitute the appropriate parameters when it is supplied with
//    arguments.

function logNounAndAjectiveInfo(noun = 'cat', adjective = 'orange') {
  const characterNames = ['Garfield', 'Puss in Boots'];
  const selectedCharacter =
    characterNames[Math.floor(Math.random() * characterNames.length)];

  if (noun === 'cat' && adjective === 'orange') {
    return `The ${noun} is ${adjective} and their name is ${selectedCharacter}`;
  } else {
    return `The ${noun} is ${adjective}`;
  }
}

console.log(logNounAndAjectiveInfo('dog', 'brown'));
console.log(logNounAndAjectiveInfo());
