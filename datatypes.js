//Data types _ Primitive and Non-Primitive
const name = "John"; //String
const age = 30; //Number
const isStudent = true; //Boolean

const nullValue = null; //Null
let undefinedValue; //Undefined  
const undefinedValue2 = undefined; //Undefined
console.log("Data types - Primitive:");
console.log("--------------------");
console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Null Value:", nullValue);
console.log("Undefined Value:", undefinedValue);
console.log("Undefined Value 2:", undefinedValue2);


// Non-Primitive data types - Reference types
const hobbies = ["reading", "gaming", "coding"]; //Array
const address = { //Object
    street: "123 Main St",
    city: "Anytown", 
    country: "USA",
    number: 12345
};
const fn = function() { //Function
    console.log("This is a function");
}
console.log("Data types - Non-Primitive:");
console.log("--------------------");
console.log("Array of Hobbies:", hobbies);
console.log("Object Address:", address);
console.log("Function:", fn);
fn(); // This will call the function and log "This is a function"

//typeof operator
console.log("typeof operator:");
console.log("--------------------");
console.log("Type of name:", typeof name); // string
console.log("Type of age:", typeof age); // number
console.log("Type of isStudent:", typeof isStudent);    // boolean
console.log("Type of nullValue:", typeof nullValue); // object (this is a known quirk in JavaScript)
console.log("Type of undefinedValue:", typeof undefinedValue);  // undefined
console.log("Type of hobbies:", typeof hobbies); // object (arrays are a type of object in JavaScript)
console.log("Type of address:", typeof address);    // object
console.log("Type of fn:", typeof fn); // function         

//Type coercion
console.log("Type coercion:");
console.log("--------------------");
console.log("5 + '5':", 5 + '5'); // This will log "55" because the number 5 is coerced into a string and concatenated with '5'
console.log("'10' - 5:", '10' - 5); // This will log 5 because the string '10' is coerced into a number and then 5 is subtracted from it
console.log("'5' * '2':", '5' * '2'); // This will log 10 because both strings are coerced into numbers and then multiplied
console.log("'10' / '2':", '10' / '2'); // This will log 5 because both strings are coerced into numbers and then divided
console.log("'5' + 5:", '5' + 5); // This will log "55" because the number 5 is coerced into a string and concatenated with '5'
console.log("'5' - '2':", '5' - '2'); // This will log 3 because both strings are coerced into numbers and then 2 is subtracted from 5
console.log("'5' * 2:", '5' * 2); // This will log 10 because the string '5' is coerced into a number and then multiplied by 2
console.log("'10' / 2:", '10' / 2); // This will log 5 because the string '10' is coerced into a number and then divided by 2
console.log("'5' + true:", '5' + true); // This will log "5true" because the boolean true is coerced into a string and concatenated with '5'
console.log("'5' - true:", '5' - true); // This will log 4 because the boolean true is coerced into the number 1 and then subtracted from 5
console.log("'5' * true:", '5' * true); // This will log 5 because the boolean true is coerced into the number 1 and then multiplied by 5
console.log("'5' / true:", '5' / true); // This will log 5 because the boolean true is coerced into the number 1 and then divided into 5  
console.log("'5' + null:", '5' + null); // This will log "5null" because the null value is coerced into a string and concatenated with '5'
console.log("'5' - null:", '5' - null); // This will log 5 because the null value is coerced into the number 0 and then subtracted from 5   
console.log("'5' * null:", '5' * null); // This will log 0 because the null value is coerced into the number 0 and then multiplied by 5
console.log("'5' / null:", '5' / null); // This will log Infinity because the null value is coerced into the number 0 and then 5 is divided by 0, which results in Infinity in JavaScript

// == vs ===
console.log("== vs ===:");
console.log("--------------------");
console.log("5 == '5':", 5 == '5'); // This will log true because the number 5 is coerced into a string and then compared to '5'
console.log("5 === '5':", 5 === '5'); // This will log false because the number 5 is not strictly equal to the string '5' (no type coercion occurs with ===)
console.log("null == undefined:", null == undefined); // This will log true because null and undefined are considered equal in non-strict comparison
console.log("null === undefined:", null === undefined); // This will log false because null and undefined are not strictly equal (no type coercion occurs with ===)     
//Always prefer === over == to avoid unexpected results due to type coercion. Use == only when you intentionally want to allow type coercion.