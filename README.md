# e-Kafic - Frontend

A modern React + Vite web application for café management system with role-based user interfaces for admins, waiters, and guests.

## 🎯 Features

### Authentication & Authorization
- **Login Page** - User authentication with role selection
- **Role Select Page** - Multi-role access (Admin, Waiter, Guest)
- **Role-Based Dashboards** - Different interfaces for each user role

### Admin Dashboard
- Complete café management interface
- Administrative controls and oversight
- Menu and order management capabilities

### Waiter Dashboard  
- Order management from waiter perspective
- Table/order tracking
- Customer bill management

### Guest Menu
- Browse available menu items
- Order placement interface
- Self-service ordering system

### Core Components
- **AddOrderModal** - Modal dialog for creating new orders
- **OrderPanel** - Display and manage orders
- **BillView** - Generate and display customer bills
- **API Service Layer** - Axios-based API communication

## 🛠 Tech Stack

- **React 19** - UI framework
- **Vite 7** - Build tool & dev server
- **React Router 7** - Client-side routing
- **Axios** - HTTP client for API calls
- **ESLint** - Code quality & linting
- **CSS3** - Styling with dedicated component stylesheets

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview

# Lint code
npm run lint
```

The app will be available at `http://localhost:5173` (default Vite port)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AddOrderModal     # Order creation modal
│   ├── BillView          # Bill management component
│   └── OrderPanel        # Order display panel
├── pages/               # Page-level components
│   ├── Login             # User authentication
│   ├── RoleSelect        # Role selection
│   ├── AdminDashboard    # Admin interface
│   ├── WaiterDashboard   # Waiter interface
│   └── GuestMenu         # Guest ordering interface
├── services/            # API & external services
│   └── api.js            # Axios API client configuration
├── App.jsx              # Main app component
└── main.jsx             # Entry point
```

## 🔗 API Integration

The application uses an API service layer for backend communication:
- Configured in `src/services/api.js`
- Uses Axios for HTTP requests
- Backend API documentation available in `api-nemanja.txt`

## 📝 Development

- Components have dedicated CSS files for styling
- ESLint configuration enforces code quality
- HMR (Hot Module Replacement) enabled for fast development
- React Router handles client-side navigation

## 🤝 Contributing

This is the frontend branch (`frontend`) of the e-Kafic project. The backend implementation is on the `main` branch.

## 📄 License

See main branch for license information.
