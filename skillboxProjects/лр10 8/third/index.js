const main = document.getElementById("main");
const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");

increase.addEventListener("click", function() {
    let nums = Array.from(main.children);

    nums.sort(function(a, b) {
        let numA = parseInt(a.innerText);
        let numB = parseInt(b.innerText);
        return numA - numB;
    });

    while (main.firstChild) {
        main.lastChild.remove();
    }

    nums.forEach(function(node) {
        main.appendChild(node);
    });
});

decrease.addEventListener("click", function() {
    let nums = Array.from(main.children);

    nums.sort(function(a, b) {
        let numA = parseInt(a.innerText);
        let numB = parseInt(b.innerText);
        return numB - numA;
    });

    while (main.firstChild) {
        main.lastChild.remove();
    }

    nums.forEach(function(node) {
        main.appendChild(node);
    });
});