
function Home() {
  return (
    <main className="home">
        <div className="bg-emerald-100 text-emerald-900 p-4 rounded-xl font-bold">
  Tailwind CSS is working successfully!
</div>
      <section className="hero">
        <h1>Welcome to CodeAlpha Store</h1>

        <p>
          Discover amazing products at
          affordable prices.
        </p>

        <button>Explore Products</button>
      </section>

      <section className="categories">
        <h2>Our Categories</h2>

        <div className="category-list">
          <div className="category">Electronics</div>
          <div className="category">Fashion</div>
          <div className="category">Shoes</div>
          <div className="category">Accessories</div>
        </div>
      </section>

    </main>
  );
}

export default Home;
