import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success py-3 shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          <i className="bi bi-heart-pulse-fill me-2"></i>HealthyLife Lebanon
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item"><Link className="nav-link fw-semibold" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link fw-semibold" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link fw-semibold" to="/services">Services</Link></li>
            <li className="nav-item"><Link className="nav-link fw-semibold" to="/products">Products</Link></li>
            <li className="nav-item"><Link className="nav-link fw-semibold" to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
