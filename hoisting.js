//Hoisting
//variable hoisting
console.log("Hoisting:");
console.log("Variable Hoisting:");
console.log("--------------------");
console.log("Value of name before declaration:", name); // This will log undefined because of hoisting. ReferenceError: name is not defined
console.log("Value of age before declaration:", age); // This will log undefined because of hoisting. ReferenceError: age is not defined

var name = "John"; // Variable declaration using var
var age = 30; // Variable declaration using var
console.log("Value of name after declaration:", name); // This will log "John"
console.log("Value of age after declaration:", age); // This will log 30

//var declarations are hoisted and initialized with undefined, while let and const declarations are hoisted but not initialized, leading to a ReferenceError if accessed before declaration.

//let example
//console.log("Value of city before declaration:", city); // This will throw a ReferenceError because city is not defined yet
let city = "New York"; // Variable declaration using let
console.log("Value of city after declaration:", city); // This will log "New York"

let x;
console.log("Value of x before initialization:", x); // This will log undefined because x is declared but not initialized
x = 10;
console.log("Value of x after initialization:", x); // This will log 10

//const example
//console.log("Value of country before declaration:", country); // This will throw a ReferenceError because country is not defined yet
const country = "USA"; // Variable declaration using const
console.log("Value of country after declaration:", country); // This will log "USA"

//var is not recommended for use in modern JavaScript due to its hoisting behavior and potential for bugs. It's generally better to use let and const for variable declarations to avoid issues related to hoisting and to improve code readability and maintainability.
//In summary, hoisting is a behavior in JavaScript where variable and function declarations are moved to the top of their containing scope during the compilation phase. This means that you can access variables and functions before they are declared in the code, but it's important to understand how different types of declarations (var, let, const) behave with respect to hoisting to avoid unexpected results.


//Function hoisting
console.log("Function Hoisting:");
console.log("--------------------");
greet(); // This will log "Hello, World!" because function declarations are hoisted
function greet() {
    console.log("Hello, World!");
}
//Function declarations are hoisted and can be called before they are defined in the code, while function expressions (including arrow functions) are not hoisted and will throw a ReferenceError if called before they are defined.

//Example of function expression hoisting
let sayHello = function() {
    console.log("Hello, World!");
};
sayHello(); // This will log "Hello, World!"

//sayHi(); // ReferenceError: sayHi is not defined
let sayHi = () => {
    console.log("Hi, there!");
}   
sayHi(); // This will log "Hi, there!"

function hoist(){
    a = 10; // This will work because 'a' is implicitly declared as a global variable (not recommended)
    console.log("Value of a inside function:", a); // This will log 10
    console.log(typeof a); // This will log "number"
    const b = 20; // This will work because 'b' is declared with const
    console.log("Value of b inside function:", b); // This will log 20
}
// console.log("Value of a before calling hoist():", a); // ReferenceError: a is not defined
hoist();
console.log("Value of a after calling hoist():", a); // This will log 10 because 'a' is now a global variable due to implicit declaration inside the function (not recommended)
//global variable 'a' is created implicitly when it is assigned a value inside the function without being declared with var, let, or const. This is generally considered bad practice and can lead to bugs and unintended consequences in larger codebases. Always declare your variables explicitly to avoid such issues.

//console.log("Value of b before declaration:", b); // ReferenceError: b is not defined
//Because 'b' is declared with const inside the function, it is not accessible outside the function scope, and trying to access it will result in a ReferenceError. This demonstrates that variables declared with const (and let) are block-scoped and are not hoisted in the same way as var declarations.


/*In summary, function hoisting allows you to call functions before they are defined in the code, 
but this only applies to function declarations. Function expressions and arrow functions are not hoisted and 
will throw a ReferenceError if called before they are defined. Additionally, variables declared with var are 
hoisted and initialized with undefined, while variables declared with let and const are hoisted but not initialized, 
leading to a ReferenceError if accessed before declaration.
It's important to understand these behaviors to avoid unexpected results and bugs in your code. Always prefer 
using let and const for variable declarations and be cautious when using var to prevent issues related to hoisting.
*/

/* Defined means that the variable has been assigned a value, while declared means that the variable has been 
introduced in the scope but may not have been assigned a value yet. In JavaScript, variables declared with var 
are hoisted and initialized with undefined, while variables declared with let and const are hoisted but not initialized, 
leading to a ReferenceError if accessed before declaration. */
var a = 10; // 'a' is declared and defined
let b; // 'b' is declared but not defined (initialized with undefined)
console.log("Value of a:", a); // This will log 10
console.log("Value of b:", b); // This will log undefined
b = 20; // 'b' is now defined
console.log("Value of b after initialization:", b); // This will log 20

/* Initialize and defined are often used interchangeably, but technically, 
initialization refers to the process of assigning a value to a variable for the first time, 
while definition refers to the point at which a variable is introduced in the scope. In JavaScript, 
variables declared with var are both declared and initialized with undefined during hoisting, while 
variables declared with let and const are declared but not initialized until their actual declaration is reached in the code. */

hoistingExample(); // This will log "This is a function declaration and can be called before its definition."
function hoistingExample() {
    console.log("This is a hoisted function declaration and can be called before its definition.");
}

//hoistingExampleExpression(); // This will throw a ReferenceError because function expressions are not hoisted
const hoistingExampleExpression = function() {
    console.log("This is a function expression and cannot be called before its definition.");
}

/* So, during coding, it's important to be aware of hoisting and how it affects variable and function declarations. 
Always declare your variables and functions at the top of their respective scopes to avoid confusion and potential bugs. 
Using let and const instead of var can help prevent issues related to hoisting and improve code readability and maintainability. */

/* And do not use function expressions or arrow functions if you need to call the function before its definition in the code, as they are not hoisted. 
Always use function declarations for functions that need to be hoisted. */

/* In summary, hoisting is a behavior in JavaScript where variable and function declarations are moved to the top of 
their containing scope during the compilation phase. This means that you can access variables and functions before they are 
declared in the code, but it's important to understand how different types of declarations (var, let, const) behave with 
respect to hoisting to avoid unexpected results. Always prefer using let and const for variable declarations and be cautious 
when using var to prevent issues related to hoisting. Additionally, use function declarations for functions that need to be
hoisted, and avoid using function expressions or arrow functions if you need to call the function before its definition in the code. */

console.log(l)
var l = 10;
function l(){
    console.log("My world")
}