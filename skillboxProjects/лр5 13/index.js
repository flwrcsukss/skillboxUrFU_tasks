const ul = document.getElementById("cart");

function addToCart(event) {
    console.log(event)
    var li = document.createElement("li");
    li.textContent = event;
    ul.appendChild(li);
};