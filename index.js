// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

class AgeCalculator {
  static currentYear = 2025;

  constructor(birthYear) {
    this._birthYear = birthYear;
  }

  get birthYear() {
    return this._birthYear;
  }

  set birthYear(newBirthYear) {
    this._birthYear = newBirthYear;
  }

  static calcAge(ageCalculatorInstance) {
    return AgeCalculator.currentYear - ageCalculatorInstance.birthYear;
  }
}

let myAgeCalculator = new AgeCalculator(1999);
console.log(`My birth year is: ${myAgeCalculator.birthYear}`);
console.log(`My age is: ${AgeCalculator.calcAge(myAgeCalculator)}`);

myAgeCalculator.birthYear = 2004;
console.log(`My new birth year is: ${myAgeCalculator.birthYear}`);
console.log(`My new age is: ${AgeCalculator.calcAge(myAgeCalculator)}`);
