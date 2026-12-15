
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal,
    loading,
    error,
  } = useCart();

  const handleQuantityChange = async (id, quantity) => {
    if (quantity < 1) return;

    await updateQuantity(id, quantity);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Shopping Cart
      </h1>

      {loading ? (
        <p className="text-center py-10 text-gray-500">
          Loading your cart...
        </p>
      ) : error ? (
        <p className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
          {error}
        </p>
      ) : null}

      {cartItems.length === 0 && !loading ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <h2 className="text-2xl font-bold text-gray-800">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mt-3">
            Add some products to start shopping.
          </p>

          <Link
            to="/"
            className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
          >
            Continue Shopping
          </Link>
        </div>
      ) : cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-5">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row gap-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full sm:w-32 h-32 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h2 className="text-lg font-bold text-gray-900">
                    {item.name}
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    {item.category}
                  </p>

                  <p className="text-blue-700 font-bold mt-3">
                    ${Number(item.price).toFixed(2)}
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    Available Stock: {item.stock}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <button
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        handleQuantityChange(
                          item._id,
                          item.quantity - 1
                        )
                      }
                      className="bg-gray-200 px-3 py-1 rounded disabled:opacity-40"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      disabled={item.quantity >= item.stock}
                      onClick={() =>
                        handleQuantityChange(
                          item._id,
                          item.quantity + 1
                        )
                      }
                      className="bg-gray-200 px-3 py-1 rounded disabled:opacity-40"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-600 hover:text-red-800 ml-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="font-bold text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-xl p-6 h-fit">
            <h2 className="text-xl font-bold text-gray-900">
              Order Summary
            </h2>

            <div className="flex justify-between mt-6 text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mt-3 text-gray-600">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-blue-700">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <button
              disabled
              className="w-full mt-6 bg-blue-700 text-white py-3 rounded-lg opacity-60 cursor-not-allowed"
            >
              Checkout (Coming Soon)
            </button>

            <Link
              to="/"
              className="block text-center text-blue-700 mt-4 hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default Cart;
