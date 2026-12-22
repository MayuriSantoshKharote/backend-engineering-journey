
// ==========================================
// DATE: 12/12/2026
// JAVASCRIPT LEARNING
// TOPIC: CALLBACK HELL
// ==========================================


// ==========================================
// PART 1: CALLBACK HELL
// ==========================================

// Callback Hell is one of the difficult
// concepts for beginners.
//
// It occurs when multiple callbacks are
// nested inside one another, making the
// code difficult to read and maintain.


// ==========================================
// PART 2: GET DATA FUNCTION
// ==========================================

function getData(dataId, getNextData) {

    setTimeout(() => {

        console.log("data", dataId);

        if (getNextData) {
            getNextData();
        }

    }, 2000);

}


// ==========================================
// PART 3: CALLING getData() USING NESTED CALLBACKS
// ==========================================

getData(1, () => {

    console.log("getting data 2 ......");

    getData(2, () => {

        console.log("getting data 3 ......");

        getData(3, () => {

            console.log("getting data 4 ......");

            getData(4);

        });

    });

});


// ==========================================
// END OF DAY 12 LEARNING
// ==========================================
