

let addButton = document.getElementById("addButton");

addButton.addEventListener("click", function() {
    let product = document.getElementById("product");
    let weight = document.getElementById("weight");
    let distance = document.getElementById("distance");

    let tableBody = document.getElementById("tableBody");

    let tr = document.createElement("tr");

    let td1 = document.createElement("td");
    td1.textContent = product.value;

    let td2 = document.createElement("td");
    td2.textContent = weight.value;


    let td3 = document.createElement("td");
    td3.textContent = distance.value

    let td4 = document.createElement("td");
    td4.textContent = (distance.value * weight.value) / 10

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    tableBody.appendChild(tr);
})