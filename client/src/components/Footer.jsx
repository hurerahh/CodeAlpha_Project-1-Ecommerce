
function Footer({ year }) {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xl font-bold">CodeAlpha Store</h2>

        <p className="text-gray-400 mt-2">
          Your one-stop online shopping destination.
        </p>

        <p className="text-gray-500 text-sm mt-5">
          Copyright © {year} CodeAlpha Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
