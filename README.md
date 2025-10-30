# SAP ERP Full Clone

A fully functional web-based clone of SAP ERP built using HTML, CSS, and JavaScript. This project replicates the SAP Fiori-style interface and core modules of SAP ERP (ECC/S/4HANA), providing an interactive dashboard for enterprise resource planning simulations.

## Features

### Core Modules
- **Dashboard**: Fiori Launchpad with tile-based navigation, KPIs, charts, and recent activity
- **Finance (FI)**: General Ledger, Accounts Payable/Receivable, transaction management, financial reports
- **Sales and Distribution (SD)**: Customer management, sales orders, invoices, delivery tracking
- **Materials Management (MM)**: Inventory control, material master data, purchase requisitions
- **Human Resources (HR)**: Employee management, roles, payroll simulation
- **Logistics**: Shipment tracking, warehouse management, delivery status
- **Procurement**: Vendor management, purchase requests, approval workflows
- **Analytics & Reporting**: Real-time dashboards with KPIs, interactive charts, mock reports
- **Manufacturing**: Production orders, bill of materials, progress tracking
- **Settings**: User preferences, theme toggle (light/dark), company configuration
- **System**: Help documentation, support ticket system

### Technical Features
- **Single Page Application (SPA)**: Dynamic module loading without full page reloads
- **Responsive Design**: Mobile-friendly interface following SAP Fiori guidelines
- **CRUD Operations**: Full create, read, update, delete functionality using localStorage
- **Data Visualization**: Interactive charts powered by Chart.js
- **Search & Filter**: Global search bar and module-specific filters
- **Modal Forms**: Clean add/edit interfaces
- **Keyboard Shortcuts**: Navigation shortcuts (Ctrl+K for search)
- **Theme Support**: Light/dark mode toggle
- **Breadcrumbs**: Navigation context display

## Project Structure

```
sap-erp-clone/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # SAP Fiori styles
├── js/
│   ├── main.js             # Application initialization
│   ├── router.js           # SPA routing
│   └── modules/
│       ├── dashboard.js    # Dashboard module
│       ├── finance.js      # Finance module
│       ├── sales.js        # Sales module
│       ├── materials.js    # Materials module
│       ├── hr.js           # HR module
│       ├── logistics.js    # Logistics module
│       ├── procurement.js  # Procurement module
│       ├── analytics.js    # Analytics module
│       ├── manufacturing.js # Manufacturing module
│       ├── settings.js     # Settings module
│       └── system.js       # System/Help module
├── data/
│   ├── customers.json      # Sample customer data
│   ├── vendors.json        # Sample vendor data
│   ├── employees.json      # Sample employee data
│   ├── materials.json      # Sample material data
│   ├── invoices.json       # Sample invoice data
│   ├── purchase_orders.json # Sample PO data
│   ├── production_orders.json # Sample production data
│   └── finance.json        # Sample finance data
├── assets/
│   ├── icons/              # Icon assets
│   └── logo.png            # SAP logo placeholder
└── README.md               # This file
```

## Getting Started

### Prerequisites
- Modern web browser with ES6 support
- Local web server (Python, Node.js, or any HTTP server)

### Installation & Running

1. **Clone or download** the project files to your local machine

2. **Start a local web server** in the project directory:
   ```bash
   # Using Python (recommended)
   python -m http.server 8000

   # Or using Node.js
   npx http-server -p 8000

   # Or using PHP
   php -S localhost:8000
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:8000
   ```

4. **Explore the application**:
   - Start with the Dashboard to see the launchpad tiles
   - Click on any module tile to navigate
   - Use the sidebar for quick navigation
   - Try adding/editing data in different modules
   - Test the global search (Ctrl+K)
   - Toggle themes in Settings

## Design & Styling

The application follows SAP Fiori Design Guidelines:
- **Primary Colors**: Blue (#0A6ED1), Gray (#EAEAEA), Text (#32363A)
- **Fonts**: "72", "Segoe UI", sans-serif
- **Layout**: Flexbox and Grid for responsive design
- **Components**: Cards, tiles, subtle shadows, rounded corners

## Data Management

- **Storage**: Uses browser localStorage for persistence
- **Initial Data**: Loads sample data from JSON files on first run
- **CRUD**: All modules support full CRUD operations
- **Search**: Global search across all modules

## Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Development Notes

- **No External Frameworks**: Pure vanilla JavaScript (ES6)
- **Modular Architecture**: Each module is a separate JS file
- **Dynamic Imports**: ES6 modules for code splitting
- **Chart Library**: Chart.js for data visualization
- **Responsive**: CSS Grid and Flexbox for all screen sizes

## Future Enhancements

- Backend API integration (Node.js/Express)
- User authentication system
- Advanced reporting with PDF export
- Real-time notifications
- Multi-language support
- Offline capability with Service Workers

## Contributing

This is a demonstration project. For contributions:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and demonstration purposes. SAP and Fiori are trademarks of SAP SE.

## Acknowledgments

- Inspired by SAP Fiori Design Language
- Chart.js for data visualization
- SAP ERP system architecture
