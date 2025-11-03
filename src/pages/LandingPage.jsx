// src/pages/LandingPage.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🛍️ Welcome to My Shopping Cart App</h1>
      <p style={styles.text}>Explore products and add them to your cart easily.</p>
      <Link to="/products" style={styles.button}>
        View Products
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "10px",
  },
  text: {
    fontSize: "1.2rem",
    marginBottom: "20px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px 20px",
    textDecoration: "none",
    borderRadius: "8px",
  },
};
