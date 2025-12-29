const main = document.getElementById("main");
const add = document.getElementById("add");
const del = document.getElementById("del");

add.addEventListener("click", function() {
    let li = document.createElement("li");
    li.textContent = "Новый элемент списка";
    main.appendChild(li);
});

del.addEventListener("click", function() {
    main.removeChild(main.lastElementChild);
});