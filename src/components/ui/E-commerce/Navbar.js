import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">LOGO</div>
      <ul className="nav-links">
        <li>Home</li>
        <li>Shop</li>
        <li>Blog</li>
        <li>Pages</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className="icons">
        <span>🔍</span>
        <span>🛒</span>
        <span>👤</span>
      </div>
    </nav>
  );
}
