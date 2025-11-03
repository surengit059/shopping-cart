// src/pages/ProductListingPage.jsx
import React from "react";
import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 60000 },
  { id: 2, name: "Smartphone", price: 25000 },
  { id: 3, name: "Headphones", price: 3000 },
];

export default function ProductListingPage() {
  return (
    <div style={styles.container}>
      <h1>🛍️ Product Listing</h1>
      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button style={styles.button}>Add to Cart</button>
          </div>
        ))}
      </div>
      <Link to="/cart" style={styles.link}>
        Go to Cart →
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    margin: "30px 0",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    width: "200px",
  },
  button: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  link: {
    textDecoration: "none",
    color: "#007bff",
    fontWeight: "bold",
  },
};
