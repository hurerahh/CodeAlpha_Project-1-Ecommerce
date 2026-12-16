
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import api from "../services/api";

function Home() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    {
      id: 1,
      name: "Electronics",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600"
    },
    {
      id: 2,
      name: "Fashion",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
      id: 3,
      name: "Accessories",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products");

        setProducts(response.data.products || []);
      } catch (err) {
        console.error("Products fetch error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

   useEffect(() => {
  if (!location.hash) return;

  const sectionId = location.hash.substring(1);

  requestAnimationFrame(() => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
}, [location]);

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-blue-50">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-blue-700 font-semibold mb-4">
              Welcome to CodeAlpha Store
            </p>

            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Discover Your Next Favorite Product
            </h2>

            <p className="text-gray-600 mt-6 text-lg">
              Explore quality products at great prices.
              Find everything you need in one place.
            </p>

            <a
              href="#products"
              className="inline-block mt-8 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition"
            >
              Shop Now
            </a>
          </div>

          <div className="w-full md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
              alt="Modern shopping store"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            Shop by Category
          </h2>

          <p className="text-gray-500 mt-2">
            Explore our popular categories
          </p>
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="bg-gray-50 py-15 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Products
            </h2>

            <p className="text-gray-500 mt-2">
              Check out our latest products
            </p>
          </div>

          {loading && (
            <p className="text-center text-gray-600">
              Loading products...
            </p>
          )}

          {error && (
            <p className="text-center text-red-600">
              {error}
            </p>
          )}

          {!loading && !error && products.length === 0 && (
            <p className="text-center text-gray-600">
              No products available yet.
            </p>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;
