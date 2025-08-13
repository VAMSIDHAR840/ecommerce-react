import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { cart, dispatch } = useCart();
  const isInCart = cart.some(item => item.id === product.id);

  return (
    <div style={styles.card}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
      />
      <h3 style={styles.name}>{product.name}</h3>
      <p style={styles.price}>₹{product.price}</p>
      <p style={styles.rating}>⭐ {product.rating}</p>
      <button
        style={isInCart ? styles.removeBtn : styles.addBtn}
        onClick={() =>
          dispatch({
            type: isInCart ? "REMOVE_FROM_CART" : "ADD_TO_CART",
            payload: product
          })
        }
      >
        {isInCart ? "Remove from Cart" : "Add to Cart"}
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #eee",
    padding: "15px",
    borderRadius: "8px",
    backgroundColor: "#fff",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.05)",
    textAlign: "center",
    width: "220px",
    margin: "10px",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    marginBottom: "10px",
  },
  name: {
    color: "#2c3e50",
  },
  price: {
    fontWeight: "bold",
    color: "#27ae60",
  },
  rating: {
    color: "#f39c12",
    marginBottom: "10px",
  },
  addBtn: {
    backgroundColor: "#27ae60",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  removeBtn: {
    backgroundColor: "#e74c3c",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }
};

export default ProductCard;
