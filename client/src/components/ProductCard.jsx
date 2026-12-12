
function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        <h3 className="text-lg font-bold text-gray-900 mt-2">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mt-4">

          <p className="text-xl font-bold text-blue-700">
            ${product.price}
          </p>

          <button className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition">
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;
