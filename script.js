
// ==================================
// DAY 2: DOM MANIPULATION
// ==================================


// PART 1: Selecting and updating elements

let heading = document.querySelector("p");

console.log(heading.innerText);

heading.innerText = heading.innerText +
    " This is me Mayuri, an AI and Backend Engineer!";


// Selecting multiple elements

let boxes = document.querySelectorAll(".box");

console.log(boxes);

boxes[0].innerText += " Hello, I am Mayuri Kharote";
boxes[1].innerText += " Hello";
boxes[2].innerText += " Hello, Mayuri Kharote";


// Updating elements using a for...of loop

let index = 1;

for (let box of boxes) {
    box.innerText = `New value for this div is ${index}`;
    index++;
}


// ==================================
// PART 2: ATTRIBUTE MANIPULATION
// ==================================

let paragraph = document.querySelector("p");

let paragraphClass = paragraph.getAttribute("class");

console.log(paragraphClass);


let container = document.querySelector("#container");

let containerId = container.getAttribute("id");

console.log(containerId);


// ==================================
// PART 3: CREATING AND INSERTING ELEMENTS
// ==================================

// Create a button and append it

let appendButton = document.createElement("button");

appendButton.innerText = "Append Button";

container.append(appendButton);


// Create a button and prepend it

let prependButton = document.createElement("button");

prependButton.innerText = "Prepend Button";

container.prepend(prependButton);


// Create a button before the container

let beforeButton = document.createElement("button");

beforeButton.innerText = "Before Button";

container.before(beforeButton);


// Create a button after the container

let afterButton = document.createElement("button");

afterButton.innerText = "After Button";

container.after(afterButton);
