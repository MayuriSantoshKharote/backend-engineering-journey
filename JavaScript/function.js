
// Normal function
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));

// Arrow function
const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));

// Callback function
function calculate(a, b, operation) {
    return operation(a, b);
}

const result = calculate(10, 5, (x, y) => {
    return x + y;
});

console.log(result);

