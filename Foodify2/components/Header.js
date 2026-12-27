import { LOGO_URL, FALLBACK_LOGO } from "../utils/constants";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <div className="logo-container">
        <img
          className="logo"
          src={LOGO_URL}
          alt="Foodify Logo"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_LOGO;
          }}
        />
        <h2 className="foodify">FOODIFY</h2>
      </div>
      <nav className="nav-items">
        <ul>
          <li>
            <Link to="/" className="link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="link">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/contact" className="link">
              Contact Us
            </Link>
          </li>
          <li>Cart</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;