//functions
//Synatx of function declaration
function functionName(parameters) {
    // function body
    // return statement (optional)
}
//function without parameters
function greet() {
    return "Hello, World!";
}  
console.log("function with no parameters:", greet()); // This will log "Hello, World!"

//function with parameters
function sayHello(name) {
    return `Hello, ${name}!`;
}

console.log(sayHello("Alice")); // This will log "Hello, Alice!"


// Arguments and parameters
function add(a, b) {
    return a + b;
}
console.log("Addition of 5 and 3:", add(5, 3)); // This will log "Addition of 5 and 3: 8"

//Arguments are the actual values passed to the function when it is called, while parameters are the variables defined in the function declaration that receive those values. In the example above, 'a' and 'b' are parameters, and when we call add(5, 3), 5 and 3 are the arguments passed to the function.

//Function expression
const sayHi = function(name) {
    return `Hello, ${name}!`;
};
console.log(sayHi("Bob")); // This will log "Hello, Bob!"

//${} is used for string interpolation in template literals, allowing you to embed expressions within strings. In the examples above, it is used to insert the value of the 'name' parameter into the greeting message.

//return statement is used to specify the value that a function should return when it is called. If a function does not have a return statement, it will return undefined by default. In the examples above, both greet() and sayHello() functions have return statements that return a string message.

//return stops the execution of a function and returns a value to the caller. If there is no return statement, the function will return undefined by default. In the examples above, the functions return a greeting message when called, and if you were to call a function without a return statement, it would return undefined.


/* function declarations are hoisted, meaning they can be called before they are defined in the code. 
Function expressions, on the other hand, are not hoisted and will throw a ReferenceError if called before they are defined. 
In the examples above, the greet() function is a function declaration and can be called before its definition, 
while the sayHi() function is a function expression and cannot be called before its definition. */

//Anonymous function
const anonymFunc = function() {
    console.log("This is an anonymous function.");
}
anonymFunc(); // This will log "This is an anonymous function."


//Arrow function
const multiply = (x, y) =>{
    return x * y;
}
console.log("Multiplication of 4 and 5:", multiply(4, 5)); // This will log "Multiplication of 4 and 5: 20"

//Arrow functions with no parameters
const greetWorld = () => {
    return "Hello, World!";
}
console.log(greetWorld()); // This will log "Hello, World!"

//Arrow functions with a single parameter (parentheses can be omitted)
const square = x => {
    return x * x;
}
console.log("Square of 5:", square(5)); // This will log "Square of 5: 25"


//Arrow functions with implicit return (when the function body is a single expression, you can omit the curly braces and the return keyword)
const addNums = (a, b) => a + b;
console.log("Addition of 10 and 15:", addNums(10, 15)); // This will log "Addition of 10 and 15: 25"

//Named function expression
const factorial = function fact(n) {
    if (n === 0 || n === 1) {
        return 1;
    }  
    return n * fact(n - 1);
}
console.log("Factorial of 5:", factorial(5)); // This will log "Factorial of 5: 120"

/* Difference between function expression and named function expression:
1. Function Expression: A function expression is an anonymous function that is assigned to a variable. It does not have a name and cannot be called by its own name within the function body. For example:
const myFunc = function() {
    console.log("This is a function expression.");
}
2. Named Function Expression: A named function expression is a function expression that has a name. This name can be used to refer to the function within its own body, allowing for recursion or self-reference. For example:
const factorial = function fact(n) {
    if (n === 0 || n === 1) {
        return 1;
    }  
    return n * fact(n - 1);
}
In this example, the function expression is named 'fact', which allows it to call itself recursively to calculate the factorial of a number. The name 'fact' is only accessible within the function body, and outside of it, you would refer to the function using the variable name 'factorial'. */    


//regular function vs arrow function
function regularFunction() {
    console.log("This is a regular function.");
}
const arrowFunction = () => {
    console.log("This is an arrow function.");
}   
regularFunction(); // This will log "This is a regular function."
arrowFunction(); // This will log "This is an arrow function."

//this binding in regular functions vs arrow functions
const obj = {
    name: "Alice",
    regularFunction: function() {   
        console.log("Regular Function this.name:", this.name); // 'this' refers to the object 'obj'
    },
    arrowFunction: () => {
        console.log("Arrow Function this.name:", this.name); // 'this' does not refer to the object 'obj', it refers to the enclosing scope (which is the global scope in this case)
    }
};
obj.regularFunction(); // This will log "Regular Function this.name: Alice"
obj.arrowFunction(); // This will log "Arrow Function this.name: undefined" because 'this' in an arrow function does not refer to the object it is defined in, but rather to the enclosing scope, which does not have a 'name' property.

//Another example of 'this' binding in regular functions vs arrow functions:
const user = {
    name: "Bob",
    regularFunction(){
        console.log("Regular Function this.name:", this.name); // 'this' refers to the object 'user'
    }
}
user.regularFunction(); // This will log "Regular Function this.name: Bob"

const user2 = {
    name: "Charlie",
    arrowFunction: () => { 
        console.log("Arrow Function this.name:", this.name); // 'this' does not refer to the object 'user2', it refers to the enclosing scope (which is the global scope in this case)
    }   
}
user2.arrowFunction(); // This will log "Arrow Function this.name: undefined" because 'this' in an arrow function does not refer to the object it is defined in, but rather to the enclosing scope, which does not have a 'name' property.

//Default parameters in functions
function greetPerson (name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greetPerson("Dave")); // This will log "Hello, Dave!"
console.log(greetPerson()); // This will log "Hello, Guest!" because the default parameter value is used when no argument is provided

//similar example in arrow function
const greetPersonArrow = (name = "Guest") => `Hello, ${name}!`;
console.log(greetPersonArrow("Eve")); // This will log "Hello, Eve!"
console.log(greetPersonArrow()); // This will log "Hello, Guest!" because the default parameter value is used when no argument is provided


//Rest parameters in functions
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log("Sum of 1, 2, 3:", sum(1, 2, 3)); // This will log 6 because 1 + 2 + 3 = 6
console.log("Sum of 4, 5, 6, 7:", sum(4, 5, 6, 7)); // This will log 22 because 4 + 5 + 6 + 7 = 22

//Here ...numbers is the rest parameter that allows the function to accept an indefinite number of arguments as an array. The reduce method is then used to sum up all the numbers in the array, starting with an initial value of 0.
//numbers is an array that contains all the arguments passed to the sum function. When we call sum(1, 2, 3), the rest parameter collects these arguments into an array [1, 2, 3], which is then processed by the reduce method to calculate the total sum.
//reduce is a method that executes a reducer function on each element of the array, resulting in a single output value. In the sum function, we use reduce to add all the numbers together, starting with an initial value of 0. The reducer function takes an accumulator (acc) and the current value (curr) as arguments and returns the updated accumulator after adding the current value to it.

//simple rest example
function collectArgs(...args) {
     console.log("Arguments collected in an array:", args); // This will log the array of arguments passed to the function
     args.push("new argument"); // This will add a new argument to the array of arguments
     return args; // This will return the array of arguments
}  
console.log("Collected Arguments:", collectArgs(1, 2, 3, 4)); // This will log [1, 2, 3, 4] because all arguments are collected into the args array

//spread in functions
function multiplication(x, y, z) {
    return x * y * z;
}
const numbers = [2, 3, 4];
console.log("Product:", multiplication(...numbers)); // This will log 24 because 2 * 3 * 4 = 24

/* spread vs restoperators in functions:
1. Spread Operator: The spread operator is used to expand an array or object into individual elements or properties. In the context of functions, it allows you to pass an array of arguments as individual arguments to a function. For example:
function multiplication(x, y, z) { 
    return x * y * z;
}  
const numbers = [2, 3, 4];
console.log("Product:", multiplication(...numbers)); // This will log 24 because the spread operator expands the numbers array into individual arguments (2, 3, 4) that are passed to the multiplication function.
2. Rest Operator: The rest operator is used to collect an indefinite number of arguments into an array. In the context of functions, it allows you to define a function that can accept any number of arguments and access them as an array. For example:
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log("Sum of 1, 2, 3:", sum(1, 2, 3)); // This will log 6 because the rest operator collects the arguments into an array [1, 2, 3], which is then processed by the reduce method to calculate the total sum.
In summary, the spread operator is used to expand an array or object into individual elements or properties, while the rest operator is used to collect an indefinite number of arguments into an array. Both operators are useful for working with functions that need to handle variable numbers of arguments. */

/* In real-world applications, you might use the spread operator to pass an array of values to a function that expects individual arguments, 
such as when working with mathematical operations or when combining arrays. 
The rest operator is often used in functions that need to handle a variable number of arguments, 
such as when creating utility functions that can accept any number of parameters or when implementing functions 
that need to process lists of items. Both operators help make your code more flexible and easier to work with when 
dealing with functions and arrays. */

