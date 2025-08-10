# ERP Management System

A comprehensive ERP (Enterprise Resource Planning) management system built with React frontend and Node.js backend.

## Features

- User Authentication & Authorization
- Product Management
- Customer Management
- Supplier Management
- Sales Orders
- Purchase Orders
- Goods Receipt Notes (GRN)
- Invoice Management
- Dashboard with Analytics

## Technology Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- Material-UI (MUI)
- React Router
- Axios for API calls
- Formik for form handling
- Recharts for data visualization

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd erp-management-system
```

2. Install all dependencies
```bash
npm run install-all
```

3. Set up environment variables
Create a `.env` file in the backend directory:
```
MONGO_URI=mongodb://localhost:27017/erp_management
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
NODE_ENV=development
```

4. Start the development servers
```bash
npm run dev
```

This will start both backend (port 5000) and frontend (port 3000) servers.

### Individual Server Commands

Start backend only:
```bash
npm run backend
```

Start frontend only:
```bash
npm run frontend
```

## Project Structure

```
erp-management-system/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   ├── app.js           # Express app configuration
│   └── server.js        # Server entry point
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── redux/       # State management
│   │   └── utils/       # Utility functions
│   └── package.json
└── package.json         # Root package.json
```

## API Endpoints

### Authentication
- `POST /api/users/login` - User login
- `POST /api/users/register` - User registration

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

## Default Admin User

After setting up the database, you can create an admin user through the API or directly in the database.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

