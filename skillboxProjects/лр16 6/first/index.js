function hello() {
    console.log('Skill');
}

try {
    hello(); //1) неправильно написано название функции(было helo())
}

catch (error) { //2) когда мы "ловим" ошибку, было бы хорошо 1 - хотя бы иметь колбэк, что мы ее поймали, \
// 2 - иметь информацию об этой ошибке, чтобы понять, как с ней бороться

    console.log(error.message);
}

console.log('complete');

