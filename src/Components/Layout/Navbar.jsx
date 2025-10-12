import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";

export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0); // total quantity

  return (
    <nav className="navbar navbar-expand-xl bg-mix navbar-dark">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand hover-border text-white">
          <i className="fa-solid fa-snowflake me-2"></i> React Routing
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-xl-0">
            <li className="nav-item">
              <Link to="/about" className="nav-link text-white hover-border">About</Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link text-white hover-border">Contact</Link>
            </li>
            <li className="nav-item">
              <Link to="/ProductList" className="nav-link text-white hover-border">Products</Link>
            </li>
            <li className="nav-item">
              <Link to="/personalInfo" className="nav-link text-white hover-border">Personal Info</Link>
            </li>
          </ul>

          <div className="d-flex gap-2 align-items-center">
            <Link to="/cart" className="nav-link text-white position-relative ">
              <i className="fa-solid fa-cart-shopping me-1"></i> Cart
              {cartCount > 0 && (
                <span className="position-absolute top-0 end-0 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/UserRegistration" className="btn btn-card btn-sm text-white">Registration</Link>
            <Link to="/UserLogin" className="btn btn-card btn-sm text-white">Login</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}