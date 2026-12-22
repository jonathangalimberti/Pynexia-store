import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CartProvider, useCart } from "./CartContext.jsx";

const product = {
  id: 1,
  name: "Test phone",
  price: 120,
  image: "/test-phone.jpg",
};

function CartHarness() {
  const { state, addItem, increaseQuantity, decreaseQuantity, removeItem, clearCart } =
    useCart();

  return (
    <>
      <output data-testid="cart-items">{JSON.stringify(state.items)}</output>
      <button onClick={() => addItem(product)}>Add product</button>
      <button onClick={() => increaseQuantity(product.id)}>Increase quantity</button>
      <button onClick={() => decreaseQuantity(product.id)}>Decrease quantity</button>
      <button onClick={() => removeItem(product.id)}>Remove product</button>
      <button onClick={clearCart}>Clear cart</button>
    </>
  );
}

function renderCart() {
  return render(
    <CartProvider>
      <CartHarness />
    </CartProvider>,
  );
}

async function expectPersistedItems(items) {
  await waitFor(() => {
    expect(JSON.parse(localStorage.getItem("pynexia-cart"))).toEqual({ items });
  });
}

describe("CartProvider integration", () => {
  beforeEach(() => localStorage.clear());

  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("starts empty and persists add, quantity, remove, and clear actions", async () => {
    const user = userEvent.setup();
    renderCart();

    expect(screen.getByTestId("cart-items")).toHaveTextContent("[]");
    await expectPersistedItems([]);

    await user.click(screen.getByRole("button", { name: "Add product" }));
    let expectedItems = [{ ...product, quantity: 1 }];
    expect(screen.getByTestId("cart-items")).toHaveTextContent(
      JSON.stringify(expectedItems),
    );
    await expectPersistedItems(expectedItems);

    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expectedItems = [{ ...product, quantity: 2 }];
    expect(screen.getByTestId("cart-items")).toHaveTextContent(
      JSON.stringify(expectedItems),
    );
    await expectPersistedItems(expectedItems);

    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expectedItems = [{ ...product, quantity: 1 }];
    await expectPersistedItems(expectedItems);

    await user.click(screen.getByRole("button", { name: "Remove product" }));
    expect(screen.getByTestId("cart-items")).toHaveTextContent("[]");
    await expectPersistedItems([]);

    await user.click(screen.getByRole("button", { name: "Add product" }));
    await user.click(screen.getByRole("button", { name: "Clear cart" }));
    expect(screen.getByTestId("cart-items")).toHaveTextContent("[]");
    await expectPersistedItems([]);
  });

  it("restores a valid cart from localStorage when the provider mounts", () => {
    const storedItems = [{ ...product, quantity: 3 }];
    localStorage.setItem("pynexia-cart", JSON.stringify({ items: storedItems }));

    renderCart();

    expect(screen.getByTestId("cart-items")).toHaveTextContent(
      JSON.stringify(storedItems),
    );
  });

  it("keeps in-memory cart actions working when localStorage writes fail", async () => {
    const user = userEvent.setup();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderCart();

    await user.click(screen.getByRole("button", { name: "Add product" }));
    expect(screen.getByTestId("cart-items")).toHaveTextContent(
      JSON.stringify([{ ...product, quantity: 1 }]),
    );

    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(screen.getByTestId("cart-items")).toHaveTextContent(
      JSON.stringify([{ ...product, quantity: 2 }]),
    );
  });
});
