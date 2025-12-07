import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productApi } from '../services/api';
import './Dashboard.css';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productApi.getAllProducts();
      setProducts(response.data.data || response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load products. Please ensure the backend is running.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productApi.deleteProduct(id);
        setProducts(products.filter(p => p._id !== id));
        alert('Product deleted successfully!');
      } catch (err) {
        alert('Failed to delete product. Please try again.');
        console.error('Error deleting product:', err);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-product/${id}`);
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>📊 Product Dashboard</h2>
        <p className="product-count">Total Products: {products.length}</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {products.length === 0 ? (
        <div className="no-products">
          <p>No products found. Start by adding a new product!</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card">
              <div className="product-header">
                <h3>{product.name}</h3>
                <span className="category-badge">{product.category}</span>
              </div>

              <p className="product-description">{product.description}</p>

              <div className="product-info">
                <div className="info-row">
                  <span className="label">Price:</span>
                  <span className="price">${product.price}</span>
                </div>
                <div className="info-row">
                  <span className="label">Stock:</span>
                  <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                    {product.stock > 0 ? `${product.stock} units` : 'Out of Stock'}
                  </span>
                </div>
              </div>

              <div className="product-actions">
                <button
                  className="btn btn-edit"
                  onClick={() => handleEdit(product._id)}
                >
                  ✏️ Update
                </button>
                <button
                  className="btn btn-delete"
                  onClick={() => handleDelete(product._id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
