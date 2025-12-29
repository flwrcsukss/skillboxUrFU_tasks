function greeting() {
    const username = prompt("Введите имя пользователя");
    if (!username) {
        throw new Error('Поле обязательно для заполнения');
    }
}

try {
    greeting();
}

catch (error) {
    alert(error.message);
}