
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Product Not Found
        </h2>

        <Link to="/" className="inline-block mt-6 text-blue-700 hover:underline">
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
            Discover the {product.name}, a great addition to
            your everyday shopping collection. Explore its
            style, quality and value at CodeAlpha Store.
          </p>

          <button
            onClick={() => addToCart(product)}
            className="mt-8 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition"
          >
            Add to Cart
          </button>

        </div>

      </div>
    </main>
  );
}

export default ProductDetails;
