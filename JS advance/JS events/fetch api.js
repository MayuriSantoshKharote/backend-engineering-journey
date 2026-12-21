
//==========================================================================
// 21-12-2026
// FETCH API
//==========================================================================

// Fetch API is used to make HTTP requests and get data from APIs.

// API URL
const URL = "https://jsonplaceholder.typicode.com/posts/1";

//==========================================================================
// 1. FETCH API
//==========================================================================

let promise = fetch(URL);
console.log(promise);

// fetch() returns a Promise.


//==========================================================================
// 2. FETCH API USING ASYNC-AWAIT
//==========================================================================

const post = async () => {
    let promise = await fetch(URL);
    console.log(promise);
};

post();


//==========================================================================
// 3. JSON METHOD()
//==========================================================================

const getPost = async () => {
    console.log("Loading..........");

    let response = await fetch(URL);
    console.log(response);

    let data = await response.json();
    console.log(data);
};

getPost();

// response.json() reads the response body and converts JSON into
// a JavaScript object. It also returns a Promise.


//==========================================================================
// 4. PRINTING TEXT ON WEBPAGE
//==========================================================================

// HTML should contain an element with id="fact".

const factpara = document.querySelector("#fact");

const displayPost = async () => {
    console.log("Loading..........");

    let response = await fetch(URL);
    console.log(response);

    let data = await response.json();

    console.log(data.id);

    factpara.innerText = data.title;
};

displayPost();


//==========================================================================
// 5. PRINTING TEXT ON WEBPAGE BY CLICKING THE BUTTON
//==========================================================================

// HTML should contain:
// <p id="fact">Click the button to load a post</p>
// <button id="btn">Get Post</button>

const factparaBtn = document.querySelector("#fact");
const btn = document.querySelector("#btn");

const getPostOnClick = async () => {
    console.log("Loading..........");

    let response = await fetch(URL);
    console.log(response);

    let data = await response.json();

    console.log(data.id);

    factparaBtn.innerText = data.title;
};

btn.addEventListener("click", getPostOnClick);
