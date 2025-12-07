# E-Commerce Admin Dashboard - Frontend Documentation

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with Dashboard and Add Product links
│   │   ├── Navbar.css          # Navbar styling with gradient and responsive design
│   │   ├── Dashboard.jsx       # Main dashboard displaying all products
│   │   ├── Dashboard.css       # Dashboard grid layout and product cards
│   │   ├── ProductForm.jsx     # Form for adding and editing products
│   │   └── ProductForm.css     # Product form styling
│   ├── services/
│   │   └── api.js              # Axios API client with CRUD endpoints
│   ├── App.jsx                 # Main app with routing setup
│   ├── App.css                 # Global app styles
│   ├── main.jsx                # React entry point
│   └── index.css               # Global CSS resets and defaults
├── package.json                # Dependencies: React, React Router, Axios
├── vite.config.js              # Vite configuration
├── index.html                  # HTML template
├── eslint.config.js            # ESLint configuration
└── README.md                   # Project README
```

## Components Overview

### 1. **Navbar Component** (`Navbar.jsx`)
- Persistent navigation bar at the top of all pages
- Links to Dashboard and Add Product pages
- Active route highlighting
- Fully responsive design
- Features:
  - 📦 E-Commerce Admin branding
  - Navigation links with active state indicators
  - Mobile-friendly hamburger menu layout

### 2. **Dashboard Component** (`Dashboard.jsx`)
- Displays all products in a responsive grid
- Shows product details: Name, Description, Category, Price, Stock
- Features:
  - Product count display
  - Loading state indicator
  - Error handling with user-friendly messages
  - Update button - navigates to edit form
  - Delete button - removes product after confirmation
  - Empty state message when no products exist
  - Responsive grid layout (auto-fill, minmax 320px)

### 3. **ProductForm Component** (`ProductForm.jsx`)
- Unified form for both adding and editing products
- Uses URL parameter to determine if editing an existing product
- Form fields:
  - Product Name (required, text input)
  - Description (required, textarea)
  - Price (required, number input, minimum 0)
  - Category (required, dropdown selection)
  - Stock Quantity (required, number input, minimum 0)
- Features:
  - Form validation with error messages
  - Pre-filled data when editing
  - Submit/Cancel buttons
  - Loading state during submission
  - Success/error notifications
  - Auto-redirect to dashboard after submission

### 4. **API Service** (`api.js`)
- Centralized Axios client for backend communication
- Base URL from environment variable: `VITE_API_URL` (defaults to `http://localhost:5000/api`)
- Endpoints:
  - `getAllProducts()` - GET /products
  - `getProductById(id)` - GET /products/:id
  - `createProduct(data)` - POST /products
  - `updateProduct(id, data)` - PUT /products/:id
  - `deleteProduct(id)` - DELETE /products/:id

## Styling & Design

### Design Features
- **Modern Gradient Theme**: Purple gradient (667eea to 764ba2)
- **Card-Based Layout**: Product cards with hover effects
- **Responsive Grid**: Auto-adjusting product cards (320px minimum width)
- **Color Scheme**:
  - Primary: Purple gradient (#667eea, #764ba2)
  - Accent: Pink/Red gradient for delete actions
  - Green: Success states and in-stock indicators
  - Red: Out-of-stock and error messages

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px for tablet/mobile
- Touch-friendly button sizes
- Flexible grid layouts
- Optimized form layouts for smaller screens

## Routing Setup

Routes configured in `App.jsx`:
- `/` - Dashboard (list all products)
- `/add-product` - Add new product form
- `/edit-product/:id` - Edit existing product form

## Environment Configuration

Create a `.env` file in the frontend root:
```
VITE_API_URL=http://localhost:5000/api
```

Or use the default: `http://localhost:5000/api`

## Dependencies

- **react** (^19.2.0) - UI library
- **react-dom** (^19.2.0) - DOM rendering
- **react-router-dom** (^7.0.0) - Routing and navigation
- **axios** (^1.6.0) - HTTP client for API calls

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set environment variable (optional):
   ```bash
   # Create .env file with:
   VITE_API_URL=http://localhost:5000/api
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Features Implemented

✅ Product Dashboard with list view
✅ Navigation between Dashboard and Add Product
✅ Add new products with validation
✅ Edit existing products
✅ Delete products with confirmation
✅ Full CRUD operations
✅ Responsive, modern UI design
✅ Error handling and user feedback
✅ Loading states
✅ Form validation
✅ Mobile-friendly layout

## Next Steps

- Backend API development (Node.js/Express)
- MongoDB Atlas database setup
- Integration testing
- Deployment to Vercel/Netlify
