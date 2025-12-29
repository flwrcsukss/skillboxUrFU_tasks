let addFilm = document.getElementById("addFilm");
let bodyMain = document.getElementById("bodyMain");
let editMode = false;
let currentEditIndex = -1;

function handleFromSumbmit(event) {
    const title = document.getElementById("filmName").value;
    const genre = document.getElementById("filmGenre").value;
    const releaseYear = document.getElementById("filmYear").value;
    const isWatchedCheckbox = document.getElementById("isWatched");

    if (!title || !genre || !releaseYear) {
        alert("Пожалуйста, заполните все поля!");
        return;
    }

    const film = {
        title,
        genre,
        releaseYear,
        isWatched: isWatchedCheckbox.checked
    }

    if (editMode) {
        updateFilmInStorage(film, currentEditIndex);
    } else {
        addFilmToStorage(film);
    }
}

function addFilmToStorage(film) {
    const films = JSON.parse(localStorage.getItem("films")) || [];
    films.push(film);
    localStorage.setItem("films", JSON.stringify(films));
    renderTable();
    clearForm();
}

function updateFilmInStorage(film, index) {
    const films = JSON.parse(localStorage.getItem("films")) || [];
    if (index >= 0 && index < films.length) {
        films[index] = film;
        localStorage.setItem("films", JSON.stringify(films));
        renderTable();
        exitEditMode();
        clearForm();
    }
}

function renderTable() {
    const films = JSON.parse(localStorage.getItem("films")) || [];

    const filmTableBody = document.getElementById("bodyMain");
    filmTableBody.innerHTML = "";

    films.forEach((film, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${film.title}</td>
            <td>${film.genre}</td>
            <td>${film.releaseYear}</td>
            <td>${film.isWatched ? "Да" : "Нет"}</td>
            <td>
            <button class="edit-btn" data-index="${index}">Редактировать</button>
            <button class="delete-btn" data-index="${index}">Удалить</button>
            </td>
        `;
        filmTableBody.appendChild(row);
    });

    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', function () {
            const index = parseInt(this.getAttribute('data-index'));
            startEditMode(index);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function () {
            const index = parseInt(this.getAttribute('data-index'));
            deleteFilm(index);
        });
    });
}

function startEditMode(index) {
    const films = JSON.parse(localStorage.getItem("films")) || [];

    if (index >= 0 && index < films.length) {
        const film = films[index];

        document.getElementById("filmName").value = film.title;
        document.getElementById("filmGenre").value = film.genre;
        document.getElementById("filmYear").value = film.releaseYear;
        document.getElementById("isWatched").checked = film.isWatched;

        editMode = true;
        currentEditIndex = index;

        addFilm.textContent = "Завершить редактирование";

        addCancelButton();
    }
}

function addCancelButton() {
    const existingCancelBtn = document.getElementById("cancelEditBtn");
    if (existingCancelBtn) {
        existingCancelBtn.remove();
    }

    const cancelBtn = document.createElement("button");
    cancelBtn.id = "cancelEditBtn";
    cancelBtn.textContent = "Отмена";
    cancelBtn.style.marginLeft = "10px";
    cancelBtn.style.backgroundColor = "#dc3545";

    cancelBtn.addEventListener("click", function () {
        exitEditMode();
        clearForm();
    });

    addFilm.after(cancelBtn);
}

function exitEditMode() {
    editMode = false;
    currentEditIndex = -1;
    addFilm.textContent = "Добавить фильм";

    const cancelBtn = document.getElementById("cancelEditBtn");
    if (cancelBtn) {
        cancelBtn.remove();
    }
}

function clearForm() {
    document.getElementById("filmName").value = "";
    document.getElementById("filmGenre").value = "";
    document.getElementById("filmYear").value = "";
    document.getElementById("isWatched").checked = false;
}

function deleteFilm(index) {
    const films = JSON.parse(localStorage.getItem("films")) || [];

    if (index >= 0 && index < films.length) {
        films.splice(index, 1);
        localStorage.setItem("films", JSON.stringify(films));

        renderTable();
        if (index === currentEditIndex) {
            exitEditMode();
            clearForm();
        }
    }
}

addFilm.addEventListener("click", function () {
    handleFromSumbmit();
});

renderTable();