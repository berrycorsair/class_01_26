// 1. Variables & Data Types
// - Declare a variable called city and assign it a string.
let city = "Miami";
// - Declare a const called birthYear and assign it a number.
const birthYear = 1941;
// - Declare a variable age and change its value later.
let age = 30; 
age = 96;
// - Use typeof to log their data types.
console.log(typeof city);       // string
console.log(typeof birthYear);  // number
console.log(typeof age);        // number


// 2. Strings & Booleans
// - Create a variable greeting with "Hello" and combine it with your name.
let greeting = "Hello";
let name = "Earl";
console.log(`${greeting}, ${name}!`);

// - Create a Boolean variable isLoggedIn.
let isloggedin = true;

// - Use a template literal to log: "Hello, my name is <name> and I am <age> years old."

console.log(`Hello, my name is ${name} and I am ${age} years old.`);

// 3. Numbers, BigInt, and Conversion
// - Create two numbers and log their sum, difference, and product.
let n1 = 5;
let n2 = 7;
console.log(n1 + n2); // 12
console.log(n1 - n2); // -2
console.log(n1 * n2); // 35

// - Create a BigInt and multiply it by another BigInt.

let big1 = 123n;
let big2 = 124n;
console.log(big1 * big2); // 15252n

// - Convert "42" into a number and log it.

Number("42"); // 42
console.log(Number("42"));


// - Convert "abc" into a number and see what happens.

Number("abc"); // NaN
console.log(Number("abc")); // NaN


// 4. Falsy & Truthy
// - Test Boolean(0), Boolean("Hello"), Boolean(null), Boolean(undefined).
console.log(Boolean(0));           // false
console.log(Boolean("Hello"));    // true
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false


// - Write code that checks if username has a value. If not, display "Guest".

let username = "";
myTernary = username ? username : "Guest";
console.log(myTernary);


// 5. Objects

// - Create an object person with keys: name, age, email.

let person = {
    name: "Earl",
    age: 96,
    email: "e@email.com"
};
console.log(person);

// - Add a new key isStudent.
let isStudent = {key: "key"};

// - Access one property with dot notation, another with bracket notation.

console.log(person.age);           // dot notation
console.log(person["name"]);    // bracket notation

// - Add a nested object address with city and zip, then log the city.



// 6. Arrays
// - Create an array colors with 4 strings.
// - Log the first and last element.
// - Change the second element.
// - Create a nested array and log one of its inner values.
// - Use instanceof to check if colors is an array.



// 7. Operators
// - Log 15 + 7, 20 % 6, and 3 ** 4.
// - Use ++ and -- on a variable.
// - Create cartTotal = 100, then use += to add 10.



// 8. Logical Operators
// - Write an expression with && that is true.
// - Write an expression with || that is true.
// - Use ! on a value.
// - Predict and test: true && false || true
// - Predict and test: !"" || "Hello"



// 9. String Operators
// - Create two arrays of fruits and combine them with concat().
// - Use += to add text to a string.
// - Use a template literal to log "The answer is <a + b>".
// - Write a multi-line string with backticks.



// 10. Comparison & Ternary
// - Test 10 === "10", false == 0, "a" > "B".
// - Use a ternary: if age >= 18 log "You can vote", else "You cannot vote".
// - If cart >= 150 or points > 75, apply a 10% discount, otherwise keep the price.



// 11. User Input (browser only)
// - Ask the user for their name with prompt() and greet them.
// - Ask with confirm() if they want to continue. If yes, alert "Welcome back!".



// 🎯 Mini Project – Profile Setup 
// - Prompt the user for name, age, and favorite color.
// - Store them in an object.
// - Add an array of hobbies.
// - Log: "Hi, my name is <name>. I am <age> years old and my favorite color is <color>. 
//   My hobbies are: <list of hobbies>" Look up the .join() method to use for the list of hobbies. 
