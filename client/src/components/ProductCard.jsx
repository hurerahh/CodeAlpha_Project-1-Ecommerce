
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const [message, setMessage] = useState("");
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    setMessage("");
    setAdding(true);

    const result = await addToCart(product);

    if (result.success) {
      setMessage("Product added to cart!");
    } else {
      setMessage(result.message);
    }

    setAdding(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
      <Link to={`/product/${product._id || product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover cursor-pointer"
        />
      </Link>

      <div className="p-5">
        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        <Link to={`/product/${product._id || product.id}`}>
          <h3 className="text-lg font-bold text-gray-900 mt-2 hover:text-blue-700">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between mt-4">
          <p className="text-xl font-bold text-blue-700">
            ${product.price}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={adding || product.stock <= 0}
            className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition disabled:opacity-50"
          >
            {adding
              ? "Adding..."
              : product.stock <= 0
              ? "Out of Stock"
              : "Add to Cart"}
          </button>
        </div>

        {message && (
          <p className="text-sm mt-3 text-blue-700">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
