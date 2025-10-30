export function render() {
    const content = document.getElementById('content');
    const employees = loadData('employees');
    content.innerHTML = `
        <h2>Human Resources</h2>
        <button class="btn" onclick="openAddEmployeeModal()">Add Employee</button>
        <div class="table-container">
            <table id="employees-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${employees.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.name}</td>
                            <td>${item.role}</td>
                            <td>${item.salary}</td>
                            <td>
                                <button onclick="viewEmployee(${item.id})">View</button>
                                <button onclick="editEmployee(${item.id})">Edit</button>
                                <button onclick="deleteEmployee(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openAddEmployeeModal() {
    const modalContent = `
        <h3>Add Employee</h3>
        <form id="employee-form">
            <div class="form-group">
                <label>Name</label>
                <input type="text" name="name" required>
            </div>
            <div class="form-group">
                <label>Role</label>
                <input type="text" name="role" required>
            </div>
            <div class="form-group">
                <label>Salary</label>
                <input type="number" name="salary" required>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('employee-form').addEventListener('submit', saveEmployee);
}

function saveEmployee(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('employees');
    const newItem = {
        id: Date.now(),
        name: formData.get('name'),
        role: formData.get('role'),
        salary: formData.get('salary')
    };
    data.push(newItem);
    saveData('employees', data);
    closeModal();
    render();
}

function viewEmployee(id) {
    const data = loadData('employees');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Employee Details</h3>
            <p><strong>Name:</strong> ${item.name}</p>
            <p><strong>Role:</strong> ${item.role}</p>
            <p><strong>Salary:</strong> ${item.salary}</p>
        `;
        openModal(modalContent);
    }
}

function editEmployee(id) {
    const data = loadData('employees');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Edit Employee</h3>
            <form id="employee-form">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value="${item.name}" required>
                </div>
                <div class="form-group">
                    <label>Role</label>
                    <input type="text" name="role" value="${item.role}" required>
                </div>
                <div class="form-group">
                    <label>Salary</label>
                    <input type="number" name="salary" value="${item.salary}" required>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('employee-form').addEventListener('submit', (e) => updateEmployee(e, id));
    }
}

function updateEmployee(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('employees');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            name: formData.get('name'),
            role: formData.get('role'),
            salary: formData.get('salary')
        };
        saveData('employees', data);
        closeModal();
        render();
    }
}

function deleteEmployee(id) {
    const data = loadData('employees');
    const filtered = data.filter(d => d.id !== id);
    saveData('employees', filtered);
    render();
}
