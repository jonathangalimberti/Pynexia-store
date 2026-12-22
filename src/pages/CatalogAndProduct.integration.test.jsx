import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CartProvider, useCart } from "../context/CartContext.jsx";
import { HashRouter, Route, Routes } from "react-router-dom";
import CategoriesSection from "../components/CategoriesSection/CategoriesSection.jsx";
import CatalogSection from "../components/CatalogSection/CatalogSection.jsx";
import products from "../data/products.js";
import ProductDetail from "./ProductDetail/ProductDetail.jsx";

function CartStateProbe() {
  const { state } = useCart();
  return <output data-testid="cart-items">{JSON.stringify(state.items)}</output>;
}

function renderStore() {
  return render(
    <HashRouter>
      <CartProvider>
        <CartStateProbe />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <CategoriesSection />
                <CatalogSection />
              </>
            }
          />
          <Route path="/products/:productId" element={<ProductDetail />} />
        </Routes>
      </CartProvider>
    </HashRouter>,
  );
}

describe("catalog and product detail integration", () => {
  beforeEach(() => {
    localStorage.clear();
    window.location.hash = "#/";
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("searches products and displays an empty state when nothing matches", async () => {
    const user = userEvent.setup();
    renderStore();

    const search = screen.getByRole("searchbox", { name: "Search products" });
    await user.type(search, "air");

    expect(screen.getByRole("heading", { name: "MacBook Air M3" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AirPods Pro" })).toBeInTheDocument();
    expect(screen.getByText("2 products found")).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "no matching item");

    expect(screen.getByText("No products found.")).toBeInTheDocument();
    expect(screen.getByText("0 products found")).toBeInTheDocument();
  });

  it("filters by category and sorts the matching products by price", async () => {
    const user = userEvent.setup();
    renderStore();

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Filter by category" }),
      "Accessories",
    );
    expect(screen.getByRole("heading", { name: "Wireless Mouse" })).toBeInTheDocument();
    expect(screen.getByText("1 products found")).toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Filter by category" }),
      "All",
    );
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Sort products" }),
      "price-asc",
    );

    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["Wireless Mouse", "AirPods Pro", "MacBook Air M3", "iPhone 16 Pro"]);

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Sort products" }),
      "price-desc",
    );
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["iPhone 16 Pro", "MacBook Air M3", "AirPods Pro", "Wireless Mouse"]);

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Filter by category" }),
      "Audio",
    );
    await user.type(screen.getByRole("searchbox", { name: "Search products" }), "air");
    expect(screen.getByRole("heading", { name: "AirPods Pro" })).toBeInTheDocument();
    expect(screen.getByText("1 products found")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "MacBook Air M3" })).not.toBeInTheDocument();
  });

  it.each(products.map(({ category, name }) => [category, name]))(
    "navigates from the %s category card to its filtered catalog results",
    async (category, productName) => {
      const user = userEvent.setup();
      renderStore();

      await user.click(screen.getByRole("link", { name: category }));

      expect(screen.getByRole("combobox", { name: "Filter by category" })).toHaveValue(
        category,
      );
      expect(screen.getByRole("heading", { name: productName })).toBeInTheDocument();
      expect(screen.getByText("1 products found")).toBeInTheDocument();
      expect(window.location.hash).toBe(
        `#/?category=${encodeURIComponent(category)}#catalog`,
      );
    },
  );

  it("applies a valid category from a direct HashRouter URL", () => {
    window.location.hash = "#/?category=Audio#catalog";
    renderStore();

    expect(screen.getByRole("combobox", { name: "Filter by category" })).toHaveValue(
      "Audio",
    );
    expect(screen.getByRole("heading", { name: "AirPods Pro" })).toBeInTheDocument();
    expect(screen.getByText("1 products found")).toBeInTheDocument();
  });

  it("falls back to all products for an invalid category URL value", () => {
    window.location.hash = "#/?category=Unknown#catalog";
    renderStore();

    expect(screen.getByRole("combobox", { name: "Filter by category" })).toHaveValue(
      "All",
    );
    expect(screen.getByText(`${products.length} products found`)).toBeInTheDocument();
  });

  it("removes the category query parameter when All is selected", async () => {
    const user = userEvent.setup();
    renderStore();

    await user.click(screen.getByRole("link", { name: "Audio" }));
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Filter by category" }),
      "All",
    );

    expect(screen.getByRole("combobox", { name: "Filter by category" })).toHaveValue(
      "All",
    );
    expect(window.location.hash).not.toContain("category=");
    expect(screen.getByText(`${products.length} products found`)).toBeInTheDocument();
  });

  it("synchronizes the selected category with browser Back and Forward", async () => {
    const user = userEvent.setup();
    renderStore();

    await user.click(screen.getByRole("link", { name: "Audio" }));
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Filter by category" }),
      "Accessories",
    );
    expect(screen.getByRole("combobox", { name: "Filter by category" })).toHaveValue(
      "Accessories",
    );

    window.history.back();
    await waitFor(() => {
      expect(screen.getByRole("combobox", { name: "Filter by category" })).toHaveValue(
        "Audio",
      );
    });
    expect(screen.getByRole("heading", { name: "AirPods Pro" })).toBeInTheDocument();

    window.history.forward();
    await waitFor(() => {
      expect(screen.getByRole("combobox", { name: "Filter by category" })).toHaveValue(
        "Accessories",
      );
    });
    expect(screen.getByRole("heading", { name: "Wireless Mouse" })).toBeInTheDocument();
  });

  it("opens a valid product detail, adds it to the cart, and returns to the catalog", async () => {
    const user = userEvent.setup();
    renderStore();

    await user.click(screen.getByRole("link", { name: /iPhone 16 Pro/ }));
    expect(screen.getByRole("heading", { name: "iPhone 16 Pro" })).toBeInTheDocument();
    expect(screen.getByText(/Experience powerful performance/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Product features" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(JSON.parse(screen.getByTestId("cart-items").textContent)).toEqual([
      expect.objectContaining({
        id: 1,
        name: "iPhone 16 Pro",
        price: 1199,
        quantity: 1,
      }),
    ]);

    await user.click(screen.getByRole("link", { name: /Back to store/ }));
    expect(screen.getByRole("heading", { name: "All Products" })).toBeInTheDocument();
  });

  it("shows the product not-found state for an unknown product ID", () => {
    window.location.hash = "#/products/999";
    renderStore();

    expect(
      screen.getByRole("heading", { name: "Product not found", level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to store" })).toBeInTheDocument();
  });

  it("adds a product from the catalog card and increments the same product", async () => {
    const user = userEvent.setup();
    renderStore();

    const productHeading = screen.getByRole("heading", { name: "AirPods Pro" });
    const productCard = productHeading.closest("article");
    const addButton = within(productCard).getByRole("button", { name: "Add to cart" });

    await user.click(addButton);
    await user.click(addButton);

    expect(screen.getByTestId("cart-items")).toHaveTextContent(
      /"name":"AirPods Pro".*"quantity":2/,
    );
  });
});
