import React, { useState, useCallback, memo } from "react";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 30000 },
  { id: 3, name: "Watch", price: 5000 }
];

const ProductCard = memo(({ product, onAddToCart }) => {

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px",
        width: "200px"
      }}
    >
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
});

function App() {
  const [cart, setCart] = useState([]);

  // Memoized Function
  const addToCart = useCallback((product) => {
    setCart((prevCart) => [...prevCart, product]);
  }, []);

  const totalItems = cart.length;

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>

      <h2>Products</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={addToCart}
        />
      ))}

      <hr />

      <h2>Cart Summary</h2>
      <p>
        <strong>Total Items:</strong> {totalItems}
      </p>
      <p>
        <strong>Total Price:</strong> ₹{totalPrice}
      </p>
    </div>
  );
}

export default App;