
function Home() {
  return (
    <main className="home">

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
