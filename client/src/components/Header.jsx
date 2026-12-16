
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Header({ storeName }) {
  const navigate = useNavigate();

  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

        <Link to="/" className="text-2xl font-bold text-blue-700">
          {storeName}
        </Link>

        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <Link to="/" className="hover:text-blue-700">
            Home
          </Link>

          <Link to="/#categories" className="hover:text-blue-700">
            Categories
          </Link>

          <Link to="/#products" className="hover:text-blue-700">
            Products
          </Link>

          <Link to="/#contact" className="hover:text-blue-700">
            Contact
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3">

          {isAuthenticated ? (
            <>
              <span className="text-gray-700 text-sm">
                Hi, {user?.name}
              </span>

              <Link
                to="/my-orders"
                className="text-blue-700 hover:text-blue-900 text-sm font-medium"
              >
                My Orders
              </Link>

              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-blue-700 hover:underline"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="text-blue-700 hover:underline"
              >
                Register
              </Link>
            </>
          )}

          {isAuthenticated && (
            <Link
              to="/cart"
              className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
            >
              Cart ({cartCount})
            </Link>
          )}

        </div>
      </nav>
    </header>
  );
}

export default Header;
