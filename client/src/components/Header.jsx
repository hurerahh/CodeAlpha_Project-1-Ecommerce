
function Header({ storeName }) {
  return (
    <header className="header">
      <h2>{storeName}</h2>

      <nav>
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>

      <button className="cart-button">
        Cart (0)
      </button>
    </header>
  );
}

export default Header;
