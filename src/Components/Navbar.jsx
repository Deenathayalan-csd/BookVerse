import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaBookOpen, FaShoppingCart, FaSignOutAlt } from 'react-icons/fa';

function Navbar({ user, setUser, cart }) {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  }

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <FaBookOpen />
        <span>Book<span className="logo-accent">Verse</span></span>
      </Link>

      <div className="nav-links">

        <NavLink to="/" end>Home</NavLink>

        <NavLink to="/books">Books</NavLink>

        <NavLink to="/cart" className="cart-link">
          <FaShoppingCart />
          Cart
          <span className="cart-count">{cart.length}</span>
        </NavLink>

        {user ? (
          <>
            <NavLink to="/orders">My Orders</NavLink>

            {user.role === 'admin' && (
              <NavLink to="/admin">Admin</NavLink>
            )}

            <div className="nav-user">
              <span className="user-avatar">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </span>
              <span>{user.name}</span>
            </div>

            <button className="logout-btn" onClick={logout}>
              <FaSignOutAlt /> Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup" className="signup-link">
              Signup
            </NavLink>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;