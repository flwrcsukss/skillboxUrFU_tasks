const networkNotification = document.getElementById('networkNotification');
const slowNotification = document.getElementById('slowNotification');
const okNotification = document.getElementById('okNotification');

let hasNetworkError = false;
let hasSlowConnection = false;

function showNotification(type) {
    networkNotification.style.display = 'none';
    slowNotification.style.display = 'none';
    okNotification.style.display = 'none';

    if (type === 'networkError') {
        networkNotification.style.display = 'block';
        hasNetworkError = true;
        hasSlowConnection = false;
    } else if (type === 'slowConnection') {
        slowNotification.style.display = 'block';
        hasSlowConnection = true;
        hasNetworkError = false;
    } else if (type === 'ok') {
        okNotification.style.display = 'block';

        setTimeout(() => {
            okNotification.style.display = 'none';
        }, 3000);
        hasNetworkError = false;
        hasSlowConnection = false;
    }
}

async function checkConnection() {
    const url = 'https://sb-film.skillbox.cc/ping';
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1000);

    try {
        const startTime = Date.now();

        const response = await fetch(url, {
            method: 'POST',
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        const endTime = Date.now();
        const responseTime = endTime - startTime;

        if (response.ok) {
            if (responseTime > 500) {
                showNotification('slowConnection');
            }
            else {
                if (hasNetworkError || hasSlowConnection) {
                    showNotification('ok');
                }
            }
        }
        else {
            showNotification('networkError');
        }

    }
    catch (error) {
        clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
            showNotification('networkError');
        }
        else {
            showNotification('networkError');
        }
    }
}

setInterval(checkConnection, 5000);

window.addEventListener('load', () => {
    checkConnection();
});