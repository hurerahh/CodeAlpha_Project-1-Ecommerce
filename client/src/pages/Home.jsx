
function Home() {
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

            <button className="mt-8 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition">
              Shop Now
            </button>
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

    </main>
  );
}

export default Home;
