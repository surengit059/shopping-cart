// src/pages/ShoppingCartPage.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function ShoppingCartPage() {
  return (
    <div style={styles.container}>
      <h1>🛒 Your Shopping Cart</h1>
      <p>Your cart is currently empty.</p>
      <Link to="/products" style={styles.link}>
        ← Continue Shopping
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
  link: {
    textDecoration: "none",
    color: "#007bff",
    fontWeight: "bold",
  },
};
