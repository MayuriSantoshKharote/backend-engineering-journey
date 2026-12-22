
// ======================================
// NEXT PRACTICE: ENHANCED DARK MODE
// ======================================

let mode_btn = document.querySelector("#mode");

let current_mode = "light";

mode_btn.addEventListener("click", () => {

    if (current_mode === "light") {

        current_mode = "dark";

        document.querySelector("body").style.backgroundColor = "Black";

        document.querySelector("#mode").innerText = "dark mode";

        document.querySelector("#mode2").style.backgroundColor = "pink";

    } else {

        current_mode = "light";

        document.querySelector("body").style.backgroundColor = "lightgray";

        document.querySelector("#mode").innerText = "light mode";

        document.querySelector("#mode2").style.backgroundColor = "gray";

    }

    console.log(current_mode);

});
