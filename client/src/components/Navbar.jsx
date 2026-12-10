import {
  Link
} from 'react-router-dom';

import {
  useAuth
} from '../context/AuthContext';

import {
  useCart
} from '../context/CartContext';

function Navbar() {
  const {
    user,
    logout
  } = useAuth();

  const {
    totalItems
  } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link
          to="/"
          className="logo"
        >
          BookMarket
        </Link>

        <div className="nav-links">
          <Link to="/">
            Home
          </Link>

          <Link to="/products">
            Books
          </Link>

          {user?.role ===
            'buyer' && (
            <>
              <Link to="/favorites">
                Favorites
              </Link>

              <Link to="/cart">
                Cart ({totalItems})
              </Link>

              <Link to="/orders">
                My Orders
              </Link>
            </>
          )}

          {!user && (
            <>
              <Link to="/login">
                Login
              </Link>

              <Link to="/register">
                Register
              </Link>
            </>
          )}

          {user && (
            <>
              <Link to="/profile">
                Profile
              </Link>

              {user.role ===
                'seller' && (
                <>
                  <Link to="/seller/products">
                    My Products
                  </Link>

                  <Link to="/seller/orders">
                    Orders
                  </Link>
                </>
              )}

              <button
                onClick={logout}
                className="logout-button"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;