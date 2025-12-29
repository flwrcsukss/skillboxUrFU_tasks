(function() {
    let sortConfig = { column: null, direction: 'asc' };

    function initWarehousePage() {
        document.getElementById('addButton').addEventListener('click', function() {
            window.AppModule.showPage('add');
        });
        
        document.getElementById('warehouseTable').addEventListener('click', function(e) {
            if (e.target.dataset.sort) {
                sortTable(e.target.dataset.sort);
            }
            if (e.target.dataset.remove) {
                if (confirm('Удалить запись?')) {
                    window.StorageModule.removeItem(e.target.dataset.remove);
                    window.AppModule.renderTable();
                }
            }
        });
    }

    function sortTable(column) {
        let items = window.StorageModule.getItems();
        
        if (sortConfig.column === column) {
            sortConfig.direction = sortConfig.direction === 'asc' ? 'desc' : 'asc';
        } else {
            sortConfig = { column, direction: 'asc' };
        }

        document.querySelectorAll('th').forEach(th => {
            th.classList.remove('sortAsc', 'sortDesc');
        });

        const th = document.querySelector(`[data-sort="${column}"]`);
        const sortClass = sortConfig.direction === 'asc' ? 'sortAsc' : 'sortDesc';
        th.classList.add(sortClass);
        
        items.sort((a, b) => {
            let valA = a[column];
            let valB = b[column];
            
            if (column === 'storageTime') {
                valA = new Date(valA);
                valB = new Date(valB);
            } else if (column === 'weight') {
                valA = parseFloat(valA);
                valB = parseFloat(valB);
            }
            
            if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
            if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
        
        window.StorageModule.saveItems(items);
        window.AppModule.renderTable();
    }

    function initAddPage() {
        const inputs = ['name', 'shelf', 'weight', 'storageTime'];
        
        inputs.forEach(id => {
            document.getElementById(id).addEventListener('input', validateField);
        });
        
        document.getElementById('addForm').addEventListener('submit', function(e) {
            e.preventDefault();
            if (handleFormSubmit()) {
                window.AppModule.showPage('warehouse');
            }
        });
    }

    function validateField(e) {
        const field = e.target;
        const errorText = field.nextElementSibling;
        let isValid = true;
        
        field.classList.remove('error');
        errorText.style.display = 'none';
        
        switch(field.id) {
            case 'name':
                if (field.value.length < 2) isValid = false;
                break;
            case 'shelf':
                if (!field.value.trim()) isValid = false;
                break;
            case 'weight':
                const weight = parseFloat(field.value);
                if (isNaN(weight) || weight < 0.1) isValid = false;
                break;
            case 'storageTime':
                if (!field.value) isValid = false;
                break;
        }
        
        if (!isValid) {
            field.classList.add('error');
            errorText.style.display = 'block';
        }
    }

    function handleFormSubmit() {
        const fields = ['name', 'shelf', 'weight', 'storageTime'];
        let isValid = true;
        
        fields.forEach(id => {
            const field = document.getElementById(id);
            validateField({target: field});
            if (field.classList.contains('error')) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            alert('Исправьте ошибки!');
            return false;
        }
        
        const item = {
            name: document.getElementById('name').value.trim(),
            shelf: document.getElementById('shelf').value.trim(),
            weight: parseFloat(document.getElementById('weight').value),
            storageTime: document.getElementById('storageTime').value
        };
        
        window.StorageModule.addItem(item);
        document.getElementById('addForm').reset();
        return true;
    }

    document.addEventListener('DOMContentLoaded', function() {
        window.StorageModule.init();
        window.AppModule.hidePreloader();
        document.getElementById('app').style.display = 'block';
        
        initWarehousePage();
        initAddPage();
        window.AppModule.renderTable();
        window.AppModule.showPage('warehouse');
    });
})();
