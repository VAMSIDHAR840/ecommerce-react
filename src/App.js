import React from "react";
import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <CartProvider>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>E-Commerce Store</h1>
      <ProductList />
      <Cart />
    </CartProvider>
  );
}

export default App;
