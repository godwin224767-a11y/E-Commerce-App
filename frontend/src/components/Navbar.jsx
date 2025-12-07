import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>📦 E-Commerce Admin</h1>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link
              to="/"
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/add-product"
              className={`nav-link ${location.pathname === '/add-product' ? 'active' : ''}`}
            >
              Add Product
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
