console.log("Javascript day 10");

// Global Scope
let name = "Minhaz";

function greet() {
  console.log("This is Global fuction : ", name);
}
greet();

// Funciton Scope

function sayHi() {
  let message = "Hi";
  console.log("This message is from sayHi function : ", message);
}

sayHi();
// It will show an error : message is not defined.Because it is calling from outside of the function scope.
// console.log(message);

// Block Scope

if (true) {
  let a = 10;
  console.log(a);
}
// This console will give references error.Because a is defined inside the block scope.
// console.log(a);
