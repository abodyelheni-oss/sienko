# SoapFlow - Liquid Soap Factory Management System

A comprehensive web-based management system for liquid soap manufacturing operations, built with pure HTML, CSS, and JavaScript.

## Features

### 1. Authentication System
- User login and registration
- Role-based access control (Admin, Manager, Employee)
- Demo accounts for testing
- Bilingual support (English/Arabic)

### 2. Dashboard
- Real-time statistics and KPIs
- Production trends visualization
- Inventory status monitoring
- Low stock alerts
- Recent activity log

### 3. Inventory Management
- Raw materials tracking (oils, surfactants, fragrances, water, additives)
- Finished products management
- Low stock alerts and reorder levels
- Search and filter functionality
- CSV export capability

### 4. Production Scheduling
- Calendar-based production planning
- Batch management
- Shift assignment
- Machine allocation
- Production status tracking (Scheduled, In Progress, Quality Check, Completed)
- Cost estimation

### 5. Order Management
- Customer order creation and tracking
- Multi-product orders
- Order status workflow (Pending, In Production, Shipped, Delivered)
- Payment status tracking
- Invoice generation capability

### 6. Employee Management
- Employee directory
- Shift management
- Salary tracking
- Performance monitoring
- Attendance recording
- Contact information management

### 7. Reports & Analytics
- Business overview reports
- Production efficiency reports
- Inventory turnover analysis
- Sales reports
- Financial summaries
- Multiple export formats (CSV, PDF)
- Customizable date ranges

## Installation

### Option 1: Direct File Access
1. Download all files maintaining the directory structure
2. Open `index.html` in a modern web browser
3. Use demo credentials to login

### Option 2: Local Web Server
\`\`\`bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
\`\`\`

Then navigate to `http://localhost:8000/index.html`

## Demo Accounts

- **Admin**: username: `admin` / password: `admin123`
- **Manager**: username: `manager` / password: `manager123`
- **Employee**: username: `employee` / password: `employee123`

## Directory Structure

\`\`\`
factory-system/
├── index.html              # Login/Registration page
├── dashboard.html          # Main dashboard
├── inventory.html          # Inventory management
├── production.html         # Production scheduling
├── orders.html            # Order management
├── employees.html         # Employee management
├── reports.html           # Reports & analytics
├── css/
│   └── styles.css         # Main stylesheet
└── js/
    ├── auth.js            # Authentication logic
    ├── utils.js           # Utility functions
    ├── storage.js         # Data management
    ├── dashboard.js       # Dashboard logic
    ├── inventory.js       # Inventory management
    ├── production.js      # Production scheduling
    ├── orders.js          # Order management
    ├── employees.js       # Employee management
    ├── reports.js         # Reports & analytics
    └── translations.js    # Language support
\`\`\`

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: LocalStorage API
- **Charts**: Chart.js
- **Calendar**: FullCalendar.js
- **Icons**: Font Awesome
- **Responsive**: CSS Grid & Flexbox

## Data Storage

All data is stored in browser's localStorage with the following collections:
- `users` - User accounts
- `rawMaterials` - Raw material inventory
- `finishedProducts` - Finished product inventory
- `productionSchedule` - Production batches
- `orders` - Customer orders
- `employees` - Employee records
- `auditLogs` - System audit trail

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Security Features

- Password hashing
- Role-based access control
- Session management
- Audit logging
- Input validation

## Performance Optimization

- Lazy loading for images
- Efficient DOM manipulation
- Debounced search inputs
- Chart rendering optimization

## Future Enhancements

1. **Backend Integration**
   - Migrate to PostgreSQL/MySQL
   - RESTful API implementation
   - Real-time WebSocket updates

2. **Additional Features**
   - Barcode scanning
   - QR code generation
   - Email notifications
   - SMS alerts
   - Mobile app (React Native)

3. **Advanced Analytics**
   - Machine learning predictions
   - Demand forecasting
   - Automated reordering
   - Advanced cost analysis

4. **Integrations**
   - Payment gateways (Stripe, PayPal)
   - Shipping providers
   - Accounting software
   - CRM systems

## Deployment

### Static Hosting (GitHub Pages, Netlify, Vercel)
1. Upload all files to your repository
2. Configure build settings (none required for static site)
3. Deploy

### Traditional Hosting
1. Upload files via FTP
2. Ensure directory structure is maintained
3. Access via domain/index.html

## License

MIT License - Free for personal and commercial use

## Support

For issues and questions:
- Check the demo accounts work correctly
- Ensure browser localStorage is enabled
- Clear browser cache if experiencing issues
- Check browser console for error messages

## Credits

- Design inspired by modern SaaS dashboards
- Icons by Font Awesome
- Charts by Chart.js
- Calendar by FullCalendar

---

**Built with care for the liquid soap manufacturing industry**
