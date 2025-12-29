let currentEditIndex = -1;
let films = JSON.parse(localStorage.getItem("films")) || [];

const filmNameInput = document.getElementById("filmName");
const filmGenreInput = document.getElementById("filmGenre");
const filmYearInput = document.getElementById("filmYear");
const isWatchedCheckbox = document.getElementById("isWatched");
const addFilmBtn = document.getElementById("addFilm");
const filmsTableBody = document.getElementById("bodyMain");
const deleteAllBtn = document.getElementById("deleteAllFilms");

const filterSearch = document.getElementById("filterSearch");
const filterGenre = document.getElementById("filterGenre");
const filterYear = document.getElementById("filterYear");
const filterWatched = document.getElementById("filterWatched");

let currentFilters = {
    search: '',
    genre: '',
    year: '',
    watched: ''
};

document.addEventListener('DOMContentLoaded', function () {
    renderTable();
    setupEventListeners();
});

function setupEventListeners() {
    addFilmBtn.addEventListener('click', handleAddFilm);

    deleteAllBtn.addEventListener('click', deleteAllFilms);

    filterSearch.addEventListener('input', function (e) {
        currentFilters.search = e.target.value.toLowerCase();
        renderTable();
    });

    filterGenre.addEventListener('input', function (e) {
        currentFilters.genre = e.target.value.toLowerCase();
        renderTable();
    });

    filterYear.addEventListener('input', function (e) {
        currentFilters.year = e.target.value;
        renderTable();
    });

    filterWatched.addEventListener('change', function (e) {
        currentFilters.watched = e.target.value;
        renderTable();
    });
}

function handleAddFilm() {
    if (!validateForm()) {
        return;
    }

    const film = {
        title: filmNameInput.value.trim(),
        genre: filmGenreInput.value.trim(),
        releaseYear: parseInt(filmYearInput.value),
        isWatched: isWatchedCheckbox.checked
    };
    films.push(film);

    saveToLocalStorage();
    renderTable();
    clearForm();
}

function validateForm() {
    let isValid = true;

    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });

    if (!filmNameInput.value.trim()) {
        document.getElementById('filmNameError').textContent = 'Пожалуйста, введите название фильма';
        document.getElementById('filmNameError').style.display = 'block';
        isValid = false;
    }

    if (!filmGenreInput.value.trim()) {
        document.getElementById('filmGenreError').textContent = 'Пожалуйста, введите жанр фильма';
        document.getElementById('filmGenreError').style.display = 'block';
        isValid = false;
    }

    const year = parseInt(filmYearInput.value);
    if (!filmYearInput.value) {
        document.getElementById('filmYearError').textContent = 'Пожалуйста, введите год';
        document.getElementById('filmYearError').style.display = 'block';
        isValid = false;
    }

    return isValid;
}

function clearForm() {
    filmNameInput.value = '';
    filmGenreInput.value = '';
    filmYearInput.value = '';
    isWatchedCheckbox.checked = false;

    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
}

function deleteFilm(index) {
    films.splice(index, 1);
    saveToLocalStorage();
    renderTable();
}

function deleteAllFilms() {
    films = [];
    saveToLocalStorage();
    renderTable();
}

function saveToLocalStorage() {
    localStorage.setItem("films", JSON.stringify(films));
}

function getFilteredFilms() {
    return films.filter(film => {
        if (currentFilters.search) {
            const searchTerm = currentFilters.search;
            if (!film.title.toLowerCase().includes(searchTerm)) {
                return false;
            }
        }

        if (currentFilters.genre) {
            const genreTerm = currentFilters.genre;
            if (!film.genre.toLowerCase().includes(genreTerm)) {
                return false;
            }
        }

        if (currentFilters.year) {
            if (film.releaseYear.toString() !== currentFilters.year) {
                return false;
            }
        }

        if (currentFilters.watched !== '') {
            if (film.isWatched.toString() !== currentFilters.watched) {
                return false;
            }
        }

        return true;
    });
}

function renderTable() {
    const filteredFilms = getFilteredFilms();

    filmsTableBody.innerHTML = '';

    for (let i = 0; i < filteredFilms.length; i++) {
        const film = filteredFilms[i];

        let originalIndex = -1;

        for (let j = 0; j < films.length; j++) {
            const originalFilm = films[j];
            if (originalFilm.title === film.title &&
                originalFilm.genre === film.genre &&
                originalFilm.releaseYear === film.releaseYear) {
                originalIndex = j;
                break;
            }
        }

        if (originalIndex !== -1) {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${film.title}</td>
                <td>${film.genre}</td>
                <td>${film.releaseYear}</td>
                <td>${film.isWatched ? "Да" : "Нет"}</td>
                <td>
                    <div class="action-buttons">
                        <button class="delete-btn" onclick="deleteFilm(${originalIndex})">Удалить</button>
                    </div>
                </td>
            `;

            filmsTableBody.appendChild(row);
        }
    }
}

window.deleteFilm = deleteFilm;