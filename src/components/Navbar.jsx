
import { Link } from "react-router-dom";

function Navbar({ cartCount, theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Tech<span>Store</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/brands">Brands</Link>
        <Link to="/categories">Categories</Link>
      </div>

      <div className="nav-actions">
        <div className="cart">
          🛒 <span>{cartCount}</span>
        </div>

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
