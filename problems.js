// 1.
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2.
function sumArray(numbers) {
  return numbers.reduce((acc, currentValue) => acc + currentValue, 0);
}

const myArray = [10, 20, 30, 40];
console.log("The sum of [10, 20, 30, 40] is:", sumArray(myArray));

// 3.
function findLargestNumber(numbers) {
  return Math.max(...numbers);
}

const anotherArray = [5, 12, 9, 3, 15, 8];
console.log("The largest number in [5, 12, 9, 3, 15, 8] is:", findLargestNumber(anotherArray));

// 4.
function checkEvenOrOdd(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

console.log("Is 7 even or odd?", checkEvenOrOdd(7));
console.log("Is 10 even or odd?", checkEvenOrOdd(10));

// 5.
function reverseString(str) {
  return str.split('').reverse().join('');
}

const myString = "hello";
console.log("The reverse of 'hello' is:", reverseString(myString));

// 6.
const a = [1, 2];
const b = [3, 4];
const c = [...a, ...b];

console.log("Merged array [1, 2] and [3, 4] is:", c);

// 7.
const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(number => number % 2 === 0);

console.log("Even numbers from [1, 2, 3, 4, 5, 6]:", evenNumbers);

// 8.
const name = "Alice";
const msg = `Hello ${name}, welcome!`;

console.log("Message using template literals:", msg);

// 9.
const greet = (name) => {
  return "Hello, " + name;
};

console.log(greet("Bob"));

