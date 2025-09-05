//Task 1: Initialize the Array

let emptyArray = Array(7);
let filledArray = emptyArray.fill("Hello");//Initializing the array with the value "Hello"
console.log(filledArray);

//Task 2: Update the Array
//changing the value from index 1 to 3 to "Welcome"
let updatedArray = filledArray.fill("Welcome",1,4);
console.log(updatedArray);//Printing the updated array

//Task 3: Populate the Array with a for Loop
let newArray = Array(5);
for(let i=0;i<newArray.length;i++){
   newArray[i]= i * 10;
}
console.log(newArray);