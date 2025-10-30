export function render() {
    const content = document.getElementById('content');
    const data = loadData('finance');
    content.innerHTML = `
        <h2>Finance</h2>
        <button class="btn" onclick="openAddFinanceModal()">Add Transaction</button>
        <div class="table-container">
            <table id="finance-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.type}</td>
                            <td>${item.amount}</td>
                            <td>${item.date}</td>
                            <td>
                                <button onclick="editFinance(${item.id})">Edit</button>
                                <button onclick="deleteFinance(${item.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="chart-container">
            <h3>Financial Reports</h3>
            <canvas id="financeChart"></canvas>
        </div>
    `;

    // Render chart
    const ctx = document.getElementById('financeChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Revenue', 'Expenses', 'Profit'],
            datasets: [{
                label: 'Amount',
                data: [100000, 70000, 30000],
                backgroundColor: ['#0A6ED1', '#EAEAEA', '#0854A0'],
            }]
        },
        options: {
            responsive: true,
        }
    });
}

function openAddFinanceModal() {
    const modalContent = `
        <h3>Add Transaction</h3>
        <form id="finance-form">
            <div class="form-group">
                <label>Type</label>
                <select name="type">
                    <option value="Revenue">Revenue</option>
                    <option value="Expense">Expense</option>
                </select>
            </div>
            <div class="form-group">
                <label>Amount</label>
                <input type="number" name="amount" required>
            </div>
            <div class="form-group">
                <label>Date</label>
                <input type="date" name="date" required>
            </div>
            <button type="submit" class="btn">Save</button>
        </form>
    `;
    openModal(modalContent);
    document.getElementById('finance-form').addEventListener('submit', saveFinance);
}

function saveFinance(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('finance');
    const newItem = {
        id: Date.now(),
        type: formData.get('type'),
        amount: formData.get('amount'),
        date: formData.get('date')
    };
    data.push(newItem);
    saveData('finance', data);
    closeModal();
    render();
}

function editFinance(id) {
    const data = loadData('finance');
    const item = data.find(d => d.id === id);
    if (item) {
        const modalContent = `
            <h3>Edit Transaction</h3>
            <form id="finance-form">
                <div class="form-group">
                    <label>Type</label>
                    <select name="type">
                        <option value="Revenue" ${item.type === 'Revenue' ? 'selected' : ''}>Revenue</option>
                        <option value="Expense" ${item.type === 'Expense' ? 'selected' : ''}>Expense</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Amount</label>
                    <input type="number" name="amount" value="${item.amount}" required>
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="date" name="date" value="${item.date}" required>
                </div>
                <button type="submit" class="btn">Update</button>
            </form>
        `;
        openModal(modalContent);
        document.getElementById('finance-form').addEventListener('submit', (e) => updateFinance(e, id));
    }
}

function updateFinance(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = loadData('finance');
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data[index] = {
            id,
            type: formData.get('type'),
            amount: formData.get('amount'),
            date: formData.get('date')
        };
        saveData('finance', data);
        closeModal();
        render();
    }
}

function deleteFinance(id) {
    const data = loadData('finance');
    const filtered = data.filter(d => d.id !== id);
    saveData('finance', filtered);
    render();
}
