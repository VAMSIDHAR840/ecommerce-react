import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import productsData from "../data";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      setProducts(productsData);
    }, 500);
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛍 Products</h2>
      <div style={styles.list}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
  },
  heading: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "20px",
  },
  list: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
};

export default ProductList;
