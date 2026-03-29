
// 1. var, let, const
// ---------------------------
var varVariable = "I am var";      // function-scoped variable
let letVariable = "I am let";      // block-scoped variable
const constVariable = "I am const";// constant variable

document.getElementById('variables').innerHTML =
  `varVariable: ${varVariable}<br>letVariable: ${letVariable}<br>constVariable: ${constVariable}`;


// 2. Functions
// ---------------------------
function traditionalFunction(a, b) {
  return a + b; 
}

const arrowFunction = (a, b) => a + b; // arrow function

document.getElementById('functions').innerHTML =
  `traditionalFunction(2, 3) = ${traditionalFunction(2,3)}<br>arrowFunction(5, 7) = ${arrowFunction(5,7)}`;


// 3. Objects

const person = {
  name: "John Doe",
  age: 20,
  greet: function() { return `Hello, my name is ${this.name}`; } // method
};

document.getElementById('objects').innerHTML =
  `person.name: ${person.name}<br>person.age: ${person.age}<br>person.greet(): ${person.greet()}`;


// 4. Map, Filter, Spread Operator
// ---------------------------
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(n => n * 2); // multiply each element by 2
const evenNumbers = numbers.filter(n => n % 2 === 0); // keep only even numbers
const moreNumbers = [6, 7, 8];
const combined = [...numbers, ...moreNumbers]; // combine arrays using spread

document.getElementById('arrays').innerHTML =
  `Original numbers: [${numbers}]<br>Doubled: [${doubled}]<br>Even numbers: [${evenNumbers}]<br>Combined with spread: [${combined}]`;