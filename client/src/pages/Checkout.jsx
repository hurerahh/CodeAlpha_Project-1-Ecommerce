
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, fetchCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/orders/checkout", formData);

      setOrder(response.data.order);

      await fetchCart();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to place your order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (order) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="bg-green-50 rounded-xl p-10">
          <h1 className="text-3xl font-bold text-green-700">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-600 mt-4">
            Thank you for shopping with us.
          </p>

          <p className="mt-4 font-semibold">
            Order ID: {order._id}
          </p>

          <p className="text-lg font-bold text-blue-700 mt-3">
            Total: ${Number(order.totalAmount).toFixed(2)}
          </p>

          <Link
            to="/"
            className="inline-block mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl font-bold">
          Please Login to Checkout
        </h1>

        <Link
          to="/login"
          className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Login
        </Link>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl font-bold">Your Cart is Empty</h1>

        <Link
          to="/"
          className="inline-block mt-6 text-blue-700 hover:underline"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 space-y-5"
        >
          <h2 className="text-xl font-bold">
            Shipping Information
          </h2>

          {error && (
            <p className="bg-red-100 text-red-700 p-4 rounded-lg">
              {error}
            </p>
          )}

          {[
            { name: "fullName", label: "Full Name", type: "text" },
            { name: "phone", label: "Phone Number", type: "tel" },
            { name: "address", label: "Complete Address", type: "text" },
            { name: "city", label: "City", type: "text" },
            { name: "postalCode", label: "Postal Code", type: "text" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {field.label}
              </label>

              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 disabled:opacity-60"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="bg-gray-50 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold">
            Order Summary
          </h2>

          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between gap-3 mt-5 text-gray-600"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span className="font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <hr className="my-5" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-blue-700">
              ${cartTotal.toFixed(2)}
            </span>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            Shipping: Free
          </p>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
