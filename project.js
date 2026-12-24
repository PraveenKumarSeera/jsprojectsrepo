
// ==========================================
// 1. VARIABLES (var, let, const)
// ==========================================

var name = "Rahul";
let age = 21;
const country = "India";

console.log("Name:", name);
console.log("Age:", age);
console.log("Country:", country);

// ==========================================
// 2. DATA TYPES
// ==========================================

let username = "Rahul";       // String
let marks = 90;               // Number
let isStudent = true;         // Boolean
let salary;                    // Undefined
let emptyValue = null;        // Null
let bigNumber = 123456789n;   // BigInt

console.log(typeof username);
console.log(typeof marks);
console.log(typeof isStudent);
console.log(typeof salary);
console.log(typeof emptyValue);

// ==========================================
// 3. OPERATORS
// ==========================================

// Arithmetic operators
let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);

// Comparison operators
console.log(a > b);
console.log(a < b);
console.log(a == b);
console.log(a === b);
console.log(a != b);

// Logical operators
console.log(a > 5 && b < 10);
console.log(a > 15 || b < 10);
console.log(!(a > b));

// Assignment operators
let x = 10;
x += 5;
x -= 2;
x *= 2;
console.log(x);

// ==========================================
// 4. TYPE CONVERSION
// ==========================================

let numberString = "100";

let convertedNumber = Number(numberString);
let convertedString = String(500);
let convertedBoolean = Boolean(1);

console.log(convertedNumber);
console.log(convertedString);
console.log(convertedBoolean);

// ==========================================
// 5. CONDITIONAL STATEMENTS
// ==========================================

let studentMarks = 75;

if (studentMarks >= 90) {
    console.log("Grade A");
} else if (studentMarks >= 75) {
    console.log("Grade B");
} else if (studentMarks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Switch statement
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}

// Ternary operator
let result = age >= 18 ? "Adult" : "Minor";
console.log(result);

// ==========================================
// 6. LOOPS
// ==========================================

// For loop
for (let i = 1; i <= 5; i++) {
    console.log("For loop:", i);
}

// While loop
let i = 1;

while (i <= 5) {
    console.log("While loop:", i);
    i++;
}

// Do while loop
let j = 1;

do {
    console.log("Do while:", j);
    j++;
} while (j <= 5);

// For of loop
let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
    console.log(fruit);
}

// For in loop
let person = {
    name: "Rahul",
    age: 21,
    city: "Hyderabad"
};

for (let key in person) {
    console.log(key, person[key]);
}

// Break and Continue
for (let k = 1; k <= 5; k++) {
    if (k === 3) continue;
    if (k === 5) break;
    console.log(k);
}

// ==========================================
// 7. FUNCTIONS
// ==========================================

// Normal function
function greet() {
    console.log("Hello JavaScript");
}

greet();

// Function with parameters
function add(num1, num2) {
    return num1 + num2;
}

console.log(add(10, 20));

// Function expression
const subtract = function(a, b) {
    return a - b;
};

console.log(subtract(20, 5));

// Arrow function
const multiply = (a, b) => a * b;

console.log(multiply(5, 4));

// Default parameters
function welcome(user = "Guest") {
    console.log("Welcome", user);
}

welcome();
welcome("Rahul");

// ==========================================
// 8. ARRAYS
// ==========================================

let colors = ["Red", "Green", "Blue"];

console.log(colors);
console.log(colors[0]);
console.log(colors.length);

// Add elements
colors.push("Yellow");
colors.unshift("Black");

// Remove elements
colors.pop();
colors.shift();

// Array methods
console.log(colors.indexOf("Green"));
console.log(colors.includes("Blue"));

// forEach
colors.forEach(function(color) {
    console.log(color);
});

// map
let numbers = [1, 2, 3, 4, 5];

let doubled = numbers.map(num => num * 2);
console.log(doubled);

// filter
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

// reduce
let total = numbers.reduce((sum, num) => sum + num, 0);
console.log(total);

// find
console.log(numbers.find(num => num > 3));

// ==========================================
// 9. STRINGS
// ==========================================

let message = "JavaScript is easy";

console.log(message.length);
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message.includes("easy"));
console.log(message.indexOf("Script"));
console.log(message.slice(0, 10));
console.log(message.replace("easy", "powerful"));
console.log(message.trim());

// Template literals
let firstName = "Rahul";
let greeting = `Hello ${firstName}!`;
console.log(greeting);

// ==========================================
// 10. OBJECTS
// ==========================================

let employee = {
    name: "Rahul",
    age: 25,
    salary: 30000,

    // Object method
    display: function() {
        console.log("Employee:", this.name);
    }
};

console.log(employee.name);
console.log(employee["age"]);

employee.city = "Hyderabad";
employee.salary = 35000;

employee.display();

console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));

// ==========================================
// 11. DESTRUCTURING
// ==========================================

// Array destructuring
let [first, second] = ["Apple", "Banana"];

console.log(first, second);

// Object destructuring
let { name: employeeName, age: employeeAge } = employee;

console.log(employeeName, employeeAge);

// Spread operator
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5];

console.log(arr2);

// Rest operator
function sumAll(...values) {
    return values.reduce((sum, value) => sum + value, 0);
}

console.log(sumAll(10, 20, 30));

// ==========================================
// 12. SET AND MAP
// ==========================================

// Set - stores unique values
let uniqueNumbers = new Set([1, 2, 2, 3, 4]);

uniqueNumbers.add(5);
uniqueNumbers.delete(1);

console.log(uniqueNumbers);

// Map - key-value pairs
let student = new Map();

student.set("name", "Rahul");
student.set("age", 21);

console.log(student.get("name"));
console.log(student.has("age"));

// ==========================================
// 13. ERROR HANDLING
// ==========================================

try {
    let answer = 10 / 0;
    console.log(answer);

    throw new Error("Example error");

} catch (error) {
    console.log("Error:", error.message);

} finally {
    console.log("Finally block executed");
}

// ==========================================
// 14. CALLBACK FUNCTION
// ==========================================

function calculate(a, b, callback) {
    let result = a + b;
    callback(result);
}

calculate(10, 20, function(result) {
    console.log("Callback result:", result);
});

// ==========================================
// 15. PROMISES
// ==========================================

let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject("Operation failed");
    }
});

myPromise
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Promise completed"));

// ==========================================
// 16. ASYNC / AWAIT
// ==========================================

function getData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data received");
        }, 1000);
    });
}

async function fetchData() {
    try {
        let data = await getData();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

fetchData();

// ==========================================
// 17. CLASSES AND OBJECTS
// ==========================================

class Animal {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }

    makeSound() {
        console.log(this.name, "says", this.sound);
    }
}

let dog = new Animal("Dog", "Bark");
dog.makeSound();

// Inheritance
class Dog extends Animal {
    constructor(name) {
        super(name, "Woof");
    }
}

let myDog = new Dog("Tommy");
myDog.makeSound();

// ==========================================
// 18. DATE
// ==========================================

let currentDate = new Date();

console.log(currentDate);
console.log(currentDate.getFullYear());
console.log(currentDate.getMonth() + 1);
console.log(currentDate.getDate());

// ==========================================
// 19. JSON
// ==========================================

let user = {
    name: "Rahul",
    age: 21
};

// Object to JSON string
let jsonData = JSON.stringify(user);
console.log(jsonData);

// JSON string to object
let parsedData = JSON.parse(jsonData);
console.log(parsedData.name);

// ==========================================
// 20. OPTIONAL CHAINING AND NULLISH COALESCING
// ==========================================

let userDetails = {
    name: "Rahul",
    address: {
        city: "Hyderabad"
    }
};

console.log(userDetails.address?.city);
console.log(userDetails.contact?.phone);

let userAge = null;
console.log(userAge ?? 18);

// ==========================================
// END OF JAVASCRIPT BASICS
// ==========================================

console.log("All JavaScript basic concepts completed!");
