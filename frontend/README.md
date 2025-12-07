# E-Commerce Admin Dashboard - Frontend

A modern, responsive Admin Dashboard for managing e-commerce products built with React, React Router, and Axios.

## 🎯 Project Overview

This is the frontend application for an E-Commerce Product Management Dashboard. It provides a complete CRUD (Create, Read, Update, Delete) interface for managing products with:
- Product listing and filtering
- Add new products
- Edit existing products
- Delete products
- Responsive, modern UI design

## 🚀 Features

### ✨ Core Features
- **Dashboard** - View all products in a responsive grid layout
- **Add Product** - Create new products with validation
- **Edit Product** - Modify existing product details
- **Delete Product** - Remove products with confirmation
- **Navigation** - Easy navigation between pages using React Router
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop

### 🎨 UI/UX Features
- Modern gradient design with purple theme
- Smooth animations and transitions
- Loading states for better user experience
- Error handling and notifications
- Form validation with helpful messages
- Product count and status indicators

## 📋 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation bar
│   │   ├── Navbar.css           # Navigation styles
│   │   ├── Dashboard.jsx        # Product list
│   │   ├── Dashboard.css        # Dashboard styles
│   │   ├── ProductForm.jsx      # Add/Edit form
│   │   └── ProductForm.css      # Form styles
│   ├── services/
│   │   └── api.js               # API client
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # App styles
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── public/                       # Static files
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── index.html                   # HTML template
└── eslint.config.js            # ESLint configuration
```

## 🛠️ Tech Stack

- **React** (^19.2.0) - UI library
- **React Router DOM** (^7.0.0) - Client-side routing
- **Axios** (^1.6.0) - HTTP client
- **Vite** (^7.2.4) - Build tool

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```bash
VITE_API_URL=http://localhost:5000/api
```

## 🏃 Running the Application

### Development Server
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

### Production Build
```bash
npm run build
```
Creates optimized build in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## 📱 Pages & Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Dashboard | View all products |
| `/add-product` | ProductForm | Add new product |
| `/edit-product/:id` | ProductForm | Edit existing product |

## 🔗 API Integration

The app communicates with a backend API at `http://localhost:5000/api` (configurable).

### Available Endpoints

```javascript
// Get all products
GET /api/products

// Get single product
GET /api/products/:id

// Create new product
POST /api/products
// Body: { name, description, price, category, stock }

// Update product
PUT /api/products/:id
// Body: { name, description, price, category, stock }

// Delete product
DELETE /api/products/:id
```

## 📋 Product Form Fields

When adding or editing a product, the following fields are required:

1. **Product Name** - Text input (required)
2. **Description** - Textarea (required)
3. **Price** - Number input (required, minimum 0)
4. **Category** - Dropdown selection (required)
   - Electronics
   - Clothing
   - Home & Garden
   - Sports
   - Books
   - Toys
   - Food & Beverage
   - Beauty
   - Furniture
   - Other
5. **Stock Quantity** - Number input (required, minimum 0)

## 🎨 Design Features

### Color Scheme
- Primary: Purple Gradient (#667eea → #764ba2)
- Secondary: Pink/Red Gradient (#f093fb → #f5576c)
- Success: Green (#28a745)
- Error: Red (#dc3545)
- Background: Light Gray (#f5f7fa)

### Responsive Breakpoints
- Desktop: Full featured layout
- Tablet (768px and below): Adjusted spacing
- Mobile (768px and below): Single column layout

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api
```

If not set, defaults to `http://localhost:5000/api`

## 🧪 Testing

To test the application:

1. Ensure backend API is running
2. Start the development server: `npm run dev`
3. Open `http://localhost:5173` in your browser
4. Test all features:
   - View dashboard
   - Add a new product
   - Edit a product
   - Delete a product
   - Test responsive design (resize window or use device tools)

## 📚 Documentation

- [Frontend Documentation](./FRONTEND_DOCS.md) - Detailed component documentation
- [Quick Start Guide](./QUICK_START.md) - Quick reference for getting started
- [Project Summary](./PROJECT_SUMMARY.md) - Complete project overview

## 🚀 Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variable: `VITE_API_URL`
4. Deploy

### Deploy to Netlify
1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Set environment variable: `VITE_API_URL`
6. Deploy

## ✅ Checklist

- [x] React setup with Vite
- [x] React Router configuration
- [x] Navbar component with navigation
- [x] Dashboard component with product listing
- [x] Add Product form component
- [x] Edit Product form component
- [x] API service layer
- [x] Form validation
- [x] Error handling
- [x] Loading states
- [x] Responsive design
- [x] Modern UI styling
- [x] Documentation

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🐛 Troubleshooting

**Issue:** "Failed to load products" error
- Ensure backend is running at the configured API URL
- Check browser console for detailed error messages

**Issue:** Form validation errors
- Make sure all required fields are filled
- Price must be greater than 0
- Stock quantity must be 0 or greater

**Issue:** CORS errors
- Ensure backend has CORS enabled
- Check that API URL matches backend URL

## 📧 Support

For issues or questions, please refer to the [Project Summary](./PROJECT_SUMMARY.md) or check the documentation files.

## 📄 License

This project is part of the E-Commerce Admin Dashboard assignment.

---

**Status:** ✅ Frontend Complete - Ready for Backend Integration

