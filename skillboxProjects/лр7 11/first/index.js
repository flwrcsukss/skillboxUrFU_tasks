let books = [
    "Война и мир",
    "Преступление и наказание",
    "Мастер и Маргарита",
    "1984",
    "Гарри Поттер"
];

const bookList = document.getElementById('mainList');
const addButton = document.getElementById('addBook');
const searchButton = document.getElementById('search');

function displayBooks() {
    bookList.innerHTML = '';

    books.forEach(function (book, index) {
        const listItem = document.createElement('li');
        listItem.textContent = book;
        listItem.setAttribute('data-index', index);
        bookList.appendChild(listItem);
    });
}

function addBook() {
    const bookName = prompt('Введите название книги:');

    if (bookName === null) {
        return;
    }

    if (bookName.trim() === '') {
        alert('Название книги не введено!');
        return;
    }

    books.push(bookName);

    displayBooks();
}

function searchBook() {
    const searchName = prompt('Введите название книги для поиска:');

    if (searchName === null) {
        return;
    }

    if (searchName.trim() === '') {
        alert('Название для поиска не введено!');
        return;
    }

    const allBooks = bookList.querySelectorAll('li');
    allBooks.forEach(book => {
        book.classList.remove('found');
    });

    let found = false;

    books.forEach(function (book, index) {
        bookElement = bookList.querySelector(`li[data-index="${index}"]`);
        bookElement.style.color = "black";
    });

    books.forEach(function (book, index) {
        if (book.toLowerCase().includes(searchName.toLowerCase())) {
            const bookElement = bookList.querySelector(`li[data-index="${index}"]`);
            if (bookElement) {
                bookElement.classList.add('found');
                found = true;
            }
            bookElement.style.color = "red";
        }
    });

    if (!found) {
        alert('Книга не найдена!');
    }
}

addButton.addEventListener('click', addBook);
searchButton.addEventListener('click', searchBook);

displayBooks();