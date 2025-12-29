let inputName = document.getElementById("inputName");
let colorselect = document.getElementById("colorselect");

let cardName = document.getElementById("cardName");



let circles = document.querySelectorAll("#circle");
let card = document.getElementById("card");
let chip = document.getElementById("chip");

inputName.addEventListener("blur", function () {
    inputName.style.borderColor = "red";
    inputName.style.borderStyle = "dotted";
});

inputName.addEventListener("input", function () {
    cardName.textContent = inputName.value;
})

colorselect.addEventListener("change", function () {
    if (colorselect.value == "red") {
        card.style.backgroundColor = "brown";
        chip.style.backgroundColor = "rgb(119, 39, 39)";
        circles.forEach(element => {
            element.style.backgroundColor = "rgb(172, 63, 63)";
        });
    }
    else if (colorselect.value == "blue") {
        card.style.backgroundColor = "rgb(46, 46, 160)"
        chip.style.backgroundColor = "rgba(17, 34, 103, 1)";
        circles.forEach(element => {
            element.style.backgroundColor = "rgba(20, 42, 128, 1)";
        });
    }
    else if (colorselect.value == "green") {
        card.style.backgroundColor = "rgba(53, 154, 105, 1)"
        chip.style.backgroundColor = "rgba(20, 96, 59, 1)";
        circles.forEach(element => {
            element.style.backgroundColor = "rgba(31, 107, 70, 1)";
        });
    }

});