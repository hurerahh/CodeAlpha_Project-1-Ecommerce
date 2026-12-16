
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Checkout from "./pages/Checkout";

import OrderHistory from "./pages/OrderHistory";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div>
          <Header storeName="CodeAlpha Store" />

          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/product/:id"
              element={<ProductDetails />}
            />

            <Route path="/cart" element={<Cart />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/checkout" element={<Checkout />} />

            <Route path="/my-orders" element={<OrderHistory />} />

            <Route
              path="*"
              element={
                <div className="text-center py-20 text-2xl font-bold">
                  Page Not Found
                </div>
              }
            />
            
          </Routes>

          <Footer year={2026} />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
