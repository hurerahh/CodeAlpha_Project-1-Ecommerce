
function Header({ storeName }) {
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-700">
          {storeName}
        </h1>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <a href="#" className="hover:text-blue-700">Home</a>
          <a href="#categories" className="hover:text-blue-700">Categories</a>
          <a href="#products" className="hover:text-blue-700">Products</a>
          <a href="#contact" className="hover:text-blue-700">Contact</a>
        </div>

        {/* Cart */}
        <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
          Cart (0)
        </button>

      </nav>
    </header>
  );
}

export default Header;
