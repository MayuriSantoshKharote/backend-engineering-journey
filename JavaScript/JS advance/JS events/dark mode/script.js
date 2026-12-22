
// ======================================
// PRACTICE QUESTION
// Create a toggle button that changes the
// screen to dark mode when clicked and
// light mode when clicked again.
// ======================================

let mode_btn = document.querySelector("#mode");

let current_mode = "light";

mode_btn.addEventListener("click", () => {

    if (current_mode === "light") {

        current_mode = "dark";

        document.querySelector("body").style.backgroundColor = "Black";

    } else {

        current_mode = "light";

        document.querySelector("body").style.backgroundColor = "lightgray";

    }

    console.log(current_mode);

});
