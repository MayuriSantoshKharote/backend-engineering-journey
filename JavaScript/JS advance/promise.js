
//==========================================================================
// 14-12-2026
// PROMISES
//==========================================================================

// Promise contains 3 states:
// 1. Pending
// 2. Resolve (Fulfilled)
// 3. Reject (Rejected)

//==========================================================================
// BASIC PROMISE
//==========================================================================

let alpha = new Promise((resolve, reject) => {
    console.log("loading.... New chapter");
});

//==========================================================================
// PROMISE WITH RESOLVE
//==========================================================================

let alphaResolve = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("loading.... New chapter");
        resolve("Chapter loaded"); // Marks the promise as fulfilled
    }, 6000);
});

//==========================================================================
// PROMISE WITH REJECT
//==========================================================================

let cancel = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("your Item get cancel");
        reject("Item get cancel");
    }, 5000);
});

//==========================================================================
// .then()
//==========================================================================

const getParcel = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Your parcel deliver successfully");
            resolve("Successfully updated");
            // reject("Some Issue Occurs");
        }, 3000);
    });
};

let checkstatus = getParcel();

checkstatus.then((res) => {
    console.log("Your parcel will be shipped soon :)");
    console.log(res);
});

//==========================================================================
// .catch()
//==========================================================================

const getParcelError = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Your parcel delivery failed");
            reject("Some Issue Occurs");
        }, 3000);
    });
};

let checkError = getParcelError();

checkError.catch((err) => {
    console.log("Your parcel cannot be shipped :(");
    console.log(err);
});

//==========================================================================
// PROMISE CHAINING
//==========================================================================

// This is used when we want to perform tasks one after another.

function async1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data - 45875");
            resolve("success");
        }, 3000);
    });
}

function async2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data 2 - 4567515");
            resolve("success");
        }, 3000);
    });
}

console.log("Fetching data.......");

let promise1 = async1();

promise1.then((res) => {
    console.log("Fetching data 2......");
    return async2();
}).then((res) => {
    console.log("Both data fetched successfully!");
});
