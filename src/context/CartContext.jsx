import { createContext, useReducer, useContext, useEffect } from "react";
import { cartReducer, initialCartState } from "../reducers/cartReducer";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "pynexia-cart";

function getInitialCartState() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) return initialCartState;

    const cart = JSON.parse(savedCart);
    const isValidCart =
      cart !== null &&
      typeof cart === "object" &&
      !Array.isArray(cart) &&
      Array.isArray(cart.items) &&
      cart.items.every(
        (item) =>
          item !== null &&
          typeof item === "object" &&
          !Array.isArray(item) &&
          Number.isSafeInteger(item.id) &&
          item.id > 0 &&
          typeof item.name === "string" &&
          item.name.trim().length > 0 &&
          typeof item.price === "number" &&
          Number.isFinite(item.price) &&
          typeof item.image === "string" &&
          Number.isSafeInteger(item.quantity) &&
          item.quantity > 0,
      );

    return isValidCart ? cart : initialCartState;
  } catch (error) {
    console.error("Error retrieving cart from localStorage:", error);
    return initialCartState;
  }
}

function saveCart(state) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Error saving cart to localStorage:", error);
  }
}

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialCartState,
    getInitialCartState,
  );

  useEffect(() => {
    saveCart(state);
  }, [state]);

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

export { useCart, CartProvider, getInitialCartState, saveCart };
