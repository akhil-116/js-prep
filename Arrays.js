//Arrays

const fruits = ['apple', 'banana', 'kiwi']
const numbers = [1,2,3,4]
const mixedArr = [1, "Ak", true, null] //js arrays can store diff data types
const arr = []; 

console.log("arr: ", arr)
console.log("fruits:", fruits)
console.log("Mixed array", mixedArr)

//Array index

console.log("fruits[0] : ", fruits[0]);
console.log("numbers[3] : ", numbers[3]);
console.log("fruits[4] : ", fruits[4]); //fruits length is 3. 4 is out of index prints undefined

console.log("length of fruits array", fruits.length); //length property

//updating elements
fruits[1] = "orange";
console.log(fruits) // [ 'apple', 'orange', 'kiwi' ]

//Add elements
//push - adds to end of array

const arr1 = [1,2]
arr1.push(5)
console.log(arr1);

//unsift - adds at beginning

const arr2 = [1,2,3,4,5]
arr2.unshift(0)
console.log("arr2", arr2); 

//Remove elements
//pop() - removes last item
arr2.pop()
console.log(arr2); 

//shift() - removes first item

arr2.shift()
console.log(arr2);

