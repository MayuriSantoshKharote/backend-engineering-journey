
// ==========================================
// DATE: 09/12/2026
// JAVASCRIPT LEARNING
// TOPICS: PROTOTYPES, SYNCHRONOUS,
// ASYNCHRONOUS, SETTIMEOUT AND CALLBACKS
// ==========================================


// ==========================================
// PART 1: PROTOTYPES
// ==========================================

// Creating an employee object

const employees = {
    name: "Mayuri Kharote",
    age: 21,
    salary: 50000
};


// Creating another object with a method

const employee = {
    calTax() {
        console.log("Tax is 10%");
    }
};


// Creating Mayuri object

const Mayuri = {
    salary: 50000
};


// Setting employee as the prototype of Mayuri

Mayuri.__proto__ = employee;


// Testing prototype inheritance

Mayuri.calTax();


// ==========================================
// PART 2: SYNCHRONOUS JAVASCRIPT
// ==========================================

// Synchronous:
// It means the code runs in a particular
// sequence of instructions.
//
// Each instruction waits for the previous
// instruction to finish before executing.


// ==========================================
// PART 3: ASYNCHRONOUS JAVASCRIPT
// ==========================================

// Asynchronous:
// Due to synchronous programming, sometimes
// important instructions get blocked because
// of previous instructions, which causes a
// delay in the UI.
//
// Async code execution allows the program
// to continue executing other instructions
// without waiting for a particular operation
// to finish.


// ==========================================
// PART 4: SETTIMEOUT
// ==========================================

// First way to write setTimeout

function hello() {
    console.log("Hello Mayuri");
}

setTimeout(hello, 3000);


// Second way to write setTimeout using arrow function

setTimeout(() => {
    console.log("Hello Mayu");
}, 4000);


// ==========================================
// PART 5: CALLBACK FUNCTIONS
// ==========================================

// Creating different mathematical functions

function sum(a, b) {
    return a + b;
}


function multiplication(a, b) {
    return a * b;
}


function divide(a, b) {
    return a / b;
}


function subtraction(a, b) {
    return a - b;
}


function power(a, b) {
    return a ** b;
}


// Creating a higher-order function
// that accepts another function as an argument

function calculation(a, b, operation) {
    return operation(a, b);
}


// Calling calculation() with different callbacks

console.log(calculation(2, 3, sum));

console.log(calculation(2, 3, multiplication));

console.log(calculation(2, 3, divide));

console.log(calculation(2, 3, power));

// Also testing subtraction

console.log(calculation(2, 3, subtraction));


// ==========================================
// END OF DAY 9 LEARNING
// ==========================================
