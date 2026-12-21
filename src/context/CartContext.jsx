import { createContext, useReducer, useContext } from "react";
import { cartReducer, initialCartState } from "../reducers/cartReducer";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);

  function addItem(product) {
    dispatch({
      type: "ADD_ITEM",
      payload: product,
    });
  }

  function increaseQuantity(productID) {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: { id: productID },
    });
  }
  function decreaseQuantity(productID) {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: { id: productID },
    });
  }
  function removeItem(productID) {
    dispatch({
      type: "REMOVE_ITEM",
      payload: { id: productID },
    });
  }
  function clearCart() {
    dispatch({
      type: "CLEAR_CART",
    });
  }

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

export { useCart, CartProvider };
