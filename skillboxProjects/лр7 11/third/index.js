let products = ["Яблоки", "Молоко", "Хлеб", "Сыр", "Чай"];

const productList = document.getElementById('mainList');
const addButton = document.getElementById('addProduct');

function sortProducts() {
    products.sort((a, b) => {
        if (a < b) return -1;
        if (a > b) return 1;
        return 0;
    });
}

function displayProducts() {
    productList.innerHTML = '';
    
    products.forEach(product => {
        const listItem = document.createElement('li');
        listItem.textContent = product;
        productList.appendChild(listItem);
    });
}

function addProduct() {
    const productName = prompt('Введите название товара:');
    
    if (productName === null) {
        return;
    }
    
    if (productName.trim() === '') {
        alert('Название товара не введено!');
        return;
    }
    
    products.push(productName);
    sortProducts();
    displayProducts();
}

addButton.addEventListener('click', addProduct);

sortProducts();
displayProducts();