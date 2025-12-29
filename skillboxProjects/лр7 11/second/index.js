let heights = [150, 165, 170, 155, 180, 160];
let filterValue = null;

const heightList = document.getElementById('mainList');
const addButton = document.getElementById('addHeight');
const filterButton = document.getElementById('filter');

function displayHeights() {
    heightList.innerHTML = '';
    
    let heightsToShow = heights;
    
    if (filterValue !== null) {
        heightsToShow = heights.filter(height => height >= filterValue);
    }
    
    heightsToShow.forEach(height => {
        const listItem = document.createElement('li');
        listItem.textContent = `${height} см`;
        heightList.appendChild(listItem);
    });
}

function addHeight() {
    const input = prompt('Введите рост ученика (в см):');
    
    if (input === null) {
        return;
    }
    
    if (input.trim() === '') {
        alert('Рост не введён!');
        return;
    }
    
    const height = Number(input);
    
    if (isNaN(height)) {
        alert('Введите число!');
        return;
    }
    
    heights.push(height);
    displayHeights();
}

function filterHeights() {
    const input = prompt('Введите минимальный рост (в см):');
    
    if (input === null) {
        return;
    }
    
    if (input.trim() === '') {
        filterValue = null;
    } else {
        const value = Number(input);
        
        if (isNaN(value)) {
            alert('Введите число!');
            return;
        }
        
        filterValue = value;
    }
    
    displayHeights();
}

addButton.addEventListener('click', addHeight);
filterButton.addEventListener('click', filterHeights);

displayHeights();