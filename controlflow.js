//control flow
//if statement
const age = 20;
if (age >= 18) {
    console.log("You are an adult.");
}
//if-else statement
const age2 = 16;
if (age2 >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}
//else-if statement
const age3 = 65;
if (age3 < 18) {
    console.log("You are a minor.");
} else if (age3 >= 18 && age3 < 65) {
    console.log("You are an adult.");
} else {
    console.log("You are a senior citizen.");
}

//switch statement
const day = "Tuesday";
switch (day) {
    case "Monday":
        console.log("It's Monday.");
        break;
    case "Tuesday":
        console.log("It's Tuesday.");
        break;
    case "Wednesday":
        console.log("It's Wednesday.");
        break;
    default:
        console.log("It's some other day.");
}


//for loop
console.log("For Loop:");
console.log("--------------------");
for (let i = 0; i < 5; i++) {
    console.log("Iteration:", i);
}

//while loop
console.log("While Loop:");
console.log("--------------------");
let j = 0;
while (j < 5) {
    console.log("Iteration:", j);
    j++;
}

//do-while loop
console.log("Do-While Loop:");
console.log("--------------------");
let k = 0;
do {
    console.log("Iteration:", k);
    k++;
} while (k < 5);        

//for...in loop
console.log("For...in Loop:");
console.log("--------------------");
const person = { name: "Alice", age: 30, city: "New York" };
for (const key in person) {
    console.log(key + ":", person[key]);
}
//for...in loop is used to iterate over the properties of an object, while for...of loop is used to iterate over the values of an iterable object (like arrays, strings, etc.).

//for...of loop
console.log("For...of Loop:");
console.log("--------------------");
const numbers = [10, 2, 3, 4, 5];
for (const number of numbers) {
    console.log("Number:", number);
}


//break statement
console.log("Break Statement:");
console.log("--------------------");
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break;
    }
    console.log("Iteration:", i);
}


//continue statement
console.log("Continue Statement:");
console.log("--------------------");
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        continue;
    }
    console.log("Iteration:", i);
}

//ternary operator
console.log("Ternary Operator:");
console.log("--------------------");
const isAdult = (age >= 18) ? "Yes, you are an adult." : "No, you are not an adult.";
console.log("Is the person an adult?", isAdult);    
