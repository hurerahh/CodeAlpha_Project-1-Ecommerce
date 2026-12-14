
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header({ storeName }) {
  const { cartCount } = useCart();

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="text-2xl font-bold text-blue-700">
          {storeName}
        </Link>

        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <Link to="/" className="hover:text-blue-700">Home</Link>
          <a href="/#categories" className="hover:text-blue-700">Categories</a>
          <a href="/#products" className="hover:text-blue-700">Products</a>
          <a href="/#contact" className="hover:text-blue-700">Contact</a>
        </div>

        <Link
          to="/cart"
          className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
        >
          Cart ({cartCount})
        </Link>

      </nav>
    </header>
  );
}

export default Header;
