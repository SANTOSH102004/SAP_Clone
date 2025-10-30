export function render() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <h2>Analytics & Reporting</h2>
        <div class="kpi-cards">
            <div class="kpi-card">
                <h4>Total Revenue</h4>
                <p>$2,500,000</p>
            </div>
            <div class="kpi-card">
                <h4>Profit Margin</h4>
                <p>25%</p>
            </div>
            <div class="kpi-card">
                <h4>Customer Satisfaction</h4>
                <p>95%</p>
            </div>
            <div class="kpi-card">
                <h4>Inventory Turnover</h4>
                <p>8x</p>
            </div>
        </div>
        <div class="chart-container">
            <h3>Sales Performance</h3>
            <canvas id="salesPerfChart"></canvas>
        </div>
        <div class="chart-container">
            <h3>Expense Breakdown</h3>
            <canvas id="expenseChart"></canvas>
        </div>
        <div class="chart-container">
            <h3>Employee Productivity</h3>
            <canvas id="productivityChart"></canvas>
        </div>
        <button class="btn" onclick="downloadReport()">Download Report</button>
    `;

    // Sales Performance Chart
    const ctx1 = document.getElementById('salesPerfChart').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [{
                label: 'Sales',
                data: [500000, 750000, 600000, 650000],
                borderColor: '#0A6ED1',
                backgroundColor: 'rgba(10, 110, 209, 0.1)',
            }]
        },
        options: {
            responsive: true,
        }
    });

    // Expense Breakdown Chart
    const ctx2 = document.getElementById('expenseChart').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Operations', 'Marketing', 'R&D', 'Admin'],
            datasets: [{
                label: 'Expenses',
                data: [40, 20, 20, 20],
                backgroundColor: ['#0A6ED1', '#EAEAEA', '#0854A0', '#32363A'],
            }]
        },
        options: {
            responsive: true,
        }
    });

    // Employee Productivity Chart
    const ctx3 = document.getElementById('productivityChart').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['Dept A', 'Dept B', 'Dept C', 'Dept D'],
            datasets: [{
                label: 'Productivity',
                data: [85, 90, 78, 92],
                backgroundColor: '#0A6ED1',
            }]
        },
        options: {
            responsive: true,
        }
    });
}

function downloadReport() {
    // Mock download
    alert('Report downloaded (placeholder)');
    // In real impl, generate PDF or CSV
}
