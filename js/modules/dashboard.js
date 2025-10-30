export function render() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <h2>Dashboard</h2>
        <div class="kpi-cards">
            <div class="kpi-card">
                <h4>Total Sales</h4>
                <p>$1,250,000</p>
            </div>
            <div class="kpi-card">
                <h4>Active Orders</h4>
                <p>150</p>
            </div>
            <div class="kpi-card">
                <h4>Inventory Levels</h4>
                <p>85%</p>
            </div>
            <div class="kpi-card">
                <h4>Employee Count</h4>
                <p>500</p>
            </div>
        </div>
        <div class="tile-grid">
            <div class="tile" onclick="loadModule('finance')">
                <h3>Finance</h3>
                <p>Manage accounts and reports</p>
            </div>
            <div class="tile" onclick="loadModule('sales')">
                <h3>Sales</h3>
                <p>Handle orders and customers</p>
            </div>
            <div class="tile" onclick="loadModule('materials')">
                <h3>Materials</h3>
                <p>Inventory and stock</p>
            </div>
            <div class="tile" onclick="loadModule('hr')">
                <h3>HR</h3>
                <p>Employee management</p>
            </div>
            <div class="tile" onclick="loadModule('logistics')">
                <h3>Logistics</h3>
                <p>Shipping and delivery</p>
            </div>
            <div class="tile" onclick="loadModule('procurement')">
                <h3>Procurement</h3>
                <p>Vendors and purchases</p>
            </div>
            <div class="tile" onclick="loadModule('analytics')">
                <h3>Analytics</h3>
                <p>Reports and insights</p>
            </div>
            <div class="tile" onclick="loadModule('manufacturing')">
                <h3>Manufacturing</h3>
                <p>Production orders</p>
            </div>
            <div class="tile" onclick="loadModule('settings')">
                <h3>Settings</h3>
                <p>System configuration</p>
            </div>
            <div class="tile" onclick="loadModule('system')">
                <h3>System</h3>
                <p>Help and support</p>
            </div>
        </div>
        <div class="chart-container">
            <h3>Sales Trends</h3>
            <canvas id="salesChart"></canvas>
        </div>
        <div class="chart-container">
            <h3>Recent Activity</h3>
            <ul>
                <li>New order placed</li>
                <li>Invoice generated</li>
                <li>Employee hired</li>
            </ul>
        </div>
    `;

    // Render chart
    const ctx = document.getElementById('salesChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Sales',
                data: [12000, 19000, 3000, 5000, 2000, 3000],
                borderColor: '#0A6ED1',
                backgroundColor: 'rgba(10, 110, 209, 0.1)',
            }]
        },
        options: {
            responsive: true,
        }
    });
}
