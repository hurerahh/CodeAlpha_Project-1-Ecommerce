
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

import { CartProvider } from "./context/CartContext";

function App() {
  return (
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
  );
}

export default App;
