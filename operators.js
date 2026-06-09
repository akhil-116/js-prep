//Operators
//Arithmetic Operators
let a = 10;
let b = 5; 
console.log("Arithmetic Operators:");
console.log("--------------------");
console.log("a + b =", a + b); // Addition
console.log("a - b =", a - b); // Subtraction
console.log("a * b =", a * b); // Multiplication   
console.log("a / b =", a / b); // Division
console.log("a % b =", a % b); // Modulus
console.log("a ** b =", a ** b); // Exponentiation

//Assignment Operators  
let c = 20;
console.log("Assignment Operators:");
console.log("--------------------");
console.log("Initial value of c:", c);
c += 5; // c = c + 5
console.log("After c += 5:", c);
c -= 3; // c = c - 3
console.log("After c -= 3:", c);
c *= 2; // c = c * 2
console.log("After c *= 2:", c);
c /= 4; // c = c / 4
console.log("After c /= 4:", c);
c %= 3; // c = c % 3
console.log("After c %= 3:", c);
c **= 2;    // c = c ** 2
console.log("After c **= 2:", c);

//Comparison Operators
let x = 10;
let y = 20;
console.log("Comparison Operators:");
console.log("--------------------");
console.log("x == y:", x == y); // Equality (loose)
console.log("x === y:", x === y); // Equality (strict)
console.log("x != y:", x != y); // Inequality (loose)
console.log("x !== y:", x !== y); // Inequality (strict)
console.log("x > y:", x > y); // Greater than
console.log("x < y:", x < y); // Less than
console.log("x >= y:", x >= y); // Greater than or equal to
console.log("x <= y:", x <= y); // Less than or equal to    

//Logical Operators
let p = true;
let q = false;  
console.log("Logical Operators:");
console.log("--------------------");
console.log("p && q:", p && q); // Logical AND
console.log("p || q:", p || q); // Logical OR
console.log("!p:", !p); // Logical NOT
console.log("!q:", !q); // Logical NOT

//Nullish Coalescing Operator
let m = null;
let n = undefined;
console.log("Nullish Coalescing Operator:");
console.log("--------------------");
console.log("m ?? 'default':", m ?? 'default'); // This will log 'default' because m is null
console.log("n ?? 'default':", n ?? 'default'); // This will log 'default' because n is undefined
console.log("m ?? n ?? 'default':", m ?? n ?? 'default'); // This will log 'default' because both m and n are nullish (null or undefined)
console.log("0 ?? 'default:'", 0 ?? 'default:'); // This will log 0 because 0 is not nullish (it's a valid value, not null or undefined)    

//Optional Chaining Operator
const user = {
    name: "Alice",
    address: { 
        street: "123 Main St",
        city: "Anytown",
        country: "USA"
    }
};
console.log("Optional Chaining Operator:");
console.log("--------------------");
console.log("user.name:", user.name); // This will log "Alice"
console.log("user.address.street:", user.address.street); // This will log "123 Main St"
console.log("user.address.zipCode:", user.address.zipCode); // This will log undefined because zipCode does not exist in the address object
console.log("user.contact?.email:", user.contact?.email); // This will log undefined because contact does not exist in the user object, but it won't throw an error due to optional chaining    
console.log("user.contact?.phone:", user.contact?.phone); // This will log undefined because contact does not exist in the user object, but it won't throw an error due to optional chaining
console.log("user.address?.zipCode:", user.address?.zipCode); // This will log undefined because zipCode does not exist in the address object, but it won't throw an error due to optional chaining

//Ternary Operator
let age = 18;
console.log("Ternary Operator:");
console.log("--------------------");
let canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log("Can you vote?", canVote); // This will log "Yes, you can vote." because age is 18, which is greater than or equal to 18
age = 16;
canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log("Can you vote?", canVote); // This will log "No, you cannot vote." because age is 16, which is less than 18

//Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArr = [...arr1, ...arr2];
console.log("Spread Operator:");
console.log("--------------------");
console.log("Combined Array:", combinedArr); // This will log [1, 2, 3, 4, 5, 6]
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const combinedObj = { ...obj1, ...obj2 };
console.log("Combined Object:", combinedObj); // This will log { a: 1, b: 2, c: 3, d: 4 }
const obj3 = { ...obj1, b: 20 }; // This will override the value of 'b' from obj1
console.log("Combined Object with Override:", obj3); // This will log { a: 1, b: 20 }

//Rest Operator
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}  
console.log("Rest Operator:");
console.log("--------------------");
console.log("Sum of 1, 2, 3:", sum(1, 2, 3)); // This will log 6 because 1 + 2 + 3 = 6
console.log("Sum of 4, 5, 6, 7:", sum(4, 5, 6, 7)); // This will log 22 because 4 + 5 + 6 + 7 = 22
//Rest operator can also be used in destructuring
const [first, ...rest] = combinedArr;
console.log("First element:", first); // This will log 1 because it's the first element of combinedArr
console.log("Rest of the elements:", rest); // This will log [2, 3, 4, 5, 6] because it's the rest of the elements in combinedArr after the first element
const { l, ...restObj } = combinedObj;
console.log("Value of l:", l); // This will log 1 because it's the value of 'l' in combinedObj
console.log("Rest of the object:", restObj); // This will log { b: 2, c: 3, d: 4 } because it's the rest of the properties in combinedObj after 'l' is extracted    

//Rest collects the remaining elements into an array or object, while spread expands an array or object into individual elements or properties.

//Another example of the difference between spread and rest operators:
const arr3 = [7, 8, 9];
const arr4 = [10, 11, 12];
console.log("Spread vs Rest Operators:");
console.log("--------------------");
const newArr = [...arr3, ...arr4]; // Using spread to combine arr3 and arr4 into newArr
console.log("New Array using Spread:", newArr); // This will log [7, 8, 9, 10, 11, 12]
function collectArgs(...args) { // Using rest to collect all arguments into an array called args
    return args;
}
console.log("Collected Arguments using Rest:", collectArgs(1, 2, 3, 4)); // This will log [1, 2, 3, 4] because all arguments are collected into the args array
//reduce method is used to reduce an array to a single value by applying a function to each element and accumulating the result. In the sum function, we use reduce to add all the numbers together, starting with an initial value of 0.
//Example of using reduce to find the product of an array of numbers:
function product(...numbers) {
    return numbers.reduce((acc, curr) => acc * curr, 1); // Starting with an initial value of 1 for multiplication
}
console.log("Product of 2, 3, 4:", product(2, 3, 4)); // This will log 24 because 2 * 3 * 4 = 24
//Factorial of a number using reduce:
function factorial(n) {
    if(n === 0 || n === 1) return 1; // Factorial of 0 and 1 is 1
    const numbers = Array.from({ length: n }, (_, i) => i + 1); // Create an array of numbers from 1 to n
    return numbers.reduce((acc, curr) => acc * curr, 1); // Multiply all numbers together to get the factorial
}   
console.log("Factorial of 5:", factorial(5)); // This will log 120 because 5! = 5 * 4 * 3 * 2 * 1 = 120
//from method is used to create an array from an array-like or iterable object. In the factorial function, we use Array.from to create an array of numbers from 1 to n, which we then reduce to calculate the factorial.

//Another example for spread and rest operators:
const arr5 = [13, 14, 15];
const arr6 = [16, 17, 18];
const combinedArr2 = [...arr5, ...arr6];
console.log("Combined Array 2:", combinedArr2); // This will log [13, 14, 15, 16, 17, 18]
function sumAndProduct(...numbers) {
    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    const prouct = numbers.reduce((acc,curr) => acc * curr, 1);
    return { sum, prouct };
}
console.log("Sum and Product of 1, 2, 3:", sumAndProduct(1, 2, 3)); // This will log { sum: 6, product: 6 } because the sum of 1, 2, and 3 is 6 and the product is also 6
// => is used to define an arrow function, which is a more concise way to write functions in JavaScript. In the sumAndProduct function, we use arrow functions inside the reduce method to calculate the sum and product of the numbers.
