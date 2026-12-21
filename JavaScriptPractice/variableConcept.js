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
