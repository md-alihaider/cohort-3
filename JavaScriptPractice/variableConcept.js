// -------------------Reassignment------------------------
// var name = "Ali"
// name = "Ahmed" // reassign is allowed with var ALLOWED
// console.log(name) name will override the prev and will print current name

// let name = "Ali"
// name = "Ahmed" // ALLOWED
// console.log(name) // same as var it will override prev and will print new or current

// const name = "Ali"
// name = "Ahmed" // NOT ALLOWED it will gives TypeError: Assignment to constant variable.
// console.log(name) // Gives error

// Remember: const prevents reassignment. It doesn't make objects or arrays completely immutable.
// const user = {name :"ALi"}
// user.name = "Ahmed" //ALLOWED
// console.log(user)
// user = {} //NOT ALLOWED TypeError: Assignment to constant variable.

// --------------------Scope---------------------
// A block is anything inside { }, such as an if statement or a loop.
// if (true) {
//   var a = 10;
//   let b = 15;
//   const c = 20;
// }

// console.log(a) // 10 as var is not block-scope
// console.log(b) // ReferenceError: b is not defined both b and c are block scope we can't acces it outside the block
// console.log(c) // ReferenceError: c is not defined

// -----------------------Hoisting-------------------
// JavaScript processes declarations before executing code, but initialization behaves differently.
// console.log(a);
// var a = 10; // undefined

// Conceptually, it behaves like:
// var a;
// console.log(a);
// a = 10;

// Now consider:
// console.log(a);
// let a = 10; // ReferenceError: Cannot access 'a' before initialization

// let and const are also hoisted, but they remain inaccessible before their declaration due to the Temporal Dead Zone (TDZ).
// The Temporal Dead Zone (TDZ) is the period between the start of a scope and the exact line where a let or const variable is declared. During this time, the variable exists in memory, but JavaScript blocks you from accessing it.
