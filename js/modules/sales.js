export function render() {
    const content = document.getElementById('content');
    const customers = loadData('customers');
    const orders = loadData('invoices'); // Assuming invoices represent sales orders
    content.innerHTML = `
        <h2>Sales and Distribution</h2>
        <button class="btn" onclick="openAddCustomerModal()">Add Customer</button>
        <button class="btn" onclick="openAddOrderModal()">Add Order</button>
        <div class="table-container">
            <h3>Customers</h3>
            <table id="customers-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${customers.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.name}</td>
                            <td>${item.email}</td>
                            <td>
                                <button onclick="editCustomer(${item.id})">Edit</button>
                                <button onclick="deleteCustomer(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="table-container">
            <h3>Sales Orders</h3>
            <table id="orders-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.customer}</td>
                            <td>${item.amount}</td>
                            <td>${item.status}</td>
                            <td>
                                <button onclick="editOrder(${item.id})">Edit</button>
                                <button onclick="deleteOrder(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openAddCustomerModal() {
    const modalContent = `
        <h3>Add Customer</h3>
        <form id="customer-form">
            <div class="form-group">
                <label>Name</label>
                <input type="text" name="name" required>
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" name="email" required>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('customer-form').addEventListener('submit', saveCustomer);
}

function saveCustomer(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('customers');
    const newItem = {
        id: Date.now(),
        name: formData.get('name'),
        email: formData.get('email')
    };
    data.push(newItem);
    saveData('customers', data);
    closeModal();
    render();
}

function editCustomer(id) {
    const data = loadData('customers');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Edit Customer</h3>
            <form id="customer-form">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value="${item.name}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value="${item.email}" required>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('customer-form').addEventListener('submit', (e) => updateCustomer(e, id));
    }
}

function updateCustomer(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('customers');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            name: formData.get('name'),
            email: formData.get('email')
        };
        saveData('customers', data);
        closeModal();
        render();
    }
}

function deleteCustomer(id) {
    const data = loadData('customers');
    const filtered = data.filter(d => d.id !== id);
    saveData('customers', filtered);
    render();
}

function openAddOrderModal() {
    const customers = loadData('customers');
    const modalContent = `
        <h3>Add Order</h3>
        <form id="order-form">
            <div class="form-group">
                <label>Customer</label>
                <select name="customer" required>
                    ${customers.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Amount</label>
                <input type="number" name="amount" required>
            </div>
            <div class="form-group">
                <label>Status</label>
                <select name="status">
                    <option value="Pending">Pending</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                </select>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('order-form').addEventListener('submit', saveOrder);
}

function saveOrder(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('invoices');
    const newItem = {
        id: Date.now(),
        customer: formData.get('customer'),
        amount: formData.get('amount'),
        status: formData.get('status')
    };
    data.push(newItem);
    saveData('invoices', data);
    closeModal();
    render();
}

function editOrder(id) {
    const data = loadData('invoices');
    const item = data.find(d => d.id === id);
    const customers = loadData('customers');
    if (item) {
        const modalContent = `
            <h3>Edit Order</h3>
            <form id="order-form">
                <div class="form-group">
                    <label>Customer</label>
                    <select name="customer" required>
                        ${customers.map(c => `<option value="${c.name}" ${c.name === item.customer ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Amount</label>
                    <input type="number" name="amount" value="${item.amount}" required>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status">
                        <option value="Pending" ${item.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Shipped" ${item.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="Delivered" ${item.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    </select>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('order-form').addEventListener('submit', (e) => updateOrder(e, id));
    }
}

function updateOrder(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('invoices');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            customer: formData.get('customer'),
            amount: formData.get('amount'),
            status: formData.get('status')
        };
        saveData('invoices', data);
        closeModal();
        render();
    }
}

function deleteOrder(id) {
    const data = loadData('invoices');
    const filtered = data.filter(d => d.id !== id);
    saveData('invoices', filtered);
    render();
}
