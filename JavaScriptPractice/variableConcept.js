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

// Question 1: Scope
// function test() {
//   var a = 10;

//   if (true) {
//     let b = 20;
//     const c = 30;
//   }

//   console.log(a);
//   console.log(b);
//   console.log(c);
// }

// test();

// var is function-scope, whereas b and c are blocked-scoped. Therefore a is accessibel outside the if block, but b and c are not. Accessing b causes a ReffrenceError

// Question 2: Hoisting
// console.log(a);
// console.log(b);

// var a = 10;
// let b = 20;

// console.log(a);
// console.log(b);

// Execution:
// 1. JavaScript creates the execution context.
// 2. var a is initialized with undefined.
// 3. let b is hoisted but remains uninitialized in the TDZ.
// 4. console.log(a) prints undefined.
// 5. console.log(b) throws a ReferenceError.
// 6. Execution stops. The remaining statements never run.

// var declaration is hoisted and initialized with undefined, while let declaration are hoisted but remain unitilized in the TDZ until their declaration is evaluted

// ----------------Closure---------------
// function outer() {
//   let name = "Ali";

//   function inner() {
//     console.log(name);
//   }
//   inner();
// }

// outer();
// Because inner() is declared inside outer(). It can access variables declared in its parent function.
// This is called lexical scope: a function can access variables from the scope where it was defined.

// function outer() {
//   let name = "Ali";

//   function inner() {
//     console.log(name);
//   }

//   return inner;
// }

// const result = outer();

// result();

// Notice something interesting:
// - outer() has finished executing.
// - But result() can still access name.
// - Why? Because the returned inner function remembers the variable from its outer lexical environment.
// This behavior is called a closure.

// A closure is a function bundled together with references to variables from its surrounding lexical environment, even after the outer function has finished executing.

// function createCounter() {
//   let count = 0

//   return function () {
//     count++;
//     console.log(count)
//   }
// }

// const counter = createCounter()

// counter() //1
// counter() //2
// counter() //3

// Why doesn't count reset to zero every time?
// Because the returned function remembers the same count variable.
// A closure is created when an inner function retains access to variables from its outer lexical environment, even after the outer function has finished executing.

// function createCounter() {
//   let count = 5;

//   return function () {
//     count += 2;
//     return count;
//   };
// }

// const counter1 = createCounter();
// const counter2 = createCounter();

// console.log(counter1()); //7
// console.log(counter1()); //9
// console.log(counter2()); //7
// console.log(counter1()); //11

// function outer() {
//   let count = 0;

//   return function () {
//     count++;
//     return count;
//   };
// }

// const a = outer();
// const b = outer();

// console.log(a());//1
// console.log(a());//2
// console.log(b());//1
// console.log(b());//2
// console.log(a());//3

// Where are closures used in real projects?
// Closures are useful in several practical situations:
// - Data privacy: Keep variables private inside a function.
// - Counters: Maintain state between function calls.
// - Event handlers: Remember values from the surrounding scope.
// - React: Understand callbacks, hooks, and stale closures.

// function createBankAccount() {
//   let balance = 1000;

//   return {
//     deposite(amount) {
//       balance += amount;
//       return balance;
//     },

//     getBalance() {
//       return balance;
//     },
//   };
// }

// const account = createBankAccount()

// account.deposite(500)
// console.log(account.getBalance()) //1500
// console.log(account.balance) // undefined
// Here, balance cannot be accessed directly from outside the function. The returned methods can access it through closures.