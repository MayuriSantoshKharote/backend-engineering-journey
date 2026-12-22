
// ======================================
// DAY 3: JAVASCRIPT EVENTS
// Date: 07/12/2026
// ======================================


// PART 1: onclick event

let btn = document.querySelector("#btn");

btn.onclick = () => {
    console.log("Button was clicked");
};


// PART 2: ondblclick event

let doubleBtn = document.querySelector("#doubleBtn");

doubleBtn.ondblclick = () => {
    console.log("Button was clicked twice");
    alert("Second file saved successfully");
};


// PART 3: onmouseover event

let box = document.querySelector("#box");

box.onmouseover = () => {
    console.log("You are on the div");
};


// PART 4: Addition using onmouseover event

let additionBox = document.querySelector("#additionBox");

additionBox.onmouseover = () => {

    function addition() {
        let num1 = prompt("Enter the first number");
        let num2 = prompt("Enter the second number");

        let sum = Number(num1) + Number(num2);

        alert(`The sum of ${num1} and ${num2} is ${sum}`);
        console.log(`The sum is ${sum}`);
    }

    addition();
};
