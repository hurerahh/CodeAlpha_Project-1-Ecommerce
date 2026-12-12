
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <div>
      <Header storeName="CodeAlpha Store" />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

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
  );
}

export default App;
