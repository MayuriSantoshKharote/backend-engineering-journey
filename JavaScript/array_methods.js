
const numbers = [1, 2, 3, 4, 5];

// forEach()
numbers.forEach((num) => {
    console.log(num);
});

// map()
const squares = numbers.map((num) => {
    return num * num;
});

console.log(squares);

// filter()
const evenNumbers = numbers.filter((num) => {
    return num % 2 === 0;
});

console.log(evenNumbers);
