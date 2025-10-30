export function render() {
    const content = document.getElementById('content');
    const shipments = loadData('purchase_orders'); // Placeholder for shipments
    content.innerHTML = `
        <h2>Logistics</h2>
        <button class="btn" onclick="openAddShipmentModal()">Add Shipment</button>
        <div class="table-container">
            <table id="shipments-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Item</th>
                        <th>Destination</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${shipments.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.material || 'Item'}</td>
                            <td>Warehouse A</td>
                            <td>${item.status}</td>
                            <td>
                                <button onclick="editShipment(${item.id})">Edit</button>
                                <button onclick="deleteShipment(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openAddShipmentModal() {
    const modalContent = `
        <h3>Add Shipment</h3>
        <form id="shipment-form">
            <div class="form-group">
                <label>Item</label>
                <input type="text" name="item" required>
            </div>
            <div class="form-group">
                <label>Destination</label>
                <input type="text" name="destination" required>
            </div>
            <div class="form-group">
                <label>Status</label>
                <select name="status">
                    <option value="Pending">Pending</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Delivered">Delivered</option>
                </select>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('shipment-form').addEventListener('submit', saveShipment);
}

function saveShipment(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('purchase_orders'); // Using same data for simplicity
    const newItem = {
        id: Date.now(),
        material: formData.get('item'),
        destination: formData.get('destination'),
        status: formData.get('status')
    };
    data.push(newItem);
    saveData('purchase_orders', data);
    closeModal();
    render();
}

function editShipment(id) {
    const data = loadData('purchase_orders');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Edit Shipment</h3>
            <form id="shipment-form">
                <div class="form-group">
                    <label>Item</label>
                    <input type="text" name="item" value="${item.material}" required>
                </div>
                <div class="form-group">
                    <label>Destination</label>
                    <input type="text" name="destination" value="${item.destination || ''}" required>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status">
                        <option value="Pending" ${item.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="In Transit" ${item.status === 'In Transit' ? 'selected' : ''}>In Transit</option>
                        <option value="Delivered" ${item.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    </select>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('shipment-form').addEventListener('submit', (e) => updateShipment(e, id));
    }
}

function updateShipment(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('purchase_orders');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            material: formData.get('item'),
            destination: formData.get('destination'),
            status: formData.get('status')
        };
        saveData('purchase_orders', data);
        closeModal();
        render();
    }
}

function deleteShipment(id) {
    const data = loadData('purchase_orders');
    const filtered = data.filter(d => d.id !== id);
    saveData('purchase_orders', filtered);
    render();
}
