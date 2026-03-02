import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>LOGO</h3>
        <p>Best fashion store for you.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <p>Home</p>
        <p>Shop</p>
        <p>Contact</p>
      </div>
      <div>
        <h4>Newsletter</h4>
        <input type="text" placeholder="Enter email" />
        <button>Subscribe</button>
      </div>
    </footer>
  );
}
