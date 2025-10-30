export function render() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <h2>Settings</h2>
        <div class="form-group">
            <label>Theme</label>
            <select id="theme-select">
                <option value="light">Light</option>
                <option value="dark">Dark</option>
            </select>
            <button class="btn" onclick="changeTheme()">Apply</button>
        </div>
        <div class="form-group">
            <label>Company Name</label>
            <input type="text" id="company-name" value="SAP Corp">
        </div>
        <div class="form-group">
            <label>Language</label>
            <select id="language-select">
                <option value="en">English</option>
                <option value="de">German</option>
            </select>
        </div>
        <button class="btn" onclick="saveSettings()">Save Settings</button>
        <h3>User Profile</h3>
        <div class="form-group">
            <label>Username</label>
            <input type="text" id="username" value="admin">
        </div>
        <div class="form-group">
            <label>Email</label>
            <input type="email" id="email" value="admin@sap.com">
        </div>
        <button class="btn" onclick="updateProfile()">Update Profile</button>
    `;
}

function changeTheme() {
    const theme = document.getElementById('theme-select').value;
    document.body.classList.toggle('dark', theme === 'dark');
    window.theme = theme;
    // In real impl, save to localStorage
}

function saveSettings() {
    // Mock save
    alert('Settings saved');
}

function updateProfile() {
    // Mock update
    alert('Profile updated');
}
