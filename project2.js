
// ==========================================
// 1. VARIABLE SCOPE
// ==========================================

let globalName = "JavaScript";

function scopeExample() {
    let localName = "Node.js";
    console.log(globalName);
    console.log(localName);
}

scopeExample();

// ==========================================
// 2. HOISTING
// ==========================================

console.log(hoistedVar);
var hoistedVar = 100;

// Function declaration hoisting
sayHello();

function sayHello() {
    console.log("Hello World!");
}

// ==========================================
// 3. NULL, UNDEFINED AND NAN
// ==========================================

let value1 = null;
let value2;
let value3 = "Hello" / 2;

console.log(value1);
console.log(value2);
console.log(value3);
console.log(Number.isNaN(value3));

// ==========================================
// 4. MATH METHODS
// ==========================================

console.log(Math.round(4.6));
console.log(Math.floor(4.9));
console.log(Math.ceil(4.1));
console.log(Math.sqrt(64));
console.log(Math.pow(2, 3));
console.log(Math.abs(-25));
console.log(Math.max(10, 20, 30));
console.log(Math.min(10, 20, 30));
console.log(Math.random());

let randomNumber = Math.floor(Math.random() * 100) + 1;
console.log("Random number:", randomNumber);

// ==========================================
// 5. ARRAY ADVANCED METHODS
// ==========================================

let nums = [10, 20, 30, 40, 50];

// some
console.log(nums.some(num => num > 40));

// every
console.log(nums.every(num => num > 5));

// sort
let values = [50, 10, 100, 5];
values.sort((a, b) => a - b);
console.log(values);

// reverse
values.reverse();
console.log(values);

// slice
console.log(nums.slice(1, 3));

// splice
let fruits = ["Apple", "Banana", "Orange"];
fruits.splice(1, 1, "Mango");
console.log(fruits);

// flat
let nestedArray = [1, 2, [3, 4], [5, 6]];
console.log(nestedArray.flat());

// ==========================================
// 6. ARRAY DESTRUCTURING ADVANCED
// ==========================================

let colors = ["Red", "Green", "Blue", "Yellow"];

let [color1, color2, ...remainingColors] = colors;

console.log(color1);
console.log(color2);
console.log(remainingColors);

// ==========================================
// 7. OBJECT METHODS
// ==========================================

let car = {
    brand: "BMW",
    model: "X5",
    year: 2024
};

console.log(Object.keys(car));
console.log(Object.values(car));
console.log(Object.entries(car));

console.log(car.hasOwnProperty("brand"));

Object.freeze(car);

// ==========================================
// 8. OBJECT SPREAD
// ==========================================

let user1 = {
    name: "Rahul",
    age: 22
};

let updatedUser = {
    ...user1,
    city: "Hyderabad",
    age: 23
};

console.log(updatedUser);

// ==========================================
// 9. HIGHER ORDER FUNCTIONS
// ==========================================

function operation(a, b, callback) {
    return callback(a, b);
}

function addition(a, b) {
    return a + b;
}

function division(a, b) {
    return a / b;
}

console.log(operation(10, 5, addition));
console.log(operation(10, 5, division));

// ==========================================
// 10. CLOSURES
// ==========================================

function counter() {
    let count = 0;

    return function() {
        count++;
        console.log("Count:", count);
    };
}

let increment = counter();

increment();
increment();
increment();

// ==========================================
// 11. RECURSION
// ==========================================

function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log("Factorial:", factorial(5));

// ==========================================
// 12. SET TIMEOUT
// ==========================================

console.log("Start");

setTimeout(() => {
    console.log("Executed after 2 seconds");
}, 2000);

console.log("End");

// ==========================================
// 13. SET INTERVAL
// ==========================================

let count = 1;

let interval = setInterval(() => {
    console.log("Timer:", count);
    count++;

    if (count > 5) {
        clearInterval(interval);
    }
}, 1000);

// ==========================================
// 14. PROMISE ALL
// ==========================================

let promise1 = Promise.resolve("Task 1 completed");
let promise2 = Promise.resolve("Task 2 completed");
let promise3 = Promise.resolve("Task 3 completed");

Promise.all([promise1, promise2, promise3])
    .then(results => {
        console.log(results);
    })
    .catch(error => {
        console.log(error);
    });

// ==========================================
// 15. PROMISE RACE
// ==========================================

let task1 = new Promise(resolve => {
    setTimeout(() => resolve("Task 1"), 2000);
});

let task2 = new Promise(resolve => {
    setTimeout(() => resolve("Task 2"), 1000);
});

Promise.race([task1, task2])
    .then(result => console.log("Winner:", result));

// ==========================================
// 16. MAP, FILTER AND REDUCE
// ==========================================

let students = [
    { name: "Rahul", marks: 90 },
    { name: "Arun", marks: 75 },
    { name: "Priya", marks: 95 },
    { name: "Kiran", marks: 40 }
];

let passedStudents = students.filter(student => student.marks >= 50);

console.log("Passed students:", passedStudents);

let studentNames = students.map(student => student.name);

console.log("Names:", studentNames);

let totalMarks = students.reduce((total, student) => {
    return total + student.marks;
}, 0);

console.log("Total marks:", totalMarks);

// ==========================================
// 17. CLASSES WITH GETTERS AND SETTERS
// ==========================================

class Person {
    constructor(name, age) {
        this.name = name;
        this._age = age;
    }

    get age() {
        return this._age;
    }

    set age(newAge) {
        if (newAge > 0) {
            this._age = newAge;
        }
    }
}

let person1 = new Person("Rahul", 22);

console.log(person1.age);

person1.age = 25;

console.log(person1.age);

// ==========================================
// 18. STATIC METHODS
// ==========================================

class Calculator {
    static add(a, b) {
        return a + b;
    }

    static multiply(a, b) {
        return a * b;
    }
}

console.log(Calculator.add(10, 20));
console.log(Calculator.multiply(5, 4));

// ==========================================
// 19. REGULAR EXPRESSIONS
// ==========================================

let text = "JavaScript is amazing";

console.log(/JavaScript/.test(text));
console.log(text.match(/a/g));
console.log(text.replace(/amazing/, "powerful"));

// Email format example (basic check)
let email = "student@gmail.com";

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(emailPattern.test(email));

// ==========================================
// 20. MAP ARRAY TO OBJECT
// ==========================================

let products = [
    ["Laptop", 50000],
    ["Mobile", 20000],
    ["Tablet", 15000]
];

let productObject = Object.fromEntries(products);

console.log(productObject);

// ==========================================
// 21. OPTIONAL DEFAULT VALUES
// ==========================================

function displayUser(name = "Guest", city = "Unknown") {
    console.log(`Name: ${name}, City: ${city}`);
}

displayUser("Rahul", "Hyderabad");
displayUser();

// ==========================================
// 22. STRING ADVANCED METHODS
// ==========================================

let sentence = "Learn JavaScript Programming";

console.log(sentence.startsWith("Learn"));
console.log(sentence.endsWith("Programming"));
console.log(sentence.split(" "));
console.log(sentence.charAt(0));
console.log(sentence.repeat(2));

// ==========================================
// 23. BITWISE OPERATORS
// ==========================================

console.log(5 & 1);
console.log(5 | 1);
console.log(5 ^ 1);
console.log(5 << 1);
console.log(5 >> 1);

// ==========================================
// 24. OPTIONAL CHAINING
// ==========================================

let profile = {
    name: "Rahul",
    skills: {
        language: "JavaScript"
    }
};

console.log(profile.skills?.language);
console.log(profile.address?.city);

// ==========================================
// 25. FINAL OUTPUT
// ==========================================

console.log("JavaScript Part 2 Completed!");
