(function() {
    const STORAGE_KEY = 'warehouse_data';

    window.StorageModule = {
        init: function() {
            if (!localStorage.getItem(STORAGE_KEY)) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
            }
        },
        
        getItems: function() {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        },
        
        addItem: function(item) {
            const items = this.getItems();
            item.id = Date.now().toString();
            items.unshift(item);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        },
        
        removeItem: function(id) {
            const items = this.getItems();
            const newItems = items.filter(item => item.id !== id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
        },
        
        saveItems: function(items) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        }
    };
})();
