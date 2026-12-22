import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getInitialCartState, saveCart } from "./CartContext.jsx";
import { cartReducer, initialCartState } from "../reducers/cartReducer.js";

const validItem = {
  id: 1,
  name: "iPhone 16 Pro",
  price: 1199,
  image: "iphone.jpg",
  quantity: 2,
};

beforeEach(() => {
  vi.stubGlobal("localStorage", {
    getItem: vi.fn(() => null),
    setItem: vi.fn(),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("getInitialCartState", () => {
  it("restores a valid persisted cart without changing its contents", () => {
    const storedCart = { items: [validItem] };
    localStorage.getItem.mockReturnValue(JSON.stringify(storedCart));

    expect(getInitialCartState()).toEqual(storedCart);
  });

  it("uses the initial cart when no value is stored", () => {
    expect(getInitialCartState()).toBe(initialCartState);
  });

  it("uses the initial cart when the stored JSON is malformed", () => {
    localStorage.getItem.mockReturnValue("{invalid json");
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(getInitialCartState()).toBe(initialCartState);
  });

  it.each(["[]", "\"cart\"", "17", "true"])(
    "uses the initial cart when the stored root is the JSON value %s",
    (value) => {
      localStorage.getItem.mockReturnValue(value);

      expect(getInitialCartState()).toBe(initialCartState);
    },
  );

  it.each([
    ["JSON null", "null"],
    ["an object without items", "{}"],
    ["items set to null", JSON.stringify({ items: null })],
    ["items set to an object", JSON.stringify({ items: {} })],
    ["an array containing null", JSON.stringify({ items: [null] })],
  ])("uses the initial cart when stored data has %s", (_description, value) => {
    localStorage.getItem.mockReturnValue(value);

    expect(getInitialCartState()).toBe(initialCartState);
  });

  it.each([
    ["an invalid identifier", { id: "1" }],
    ["an empty name", { name: " " }],
    ["a nonnumeric price", { price: "1199" }],
    ["a non-string image", { image: null }],
    ["a zero quantity", { quantity: 0 }],
    ["a fractional quantity", { quantity: 1.5 }],
  ])("rejects an item with %s", (_description, overrides) => {
    localStorage.getItem.mockReturnValue(
      JSON.stringify({ items: [{ ...validItem, ...overrides }] }),
    );

    expect(getInitialCartState()).toBe(initialCartState);
  });

  it("accepts an empty cart", () => {
    const emptyCart = { items: [] };
    localStorage.getItem.mockReturnValue(JSON.stringify(emptyCart));

    expect(getInitialCartState()).toEqual(emptyCart);
  });

  it("rejects a cart when one of several items is invalid", () => {
    localStorage.getItem.mockReturnValue(
      JSON.stringify({
        items: [validItem, { ...validItem, id: "invalid" }],
      }),
    );

    expect(getInitialCartState()).toBe(initialCartState);
  });
});

describe("saveCart", () => {
  it("persists the cart using the existing storage key and structure", () => {
    const cart = { items: [validItem] };

    saveCart(cart);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "pynexia-cart",
      JSON.stringify(cart),
    );
  });

  it("handles localStorage write errors without throwing", () => {
    const error = new Error("Storage is unavailable");
    localStorage.setItem.mockImplementation(() => {
      throw error;
    });
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => saveCart({ items: [validItem] })).not.toThrow();
    expect(consoleError).toHaveBeenCalledWith(
      "Error saving cart to localStorage:",
      error,
    );
  });

  it("keeps reducer-produced cart state usable for later reducer actions when saving fails", () => {
    localStorage.setItem.mockImplementation(() => {
      throw new Error("Storage is unavailable");
    });
    vi.spyOn(console, "error").mockImplementation(() => {});

    const cart = cartReducer(initialCartState, {
      type: "ADD_ITEM",
      payload: validItem,
    });

    saveCart(cart);

    const updatedCart = cartReducer(cart, {
      type: "INCREASE_QUANTITY",
      payload: { id: validItem.id },
    });

    expect(cart.items[0].quantity).toBe(1);
    expect(updatedCart.items[0].quantity).toBe(2);
  });
});
