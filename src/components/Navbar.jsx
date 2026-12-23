
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar({ cartCount = 0 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const getNavLinkClass = ({ isActive }) =>
    `nav-link fw-semibold ${isActive ? "active text-success" : "text-dark"
    }`;

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">

        {/* Brand */}
        <NavLink
          to="/"
          className="navbar-brand fw-bold fs-4 text-dark"
          onClick={closeMenu}
        >
          MyStore<span className="text-success">.</span>
        </NavLink>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          className="navbar-toggler"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          aria-controls="mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Menu */}
        <div
          id="mainNavbar"
          className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""
            }`}
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">

            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/products"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/categories"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Categories
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Contact
              </NavLink>
            </li>

          </ul>

          {/* Action Buttons */}
          <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2">

            <NavLink
              to="/cart"
              className="btn btn-outline-success position-relative"
              onClick={closeMenu}
            >
              🛒 Cart
              <span className="badge bg-success ms-1">
                {cartCount}
              </span>
            </NavLink>

            <NavLink
              to="/login"
              className="btn btn-outline-dark"
              onClick={closeMenu}
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="btn btn-success"
              onClick={closeMenu}
            >
              Register
            </NavLink>

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
