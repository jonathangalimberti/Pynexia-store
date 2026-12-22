import "bootstrap/dist/css/bootstrap.min.css";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HashRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "../../context/CartContext.jsx";
import Header from "./Header.jsx";

const cart = {
  items: [
    {
      id: 1,
      name: "Test phone",
      price: 120,
      image: "/test-phone.jpg",
      quantity: 2,
    },
  ],
};

const cartWithMultipleProducts = {
  items: [
    ...cart.items,
    {
      id: 2,
      name: "Test laptop",
      price: 900,
      image: "/test-laptop.jpg",
      quantity: 3,
    },
  ],
};

function renderHeader() {
  return render(
    <HashRouter>
      <CartProvider>
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>Store home</h1>
                <section id="products"><h2>Catalog section</h2></section>
                <section id="about"><h2>About section</h2></section>
                <section id="catalog"><h2>All products section</h2></section>
              </>
            }
          />
          <Route path="/products/:productId" element={<h1>Product page</h1>} />
          <Route path="/checkout/*" element={<h1>Checkout destination</h1>} />
          <Route path="*" element={<h1>Not found route</h1>} />
        </Routes>
      </CartProvider>
    </HashRouter>,
  );
}

describe("Header and cart Offcanvas integration", () => {
  beforeEach(() => {
    localStorage.clear();
    window.location.hash = "#/";
  });

  afterEach(() => {
    cleanup();
    document.querySelectorAll(".offcanvas-backdrop").forEach((backdrop) => backdrop.remove());
    document.body.classList.remove("offcanvas-open");
    document.body.style.removeProperty("overflow");
    delete HTMLElement.prototype.scrollIntoView;
    vi.restoreAllMocks();
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it.each([
    ["the home route", "#/"],
    ["the Products section", "#/#products"],
    ["the About section", "#/#about"],
    ["the catalog section", "#/#catalog"],
    ["a category-filtered catalog", "#/?category=Audio#catalog"],
  ])("marks Home current on %s", (_description, hash) => {
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: vi.fn(),
    });
    window.location.hash = hash;
    renderHeader();

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).toHaveClass("active");
    expect(homeLink).toHaveAttribute("aria-current", "page");
  });

  it.each([
    ["a product detail", "#/products/1"],
    ["checkout", "#/checkout"],
    ["the payment form", "#/checkout/form"],
    ["a declined payment", "#/checkout/form/denied"],
    ["an accepted payment", "#/checkout/form/accepted"],
    ["an unknown route", "#/missing-page"],
  ])("does not mark Home current on %s", (_description, hash) => {
    window.location.hash = hash;
    renderHeader();

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).not.toHaveClass("active");
    expect(homeLink).not.toHaveAttribute("aria-current");
  });

  it("updates the Home active state when navigating and using browser Back and Forward", async () => {
    window.location.hash = "#/products/1";
    const user = userEvent.setup();
    renderHeader();

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).not.toHaveClass("active");
    expect(homeLink).not.toHaveAttribute("aria-current");

    await user.click(homeLink);
    expect(homeLink).toHaveClass("active");
    expect(homeLink).toHaveAttribute("aria-current", "page");

    window.history.back();
    await waitFor(() => {
      expect(homeLink).not.toHaveClass("active");
      expect(homeLink).not.toHaveAttribute("aria-current");
    });

    window.history.forward();
    await waitFor(() => {
      expect(homeLink).toHaveClass("active");
      expect(homeLink).toHaveAttribute("aria-current", "page");
    });
  });

  it("updates the cart accessible name and visible count with the total quantity", async () => {
    const user = userEvent.setup();
    renderHeader();
    const cartButton = screen.getByRole("button", { name: "Open shopping cart, 0 items" });

    expect(within(cartButton).queryByText("0")).not.toBeInTheDocument();

    cleanup();
    localStorage.setItem(
      "pynexia-cart",
      JSON.stringify(cartWithMultipleProducts),
    );
    renderHeader();

    const populatedCartButton = screen.getByRole("button", {
      name: "Open shopping cart, 5 items",
    });
    expect(populatedCartButton).toBeInTheDocument();
    expect(within(populatedCartButton).getByText("5")).toBeInTheDocument();

    await user.click(populatedCartButton);
    const offcanvas = (
      await screen.findByRole("heading", { name: "Shopping Cart" })
    ).closest(".offcanvas");
    await user.click(
      within(offcanvas).getByRole("button", {
        name: "Increase quantity of Test phone",
      }),
    );

    const updatedCartButton = screen.getByRole("button", {
      name: "Open shopping cart, 6 items",
    });
    expect(within(updatedCartButton).getByText("6")).toBeInTheDocument();
  });

  it("opens the real Offcanvas and applies quantity, removal, and clear actions", async () => {
    localStorage.setItem("pynexia-cart", JSON.stringify(cart));
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: /Open shopping cart/ }));
    const offcanvasHeading = await screen.findByRole("heading", { name: "Shopping Cart" });
    const offcanvas = offcanvasHeading.closest(".offcanvas");

    expect(offcanvas).toHaveClass("show");
    await user.click(
      within(offcanvas).getByRole("button", { name: "Increase quantity of Test phone" }),
    );
    expect(within(offcanvas).getByText("3")).toBeInTheDocument();
    expect(
      within(screen.getByRole("button", { name: /Open shopping cart/ })).getByText("3"),
    ).toBeInTheDocument();

    await user.click(
      within(offcanvas).getByRole("button", { name: "Decrease quantity of Test phone" }),
    );
    expect(within(offcanvas).getByText("2")).toBeInTheDocument();

    await user.click(
      within(offcanvas).getByRole("button", { name: "Remove Test phone from cart" }),
    );
    expect(within(offcanvas).getByText("Your cart is empty")).toBeInTheDocument();
    expect(
      within(screen.getByRole("button", { name: /Open shopping cart/ })).queryByText("2"),
    ).not.toBeInTheDocument();
  });

  it("clears all cart items from the Offcanvas", async () => {
    localStorage.setItem(
      "pynexia-cart",
      JSON.stringify(cartWithMultipleProducts),
    );
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: /Open shopping cart/ }));
    const offcanvas = (await screen.findByRole("heading", { name: "Shopping Cart" })).closest(
      ".offcanvas",
    );
    expect(
      within(offcanvas).getByRole("button", { name: "Remove Test phone from cart" }),
    ).toBeInTheDocument();
    expect(
      within(offcanvas).getByRole("button", { name: "Remove Test laptop from cart" }),
    ).toBeInTheDocument();
    await user.click(within(offcanvas).getByRole("button", { name: "Clear cart" }));

    expect(within(offcanvas).getByText("Your cart is empty")).toBeInTheDocument();
    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem("pynexia-cart"))).toEqual({ items: [] });
    });
  });

  it("closes the Offcanvas before navigating to checkout and removes its backdrop", async () => {
    localStorage.setItem("pynexia-cart", JSON.stringify(cart));
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByRole("button", { name: /Open shopping cart/ }));
    const offcanvas = (await screen.findByRole("heading", { name: "Shopping Cart" })).closest(
      ".offcanvas",
    );
    await waitFor(() => {
      expect(offcanvas).toHaveClass("show");
    });

    await user.click(within(offcanvas).getByRole("link", { name: "Proceed to checkout" }));

    expect(
      await screen.findByRole("heading", { name: "Checkout destination" }),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(offcanvas).not.toHaveClass("show");
      expect(document.querySelector(".offcanvas-backdrop")).not.toBeInTheDocument();
    });
  });

  it("navigates to home sections from product and checkout routes", async () => {
    const scrollIntoView = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollIntoView,
    });
    const user = userEvent.setup();

    window.location.hash = "#/products/1";
    const { unmount } = renderHeader();
    await user.click(screen.getByRole("link", { name: "Products" }));
    expect(
      await screen.findByRole("heading", { name: "Catalog section" }),
    ).toBeInTheDocument();
    expect(window.location.hash).toBe("#/#products");
    expect(scrollIntoView).toHaveBeenCalled();

    unmount();
    window.location.hash = "#/checkout";
    renderHeader();
    await user.click(screen.getByRole("link", { name: "About" }));
    expect(
      await screen.findByRole("heading", { name: "About section" }),
    ).toBeInTheDocument();
    expect(window.location.hash).toBe("#/#about");
  });
});
