
import { describe, it, expect } from "vitest";
import { cartReducer, initialCartState } from "./cartReducer";

const product = {
  id: 1,
  name: "iPhone 16 Pro",
  price: 1199,
  image: "iphone.jpg",
};

const secondProduct = {
  id: 2,
  name: "MacBook Air M3",
  price: 1099,
  image: "macbook.jpg",
};

describe("cartReducer", () => {
  it("should add a product to the cart", () => {
    const newState = cartReducer(initialCartState, {
      type: "ADD_ITEM",
      payload: product,
    });

    expect(newState.items).toHaveLength(1);
    expect(newState.items[0]).toEqual({
      ...product,
      quantity: 1,
    });
  });

  it("should increase quantity when adding an existing product", () => {
    const state = cartReducer(initialCartState, {
      type: "ADD_ITEM",
      payload: product,
    });

    const newState = cartReducer(state, {
      type: "ADD_ITEM",
      payload: product,
    });

    expect(newState.items).toHaveLength(1);
    expect(newState.items[0].quantity).toBe(2);
  });

  it("should remove a product from the cart", () => {
    const state = {
      items: [
        { ...product, quantity: 1 },
        { ...secondProduct, quantity: 1 },
      ],
    };

    const newState = cartReducer(state, {
      type: "REMOVE_ITEM",
      payload: product,
    });

    expect(newState.items).toHaveLength(1);
    expect(newState.items[0].id).toBe(secondProduct.id);
  });

  it("should increase product quantity", () => {
    const state = {
      items: [{ ...product, quantity: 1 }],
    };

    const newState = cartReducer(state, {
      type: "INCREASE_QUANTITY",
      payload: product,
    });

    expect(newState.items[0].quantity).toBe(2);
  });

  it("should decrease product quantity", () => {
    const state = {
      items: [{ ...product, quantity: 2 }],
    };

    const newState = cartReducer(state, {
      type: "DECREASE_QUANTITY",
      payload: product,
    });

    expect(newState.items[0].quantity).toBe(1);
  });

  it("should remove a product when its quantity reaches zero", () => {
    const state = {
      items: [{ ...product, quantity: 1 }],
    };

    const newState = cartReducer(state, {
      type: "DECREASE_QUANTITY",
      payload: product,
    });

    expect(newState.items).toHaveLength(0);
  });

  it("should clear the entire cart", () => {
    const state = {
      items: [
        { ...product, quantity: 2 },
        { ...secondProduct, quantity: 1 },
      ],
    };

    const newState = cartReducer(state, {
      type: "CLEAR_CART",
    });

    expect(newState.items).toHaveLength(0);
  });

  it("should return the current state for an unknown action", () => {
    const newState = cartReducer(initialCartState, {
      type: "UNKNOWN_ACTION",
    });

    expect(newState).toBe(initialCartState);
  });

  it("should not mutate the original state when adding a product", () => {
    const originalState = {
      items: [],
    };

    cartReducer(originalState, {
      type: "ADD_ITEM",
      payload: product,
    });

    expect(originalState.items).toHaveLength(0);
  });
});
