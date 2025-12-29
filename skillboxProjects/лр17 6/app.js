(function() {
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU');
    }

    window.AppModule = {
        showPage: function(pageName) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageName + 'Page').classList.add('active');
        },
        
        showPreloader: function() {
            document.getElementById('preloader').classList.remove('hidden');
        },
        
        hidePreloader: function() {
            document.getElementById('preloader').classList.add('hidden');
        },
        
        renderTable: function() {
            const items = window.StorageModule.getItems();
            const tbody = document.getElementById('tableBody');
            
            if (items.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="empty">Список пуст</td></tr>';
                return;
            }
            
            tbody.innerHTML = items.map(item => `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.shelf}</td>
                    <td>${item.weight} кг</td>
                    <td>${formatDate(item.storageTime)}</td>
                    <td><button class="btn btnDanger" data-remove="${item.id}">Удалить</button></td>
                </tr>
            `).join('');
        },

        formatDate: formatDate
    };
})();
