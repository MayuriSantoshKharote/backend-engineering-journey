
// 1. Creating an array
const numbers = [10, 20, 30, 40, 50];

// 2. Accessing elements
console.log(numbers[0]);
console.log(numbers[2]);

// 3. Adding elements
numbers.push(60);
console.log(numbers);

// 4. Removing the last element
numbers.pop();
console.log(numbers);

// 5. Looping through an array
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
