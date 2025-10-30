export function render() {
    const content = document.getElementById('content');
    const materials = loadData('materials');
    const requisitions = loadData('purchase_orders'); // Assuming purchase orders as requisitions
    content.innerHTML = `
        <h2>Materials Management</h2>
        <button class="btn" onclick="openAddMaterialModal()">Add Material</button>
        <button class="btn" onclick="openAddRequisitionModal()">Add Requisition</button>
        <div class="table-container">
            <h3>Materials</h3>
            <table id="materials-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Stock</th>
                        <th>Unit</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${materials.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.name}</td>
                            <td>${item.stock}</td>
                            <td>${item.unit}</td>
                            <td>
                                <button onclick="editMaterial(${item.id})">Edit</button>
                                <button onclick="deleteMaterial(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="table-container">
            <h3>Purchase Requisitions</h3>
            <table id="requisitions-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Material</th>
                        <th>Quantity</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${requisitions.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.material}</td>
                            <td>${item.quantity}</td>
                            <td>${item.status}</td>
                            <td>
                                <button onclick="editRequisition(${item.id})">Edit</button>
                                <button onclick="deleteRequisition(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openAddMaterialModal() {
    const modalContent = `
        <h3>Add Material</h3>
        <form id="material-form">
            <div class="form-group">
                <label>Name</label>
                <input type="text" name="name" required>
            </div>
            <div class="form-group">
                <label>Stock</label>
                <input type="number" name="stock" required>
            </div>
            <div class="form-group">
                <label>Unit</label>
                <input type="text" name="unit" required>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('material-form').addEventListener('submit', saveMaterial);
}

function saveMaterial(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('materials');
    const newItem = {
        id: Date.now(),
        name: formData.get('name'),
        stock: formData.get('stock'),
        unit: formData.get('unit')
    };
    data.push(newItem);
    saveData('materials', data);
    closeModal();
    render();
}

function editMaterial(id) {
    const data = loadData('materials');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Edit Material</h3>
            <form id="material-form">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value="${item.name}" required>
                </div>
                <div class="form-group">
                    <label>Stock</label>
                    <input type="number" name="stock" value="${item.stock}" required>
                </div>
                <div class="form-group">
                    <label>Unit</label>
                    <input type="text" name="unit" value="${item.unit}" required>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('material-form').addEventListener('submit', (e) => updateMaterial(e, id));
    }
}

function updateMaterial(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('materials');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            name: formData.get('name'),
            stock: formData.get('stock'),
            unit: formData.get('unit')
        };
        saveData('materials', data);
        closeModal();
        render();
    }
}

function deleteMaterial(id) {
    const data = loadData('materials');
    const filtered = data.filter(d => d.id !== id);
    saveData('materials', filtered);
    render();
}

function openAddRequisitionModal() {
    const materials = loadData('materials');
    const modalContent = `
        <h3>Add Requisition</h3>
        <form id="requisition-form">
            <div class="form-group">
                <label>Material</label>
                <select name="material" required>
                    ${materials.map(m => `<option value="${m.name}">${m.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Quantity</label>
                <input type="number" name="quantity" required>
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
    document.getElementById('requisition-form').addEventListener('submit', saveRequisition);
}

function saveRequisition(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('purchase_orders');
    const newItem = {
        id: Date.now(),
        material: formData.get('material'),
        quantity: formData.get('quantity'),
        status: formData.get('status')
    };
    data.push(newItem);
    saveData('purchase_orders', data);
    closeModal();
    render();
}

function editRequisition(id) {
    const data = loadData('purchase_orders');
    const item = data.find(d => d.id === id);
    const materials = loadData('materials');
    if (item) {
        const modalContent = `
            <h3>Edit Requisition</h3>
            <form id="requisition-form">
                <div class="form-group">
                    <label>Material</label>
                    <select name="material" required>
                        ${materials.map(m => `<option value="${m.name}" ${m.name === item.material ? 'selected' : ''}>${m.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Quantity</label>
                    <input type="number" name="quantity" value="${item.quantity}" required>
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
        document.getElementById('requisition-form').addEventListener('submit', (e) => updateRequisition(e, id));
    }
}

function updateRequisition(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('purchase_orders');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            material: formData.get('material'),
            quantity: formData.get('quantity'),
            status: formData.get('status')
        };
        saveData('purchase_orders', data);
        closeModal();
        render();
    }
}

function deleteRequisition(id) {
    const data = loadData('purchase_orders');
    const filtered = data.filter(d => d.id !== id);
    saveData('purchase_orders', filtered);
    render();
}
