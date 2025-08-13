import React from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart } = useCart();
  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p style={styles.empty}>No items in cart</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={styles.item}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}
          <hr style={{ margin: "10px 0" }} />
          <h3 style={styles.total}>Total: ₹{totalPrice}</h3>
          <button style={styles.checkoutBtn}>Proceed to Checkout</button>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#fff",
    maxWidth: "400px",
    margin: "20px auto",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
  },
  heading: {
    marginBottom: "10px",
    color: "#2c3e50",
  },
  empty: {
    textAlign: "center",
    color: "#888",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
  },
  total: {
    color: "#27ae60",
  },
  checkoutBtn: {
    backgroundColor: "#27ae60",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%",
  }
};

export default Cart;
