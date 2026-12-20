import { Link } from "react-router-dom";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import logo from "../../assets/logo.png";
import "./header.css";


function Header() {
  return (
    <header className="header-1">
      <div className="div-1">
        <Link to="/" className="link-logo">
          <img src={logo} alt="Coffee Logo" className="img-1" />
        </Link>

        <nav className="nav-1">
          <ul className="ul-1">
            <li className="li-1">
              <Link to="/" className="link-1 active">Home</Link>
            </li>
            <li className="li-1">
              <Link to="/about" className="link-1">About Us</Link>
            </li>
            <li className="li-1">
              <Link to="/menu" className="link-1">Menu</Link>
            </li>
            <li className="li-1">
              <Link to="/review" className="link-1">Review</Link>
            </li>
            <li className="li-1">
              <Link to="/contact" className="link-1">Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="div-2">
          <button aria-label="Search" className="button-1">
            <FiSearch />
          </button>

          <Link to="/cart" className="link-2">
            <FiShoppingCart />
            <span className="span-1">2</span>
          </Link>
        </div>
      </div>

      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Keep your dreams aroused with a cup of coffee.
          </h1>
          <p className="hero-text">
            The coffee ideas shared by these generators are not cool at all, as they are not a human being.
          </p>
          <Link to="/menu" className="hero-btn">
            Buy Now
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
