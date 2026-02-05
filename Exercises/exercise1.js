// 1) Declare a variable called city and assign it the string "Chicago". 
// Log the variable to the console.
let city = "Chicago";
console.log(city);

// 2) Create a boolean variable named isLoggedIn and set it to false. 
// Log the type of this variable.
let booleanvar = isLoggedIn =false;
console.log(typeof booleanvar);


// 3) Create a variable bigNum with the value 12345678901234567890n 
// and log its type to the console.
let bigNum = 12345678901234567890n;
console.log(typeof bigNum);


// 4) Convert the string "42" into a number using Number(). 
// Log the type and value.
let str = "42";
num = Number(str);
console.log(typeof num);

// 5) Convert the string "Hello" into a number using Number(). 
// What gets logged?

let str2 = "Hello";
let num2 = Number(str2);
console.log(num2);

// 6) Test the following with Boolean(): 
// Boolean(0), Boolean("text"), Boolean(undefined), Boolean(null) 
// Log each result.

console.log(Boolean(0));        // false
console.log(Boolean("text"));  // true
console.log(Boolean(undefined)); // false
console.log(Boolean(null));   // false

// 7) Create an object called student with keys: name, age, email. 
// Give it any values you like and log the entire object.
let student = {
    name: "J Dan",
    age: 54,
    email: "e@email.com"
};
console.log(student);


// 8) Add a new property grade to the student object. 
// Then log just the grade.
student.grade = "F";
console.log(student.grade);

// 9) Access and log the value of the name property using dot notation 
// and the age property using bracket notation.
console.log(student.name);
console.log(student["age"]);


// 10) Create a nested object inside student called address 
// with keys: city and zip. Log just the city.
student.address = {
    city: "Port Norris",
    zip: "08349"
};
console.log(student.address.city);


// 11) Declare an array fruits with elements "apple", "banana", "pear". 
// Log the first element.
let fruits = ["apple", "banana", "pear"];
console.log(fruits[0]);

// 12) Change the second element of the fruits array to "strawberry". 
// Log the entire array.
fruits[1] = "strawberry";
console.log(fruits);

// 13) Create an array numbers with elements [1, 2, 3, 4]. 
// Log the length of the array.


// 14) Add a nested array [10, 20, 30] as the last element of numbers. 
// Log the first element of the nested array.


// 15) Check if numbers is an array using instanceof. 
// Log the result.




//------------------------------------------------------------------------------------
// Find the error and explain what is happening!

// 1) Accessing an out-of-range index
let arr1 = [1, 2, 3];
console.log(arr1[10]); 
// Why is this happening?


// 2) Using a property that doesn’t exist
let user = { name: "Sam" };
console.log(user.age); 
// What gets logged and why?


// 3) Calling a non-function
let num = 5;
num(); 
// What kind of error does this throw?


// 4) Mixing BigInt and Number
let big = 10n;
let small = 5;
console.log(big + small); 
// What error do you see?


// 5) Misspelling a variable name
let cityName = "Chicago";
console.log(cityname); 
// Why does this break?
