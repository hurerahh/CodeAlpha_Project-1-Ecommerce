
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";

import "./App.css";

function App() {
  return (
    <div className="app">

      <Header storeName="CodeAlpha Store" />

      <Home />

      <Footer year={2026} />

    </div>
  );
}

export default App;
