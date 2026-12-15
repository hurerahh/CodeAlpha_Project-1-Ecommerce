
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { token, isAuthenticated } = useAuth();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load cart from MongoDB
  const fetchCart = async () => {
    if (!isAuthenticated) {
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get("/cart");

      const items = response.data.cart.items.map((item) => ({
        ...item.product,
        id: item.product._id,
        _id: item.product._id,
        quantity: item.quantity,
      }));

      setCartItems(items);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to load cart"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [token]);

  // Add product to MongoDB cart
  const addToCart = async (product) => {
    try {
      setError("");

      const response = await api.post("/cart/add", {
        productId: product._id || product.id,
        quantity: 1,
      });

      const items = response.data.cart.items.map((item) => ({
        ...item.product,
        id: item.product._id,
        _id: item.product._id,
        quantity: item.quantity,
      }));

      setCartItems(items);

      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.message || "Unable to add product";

      setError(message);

      return { success: false, message };
    }
  };

  // Update quantity in MongoDB
  const updateQuantity = async (id, quantity) => {
    try {
      setError("");

      const response = await api.put(`/cart/update/${id}`, {
        quantity,
      });

      const items = response.data.cart.items.map((item) => ({
        ...item.product,
        id: item.product._id,
        _id: item.product._id,
        quantity: item.quantity,
      }));

      setCartItems(items);

      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.message || "Unable to update quantity";

      setError(message);

      return { success: false, message };
    }
  };

  // Remove product from MongoDB cart
  const removeFromCart = async (id) => {
    try {
      setError("");

      const response = await api.delete(`/cart/remove/${id}`);

      const items = response.data.cart.items.map((item) => ({
        ...item.product,
        id: item.product._id,
        _id: item.product._id,
        quantity: item.quantity,
      }));

      setCartItems(items);

      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.message || "Unable to remove product";

      setError(message);

      return { success: false, message };
    }
  };

  // Calculate total quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total price
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        error,
        addToCart,
        updateQuantity,
        removeFromCart,
        fetchCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
