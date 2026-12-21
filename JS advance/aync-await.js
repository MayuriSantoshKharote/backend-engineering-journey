
//==========================================================================
// 18-12-2026
// ASYNC - AWAIT
//==========================================================================

// As a backend learning student, I personally love this concept.
// It is actually easier to understand than callback hell.

//==========================================================================
// ASYNC
//==========================================================================

// An async function always returns a Promise.


//==========================================================================
// AWAIT
//==========================================================================

// Await pauses the execution of its surrounding async function
// until the Promise settles.

//==========================================================================
// 1. BASIC ASYNC-AWAIT
//==========================================================================

function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Today's weather is sunny");
            resolve(200);
        }, 4000);
    });
}

async function getWeather() {
    await api();
}

getWeather();


//==========================================================================
// 2. USING MULTIPLE AWAIT STATEMENTS
//==========================================================================

function api2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Hello World");
            resolve(200);
        }, 3000);
    });
}

function apiWeather() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Today's weather is sunny");
            resolve(200);
        }, 2000);
    });
}

async function getWeatherData() {
    await apiWeather();
    await api2();
}

getWeatherData();


//==========================================================================
// 3. IIFE (Immediately Invoked Function Expression)
//==========================================================================

// IIFE is a JavaScript function that executes immediately
// after it is defined, without needing to call it separately.

// We can use IIFE when we want to execute a function only once
// at the point where it is defined.

//==========================================================================
// ASYNC-AWAIT WITH IIFE
//==========================================================================

function apiHello() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Hello World");
            resolve(200);
        }, 3000);
    });
}

function apiWeatherInfo() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Today's weather is sunny");
            resolve(200);
        }, 2000);
    });
}

// IIFE function

(async function () {
    await apiWeatherInfo();
    await apiHello();
})();
