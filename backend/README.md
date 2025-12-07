# E-Commerce Backend API

A Node.js/Express REST API for an e-commerce application with product management and user authentication.

## Features

- **Product Management**: CRUD operations for products
- **User Authentication**: Register and login functionality
- **JWT Token**: Secure authentication with JWT tokens
- **MongoDB**: NoSQL database for data persistence
- **CORS**: Cross-origin resource sharing enabled
- **Error Handling**: Comprehensive error handling

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
CORS_ORIGIN=http://localhost:5173
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a single product
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Health
- `GET /api/health` - Check server status

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 5000) |
| NODE_ENV | Environment (development/production) |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT tokens |
| CORS_ORIGIN | Frontend URL for CORS (default: http://localhost:5173) |

## Project Structure

```
backend/
├── models/
│   ├── Product.js
│   └── User.js
├── routes/
│   ├── productRoutes.js
│   └── authRoutes.js
├── server.js
├── package.json
├── .env
└── README.md
```

## License

MIT
