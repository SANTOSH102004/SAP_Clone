// Main application initialization
document.addEventListener('DOMContentLoaded', () => {
    // Load default module
    loadModule('dashboard');

    // Global search
    document.getElementById('global-search').addEventListener('input', globalSearch);
    document.getElementById('search-btn').addEventListener('click', globalSearch);

    // Notifications dropdown
    document.getElementById('notifications-btn').addEventListener('click', toggleDropdown.bind(null, 'notifications-dropdown'));

    // Profile dropdown
    document.getElementById('profile-btn').addEventListener('click', toggleDropdown.bind(null, 'profile-dropdown'));

    // Modal close
    document.querySelector('.close').addEventListener('click', closeModal);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            document.getElementById('global-search').focus();
        }
        // Add more shortcuts as needed
    });

    // Theme toggle (placeholder for settings)
    window.theme = 'light';
});

function loadModule(moduleName) {
    const content = document.getElementById('content');
    content.innerHTML = '<div class="loading">Loading...</div>';

    // Update breadcrumbs
    updateBreadcrumbs(moduleName);

    // Dynamically import module
    import(`./modules/${moduleName}.js`)
        .then(module => {
            module.render();
        })
        .catch(err => {
            console.error('Error loading module:', err);
            content.innerHTML = '<p>Error loading module.</p>';
        });
}

function updateBreadcrumbs(moduleName) {
    const breadcrumbs = document.getElementById('breadcrumbs');
    breadcrumbs.innerHTML = `<a href="#" onclick="loadModule('dashboard')">Home</a> > ${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}`;
}

function globalSearch() {
    const query = document.getElementById('global-search').value.toLowerCase();
    // Implement search across modules (placeholder)
    console.log('Searching for:', query);
    // For now, just log; in real impl, search data and display results
}

function toggleDropdown(id) {
    const dropdown = document.getElementById(id);
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function openModal(content) {
    document.getElementById('modal-body').innerHTML = content;
    document.getElementById('modal').style.display = 'block';
}

function logout() {
    // Mock logout
    alert('Logged out');
    loadModule('dashboard');
}

// Utility functions for CRUD
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Load initial data from JSON if not in localStorage
function initializeData() {
    const dataFiles = ['customers', 'vendors', 'employees', 'materials', 'invoices', 'purchase_orders', 'production_orders', 'finance'];
    dataFiles.forEach(file => {
        if (!localStorage.getItem(file)) {
            fetch(`data/${file}.json`)
                .then(response => response.json())
                .then(data => saveData(file, data))
                .catch(err => console.error('Error loading data:', err));
        }
    });
}

initializeData();
