
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/my-orders");
        setOrders(response.data.orders || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-12 text-center">
        Loading your orders...
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        My Orders
      </h1>

      {error && (
        <p className="bg-red-100 text-red-700 p-4 rounded-lg">
          {error}
        </p>
      )}

      {!error && orders.length === 0 && (
        <div className="bg-gray-50 rounded-xl p-12 text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            No Orders Yet
          </h2>

          <p className="text-gray-500 mt-3">
            You haven't placed any orders yet.
          </p>

          <Link
            to="/"
            className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
          >
            Start Shopping
          </Link>
        </div>
      )}

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3 border-b pb-4">
              <div>
                <h2 className="font-bold text-lg">
                  Order #{order._id}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div>
                <span className="text-sm text-gray-500">
                  Status:{" "}
                </span>

                <span className="font-semibold text-blue-700">
                  {order.status}
                </span>
              </div>
            </div>

            <div className="space-y-4 mt-5">
              {order.items.map((item, index) => (
                <div
                  key={item._id || index}
                  className="flex items-center gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t mt-5 pt-4 flex justify-between items-center">
              <span className="font-semibold text-gray-700">
                Total Amount
              </span>

              <span className="text-xl font-bold text-blue-700">
                ${Number(order.totalAmount).toFixed(2)}
              </span>
            </div>

            {order.shippingAddress && (
              <div className="mt-5 bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold mb-2">
                  Shipping Address
                </h3>

                <p className="text-sm text-gray-600">
                  {order.shippingAddress.fullName}
                </p>

                <p className="text-sm text-gray-600">
                  {order.shippingAddress.address},{" "}
                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.postalCode}
                </p>

                <p className="text-sm text-gray-600">
                  {order.shippingAddress.phone}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

export default OrderHistory;
