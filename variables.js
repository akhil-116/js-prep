var a = 10; // avoid in modern js, use let or const instead
// a = 15; // This will work, but it's not recommended to reassign 'a' since it's declared with var
let b = 20; //cannot be redeclared, but can be reassigned
//let b = 25; // This will cause an error because 'b' has already been declared
const c = 30; // cannot be reassigned - Always prefer const for variables that won't be reassigned
const d = 40; // cannot be reassigned - Always prefer const for variables that won't be reassigned
//const d = 50; //This will cause an error. It cannot be redeclared or reassigned
console.log("After memory allocation",a,b,c,d);

var m = 50; // This will work, but it's not recommended to use 'var' in modern JavaScript
var m = 60; // This will work, but it's not recommended to redeclare 'm' since it's declared with var
console.log("value of m:",m); // This will log 60
m = 70; // This will work because 'm' was declared with var
console.log("value of m after reassignment:",m); // This will log 70

let x;
console.log("value of x:",x); // undefined

let y = null;
console.log("value of y:",y); // null   

let z = 5;
z = 10; // This will work because 'z' was declared with let
console.log("value of z:",z); // This will log 10

const s = 15;
// s = 20; // This will cause an error because 's' is a constant and cannot be reassigned
console.log("value of s:",s); // This will log 15


//Declaration and initialization
let name; // Declaration
console.log("Value of name after declaration:", name); // This will log undefined because 'name' is declared but not initialized
name = "John"; // Initialization
console.log("Value of name after initialization:", name); // This will log "John"

const age = 30; // Declaration and initialization in one step
console.log("Value of age:", age); // This will log 30

