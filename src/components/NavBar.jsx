
import React from "react";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      
      {/* Logo */}
      <h2 style={styles.logo}>
        Per<span style={{ color: "#ff6b35" }}>Shop</span>
      </h2>

      {/* Navigation Links */}
      <div style={styles.links}>
        <a href="/" style={styles.link}>Home</a>
        <a href="/service" style={styles.link}>service</a>
        <a href="/categories" style={styles.link}>Categories</a>
        <a href="/about" style={styles.link}>About</a>
        <a href="/contact" style={styles.link}>Contact</a>
      </div>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        style={styles.search}
      />

      {/* Buttons */}
      <div style={styles.actions}>
        <button style={styles.cart}>🛒 Cart</button>
        <button style={styles.login}>Login</button>
      </div>

    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 40px",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
    flexWrap: "wrap",
    gap: "15px"
  },

  logo: {
    fontSize: "28px",
    fontWeight: "bold",
    margin: 0,
    color: "#222"
  },

  links: {
    display: "flex",
    gap: "22px"
  },

  link: {
    textDecoration: "none",
    color: "#333",
    fontSize: "15px",
    fontWeight: "500"
  },

  search: {
    padding: "10px 15px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    outline: "none",
    width: "200px"
  },

  actions: {
    display: "flex",
    gap: "10px"
  },

  cart: {
    padding: "10px 15px",
    backgroundColor: "#f3f3f3",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px"
  },

  login: {
    padding: "10px 20px",
    backgroundColor: "#ff6b35",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px"
  }
};

export default Navbar;
