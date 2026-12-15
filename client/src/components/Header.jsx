
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Header({ storeName }) {
  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

        <Link to="/" className="text-2xl font-bold text-blue-700">
          {storeName}
        </Link>

        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <Link to="/" className="hover:text-blue-700">Home</Link>
          <a href="/#categories" className="hover:text-blue-700">Categories</a>
          <a href="/#products" className="hover:text-blue-700">Products</a>
          <a href="/#contact" className="hover:text-blue-700">Contact</a>
        </div>

        <div className="flex items-center gap-3">

          {isAuthenticated ? (
            <>
              <span className="text-gray-700 text-sm">
                Hi, {user?.name}
              </span>

              <button
                onClick={logout}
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

          <Link
            to="/cart"
            className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Cart ({cartCount})
          </Link>

        </div>
      </nav>
    </header>
  );
}

export default Header;
