import React from "react";
import { Link } from "react-router-dom";
// import bootstrap icons
import "bootstrap-icons/font/bootstrap-icons.css";

const Header = () => {
  return (
    <nav className="navbar fixed-top navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img
            src="/images/logo.png"
            alt="Cymbal Superstore"
            height="50px"
            className="d-inline-block align-text-top"
          />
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
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                🍎 Shop
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/">
                💊 Pharmacy
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/">
                📍 My Store
              </Link>
            </li>
          </ul>
          <form className="d-flex pl-2">
            <input
              className="form-control me-4 w-200"
              type="search"
              placeholder="Find a product"
              aria-label="Search"
            />
            <button className="btn btn-outline" type="submit">
              🔎
            </button>
          </form>

          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                <i className="bi bi-cart"></i> Cart
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/login">
                <i className="bi bi-person"></i> Sign In
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
