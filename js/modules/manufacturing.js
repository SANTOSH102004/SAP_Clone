export function render() {
    const content = document.getElementById('content');
    const orders = loadData('production_orders');
    content.innerHTML = `
        <h2>Manufacturing</h2>
        <button class="btn" onclick="openAddProductionOrderModal()">Add Production Order</button>
        <div class="table-container">
            <table id="production-orders-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.product}</td>
                            <td>${item.quantity}</td>
                            <td>${item.status}</td>
                            <td>
                                <button onclick="editProductionOrder(${item.id})">Edit</button>
                                <button onclick="deleteProductionOrder(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="chart-container">
            <h3>Production Progress</h3>
            <canvas id="productionChart"></canvas>
        </div>
    `;

    // Render chart
    const ctx = document.getElementById('productionChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Order 1', 'Order 2', 'Order 3'],
            datasets: [{
                label: 'Progress (%)',
                data: [80, 60, 90],
                backgroundColor: '#0A6ED1',
            }]
        },
        options: {
            responsive: true,
        }
    });
}

function openAddProductionOrderModal() {
    const modalContent = `
        <h3>Add Production Order</h3>
        <form id="production-order-form">
            <div class="form-group">
                <label>Product</label>
                <input type="text" name="product" required>
            </div>
            <div class="form-group">
                <label>Quantity</label>
                <input type="number" name="quantity" required>
            </div>
            <div class="form-group">
                <label>Status</label>
                <select name="status">
                    <option value="Planned">Planned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('production-order-form').addEventListener('submit', saveProductionOrder);
}

function saveProductionOrder(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('production_orders');
    const newItem = {
        id: Date.now(),
        product: formData.get('product'),
        quantity: formData.get('quantity'),
        status: formData.get('status')
    };
    data.push(newItem);
    saveData('production_orders', data);
    closeModal();
    render();
}

function editProductionOrder(id) {
    const data = loadData('production_orders');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Edit Production Order</h3>
            <form id="production-order-form">
                <div class="form-group">
                    <label>Product</label>
                    <input type="text" name="product" value="${item.product}" required>
                </div>
                <div class="form-group">
                    <label>Quantity</label>
                    <input type="number" name="quantity" value="${item.quantity}" required>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status">
                        <option value="Planned" ${item.status === 'Planned' ? 'selected' : ''}>Planned</option>
                        <option value="In Progress" ${item.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option value="Completed" ${item.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    </select>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('production-order-form').addEventListener('submit', (e) => updateProductionOrder(e, id));
    }
}

function updateProductionOrder(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('production_orders');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            product: formData.get('product'),
            quantity: formData.get('quantity'),
            status: formData.get('status')
        };
        saveData('production_orders', data);
        closeModal();
        render();
    }
}

function deleteProductionOrder(id) {
    const data = loadData('production_orders');
    const filtered = data.filter(d => d.id !== id);
    saveData('production_orders', filtered);
    render();
}
