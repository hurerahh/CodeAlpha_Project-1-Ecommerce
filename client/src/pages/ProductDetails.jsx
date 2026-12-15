
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/products/${id}`);

        setProduct(response.data.product);
      } catch (err) {
        console.error("Product details error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load product details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const cartItem = cartItems.find(
  (item) => item._id === product?._id
);

const availableStock = Math.max(
  0,
  (product?.stock || 0) - (cartItem?.quantity || 0)
);

  const handleAddToCart = async () => {
    setCartMessage("");
    setAdding(true);

    const result = await addToCart(product);

    if (result.success) {
      setCartMessage("Product added to cart successfully!");
    } else {
      setCartMessage(result.message);
    }

    setAdding(false);
  };

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-gray-600 text-lg">
          Loading product details...
        </p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          {error ? "Something Went Wrong" : "Product Not Found"}
        </h2>

        <p className="text-gray-600 mt-3">
          {error || "The requested product does not exist."}
        </p>

        <Link
          to="/"
          className="inline-block mt-6 text-blue-700 hover:underline"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <Link to="/" className="text-blue-700 hover:underline">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-2xl shadow-md"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-blue-700 font-semibold">
            {product.category}
          </p>

          <h1 className="text-4xl font-bold text-gray-900 mt-3">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-blue-700 mt-6">
            ${product.price}
          </p>

          <p className="text-gray-600 leading-7 mt-6">
            {product.description}
          </p>

          <p className="text-gray-600 mt-4">
            Available Stock: {availableStock}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={adding || availableStock <= 0}
            className="mt-8 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {adding
            ? "Adding..."
            : availableStock <= 0
            ? "Out of Stock"
            : "Add to Cart"}
          </button>

          {cartMessage && (
            <p className="mt-4 text-sm text-blue-700">
              {cartMessage}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
