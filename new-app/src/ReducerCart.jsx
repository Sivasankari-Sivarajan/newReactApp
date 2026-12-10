import React, { useReducer } from "react";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 30000 },
  { id: 3, name: "Watch", price: 5000 },
];

const initialState = {
  cart: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT":
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, qty: 1 }],
      };

    case "REMOVE_PRODUCT":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.payload
              ? { ...item, qty: item.qty - 1 }
              : item
          )
          .filter((item) => item.qty > 0),
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
}

export default function ShoppingCart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const totalItems = state.cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const totalPrice = state.cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div>
      <h2>Products</h2>

      {products.map((product) => (
        <div
          key={product.id}>
          <h4>{product.name}</h4>
          <p>₹{product.price}</p>

          <button
            onClick={() =>
              dispatch({
                type: "ADD_PRODUCT",
                payload: product,
              })
            }
          >
            Add to Cart
          </button>
        </div>
      ))}
      <h2>Cart</h2>
          {state.cart.map((item) => (
            <div key={item.id}>
              <p>
                {item.name} | Qty: {item.qty} | ₹
                {item.price * item.qty}
              </p>

              <button
                onClick={() =>
                  dispatch({
                    type: "REMOVE_PRODUCT",
                    payload: item.id,
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total Items: {totalItems}</h3>
          <h3>Total Price: ₹{totalPrice}</h3>

          <button
            onClick={() => dispatch({ type: "CLEAR_CART" })}
          >
            Clear Cart
          </button>
    </div>
  );
}