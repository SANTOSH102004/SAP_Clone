export function render() {
    const content = document.getElementById('content');
    const vendors = loadData('vendors');
    const requests = loadData('purchase_orders');
    content.innerHTML = `
        <h2>Procurement</h2>
        <button class="btn" onclick="openAddVendorModal()">Add Vendor</button>
        <button class="btn" onclick="openAddRequestModal()">Add Request</button>
        <div class="table-container">
            <h3>Vendors</h3>
            <table id="vendors-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Contact</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${vendors.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.name}</td>
                            <td>${item.contact}</td>
                            <td>
                                <button onclick="editVendor(${item.id})">Edit</button>
                                <button onclick="deleteVendor(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="table-container">
            <h3>Purchase Requests</h3>
            <table id="requests-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Item</th>
                        <th>Vendor</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${requests.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.material}</td>
                            <td>${item.vendor || 'N/A'}</td>
                            <td>${item.status}</td>
                            <td>
                                <button onclick="editRequest(${item.id})">Edit</button>
                                <button onclick="deleteRequest(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="chart-container">
            <h3>Procurement Analytics</h3>
            <canvas id="procurementChart"></canvas>
        </div>
    `;

    // Render chart
    const ctx = document.getElementById('procurementChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Approved', 'Pending', 'Rejected'],
            datasets: [{
                label: 'Requests',
                data: [10, 5, 2],
                backgroundColor: ['#0A6ED1', '#EAEAEA', '#0854A0'],
            }]
        },
        options: {
            responsive: true,
        }
    });
}

function openAddVendorModal() {
    const modalContent = `
        <h3>Add Vendor</h3>
        <form id="vendor-form">
            <div class="form-group">
                <label>Name</label>
                <input type="text" name="name" required>
            </div>
            <div class="form-group">
                <label>Contact</label>
                <input type="text" name="contact" required>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('vendor-form').addEventListener('submit', saveVendor);
}

function saveVendor(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('vendors');
    const newItem = {
        id: Date.now(),
        name: formData.get('name'),
        contact: formData.get('contact')
    };
    data.push(newItem);
    saveData('vendors', data);
    closeModal();
    render();
}

function editVendor(id) {
    const data = loadData('vendors');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Edit Vendor</h3>
            <form id="vendor-form">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value="${item.name}" required>
                </div>
                <div class="form-group">
                    <label>Contact</label>
                    <input type="text" name="contact" value="${item.contact}" required>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('vendor-form').addEventListener('submit', (e) => updateVendor(e, id));
    }
}

function updateVendor(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('vendors');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            name: formData.get('name'),
            contact: formData.get('contact')
        };
        saveData('vendors', data);
        closeModal();
        render();
    }
}

function deleteVendor(id) {
    const data = loadData('vendors');
    const filtered = data.filter(d => d.id !== id);
    saveData('vendors', filtered);
    render();
}

function openAddRequestModal() {
    const vendors = loadData('vendors');
    const modalContent = `
        <h3>Add Purchase Request</h3>
        <form id="request-form">
            <div class="form-group">
                <label>Item</label>
                <input type="text" name="item" required>
            </div>
            <div class="form-group">
                <label>Vendor</label>
                <select name="vendor" required>
                    ${vendors.map(v => `<option value="${v.name}">${v.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Status</label>
                <select name="status">
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('request-form').addEventListener('submit', saveRequest);
}

function saveRequest(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('purchase_orders');
    const newItem = {
        id: Date.now(),
        material: formData.get('item'),
        vendor: formData.get('vendor'),
        status: formData.get('status')
    };
    data.push(newItem);
    saveData('purchase_orders', data);
    closeModal();
    render();
}

function editRequest(id) {
    const data = loadData('purchase_orders');
    const item = data.find(d => d.id === id);
    const vendors = loadData('vendors');
    if (item) {
        const modalContent = `
            <h3>Edit Request</h3>
            <form id="request-form">
                <div class="form-group">
                    <label>Item</label>
                    <input type="text" name="item" value="${item.material}" required>
                </div>
                <div class="form-group">
                    <label>Vendor</label>
                    <select name="vendor" required>
                        ${vendors.map(v => `<option value="${v.name}" ${v.name === item.vendor ? 'selected' : ''}>${v.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status">
                        <option value="Pending" ${item.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Approved" ${item.status === 'Approved' ? 'selected' : ''}>Approved</option>
                        <option value="Rejected" ${item.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                    </select>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('request-form').addEventListener('submit', (e) => updateRequest(e, id));
    }
}

function updateRequest(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('purchase_orders');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            material: formData.get('item'),
            vendor: formData.get('vendor'),
            status: formData.get('status')
        };
        saveData('purchase_orders', data);
        closeModal();
        render();
    }
}

function deleteRequest(id) {
    const data = loadData('purchase_orders');
    const filtered = data.filter(d => d.id !== id);
    saveData('purchase_orders', filtered);
    render();
}
