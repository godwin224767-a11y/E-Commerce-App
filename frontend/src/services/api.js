import axios from 'axios';

// Set the base URL for API requests
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Product API endpoints
export const productApi = {
  // Get all products
  getAllProducts: () => apiClient.get('/products'),

  // Get a single product by ID
  getProductById: (id) => apiClient.get(`/products/${id}`),

  // Create a new product
  createProduct: (productData) => apiClient.post('/products', productData),

  // Update a product
  updateProduct: (id, productData) => apiClient.put(`/products/${id}`, productData),

  // Delete a product
  deleteProduct: (id) => apiClient.delete(`/products/${id}`),
};

export default apiClient;
